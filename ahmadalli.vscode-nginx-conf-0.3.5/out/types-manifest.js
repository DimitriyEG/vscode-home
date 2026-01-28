"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ManifestItemType: function() {
        return ManifestItemType;
    },
    isManifestItemForDirective: function() {
        return isManifestItemForDirective;
    },
    isManifestItemForDirectiveDetails: function() {
        return isManifestItemForDirectiveDetails;
    },
    isManifestItemForHttpReqHeader: function() {
        return isManifestItemForHttpReqHeader;
    },
    isManifestItemForHttpResHeader: function() {
        return isManifestItemForHttpResHeader;
    },
    isManifestItemForModuleNames: function() {
        return isManifestItemForModuleNames;
    },
    isManifestItemForVariable: function() {
        return isManifestItemForVariable;
    },
    isManifestItemForVariableDetails: function() {
        return isManifestItemForVariableDetails;
    }
});
var ManifestItemType;
(function(ManifestItemType) {
    ManifestItemType[ManifestItemType["ModuleNames"] = 1] = "ModuleNames";
    ManifestItemType[ManifestItemType["Directive"] = 2] = "Directive";
    ManifestItemType[ManifestItemType["Variable"] = 3] = "Variable";
    ManifestItemType[ManifestItemType["DirectiveDetails"] = 4] = "DirectiveDetails";
    ManifestItemType[ManifestItemType["VariableDetails"] = 5] = "VariableDetails";
    ManifestItemType[ManifestItemType["HttpReqHeader"] = 6] = "HttpReqHeader";
    ManifestItemType[ManifestItemType["HttpResHeader"] = 7] = "HttpResHeader";
})(ManifestItemType || (ManifestItemType = {}));
/** @example "ngx_http_access_module" */ /** @example "accept_mutex" */ /** @example ["on | off"] */ /** @example "accept_mutex off;" */ /** @example ["events"] */ /** The index of its module name */ /** @example "1.9.11" */ /** A uri to this directive's docs */ /** The index of its module name */ /** @example "1.9.11" */ /** A uri to this directive's docs */ //
//
//
function isManifestItemForModuleNames(row) {
    return row && row[0] === 1;
}
function isManifestItemForDirective(row) {
    return row && row[0] === 2;
}
function isManifestItemForVariable(row) {
    return row && row[0] === 3;
}
function isManifestItemForDirectiveDetails(row) {
    return row && row[0] === 4;
}
function isManifestItemForVariableDetails(row) {
    return row && row[0] === 5;
}
function isManifestItemForHttpReqHeader(row) {
    return row && row[0] === 6;
}
function isManifestItemForHttpResHeader(row) {
    return row && row[0] === 7;
}

//# sourceMappingURL=types-manifest.js.map