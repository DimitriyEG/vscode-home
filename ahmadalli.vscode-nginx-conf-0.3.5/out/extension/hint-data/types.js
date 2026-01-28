"use strict";
Object.defineProperty(exports, "HttpHeaderType", {
    enumerable: true,
    get: function() {
        return HttpHeaderType;
    }
});
var HttpHeaderType;
(function(HttpHeaderType) {
    HttpHeaderType[HttpHeaderType["none"] = 0] = "none";
    HttpHeaderType[HttpHeaderType["request"] = 1] = "request";
    // 01
    HttpHeaderType[HttpHeaderType["response"] = 2] = "response";
    // 10
    HttpHeaderType[HttpHeaderType["both"] = 3] = "both";
})(HttpHeaderType || (HttpHeaderType = {})); // 11

//# sourceMappingURL=types.js.map