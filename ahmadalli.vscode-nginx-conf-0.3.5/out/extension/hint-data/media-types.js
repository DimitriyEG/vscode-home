"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    mediaTypePrefixSet: function() {
        return mediaTypePrefixSet;
    },
    mediaTypePrefixes: function() {
        return mediaTypePrefixes;
    },
    mediaTypes: function() {
        return mediaTypes;
    }
});
const mediaTypes = {
    application: require("../../../assets/mediatypes/application.json"),
    audio: require("../../../assets/mediatypes/audio.json"),
    font: require("../../../assets/mediatypes/font.json"),
    image: require("../../../assets/mediatypes/image.json"),
    multipart: require("../../../assets/mediatypes/multipart.json"),
    text: require("../../../assets/mediatypes/text.json"),
    video: require("../../../assets/mediatypes/video.json")
};
const mediaTypePrefixes = Object.keys(mediaTypes);
const mediaTypePrefixSet = new Set(mediaTypePrefixes);

//# sourceMappingURL=media-types.js.map