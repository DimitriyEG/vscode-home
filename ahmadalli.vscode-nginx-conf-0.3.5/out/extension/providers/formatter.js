"use strict";
Object.defineProperty(exports, "NginxDocumentFormatProvider", {
    enumerable: true,
    get: function() {
        return NginxDocumentFormatProvider;
    }
});
const _vscode = require("vscode");
const _utils = require("./utils");
const _nginxbeautifier = require("../../libs/nginxbeautifier");
const _config = require("./config");
let NginxDocumentFormatProvider = class NginxDocumentFormatProvider {
    constructor(disposables){
        disposables.push(_vscode.languages.registerDocumentFormattingEditProvider(_utils.DOCUMENT_SELECTOR, this));
        disposables.push(_vscode.languages.registerDocumentRangeFormattingEditProvider(_utils.DOCUMENT_SELECTOR, this));
    }
    provideDocumentFormattingEdits(document, options, token) {
        return this.formatDocument(document, null, options);
    }
    provideDocumentRangeFormattingEdits(document, range, options, token) {
        return this.formatDocument(document, range, options);
    }
    formatDocument(document, range, options) {
        const body = document.getText();
        if (options.insertSpaces) {
            const tabSize = options.tabSize || _config.extensionConfig.tabSize;
            const INDENTATION = new Array(tabSize).fill(' ').join('');
            _nginxbeautifier.modifyOptions({
                INDENTATION
            });
        } else {
            _nginxbeautifier.modifyOptions({
                INDENTATION: '\t'
            });
        }
        let cleanLines = _nginxbeautifier.clean_lines(body);
        cleanLines = _nginxbeautifier.join_opening_bracket(cleanLines);
        cleanLines = _nginxbeautifier.perform_indentation(cleanLines);
        if (_config.extensionConfig.enableFormatAlign) {
            cleanLines = _nginxbeautifier.perform_alignment(cleanLines);
        }
        const firstLine = document.lineAt(0);
        const lastLine = document.lineAt(document.lineCount - 1);
        range = range || new _vscode.Range(firstLine.range.start.line, firstLine.range.start.character, lastLine.range.end.line, lastLine.range.end.character);
        const newBody = cleanLines.slice(range.start.line, range.end.line + 1).join(document.eol === _vscode.EndOfLine.LF ? '\n' : '\r\n');
        return [
            _vscode.TextEdit.replace(range, newBody)
        ];
    }
};

//# sourceMappingURL=formatter.js.map