"use strict";
Object.defineProperty(exports, "getLangNameForManifest", {
    enumerable: true,
    get: function() {
        return getLangNameForManifest;
    }
});
const _vscode = require("vscode");
function getLangNameForManifest() {
    const lang = _vscode.env.language.toLowerCase();
    if (lang.startsWith('de')) return 'de';
    if (lang.startsWith('es')) return 'es';
    if (lang.startsWith('zh-cn')) return 'zh-Hans';
    if (lang.startsWith('zh')) return 'zh-Hant-TW';
    return 'en';
}

//# sourceMappingURL=i18n.js.map