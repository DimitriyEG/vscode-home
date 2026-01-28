"use strict";
Object.defineProperty(exports, "MapList", {
    enumerable: true,
    get: function() {
        return MapList;
    }
});
let MapList = class MapList extends Map {
    push(key, ...items) {
        const value = this.get(key);
        if (!value) this.set(key, items);
        else value.push(...items);
    }
    getList(key) {
        return this.get(key) || [];
    }
    getKeys() {
        return Array.from(this.keys());
    }
};

//# sourceMappingURL=utils.js.map