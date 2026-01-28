"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    AssertLevel: function() {
        return AssertLevel;
    },
    DuplicateChecker: function() {
        return DuplicateChecker;
    },
    JsonFileWriter: function() {
        return JsonFileWriter;
    },
    SimpleHttpCache: function() {
        return SimpleHttpCache;
    },
    assert: function() {
        return assert;
    },
    assertAxiosTextResponse: function() {
        return assertAxiosTextResponse;
    },
    assertInnerText: function() {
        return assertInnerText;
    },
    assertLength: function() {
        return assertLength;
    },
    blue: function() {
        return blue;
    },
    bold: function() {
        return bold;
    },
    cyan: function() {
        return cyan;
    },
    debugElements: function() {
        return debugElements;
    },
    dim: function() {
        return dim;
    },
    enableHTMLSupportedInMarkdown: function() {
        return enableHTMLSupportedInMarkdown;
    },
    findElements: function() {
        return findElements;
    },
    getElementInfo: function() {
        return getElementInfo;
    },
    getElementsInfo: function() {
        return getElementsInfo;
    },
    getErrorMessage: function() {
        return getErrorMessage;
    },
    getHTMLDoc: function() {
        return getHTMLDoc;
    },
    getMarkdownHelpFromElement: function() {
        return getMarkdownHelpFromElement;
    },
    getText: function() {
        return getText;
    },
    green: function() {
        return green;
    },
    hasEnv: function() {
        return hasEnv;
    },
    isCheerioElements: function() {
        return isCheerioElements;
    },
    italic: function() {
        return italic;
    },
    loadHtml: function() {
        return _cheerio.load;
    },
    matchElementsByText: function() {
        return matchElementsByText;
    },
    minifierHTML: function() {
        return minifierHTML;
    },
    print: function() {
        return print;
    },
    red: function() {
        return red;
    },
    resolveURL: function() {
        return resolveURL;
    },
    setIndentStyle: function() {
        return setIndentStyle;
    },
    toMarkdown: function() {
        return toMarkdown;
    },
    underline: function() {
        return underline;
    },
    writeJSON: function() {
        return writeJSON;
    },
    yellow: function() {
        return yellow;
    }
});
const _axios = require(//#region main
// template: crawler-utils.ts
// author:   hangxingliu
// license:  MIT
// version:  2024-03-17
//
"axios");
const _cheerio = require("cheerio");
const _crypto = require("crypto");
const _https = require("https");
const _path = require("path");
const _assert = require("assert");
const _fs = require("fs");
//
//#region terminal style
const hasEnv = typeof process !== "undefined" && process.env ? true : false;
const bold = (str)=>`\x1b[1m${str}\x1b[22m`;
const italic = (str)=>`\x1b[3m${str}\x1b[23m`;
const underline = (str)=>`\x1b[4m${str}\x1b[24m`;
const dim = (str)=>`\x1b[2m${str}\x1b[22m`;
const blue = (str)=>`\x1b[34m${str}\x1b[39m`;
const cyan = (str)=>`\x1b[36m${str}\x1b[39m`;
const green = (str)=>`\x1b[32m${str}\x1b[39m`;
const yellow = (str)=>`\x1b[33m${str}\x1b[39m`;
const red = (str)=>`\x1b[31m${str}\x1b[39m`;
//#endregion terminal style
//
//
//#region the format for output
let indentStyle = "\t";
function setIndentStyle(style) {
    indentStyle = style;
}
//#endregion the format for output
//
//
//#region printer
let DiagnosticCollector = class DiagnosticCollector {
    stack = [];
    warnings = [];
    resetWarnings() {
        this.warnings.length = 0;
    }
    enter(context) {
        this.stack.push(context);
    }
    leave() {
        this.stack.pop();
    }
    warn(msg) {
        this.warnings.push(msg);
    }
};
let Printer = class Printer extends DiagnosticCollector {
    static OK = " ~ " + green("OK");
    static WARN = " ! " + yellow("WARN");
    static ERROR = " ! " + red("ERROR");
    static INFO = "   " + blue("INFO");
    static DONE = blue(bold("DONE"));
    info(msg) {
        console.log(Printer.INFO, msg);
    }
    debug(msg) {
        console.log(dim("  debug " + msg));
    }
    _error(error) {
        console.error(Printer.ERROR, error);
    }
    warn(msg) {
        super.warn(msg);
        console.warn(Printer.WARN, msg);
    }
    start(msg) {
        console.log(`>  ${msg} ...`);
    }
    allDone() {
        console.log(Printer.DONE);
    }
};
const print = new Printer();
//#endregion printer
//
function getErrorMessage(err) {
    if (!err) return `Unknown Error`;
    if (typeof err === "string") return err;
    if (typeof err === "object") {
        const { message } = err;
        if (typeof message === "string") return message;
    }
    return String(err);
}
var AssertLevel;
//
//#region assert functions
(function(AssertLevel) {
    AssertLevel["WARNING"] = "warning";
    AssertLevel["ERROR"] = "error";
})(AssertLevel || (AssertLevel = {}));
function assertLength(name, arrayOrString, cond, level = "error") {
    const actualLen = arrayOrString?.length;
    let op;
    let expectedLen;
    let ok = false;
    if (typeof cond === "number") {
        op = "=";
        expectedLen = cond;
    } else {
        const mtx = cond.match(/(==?|>=?|<=?)(\d+)/);
        op = mtx[1];
        expectedLen = parseInt(mtx[2], 10);
    }
    if (op === "=" || op === "==") ok = actualLen === expectedLen;
    else if (op === ">=") ok = actualLen >= expectedLen;
    else if (op === ">") ok = actualLen > expectedLen;
    else if (op === "<") ok = actualLen < expectedLen;
    else if (op === "<=") ok = actualLen <= expectedLen;
    if (!ok) {
        const errPrefix = `The length of ${bold(name)} is ${actualLen}, it does not match:`;
        if (level === "error") throw new Error(`${errPrefix} ${cond}`);
        print.warn(`${errPrefix} ${cond}`);
    }
    return arrayOrString;
}
function assert(name, actual, expected) {
    if (Array.isArray(expected) && Array.isArray(actual)) {
        assertLength(name, actual, `=${expected.length}`);
        for(let i = 0; i < expected.length; i++)assert(`${name}[${i}]`, actual[i], expected[i]);
        return;
    }
    try {
        (0, _assert.deepStrictEqual)(actual, expected);
    } catch (error) {
        let errMsg = `${bold(name)} should be equal to\n  ${JSON.stringify(expected)}\n`;
        errMsg += `But the actual value is\n  ${JSON.stringify(actual)}`;
        throw new Error(errMsg);
    }
}
function assertAxiosTextResponse(name, res) {
    if (res.status !== 200) throw new Error(`status code of ${bold(name)} is ${res.status}, but not 200`);
    if (!res.data || typeof res.data !== "string") {
        if (Buffer.isBuffer(res.data)) return res.data.toString("utf8");
        throw new Error(`response is not a valid string, headers=${JSON.stringify(res.headers)}`);
    }
    return res.data;
}
//#endregion assert functions
//
let DuplicateChecker = class DuplicateChecker {
    _hasDuplicate = false;
    set = new Set();
    hasDuplicate() {
        return this._hasDuplicate;
    }
    check(element) {
        if (this.set.has(element)) {
            print.warn(`Found duplicate ${element}`);
            this._hasDuplicate = true;
        }
        this.set.add(element);
    }
};
let SimpleHttpCache = class SimpleHttpCache {
    cacheDir;
    static instance;
    static init(...args) {
        SimpleHttpCache.instance = new SimpleHttpCache(...args);
        return SimpleHttpCache.instance;
    }
    enabled;
    /** Map<input, sha1sum>, where input is the `JSON.stringify([url, context])`  */ cachedKeys;
    manifestFile;
    constructor(cacheDir){
        this.cacheDir = cacheDir;
        this.cachedKeys = new Map();
        this.enabled = true;
        if (hasEnv && process.env.NO_CACHE) {
            this.enabled = false;
            print.warn(`HTTP persistent cache is disabled by env NO_CACHE`);
            print.resetWarnings();
        }
        if (!(0, _fs.existsSync)(cacheDir)) {
            print.start(`Creating cache directory: ${cacheDir}`);
            (0, _fs.mkdirSync)(cacheDir);
        }
        this.manifestFile = (0, _path.resolve)(cacheDir, "manifest.txt");
    }
    getKey(url, context) {
        const input = JSON.stringify([
            url,
            context
        ]);
        let sha1 = this.cachedKeys.get(input);
        if (!sha1) {
            sha1 = (0, _crypto.createHash)("sha1").update(input).digest("hex");
            this.cachedKeys.set(input, sha1);
        }
        return sha1;
    }
    get(url, context) {
        if (!this.enabled) return;
        const key = this.getKey(url, context);
        const cacheFile = (0, _path.resolve)(this.cacheDir, key);
        if (!(0, _fs.existsSync)(cacheFile)) return;
        print.debug(`Matched http cache "${key}"`);
        return (0, _fs.readFileSync)(cacheFile);
    }
    set(resp, url, context) {
        const key = this.getKey(url, context);
        const cacheFile = (0, _path.resolve)(this.cacheDir, key);
        (0, _fs.writeFileSync)(cacheFile, resp);
        const manifest = {
            url,
            context,
            cache: cacheFile,
            createdAt: new Date()
        };
        (0, _fs.appendFileSync)(this.manifestFile, JSON.stringify(manifest, null, "\t") + "\n");
    }
};
function createDefaultHttpsAgent() {
    return new _https.Agent({
        keepAlive: true
    });
}
function getHttpsAgent() {
    const envNames = [
        `HTTPS_PROXY`,
        `https_proxy`,
        `HTTP_PROXY`,
        `http_proxy`,
        `ALL_PROXY`,
        `all_proxy`
    ];
    if (!hasEnv) return createDefaultHttpsAgent();
    for (const envName of envNames){
        const env = process.env[envName];
        if (!env || typeof env !== "string") continue;
        if (/^https?:\/\//i.test(env)) {
            print.info(`The proxy "${env}" will be used for https requests`);
            const { HttpsProxyAgent } = require("https-proxy-agent");
            return new HttpsProxyAgent(env);
        }
    }
    return createDefaultHttpsAgent();
}
let httpsAgent;
async function getText(name, url, context) {
    if (!httpsAgent) httpsAgent = getHttpsAgent();
    print.debug(`Getting http resource ${bold(name)} from ${underline(url)} ...`);
    const cache = SimpleHttpCache.instance?.get(url, context);
    if (cache) return cache.toString("utf-8");
    let response;
    try {
        response = await (0, _axios.default)(url, {
            proxy: false,
            httpsAgent
        });
    } catch (error) {
        throw new Error(`Failed to get response: ${getErrorMessage(error)}`);
    }
    const text = assertAxiosTextResponse(name, response);
    SimpleHttpCache.instance?.set(text, url, context);
    return text;
}
async function getHTMLDoc(name, url, context) {
    const html = await getText(name, url, context);
    return (0, _cheerio.load)(html);
}
function isCheerioElements($) {
    if (!$) return false;
    if (typeof $.find !== "function") return false;
    if (typeof $.parent !== "function") return false;
    return true;
}
function getElementInfo(el, baseName = "") {
    if (!el) return `${baseName}NULL`;
    let name = `${baseName}${el.tagName || ""}`;
    const { id, class: _class } = el.attribs;
    if (id) name += `#${id.match(/\s/) ? JSON.stringify(id) : id}`;
    if (_class) name += `.${_class}`.replace(/\s+/g, ".");
    return name;
}
function getElementsInfo(elements, baseName = "elements") {
    const result = [];
    elements.each((i, el)=>{
        result.push(getElementInfo(el, `${baseName}[${i}] `));
    });
    return result;
}
function debugElements(elements, baseName = "elements") {
    const info = getElementsInfo(elements, baseName);
    if (info.length === 0) console.log(`elements.length = 0`);
    info.forEach((it)=>console.log(it));
}
function matchElementsByText(elements, text, opts) {
    const { allowDuplicate, allowMissing, caseSensitive } = opts;
    const deleteSubstr = opts.deleteSubstr || [
        "¶"
    ];
    const cleanText = (t)=>{
        t = String(t || "").trim().replace(/\s+/g, " ");
        for (const substr of deleteSubstr)t = t.replaceAll(substr, "");
        t = t.trim().replace(/\s+/g, " ");
        return caseSensitive ? t : t.toLocaleLowerCase();
    };
    const result = [];
    const matchedCount = new Map();
    text.forEach((t)=>{
        const clean = cleanText(t);
        if (matchedCount.has(clean)) throw new Error(`Duplicate text "${t}"`);
        matchedCount.set(clean, 0);
    });
    const len = elements.length;
    const debugInfo = [];
    for(let i = 0; i < len; i++){
        const element = elements.eq(i);
        const raw = elements[i];
        const name = getElementInfo(raw, `elements[${i}] `);
        const innerText = cleanText(element.text());
        const count = matchedCount.get(innerText);
        if (typeof count === "number") {
            if (!allowDuplicate && count > 0) throw new Error(`${name} has duplicate text "${element.text()}"`);
            matchedCount.set(innerText, count + 1);
            result.push(raw);
        } else {
            debugInfo.push(`${name}: ${innerText}`);
        }
    }
    if (!allowMissing) {
        let missing = 0;
        matchedCount.forEach((count, text)=>{
            if (count > 0) return;
            print.warn(`Can not match the element with the text "${text}"`);
            missing++;
        });
        if (missing > 0) {
            debugInfo.forEach((it)=>print._error(it));
            throw new Error(`there are ${missing} text can not be matched`);
        }
    }
    return result;
}
function assertInnerText(elements, text, opts) {
    const { caseSensitive, ignoreWhiteSpace } = opts;
    const trim = ignoreWhiteSpace || opts.trim;
    const cleanText = (t)=>{
        t = String(t || "");
        if (trim) t = t.trim();
        t = t.replace(/\s+/g, ignoreWhiteSpace ? "" : " ");
        return caseSensitive ? t : t.toLocaleLowerCase();
    };
    text.forEach((t, i)=>{
        const raw = elements[i];
        if (!raw) throw new Error(`elements[${i}] is not an element. but expected text of it is "${t}"`);
        const element = elements.eq(i);
        const name = getElementInfo(raw, `elements[${i}] `);
        const innerText = cleanText(element.text());
        const clean = cleanText(t);
        if (innerText === clean) return;
        let errMsg = `The inner text of ${name} is "${innerText}"`;
        errMsg += ` and it does not match the expected text "${clean}"`;
        throw new Error(errMsg);
    });
}
function findElements($, selector, len, parentName) {
    let findFn;
    if (isCheerioElements($)) {
        findFn = $.find.bind($);
        if (!parentName) parentName = getElementInfo($[0]);
    } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        findFn = $;
        if (!parentName) parentName = "Document";
    }
    let result;
    try {
        result = findFn(selector);
    } catch (error) {
        print._error(error);
        throw new Error(`Failed to find elements from ${parentName} by "${selector}"`);
    }
    // print.debug(`found ${result.length} elements from ${parentName} by "${selector}"`);
    if (len !== null && len !== undefined) assertLength(`"${selector}" in ${parentName}`, result, len, "error");
    return result;
}
function minifierHTML(html) {
    const minifier = require("html-minifier");
    return minifier.minify(html, {
        removeComments: true,
        collapseWhitespace: true
    });
}
function resolveURL(from, to) {
    const resolvedUrl = new URL(to, new URL(from, "resolve://"));
    if (resolvedUrl.protocol === "resolve:") {
        // `from` is a relative URL.
        const { pathname, search, hash } = resolvedUrl;
        return pathname + search + hash;
    }
    return resolvedUrl.toString();
}
//
//#region html to markdown
let turndownService;
let turndownHTMLSupported = false;
function enableHTMLSupportedInMarkdown(enabled = true) {
    turndownHTMLSupported = enabled;
}
function toMarkdown(html) {
    if (!turndownService) {
        const Turndown = require("turndown");
        const { gfm } = require("turndown-plugin-gfm");
        turndownService = new Turndown({
            headingStyle: "atx",
            hr: "***"
        });
        turndownService.use(gfm);
    }
    turndownService.addRule("fix-nested-code", {
        filter (node, options) {
            const { nodeName } = node;
            if (nodeName !== "CODE") return false;
            // #text
            const childTags = Array.from(node.childNodes).filter((it)=>it.nodeName && !it.nodeName.startsWith("#"));
            if (childTags.length === 0) return false;
            // console.log(childTags.map((it) => [it.nodeName, it.textContent]));
            return true;
        },
        replacement (content, node, options) {
            if (turndownHTMLSupported) {
                const html = node["outerHTML"];
                if (typeof html === "string") {
                    // simple replace for removing class names
                    return html.replace(/(<\w+)\s+class="(.+?)"/g, "$1");
                }
            }
            return "`" + node.textContent + "`";
        }
    });
    return turndownService.turndown(html);
}
function getMarkdownHelpFromElement($el) {
    const $links = $el.find("a");
    for(let i = 0; i < $links.length; i++){
        const $link = $links.eq(i);
        const href = $link.attr("href");
        if (href && href.endsWith("#")) $link.attr("href", href.replace(/#$/, ""));
    }
    const html = $el.html();
    return toMarkdown(html || "");
}
//#endregion html to markdown
//
function writeJSON(filePath, object) {
    (0, _fs.writeFileSync)(filePath, JSON.stringify(object, null, indentStyle) + "\n");
}
let JsonFileWriter = class JsonFileWriter {
    filePath;
    stream;
    constructor(filePath){
        this.filePath = filePath;
    }
    writeItem(item) {
        if (!this.stream) {
            this.stream = (0, _fs.createWriteStream)(this.filePath);
            this.stream.write("[\n");
        } else {
            this.stream.write(",\n");
        }
        this.stream.write(JSON.stringify(item));
    }
    writeItems(items) {
        for (const item of items)this.writeItem(item);
    }
    async close() {
        if (!this.stream) return;
        const stream = this.stream;
        this.stream = undefined;
        stream.write("\n]");
        await new Promise((resolve, reject)=>stream.close((err)=>err ? reject(err) : resolve()));
    }
} //#endregion main
;

//# sourceMappingURL=crawler-utils.js.map