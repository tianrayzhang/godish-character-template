#target aftereffects
#include "src/motion.jsxinc"
#include "src/png-bounds.jsxinc"
#include "src/rig.jsxinc"
(function(){
    if(!app.project || !GD.find("Master")){alert("Open a built character template first.");return;}
    var w=new Window("dialog","Character template / 模板设置");
    var menu=w.add("dropdownlist",undefined,["Import audio / 导入音乐","Closed-eye pose / 设置闭眼图","Import 93 lyric lines / 导入 93 行歌词","Position smoke / 调整烟雾起点"]);
    menu.selection=0;var buttons=w.add("group");buttons.add("button",undefined,"Cancel",{name:"cancel"});buttons.add("button",undefined,"OK",{name:"ok"});
    if(w.show()!==1)return;
    var mode=menu.selection.index;
    if(mode===3){var c=GD.find("Smoke");c.openInViewer();c.layer("Smoke origin").selected=true;return;}
    var f=File.openDialog(["Select local audio","Select a registered transparent PNG","Select UTF-8 text"][mode]);if(!f)return;
    app.beginUndoGroup("Template options");
    try {
        if(mode===0)GD.music(f);
        if(mode===1)GD.swap(f,true);
        if(mode===2){f.encoding="UTF-8";if(!f.open("r"))throw Error(f.error);var raw=f.read();f.close();GD.lyrics(raw);}
    }catch(e){alert(e.toString());}finally{app.endUndoGroup();}
})();
