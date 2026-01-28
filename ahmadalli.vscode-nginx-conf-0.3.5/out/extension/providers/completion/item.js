"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    getDirectiveCompletionItemBase: function() {
        return getDirectiveCompletionItemBase;
    },
    getVariableCompletionItemBase: function() {
        return getVariableCompletionItemBase;
    },
    resolveDirectiveCompletionItem: function() {
        return resolveDirectiveCompletionItem;
    }
});
const _vscode = require("vscode");
const _details = require("../../hint-data/details");
function getDirectiveCompletionItemBase(directive) {
    const moduleName = directive.module;
    const isCoreFunc = moduleName == "ngx_core_module";
    const item = new _vscode.CompletionItem(directive.name, _vscode.CompletionItemKind.Property);
    const documentation = [
        "``` NGINX",
        directive.syntax.join("\n"),
        "```\n"
    ].join("\n");
    item.documentation = new _vscode.MarkdownString(documentation);
    item.detail = isCoreFunc ? "" : moduleName;
    item.module = directive.module;
    item.directive = directive.name;
    //#region insertText
    if (directive.ci?.insert) {
        item.insertText = new _vscode.SnippetString(directive.ci.insert);
    } else {
        item.insertText = new _vscode.SnippetString(directive.def ? // has default value
        directive.def.replace(/^(\w+)(\s+)(.+);$/, (_, a, b, c)=>`${a}${b}\${1:${c}};`) : `${directive.name}\$\{0\};`);
    }
    //#endregion insertText
    //for fuzzy matching
    item.filter = directive.name.split("_");
    //for checking parent block name
    item.contexts = directive.contexts || [];
    return item;
}
async function resolveDirectiveCompletionItem(item) {
    if (!item || !item.module || !item.directive || item.resolved) return item;
    const moduleDetails = await (0, _details.getModuleDetails)(item.module);
    if (moduleDetails) {
        const d = moduleDetails.diretives.get(item.directive);
        if (item.documentation instanceof _vscode.MarkdownString) {
            item.documentation = item.documentation.appendMarkdown(d.markdown);
        }
        item.resolved = true;
    }
    return item;
}
function removeUglyCharactersInCompletionItem(text = "") {
    return text.replace(/&#x(\w{4});/g, (_, hex)=>String.fromCharCode(parseInt(hex, 16))).//remove <code></code> mark
    replace(/“`(.+?)`”/g, "“$1”");
}
function getVariableCompletionItemBase(variable) {
    const item = new _vscode.CompletionItem(variable.name, _vscode.CompletionItemKind.Variable);
    item.documentation = removeUglyCharactersInCompletionItem(variable.desc);
    item.detail = variable.module;
    item.insertText = variable.name.replace(/^\$/, "");
    return item;
}

//# sourceMappingURL=item.js.map