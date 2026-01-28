"use strict";
Object.defineProperty(exports, "NginxSignatureProvider", {
    enumerable: true,
    get: function() {
        return NginxSignatureProvider;
    }
});
const _vscode = require("vscode");
const _utils = require("./utils");
const _parser = require("../parser");
const _manifest = require("../hint-data/manifest");
const _details = require("../hint-data/details");
const zeroPos = new _vscode.Position(0, 0);
let NginxSignatureProvider = class NginxSignatureProvider {
    constructor(disposables){
        disposables.push(_vscode.languages.registerSignatureHelpProvider(_utils.DOCUMENT_SELECTOR, this, " "));
    }
    provideSignatureHelp(document, position, token, context) {
        const beforeText = document.getText(new _vscode.Range(zeroPos, position));
        const { c, list, context: nginxContext } = (0, _parser.getNginxConfCursorContext)(beforeText);
        if (c) return null;
        if (list.length > 0) {
            const directiveName = list[0];
            let manifest = (0, _manifest.findManifestByName)(directiveName);
            if (manifest.length === 0) return null;
            if (manifest.length > 1 && context) {
                const _manifest = manifest.filter((it)=>it.contexts.indexOf(nginxContext) >= 0);
                if (_manifest.length > 0) manifest = _manifest;
            }
            const syntax = [];
            const description = [];
            manifest.forEach((it)=>{
                it.syntax.forEach((s)=>{
                    const ms = new _vscode.MarkdownString(it.module);
                    const moduleDetails = (0, _details.getModuleDetailsQuick)(it.module);
                    if (moduleDetails) {
                        const details = moduleDetails.diretives.get(it.name);
                        if (details) ms.appendMarkdown('\n\n' + details.markdown);
                    }
                    syntax.push(s);
                    description.push(ms);
                });
            });
            const help = new _vscode.SignatureHelp();
            help.activeSignature = 0;
            help.signatures = syntax.map((s, index)=>new _vscode.SignatureInformation(s, description[index]));
            return help;
        }
    }
};

//# sourceMappingURL=signature.js.map