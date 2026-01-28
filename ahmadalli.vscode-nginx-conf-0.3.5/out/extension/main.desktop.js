"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    activate: function() {
        return activate;
    },
    deactivate: function() {
        return deactivate;
    }
});
const _vscode = require("vscode");
const _config = require("./providers/config");
const _completion = require("./providers/completion");
const _link = require("./providers/link");
const _definition = require("./providers/definition");
const _formatter = require("./providers/formatter");
const _hover = require("./providers/hover");
const _signature = require("./providers/signature");
const _command = require("./providers/command");
const _logger = require("./logger");
const _manifest = require("./hint-data/manifest");
const _details = require("./hint-data/details");
function activate(context) {
    const startedAt = Date.now();
    console.log('nginx-conf-hint activating...');
    _logger.logger.init(context);
    (0, _manifest.initHintDataManifest)();
    (0, _manifest.initI18nManifest)(context);
    (0, _details.initHintDataDetails)(context);
    const subscriptions = context.subscriptions;
    const disposable = [];
    _config.extensionConfig.reload();
    new _link.NginxDocumentLinkProvider(disposable);
    new _definition.NginxDefinitionProvider(disposable);
    new _completion.NginxCompletionItemsProvider(disposable);
    new _hover.NginxHoverProvider(disposable);
    new _signature.NginxSignatureProvider(disposable);
    new _command.NginxCommandProvider(disposable);
    new _formatter.NginxDocumentFormatProvider(disposable);
    subscriptions.push(_vscode.workspace.onDidChangeConfiguration(()=>{
        _config.extensionConfig.reload();
    }));
    subscriptions.push(...disposable);
    const elapsed = Date.now() - startedAt;
    console.log(`nginx-conf-hint activated (+${elapsed}ms)`);
}
function deactivate() {} // noop

//# sourceMappingURL=main.desktop.js.map