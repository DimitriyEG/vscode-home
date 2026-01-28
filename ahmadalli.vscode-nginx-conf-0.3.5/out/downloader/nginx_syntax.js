#!/usr/bin/env node
"use strict";
const _crawlerutils = require("../utils/crawler-utils");
const _config = require("../utils/config");
const _config_url = require("./config_url");
const _fs = require("fs");
main();
async function main() {
    await Promise.all([
        download('original'),
        download('sublime')
    ]).then(()=>{
        _crawlerutils.print.info('downloaded syntax');
    }).catch((error)=>{
        _crawlerutils.print._error(error.message);
    });
}
async function download(syntaxName) {
    const url = _config_url.syntaxURLs[syntaxName];
    const targetFiles = [
        _config.syntaxFiles[syntaxName]
    ];
    let text = await (0, _crawlerutils.getText)(`${syntaxName} syntax`, url);
    text = text.replace('?>', `?>\n<!-- vscode-nginx-conf-hint { syntax-type: ${syntaxName} }  -->`);
    for (const element of targetFiles)(0, _fs.writeFileSync)(element, text);
}

//# sourceMappingURL=nginx_syntax.js.map