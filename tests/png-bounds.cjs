// Run with: node tests/png-bounds.cjs
// The AE importer validates actual PNG files. This tests scanline decoding and alpha placement.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');

const engine = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/png-bounds.jsxinc'), 'utf8'), engine);
const W = 41, H = 31;
const passes = [[0,0,8,8],[4,0,8,8],[0,4,4,8],[2,0,4,4],[0,2,2,4],[1,0,2,2],[0,1,1,2]];
function chunk(id, data) {
    const size = Buffer.alloc(4); size.writeUInt32BE(data.length);
    return Buffer.concat([size, Buffer.from(id), data, Buffer.alloc(4)]);
}
function paeth(a,b,c) {
    let p=a+b-c, x=Math.abs(p-a), y=Math.abs(p-b), z=Math.abs(p-c);
    return x<=y && x<=z ? a : y<=z ? b : c;
}
function fixture(type, depth, interlaced, compression) {
    const hdr=Buffer.alloc(13); hdr.writeUInt32BE(W); hdr.writeUInt32BE(H,4);
    hdr[8]=depth; hdr[9]=type; hdr[12]=Number(interlaced);
    const planes=type===3?1:type===4?2:4, step=Math.max(1,planes*depth/8), rows=[];
    for (const [ox,oy,dx,dy] of interlaced ? passes : [[0,0,1,1]]) {
        let previous=[];
        for (let y=oy;y<H;y+=dy) {
            const bytes=Buffer.alloc(Math.ceil(Math.ceil((W-ox)/dx)*planes*depth/8));
            for (let x=ox,i=0;x<W;x+=dx,i++) {
                const visible=x>=7 && x<=29 && y>=4 && y<=26;
                if(type===3) {if(visible)bytes[Math.floor(i*depth/8)]|=1<<(8-depth-(i*depth)%8);}
                else {
                    for(let j=0;j<step;j++)bytes[i*step+j]=(x*19+y*33+j)&255;
                    bytes[i*step+(planes-1)*depth/8]=visible?255:0;
                }
            }
            const filter=y%5, row=Buffer.alloc(bytes.length+1);row[0]=filter;
            for(let j=0;j<bytes.length;j++){
                const l=bytes[j-step]||0, up=previous[j]||0, ul=previous[j-step]||0;
                row[j+1]=bytes[j]-[0,l,up,(l+up)>>1,paeth(l,up,ul)][filter];
            }
            rows.push(row);previous=bytes;
        }
    }
    const payload=zlib.deflateSync(Buffer.concat(rows),compression);
    return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',hdr),
        chunk('tRNS',Buffer.from([0,255])),chunk('IDAT',payload.subarray(0,7)),chunk('IDAT',payload.subarray(7)),chunk('IEND',Buffer.alloc(0))]);
}
let count=0;
for (const [type,depth] of [[6,8],[6,16],[4,8],[4,16],[3,1],[3,2],[3,4],[3,8]]) {
    for(const interlace of [false,true]) for(const opts of [{level:0},{strategy:zlib.constants.Z_FIXED},{level:9}]) {
        const data=fixture(type,depth,interlace,opts);
        const result=engine.GD_pngBounds({open:()=>true, read:()=>data.toString('latin1'), close:()=>{}});
        assert.deepEqual(Array.from(result).slice(0,4),[7,4,30,27]); count++;
    }
}
console.log(count+' PNG scanline cases passed');
