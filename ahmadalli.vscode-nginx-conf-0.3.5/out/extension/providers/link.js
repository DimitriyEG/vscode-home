"use strict";
Object.defineProperty(exports, "NginxDocumentLinkProvider", {
    enumerable: true,
    get: function() {
        return NginxDocumentLinkProvider;
    }
});
const _vscode = require("vscode");
const _utils = require("./utils");
let NginxDocumentLinkProvider = class NginxDocumentLinkProvider {
    constructor(disposables){
        disposables.push(_vscode.languages.registerDocumentLinkProvider(_utils.DOCUMENT_SELECTOR, this));
    }
    async provideDocumentLinks(document, token) {
        const INCLUDE_REGEXP = /(include\s+['"]?)(\S+)(?:$|['";])/g;
        const code = document.getText();
        const result = [];
        let matched = null;
        try {
            while((matched = INCLUDE_REGEXP.exec(code)) != null){
                const p = matched[2];
                const uri = _vscode.Uri.joinPath(document.uri, "..", p);
                try {
                    const stat = await _vscode.workspace.fs.stat(uri);
                    if (stat.type !== _vscode.FileType.File && stat.type !== _vscode.FileType.SymbolicLink) continue;
                } catch (error) {
                    continue;
                }
                const offset1 = matched.index + matched[1].length, offset2 = offset1 + matched[2].length;
                result.push(new _vscode.DocumentLink(new _vscode.Range(document.positionAt(offset1), document.positionAt(offset2)), uri));
            }
        } catch (ex) {
            console.error(ex);
        }
        return result;
    }
    resolveDocumentLink(link) {
        return link;
    }
};

//# sourceMappingURL=link.js.map