"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    logPrefix: function() {
        return logPrefix;
    },
    logger: function() {
        return logger;
    }
});
const _vscode = require("vscode");
const logPrefix = "nginx-conf-hint:";
let _Logger = class _Logger {
    inProduction = true;
    init(context) {
        if (context.extensionMode === _vscode.ExtensionMode.Development || context.extensionMode === _vscode.ExtensionMode.Test) this.inProduction = false;
    }
    verbose(...args) {
        if (this.inProduction) return;
        console.log(logPrefix, ...args);
    }
    log(...args) {
        console.log(logPrefix, ...args);
    }
    error(...args) {
        if (!this.inProduction) return this.fatal(...args);
        console.error(logPrefix, ...args);
    }
    fatal(...args) {
        console.error(logPrefix, ...args);
        const [message, detailObj] = args;
        if (detailObj) {
            let detail = String(detailObj);
            if (detailObj instanceof Error) detail = detailObj.stack;
            _vscode.window.showErrorMessage(`${logPrefix} ${message}`, {
                detail
            });
        } else {
            _vscode.window.showErrorMessage(`${logPrefix} ${message}`);
        }
    }
};
const logger = new _Logger();

//# sourceMappingURL=logger.js.map