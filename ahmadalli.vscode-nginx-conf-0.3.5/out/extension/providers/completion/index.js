"use strict";
Object.defineProperty(exports, "NginxCompletionItemsProvider", {
    enumerable: true,
    get: function() {
        return NginxCompletionItemsProvider;
    }
});
const _vscode = require(/* eslint-disable @typescript-eslint/no-unused-vars */ "vscode");
const _manifest = require("../../hint-data/manifest");
const _logger = require("../../logger");
const _parser = require("../../parser");
const _item = require("./item");
const _config = require("../config");
const _utils = require("../utils");
const _mediatypes = require("../../hint-data/media-types");
const _path = require("./path");
const _namedarguments = require("./named-arguments");
const _namedlocation = require("./named-location");
const _httpheader = require("./http-header");
const _directives = require("./directives");
const zeroPos = new _vscode.Position(0, 0);
let NginxCompletionItemsProvider = class NginxCompletionItemsProvider {
    mediaTypePrefixItems = [];
    constructor(disposables){
        disposables.push(_vscode.languages.registerCompletionItemProvider(_utils.DOCUMENT_SELECTOR, this, "$", "/", " ", "@", "-"));
        this.mediaTypePrefixItems = _mediatypes.mediaTypePrefixes.map((it)=>{
            const item = new _vscode.CompletionItem(`${it}/`, _vscode.CompletionItemKind.Value);
            item.detail = "Media Type";
            return item;
        });
    }
    createMediaTypeCompletionItem(mediaType) {
        const [it, description] = mediaType;
        const item = new _vscode.CompletionItem(it, _vscode.CompletionItemKind.Value);
        if (description) item.detail = description;
        return item;
    }
    async provideCompletionItems(document, position, token, context) {
        try {
            const result = await this._provideCompletionItems(document, position, token, context);
            return result;
        } catch (error) {
            _logger.logger.error(error);
        }
    }
    async _provideCompletionItems(document, position, token, context) {
        const beforeText = document.getText(new _vscode.Range(zeroPos, position));
        const cursorContext = (0, _parser.getNginxConfCursorContext)(beforeText);
        // in comment
        if (cursorContext.c) return null;
        const { n, v, list } = cursorContext;
        // typing directive
        if (list.length === (n ? 0 : 1)) {
            const result = (0, _directives._completeDirectives)(cursorContext);
            if (result) return result;
        }
        const currentInput = n || list.length === 0 ? "" : list[list.length - 1];
        // complete file
        if ((0, _path._doesDirectiveNeedCompletePath)(list[0]) && (n || list.length > 1)) {
            return (0, _path._completePath)(_vscode.Uri.joinPath(document.uri, ".."), currentInput);
        }
        // variable
        if (v || v === "") {
            const variables = (0, _manifest.getVariablesManifest)();
            let list = variables.core.map(_item.getVariableCompletionItemBase);
            if (_config.extensionConfig.hasJsModule) list = list.concat(variables.js.map(_item.getVariableCompletionItemBase));
            if (_config.extensionConfig.hasLuaModule) list = list.concat(variables.lua.map(_item.getVariableCompletionItemBase));
            return list;
        }
        const completePos = list.length - (n ? 0 : 1);
        const completeHeaderPos = (0, _httpheader._doesDirectiveNeedHttpHeader)(list[0]);
        if (completeHeaderPos === true) return (0, _httpheader._completeHttpHeader)(document, position, currentInput);
        // other args
        if (n && !list[0].startsWith("$")) return (0, _namedarguments._completeNameArgs)(list[0]);
        // use named location
        if (currentInput[0] === "@" && (0, _namedlocation._doesDirectiveCanUseNamedLocation)(list[0])) return (0, _namedlocation._completeNameLocation)(document, currentInput);
    }
    async resolveCompletionItem(item) {
        return (0, _item.resolveDirectiveCompletionItem)(item);
    }
    async completeMediaType(input) {
        const index = input.indexOf("/");
        if (index >= 0) {
            const prefix = input.slice(0, index);
            const partialSuffix = input.slice(index + 1).toLowerCase();
            let suffix = _mediatypes.mediaTypePrefixSet.has(prefix) ? _mediatypes.mediaTypes[prefix] : [];
            if (partialSuffix) suffix = suffix.filter((it)=>it[0].toLowerCase().startsWith(partialSuffix));
            let incomplete = false;
            if (suffix.length >= 200) {
                suffix = suffix.slice(0, 200);
                incomplete = true;
            }
            return new _vscode.CompletionList(suffix.map(this.createMediaTypeCompletionItem), incomplete);
        }
        return this.mediaTypePrefixItems;
    }
};

//# sourceMappingURL=index.js.map