"use strict";
Object.defineProperty(exports, "NginxDefinitionProvider", {
    enumerable: true,
    get: function() {
        return NginxDefinitionProvider;
    }
});
const _vscode = require("vscode");
const _parser = require("../parser");
const _utils = require("../utils");
const _utils1 = require("./utils");
let NginxDefinitionProvider = class NginxDefinitionProvider {
    constructor(disposables){
        disposables.push(_vscode.languages.registerDefinitionProvider(_utils1.DOCUMENT_SELECTOR, this));
    }
    async provideDefinition(document, position) {
        const { location } = (0, _parser.getNginxConfDefinitionInfo)(document.getText());
        if (location.length < 1) return null;
        const rangeMap = new _utils.MapList();
        let posName;
        let posDef;
        location.forEach((it)=>{
            const range = new _vscode.Range(document.positionAt(it.begin), document.positionAt(it.end));
            if (range.contains(position)) {
                posName = it.name;
                posDef = it.isDef;
            }
            rangeMap.push(it.name, {
                range,
                isDef: it.isDef
            });
        });
        const range = rangeMap.getList(posName);
        if (range.length > 1) {
            const r = range.filter((it)=>it.isDef !== posDef).map((it)=>new _vscode.Location(document.uri, it.range));
            return r.length > 1 ? r : r[0];
        }
        return null;
    }
};

//# sourceMappingURL=definition.js.map