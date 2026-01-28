"use strict";
Object.defineProperty(exports, "syntaxPatterns", {
    enumerable: true,
    get: function() {
        return syntaxPatterns;
    }
});
const _matchnames = require("./match-names");
const _repository = require("./repository");
const _enum = require("../extension/hint-data/enum");
const commonDirectiveNames = new Set();
const _directives = [
    ...require('../../assets/manifest/core.json'),
    ...require('../../assets/manifest/js.json')
];
// ...require('../../assets/manifest/lua.json'),
_directives.forEach((it)=>it[0] === _enum.ManifestItemType.Directive && commonDirectiveNames.add(String(it[1])));
const blockDirectives = [
    'events',
    'http',
    'mail',
    'stream',
    'server',
    'location',
    'limit_except',
    'if',
    'upstream',
    'types',
    'map'
];
blockDirectives.forEach((it)=>commonDirectiveNames.delete(it));
const noBodyDirectives = _directives.filter((it)=>{
    if (it[0] !== _enum.ManifestItemType.Directive) return false;
    const syntax = it[2];
    if (syntax.length !== 1) return false;
    const s = syntax[0].replace(/\s+/g, '');
    return s === "";
}).map((it)=>String(it[1]));
noBodyDirectives.forEach((it)=>commonDirectiveNames.delete(it));
const skipDirectives = [
    'return',
    'rewrite'
];
skipDirectives.forEach((it)=>commonDirectiveNames.delete(it));
const directivesGroupBy = Array.from(groupByPrefix(Array.from(commonDirectiveNames)).entries());
const commentPattern = {
    match: /\#.*/,
    name: _matchnames.names.comment
};
/**
 * @see https://macromates.com/manual/en/language_grammars
 *
 * this is an array with the actual rules used to parse the document. In this example there are two rules (line 6-8 and 9-17). Rules will be explained in the next section.
 */ const syntaxPatterns = [
    commentPattern,
    // support OpenResty
    {
        name: _matchnames.names.meta.context('lua'),
        begin: /\b((?:content|rewrite|access|init_worker|init|set|log|balancer|ssl_(?:client_hello|session_fetch|certificate))_by_lua(?:_block)?)\s*\{/,
        end: /\}/,
        beginCaptures: {
            '1': _matchnames.names.contextDirective
        },
        contentName: _matchnames.names.embedded.lua,
        patterns: [
            {
                include: 'source.lua'
            }
        ]
    },
    {
        name: _matchnames.names.meta.context('lua'),
        begin: /\b((?:content|rewrite|access|init_worker|init|set|log|balancer|ssl_(?:client_hello|session_fetch|certificate))_by_lua)\s*'/,
        end: /'/,
        beginCaptures: {
            '1': _matchnames.names.contextDirective
        },
        contentName: _matchnames.names.embedded.lua,
        patterns: [
            {
                include: 'source.lua'
            }
        ]
    },
    ...blockDirectives.map((it)=>{
        switch(it){
            case 'location':
                {
                    // expaned patterns for 'location'
                    // Syntax:	location [ = | ~ | ~* | ^~ ] uri { ... }
                    // location @name { ... }
                    // Default:	—
                    // Context:	server, location
                    const name = _matchnames.names.meta.context(it);
                    return [
                        {
                            name,
                            begin: /\b(location) +([\^]?~[\*]?|=) +(.*?)\{/,
                            end: /\}/,
                            beginCaptures: {
                                '1': _matchnames.names.contextDirective,
                                '2': _matchnames.names.operator,
                                '3': _matchnames.names.string.regexp
                            },
                            patterns: [
                                {
                                    include: '$self'
                                }
                            ]
                        },
                        {
                            name,
                            begin: /\b(location) +(.*?)\{/,
                            end: /\}/,
                            beginCaptures: {
                                '1': _matchnames.names.contextDirective,
                                '2': _matchnames.names.entityName.context
                            },
                            patterns: [
                                {
                                    include: '$self'
                                }
                            ]
                        }
                    ];
                }
            case 'upstream':
                {
                    return {
                        name: _matchnames.names.meta.context(it),
                        begin: /\b(upstream) +(.*?)\{/,
                        end: /\}/,
                        beginCaptures: {
                            '1': _matchnames.names.contextDirective,
                            '2': _matchnames.names.entityName.context
                        },
                        patterns: [
                            {
                                include: '$self'
                            }
                        ]
                    };
                }
            case 'if':
                {
                    return {
                        name: _matchnames.names.meta.context(it),
                        begin: /\b(if) +\(/,
                        end: /\)/,
                        beginCaptures: {
                            '1': _matchnames.names.controlKeyword
                        },
                        patterns: [
                            {
                                include: _repository.includeRepo.if_condition
                            }
                        ]
                    };
                }
            case 'map':
                {
                    return {
                        name: _matchnames.names.meta.context(it),
                        /** map $http_user_agent $mobile { */ begin: /\b(map) +(\$)([A-Za-z0-9\_]+) +(\$)([A-Za-z0-9\_]+) *\{/,
                        end: /\}/,
                        beginCaptures: {
                            '1': _matchnames.names.contextDirective,
                            '2': _matchnames.names.$,
                            '3': _matchnames.names.variable.parameter,
                            '4': _matchnames.names.$,
                            '5': _matchnames.names.variable.other
                        },
                        patterns: [
                            {
                                include: _repository.includeRepo.values
                            },
                            {
                                match: ';',
                                name: _matchnames.names.terminator
                            },
                            commentPattern
                        ]
                    };
                }
            default:
                return {
                    name: _matchnames.names.meta.context(it),
                    begin: new RegExp(`\\b(${it}) +\\{`),
                    end: /\}/,
                    beginCaptures: {
                        '1': _matchnames.names.contextDirective
                    },
                    patterns: [
                        {
                            include: '$self'
                        }
                    ]
                };
        }
    }),
    {
        name: _matchnames.names.meta.block,
        begin: /\{/,
        end: /\}/,
        patterns: [
            {
                include: '$self'
            }
        ]
    },
    {
        begin: /\b(return)\b/,
        end: ';',
        beginCaptures: {
            '1': _matchnames.names.controlKeyword
        },
        patterns: [
            {
                include: _repository.includeRepo.values
            }
        ]
    },
    {
        begin: /\b(rewrite)\s+/,
        end: '(last|break|redirect|permanent)?(;)',
        beginCaptures: {
            '1': _matchnames.names.directiveKeyword
        },
        endCaptures: {
            '1': _matchnames.names.otherKeyword,
            '2': _matchnames.names.terminator
        },
        patterns: [
            {
                include: _repository.includeRepo.values
            }
        ]
    },
    {
        begin: /\b(server)\s+/,
        end: ';',
        beginCaptures: {
            '1': _matchnames.names.directiveKeyword
        },
        endCaptures: {
            '1': _matchnames.names.terminator
        },
        patterns: [
            {
                include: _repository.includeRepo.server_parameters
            }
        ]
    },
    {
        comment: 'Directives without value',
        begin: '\\b(' + noBodyDirectives.join('|') + ')\\b',
        end: '(;|$)',
        beginCaptures: {
            '1': _matchnames.names.directiveKeyword
        },
        endCaptures: {
            '1': _matchnames.names.terminator
        }
    },
    ...directivesGroupBy.map(([prefix, suffix])=>{
        if (!prefix) {
            return {
                begin: '(["\'\\s]|^)(' + suffix.join('|') + ')(["\'\\s]|$)',
                end: /;/,
                beginCaptures: {
                    '1': _matchnames.names.directiveKeyword,
                    '2': _matchnames.names.directiveKeyword,
                    '3': _matchnames.names.directiveKeyword
                },
                endCaptures: {
                    '0': _matchnames.names.terminator
                },
                patterns: [
                    {
                        include: _repository.includeRepo.values
                    }
                ]
            };
        }
        return {
            begin: '(["\'\\s]|^)(' + prefix + ')(' + suffix.join('|') + ')(["\'\\s]|$)',
            end: /;/,
            beginCaptures: {
                '1': _matchnames.names.directiveKeyword,
                '2': _matchnames.names.directiveKeyword,
                '3': _matchnames.names.directiveKeyword,
                '4': _matchnames.names.directiveKeyword
            },
            endCaptures: {
                '0': _matchnames.names.terminator
            },
            patterns: [
                {
                    include: _repository.includeRepo.values
                }
            ]
        };
    }),
    {
        comment: 'Unknown directives',
        begin: /\b([a-zA-Z0-9\_]+)\s+/,
        end: /(;|$)/,
        beginCaptures: {
            '1': _matchnames.names.unknownDirective
        },
        endCaptures: {
            '1': _matchnames.names.terminator
        },
        patterns: [
            {
                include: _repository.includeRepo.values
            }
        ]
    },
    {
        comment: 'media types to file extension',
        begin: /\b([a-z]+\/[A-Za-z0-9\-\.\+]+)\b/,
        end: /(;)/,
        beginCaptures: {
            '1': _matchnames.names.string.mediaType
        },
        endCaptures: {
            '1': _matchnames.names.terminator
        },
        patterns: [
            {
                include: _repository.includeRepo.values
            }
        ]
    }
];
function groupByPrefix(strings) {
    const mapList = new Map();
    const emptyPrefix = [];
    for (const element of strings){
        const str = element;
        let index = str.indexOf('_');
        if (index <= 0) {
            emptyPrefix.push(str);
            continue;
        }
        index++;
        const prefix = str.slice(0, index);
        const suffix = str.slice(index);
        if (!suffix) {
            emptyPrefix.push(str);
            continue;
        }
        const list = mapList.get(prefix);
        if (list) {
            list.push(suffix);
            continue;
        }
        mapList.set(prefix, [
            suffix
        ]);
    }
    const keys = Array.from(mapList.keys());
    for (const element of keys){
        const key = element;
        const values = mapList.get(key);
        if (values.length > 1) continue;
        emptyPrefix.push(key + values[0]);
        mapList.delete(key);
    }
    mapList.set('', emptyPrefix);
    return mapList;
}

//# sourceMappingURL=patterns.js.map