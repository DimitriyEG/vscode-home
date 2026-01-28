"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DOCUMENT_SELECTOR: function() {
        return DOCUMENT_SELECTOR;
    },
    NGINX_LANGUAGE_ID: function() {
        return NGINX_LANGUAGE_ID;
    }
});
const NGINX_LANGUAGE_ID = 'nginx';
const DOCUMENT_SELECTOR = [
    NGINX_LANGUAGE_ID
];

//# sourceMappingURL=utils.js.map