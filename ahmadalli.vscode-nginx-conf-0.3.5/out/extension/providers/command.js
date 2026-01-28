"use strict";
Object.defineProperty(exports, "NginxCommandProvider", {
    enumerable: true,
    get: function() {
        return NginxCommandProvider;
    }
});
const _vscode = require("vscode");
const _utils = require("./utils");
const _open_nginx_document = require("../documents/open_nginx_document");
const _manifest = require("../hint-data/manifest");
const _logger = require("../logger");
let NginxCommandProvider = class NginxCommandProvider {
    constructor(disposables){
        (0, _open_nginx_document.initializeNginxDocument)(disposables);
        disposables.push(_vscode.commands.registerCommand('nginx-conf-hint.showDocument', ()=>{
            const editor = _vscode.window.activeTextEditor;
            if (!editor || editor.document.languageId != _utils.NGINX_LANGUAGE_ID) return _logger.logger.fatal('Have not opened a nginx configuration document!');
            const { document, selection } = editor;
            let text = (selection.isEmpty ? document.getText(document.getWordRangeAtPosition(selection.start)) : document.getText(selection)).trim();
            console.log("request open nginx document: " + text);
            if (!text) return _logger.logger.fatal(`There not any word around cursor or selected!`);
            text = text.trim();
            if ((0, _manifest.findManifestByName)(text)?.length > 0) return (0, _open_nginx_document.openDirectiveDoc)(text);
            if ((0, _manifest.findManifestByName)(text.replace(/^\$?/, '$'))?.length > 0) return (0, _open_nginx_document.openVariableDoc)(text);
            return _logger.logger.fatal(`"${text}" is not a nginx directive or nginx embedded variables!`);
        }));
    }
};

//# sourceMappingURL=command.js.map