"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    findManifestByName: function() {
        return findManifestByName;
    },
    getDirectivesManifest: function() {
        return getDirectivesManifest;
    },
    getHttpHeaders: function() {
        return getHttpHeaders;
    },
    getVariablesManifest: function() {
        return getVariablesManifest;
    },
    initHintDataManifest: function() {
        return initHintDataManifest;
    },
    initI18nManifest: function() {
        return initI18nManifest;
    }
});
const _types = require("./types");
const _enum = require("./enum");
const _i18n = require("./i18n");
const _vscode = require("vscode");
const _asyncloader = require("./async-loader");
const pushToMap = (map, key, value)=>{
    const list = map.get(key);
    if (list) list.push(value);
    else map.set(key, [
        value
    ]);
};
const allDirectives = new Map();
const directives = {
    onEmpty: [],
    core: [],
    js: [],
    lua: []
};
const allVariables = new Map();
const variables = {
    core: [],
    js: [],
    lua: []
};
const allHttpHeaders = [];
function getDirectivesManifest() {
    return directives;
}
function getVariablesManifest() {
    return variables;
}
function getHttpHeaders() {
    return allHttpHeaders;
}
function findManifestByName(input) {
    if (input[0] === "$") return allVariables.get(input) || [];
    return allDirectives.get(input) || [];
}
function initHintDataManifest() {
    const _core = require("../../../assets/manifest/core.json");
    const _js = require("../../../assets/manifest/js.json");
    const _lua = require("../../../assets/manifest/lua.json");
    process(_core, "core");
    process(_js, "js");
    process(_lua, "lua");
    initHttpHeaders();
    function process(items, storageType) {
        let index2modName = [];
        let exmod = undefined;
        if (storageType === "js") exmod = "js";
        else if (storageType === "lua") exmod = "lua";
        for(let i = 0; i < items.length; i++){
            const col = items[i];
            switch(col[0]){
                case _enum.ManifestItemType.ModuleNames:
                    index2modName = col.map((it)=>String(it));
                    break;
                case _enum.ManifestItemType.Directive:
                    {
                        const modName = String(index2modName[col[5]] || "");
                        const name = String(col[1] || "");
                        if (!name) break;
                        const filters = name.split("_").map((it)=>it.toLowerCase());
                        const item = {
                            name,
                            syntax: col[2],
                            def: col[3],
                            contexts: col[4],
                            module: modName,
                            since: col[6],
                            link: col[7],
                            ci: col[8],
                            filters,
                            exmod
                        };
                        if (modName === "ngx_core_module") directives.onEmpty.push(item);
                        pushToMap(allDirectives, item.name, item);
                        directives[storageType].push(item);
                        break;
                    }
                case _enum.ManifestItemType.Variable:
                    {
                        const modName = String(index2modName[col[3]] || "");
                        const item = {
                            name: col[1],
                            desc: col[2],
                            module: modName,
                            since: col[4],
                            link: col[5],
                            ci: col[6]
                        };
                        pushToMap(allVariables, item.name, item);
                        variables[storageType].push(item);
                        break;
                    }
            }
        }
    }
}
function initHttpHeaders() {
    const _headers = require("../../../assets/manifest/http_headers.en.json");
    const headerBaseType = new Map();
    let prevItem;
    for(let index = 0; index < _headers.length; index++){
        const header = _headers[index];
        const name = String(header[1] || "");
        if (!name) continue;
        let type = headerBaseType.get(name) || _types.HttpHeaderType.none;
        if (header[0] === _enum.ManifestItemType.HttpReqHeader) type += _types.HttpHeaderType.request;
        else if (header[0] === _enum.ManifestItemType.HttpResHeader) type += _types.HttpHeaderType.response;
        if (!type) continue;
        const _description = header[2];
        let item;
        if (typeof _description === "string") {
            // full item
            item = {
                type,
                name,
                lowercase: name.toLowerCase(),
                markdown: _description,
                example: header[3],
                standard: String(header[4] || "")
            };
        } else if (_description === -1 && prevItem) {
            // noop
            item = {
                ...prevItem,
                name,
                lowercase: name.toLowerCase()
            };
        } else {
            continue;
        }
        prevItem = item;
        if (!headerBaseType.has(name)) allHttpHeaders.push(item);
        headerBaseType.set(name, type);
    }
}
async function initI18nManifest(context) {
    const language = (0, _i18n.getLangNameForManifest)();
    if (language === 'en') return;
    const manifestUri = _vscode.Uri.joinPath(context.extensionUri, 'assets', 'manifest');
    //#region http headers
    const httpHeadersFile = _vscode.Uri.joinPath(manifestUri, `http_headers.${language}.json`);
    const items = await (0, _asyncloader.loadHintDataAsync)(httpHeadersFile);
    const namesToMarkdown = new Map();
    if (items) {
        for(let i = 0; i < items.length; i++){
            const it = items[i];
            const name = String(it[1] || '');
            if (!name) continue;
            namesToMarkdown.set(name, String(it[2] || ''));
        }
        for(let i = 0; i < allHttpHeaders.length; i++){
            const header = allHttpHeaders[i];
            const markdown = namesToMarkdown.get(header.name);
            if (markdown) header.markdown = markdown + '\n\n' + header.markdown;
        }
    }
} //#endregion http headers

//# sourceMappingURL=manifest.js.map