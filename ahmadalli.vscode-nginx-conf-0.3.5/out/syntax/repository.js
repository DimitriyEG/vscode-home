"use strict";
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    includeRepo: function() {
        return includeRepo;
    },
    syntaxRepository: function() {
        return syntaxRepository;
    }
});
const _matchnames = require("./match-names");
const includeRepo = {
    if_condition: '#if_condition',
    server_parameters: '#server_parameters',
    variables: '#variables',
    regexp_and_string: '#regexp_and_string',
    values: '#values'
};
/**
 * @see https://macromates.com/manual/en/language_grammars
 *
 * a dictionary (i.e. key/value pairs) of rules which can be included from other places in the grammar. The key is the name of the rule and the value is the actual rule. Further explanation (and example) follow with the description of the include rule key.
 */ const syntaxRepository = {
    if_condition: {
        patterns: [
            {
                include: includeRepo.variables
            },
            {
                match: /\!?\~\*?\s/,
                name: _matchnames.names.operator
            },
            {
                match: /\!?\-[fdex]\s/,
                name: _matchnames.names.operator
            },
            {
                match: /\!?=[^=]/,
                name: _matchnames.names.operator
            },
            {
                include: includeRepo.regexp_and_string
            }
        ]
    },
    server_parameters: {
        patterns: [
            {
                match: /(?:^|\s)(weight|max_conn|max_fails|fail_timeout|slow_start)(=)(\d[\d\.]*[bBkKmMgGtTsShHdD]?)(?:\s|;|$)/,
                captures: {
                    '1': _matchnames.names.variable.parameter,
                    '2': _matchnames.names.operator,
                    '3': _matchnames.names.numeric
                }
            },
            {
                include: includeRepo.values
            }
        ]
    },
    variables: {
        patterns: [
            {
                match: /(\$)([A-Za-z0-9\_]+)\b/,
                captures: {
                    '1': _matchnames.names.$,
                    '2': _matchnames.names.variable.other
                }
            },
            {
                match: /(\$\{)([A-Za-z0-9\_]+)(\})/,
                captures: {
                    '1': _matchnames.names.$,
                    '2': _matchnames.names.variable.other,
                    '3': _matchnames.names.$
                }
            }
        ]
    },
    regexp_and_string: {
        patterns: [
            {
                match: /\^.*?\$/,
                name: _matchnames.names.string.regexp
            },
            {
                begin: '"',
                end: '"',
                name: _matchnames.names.string.doubleQuoted,
                patterns: [
                    {
                        match: /\\["'nt\\]/,
                        name: _matchnames.names.string.escaped
                    },
                    {
                        include: includeRepo.variables
                    }
                ]
            },
            {
                begin: "'",
                end: "'",
                name: _matchnames.names.string.singleQuoted,
                patterns: [
                    {
                        match: /\\["'nt\\]/,
                        name: _matchnames.names.string.escaped
                    },
                    {
                        include: includeRepo.variables
                    }
                ]
            }
        ]
    },
    values: {
        patterns: [
            {
                include: includeRepo.variables
            },
            {
                match: /\#.*/,
                name: _matchnames.names.comment
            },
            // {
            // 	match: /(?<=\G|\s)([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}|[0-9a-f:]+)(\/[0-9]{2})?(?=[\t ;])/,
            // 	captures: {
            // 		'1': names.ipaddr,
            // 		'2': names.cidr,
            // 	}
            // },
            {
                match: /(?<=\G|\s)(=?[0-9][0-9\.]*[bBkKmMgGtTsShHdD]?)(?=[\t ;])/,
                captures: {
                    '1': _matchnames.names.numeric
                }
            },
            {
                match: /(?<=\G|\s)(on|off|true|false)(?=[\t ;])/,
                name: _matchnames.names.languageConstant
            },
            {
                match: /(?<=\G|\s)(kqueue|rtsig|epoll|\/dev\/poll|select|poll|eventport|max|all|default_server|default|main|crit|error|debug|warn|notice|last)(?=[\t ;])/,
                name: _matchnames.names.languageConstant
            },
            {
                match: /\\.*\ |\~\*|\~|\!\~\*|\!\~/,
                name: _matchnames.names.operator
            },
            {
                include: includeRepo.regexp_and_string
            }
        ]
    }
};

//# sourceMappingURL=repository.js.map