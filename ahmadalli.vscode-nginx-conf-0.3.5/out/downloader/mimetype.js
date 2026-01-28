#!/usr/bin/env node
"use strict";
const _config = require("../utils/config");
const _crawlerutils = require("../utils/crawler-utils");
const _config_url = require("./config_url");
main().catch((e)=>console.error(e));
async function main() {
    _crawlerutils.SimpleHttpCache.init(_config.cacheDir);
    const html = await (0, _crawlerutils.getText)("Media Types", _config_url.mediaTypesURL);
    const $ = (0, _crawlerutils.loadHtml)(html);
    const streams = {};
    const $links = $("table tr td:nth-child(2) a");
    console.log(`found ${$links.length} media types`);
    for(let i = 0, i2 = $links.length; i < i2; i++){
        const $link = $links.eq(i);
        const mediaType = $link.text().trim();
        const mtx = mediaType.match(/^(\w+)\/([\w\.\-+]+)$/);
        if (!mtx) throw new Error(`$links[${i}] is invalid media type "${$link.text()}"`);
        const $name = $link.parents("tr").children("td:nth-child(1)");
        const mediaTypeName = $name.text().trim();
        if (!mediaTypeName) throw new Error(`$links[${i}] is invalid media type "${$name.text()}"`);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const [_, prefix, suffix] = mtx;
        let stream = streams[prefix];
        if (!stream) {
            stream = new _crawlerutils.JsonFileWriter((0, _config.mediaTypeFile)(prefix));
            streams[prefix] = stream;
            console.log(`new mime type prefix: "${prefix}"`);
        }
        if (suffix === mediaTypeName) stream.writeItem([
            suffix
        ]);
        else stream.writeItem([
            suffix,
            mediaTypeName
        ]);
    }
    Object.keys(streams).forEach((it)=>streams[it].close());
}

//# sourceMappingURL=mimetype.js.map