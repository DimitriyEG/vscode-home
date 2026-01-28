"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    getModuleDetails: function() {
        return getModuleDetails;
    },
    getModuleDetailsQuick: function() {
        return getModuleDetailsQuick;
    },
    getMultiModuleDetails: function() {
        return getMultiModuleDetails;
    },
    initHintDataDetails: function() {
        return initHintDataDetails;
    },
    loadModuleDetails: function() {
        return loadModuleDetails;
    }
});
const _vscode = require("vscode");
const _logger = require("../logger");
const _asyncloader = require("./async-loader");
const _enum = require("./enum");
let detailsUri;
// let inBrowser = false;
const preloadModules = [
    'ngx_core_module',
    'ngx_http_core_module'
];
let ModuleDetails = class ModuleDetails {
    diretives = new Map();
    varDocs = '';
};
/** value is module name */ const loadings = new Set();
/** key is module name and value is ModuleDetails */ const modulesMap = new Map();
async function loadModuleDetails(moduleName) {
    if (!detailsUri) {
        _logger.logger.error(`load module "${moduleName}" details failed: detailsUri is not initialized`);
        return null;
    }
    const moduleUri = _vscode.Uri.joinPath(detailsUri, `${moduleName}.json`);
    const items = await (0, _asyncloader.loadHintDataAsync)(moduleUri);
    if (!items) {
        loadings.delete(moduleName);
        return null;
    }
    const details = new ModuleDetails();
    for (const element of items){
        const cols = element;
        switch(cols[0]){
            case _enum.ManifestItemType.DirectiveDetails:
                {
                    const item = {
                        name: cols[1],
                        markdown: cols[2],
                        html: cols[3],
                        notes: cols[4],
                        table: cols[5]
                    };
                    details.diretives.set(item.name, item);
                    break;
                }
            case _enum.ManifestItemType.VariableDetails:
                {
                    details.varDocs += cols[1];
                    break;
                }
        }
    }
    modulesMap.set(moduleName, details);
    loadings.delete(moduleName);
    _logger.logger.verbose(`loaded details of module "${moduleName}"`);
    return details;
}
async function initHintDataDetails(context) {
    detailsUri = _vscode.Uri.joinPath(context.extensionUri, 'assets', 'details');
    const logs = [
        `detailsUri=${detailsUri.toString()}`
    ];
    if (_vscode.env.uiKind === _vscode.UIKind.Web) {
        // inBrowser = true;
        logs.push(`uiKind=Web`);
        logs.push(`indexedDB=${typeof indexedDB}`);
    }
    logs.push(`TextDecoder=${typeof TextDecoder}`);
    _logger.logger.log(logs.join(' '));
    if (preloadModules.length > 0) {
        _logger.logger.log(`start preloading ${preloadModules.length} modules: ${preloadModules}`);
        getMultiModuleDetails(preloadModules);
    }
}
async function getModuleDetails(moduleName) {
    const details = modulesMap.get(moduleName);
    if (!details) return loadModuleDetails(moduleName);
    return details;
}
async function getMultiModuleDetails(moduleNames) {
    return Promise.all(moduleNames.map(getModuleDetails));
}
function getModuleDetailsQuick(moduleName) {
    const details = modulesMap.get(moduleName);
    if (!details && !loadings.has(moduleName)) {
        loadings.add(moduleName);
        loadModuleDetails(moduleName);
    }
    return details;
}

//# sourceMappingURL=details.js.map