"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    _completeNameLocation: function() {
        return _completeNameLocation;
    },
    _doesDirectiveCanUseNamedLocation: function() {
        return _doesDirectiveCanUseNamedLocation;
    }
});
const _vscode = require("vscode");
const _parser = require("../../parser");
const _directives = new Set([
    "error_page",
    "try_files"
]);
function _doesDirectiveCanUseNamedLocation(directive) {
    return _directives.has(directive);
}
function _completeNameLocation(document, input) {
    const { location } = (0, _parser.getNginxConfDefinitionInfo)(document.getText());
    const locationNames = Array.from(new Set(location.map((it)=>it.name)));
    if (locationNames.length < 1) return;
    input = input.toLowerCase();
    return locationNames.map((it)=>{
        if (input && !it.toLowerCase().startsWith(input)) return null;
        const ci = new _vscode.CompletionItem(it, _vscode.CompletionItemKind.Reference);
        ci.insertText = it.slice(1);
        return ci;
    }).filter((it)=>it);
}

//# sourceMappingURL=named-location.js.map