"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ExtensionConfiguration: function() {
        return ExtensionConfiguration;
    },
    extensionConfig: function() {
        return extensionConfig;
    }
});
const _vscode = require("vscode");
let ExtensionConfiguration = class ExtensionConfiguration {
    //#region vscode configurations
    enableStrictCompletion = true;
    enableFormatAlign = false;
    externalModules = [];
    tabSize = 4;
    //#endregion vscode configurations
    hasJsModule = false;
    hasLuaModule = false;
    reload = ()=>{
        const config = _vscode.workspace.getConfiguration('nginx-conf-hint');
        this.enableStrictCompletion = config.get('enableStrictCompletion', true);
        this.enableFormatAlign = !!config.get('format', {
            align: false
        }).align;
        this.externalModules = config.get('externalModules', []);
        this.tabSize = _vscode.workspace.getConfiguration("editor").get("tabSize", 4);
        this.hasJsModule = this.externalModules.indexOf('js') >= 0;
        this.hasLuaModule = this.externalModules.indexOf('lua') >= 0;
    };
};
const extensionConfig = new ExtensionConfiguration();

//# sourceMappingURL=config.js.map