"use strict";
Object.defineProperty(exports, "_completeDirectives", {
    enumerable: true,
    get: function() {
        return _completeDirectives;
    }
});
const _vscode = require("vscode");
const _manifest = require("../../hint-data/manifest");
const _config = require("../config");
const _directivelocation = require("./directive-location");
const _item = require("./item");
function _completeDirectives(cursorContext) {
    const { list, context: nginxContext } = cursorContext;
    if (nginxContext === "types") return this.completeMediaType(list[0] || "");
    if (nginxContext === "map") return;
    // Empty preifx
    const inputPrefix = list[0];
    if (!inputPrefix) {
        return new _vscode.CompletionList((0, _manifest.getDirectivesManifest)().onEmpty.map(_item.getDirectiveCompletionItemBase), true);
    }
    const lcPrefix = inputPrefix.toLowerCase();
    const matchedDirectives = [];
    const addDirectives = (directives)=>{
        if (_config.extensionConfig.enableStrictCompletion && nginxContext) {
            directives.forEach((it)=>{
                if (it.contexts.indexOf(nginxContext) == -1 && it.contexts[0] != "any") return;
                if (testPrefix(it, lcPrefix)) matchedDirectives.push(it);
            });
        } else {
            directives.forEach((it)=>{
                if (testPrefix(it, lcPrefix)) matchedDirectives.push(it);
            });
        }
    };
    // end of addDirectives
    const manifest = (0, _manifest.getDirectivesManifest)();
    addDirectives(manifest.core);
    if (_config.extensionConfig.hasJsModule) addDirectives(manifest.js);
    if (_config.extensionConfig.hasLuaModule) addDirectives(manifest.lua);
    const result = [];
    for(let i = 0; i < matchedDirectives.length; i++){
        const directive = matchedDirectives[i];
        switch(directive.name){
            case "location":
                result.push(...(0, _directivelocation.getDirectiveLocationCItem)(directive));
                break;
            default:
                result.push((0, _item.getDirectiveCompletionItemBase)(directive));
                break;
        }
    }
    return result;
}
function testPrefix(item, lcPrefix) {
    if (item.name.startsWith(lcPrefix)) return true;
    if (item.filters.findIndex((it)=>it.startsWith(lcPrefix)) >= 0) return true;
    return false;
}

//# sourceMappingURL=directives.js.map