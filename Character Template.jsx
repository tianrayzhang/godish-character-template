#target aftereffects
#include "src/motion.jsxinc"
#include "src/png-bounds.jsxinc"
#include "src/rig.jsxinc"
(function () {
    if(!app.project) app.newProject();
    var file=File.openDialog("Choose a transparent full-body PNG / 选择透明全身 PNG");
    if(!file)return;
    app.beginUndoGroup("Build or swap character");
    try {GD.build(file);}
    catch(e){alert("Character template\n"+e.toString()+"\nLine "+e.line);}
    finally {app.endUndoGroup();}
})();
