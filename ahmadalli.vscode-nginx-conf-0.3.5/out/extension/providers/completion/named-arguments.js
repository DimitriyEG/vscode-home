"use strict";
Object.defineProperty(exports, "_completeNameArgs", {
    enumerable: true,
    get: function() {
        return _completeNameArgs;
    }
});
const _vscode = require("vscode");
const _manifest = require("../../hint-data/manifest");
function _completeNameArgs(directiveName) {
    const directives = (0, _manifest.findManifestByName)(directiveName);
    /** key is args, value is module name */ const result = new Map();
    for(let i = 0; i < directives.length; i++){
        const directive = directives[i];
        const args = directive.ci?.args;
        if (!args) continue;
        for(let j = 0; j < args.length; j++){
            const moduleName = result.get(args[j]);
            if (moduleName) result.set(args[j], moduleName + "," + directive.module);
            else result.set(args[j], moduleName);
        }
    }
    if (result.size > 0) {
        const items = [];
        const args = Array.from(result.entries());
        for(let j = 0; j < args.length; j++){
            const [arg, moduleName] = args[j];
            const part = arg.match(/^(\??)(\w+)=(.+)$/);
            if (!part) continue;
            const item = new _vscode.CompletionItem(`${part[2]}=`, _vscode.CompletionItemKind.Field);
            item.detail = moduleName;
            item.insertText = new _vscode.SnippetString(part[1] === "?" ? `${part[2]}\${1:=${part[3]}}` : `${part[2]}=\${1:${part[3]}}`);
            items.push(item);
        }
        if (items.length > 0) return items;
    }
}

//# sourceMappingURL=named-arguments.js.map