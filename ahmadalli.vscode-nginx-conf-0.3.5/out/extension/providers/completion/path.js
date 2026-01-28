"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    _completePath: function() {
        return _completePath;
    },
    _doesDirectiveNeedCompletePath: function() {
        return _doesDirectiveNeedCompletePath;
    }
});
const _vscode = require("vscode");
const _directives = new Set([
    "include",
    "pid",
    "lock_file",
    "ssl_certificate",
    "ssl_certificate_key",
    "ssl_crl",
    "ssl_dhparam",
    "js_include"
]);
function _doesDirectiveNeedCompletePath(directive) {
    if (_directives.has(directive)) return true;
    if (directive.endsWith('_lua_file')) return true;
    return false;
}
async function _completePath(baseUri, input = "") {
    if (/[\/\\]$/.test(input)) input = input.slice(0, input.length - 1) + "/";
    else input += "/..";
    const inputUri = input ? _vscode.Uri.joinPath(baseUri, input) : baseUri;
    const result = [];
    try {
        const files = await _vscode.workspace.fs.readDirectory(inputUri);
        files.filter((it)=>it[1] === _vscode.FileType.Directory).forEach((it)=>result.push(new _vscode.CompletionItem(it[0], _vscode.CompletionItemKind.Folder)));
        files.filter((it)=>it[1] === _vscode.FileType.File).forEach((it)=>result.push(new _vscode.CompletionItem(it[0], _vscode.CompletionItemKind.File)));
    } catch (error) {}
    // noop
    return result;
}

//# sourceMappingURL=path.js.map