"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    cacheDir: function() {
        return cacheDir;
    },
    detailsDir: function() {
        return detailsDir;
    },
    detailsFile: function() {
        return detailsFile;
    },
    docsTemplateTarget: function() {
        return docsTemplateTarget;
    },
    docsTemplatesDir: function() {
        return docsTemplatesDir;
    },
    hintDataDir: function() {
        return hintDataDir;
    },
    luaSnippetFile: function() {
        return luaSnippetFile;
    },
    manifestDir: function() {
        return manifestDir;
    },
    manifestFiles: function() {
        return manifestFiles;
    },
    mediaTypeDir: function() {
        return mediaTypeDir;
    },
    mediaTypeFile: function() {
        return mediaTypeFile;
    },
    projectDir: function() {
        return projectDir;
    },
    snippetDir: function() {
        return snippetDir;
    },
    syntaxFiles: function() {
        return syntaxFiles;
    },
    syntaxesDir: function() {
        return syntaxesDir;
    }
});
const _path = require("path");
const projectDir = (0, _path.resolve)(__dirname, '../..');
const cacheDir = (0, _path.resolve)(projectDir, 'cache');
const syntaxesDir = (0, _path.resolve)(projectDir, 'src/syntax/references');
const hintDataDir = (0, _path.resolve)(projectDir, 'hint_data');
const manifestDir = (0, _path.resolve)(projectDir, 'assets/manifest');
const detailsDir = (0, _path.resolve)(projectDir, 'assets/details');
const snippetDir = (0, _path.resolve)(projectDir, 'assets/snippets');
const mediaTypeDir = (0, _path.resolve)(projectDir, 'assets/mediatypes');
const docsTemplatesDir = (0, _path.resolve)(__dirname, '../extension/documents/templates');
const docsTemplateTarget = (0, _path.resolve)(docsTemplatesDir, 'index.ts');
const syntaxFiles = {
    original: (0, _path.resolve)(syntaxesDir, 'shanoor.nginx.tmLanguage'),
    sublime: (0, _path.resolve)(syntaxesDir, 'sublime.nginx.tmLanguage')
};
const manifestFiles = {
    core: (0, _path.resolve)(manifestDir, 'core.json'),
    js: (0, _path.resolve)(manifestDir, 'js.json'),
    lua: (0, _path.resolve)(manifestDir, 'lua.json'),
    httpHeaders: (language)=>(0, _path.resolve)(manifestDir, `http_headers.${language}.json`)
};
const detailsFile = (moduleName)=>(0, _path.resolve)(detailsDir, `${moduleName}.json`);
const mediaTypeFile = (prefix)=>(0, _path.resolve)(mediaTypeDir, `${prefix}.json`);
const luaSnippetFile = (0, _path.resolve)(snippetDir, 'lua.json');

//# sourceMappingURL=config.js.map