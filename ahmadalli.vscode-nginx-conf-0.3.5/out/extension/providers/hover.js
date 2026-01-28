"use strict";
Object.defineProperty(exports, "NginxHoverProvider", {
    enumerable: true,
    get: function() {
        return NginxHoverProvider;
    }
});
const _vscode = require("vscode");
const _manifest = require("../hint-data/manifest");
const _details = require("../hint-data/details");
const _parser = require("../parser");
const _utils = require("./utils");
const _link = require("../hint-data/link");
const zeroPos = new _vscode.Position(0, 0);
let NginxHoverProvider = class NginxHoverProvider {
    constructor(disposables){
        disposables.push(_vscode.languages.registerHoverProvider(_utils.DOCUMENT_SELECTOR, this));
        disposables.push(_vscode.workspace.onDidOpenTextDocument(this.cleanCache.bind(this)));
    }
    cache = [];
    cleanCache() {
        // logger.verbose(`clean cache`);
        this.cache = [];
    }
    addCache(hover) {
        if (!hover.range) return;
        const cacheSize = this.cache.length;
        if (cacheSize > 3) this.cache = this.cache.slice(cacheSize - 3);
        this.cache.push({
            exp: Date.now() + 2000,
            hover
        });
        return hover;
    }
    getCache(position) {
        const now = Date.now();
        for (const element of this.cache){
            const { exp, hover } = element;
            if (now < exp && hover.range.contains(position)) {
                // logger.verbose(`matched hover cache at range`);
                return hover;
            }
        }
        this.cache = [];
    }
    async provideHover(document, position) {
        const cache = this.getCache(position);
        if (cache) return cache;
        const beforeText = document.getText(new _vscode.Range(zeroPos, position));
        const mtx = document.getText(new _vscode.Range(position, new _vscode.Position(position.line + 1, 0))).match(/^[\w\-]+/);
        const afterWord = mtx ? mtx[0] : "";
        const { c, list, index, v, context } = (0, _parser.getNginxConfCursorContext)(beforeText + afterWord);
        if (c) return null;
        if (list.length === 1) {
            const directiveName = list[0];
            let manifest = (0, _manifest.findManifestByName)(directiveName);
            if (manifest.length === 0) return null;
            if (manifest.length > 1 && context) {
                const _manifest = manifest.filter((it)=>it.contexts.indexOf(context) >= 0);
                if (_manifest.length > 0) manifest = _manifest;
            }
            const [directive] = manifest;
            const link = new _vscode.MarkdownString(`$(book) [goto nginx document](${(0, _link.getNginxExternalDocsLink)(directive)})`);
            link.supportThemeIcons = true;
            const hover = [
                link,
                `**${directive.name}** ${directive.module}` + (directive.since ? `since **${directive.since}**` : "")
            ];
            if (directive.def) hover.push(`default: *${directive.def}*`);
            const moduleDetails = (0, _details.getModuleDetailsQuick)(directive.module);
            if (moduleDetails) {
                const details = moduleDetails.diretives.get(directiveName);
                hover.push(details.markdown);
            }
            const range = new _vscode.Range(document.positionAt(index[0]), document.positionAt(index[0] + directiveName.length));
            return this.addCache(new _vscode.Hover(hover, range));
        }
        if (v) {
            const variableName = v.replace(/^\$?/, "$");
            const manifest = (0, _manifest.findManifestByName)(variableName);
            if (manifest.length === 0) return null;
            const [variable] = manifest;
            const link = new _vscode.MarkdownString(`$(book) [goto nginx document](${(0, _link.getNginxExternalDocsLink)(variable)})`);
            link.supportThemeIcons = true;
            const hover = [
                link,
                `**${variable.name}** ${variable.module}`,
                variable.desc
            ];
            return new _vscode.Hover(hover);
        }
        if (list.length >= 1) {
            const word = list[list.length - 1] || '';
            const lcWord = word.toLowerCase();
            // http header
            const header = (0, _manifest.getHttpHeaders)().find((it)=>it.lowercase === lcWord);
            if (header) {
                let part1 = `HTTP header **${header.name}**`;
                if (header.standard) part1 += ` (${header.standard})`;
                return new _vscode.Hover([
                    part1,
                    header.markdown
                ]);
            }
        }
        return null;
    }
};

//# sourceMappingURL=hover.js.map