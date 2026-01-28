"use strict";
Object.defineProperty(exports, "HTMLView", {
    enumerable: true,
    get: function() {
        return HTMLView;
    }
});
const _vscode = require("vscode");
/**
 * This module is used for newer version VSCode:
 * @see https://code.visualstudio.com/api/extension-guides/webview
 */ let HTMLView = class HTMLView {
    contentProvider;
    disposable;
    urlToWebviewPanel;
    supported;
    constructor(contentProvider){
        this.contentProvider = contentProvider;
        this.disposable = [];
        this.urlToWebviewPanel = new Map();
        this.supported = typeof _vscode.window.createWebviewPanel === 'function';
    }
    dispose() {
        let disposable = this.disposable.pop();
        while(disposable){
            disposable.dispose();
            disposable = this.disposable.pop();
        }
    }
    loadHTML(uri, column, title) {
        return this.getWebview(_vscode.Uri.parse(uri), column, title);
    }
    getWebview(uri, column, title) {
        if (!this.supported) return null;
        const oldWebviewPanel = this.urlToWebviewPanel.get(uri.toString());
        if (oldWebviewPanel) return oldWebviewPanel.webview;
        const webviewPanel = _vscode.window.createWebviewPanel('nginx-conf-hint-html-view', title, column, {
            enableScripts: true,
            retainContextWhenHidden: true
        });
        this.urlToWebviewPanel.set(uri.toString(), webviewPanel);
        webviewPanel.onDidDispose(()=>{
            if (this.urlToWebviewPanel.has(uri.toString())) {
                this.urlToWebviewPanel.delete(uri.toString());
            }
        });
        Promise.resolve(true).then(()=>this.contentProvider.provideTextDocumentContent(uri, undefined)).then((html)=>webviewPanel.webview.html = html);
        return webviewPanel.webview;
    }
};

//# sourceMappingURL=html_view.js.map