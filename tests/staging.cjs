// Check the intervals most likely to regress when re-exporting the editable layout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = {};
for (const file of ['motion.jsxinc', 'staging.jsxinc']) {
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src', file), 'utf8'), context);
}
const staging = context.GD_STAGING;
const motion = context.GD_MOTION;
for (const [cue, , part, parts, start, end, keys] of staging.layout) {
    assert(cue >= 0 && cue < motion.cues.length);
    assert(part >= 0 && part < parts);
    assert(start >= 0 && start < end && end <= motion.frames);
    assert.equal(keys[0][0], start);
    let previous = start - 1;
    for (const [frame, x, y, right, bottom] of keys) {
        assert(previous < frame && frame < end);
        assert(right > x && bottom > y);
        previous = frame;
    }
}
function visible(frame, style) {
    return staging.layout.filter(([, kind, , , a, b]) => kind === style && a <= frame && frame < b);
}
assert.equal(visible(2000, 'plate').length, 4);
for (let f = 5128; f < 5132; f++) assert.equal(visible(f, 'exit').length, 6);
assert.equal(visible(5132, 'exit').length, 0);
for (const f of [1533, 4422]) {
    assert(staging.negative[f][1].length);
    assert.equal(staging.entryExposure.tones[f].length, staging.entryExposure.regions.length);
}
for (const [frame, [, cells]] of Object.entries(motion.folds)) {
    assert.equal(staging.windTone[frame].length, cells.length);
}
console.log('Staging intervals, plate geometry and lens counts passed.');
