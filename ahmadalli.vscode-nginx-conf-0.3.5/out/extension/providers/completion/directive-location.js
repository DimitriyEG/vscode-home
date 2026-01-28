"use strict";
Object.defineProperty(exports, "getDirectiveLocationCItem", {
    enumerable: true,
    get: function() {
        return getDirectiveLocationCItem;
    }
});
const _vscode = require("vscode");
const _item = require("./item");
/**
 * https://nginx.org/en/docs/http/ngx_http_core_module.html#location
 * https://code.visualstudio.com/docs/editor/userdefinedsnippets
 */ const locationSyntax = [
    [
        "location",
        new _vscode.SnippetString("location ${1:/} {\n\t$0\n}")
    ],
    [
        "location (named)",
        new _vscode.SnippetString("location @${1:name} {\n\t$0\n}")
    ],
    [
        "location (exact match)",
        new _vscode.SnippetString("location = ${1:/uri} {\n\t$0\n}")
    ],
    [
        "location (regexp)",
        new _vscode.SnippetString("location ~* ${1:/uri} {\n\t$0\n}")
    ],
    [
        "location (regexp, case-sensitive)",
        new _vscode.SnippetString("location ~ ${1:/uri} {\n\t$0\n}")
    ],
    [
        "location (^~)",
        new _vscode.SnippetString("location ^~ ${1:/uri} {\n\t$0\n}")
    ]
];
function getDirectiveLocationCItem(directive) {
    return locationSyntax.map((it)=>{
        const citem = (0, _item.getDirectiveCompletionItemBase)(directive);
        citem.label = it[0];
        citem.insertText = it[1];
        return citem;
    });
}

//# sourceMappingURL=directive-location.js.map