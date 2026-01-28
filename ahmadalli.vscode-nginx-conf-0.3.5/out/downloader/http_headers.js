"use strict";
const _url = require("url");
const _config = require("../utils/config");
const _config_url = require("./config_url");
const _crawlerutils = require("../utils/crawler-utils");
const _typesmanifest = require("../types-manifest");
main().catch((error)=>console.error(error.stack));
async function main() {
    _crawlerutils.SimpleHttpCache.init(_config.cacheDir);
    // English
    {
        const baseUrl = _config_url.httpHeadersWikiURLs.en;
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("en"));
        const html = await (0, _crawlerutils.getText)("english wikipedia", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            $cols.eq(0).find("sup").remove();
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(1), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            const example = [];
            const $example = $cols.eq(2).find("code");
            (0, _crawlerutils.assertLength)(`example code of "${headerNames[0]}"`, $example, ">=1");
            $example.each((i, el)=>{
                const code = $(el).text().trim();
                example.push(code);
            });
            const moreInfo = [];
            if ($cols.length > 3) {
                const status = normalizeStatus($cols.eq(3).text());
                moreInfo.push(status);
            }
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description,
                    example,
                    ...moreInfo
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #Request_fields");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        let $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        const $resH2 = $("h2 #Response_fields");
        (0, _crawlerutils.assertLength)("response fields h2", $resH2, 1);
        $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("response fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpResHeader);
            }
        }
        output.close();
    }
    // zh-Hans
    {
        const baseUrl = _config_url.httpHeadersWikiURLs["zh-Hans"];
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("zh-Hans"));
        const html = await (0, _crawlerutils.getText)("zh-Hans wikipedia", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(1), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #请求字段");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        let $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        const $resH2 = $("h2 #回应字段");
        (0, _crawlerutils.assertLength)("response fields h2", $resH2, 1);
        $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("response fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpResHeader);
            }
        }
        output.close();
    }
    // zh-Hant-TW
    {
        const baseUrl = _config_url.httpHeadersWikiURLs["zh-Hant-TW"];
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("zh-Hant-TW"));
        const html = await (0, _crawlerutils.getText)("zh-Hant-TW wikipedia", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(1), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #请求字段");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        let $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        const $resH2 = $("h2 #回应字段");
        (0, _crawlerutils.assertLength)("response fields h2", $resH2, 1);
        $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("response fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpResHeader);
            }
        }
        output.close();
    }
    // zh-Hant-HK
    {
        const baseUrl = _config_url.httpHeadersWikiURLs["zh-Hant-HK"];
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("zh-Hant-HK"));
        const html = await (0, _crawlerutils.getText)("zh-Hant-HK wikipedia", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(1), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #请求字段");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        let $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        const $resH2 = $("h2 #回应字段");
        (0, _crawlerutils.assertLength)("response fields h2", $resH2, 1);
        $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("response fields table", $tables, 2);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpResHeader);
            }
        }
        output.close();
    }
    // es
    {
        const baseUrl = _config_url.httpHeadersWikiURLs.es;
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("es"));
        const html = await (0, _crawlerutils.getText)("es", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(1), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #Cabeceras_de_petición");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        const $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 1);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        output.close();
    }
    // de
    {
        const baseUrl = _config_url.httpHeadersWikiURLs.de;
        const output = new _crawlerutils.JsonFileWriter(_config.manifestFiles.httpHeaders("de"));
        const html = await (0, _crawlerutils.getText)("de", baseUrl);
        const $ = (0, _crawlerutils.loadHtml)(html);
        const handleEnglishRow = ($row, type)=>{
            const $cols = $row.find("td");
            if ($cols.length === 0) return;
            const headerNames = normalizeHeaderName($cols.eq(0).text());
            const description = getDescriptionMarkdown($cols.eq(2), baseUrl);
            if (!description) _crawlerutils.print.warn(`header ${headerNames[0]} has no description`);
            for(let j = 0; j < headerNames.length; j++){
                const headerName = headerNames[j];
                output.writeItem(j === 0 ? [
                    type,
                    headerName,
                    description
                ] : [
                    type,
                    headerName,
                    -1
                ]);
            }
        };
        const $reqH2 = $("h2 #Anfrage-Headerfelder");
        (0, _crawlerutils.assertLength)("request fields h2", $reqH2, 1);
        const $tables = getNextTables($reqH2.parent(), "h2");
        (0, _crawlerutils.assertLength)("request fields table", $tables, 1);
        for (const element of $tables){
            const $rows = element.find("tr");
            for(let row = 0; row < $rows.length; row++){
                const $row = $rows.eq(row);
                handleEnglishRow($row, _typesmanifest.ManifestItemType.HttpReqHeader);
            }
        }
        output.close();
    }
    if (_crawlerutils.print.warnings.length > 0) console.log(`Total warnings:   ${(0, _crawlerutils.bold)(_crawlerutils.print.warnings.length)}`);
}
function getDescriptionMarkdown($el, baseUrl) {
    const $links = $el.find("a");
    for(let i = 0; i < $links.length; i++){
        const $link = $links.eq(i);
        const href = $link.attr("href");
        if (href) $link.attr("href", resolveURL(baseUrl, href));
    }
    return (0, _crawlerutils.toMarkdown)($el.html()).trim();
}
function resolveURL(from, to) {
    const resolvedUrl = new _url.URL(to, new _url.URL(from, "resolve://"));
    if (resolvedUrl.protocol === "resolve:") {
        // `from` is a relative URL.
        const { pathname, search, hash } = resolvedUrl;
        return pathname + search + hash;
    }
    return resolvedUrl.toString();
}
function getNextTables($el, endTag) {
    endTag = endTag.toUpperCase();
    let $ptr = $el.next();
    const $tables = [];
    while($ptr.length === 1){
        const tagName = $ptr[0].tagName.toUpperCase();
        if (tagName === endTag) break;
        else if (tagName === "TABLE") $tables.push($ptr);
        $ptr = $ptr.next();
    }
    return $tables;
}
function normalizeStatus(_status) {
    const status = _status.trim().toLowerCase();
    if (status.startsWith("obsolete")) return "Obsolete";
    if (status.startsWith("permanent")) return "Permanent";
    if (status.startsWith("provisional")) return "Provisional";
    if (status.startsWith("experimental")) return "Experimental";
    throw new Error(`Invalid standard status ${JSON.stringify(_status)}`);
}
function normalizeHeaderName(_name) {
    // remove foot notes
    const names = _name.replace(/\[\w+]/g, "").split(/[,;]/).map((it)=>it.trim()).filter((it)=>it);
    for (const element of names)if (!/^[\w\-éèáàöäü]+$/gi.test(element)) throw new Error(`Invalid http header name ${JSON.stringify(_name)} ${element}`);
    return names;
}

//# sourceMappingURL=http_headers.js.map