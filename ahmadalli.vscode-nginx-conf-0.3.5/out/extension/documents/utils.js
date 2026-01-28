"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    NginxDocsType: function() {
        return NginxDocsType;
    },
    getNginxDocsUri: function() {
        return getNginxDocsUri;
    },
    nginxDocsAuthority: function() {
        return nginxDocsAuthority;
    },
    nginxDocsScheme: function() {
        return nginxDocsScheme;
    },
    parseNginxDocsUri: function() {
        return parseNginxDocsUri;
    }
});
const nginxDocsScheme = 'nginx-doc';
const nginxDocsAuthority = 'ahmadalli.nginx-conf';
var NginxDocsType;
(function(NginxDocsType) {
    NginxDocsType["directive"] = "directive";
    NginxDocsType["variable"] = "variable";
})(NginxDocsType || (NginxDocsType = {}));
function getNginxDocsUri(type, name) {
    return `${nginxDocsScheme}://${nginxDocsAuthority}/${type}/${name}.html`;
}
function parseNginxDocsUri(uri) {
    if (!uri) return null;
    if (uri.scheme !== nginxDocsScheme || uri.authority !== nginxDocsAuthority) return null;
    const mtx = uri.path.match(/^\/(\w+)\/([\w-]+)/);
    if (!mtx) return null;
    const type = mtx[1];
    if (type !== "directive" && type !== "variable") return null;
    return {
        type,
        name: mtx[2]
    };
}

//# sourceMappingURL=utils.js.map