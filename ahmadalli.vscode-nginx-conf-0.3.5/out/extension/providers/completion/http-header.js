"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    _completeHttpHeader: function() {
        return _completeHttpHeader;
    },
    _doesDirectiveNeedHttpHeader: function() {
        return _doesDirectiveNeedHttpHeader;
    }
});
const _vscode = require("vscode");
const _manifest = require("../../hint-data/manifest");
const _directives = new Set([
    "add_header",
    "auth_http_header",
    "fastcgi_pass_header",
    "fastcgi_hide_header",
    "grpc_hide_header",
    "grpc_set_header",
    "grpc_pass_header",
    "proxy_hide_header",
    "proxy_ignore_headers",
    "proxy_pass_header",
    "proxy_set_header",
    "real_ip_header",
    "scgi_hide_header",
    "scgi_ignore_headers",
    "scgi_pass_header",
    "uwsgi_hide_header",
    "uwsgi_ignore_headers",
    "uwsgi_pass_header"
]);
function _doesDirectiveNeedHttpHeader(directive) {
    if (!_directives.has(directive)) return false;
    return true;
}
function _completeHttpHeader(document, position, currentInput) {
    let headers = (0, _manifest.getHttpHeaders)();
    let prefix;
    const lastDash = currentInput.lastIndexOf("-");
    if (lastDash >= 0) {
        prefix = currentInput.slice(0, lastDash + 1);
        const lcPrefix = prefix.toLowerCase();
        headers = headers.filter((it)=>it.lowercase.startsWith(lcPrefix));
    }
    const range = prefix ? new _vscode.Range(position.translate(0, -prefix.length), position) : null;
    return headers.map((it)=>{
        const ci = new _vscode.CompletionItem(it.name, _vscode.CompletionItemKind.Constant);
        ci.detail = 'HTTP Header';
        if (it.markdown) ci.documentation = new _vscode.MarkdownString(it.markdown);
        if (range) {
            // ci.insertText = it.name.slice(prefix.length);
            ci.range = range;
        }
        return ci;
    });
}

//# sourceMappingURL=http-header.js.map