"use strict";
Object.defineProperty(exports, "loadHintDataAsync", {
    enumerable: true,
    get: function() {
        return loadHintDataAsync;
    }
});
const _vscode = require("vscode");
const _logger = require("../logger");
async function loadHintDataAsync(uri) {
    let data;
    try {
        const fileData = await _vscode.workspace.fs.readFile(uri);
        const json = new TextDecoder().decode(fileData);
        data = JSON.parse(json);
        if (!Array.isArray(data)) throw new Error(`Invalid hint data: ${json.slice(0, 128)}...`);
    } catch (error) {
        _logger.logger.error(`load hint data "${uri.path}" failed: ${error.message}`, error);
        return null;
    }
    return data;
}

//# sourceMappingURL=async-loader.js.map