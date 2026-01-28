"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    initializeNginxDocument: function() {
        return initializeNginxDocument;
    },
    openDirectiveDoc: function() {
        return openDirectiveDoc;
    },
    openVariableDoc: function() {
        return openVariableDoc;
    }
});
const _vscode = require("vscode");
const _details = require("../hint-data/details");
const _link = require("../hint-data/link");
const _manifest = require("../hint-data/manifest");
const _html_view = require("./html_view");
const _templates = require("./templates");
const _utils = require("./utils");
const docsContentProvider = generateContentProvider();
const htmlView = new _html_view.HTMLView(docsContentProvider);
function getViewColumnForNginxDocs() {
    let col = _vscode.window.activeTextEditor ? _vscode.window.activeTextEditor.viewColumn + 1 : _vscode.ViewColumn.One;
    if (col > _vscode.ViewColumn.Nine) col = _vscode.ViewColumn.Nine;
    return col;
}
function openDocURI(uriString, title) {
    // since 1.33.0
    if (htmlView.supported) return htmlView.loadHTML(uriString, getViewColumnForNginxDocs(), `${title} - Nginx Docs`);
    return _vscode.commands.executeCommand('vscode.previewHtml', _vscode.Uri.parse(uriString));
}
function generateDirectivesHTML(directives, details) {
    const items = details.map((it, i)=>{
        const context = {
            index: i + 1,
            module: directives[i].module,
            link: (0, _link.getNginxExternalDocsLink)(directives[i]),
            html: it.html,
            table: it.table
        };
        return (0, _templates.templateDirectiveItem)(context);
    });
    const context = {
        name: directives[0].name,
        items: items.join('\n'),
        length: items.length == 1 ? '' : `[${items.length}]`
    };
    return (0, _templates.templateDirectiveContainer)(context);
}
function generateVariablesHTML(moduleName, docsHTML) {
    return (0, _templates.templateVariables)({
        module: moduleName,
        doc: docsHTML
    });
}
function generateContentProvider() {
    const provider = {
        provideTextDocumentContent: async (uri)=>{
            // validate document uri
            const parsed = (0, _utils.parseNginxDocsUri)(uri);
            if (!parsed) return `Invalid nginx document uri "${uri.toString()}"`;
            const { type } = parsed;
            if (type === _utils.NginxDocsType.variable) {
                const variableName = parsed.name.replace(/^\$?/, '$');
                const variables = (0, _manifest.findManifestByName)(variableName);
                if (variables.length < 1) return `Unknown Nginx variable "${variableName}"`;
                const variable = variables[0];
                const nginxModule = await (0, _details.getModuleDetails)(variable.module);
                if (!nginxModule) return `Unknown Nginx module "${variable.module}"`;
                return generateVariablesHTML(variable.module, nginxModule.varDocs);
            } else if (type == _utils.NginxDocsType.directive) {
                const directiveName = parsed.name;
                const directives = (0, _manifest.findManifestByName)(directiveName);
                if (directives.length < 1) return `Unknown Nginx directive "${directiveName}"`;
                const modules = await (0, _details.getMultiModuleDetails)(directives.map((it)=>it.module));
                const directiveDetails = modules.filter((it)=>it).map((it)=>it.diretives.get(directiveName));
                return generateDirectivesHTML(directives, directiveDetails);
            }
            return `Invalid document type ${type}`;
        }
    };
    return provider;
}
function initializeNginxDocument(disposable) {
    disposable.push(_vscode.workspace.registerTextDocumentContentProvider(_utils.nginxDocsScheme, docsContentProvider));
    disposable.push(htmlView);
}
function openDirectiveDoc(directiveName) {
    openDocURI((0, _utils.getNginxDocsUri)(_utils.NginxDocsType.directive, directiveName), directiveName);
}
function openVariableDoc(variableName) {
    variableName = variableName.replace(/^\$/, '');
    const docsUri = (0, _utils.getNginxDocsUri)(_utils.NginxDocsType.variable, variableName);
    openDocURI(docsUri, variableName);
}

//# sourceMappingURL=open_nginx_document.js.map