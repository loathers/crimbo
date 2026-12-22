'use strict';

var kolmafia = require('kolmafia');

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _assertClassBrand(e, t, n) {
  if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _callSpread(a, e, l) {
  return a.apply(e, l);
}
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _checkPrivateRedeclaration(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _classPrivateFieldGet2(s, a) {
  return s.get(_assertClassBrand(s, a));
}
function _classPrivateFieldInitSpec(e, t, a) {
  _checkPrivateRedeclaration(e, t), t.set(e, a);
}
function _classPrivateFieldSet2(s, a, r) {
  return s.set(_assertClassBrand(s, a), r), r;
}
function _construct(t, e, r) {
  if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && _setPrototypeOf(p, r.prototype), p;
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _createForOfIteratorHelper(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t) {
      e && (r = e);
      var n = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return n >= r.length ? {
            done: true
          } : {
            done: false,
            value: r[n++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = true,
    i = false;
  return {
    s: function () {
      e = e.call(r);
    },
    n: function () {
      var r = e.next();
      return a = r.done, r;
    },
    e: function (r) {
      i = true, o = r;
    },
    f: function () {
      try {
        if (!a && null != e.return) {
          var r = e.return();
          if (Object(r) !== r) throw TypeError("iterator result is not an object");
        }
      } finally {
        if (i) throw o;
      }
    }
  };
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function _get() {
  return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) {
    var p = _superPropBase(e, t);
    if (p) {
      var n = Object.getOwnPropertyDescriptor(p, t);
      return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
    }
  }, _get.apply(null, arguments);
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, _getPrototypeOf(t);
}
function _inherits(t, e) {
  if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), e && _setPrototypeOf(t, e);
}
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (_isNativeReflectConstruct = function () {
    return !!t;
  })();
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
    return o;
  }
}
function _iterableToArrayLimit(r, t) {
  var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    var l,
      n,
      i,
      a,
      u = [],
      o = true,
      f = false;
    try {
      if (i = (e = e.call(r)).next, 0 === t) {
        if (Object(e) !== e) return;
        o = !1;
      } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
    } catch (r) {
      f = true, n = r;
    } finally {
      try {
        if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return u;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e)) return e;
  if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
    return t.__proto__ = e, t;
  }, _setPrototypeOf(t, e);
}
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _superPropBase(t, o) {
  for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
  return t;
}
function _superPropGet(t, o, e, r) {
  var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
  return 2 & r && "function" == typeof p ? function (t) {
    return p.apply(e, t);
  } : p;
}
function _toConsumableArray(r) {
  var a = _iterableToArray(r);
  return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _toPrimitive(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _wrapNativeSuper(t) {
  var r = "function" == typeof Map ? new Map() : void 0;
  return _wrapNativeSuper = function (t) {
    if (null === t || !_isNativeFunction(t)) return t;
    if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== r) {
      if (r.has(t)) return r.get(t);
      r.set(t, Wrapper);
    }
    function Wrapper() {
      return _construct(t, arguments, _getPrototypeOf(this).constructor);
    }
    return Wrapper.prototype = Object.create(t.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    }), _setPrototypeOf(Wrapper, t);
  }, _wrapNativeSuper(t);
}

var Args = /*#__PURE__*/function () {
  function Args() {
    _classCallCheck(this, Args);
  }
  return _createClass(Args, null, [{
    key: "custom",
    value: function custom(spec, _parser, valueHelpName) {
      var _a, _b;
      var raw_options = (_a = spec.options) === null || _a === void 0 ? void 0 : _a.map(option => option[0]);
      // Check that the default value actually appears in the options.
      if ("default" in spec && raw_options) {
        if (!raw_options.includes(spec.default)) {
          throw `Invalid default value ${spec.default}`;
        }
      }
      return _objectSpread2(_objectSpread2({}, spec), {}, {
        valueHelpName: valueHelpName,
        parser: value => {
          var parsed_value = _parser(value);
          if (parsed_value === undefined || parsed_value instanceof ParseError) return parsed_value;
          if (raw_options) {
            if (!raw_options.includes(parsed_value)) {
              return new ParseError(`received ${value} which was not in the allowed options`);
            }
          }
          return parsed_value;
        },
        options: (_b = spec.options) === null || _b === void 0 ? void 0 : _b.map(a => [`${a[0]}`, a[1]])
      });
    }
  }, {
    key: "arrayFromArg",
    value: function arrayFromArg(spec, argFromSpec) {
      var _a, _b, _c;
      // First, construct a non-array version of this argument.
      // We do this by calling argFromSpec in order to extract the parser and
      // valueHelpName (to make it easier to define the functions below).
      //
      // The default argument of an ArraySpec is of type T[], which causes
      // problems, so we must remove it.
      var spec_without_default = _objectSpread2({}, spec); // Avoid "the operand of a 'delete' operator must be optional"
      if ("default" in spec_without_default) delete spec_without_default["default"];
      var arg = argFromSpec.call(this, spec_without_default);
      // Next, check that all default values actually appear in the options.
      var raw_options = (_a = spec.options) === null || _a === void 0 ? void 0 : _a.map(option => option[0]);
      if ("default" in spec && raw_options) {
        var _iterator = _createForOfIteratorHelper(spec.default),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var default_entry = _step.value;
            if (!raw_options.includes(default_entry)) throw `Invalid default value ${spec.default}`;
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      var separator = (_b = spec.separator) !== null && _b !== void 0 ? _b : ",";
      var arrayParser = value => {
        // Split the array
        var values = value.split(separator);
        if (!spec.noTrim) values = values.map(v => v.trim());
        // Parse all values, return the first error found if any
        var result = values.map(v => arg.parser(v));
        var error = result.find(v => v instanceof ParseError);
        if (error) return error;
        var failure_index = result.indexOf(undefined);
        if (failure_index !== -1) return new ParseError(`components expected ${arg.valueHelpName} but could not parse ${values[failure_index]}`);
        // Otherwise, all values are good
        return result;
      };
      return _objectSpread2(_objectSpread2({}, spec), {}, {
        valueHelpName: `${arg.valueHelpName}${separator} ${arg.valueHelpName}${separator} ...`,
        parser: arrayParser,
        options: (_c = spec.options) === null || _c === void 0 ? void 0 : _c.map(a => [`${a[0]}`, a[1]])
      });
    }
  }, {
    key: "string",
    value: function string(spec) {
      return this.custom(spec, value => value, "TEXT");
    }
  }, {
    key: "strings",
    value: function strings(spec) {
      return this.arrayFromArg(spec, this.string);
    }
  }, {
    key: "number",
    value: function number(spec) {
      return this.custom(spec, value => isNaN(Number(value)) ? undefined : Number(value), "NUMBER");
    }
  }, {
    key: "numbers",
    value: function numbers(spec) {
      return this.arrayFromArg(spec, this.number);
    }
  }, {
    key: "boolean",
    value: function boolean(spec) {
      return this.custom(spec, value => {
        if (value.toLowerCase() === "true") return true;
        if (value.toLowerCase() === "false") return false;
        return undefined;
      }, "BOOLEAN");
    }
  }, {
    key: "booleans",
    value: function booleans(spec) {
      return this.arrayFromArg(spec, this.boolean);
    }
  }, {
    key: "flag",
    value: function flag(spec) {
      return this.custom(spec, value => {
        if (value.toLowerCase() === "true") return true;
        if (value.toLowerCase() === "false") return false;
        return undefined;
      }, "FLAG");
    }
  }, {
    key: "class",
    value: function _class(spec) {
      return this.custom(spec, value => {
        var match = kolmafia.Class.get(value);
        // Class.get does fuzzy matching:
        //  e.g. Class.get("sc") returns disco bandit.
        // To avoid this foot-gun, only return exact matches or id lookups.
        if (match.toString().toUpperCase() === value.toString().toUpperCase()) return match;
        if (!isNaN(Number(value))) return match;
        return undefined;
      }, "CLASS");
    }
  }, {
    key: "classes",
    value: function classes(spec) {
      return this.arrayFromArg(spec, this.class);
    }
  }, {
    key: "effect",
    value: function effect(spec) {
      return this.custom(spec, kolmafia.Effect.get, "EFFECT");
    }
  }, {
    key: "effects",
    value: function effects(spec) {
      return this.arrayFromArg(spec, this.effect);
    }
  }, {
    key: "familiar",
    value: function familiar(spec) {
      return this.custom(spec, kolmafia.Familiar.get, "FAMILIAR");
    }
  }, {
    key: "familiars",
    value: function familiars(spec) {
      return this.arrayFromArg(spec, this.familiar);
    }
  }, {
    key: "item",
    value: function item(spec) {
      return this.custom(spec, kolmafia.Item.get, "ITEM");
    }
  }, {
    key: "items",
    value: function items(spec) {
      return this.arrayFromArg(spec, this.item);
    }
  }, {
    key: "location",
    value: function location(spec) {
      return this.custom(spec, kolmafia.Location.get, "LOCATION");
    }
  }, {
    key: "locations",
    value: function locations(spec) {
      return this.arrayFromArg(spec, this.location);
    }
  }, {
    key: "monster",
    value: function monster(spec) {
      return this.custom(spec, kolmafia.Monster.get, "MONSTER");
    }
  }, {
    key: "monsters",
    value: function monsters(spec) {
      return this.arrayFromArg(spec, this.monster);
    }
  }, {
    key: "path",
    value: function path(spec) {
      return this.custom(spec, kolmafia.Path.get, "PATH");
    }
  }, {
    key: "paths",
    value: function paths(spec) {
      return this.arrayFromArg(spec, this.path);
    }
  }, {
    key: "skill",
    value: function skill(spec) {
      return this.custom(spec, kolmafia.Skill.get, "SKILL");
    }
  }, {
    key: "skills",
    value: function skills(spec) {
      return this.arrayFromArg(spec, this.skill);
    }
    /**
     * Create a group of arguments that will be printed separately in the help.
     *
     * Note that keys in the group must still be globally distinct.
     *
     * @param groupName The display name for the group in help.
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     */
  }, {
    key: "group",
    value: function group(groupName, args) {
      return {
        name: groupName,
        args: args
      };
    }
    /**
     * Create a set of input arguments for a script.
     * @param scriptName Prefix for property names; often the name of the script.
     * @param scriptHelp Brief description of this script, for the help message.
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     * @param options Config options for the args and arg parser.
     * @returns An object which can hold parsed argument values. The keys of this
     *    object are identical to the keys in 'args'.
     */
  }, {
    key: "create",
    value: function create(scriptName, scriptHelp, args, options) {
      _traverse(args, (keySpec, key) => {
        if (key === "help" || keySpec.key === "help") throw `help is a reserved argument name`;
      });
      var argsWithHelp = _objectSpread2(_objectSpread2({}, args), {}, {
        help: this.flag({
          help: "Show this message and exit.",
          setting: ""
        })
      });
      // Create an object to hold argument results, with a default value for
      // each argument.
      var res = _objectSpread2(_objectSpread2({}, _loadDefaultValues(argsWithHelp)), {}, {
        [specSymbol]: argsWithHelp,
        [scriptSymbol]: scriptName,
        [scriptHelpSymbol]: scriptHelp,
        [optionsSymbol]: options !== null && options !== void 0 ? options : {}
      });
      if (options === null || options === void 0 ? void 0 : options.positionalArgs) {
        var keys = [];
        var metadata = Args.getMetadata(res);
        metadata.traverse((keySpec, key) => {
          var _a;
          keys.push((_a = keySpec.key) !== null && _a !== void 0 ? _a : key);
        });
        var _iterator2 = _createForOfIteratorHelper(options.positionalArgs),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var arg = _step2.value;
            if (!keys.includes(arg)) throw `Unknown key for positional arg: ${arg}`;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      return res;
    }
    /**
     * Parse the command line input into the provided script arguments.
     * @param args An object to hold the parsed argument values, from Args.create(*).
     * @param command The command line input.
     * @param includeSettings If true, parse values from settings as well.
     */
  }, {
    key: "fill",
    value: function fill(args, command) {
      var includeSettings = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
      var _a;
      var metadata = Args.getMetadata(args);
      // Load the list of keys and flags from the arg spec
      var keys = new Set();
      var flags = new Set();
      metadata.traverse((keySpec, key) => {
        var _a;
        var name = (_a = keySpec.key) !== null && _a !== void 0 ? _a : key;
        if (flags.has(name) || keys.has(name)) throw `Duplicate arg key ${name} is not allowed`;
        if (keySpec.valueHelpName === "FLAG") flags.add(name);else keys.add(name);
      });
      // Parse values from settings.
      if (includeSettings) {
        metadata.traverseAndMaybeSet(args, (keySpec, key) => {
          var _a, _b;
          var setting = (_a = keySpec.setting) !== null && _a !== void 0 ? _a : `${metadata.scriptName}_${(_b = keySpec.key) !== null && _b !== void 0 ? _b : key}`;
          if (setting === "") return undefined; // no setting
          var value_str = kolmafia.getProperty(setting);
          if (value_str === "") return undefined; // no setting
          return parseAndValidate(keySpec, `Setting ${setting}`, value_str);
        });
      }
      // Parse new argments from the command line
      if (command === undefined || command === "") return;
      var parsed = new CommandParser(command, keys, flags, (_a = metadata.options.positionalArgs) !== null && _a !== void 0 ? _a : []).parse();
      metadata.traverseAndMaybeSet(args, (keySpec, key) => {
        var _a;
        var argKey = (_a = keySpec.key) !== null && _a !== void 0 ? _a : key;
        var value_str = parsed.get(argKey);
        if (value_str === undefined) return undefined; // no setting
        return parseAndValidate(keySpec, `Argument ${argKey}`, value_str);
      });
    }
    /**
     * Parse command line input into a new set of script arguments.
     * @param scriptName Prefix to use in property names; typically the name of the script.
     * @param scriptHelp Brief description of this script, for the help message.
     * @param spec An object specifying the script arguments.
     * @param command The command line input.
     * @param options Config options for the args and arg parser.
     */
  }, {
    key: "parse",
    value: function parse(scriptName, scriptHelp, spec, command, options) {
      var args = this.create(scriptName, scriptHelp, spec, options);
      this.fill(args, command);
      return args;
    }
    /**
     * Print a description of the script arguments to the CLI.
     *
     * First, all top-level argument descriptions are printed in the order they
     * were defined. Afterwards, descriptions for groups of arguments are printed
     * in the order they were defined.
     *
     * @param args An object of parsed arguments, from Args.create(*).
     * @param maxOptionsToDisplay If given, do not list more than this many options for each arg.
     */
  }, {
    key: "showHelp",
    value: function showHelp(args, maxOptionsToDisplay) {
      var _a;
      var metadata = Args.getMetadata(args);
      kolmafia.printHtml(`${metadata.scriptHelp}`);
      kolmafia.printHtml("");
      kolmafia.printHtml(`<b>${(_a = metadata.options.defaultGroupName) !== null && _a !== void 0 ? _a : "Options"}:</b>`);
      metadata.traverse((arg, key) => {
        var _a, _b, _c, _d, _e;
        if (arg.hidden) return;
        var nameText = `<font color='${kolmafia.isDarkMode() ? "yellow" : "blue"}'>${(_a = arg.key) !== null && _a !== void 0 ? _a : key}</font>`;
        var valueText = arg.valueHelpName === "FLAG" ? "" : `<font color='purple'>${arg.valueHelpName}</font>`;
        var helpText = (_b = arg.help) !== null && _b !== void 0 ? _b : "";
        var defaultText = "default" in arg ? `<font color='#888888'>[default: ${arg.default}]</font>` : "";
        var settingText = arg.setting === "" ? "" : `<font color='#888888'>[setting: ${(_c = arg.setting) !== null && _c !== void 0 ? _c : `${metadata.scriptName}_${(_d = arg.key) !== null && _d !== void 0 ? _d : key}`}]</font>`;
        kolmafia.printHtml(`&nbsp;&nbsp;${[nameText, valueText, "-", helpText, defaultText, settingText].join(" ")}`);
        var valueOptions = (_e = arg.options) !== null && _e !== void 0 ? _e : [];
        if (valueOptions.length < (maxOptionsToDisplay !== null && maxOptionsToDisplay !== void 0 ? maxOptionsToDisplay : Number.MAX_VALUE)) {
          var _iterator3 = _createForOfIteratorHelper(valueOptions),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var option = _step3.value;
              if (option.length === 1 || option[1] === undefined) {
                kolmafia.printHtml(`&nbsp;&nbsp;&nbsp;&nbsp;<font color='blue'>${nameText}</font> ${option[0]}`);
              } else {
                kolmafia.printHtml(`&nbsp;&nbsp;&nbsp;&nbsp;<font color='blue'>${nameText}</font> ${option[0]} - ${option[1]}`);
              }
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        }
      }, group => {
        kolmafia.printHtml("");
        kolmafia.printHtml(`<b>${group.name}:</b>`);
      });
    }
    /**
     * Load the metadata information for a set of arguments. Only for advanced usage.
     *
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     * @returns A class containing metadata information.
     */
  }, {
    key: "getMetadata",
    value: function getMetadata(args) {
      return new WrappedArgMetadata(args);
    }
  }]);
}();
var ParseError = /*#__PURE__*/_createClass(function ParseError(message) {
  _classCallCheck(this, ParseError);
  this.message = message;
});
/**
 * Metadata for the parsed arguments.
 *
 * This information is hidden within the parsed argument object so that it
 * is invisible to the user but available to fill(*) and showHelp(*).
 */
var specSymbol = Symbol("spec");
var scriptSymbol = Symbol("script");
var scriptHelpSymbol = Symbol("scriptHelp");
var optionsSymbol = Symbol("options");
/**
 * Parse a string into a value for a given argument, throwing if the parsing fails.
 * @param arg An argument that takes values in T.
 * @param source A description of where this value came from, for the error message.
 * @param value The value to parse.
 * @returns the parsed value.
 */
function parseAndValidate(arg, source, value) {
  var parsed_value;
  try {
    parsed_value = arg.parser(value);
  } catch (_a) {
    parsed_value = undefined;
  }
  if (parsed_value === undefined) throw `${source} expected ${arg.valueHelpName} but could not parse ${value}`;
  if (parsed_value instanceof ParseError) throw `${source} ${parsed_value.message}`;
  return parsed_value;
}
/**
 * A class that reveals the hidden metadata and specs for arguments.
 *
 * Only for advanced usage.
 */
var WrappedArgMetadata = /*#__PURE__*/function () {
  function WrappedArgMetadata(args) {
    _classCallCheck(this, WrappedArgMetadata);
    this.spec = args[specSymbol];
    this.scriptName = args[scriptSymbol];
    this.scriptHelp = args[scriptHelpSymbol];
    this.options = args[optionsSymbol];
  }
  /**
   * Create a parsed args object from this spec using all default values.
   */
  return _createClass(WrappedArgMetadata, [{
    key: "loadDefaultValues",
    value: function loadDefaultValues() {
      return _loadDefaultValues(this.spec);
    }
    /**
     * Traverse the spec and possibly generate a value for each argument.
     *
     * @param result The object to hold the resulting argument values, typically
     *    the result of loadDefaultValues().
     * @param setTo A function to generate an argument value from each arg spec.
     *    If this function returns undefined, then the argument value is unchanged.
     */
  }, {
    key: "traverseAndMaybeSet",
    value: function traverseAndMaybeSet(result, setTo) {
      return _traverseAndMaybeSet(this.spec, result, setTo);
    }
    /**
     * Traverse the spec and call a method for each argument.
     *
     * @param process A function to call at each arg spec.
     */
  }, {
    key: "traverse",
    value: function traverse(process, onGroup) {
      return _traverse(this.spec, process, onGroup);
    }
  }]);
}();
/**
 * Create a parsed args object from a spec using all default values.
 *
 * @param spec The spec for all arguments.
 */
function _loadDefaultValues(spec) {
  var result = {};
  for (var k in spec) {
    var argSpec = spec[k];
    if ("args" in argSpec) {
      result[k] = _loadDefaultValues(argSpec.args);
    } else {
      if ("default" in argSpec) result[k] = argSpec.default;else result[k] = undefined;
    }
  }
  return result;
}
/**
 * Traverse the spec and possibly generate a value for each argument.
 *
 * @param spec The spec for all arguments.
 * @param result The object to hold the resulting argument values.
 * @param setTo A function to generate an argument value from each arg spec.
 *    If this function returns undefined, then the argument value is unchanged.
 */
function _traverseAndMaybeSet(spec, result, setTo) {
  var groups = [];
  for (var k in spec) {
    var argSpec = spec[k];
    if ("args" in argSpec) {
      groups.push([argSpec, k]);
    } else {
      var value = setTo(argSpec, k);
      if (value === undefined) continue;
      result[k] = value;
    }
  }
  for (var _i = 0, _groups = groups; _i < _groups.length; _i++) {
    var group_and_key = _groups[_i];
    _traverseAndMaybeSet(group_and_key[0].args, result[group_and_key[1]], setTo);
  }
}
/**
 * Traverse the spec and possibly generate a value for each argument.
 *
 * @param spec The spec for all arguments.
 * @param process A function to call at each arg spec.
 */
function _traverse(spec, process, onGroup) {
  var groups = [];
  for (var k in spec) {
    var argSpec = spec[k];
    if ("args" in argSpec) {
      groups.push([argSpec, k]);
    } else {
      process(argSpec, k);
    }
  }
  for (var _i2 = 0, _groups2 = groups; _i2 < _groups2.length; _i2++) {
    var group_and_key = _groups2[_i2];
    onGroup === null || onGroup === void 0 ? void 0 : onGroup(group_and_key[0], group_and_key[1]);
    _traverse(group_and_key[0].args, process, onGroup);
  }
}
/**
 * A parser to extract key/value pairs from a command line input.
 * @member command The command line input.
 * @member keys The set of valid keys that can appear.
 * @member flags The set of valid flags that can appear.
 * @member index An internal marker for the progress of the parser over the input.
 */
var CommandParser = /*#__PURE__*/function () {
  function CommandParser(command, keys, flags, positionalArgs) {
    _classCallCheck(this, CommandParser);
    this.command = command;
    this.index = 0;
    this.keys = keys;
    this.flags = flags;
    this.positionalArgs = positionalArgs;
    this.positionalArgsParsed = 0;
  }
  /**
   * Perform the parsing of (key, value) pairs.
   * @returns The set of extracted (key, value) pairs.
   */
  return _createClass(CommandParser, [{
    key: "parse",
    value: function parse() {
      var _a, _b, _c, _d;
      this.index = 0; // reset the parser
      var result = new Map();
      while (!this.finished()) {
        // A flag F may appear as !F to be parsed as false.
        var parsing_negative_flag = false;
        if (this.peek() === "!") {
          parsing_negative_flag = true;
          this.consume(["!"]);
        }
        var startIndex = this.index;
        var key = this.parseKey();
        if (result.has(key)) {
          throw `Duplicate key ${key} (first set to ${(_a = result.get(key)) !== null && _a !== void 0 ? _a : ""})`;
        }
        if (this.flags.has(key)) {
          // The key corresponds to a flag.
          // Parse [key] as true and ![key] as false.
          result.set(key, parsing_negative_flag ? "false" : "true");
          if (this.peek() === "=") throw `Flag ${key} cannot be assigned a value`;
          if (!this.finished()) this.consume([" "]);
          this.prevUnquotedKey = undefined;
        } else if (this.keys.has(key)) {
          // Parse [key]=[value] or [key] [value]
          this.consume(["=", " "]);
          var value = this.parseValue();
          if (["'", '"'].includes((_b = this.prev()) !== null && _b !== void 0 ? _b : "")) this.prevUnquotedKey = undefined;else this.prevUnquotedKey = key;
          if (!this.finished()) this.consume([" "]);
          result.set(key, value);
        } else if (this.positionalArgsParsed < this.positionalArgs.length && this.peek() !== "=") {
          // Parse [value] as the next positional arg
          var positionalKey = this.positionalArgs[this.positionalArgsParsed];
          this.positionalArgsParsed++;
          this.index = startIndex; // back up to reparse the key as a value
          var _value = this.parseValue();
          if (["'", '"'].includes((_c = this.prev()) !== null && _c !== void 0 ? _c : "")) this.prevUnquotedKey = undefined;else this.prevUnquotedKey = key;
          if (!this.finished()) this.consume([" "]);
          if (result.has(positionalKey)) throw `Cannot assign ${_value} to ${positionalKey} (positionally) since ${positionalKey} was already set to ${(_d = result.get(positionalKey)) !== null && _d !== void 0 ? _d : ""}`;
          result.set(positionalKey, _value);
        } else {
          // Key not found; include a better error message if it is possible for quotes to have been missed
          if (this.prevUnquotedKey && this.peek() !== "=") throw `Unknown argument: ${key} (if this should have been parsed as part of ${this.prevUnquotedKey}, you should surround the entire value in quotes)`;else throw `Unknown argument: ${key}`;
        }
      }
      return result;
    }
    /**
     * @returns True if the entire command has been parsed.
     */
  }, {
    key: "finished",
    value: function finished() {
      return this.index >= this.command.length;
    }
    /**
     * @returns The next character to parse, if it exists.
     */
  }, {
    key: "peek",
    value: function peek() {
      if (this.index >= this.command.length) return undefined;
      return this.command.charAt(this.index);
    }
    /**
     * @returns The character just parsed, if it exists.
     */
  }, {
    key: "prev",
    value: function prev() {
      if (this.index <= 0) return undefined;
      if (this.index >= this.command.length + 1) return undefined;
      return this.command.charAt(this.index - 1);
    }
    /**
     * Advance the internal marker over the next expected character.
     * Throws an error on unexpected characters.
     *
     * @param allowed Characters that are expected.
     */
  }, {
    key: "consume",
    value: function consume(allowed) {
      var _a;
      if (this.finished()) throw `Expected ${allowed}`;
      if (allowed.includes((_a = this.peek()) !== null && _a !== void 0 ? _a : "")) {
        this.index += 1;
      }
    }
    /**
     * Find the next occurance of one of the provided characters, or the end of
     * the string if the characters never appear again.
     *
     * @param searchValue The characters to locate.
     */
  }, {
    key: "findNext",
    value: function findNext(searchValue) {
      var result = this.command.length;
      var _iterator4 = _createForOfIteratorHelper(searchValue),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var value = _step4.value;
          var index = this.command.indexOf(value, this.index);
          if (index !== -1 && index < result) result = index;
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      return result;
    }
    /**
     * Starting from the internal marker, parse a single key.
     * This also advances the internal marker.
     *
     * @returns The next key.
     */
  }, {
    key: "parseKey",
    value: function parseKey() {
      var keyEnd = this.findNext(["=", " "]);
      var key = this.command.substring(this.index, keyEnd);
      this.index = keyEnd;
      return key;
    }
    /**
     * Starting from the internal marker, parse a single value.
     * This also advances the internal marker.
     *
     * Values are a single word or enclosed in matching quotes, i.e. one of:
     *    "[^"]*"
     *    '[^']*"
     *    [^'"][^ ]*
     *
     * @returns The next value.
     */
  }, {
    key: "parseValue",
    value: function parseValue() {
      var _a, _b;
      var valueEnder = " ";
      var quotes = ["'", '"'];
      if (quotes.includes((_a = this.peek()) !== null && _a !== void 0 ? _a : "")) {
        valueEnder = (_b = this.peek()) !== null && _b !== void 0 ? _b : ""; // The value is everything until the next quote
        this.consume([valueEnder]); // Consume opening quote
      }
      var valueEnd = this.findNext([valueEnder]);
      var value = this.command.substring(this.index, valueEnd);
      if (valueEnder !== " " && valueEnd === this.command.length) {
        throw `No closing ${valueEnder} found for ${valueEnder}${value}`;
      }
      // Consume the value (and closing quote)
      this.index = valueEnd;
      if (valueEnder !== " ") this.consume([valueEnder]);
      return value;
    }
  }]);
}();

var LogLevels;
(function (LogLevels) {
  LogLevels[LogLevels["NONE"] = 0] = "NONE";
  LogLevels[LogLevels["ERROR"] = 1] = "ERROR";
  LogLevels[LogLevels["WARNING"] = 2] = "WARNING";
  LogLevels[LogLevels["INFO"] = 3] = "INFO";
  LogLevels[LogLevels["DEBUG"] = 4] = "DEBUG";
})(LogLevels || (LogLevels = {}));
var defaultHandlers = {
  [LogLevels.INFO]: message => {
    kolmafia.printHtml(`<b>[Libram Info]</b> ${message}`);
    kolmafia.logprint(`[Libram] ${message}`);
    return;
  },
  [LogLevels.WARNING]: message => {
    kolmafia.printHtml(`<span style="background: orange; color: white;"><b>[Libram Warning]</b> ${message}</span>`);
    kolmafia.logprint(`[Libram] ${message}`);
    return;
  },
  [LogLevels.ERROR]: error => {
    kolmafia.printHtml(`<span style="background: red; color: white;"><b>[Libram Error]</b> ${error.toString()}</span>`);
    kolmafia.logprint(`[Libram] ${error}`);
    return;
  },
  [LogLevels.DEBUG]: message => {
    kolmafia.printHtml(`<span style="background: red; color: white;"><b>[Libram Debug]</b> ${message}</span>`);
    kolmafia.logprint(`[Libram] ${message}`);
    return;
  }
};
var Logger = /*#__PURE__*/function () {
  function Logger() {
    _classCallCheck(this, Logger);
    _defineProperty(this, "handlers", defaultHandlers);
  }
  return _createClass(Logger, [{
    key: "level",
    get: function get() {
      return Logger.currentLevel;
    }
  }, {
    key: "setLevel",
    value: function setLevel(level) {
      Logger.currentLevel = level;
    }
  }, {
    key: "setHandler",
    value: function setHandler(level, callback) {
      this.handlers[level] = callback;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }, {
    key: "log",
    value: function log(level, message) {
      if (this.level >= level) this.handlers[level](message);
    }
  }, {
    key: "info",
    value: function info(message) {
      this.log(LogLevels.INFO, message);
    }
  }, {
    key: "warning",
    value: function warning(message) {
      this.log(LogLevels.WARNING, message);
    }
  }, {
    key: "error",
    value: function error(message) {
      this.log(LogLevels.ERROR, message);
    }
  }, {
    key: "debug",
    value: function debug(message) {
      this.log(LogLevels.DEBUG, message);
    }
  }]);
}();
_defineProperty(Logger, "currentLevel", LogLevels.ERROR);
var logger = new Logger();

/** THIS FILE IS AUTOMATICALLY GENERATED. See tools/parseDefaultProperties.ts for more information */
var booleanProperties = ["abortOnChoiceWhenNotInChoice", "addChatCommandLine", "addCreationQueue", "addStatusBarToFrames", "allowCloseableDesktopTabs", "allowNegativeTally", "allowNonMoodBurning", "allowSummonBurning", "autoHighlightOnFocus", "broadcastEvents", "cacheMallSearches", "chatBeep", "chatLinksUseRelay", "compactChessboard", "copyAsHTML", "customizedTabs", "debugBuy", "debugConsequences", "debugFoxtrotRemoval", "debugPathnames", "debugTopMenuStyle", "gapProtection", "gitInstallDependencies", "gitShowCommitMessages", "gitUpdateOnLogin", "greenScreenProtection", "guiUsesOneWindow", "hideServerDebugText", "logAcquiredItems", "logBattleAction", "logBrowserInteractions", "logChatMessages", "logChatRequests", "logCleanedHTML", "logDecoratedResponses", "logFamiliarActions", "logGainMessages", "logReadableHTML", "logPreferenceChange", "logMonsterHealth", "logReverseOrder", "logStatGains", "logStatusEffects", "logStatusOnLogin", "macroDebug", "macroLens", "mementoListActive", "mergeHobopolisChat", "printStackOnAbort", "proxySet", "relayAddSounds", "relayAddsCustomCombat", "relayAddsDiscoHelper", "relayAddsGraphicalCLI", "relayAddsQuickScripts", "relayAddsRestoreLinks", "relayAddsUpArrowLinks", "relayAddsUseLinks", "relayAddsWikiLinks", "relayAllowRemoteAccess", "relayBrowserOnly", "relayCacheUncacheable", "relayFormatsChatText", "relayHidesJunkMallItems", "relayMaintainsEffects", "relayMaintainsHealth", "relayMaintainsMana", "relayOverridesImages", "relayRunsAfterAdventureScript", "relayRunsBeforeBattleScript", "relayRunsBeforePVPScript", "relayScriptButtonFirst", "relayTextualizesEffects", "relayTrimsZapList", "relayUsesInlineLinks", "relayUsesIntegratedChat", "relayWarnOnRecoverFailure", "removeMalignantEffects", "retryFailedNetworkRequests", "saveSettingsOnSet", "separateTitleAndMenuBar", "sharePriceData", "showAllRequests", "showExceptionalRequests", "stealthLogin", "svnAlwaysAdd", "svnAlwaysOverwrite", "svnInstallDependencies", "svnShowCommitMessages", "svnUpdateOnLogin", "switchEquipmentForBuffs", "syncAfterSvnUpdate", "useChatToolbar", "useContactsFrame", "useDevServer", "useDockIconBadge", "useHugglerChannel", "useImageCache", "useLastUserAgent", "useSystemTrayIcon", "useTabbedChatFrame", "useToolbars", "useCachedVolcanoMaps", "useZoneComboBox", "verboseSpeakeasy", "verboseFloundry", "wrapLongLines", "_faxDataChanged", "_gitUpdated", "_svnRepoFileFetched", "_svnUpdated", "allowRestWhenFull", "antagonisticSnowmanKitAvailable", "arcadeGameHints", "armoryUnlocked", "ascensionSeedAutomation", "autoForbidIgnoringStores", "autoCraft", "autoQuest", "autoEntangle", "autoGarish", "autoManaRestore", "autoFillMayoMinder", "autoPinkyRing", "autoPlantHardcore", "autoPlantSoftcore", "autoPotionID", "autoRepairBoxServants", "autoSatisfyWithCloset", "autoSatisfyWithCoinmasters", "autoSatisfyWithMall", "autoSatisfyWithNPCs", "autoSatisfyWithStash", "autoSatisfyWithStorage", "autoSatisfyWithShop", "autoSellingShorts", "autoSetConditions", "autoSteal", "autoTuxedo", "backupCameraReverserEnabled", "badMoonEncounter01", "badMoonEncounter02", "badMoonEncounter03", "badMoonEncounter04", "badMoonEncounter05", "badMoonEncounter06", "badMoonEncounter07", "badMoonEncounter08", "badMoonEncounter09", "badMoonEncounter10", "badMoonEncounter11", "badMoonEncounter12", "badMoonEncounter13", "badMoonEncounter14", "badMoonEncounter15", "badMoonEncounter16", "badMoonEncounter17", "badMoonEncounter18", "badMoonEncounter19", "badMoonEncounter20", "badMoonEncounter21", "badMoonEncounter22", "badMoonEncounter23", "badMoonEncounter24", "badMoonEncounter25", "badMoonEncounter26", "badMoonEncounter27", "badMoonEncounter28", "badMoonEncounter29", "badMoonEncounter30", "badMoonEncounter31", "badMoonEncounter32", "badMoonEncounter33", "badMoonEncounter34", "badMoonEncounter35", "badMoonEncounter36", "badMoonEncounter37", "badMoonEncounter38", "badMoonEncounter39", "badMoonEncounter40", "badMoonEncounter41", "badMoonEncounter42", "badMoonEncounter43", "badMoonEncounter44", "badMoonEncounter45", "badMoonEncounter46", "badMoonEncounter47", "badMoonEncounter48", "barrelShrineUnlocked", "batWingsBatHoleEntrance", "batWingsBatratBurrow", "batWingsBeanbatChamber", "batWingsGuanoJunction", "bigBrotherRescued", "blackBartsBootyAvailable", "bondAdv", "bondBeach", "bondBeat", "bondBooze", "bondBridge", "bondDesert", "bondDR", "bondDrunk1", "bondDrunk2", "bondHoney", "bondHP", "bondInit", "bondItem1", "bondItem2", "bondItem3", "bondJetpack", "bondMartiniDelivery", "bondMartiniPlus", "bondMartiniTurn", "bondMeat", "bondMox1", "bondMox2", "bondMPregen", "bondMus1", "bondMus2", "bondMys1", "bondMys2", "bondSpleen", "bondStat", "bondStat2", "bondStealth", "bondStealth2", "bondSymbols", "bondWar", "bondWeapon2", "bondWpn", "bookOfIronyAvailable", "booPeakLit", "bootsCharged", "breakfastCompleted", "burlyBodyguardReceivedBonus", "burrowgrubHiveUsed", "calzoneOfLegendEaten", "candyCaneSwordApartmentBuilding", "candyCaneSwordBlackForest", "candyCaneSwordBowlingAlley", "candyCaneSwordCopperheadClub", "candyCaneSwordDailyDungeon", "candyCaneSwordDefiledCranny", "candyCaneSwordFunHouse", "candyCaneSwordShore", "candyCaneSwordWarFratRoom", "candyCaneSwordWarFratZetas", "candyCaneSwordWarHippyBait", "candyCaneSwordWarHippyLine", "canteenUnlocked", "chaosButterflyThrown", "chatbotScriptExecuted", "chateauAvailable", "chatLiterate", "chatServesUpdates", "checkJackassHardcore", "checkJackassSoftcore", "clanAttacksEnabled", "coldAirportAlways", "considerShadowNoodles", "controlRoomUnlock", "concertVisited", "controlPanel1", "controlPanel2", "controlPanel3", "controlPanel4", "controlPanel5", "controlPanel6", "controlPanel7", "controlPanel8", "controlPanel9", "corralUnlocked", "crAlways", "crimbo23ArmoryAtWar", "crimbo23BarAtWar", "crimbo23CafeAtWar", "crimbo23CottageAtWar", "crimbo23FoundryAtWar", "cyberDatastickCollected", "dailyDungeonDone", "dampOldBootPurchased", "daycareOpen", "deepDishOfLegendEaten", "demonSummoned", "dinseyAudienceEngagement", "dinseyGarbagePirate", "dinseyRapidPassEnabled", "dinseyRollercoasterNext", "dinseySafetyProtocolsLoose", "doghouseBoarded", "dontStopForCounters", "drippingHallUnlocked", "drippyShieldUnlocked", "edUsedLash", "eldritchFissureAvailable", "eldritchHorrorAvailable", "enqueueForConsumption", "errorOnAmbiguousFold", "essenceOfAnnoyanceAvailable", "essenceOfBearAvailable", "expressCardUsed", "falloutShelterChronoUsed", "falloutShelterCoolingTankUsed", "fireExtinguisherBatHoleUsed", "fireExtinguisherChasmUsed", "fireExtinguisherCyrptUsed", "fireExtinguisherDesertUsed", "fireExtinguisherHaremUsed", "fistTeachingsHaikuDungeon", "fistTeachingsPokerRoom", "fistTeachingsBarroomBrawl", "fistTeachingsConservatory", "fistTeachingsBatHole", "fistTeachingsFunHouse", "fistTeachingsMenagerie", "fistTeachingsSlums", "fistTeachingsFratHouse", "fistTeachingsRoad", "fistTeachingsNinjaSnowmen", "flickeringPixel1", "flickeringPixel2", "flickeringPixel3", "flickeringPixel4", "flickeringPixel5", "flickeringPixel6", "flickeringPixel7", "flickeringPixel8", "floristFriarAvailable", "floristFriarChecked", "frAlways", "frCemetaryUnlocked", "friarsBlessingReceived", "frMountainsUnlocked", "frSwampUnlocked", "frVillageUnlocked", "frWoodUnlocked", "getawayCampsiteUnlocked", "ghostPencil1", "ghostPencil2", "ghostPencil3", "ghostPencil4", "ghostPencil5", "ghostPencil6", "ghostPencil7", "ghostPencil8", "ghostPencil9", "gingerAdvanceClockUnlocked", "gingerBlackmailAccomplished", "gingerbreadCityAvailable", "gingerExtraAdventures", "gingerNegativesDropped", "gingerSewersUnlocked", "gingerSubwayLineUnlocked", "gingerRetailUnlocked", "glitchItemAvailable", "grabCloversHardcore", "grabCloversSoftcore", "grandpaUnlockedBlankPrescriptionSheet", "grandpaUnlockedEelSauce", "grandpaUnlockedFishyWand", "grandpaUnlockedGlowingSyringe", "grandpaUnlockedGroupieSpangles", "grandpaUnlockedHairOfTheFish", "grandpaUnlockedHalibut", "grandpaUnlockedHeavilyInvestedInPunFutures", "grandpaUnlockedJellyfishGel", "grandpaUnlockedMarineAquamarine", "grandpaUnlockedMidgetClownfish", "grandpaUnlockedSeaRadish", "grandpaUnlockedTrophyFish", "grandpaUnlockedWaterPoloCap", "grandpaUnlockedWaterPoloMitt", "guideToSafariAvailable", "guyMadeOfBeesDefeated", "hallowienerDefiledNook", "hallowienerGuanoJunction", "hallowienerKnollGym", "hallowienerMadnessBakery", "hallowienerMiddleChamber", "hallowienerOvergrownLot", "hallowienerSkeletonStore", "hallowienerSmutOrcs", "hallowienerSonofaBeach", "hallowienerVolcoino", "hardcorePVPWarning", "harvestBatteriesHardcore", "harvestBatteriesSoftcore", "hasAutumnaton", "hasBartender", "hasChef", "hasCocktailKit", "hasCosmicBowlingBall", "hasDetectiveSchool", "hasMaydayContract", "hasInterestingCoin", "hasOven", "hasRange", "hasShaker", "hasShrunkenHead", "hasSushiMat", "hasTwinkleVision", "haveBoxingDaydreamHardcore", "haveBoxingDaydreamSoftcore", "heartstoneBanishUnlocked", "heartstoneBuffUnlocked", "heartstoneKillUnlocked", "heartstoneLuckUnlocked", "heartstonePalsUnlocked", "heartstoneStunUnlocked", "hermitHax0red", "holidayHalsBookAvailable", "horseryAvailable", "hotAirportAlways", "includeCodpieceGemsInOutfits", "intenseCurrents", "isMerkinGladiatorChampion", "isMerkinHighPriest", "itemBoughtPerAscension637", "itemBoughtPerAscension8266", "itemBoughtPerAscension10790", "itemBoughtPerAscension10794", "itemBoughtPerAscension10795", "itemBoughtPerAscension12293", "itemBoughtPerAscension12298", "itemBoughtPerAscension12299", "itemBoughtPerAscension12300", "itemBoughtPerAscension12301", "itemBoughtPerAscension12303", "itemBoughtPerCharacter6423", "itemBoughtPerCharacter6428", "itemBoughtPerCharacter6429", "kingLiberated", "lastPirateInsult1", "lastPirateInsult2", "lastPirateInsult3", "lastPirateInsult4", "lastPirateInsult5", "lastPirateInsult6", "lastPirateInsult7", "lastPirateInsult8", "lawOfAveragesAvailable", "leafletCompleted", "ledCandleDropped", "libraryCardUsed", "lockPicked", "loginRecoveryHardcore", "loginRecoverySoftcore", "lovebugsUnlocked", "loveTunnelAvailable", "lowerChamberUnlock", "madnessBakeryAvailable", "makeHandheldRadiosHardcore", "makeHandheldRadiosSoftcore", "makePocketWishesHardcore", "makePocketWishesSoftcore", "manualOfNumberologyAvailable", "mappingMonsters", "mapToAnemoneMinePurchased", "mapToKokomoAvailable", "mapToMadnessReefPurchased", "mapToTheDiveBarPurchased", "mapToTheMarinaraTrenchPurchased", "mapToTheSkateParkPurchased", "maraisBeaverUnlock", "maraisCorpseUnlock", "maraisDarkUnlock", "maraisVillageUnlock", "maraisWildlifeUnlock", "maraisWizardUnlock", "maximizerAlwaysCurrent", "maximizerCreateOnHand", "maximizerCurrentMallPrices", "maximizerFoldables", "maximizerIncludeAll", "maximizerNoAdventures", "maximizerUseScope", "merkinElementaryBathroomUnlock", "merkinElementaryJanitorUnlock", "merkinElementaryTeacherUnlock", "middleChamberUnlock", "milkOfMagnesiumActive", "moonTuned", "neverendingPartyAlways", "noncombatForcerActive", "oasisAvailable", "odeBuffbotCheck", "oilPeakLit", "oscusSodaUsed", "outrageousSombreroUsed", "overgrownLotAvailable", "ownsFloristFriar", "ownsReplicaFloristFriar", "ownsSpeakeasy", "pathedSummonsHardcore", "pathedSummonsSoftcore", "permitScriptNotify", "pirateRealmUnlockedAnemometer", "pirateRealmUnlockedBlunderbuss", "pirateRealmUnlockedBreastplate", "pirateRealmUnlockedClipper", "pirateRealmUnlockedCrabsicle", "pirateRealmUnlockedFlag", "pirateRealmUnlockedFork", "pirateRealmUnlockedGoldRing", "pirateRealmUnlockedManOWar", "pirateRealmUnlockedPlushie", "pirateRealmUnlockedRadioRing", "pirateRealmUnlockedRhum", "pirateRealmUnlockedScurvySkillbook", "pirateRealmUnlockedShavingCream", "pirateRealmUnlockedSpyglass", "pirateRealmUnlockedTattoo", "pirateRealmUnlockedThirdCrewmate", "pirateRealmUnlockedTikiSkillbook", "pizzaOfLegendEaten", "popularTartUnlocked", "potatoAlarmClockUsed", "prAlways", "prayedForGlamour", "prayedForProtection", "prayedForVigor", "primaryLabCheerCoreGrabbed", "pumpkinSpiceWhorlUsed", "pyramidBombUsed", "rageGlandVented", "readManualHardcore", "readManualSoftcore", "relayDecorateJsCommands", "relayShowSpoilers", "relayShowWarnings", "rememberDesktopSize", "replicaChateauAvailable", "replicaNeverendingPartyAlways", "replicaWitchessSetAvailable", "requireBoxServants", "requireSewerTestItems", "restUsingCampAwayTent", "restUsingChateau", "ROMOfOptimalityAvailable", "safePickpocket", "schoolOfHardKnocksDiplomaAvailable", "scriptCascadingMenus", "serverAddsCustomCombat", "serverAddsBothCombat", "SHAWARMAInitiativeUnlocked", "showForbiddenStores", "showGainsPerUnit", "showIgnoringStorePrices", "showNoSummonOnly", "showTurnFreeOnly", "shubJigguwattDefeated", "skeletonStoreAvailable", "sleazeAirportAlways", "snojoAvailable", "sortByEffect", "sortByRoom", "spacegateAlways", "spacegateVaccine1", "spacegateVaccine2", "spacegateVaccine3", "spaceInvaderDefeated", "spelunkyHints", "spiceMelangeUsed", "spookyAirportAlways", "stenchAirportAlways", "stopForFixedWanderer", "stopForUltraRare", "styxPixieVisited", "superconductorDefeated", "suppressCyberRealmDarkMode", "suppressCyberRealmGreenImages", "suppressInappropriateNags", "suppressPowerPixellation", "suppressMallPriceCacheMessages", "telegraphOfficeAvailable", "telescopeLookedHigh", "timeTowerAvailable", "trackLightsOut", "uneffectWithHotTub", "universalSeasoningActive", "universalSeasoningAvailable", "useBookOfEverySkillHardcore", "useBookOfEverySkillSoftcore", "useCrimboToysHardcore", "useCrimboToysSoftcore", "verboseMaximizer", "visitLoungeHardcore", "visitLoungeSoftcore", "visitRumpusHardcore", "visitRumpusSoftcore", "voteAlways", "wildfireBarrelCaulked", "wildfireDusted", "wildfireFracked", "wildfirePumpGreased", "wildfireSprinkled", "yearbookCameraPending", "yogUrtDefeated", "youRobotScavenged", "_2002MrStoreCreditsCollected", "_adjustedJokestersWig", "_affirmationCookieEaten", "_affirmationHateUsed", "_airFryerUsed", "_akgyxothUsed", "_alienAnimalMilkUsed", "_alienPlantPodUsed", "_allYearSucker", "_alliedRadioMaterielIntel", "_alliedRadioWildsunBoon", "_aprilShower", "_aprilShowerGlobsCollected", "_aprilShowerLungingThrustSmack", "_aprilShowerNorthernExplosion", "_aprilShowerSimmer", "_armyToddlerCast", "_aug1Cast", "_aug2Cast", "_aug3Cast", "_aug4Cast", "_aug5Cast", "_aug6Cast", "_aug7Cast", "_aug8Cast", "_aug9Cast", "_aug10Cast", "_aug11Cast", "_aug12Cast", "_aug13Cast", "_aug14Cast", "_aug15Cast", "_aug16Cast", "_aug17Cast", "_aug18Cast", "_aug19Cast", "_aug20Cast", "_aug21Cast", "_aug22Cast", "_aug23Cast", "_aug24Cast", "_aug25Cast", "_aug26Cast", "_aug27Cast", "_aug28Cast", "_aug29Cast", "_aug30Cast", "_aug31Cast", "_augTodayCast", "_authorsInkUsed", "_baconMachineUsed", "_bagOfCandy", "_bagOfCandyUsed", "_bagOTricksUsed", "_ballastTurtleUsed", "_ballInACupUsed", "_ballpit", "_barrelPrayer", "_bastilleLastBattleWon", "_bastilleRewardsCollected", "_blackRoseGardenReset", "_blackRoseGardenToday", "_blessingShieldColdReceived", "_blessingShieldHotReceived", "_blessingShieldPhysicalReceived", "_blessingShieldSleazeReceived", "_blessingShieldSpookyReceived", "_blessingShieldStenchReceived", "_brandishMossMedalCast", "_beachCombing", "_bearlyHeard", "_bendHellUsed", "_blackMonolithUsed", "_blankoutUsed", "_bloodBagDoctorBag", "_bloodBagCloake", "_bloodBankIntimidated", "_bloodBankVisited", "_bonersSummoned", "_bookOfEverySkillUsed", "_borrowedTimeUsed", "_bowleggedSwaggerUsed", "_bowlFullOfJellyUsed", "_boxOfHammersUsed", "_brainPreservationFluidUsed", "_brassDreadFlaskUsed", "_cameraUsed", "_canSeekBirds", "_candyCaneSwordBackAlley", "_candyCaneSwordHauntedBedroom", "_candyCaneSwordHauntedLibrary", "_candyCaneSwordLyle", "_candyCaneSwordMadnessBakery", "_candyCaneSwordOvergrownLot", "_candyCaneSwordOvergrownShrine", "_candyCaneSwordPalindome", "_candyCaneSwordSouthOfTheBorder", "_candyCaneSwordSpookyForest", "_carboLoaded", "_cargoPocketEmptied", "_ceciHatUsed", "_chateauDeskHarvested", "_chateauMonsterFought", "_chibiChanged", "_chronerCrossUsed", "_chronerTriggerUsed", "_chubbyAndPlumpUsed", "_circadianRhythmsRecalled", "_circleDrumUsed", "_clanFortuneBuffUsed", "_clanRumpusSpot1Visited", "_clanRumpusSpot2Visited", "_clanRumpusSpot3Visited", "_clanRumpusSpot4Visited", "_clanRumpusSpot5Visited", "_clanRumpusSpot7Visited", "_clanRumpusSpot9Visited", "_claraBellUsed", "_coalPaperweightUsed", "_cocoaDispenserUsed", "_cocktailShakerUsed", "_coldAirportToday", "_coldOne", "_communismUsed", "_confusingLEDClockUsed", "_controlPanelUsed", "_cookbookbatRecipeDrops", "_coolerYetiAdventures", "_corruptedStardustUsed", "_cosmicSixPackConjured", "_crappyCameraUsed", "_creepyVoodooDollUsed", "_crimboPastDailySpecial", "_crimboPastMedicalGruel", "_crimboPastPrizeTurkey", "_crimboPastSmokingPope", "_crimboTraining", "_crimboTree", "_crToday", "_cursedKegUsed", "_cursedMicrowaveUsed", "_cyberTrashCollected", "_dailyDungeonMalwareUsed", "_darkChocolateHeart", "_daycareFights", "_daycareNap", "_daycareSpa", "_daycareToday", "_defectiveTokenChecked", "_defectiveTokenUsed", "_dinseyGarbageDisposed", "_discoKnife", "_distentionPillUsed", "_dnaHybrid", "_docClocksThymeCocktailDrunk", "_douseFoeSuccess", "_drippingHallDoor1", "_drippingHallDoor2", "_drippingHallDoor3", "_drippingHallDoor4", "_drippyCaviarUsed", "_drippyNuggetUsed", "_drippyPilsnerUsed", "_drippyPlumUsed", "_drippyWineUsed", "_eldritchHorrorEvoked", "_eldritchTentacleFought", "_eleventRestEffectGained", "_elfGuardHangoverCureUsed", "_emberingHulkFought", "_entauntaunedToday", "_envyfishEggUsed", "_epicMcTwistUsed", "_essentialTofuUsed", "_etchedHourglassUsed", "_eternalCarBatteryUsed", "_everfullGlassUsed", "_extraGreasySliderEaten", "_eyeAndATwistUsed", "_fancyChessSetUsed", "_falloutShelterSpaUsed", "_fancyHotDogEaten", "_faradayCageRestEffectGained", "_farmerItemsCollected", "_favoriteBirdVisited", "_firedJokestersGun", "_fireExtinguisherRefilled", "_fireStartingKitUsed", "_fireworksShop", "_fireworksShopHatBought", "_fireworksShopEquipmentBought", "_fireworkUsed", "_fishyPipeUsed", "_flagellateFlagonUsed", "_fleekMascaraUsed", "_floundryItemCreated", "_floundryItemUsed", "_freePillKeeperUsed", "_frToday", "_frostyMugUsed", "_fudgeSporkUsed", "_garbageItemChanged", "_giantGnawingBoneUsed", "_gingerBiggerAlligators", "_gingerbreadCityToday", "_gingerbreadClockAdvanced", "_gingerbreadClockVisited", "_gingerbreadColumnDestroyed", "_gingerbreadHouseRestEffectGained", "_gingerbreadMobHitUsed", "_glennGoldenDiceUsed", "_glitchItemImplemented", "_gnollEyeUsed", "_gnomePart", "_governmentPerDiemUsed", "_grimBuff", "_guildManualUsed", "_guzzlrQuestAbandoned", "_hardKnocksDiplomaUsed", "_heartstoneLuckUsed", "_hippyMeatCollected", "_hobbyHorseUsed", "_hodgmansBlanketDrunk", "_holidayFunUsed", "_holoWristCrystal", "_hotAirportToday", "_hungerSauceUsed", "_hyperinflatedSealLungUsed", "_iceHotelRoomsRaided", "_iceSculptureUsed", "_incredibleSelfEsteemCast", "_infernoDiscoVisited", "_infiniteJellyUsed", "_internetDailyDungeonMalwareBought", "_internetGallonOfMilkBought", "_internetPlusOneBought", "_internetPrintScreenButtonBought", "_internetViralVideoBought", "_interviewIsabella", "_interviewMasquerade", "_interviewVlad", "_inquisitorsUnidentifiableObjectUsed", "_interestingCoinHeads", "_ironicMoustache", "_jackassPlumberGame", "_jarlsCheeseSummoned", "_jarlsCreamSummoned", "_jarlsDoughSummoned", "_jarlsEggsSummoned", "_jarlsFruitSummoned", "_jarlsMeatSummoned", "_jarlsPotatoSummoned", "_jarlsVeggiesSummoned", "_jingleBellUsed", "_jukebox", "_kgbFlywheelCharged", "_kgbLeftDrawerUsed", "_kgbOpened", "_kgbRightDrawerUsed", "_kneecappingOrdered", "_kolConSixPackUsed", "_kolhsCutButNotDried", "_kolhsIsskayLikeAnAshtray", "_kolhsPoeticallyLicenced", "_kolhsSchoolSpirited", "_kudzuSaladEaten", "_lastCombatLost", "_lastCombatWon", "_latteBanishUsed", "_latteCopyUsed", "_latteDrinkUsed", "_leafAntEggCrafted", "_leafDayShortenerCrafted", "_leafTattooCrafted", "_leavesJumped", "_legendaryBeat", "_legendaryNoodlesSpleen", "_legendaryPastaWaveCast", "_legendarySpiceGhostFood", "_licenseToChillUsed", "_lightningRodCast", "_lodestoneUsed", "_lookingGlass", "_loveTunnelToday", "_loveTunnelUsed", "_lunchBreak", "_lupineHormonesUsed", "_lyleFavored", "_madLiquorDrunk", "_madTeaParty", "_mafiaMiddleFingerRingUsed", "_managerialManipulationUsed", "_mansquitoSerumUsed", "_mapToACandyRichBlockUsed", "_maydayDropped", "_mayoDeviceRented", "_mayoTankSoaked", "_meatballMachineUsed", "_meatifyMatterUsed", "_milkOfMagnesiumUsed", "_mimeArmyShotglassUsed", "_miniKiwiIntoxicatingSpiritsBought", "_miniKiwiTipiDrop", "_missGravesVermouthDrunk", "_missileLauncherUsed", "_mobiusRingPrimed", "_molehillMountainUsed", "_momFoodReceived", "_mrBurnsgerEaten", "_muffinOrderedToday", "_mulliganStewEaten", "_mushroomGardenVisited", "_mushroomHouseRestEffectGained", "_neverendingPartyToday", "_newYouQuestCompleted", "_olympicSwimmingPool", "_olympicSwimmingPoolItemFound", "_overflowingGiftBasketUsed", "_partyHard", "_pastaAdditive", "_perfectFreezeUsed", "_perfectlyFairCoinUsed", "_petePartyThrown", "_peteRiotIncited", "_photocopyUsed", "_pickyTweezersUsed", "_pickleJuiceDrunk", "_pingPongGame", "_pirateBellowUsed", "_pirateDinghyUsed", "_pirateForkUsed", "_pirateRealmSoldCompass", "_pirateRealmWindicleUsed", "_pixelOrbUsed", "_plumbersMushroomStewEaten", "_pneumaticityPotionUsed", "_porkElfMedicineCabinetUsed", "_porkElfNetiPotUsed", "_porkElfSinkUsed", "_porkElfToiletriesKitUsed", "_porkElfToiletUsed", "_portableSteamUnitUsed", "_pottedTeaTreeUsed", "_prToday", "_psychoJarFilled", "_psychoJarUsed", "_psychokineticHugUsed", "_pumpkinRestEffectGained", "_punchingMirrorUsed", "_rainCoatCast", "_rainStickUsed", "_redwoodRainStickUsed", "_replicaSnowconeTomeUsed", "_replicaResolutionLibramUsed", "_replicaSmithsTomeUsed", "_requestSandwichSucceeded", "_residenceCubeRestEffectGained", "_rhinestonesAcquired", "_saladForkUsed", "_seadentWaveUsed", "_seaJellyHarvested", "_septEmberBalanceChecked", "_setOfJacksUsed", "_sewingKitUsed", "_sexChanged", "_shadowAffinityToday", "_shadowForestLooted", "_shrubDecorated", "_silverDreadFlaskUsed", "_sitCourseCompleted", "_skateBuff1", "_skateBuff2", "_skateBuff3", "_skateBuff4", "_skateBuff5", "_sleazeAirportToday", "_snowballFactoryUsed", "_snowFortRestEffectGained", "_sobrieTeaUsed", "_softwareGlitchTurnReceived", "_sotParcelReturned", "_spacegateMurderbot", "_spacegateRuins", "_spacegateSpant", "_spacegateToday", "_spacegateVaccine", "_spaghettiBreakfast", "_spaghettiBreakfastEaten", "_spinmasterLatheVisited", "_spinningWheel", "_spookyAirportToday", "_stabonicScrollUsed", "_steelyEyedSquintUsed", "_stenchAirportToday", "_stinkyCheeseBanisherUsed", "_strangeStalagmiteUsed", "_streamsCrossed", "_structuralEmberUsed", "_stuffedPocketwatchUsed", "_styxSprayUsed", "_summonAnnoyanceUsed", "_summonCarrotUsed", "_summonResortPassUsed", "_sweetToothUsed", "_syntheticDogHairPillUsed", "_tacoFlierUsed", "_takerSpaceSuppliesDelivered", "_telegraphOfficeToday", "_templeHiddenPower", "_tempuraAirUsed", "_thesisDelivered", "_thunderDownUnderwearCast", "_tiedUpFlamingLeafletFought", "_tiedUpFlamingMonsteraFought", "_tiedUpLeaviathanFought", "_timeSpinnerReplicatorUsed", "_toastSummoned", "_tonicDjinn", "_treasuryEliteMeatCollected", "_treasuryHaremMeatCollected", "_trivialAvocationsGame", "_tryptophanDartUsed", "_turtlePowerCast", "_twelveNightEnergyUsed", "_ultraMegaSourBallUsed", "_unblemishedPearlAnemoneMine", "_unblemishedPearlDiveBar", "_unblemishedPearlMadnessReef", "_unblemishedPearlMarinaraTrench", "_unblemishedPearlTheBriniestDeepests", "_victorSpoilsUsed", "_villainLairCanLidUsed", "_villainLairColorChoiceUsed", "_villainLairDoorChoiceUsed", "_villainLairFirecrackerUsed", "_villainLairSymbologyChoiceUsed", "_villainLairWebUsed", "_vmaskBanisherUsed", "_voraciTeaUsed", "_volcanoItemRedeemed", "_volcanoSuperduperheatedMetal", "_voodooSnuffUsed", "_voteToday", "_VYKEACafeteriaRaided", "_VYKEALoungeRaided", "_walfordQuestStartedToday", "_warbearBankUsed", "_warbearBreakfastMachineUsed", "_warbearGyrocopterUsed", "_warbearSodaMachineUsed", "_waterBalloonBuffGranted", "_waterBalloonHeldByEnemy", "_wildfireBarrelHarvested", "_witchessBuff", "_workshedItemUsed", "_yamBatteryUsed", "_zombieClover", "_preventScurvy", "lockedItem4637", "lockedItem4638", "lockedItem4639", "lockedItem4646", "lockedItem4647", "unknownRecipe3542", "unknownRecipe3543", "unknownRecipe3544", "unknownRecipe3545", "unknownRecipe3546", "unknownRecipe3547", "unknownRecipe3548", "unknownRecipe3749", "unknownRecipe3751", "unknownRecipe4172", "unknownRecipe4173", "unknownRecipe4174", "unknownRecipe5060", "unknownRecipe5061", "unknownRecipe5062", "unknownRecipe5063", "unknownRecipe5064", "unknownRecipe5066", "unknownRecipe5067", "unknownRecipe5069", "unknownRecipe5070", "unknownRecipe5072", "unknownRecipe5073", "unknownRecipe5670", "unknownRecipe5671", "unknownRecipe6501", "unknownRecipe6564", "unknownRecipe6565", "unknownRecipe6566", "unknownRecipe6567", "unknownRecipe6568", "unknownRecipe6569", "unknownRecipe6570", "unknownRecipe6571", "unknownRecipe6572", "unknownRecipe6573", "unknownRecipe6574", "unknownRecipe6575", "unknownRecipe6576", "unknownRecipe6577", "unknownRecipe6578", "unknownRecipe7752", "unknownRecipe7753", "unknownRecipe7754", "unknownRecipe7755", "unknownRecipe7756", "unknownRecipe7757", "unknownRecipe7758", "unknownRecipe10970", "unknownRecipe10971", "unknownRecipe10972", "unknownRecipe10973", "unknownRecipe10974", "unknownRecipe10975", "unknownRecipe10976", "unknownRecipe10977", "unknownRecipe10978", "unknownRecipe10988", "unknownRecipe10989", "unknownRecipe10990", "unknownRecipe10991", "unknownRecipe10992", "unknownRecipe11000"];
var numericProperties = ["coinMasterIndex", "commandBufferLimit", "dailyDeedsVersion", "defaultDropdown1", "defaultDropdown2", "defaultDropdownSplit", "defaultLimit", "fixedThreadPoolSize", "itemManagerIndex", "lastBuffRequestType", "lastGlobalCounterDay", "lastImageCacheClear", "outputBufferLength", "pingDefaultTestPings", "previousUpdateRevision", "relayDelayForSVN", "relaySkillButtonCount", "scriptButtonPosition", "statusDropdown", "svnThreadPoolSize", "toolbarPosition", "_beachTides", "_g9Effect", "8BitBonusTurns", "8BitScore", "addingScrolls", "adventurerMeatsWorldPoints", "affirmationCookiesEaten", "aminoAcidsUsed", "antagonisticSnowmanKitCost", "ascensionSeed", "ascensionsToday", "asolDeferredPoints", "asolPointsPigSkinner", "asolPointsCheeseWizard", "asolPointsJazzAgent", "autoAbortThreshold", "autoAntidote", "autoBuyPriceLimit", "autopsyTweezersUsed", "autumnatonQuestTurn", "availableCandyCredits", "availableDimes", "availableFunPoints", "availableMrStore2002Credits", "availableQuarters", "availableSeptEmbers", "availableStoreCredits", "availableSwagger", "avantGuardPoints", "averageSwagger", "awolMedicine", "awolPointsBeanslinger", "awolPointsCowpuncher", "awolPointsSnakeoiler", "awolDeferredPointsBeanslinger", "awolDeferredPointsCowpuncher", "awolDeferredPointsSnakeoiler", "awolVenom", "bagOTricksCharges", "ballpitBonus", "bankedKarma", "bartenderTurnsUsed", "basementMallPrices", "basementSafetyMargin", "batmanFundsAvailable", "batmanBonusInitialFunds", "batmanTimeLeft", "bearSwagger", "beeCounter", "beGregariousCharges", "beGregariousFightsLeft", "birdformCold", "birdformHot", "birdformRoc", "birdformSleaze", "birdformSpooky", "birdformStench", "blackBartsBootyCost", "blackPuddingsDefeated", "blackForestProgress", "blankOutUsed", "blessingShieldColdTier", "blessingShieldHotTier", "blessingShieldPhysicalTier", "blessingShieldSleazeTier", "blessingShieldSpookyTier", "blessingShieldStenchTier", "bloodweiserDrunk", "bodyguardCharge", "bondPoints", "bondVillainsDefeated", "boneAbacusVictories", "bookOfFactsGummi", "bookOfFactsPinata", "bookOfIronyCost", "booPeakProgress", "borisPoints", "breakableHandling", "breakableHandling1964", "breakableHandling9691", "breakableHandling9692", "breakableHandling9699", "breathitinCharges", "brodenBacteria", "brodenSprinkles", "buffBotMessageDisposal", "buffBotPhilanthropyType", "buffJimmyIngredients", "burnoutsDefeated", "burrowgrubSummonsRemaining", "bwApronMealsEaten", "camelSpit", "camerasUsed", "campAwayDecoration", "candyWitchTurnsUsed", "candyWitchCandyTotal", "carboLoading", "catBurglarBankHeists", "cellarLayout", "charitableDonations", "chasmBridgeProgress", "chefTurnsUsed", "chessboardsCleared", "chibiAlignment", "chibiBirthday", "chibiFitness", "chibiIntelligence", "chibiLastVisit", "chibiSocialization", "chilledToTheBone", "cinchoSaltAndLime", "cinderellaMinutesToMidnight", "cinderellaScore", "clubEmNextWeekMonsterTurn", "cocktailSummons", "commerceGhostCombats", "cookbookbatIngredientsCharge", "controlPanelOmega", "cornucopiasOpened", "cosmicBowlingBallReturnCombats", "cozyCounter6332", "cozyCounter6333", "cozyCounter6334", "craftingClay", "craftingLeather", "craftingPlansCharges", "craftingStraw", "crimbo16BeardChakraCleanliness", "crimbo16BootsChakraCleanliness", "crimbo16BungChakraCleanliness", "crimbo16CrimboHatChakraCleanliness", "crimbo16GutsChakraCleanliness", "crimbo16HatChakraCleanliness", "crimbo16JellyChakraCleanliness", "crimbo16LiverChakraCleanliness", "crimbo16NippleChakraCleanliness", "crimbo16NoseChakraCleanliness", "crimbo16ReindeerChakraCleanliness", "crimbo16SackChakraCleanliness", "crimboTrainingSkill", "crimboTreeDays", "cubelingProgress", "cupidBowFights", "currentExtremity", "currentHedgeMazeRoom", "currentMojoFilters", "currentNunneryMeat", "currentPortalEnergy", "currentReplicaStoreYear", "cursedMagnifyingGlassCount", "cyrptAlcoveEvilness", "cyrptCrannyEvilness", "cyrptNicheEvilness", "cyrptNookEvilness", "cyrptTotalEvilness", "darkGyfftePoints", "dartsThrown", "daycareEquipment", "daycareInstructorItemQuantity", "daycareInstructors", "daycareLastScavenge", "daycareToddlers", "dbNemesisSkill1", "dbNemesisSkill2", "dbNemesisSkill3", "desertExploration", "desktopHeight", "desktopWidth", "dietingPillCharges", "dinseyFilthLevel", "dinseyFunProgress", "dinseyNastyBearsDefeated", "dinseySocialJusticeIProgress", "dinseySocialJusticeIIProgress", "dinseyTouristsFed", "dinseyToxicMultiplier", "doctorBagQuestLights", "doctorBagUpgrades", "dreadScroll1", "dreadScroll2", "dreadScroll3", "dreadScroll4", "dreadScroll5", "dreadScroll6", "dreadScroll7", "dreadScroll8", "dripAdventuresSinceAscension", "drippingHallAdventuresSinceAscension", "drippingTreesAdventuresSinceAscension", "drippyBatsUnlocked", "drippyJuice", "drippyOrbsClaimed", "droneSelfDestructChipsUsed", "drunkenSwagger", "edDefeatAbort", "edPoints", "eldritchTentaclesFought", "electricKoolAidEaten", "elfGratitude", "encountersUntilDMTChoice", "encountersUntilYachtzeeChoice", "encountersUntilNEPChoice", "encountersUntilSRChoice", "ensorceleeLevel", "entauntaunedColdRes", "essenceOfAnnoyanceCost", "essenceOfBearCost", "exerciseLiquidityCharges", "extraRolloverAdventures", "falloutShelterLevel", "familiarSweat", "faxbotTimeout", "fingernailsClipped", "fistSkillsKnown", "flyeredML", "fossilB", "fossilD", "fossilN", "fossilP", "fossilS", "fossilW", "fratboysDefeated", "frenchGuardTurtlesFreed", "funGuyMansionKills", "garbageChampagneCharge", "garbageFireProgress", "garbageShirtCharge", "garbageTreeCharge", "garlandUpgrades", "getsYouDrunkTurnsLeft", "ghostPepperTurnsLeft", "gingerDigCount", "gingerLawChoice", "gingerMuscleChoice", "gingerTrainScheduleStudies", "gladiatorBallMovesKnown", "gladiatorBladeMovesKnown", "gladiatorNetMovesKnown", "glitchItemCost", "glitchItemImplementationCount", "glitchItemImplementationLevel", "glitchSwagger", "gloverPoints", "gnasirProgress", "goldenMrAccessories", "gongPath", "gooseDronesRemaining", "goreCollected", "gourdItemCount", "greyYouPoints", "grimoire1Summons", "grimoire2Summons", "grimoire3Summons", "grimstoneCharge", "guardTurtlesFreed", "guideToSafariCost", "guyMadeOfBeesCount", "guzzlrBronzeDeliveries", "guzzlrDeliveryProgress", "guzzlrGoldDeliveries", "guzzlrPlatinumDeliveries", "haciendaLayout", "hallowiener8BitRealm", "hallowienerCoinspiracy", "handfulOfTipsMeat", "hareMillisecondsSaved", "hareTurnsUsed", "heavyRainsStartingThunder", "heavyRainsStartingRain", "heavyRainsStartingLightning", "heroDonationBoris", "heroDonationJarlsberg", "heroDonationSneakyPete", "hiddenApartmentProgress", "hiddenBowlingAlleyProgress", "hiddenHospitalProgress", "hiddenOfficeProgress", "hiddenTavernUnlock", "highTopPumped", "hippiesDefeated", "holidayHalsBookCost", "holidaySwagger", "homemadeRobotUpgrades", "homebodylCharges", "hpAutoRecovery", "hpAutoRecoveryTarget", "iceSwagger", "intangibleAssetCharges", "intriguingPuzzleBoxStep", "ironicSwagger", "jarlsbergPoints", "juicyGarbageUsed", "jungCharge", "junglePuns", "knownAscensions", "kolhsTotalSchoolSpirited", "lassoTrainingCount", "lastAnticheeseDay", "lastArcadeAscension", "lastBadMoonReset", "lastBangPotionReset", "lastBattlefieldReset", "lastBeardBuff", "lastBreakfast", "lastCartographyBooPeak", "lastCartographyCastleTop", "lastCartographyDarkNeck", "lastCartographyDefiledNook", "lastCartographyFratHouse", "lastCartographyFratHouseVerge", "lastCartographyGuanoJunction", "lastCartographyHauntedBilliards", "lastCartographyHippyCampVerge", "lastCartographyZeppelinProtesters", "lastCastleGroundUnlock", "lastCastleTopUnlock", "lastCellarReset", "lastChanceThreshold", "lastChasmReset", "lastColosseumRoundWon", "lastCouncilVisit", "lastCounterDay", "lastDesertUnlock", "lastDispensaryOpen", "lastDMTDuplication", "lastDwarfFactoryReset", "lastEVHelmetValue", "lastEVHelmetReset", "lastEmptiedStorage", "lastFilthClearance", "lastGoofballBuy", "lastGuildStoreOpen", "lastGuyMadeOfBeesReset", "lastFratboyCall", "lastFriarCeremonyAscension", "lastFriarsElbowNC", "lastFriarsHeartNC", "lastFriarsNeckNC", "lastHippyCall", "lastIslandUnlock", "lastKeyotronUse", "lastKingLiberation", "lastLightsOutTurn", "lastMushroomPlot", "lastMiningReset", "lastNemesisReset", "lastPaperStripReset", "lastPirateEphemeraReset", "lastPirateInsultReset", "lastPlusSignUnlock", "lastQuartetAscension", "lastQuartetRequest", "lastSecondFloorUnlock", "lastShadowForgeUnlockAdventure", "lastKOLHSArtClassUnlockAdventure", "lastKOLHSChemClassUnlockAdventure", "lastKOLHSShopClassUnlockAdventure", "lastSkateParkReset", "lastStillBeatingSpleen", "lastTavernAscension", "lastTavernSquare", "lastTelescopeReset", "lastTempleAdventures", "lastTempleButtonsUnlock", "lastTempleUnlock", "lastThingWithNoNameDefeated", "lastTowelAscension", "lastTr4pz0rQuest", "lastTrainsetConfiguration", "lastVioletFogMap", "lastVoteMonsterTurn", "lastWartDinseyDefeated", "lastWuTangDefeated", "lastYearbookCameraAscension", "lastZapperWand", "lastZapperWandExplosionDay", "lawOfAveragesCost", "legacyPoints", "legendaryNoodlesAmygdala", "legendaryNoodlesSkin", "legendaryNoodlesStomach", "leprecondoLastNeedChange", "libramSummons", "lightsOutAutomation", "louvreDesiredGoal", "louvreGoal", "lovebugsAridDesert", "lovebugsBeachBuck", "lovebugsBooze", "lovebugsChroner", "lovebugsCoinspiracy", "lovebugsCyrpt", "lovebugsFreddy", "lovebugsFunFunds", "lovebugsHoboNickel", "lovebugsItemDrop", "lovebugsMeat", "lovebugsMeatDrop", "lovebugsMoxie", "lovebugsMuscle", "lovebugsMysticality", "lovebugsOilPeak", "lovebugsOrcChasm", "lovebugsPowder", "lovebugsWalmart", "lttQuestDifficulty", "lttQuestStageCount", "manaBurnSummonThreshold", "manaBurningThreshold", "manaBurningTrigger", "manorDrawerCount", "manualOfNumberologyCost", "mapToKokomoCost", "markYourTerritoryCharges", "masksUnlocked", "maximizerMRUSize", "maximizerCombinationLimit", "maximizerEquipmentLevel", "maximizerEquipmentScope", "maximizerMaxPrice", "maximizerPriceLevel", "maxManaBurn", "mayflyExperience", "mayoLevel", "meansuckerPrice", "mechanicalSongbirdProgress", "merkinVocabularyMastery", "miniAdvClass", "miniKiwiAiolisUsed", "miniMartinisDrunk", "mixedBerryJellyUses", "moleTunnelLevel", "momSeaMonkeeProgress", "mothershipProgress", "mpAutoRecovery", "mpAutoRecoveryTarget", "munchiesPillsUsed", "mushroomGardenCropLevel", "nanopolymerSpiderWebsUsed", "nextAprilBandTurn", "nextParanormalActivity", "nextQuantumFamiliarOwnerId", "nextQuantumFamiliarTurn", "noobPoints", "noobDeferredPoints", "noodleSummons", "nsContestants1", "nsContestants2", "nsContestants3", "nuclearAutumnPoints", "numericSwagger", "nunsVisits", "oilPeakProgress", "optimalSwagger", "optimisticCandleProgress", "palindomeDudesDefeated", "parasolUsed", "peaceTurkeyIndex", "pendingMapReflections", "phosphorTracesUses", "pingpongSkill", "pirateRealmPlasticPiratesDefeated", "pirateRealmShipsDestroyed", "pirateRealmStormsEscaped", "pirateSwagger", "plantingDay", "plumberBadgeCost", "plumberCostumeCost", "plumberPoints", "pokefamPoints", "poolSharkCount", "poolSkill", "powerPillProgress", "preworkoutPowderUses", "primaryLabGooIntensity", "prismaticSummons", "procrastinatorLanguageFluency", "promptAboutCrafting", "puzzleChampBonus", "pyramidPosition", "quantumPoints", "reagentSummons", "reanimatorArms", "reanimatorLegs", "reanimatorSkulls", "reanimatorWeirdParts", "reanimatorWings", "recentLocations", "redSnapperProgress", "relayPort", "relocatePygmyJanitor", "relocatePygmyLawyer", "rockinRobinProgress", "romanCandelabraRedCasts", "romanCandelabraBlueCasts", "romanCandelabraYellowCasts", "romanCandelabraGreenCasts", "romanCandelabraPurpleCasts", "ROMOfOptimalityCost", "rumpelstiltskinKidsRescued", "rumpelstiltskinTurnsUsed", "rwbMonsterCount", "safariSwagger", "sausageGrinderUnits", "schoolOfHardKnocksDiplomaCost", "schoolSwagger", "scrapbookCharges", "screechCombats", "scriptMRULength", "seadentConstructKills", "seadentLevel", "seaodesFound", "seaPoints", "SeasoningSwagger", "sexChanges", "shenInitiationDay", "shockingLickCharges", "shrunkenHeadZombieHP", "singleFamiliarRun", "skillBurn3", "skillBurn90", "skillBurn153", "skillBurn154", "skillBurn155", "skillBurn236", "skillBurn237", "skillBurn1019", "skillBurn5017", "skillBurn6014", "skillBurn6015", "skillBurn6016", "skillBurn6020", "skillBurn6021", "skillBurn6022", "skillBurn6023", "skillBurn6024", "skillBurn6026", "skillBurn6028", "skillBurn7323", "skillBurn14008", "skillBurn14028", "skillBurn14038", "skillBurn15011", "skillBurn15028", "skillBurn17005", "skillBurn22034", "skillBurn22035", "skillBurn23301", "skillBurn23302", "skillBurn23303", "skillBurn23304", "skillBurn23305", "skillBurn23306", "skillLevel46", "skillLevel47", "skillLevel48", "skillLevel117", "skillLevel118", "skillLevel121", "skillLevel128", "skillLevel134", "skillLevel135", "skillLevel144", "skillLevel180", "skillLevel188", "skillLevel227", "skillLevel245", "skillLevel7254", "slimelingFullness", "slimelingStacksDropped", "slimelingStacksDue", "smoresEaten", "smutOrcNoncombatProgress", "sneakyPetePoints", "snojoMoxieWins", "snojoMuscleWins", "snojoMysticalityWins", "sourceAgentsDefeated", "sourceEnlightenment", "sourceInterval", "sourcePoints", "sourceTerminalGram", "sourceTerminalPram", "sourceTerminalSpam", "soybeanFuturesEaten", "spaceBabyLanguageFluency", "spacePirateLanguageFluency", "spelunkyNextNoncombat", "spelunkySacrifices", "spelunkyWinCount", "spookyPuttyCopiesMade", "spookyVHSTapeMonsterTurn", "statbotUses", "stockCertificateTurn", "sugarCounter4178", "sugarCounter4179", "sugarCounter4180", "sugarCounter4181", "sugarCounter4182", "sugarCounter4183", "sugarCounter4191", "summonAnnoyanceCost", "sweat", "tacoDanCocktailSauce", "tacoDanFishMeat", "takerSpaceAnchor", "takerSpaceGold", "takerSpaceMast", "takerSpaceRum", "takerSpaceSilk", "takerSpaceSpice", "telescopeUpgrades", "tempuraSummons", "timeposedTopHats", "timeSpinnerMedals", "timesRested", "tomeSummons", "totalCharitableDonations", "toxicAssetCharges", "trainsetPosition", "tryToRememberCharges", "turtleBlessingTurns", "twinPeakProgress", "twoCRSPoints", "unicornHornInflation", "universalSeasoningCost", "usable1HWeapons", "usable1xAccs", "usable2HWeapons", "usable3HWeapons", "usableAccessories", "usableHats", "usableOffhands", "usableOther", "usablePants", "usableShirts", "valueOfAdventure", "valueOfInventory", "vintnerCharge", "vintnerWineLevel", "violetFogGoal", "walfordBucketProgress", "warehouseProgress", "welcomeBackAdv", "wereProfessorBite", "wereProfessorKick", "wereProfessorLiver", "wereProfessorPoints", "wereProfessorRend", "wereProfessorResearchPoints", "wereProfessorStomach", "wereProfessorTransformTurns", "whetstonesUsed", "wolfPigsEvicted", "wolfTurnsUsed", "writingDesksDefeated", "xoSkeleltonXProgress", "xoSkeleltonOProgress", "yearbookCameraAscensions", "yearbookCameraUpgrades", "youRobotBody", "youRobotBottom", "youRobotLeft", "youRobotPoints", "youRobotRight", "youRobotTop", "zeppelinProgress", "zeppelinProtestors", "zigguratLianas", "zombiePoints", "zootSpecimensPrepared", "zootomistPoints", "_absintheDrops", "_abstractionDropsCrown", "_aguaDrops", "_xenomorphCharge", "_alliedRadioDropsUsed", "_ancestralRecallCasts", "_antihangoverBonus", "_aprilShowerDiscoNap", "_aprilBandInstruments", "_aprilBandSaxophoneUses", "_aprilBandTomUses", "_aprilBandTubaUses", "_aprilBandStaffUses", "_aprilBandPiccoloUses", "_archSpadeDigs", "_astralDrops", "_augSkillsCast", "_assertYourAuthorityCast", "_automatedFutureManufactures", "_autumnatonQuests", "_backUpUses", "_badlyRomanticArrows", "_badgerCharge", "_balefulHowlUses", "_banderRunaways", "_baseballInnings", "_bastilleCheese", "_bastilleGames", "_bastilleGameTurn", "_bastilleLastCheese", "_bastilleLockedInScore", "_bastilleVoucherGames", "_bastilleVouchersUsed", "_batWingsCauldronUsed", "_batWingsFreeFights", "_batWingsRestUsed", "_batWingsSwoopUsed", "_bczBloodGeyserCasts", "_bczRefractedGazeCasts", "_bczSweatBulletsCasts", "_bczBloodBathCasts", "_bczDialitupCasts", "_bczSweatEquityCasts", "_bczBloodThinnerCasts", "_bczSpinalTapasCasts", "_bczPheromoneCocktailCasts", "_beanCannonUses", "_bearHugs", "_beerLensDrops", "_bellydancerPickpockets", "_benettonsCasts", "_beretBlastUses", "_beretBoastUses", "_beretBuskingUses", "_birdsSoughtToday", "_bookOfFactsWishes", "_bookOfFactsTatters", "_boomBoxFights", "_boomBoxSongsLeft", "_bootStomps", "_boxingGloveArrows", "_brickoEyeSummons", "_brickoFights", "_campAwayCloudBuffs", "_campAwaySmileBuffs", "_candyEggsDeviled", "_candySummons", "_captainHagnkUsed", "_carnieCandyDrops", "_carnivorousPottedPlantWins", "_carrotNoseDrops", "_catBurglarCharge", "_catBurglarHeistsComplete", "_cheerleaderSteam", "_chestXRayUsed", "_chibiAdventures", "_chipBags", "_chocolateCigarsUsed", "_chocolateCoveredPingPongBallsUsed", "_chocolateSculpturesUsed", "_chocolatesUsed", "_chronolithActivations", "_chronolithNextCost", "_cinchUsed", "_cinchoRests", "_circadianRhythmsAdventures", "_clanFortuneConsultUses", "_clipartSummons", "_clocksUsed", "_cloversPurchased", "_clubEmBattlefieldUsed", "_clubEmNextWeekUsed", "_clubEmTimeUsed", "_coldMedicineConsults", "_coldMedicineEquipmentTaken", "_companionshipCasts", "_concoctionDatabaseRefreshes", "_cookbookbatCrafting", "_cookbookbatCombatsUntilNewQuest", "_cosmicBowlingSkillsUsed", "_crimbo21ColdResistance", "_crimboPastDailySpecialPrice", "_cupOf13sCharges", "_cupOf13sDrops", "_cupOf13sJewels", "_cyberFreeFights", "_cyberZone1Turns", "_cyberZone2Turns", "_cyberZone3Turns", "_dailySpecialPrice", "_dartsLeft", "_daycareGymScavenges", "_daycareRecruits", "_deckCardsDrawn", "_deluxeKlawSummons", "_demandSandwich", "_detectiveCasesCompleted", "_disavowed", "_dnaPotionsMade", "_donhosCasts", "_douseFoeUses", "_dreamJarDrops", "_drunkPygmyBanishes", "_durableDolphinWhistleUsed", "_edDefeats", "_edLashCount", "_eldritchTentaclesFoughtToday", "_elfGuardCookingUsed", "_elronsCasts", "_enamorangs", "_energyCollected", "_ensorcelUsed", "_expertCornerCutterUsed", "_experienceSafariUsed", "_extraTimeUsed", "_favorRareSummons", "_feastUsed", "_feelinTheRhythm", "_feelPrideUsed", "_feelExcitementUsed", "_feelHatredUsed", "_feelLonelyUsed", "_feelNervousUsed", "_feelEnvyUsed", "_feelDisappointedUsed", "_feelSuperiorUsed", "_feelLostUsed", "_feelNostalgicUsed", "_feelPeacefulUsed", "_fingertrapArrows", "_fireExtinguisherCharge", "_fitnessTrackingSteps", "_fragrantHerbsUsed", "_freeBeachWalksUsed", "_frButtonsPressed", "_fudgeWaspFights", "_gapBuffs", "_garbageFireDrops", "_garbageFireDropsCrown", "_generateIronyUsed", "_genieFightsUsed", "_genieWishesUsed", "_gibbererAdv", "_gibbererCharge", "_gingerbreadCityTurns", "_glarkCableUses", "_glitchMonsterFights", "_gnomeAdv", "_godLobsterFights", "_goldenMoneyCharge", "_gongDrops", "_gothKidCharge", "_gothKidFights", "_greyYouAdventures", "_grimBrotherCharge", "_grimFairyTaleDrops", "_grimFairyTaleDropsCrown", "_grimoireConfiscatorSummons", "_grimoireGeekySummons", "_grimstoneMaskDrops", "_grimstoneMaskDropsCrown", "_grooseCharge", "_grooseDrops", "_grubbyWoolDrops", "_guzzlrDeliveries", "_guzzlrGoldDeliveries", "_guzzlrPlatinumDeliveries", "_hareAdv", "_hareCharge", "_heartstoneBanishUsed", "_heartstoneBuffUsed", "_heartstoneKillUsed", "_heartstonePalsUsed", "_heartstoneStunUsed", "_hellsBellChoirDemonsDefeated", "_highTopPumps", "_hipsterAdv", "_hoardedCandyDropsCrown", "_hoboUnderlingSummons", "_holidayMultitaskingUsed", "_holoWristDrops", "_holoWristProgress", "_hoboFortRestEffectsGained", "_hotAshesDrops", "_hotJellyUses", "_hotTubSoaks", "_humanMuskUses", "_iceballUses", "_inigosCasts", "_itemBoughtPerDay12292", "_itemBoughtPerDay12294", "_itemBoughtPerDay12295", "_itemBoughtPerDay12305", "_itemBoughtPerDay12306", "_itemBoughtPerDay12307", "_itemBoughtPerDay12308", "_itemBoughtPerDay12310", "_itemBoughtPerDay12311", "_itemBoughtPerDay12312", "_ironTricornHeadbuttUsed", "_jerksHealthMagazinesUsed", "_jiggleCheese", "_jiggleCream", "_jiggleLife", "_jiggleSteak", "_jitbCharge", "_juneCleaverAdvs", "_juneCleaverFightsLeft", "_juneCleaverEncounters", "_juneCleaverStench", "_juneCleaverSpooky", "_juneCleaverSleaze", "_juneCleaverHot", "_juneCleaverCold", "_juneCleaverSkips", "_jungDrops", "_kgbClicksUsed", "_kgbDispenserUses", "_kgbTranquilizerDartUses", "_klawSummons", "_kloopCharge", "_kloopDrops", "_knuckleboneDrops", "_knuckleboneRests", "_kolhsAdventures", "_kolhsSavedByTheBell", "_lastDailyDungeonRoom", "_lastFitzsimmonsHatch", "_lastMobiusStripTurn", "_lastSausageMonsterTurn", "_lastZomboEye", "_latteRefillsUsed", "_laughingStockCharges", "_laughingStockFruitDropped", "_lawOfAveragesUsed", "_leafblowerML", "_leafLassosCrafted", "_leafMonstersFought", "_leavesBurned", "_legendaryAcornBridgeParts", "_legendaryAcornFruit", "_legendaryAcornFungalReplicas", "_legendaryAcornSeaCows", "_legendaryAcornSeaFruit", "_legendaryAcornsUsed", "_legendaryLasagmbieMana", "_legendaryPastaWandCrafting", "_legendaryVermincelliFreeRats", "_legionJackhammerCrafting", "_leprecondoRearrangements", "_leprecondoFurniture", "_llamaCharge", "_longConUsed", "_lovebugsBeachBuck", "_lovebugsChroner", "_lovebugsCoinspiracy", "_lovebugsFreddy", "_lovebugsFunFunds", "_lovebugsHoboNickel", "_lovebugsWalmart", "_loveChocolatesUsed", "_luckyGoldRingBeachBuck", "_luckyGoldRingBit", "_luckyGoldRingCoinspiracy", "_luckyGoldRingFreddy", "_luckyGoldRingFunFunds", "_luckyGoldRingHoboNickel", "_luckyGoldRingMeat", "_luckyGoldRingRubee", "_luckyGoldRingSandDollar", "_luckyGoldRingVolcoino", "_luckyGoldRingWalmart", "_lynyrdSnareUses", "_machineTunnelsAdv", "_macrometeoriteUses", "_mafiaThumbRingAdvs", "_mapToACandyRichBlockDrops", "_mayamRests", "_mayflowerDrops", "_mayflySummons", "_mcHugeLargeAvalancheUses", "_mcHugeLargeSkiPlowUses", "_mcHugeLargeSlashUses", "_meatCuteUsed", "_meatLoafUsed", "_mediumSiphons", "_meteoriteAdesUsed", "_meteorShowerUses", "_micrometeoriteUses", "_mildEvilPerpetrated", "_mimicEggsDonated", "_mimicEggsObtained", "_miniKiwiDrops", "_miniMartiniDrops", "_mobiusRingPrimedTurn", "_mobiusStripEncounters", "_monkeyPawWishesUsed", "_monsterHabitatsFightsLeft", "_monsterHabitatsRecalled", "_monstersMapped", "_mushroomGardenFights", "_nanorhinoCharge", "_navelRunaways", "_neverendingPartyFreeTurns", "_newYouQuestSharpensDone", "_newYouQuestSharpensToDo", "_nextColdMedicineConsult", "_nextQuantumAlignment", "_nightmareFuelCharges", "_noobSkillCount", "_nuclearStockpileUsed", "_oilExtracted", "_oldSchoolCocktailCraftingUsed", "_olfactionsUsed", "_optimisticCandleDropsCrown", "_oreDropsCrown", "_otoscopeUsed", "_oysterEggsFound", "_pantsgivingBanish", "_pantsgivingCount", "_pantsgivingCrumbs", "_pantsgivingFullness", "_partialTombstonesUsed", "_pasteDrops", "_perilsForeseen", "_peteJukeboxFixed", "_peteJumpedShark", "_petePeeledOut", "_photoBoothEffects", "_photoBoothEquipment", "_pieDrops", "_piePartsCount", "_pirateRealmGold", "_pirateRealmGlue", "_pirateRealmGrog", "_pirateRealmGrub", "_pirateRealmGuns", "_pirateRealmIslandMonstersDefeated", "_pirateRealmSailingTurns", "_pirateRealmShipSpeed", "_pixieCharge", "_pocketProfessorLectures", "_poisonArrows", "_pokeGrowFertilizerDrops", "_poolGames", "_powderedGoldDrops", "_powderedMadnessUses", "_powerfulGloveBatteryPowerUsed", "_powerPillDrops", "_powerPillUses", "_precisionCasts", "_pyramidRestEffectsGained", "_questPartyFairItemsOpened", "_radlibSummons", "_raindohCopiesMade", "_rapidPrototypingUsed", "_raveStealCount", "_reflexHammerUsed", "_resolutionAdv", "_resolutionRareSummons", "_riftletAdv", "_robinEggDrops", "_roboDrops", "_rogueProgramCharge", "_romanticFightsLeft", "_saberForceMonsterCount", "_saberForceUses", "_saberMod", "_saltGrainsConsumed", "_sandwormCharge", "_saplingsPlanted", "_sausageFights", "_sausagesEaten", "_sausagesMade", "_seadentLightningUsed", "_sealFigurineUses", "_sealScreeches", "_sealsSummoned", "_shadowBricksUsed", "_shadowRiftCombats", "_shatteringPunchUsed", "_shortOrderCookCharge", "_shrubCharge", "_slimeVialsHarvested", "_sloppyDinerBeachBucks", "_smilesOfMrA", "_smithsnessSummons", "_smolderingSkeletonsDefeated", "_smoochArmyHQCombats", "_snojoFreeFights", "_snojoParts", "_snokebombUsed", "_snowconeSummons", "_snowglobeDrops", "_snowmanHatPlaceUsed", "_snowSuitCount", "_sourceTerminalDigitizeMonsterCount", "_sourceTerminalDigitizeUses", "_sourceTerminalDuplicateUses", "_sourceTerminalEnhanceUses", "_sourceTerminalExtrudes", "_sourceTerminalPortscanUses", "_spaceFurDropsCrown", "_spacegatePlanetIndex", "_spacegateTurnsLeft", "_spaceJellyfishDrops", "_speakeasyDrinksDrunk", "_speakeasyFreeFights", "_spelunkerCharges", "_spelunkingTalesDrops", "_spikolodonSpikeUses", "_spiritOfTheMountainsAdvs", "_spookyJellyUses", "_stackLumpsUses", "_steamCardDrops", "_stickerSummons", "_stinkyCheeseCount", "_stressBallSqueezes", "_sugarSummons", "_summonResortPassesUsed", "_surprisinglySweetSlashUsed", "_surprisinglySweetStabUsed", "_sweatOutSomeBoozeUsed", "_swordOfSWordsKills", "_swordOfSWordsMonsterChanged", "_taffyRareSummons", "_taffyYellowSummons", "_tearawayPantsAdvs", "_thanksgettingFoodsEaten", "_thingfinderCasts", "_thinknerdPackageDrops", "_thorsPliersCrafting", "_timeHelmetAdv", "_timeCopsFoughtToday", "_timeSpinnerMinutesUsed", "_tokenDrops", "_transponderDrops", "_turkeyBlastersUsed", "_turkeyBooze", "_turkeyMuscle", "_turkeyMyst", "_turkeyMoxie", "_unaccompaniedMinerUsed", "_unblemishedPearlAnemoneMineProgress", "_unblemishedPearlDiveBarProgress", "_unblemishedPearlMadnessReefProgress", "_unblemishedPearlMarinaraTrenchProgress", "_unblemishedPearlTheBriniestDeepestsProgress", "_unconsciousCollectiveCharge", "_universalSeasoningsUsed", "_universeCalculated", "_universeImploded", "_usedReplicaBatoomerang", "_vampyreCloakeFormUses", "_vibratingDemonsDefeated", "_villainLairProgress", "_vitachocCapsulesUsed", "_vmaskAdv", "_voidFreeFights", "_volcanoItem1", "_volcanoItem2", "_volcanoItem3", "_volcanoItemCount1", "_volcanoItemCount2", "_volcanoItemCount3", "_voteFreeFights", "_VYKEACompanionLevel", "_wandOfPigificationUsed", "_warbearAutoAnvilCrafting", "_waterBalloonTossStreak", "_waxGlobDrops", "_whiteRiceDrops", "_witchessFights", "_xoHugsUsed", "_yellowPixelDropsCrown", "_zapCount", "_zombieSmashPocketsUsed", "lastNoncombat15", "lastNoncombat207", "lastNoncombat257", "lastNoncombat270", "lastNoncombat273", "lastNoncombat280", "lastNoncombat283", "lastNoncombat297", "lastNoncombat322", "lastNoncombat323", "lastNoncombat324", "lastNoncombat341", "lastNoncombat343", "lastNoncombat384", "lastNoncombat386", "lastNoncombat391", "lastNoncombat392", "lastNoncombat394", "lastNoncombat405", "lastNoncombat406", "lastNoncombat408", "lastNoncombat439", "lastNoncombat440", "lastNoncombat441", "lastNoncombat450", "lastNoncombat528", "lastNoncombat533", "lastNoncombat539", "lastNoncombat540", "lastNoncombat541", "lastNoncombat588", "lastNoncombat589", "lastNoncombat590", "lastNoncombat591", "lastNoncombat592"];
var monsterProperties = ["beGregariousMonster", "bodyguardChatMonster", "cameraMonster", "chateauMonster", "clubEmNextWeekMonster", "clumsinessGroveBoss", "crappyCameraMonster", "crudeMonster", "enamorangMonster", "envyfishMonster", "glacierOfJerksBoss", "holdHandsMonster", "iceSculptureMonster", "lastCopyableMonster", "lastBlueVsRedNCMonster", "longConMonster", "maelstromOfLoversBoss", "makeFriendsMonster", "merkinLockkeyMonster", "monkeyPointMonster", "motifMonster", "nosyNoseMonster", "olfactedMonster", "photocopyMonster", "rainDohMonster", "romanticTarget", "rufusDesiredEntity", "rwbMonster", "screencappedMonster", "shrunkenHeadZombieMonster", "spookyPuttyMonster", "spookyVHSTapeMonster", "stenchCursedMonster", "superficiallyInterestedMonster", "swordOfSWordsMonster", "waxMonster", "yearbookCameraTarget", "_afterimageMonster", "_beanballMonster", "_chainedRelativityMonster", "_chainedPurpleCandleMonster", "_chainedAfterimageMonster", "_cookbookbatQuestMonster", "_curveballMonster", "_gallapagosMonster", "_jiggleCreamedMonster", "_latteMonster", "_monsterHabitatsMonster", "_nanorhinoBanishedMonster", "_newYouQuestMonster", "_prankCardMonster", "_relativityMonster", "_saberForceMonster", "_screwballMonster", "_skullballMonster", "_sourceTerminalDigitizeMonster", "_trickCoinMonster", "_voteMonster"];
var monsterNumericProperties = ["lastBlueVsRedNCMonster", "swordOfSWordsMonster"];
var locationProperties = ["autumnatonQuestLocation", "currentJunkyardLocation", "doctorBagQuestLocation", "ghostLocation", "guzzlrQuestLocation", "holdHandsLocation", "lastAdventure", "nextAdventure", "nextSpookyravenElizabethRoom", "nextSpookyravenStephenRoom", "rwbLocation", "sourceOracleTarget", "_citizenZone", "_cookbookbatQuestLastLocation", "_floundryBassLocation", "_floundryCarpLocation", "_floundryCodLocation", "_floundryHatchetfishLocation", "_floundryTroutLocation", "_floundryTunaLocation", "_lastPirateRealmIsland", "_seadentWaveZone", "_sotParcelLocation"];
var stringProperties = ["autoLogin", "browserBookmarks", "chatFontSize", "combatHotkey0", "combatHotkey1", "combatHotkey2", "combatHotkey3", "combatHotkey4", "combatHotkey5", "combatHotkey6", "combatHotkey7", "combatHotkey8", "combatHotkey9", "commandBufferGCLI", "commandLineNamespace", "dailyDeedsOptions", "defaultBorderColor", "displayName", "externalEditor", "getBreakfast", "gitConflictPriority", "headerStates", "highlightList", "http.proxyHost", "http.proxyPassword", "http.proxyPort", "http.proxyUser", "https.proxyHost", "https.proxyPassword", "https.proxyPort", "https.proxyUser", "initialDesktop", "initialFrames", "lastRelayUpdate", "lastUserAgent", "lastUsername", "logPreferenceChangeFilter", "loginScript", "loginServerName", "loginWindowLogo", "logoutScript", "pingDefaultTestPage", "pingLatest", "previousNotifyList", "previousUpdateVersion", "saveState", "saveStateActive", "scriptList", "swingLookAndFeel", "userAgent", "8BitColor", "afterAdventureScript", "antiScientificMethod", "ascensionSeedAutomationState", "ascensionSeedCandidates", "autoOlfact", "autoPutty", "autumnatonUpgrades", "backupCameraMode", "banishedMonsters", "banishedPhyla", "banishingShoutMonsters", "baseballTeam", "batmanStats", "batmanZone", "batmanUpgrades", "battleAction", "beachHeadsUnlocked", "beastSkillsAvailable", "beastSkillsKnown", "beforePVPScript", "betweenBattleScript", "blueVsRedTeam", "boomBoxSong", "breakfastAlways", "breakfastHardcore", "breakfastSoftcore", "buffBotCasting", "buyScript", "cargoPocketsEmptied", "cargoPocketScraps", "chatbotScript", "chatPlayerScript", "chibiName", "choiceAdventureScript", "chosenTrip", "clanFortuneReply1", "clanFortuneReply2", "clanFortuneReply3", "clanFortuneWord1", "clanFortuneWord2", "clanFortuneWord3", "coolerYetiMode", "counterScript", "copperheadClubHazard", "crimbo23ArmoryControl", "crimbo23BarControl", "crimbo23CafeControl", "crimbo23CottageControl", "crimbo23FoundryControl", "crimbotChassis", "crimbotArm", "crimbotPropulsion", "crystalBallPredictions", "csServicesPerformed", "currentAstralTrip", "currentDistillateMods", "currentEasyBountyItem", "currentHardBountyItem", "currentHippyStore", "currentJunkyardTool", "currentLlamaForm", "currentMood", "currentPVPSeason", "currentPvpVictories", "currentSpecialBountyItem", "currentSITSkill", "customCombatScript", "cyrusAdjectives", "dailyDungeonRooms", "defaultFlowerLossMessage", "defaultFlowerWinMessage", "demonName1", "demonName2", "demonName3", "demonName4", "demonName5", "demonName6", "demonName7", "demonName8", "demonName9", "demonName10", "demonName11", "demonName12", "demonName13", "demonName14", "demonName14Segments", "demonName15", "dinseyGatorStenchDamage", "dinseyRollercoasterStats", "dreadScrollGuesses", "duckAreasCleared", "duckAreasSelected", "edPiece", "enamorangMonsterTurn", "ensorcelee", "EVEDirections", "everfullDartPerks", "extraCosmeticModifiers", "familiarScript", "flagellateFlagonsActive", "forbiddenStores", "gameProBossSpecialPower", "gooseReprocessed", "grimoireSkillsHardcore", "grimoireSkillsSoftcore", "grimstoneMaskPath", "guzzlrQuestClient", "guzzlrQuestTier", "harvestGardenHardcore", "harvestGardenSoftcore", "heartstoneAttunementMods", "heartstoneAttunementWord", "heartstoneLetters", "holdHandsMonsterCount", "hpAutoRecoveryItems", "intriguingPuzzleBoxOptions", "intriguingPuzzleBoxOutcomes", "invalidBuffMessage", "juneCleaverQueue", "kingLiberatedScript", "lassoTraining", "lastAdventureContainer", "lastAdventureTrail", "lastBangPotion819", "lastBangPotion820", "lastBangPotion821", "lastBangPotion822", "lastBangPotion823", "lastBangPotion824", "lastBangPotion825", "lastBangPotion826", "lastBangPotion827", "lastChanceBurn", "lastChessboard", "lastCombatEnvironments", "lastDwarfDiceRolls", "lastDwarfDigitRunes", "lastDwarfEquipmentRunes", "lastDwarfFactoryItem118", "lastDwarfFactoryItem119", "lastDwarfFactoryItem120", "lastDwarfFactoryItem360", "lastDwarfFactoryItem361", "lastDwarfFactoryItem362", "lastDwarfFactoryItem363", "lastDwarfFactoryItem364", "lastDwarfFactoryItem365", "lastDwarfFactoryItem910", "lastDwarfFactoryItem3199", "lastDwarfOfficeItem3208", "lastDwarfOfficeItem3209", "lastDwarfOfficeItem3210", "lastDwarfOfficeItem3211", "lastDwarfOfficeItem3212", "lastDwarfOfficeItem3213", "lastDwarfOfficeItem3214", "lastDwarfOreRunes", "lastDwarfHopper1", "lastDwarfHopper2", "lastDwarfHopper3", "lastDwarfHopper4", "lastEncounter", "lastMacroError", "lastMessageId", "lastPaperStrip3144", "lastPaperStrip4138", "lastPaperStrip4139", "lastPaperStrip4140", "lastPaperStrip4141", "lastPaperStrip4142", "lastPaperStrip4143", "lastPaperStrip4144", "lastPirateEphemera", "lastPorkoBoard", "lastPorkoPayouts", "lastPorkoExpected", "lastSlimeVial3885", "lastSlimeVial3886", "lastSlimeVial3887", "lastSlimeVial3888", "lastSlimeVial3889", "lastSlimeVial3890", "lastSlimeVial3891", "lastSlimeVial3892", "lastSlimeVial3893", "lastSlimeVial3894", "lastSlimeVial3895", "lastSlimeVial3896", "lastSelectedFaxbot", "lastSuccessfulFaxbot", "latteIngredients", "latteModifier", "latteUnlocks", "ledCandleMode", "legendaryAcornBanishes", "legendaryAcornFungalReplicas", "legendaryAcornsPlanted", "leprecondoCurrentNeed", "leprecondoDiscovered", "leprecondoInstalled", "leprecondoNeedOrder", "libramSkillsHardcore", "libramSkillsSoftcore", "louvreOverride", "lovePotion", "lttQuestName", "maximizerList", "maximizerMRUList", "maximizerLastFilters", "mayoInMouth", "mayoMinderSetting", "merkinCatalogChoices", "merkinQuestPath", "mimicEggMonsters", "mineLayout1", "mineLayout2", "mineLayout3", "mineLayout4", "mineLayout5", "mineLayout6", "mineState1", "mineState2", "mineState3", "mineState4", "mineState5", "mineState6", "mpAutoRecoveryItems", "nextDistillateMods", "nextQuantumFamiliarName", "nextQuantumFamiliarOwner", "noncombatForcers", "nsChallenge2", "nsChallenge3", "nsChallenge4", "nsChallenge5", "nsTowerDoorKeysUsed", "oceanAction", "oceanDestination", "parkaMode", "pastaThrall1", "pastaThrall2", "pastaThrall3", "pastaThrall4", "pastaThrall5", "pastaThrall6", "pastaThrall7", "pastaThrall8", "peteMotorbikeTires", "peteMotorbikeGasTank", "peteMotorbikeHeadlight", "peteMotorbikeCowling", "peteMotorbikeMuffler", "peteMotorbikeSeat", "pieStuffing", "plantingDate", "plantingLength", "plantingScript", "plumberCostumeWorn", "pokefamBoosts", "postAscensionScript", "preAscensionScript", "raveCombo1", "raveCombo2", "raveCombo3", "raveCombo4", "raveCombo5", "raveCombo6", "recoveryScript", "relayChatCLITrigger", "relayCounters", "retroCapeSuperhero", "retroCapeWashingInstructions", "royalty", "rufusQuestTarget", "rufusQuestType", "scriptMRUList", "seahorseName", "shadowLabyrinthGoal", "shadowRiftIngress", "shortOrderCookFamiliars", "shortOrderCookLastDrop", "shrubGarland", "shrubGifts", "shrubLights", "shrubTopper", "shrunkenHeadZombieAbilities", "sideDefeated", "sidequestArenaCompleted", "sidequestFarmCompleted", "sidequestJunkyardCompleted", "sidequestLighthouseCompleted", "sidequestNunsCompleted", "sidequestOrchardCompleted", "skateParkStatus", "snowsuit", "sourceTerminalChips", "sourceTerminalEducate1", "sourceTerminalEducate2", "sourceTerminalEnquiry", "sourceTerminalEducateKnown", "sourceTerminalEnhanceKnown", "sourceTerminalEnquiryKnown", "sourceTerminalExtrudeKnown", "spadingData", "spadingScript", "speakeasyName", "spelunkyStatus", "spelunkyUpgrades", "spookyravenRecipeUsed", "stationaryButton1", "stationaryButton2", "stationaryButton3", "stationaryButton4", "stationaryButton5", "stockCertificateTurns", "streamCrossDefaultTarget", "sweetSynthesisBlacklist", "tavernLayout", "telescope1", "telescope2", "telescope3", "telescope4", "telescope5", "testudinalTeachings", "textColors", "thanksMessage", "tomeSkillsHardcore", "tomeSkillsSoftcore", "trackVoteMonster", "trackedMonsters", "trackedPhyla", "trainsetConfiguration", "umbrellaState", "umdLastObtained", "vintnerWineEffect", "vintnerWineName", "vintnerWineType", "violetFogLayout", "volcanoMaze1", "volcanoMaze2", "volcanoMaze3", "volcanoMaze4", "volcanoMaze5", "walfordBucketItem", "warProgress", "watchedPreferences", "wereProfessorAdvancedResearch", "workteaClue", "yourFavoriteBird", "yourFavoriteBirdMods", "youRobotCPUUpgrades", "zootGraftedMods", "zootMilkCrueltyMods", "zootMilkKindnessMods", "_automatedFutureSide", "_bastilleChoice1", "_bastilleChoice2", "_bastilleChoice3", "_bastilleCurrentStyles", "_bastilleEnemyCastle", "_bastilleEnemyName", "_bastilleLastBattleResults", "_bastilleLastEncounter", "_bastilleOptionsTaken", "_bastilleStats", "_beachHeadsUsed", "_beachLayout", "_beachMinutes", "_birdOfTheDay", "_birdOfTheDayMods", "_bittycar", "_campAwaySmileBuffSign", "_citizenZoneMods", "_cloudTalkMessage", "_cloudTalkSmoker", "_coatOfPaintModifier", "_cupidBowFamiliars", "_currentDartboard", "_curveballFightsLeft", "_cyberZone1Defense", "_cyberZone1Hacker", "_cyberZone1Owner", "_cyberZone2Defense", "_cyberZone2Hacker", "_cyberZone2Owner", "_cyberZone3Defense", "_cyberZone3Hacker", "_cyberZone3Owner", "_deckCardsSeen", "_feastedFamiliars", "_floristPlantsUsed", "_frAreasUnlocked", "_frHoursLeft", "_frMonstersKilled", "_futuristicCollarModifier", "_futuristicHatModifier", "_futuristicShirtModifier", "_horsery", "_horseryCrazyMox", "_horseryCrazyMus", "_horseryCrazyMys", "_horseryCrazyName", "_horseryCurrentName", "_horseryDarkName", "_horseryNormalName", "_horseryPaleName", "_jickJarAvailable", "_jiggleCheesedMonsters", "_lastCombatActions", "_lastCombatStarted", "_legendaryAcornZonesToday", "_locketMonstersFought", "_mayamSymbolsUsed", "_mummeryMods", "_mummeryUses", "_newYouQuestSkill", "_noHatModifier", "_pantogramModifier", "_perilLocations", "_pirateRealmCrewmate", "_pirateRealmCrewmate1", "_pirateRealmCrewmate2", "_pirateRealmCrewmate3", "_pirateRealmShip", "_pottedPowerPlant", "_questESp", "_questPartyFairProgress", "_questPartyFairQuest", "_roboDrinks", "_roninStoragePulls", "_savageBeastMods", "_spacegateAnimalLife", "_spacegateCoordinates", "_spacegateGear", "_spacegateHazards", "_spacegateIntelligentLife", "_spacegatePlanetName", "_spacegatePlantLife", "_stolenAccordions", "_timeSpinnerFoodAvailable", "_trickOrTreatBlock", "_unknownEasyBountyItem", "_unknownHardBountyItem", "_unknownSpecialBountyItem", "_untakenEasyBountyItem", "_untakenHardBountyItem", "_untakenSpecialBountyItem", "_userMods", "_villainLairColor", "_villainLairKey", "_voteLocal1", "_voteLocal2", "_voteLocal3", "_voteLocal4", "_voteMonster1", "_voteMonster2", "_voteModifier", "_VYKEACompanionType", "_VYKEACompanionRune", "_VYKEACompanionName"];
var numericOrStringProperties = ["statusEngineering", "statusGalley", "statusMedbay", "statusMorgue", "statusNavigation", "statusScienceLab", "statusSonar", "statusSpecialOps", "statusWasteProcessing", "choiceAdventure2", "choiceAdventure3", "choiceAdventure4", "choiceAdventure5", "choiceAdventure6", "choiceAdventure7", "choiceAdventure8", "choiceAdventure9", "choiceAdventure10", "choiceAdventure11", "choiceAdventure12", "choiceAdventure14", "choiceAdventure15", "choiceAdventure16", "choiceAdventure17", "choiceAdventure18", "choiceAdventure19", "choiceAdventure20", "choiceAdventure21", "choiceAdventure22", "choiceAdventure23", "choiceAdventure24", "choiceAdventure25", "choiceAdventure26", "choiceAdventure27", "choiceAdventure28", "choiceAdventure29", "choiceAdventure40", "choiceAdventure41", "choiceAdventure42", "choiceAdventure45", "choiceAdventure46", "choiceAdventure47", "choiceAdventure71", "choiceAdventure72", "choiceAdventure73", "choiceAdventure74", "choiceAdventure75", "choiceAdventure76", "choiceAdventure77", "choiceAdventure86", "choiceAdventure87", "choiceAdventure88", "choiceAdventure89", "choiceAdventure90", "choiceAdventure91", "choiceAdventure105", "choiceAdventure106", "choiceAdventure107", "choiceAdventure108", "choiceAdventure109", "choiceAdventure110", "choiceAdventure111", "choiceAdventure112", "choiceAdventure113", "choiceAdventure114", "choiceAdventure115", "choiceAdventure116", "choiceAdventure117", "choiceAdventure118", "choiceAdventure120", "choiceAdventure123", "choiceAdventure125", "choiceAdventure126", "choiceAdventure127", "choiceAdventure129", "choiceAdventure131", "choiceAdventure132", "choiceAdventure135", "choiceAdventure136", "choiceAdventure137", "choiceAdventure138", "choiceAdventure139", "choiceAdventure140", "choiceAdventure141", "choiceAdventure142", "choiceAdventure143", "choiceAdventure144", "choiceAdventure145", "choiceAdventure146", "choiceAdventure147", "choiceAdventure148", "choiceAdventure149", "choiceAdventure151", "choiceAdventure152", "choiceAdventure153", "choiceAdventure154", "choiceAdventure155", "choiceAdventure156", "choiceAdventure157", "choiceAdventure158", "choiceAdventure159", "choiceAdventure160", "choiceAdventure161", "choiceAdventure162", "choiceAdventure163", "choiceAdventure164", "choiceAdventure165", "choiceAdventure166", "choiceAdventure167", "choiceAdventure168", "choiceAdventure169", "choiceAdventure170", "choiceAdventure171", "choiceAdventure172", "choiceAdventure177", "choiceAdventure178", "choiceAdventure180", "choiceAdventure181", "choiceAdventure182", "choiceAdventure184", "choiceAdventure185", "choiceAdventure186", "choiceAdventure187", "choiceAdventure188", "choiceAdventure189", "choiceAdventure191", "choiceAdventure197", "choiceAdventure198", "choiceAdventure199", "choiceAdventure200", "choiceAdventure201", "choiceAdventure202", "choiceAdventure203", "choiceAdventure204", "choiceAdventure205", "choiceAdventure206", "choiceAdventure207", "choiceAdventure208", "choiceAdventure211", "choiceAdventure212", "choiceAdventure213", "choiceAdventure214", "choiceAdventure215", "choiceAdventure216", "choiceAdventure217", "choiceAdventure218", "choiceAdventure219", "choiceAdventure220", "choiceAdventure221", "choiceAdventure222", "choiceAdventure223", "choiceAdventure224", "choiceAdventure225", "choiceAdventure230", "choiceAdventure272", "choiceAdventure273", "choiceAdventure276", "choiceAdventure277", "choiceAdventure278", "choiceAdventure279", "choiceAdventure280", "choiceAdventure281", "choiceAdventure282", "choiceAdventure283", "choiceAdventure284", "choiceAdventure285", "choiceAdventure286", "choiceAdventure287", "choiceAdventure288", "choiceAdventure289", "choiceAdventure290", "choiceAdventure291", "choiceAdventure292", "choiceAdventure293", "choiceAdventure294", "choiceAdventure295", "choiceAdventure296", "choiceAdventure297", "choiceAdventure298", "choiceAdventure299", "choiceAdventure302", "choiceAdventure303", "choiceAdventure304", "choiceAdventure305", "choiceAdventure306", "choiceAdventure307", "choiceAdventure308", "choiceAdventure309", "choiceAdventure310", "choiceAdventure311", "choiceAdventure317", "choiceAdventure318", "choiceAdventure319", "choiceAdventure320", "choiceAdventure321", "choiceAdventure322", "choiceAdventure326", "choiceAdventure327", "choiceAdventure328", "choiceAdventure329", "choiceAdventure330", "choiceAdventure331", "choiceAdventure332", "choiceAdventure333", "choiceAdventure334", "choiceAdventure335", "choiceAdventure336", "choiceAdventure337", "choiceAdventure338", "choiceAdventure339", "choiceAdventure340", "choiceAdventure341", "choiceAdventure342", "choiceAdventure343", "choiceAdventure344", "choiceAdventure345", "choiceAdventure346", "choiceAdventure347", "choiceAdventure348", "choiceAdventure349", "choiceAdventure350", "choiceAdventure351", "choiceAdventure352", "choiceAdventure353", "choiceAdventure354", "choiceAdventure355", "choiceAdventure356", "choiceAdventure357", "choiceAdventure358", "choiceAdventure360", "choiceAdventure361", "choiceAdventure362", "choiceAdventure363", "choiceAdventure364", "choiceAdventure365", "choiceAdventure366", "choiceAdventure367", "choiceAdventure372", "choiceAdventure376", "choiceAdventure387", "choiceAdventure388", "choiceAdventure389", "choiceAdventure390", "choiceAdventure391", "choiceAdventure392", "choiceAdventure393", "choiceAdventure395", "choiceAdventure396", "choiceAdventure397", "choiceAdventure398", "choiceAdventure399", "choiceAdventure400", "choiceAdventure401", "choiceAdventure402", "choiceAdventure403", "choiceAdventure423", "choiceAdventure424", "choiceAdventure425", "choiceAdventure426", "choiceAdventure427", "choiceAdventure428", "choiceAdventure429", "choiceAdventure430", "choiceAdventure431", "choiceAdventure432", "choiceAdventure433", "choiceAdventure435", "choiceAdventure438", "choiceAdventure439", "choiceAdventure442", "choiceAdventure444", "choiceAdventure445", "choiceAdventure446", "choiceAdventure447", "choiceAdventure448", "choiceAdventure449", "choiceAdventure451", "choiceAdventure452", "choiceAdventure453", "choiceAdventure454", "choiceAdventure455", "choiceAdventure456", "choiceAdventure457", "choiceAdventure458", "choiceAdventure460", "choiceAdventure461", "choiceAdventure462", "choiceAdventure463", "choiceAdventure464", "choiceAdventure465", "choiceAdventure467", "choiceAdventure468", "choiceAdventure469", "choiceAdventure470", "choiceAdventure471", "choiceAdventure472", "choiceAdventure473", "choiceAdventure474", "choiceAdventure475", "choiceAdventure477", "choiceAdventure478", "choiceAdventure480", "choiceAdventure483", "choiceAdventure484", "choiceAdventure485", "choiceAdventure486", "choiceAdventure488", "choiceAdventure489", "choiceAdventure490", "choiceAdventure491", "choiceAdventure496", "choiceAdventure497", "choiceAdventure502", "choiceAdventure503", "choiceAdventure504", "choiceAdventure505", "choiceAdventure506", "choiceAdventure507", "choiceAdventure509", "choiceAdventure510", "choiceAdventure511", "choiceAdventure512", "choiceAdventure513", "choiceAdventure514", "choiceAdventure515", "choiceAdventure517", "choiceAdventure518", "choiceAdventure519", "choiceAdventure521", "choiceAdventure522", "choiceAdventure523", "choiceAdventure527", "choiceAdventure528", "choiceAdventure529", "choiceAdventure530", "choiceAdventure531", "choiceAdventure532", "choiceAdventure533", "choiceAdventure534", "choiceAdventure535", "choiceAdventure536", "choiceAdventure538", "choiceAdventure539", "choiceAdventure542", "choiceAdventure543", "choiceAdventure544", "choiceAdventure546", "choiceAdventure548", "choiceAdventure549", "choiceAdventure550", "choiceAdventure551", "choiceAdventure552", "choiceAdventure553", "choiceAdventure554", "choiceAdventure556", "choiceAdventure557", "choiceAdventure558", "choiceAdventure559", "choiceAdventure560", "choiceAdventure561", "choiceAdventure562", "choiceAdventure563", "choiceAdventure564", "choiceAdventure565", "choiceAdventure566", "choiceAdventure567", "choiceAdventure568", "choiceAdventure569", "choiceAdventure571", "choiceAdventure572", "choiceAdventure573", "choiceAdventure574", "choiceAdventure575", "choiceAdventure576", "choiceAdventure577", "choiceAdventure578", "choiceAdventure579", "choiceAdventure581", "choiceAdventure582", "choiceAdventure583", "choiceAdventure584", "choiceAdventure594", "choiceAdventure595", "choiceAdventure596", "choiceAdventure597", "choiceAdventure598", "choiceAdventure599", "choiceAdventure600", "choiceAdventure603", "choiceAdventure604", "choiceAdventure616", "choiceAdventure634", "choiceAdventure640", "choiceAdventure654", "choiceAdventure655", "choiceAdventure656", "choiceAdventure657", "choiceAdventure658", "choiceAdventure664", "choiceAdventure669", "choiceAdventure670", "choiceAdventure671", "choiceAdventure672", "choiceAdventure673", "choiceAdventure674", "choiceAdventure675", "choiceAdventure676", "choiceAdventure677", "choiceAdventure678", "choiceAdventure679", "choiceAdventure681", "choiceAdventure683", "choiceAdventure684", "choiceAdventure685", "choiceAdventure686", "choiceAdventure687", "choiceAdventure688", "choiceAdventure689", "choiceAdventure690", "choiceAdventure691", "choiceAdventure692", "choiceAdventure693", "choiceAdventure694", "choiceAdventure695", "choiceAdventure696", "choiceAdventure697", "choiceAdventure698", "choiceAdventure700", "choiceAdventure701", "choiceAdventure705", "choiceAdventure706", "choiceAdventure707", "choiceAdventure708", "choiceAdventure709", "choiceAdventure710", "choiceAdventure711", "choiceAdventure712", "choiceAdventure713", "choiceAdventure714", "choiceAdventure715", "choiceAdventure716", "choiceAdventure717", "choiceAdventure721", "choiceAdventure725", "choiceAdventure729", "choiceAdventure733", "choiceAdventure737", "choiceAdventure741", "choiceAdventure745", "choiceAdventure749", "choiceAdventure753", "choiceAdventure771", "choiceAdventure778", "choiceAdventure780", "choiceAdventure781", "choiceAdventure783", "choiceAdventure784", "choiceAdventure785", "choiceAdventure786", "choiceAdventure787", "choiceAdventure788", "choiceAdventure789", "choiceAdventure791", "choiceAdventure793", "choiceAdventure794", "choiceAdventure795", "choiceAdventure796", "choiceAdventure797", "choiceAdventure803", "choiceAdventure805", "choiceAdventure808", "choiceAdventure809", "choiceAdventure813", "choiceAdventure815", "choiceAdventure830", "choiceAdventure832", "choiceAdventure833", "choiceAdventure834", "choiceAdventure835", "choiceAdventure837", "choiceAdventure838", "choiceAdventure839", "choiceAdventure840", "choiceAdventure841", "choiceAdventure842", "choiceAdventure851", "choiceAdventure852", "choiceAdventure853", "choiceAdventure854", "choiceAdventure855", "choiceAdventure856", "choiceAdventure857", "choiceAdventure858", "choiceAdventure866", "choiceAdventure873", "choiceAdventure875", "choiceAdventure876", "choiceAdventure877", "choiceAdventure878", "choiceAdventure879", "choiceAdventure880", "choiceAdventure881", "choiceAdventure882", "choiceAdventure888", "choiceAdventure889", "choiceAdventure918", "choiceAdventure919", "choiceAdventure920", "choiceAdventure921", "choiceAdventure923", "choiceAdventure924", "choiceAdventure925", "choiceAdventure926", "choiceAdventure927", "choiceAdventure928", "choiceAdventure929", "choiceAdventure930", "choiceAdventure931", "choiceAdventure932", "choiceAdventure940", "choiceAdventure941", "choiceAdventure942", "choiceAdventure943", "choiceAdventure944", "choiceAdventure945", "choiceAdventure946", "choiceAdventure950", "choiceAdventure955", "choiceAdventure957", "choiceAdventure958", "choiceAdventure959", "choiceAdventure960", "choiceAdventure961", "choiceAdventure962", "choiceAdventure963", "choiceAdventure964", "choiceAdventure965", "choiceAdventure966", "choiceAdventure970", "choiceAdventure973", "choiceAdventure974", "choiceAdventure975", "choiceAdventure976", "choiceAdventure977", "choiceAdventure979", "choiceAdventure980", "choiceAdventure981", "choiceAdventure982", "choiceAdventure983", "choiceAdventure988", "choiceAdventure989", "choiceAdventure993", "choiceAdventure998", "choiceAdventure1000", "choiceAdventure1003", "choiceAdventure1005", "choiceAdventure1006", "choiceAdventure1007", "choiceAdventure1008", "choiceAdventure1009", "choiceAdventure1010", "choiceAdventure1011", "choiceAdventure1012", "choiceAdventure1013", "choiceAdventure1015", "choiceAdventure1016", "choiceAdventure1017", "choiceAdventure1018", "choiceAdventure1019", "choiceAdventure1020", "choiceAdventure1021", "choiceAdventure1022", "choiceAdventure1023", "choiceAdventure1026", "choiceAdventure1027", "choiceAdventure1028", "choiceAdventure1029", "choiceAdventure1030", "choiceAdventure1031", "choiceAdventure1032", "choiceAdventure1033", "choiceAdventure1034", "choiceAdventure1035", "choiceAdventure1036", "choiceAdventure1037", "choiceAdventure1038", "choiceAdventure1039", "choiceAdventure1040", "choiceAdventure1041", "choiceAdventure1042", "choiceAdventure1044", "choiceAdventure1045", "choiceAdventure1046", "choiceAdventure1048", "choiceAdventure1051", "choiceAdventure1052", "choiceAdventure1053", "choiceAdventure1054", "choiceAdventure1055", "choiceAdventure1056", "choiceAdventure1057", "choiceAdventure1059", "choiceAdventure1060", "choiceAdventure1061", "choiceAdventure1062", "choiceAdventure1065", "choiceAdventure1067", "choiceAdventure1068", "choiceAdventure1069", "choiceAdventure1070", "choiceAdventure1071", "choiceAdventure1073", "choiceAdventure1077", "choiceAdventure1080", "choiceAdventure1081", "choiceAdventure1082", "choiceAdventure1083", "choiceAdventure1084", "choiceAdventure1085", "choiceAdventure1091", "choiceAdventure1094", "choiceAdventure1095", "choiceAdventure1096", "choiceAdventure1097", "choiceAdventure1102", "choiceAdventure1106", "choiceAdventure1107", "choiceAdventure1108", "choiceAdventure1110", "choiceAdventure1114", "choiceAdventure1115", "choiceAdventure1116", "choiceAdventure1118", "choiceAdventure1119", "choiceAdventure1120", "choiceAdventure1121", "choiceAdventure1122", "choiceAdventure1123", "choiceAdventure1171", "choiceAdventure1172", "choiceAdventure1173", "choiceAdventure1174", "choiceAdventure1175", "choiceAdventure1193", "choiceAdventure1195", "choiceAdventure1196", "choiceAdventure1197", "choiceAdventure1198", "choiceAdventure1199", "choiceAdventure1202", "choiceAdventure1203", "choiceAdventure1204", "choiceAdventure1205", "choiceAdventure1206", "choiceAdventure1207", "choiceAdventure1208", "choiceAdventure1209", "choiceAdventure1210", "choiceAdventure1211", "choiceAdventure1212", "choiceAdventure1213", "choiceAdventure1214", "choiceAdventure1215", "choiceAdventure1219", "choiceAdventure1222", "choiceAdventure1223", "choiceAdventure1224", "choiceAdventure1225", "choiceAdventure1226", "choiceAdventure1227", "choiceAdventure1228", "choiceAdventure1229", "choiceAdventure1236", "choiceAdventure1237", "choiceAdventure1238", "choiceAdventure1239", "choiceAdventure1240", "choiceAdventure1241", "choiceAdventure1242", "choiceAdventure1243", "choiceAdventure1244", "choiceAdventure1245", "choiceAdventure1246", "choiceAdventure1247", "choiceAdventure1248", "choiceAdventure1249", "choiceAdventure1250", "choiceAdventure1251", "choiceAdventure1252", "choiceAdventure1253", "choiceAdventure1254", "choiceAdventure1255", "choiceAdventure1256", "choiceAdventure1266", "choiceAdventure1280", "choiceAdventure1281", "choiceAdventure1282", "choiceAdventure1283", "choiceAdventure1284", "choiceAdventure1285", "choiceAdventure1286", "choiceAdventure1287", "choiceAdventure1288", "choiceAdventure1289", "choiceAdventure1290", "choiceAdventure1291", "choiceAdventure1292", "choiceAdventure1293", "choiceAdventure1294", "choiceAdventure1295", "choiceAdventure1296", "choiceAdventure1297", "choiceAdventure1298", "choiceAdventure1299", "choiceAdventure1300", "choiceAdventure1301", "choiceAdventure1302", "choiceAdventure1303", "choiceAdventure1304", "choiceAdventure1305", "choiceAdventure1307", "choiceAdventure1310", "choiceAdventure1312", "choiceAdventure1313", "choiceAdventure1314", "choiceAdventure1315", "choiceAdventure1316", "choiceAdventure1317", "choiceAdventure1318", "choiceAdventure1319", "choiceAdventure1321", "choiceAdventure1322", "choiceAdventure1323", "choiceAdventure1324", "choiceAdventure1325", "choiceAdventure1326", "choiceAdventure1327", "choiceAdventure1328", "choiceAdventure1332", "choiceAdventure1333", "choiceAdventure1335", "choiceAdventure1340", "choiceAdventure1341", "choiceAdventure1345", "choiceAdventure1389", "choiceAdventure1392", "choiceAdventure1397", "choiceAdventure1399", "choiceAdventure1405", "choiceAdventure1411", "choiceAdventure1415", "choiceAdventure1427", "choiceAdventure1428", "choiceAdventure1429", "choiceAdventure1430", "choiceAdventure1431", "choiceAdventure1432", "choiceAdventure1433", "choiceAdventure1434", "choiceAdventure1436", "choiceAdventure1460", "choiceAdventure1461", "choiceAdventure1467", "choiceAdventure1468", "choiceAdventure1469", "choiceAdventure1470", "choiceAdventure1471", "choiceAdventure1472", "choiceAdventure1473", "choiceAdventure1474", "choiceAdventure1475", "choiceAdventure1486", "choiceAdventure1487", "choiceAdventure1488", "choiceAdventure1489", "choiceAdventure1491", "choiceAdventure1494", "choiceAdventure1505", "choiceAdventure1528", "choiceAdventure1534", "choiceAdventure1538", "choiceAdventure1539", "choiceAdventure1540", "choiceAdventure1541", "choiceAdventure1542", "choiceAdventure1545", "choiceAdventure1546", "choiceAdventure1547", "choiceAdventure1548", "choiceAdventure1549", "choiceAdventure1550", "choiceAdventure1591", "choiceAdventure1604", "choiceAdventure1605", "choiceAdventure1606", "choiceAdventure1607", "choiceAdventure1608", "choiceAdventure1609", "choiceAdventure1610", "choiceAdventure1611", "choiceAdventure1612", "choiceAdventure1613", "choiceAdventure1614", "choiceAdventure1615", "choiceAdventure1616", "choiceAdventure1617", "choiceAdventure1618", "choiceAdventure1619", "choiceAdventure1620", "choiceAdventure1621", "choiceAdventure1622", "choiceAdventure1623", "choiceAdventure1624", "choiceAdventure1625", "choiceAdventure1626", "choiceAdventure1627", "choiceAdventure1628", "choiceAdventure1629", "choiceAdventure1630", "choiceAdventure1631", "choiceAdventure1632", "choiceAdventure1633", "choiceAdventure1634", "choiceAdventure1635", "choiceAdventure1636"];
var familiarProperties = ["commaFamiliar", "cupidBowLastFamiliar", "nextQuantumFamiliar", "stillsuitFamiliar", "zootGraftedButtCheekLeftFamiliar", "zootGraftedButtCheekRightFamiliar", "zootGraftedFootLeftFamiliar", "zootGraftedFootRightFamiliar", "zootGraftedHandLeftFamiliar", "zootGraftedHandRightFamiliar", "zootGraftedHeadFamiliar", "zootGraftedNippleLeftFamiliar", "zootGraftedNippleRightFamiliar", "zootGraftedShoulderLeftFamiliar", "zootGraftedShoulderRightFamiliar"];
var familiarNumericProperties = ["cupidBowLastFamiliar", "zootGraftedButtCheekLeftFamiliar", "zootGraftedButtCheekRightFamiliar", "zootGraftedFootLeftFamiliar", "zootGraftedFootRightFamiliar", "zootGraftedHandLeftFamiliar", "zootGraftedHandRightFamiliar", "zootGraftedHeadFamiliar", "zootGraftedNippleLeftFamiliar", "zootGraftedNippleRightFamiliar", "zootGraftedShoulderLeftFamiliar", "zootGraftedShoulderRightFamiliar"];
var statProperties = ["nsChallenge1", "snojoSetting"];
var phylumProperties = ["dnaSyringe", "locketPhylum", "redSnapperPhylum", "_circadianRhythmsPhylum"];
var itemProperties = ["commerceGhostItem", "daycareInstructorItem", "doctorBagQuestItem", "dolphinItem", "eweItem", "guzzlrQuestBooze", "implementGlitchItem", "muffinOnOrder", "rufusDesiredArtifact", "rufusDesiredItems", "shenQuestItem", "trapperOre", "_cookbookbatQuestIngredient", "_crimboPastDailySpecialItem", "_dailySpecial", "_pirateRealmCurio"];
var itemNumericProperties = ["daycareInstructorItem", "_crimboPastDailySpecialItem"];
var questProperties = ["questClumsinessGrove", "questDoctorBag", "questECoBucket", "questESlAudit", "questESlBacteria", "questESlCheeseburger", "questESlCocktail", "questESlDebt", "questESlFish", "questESlMushStash", "questESlSalt", "questESlSprinkles", "questESpClipper", "questESpEVE", "questESpFakeMedium", "questESpGore", "questESpJunglePun", "questESpOutOfOrder", "questESpSerum", "questESpSmokes", "questEStFishTrash", "questEStGiveMeFuel", "questEStNastyBears", "questEStSocialJusticeI", "questEStSocialJusticeII", "questEStSuperLuber", "questEStWorkWithFood", "questEStZippityDooDah", "questEUNewYou", "questF01Primordial", "questF02Hyboria", "questF03Future", "questF04Elves", "questF05Clancy", "questG01Meatcar", "questG02Whitecastle", "questG03Ego", "questG04Nemesis", "questG05Dark", "questG06Delivery", "questG07Myst", "questG08Moxie", "questG09Muscle", "questGlacierOfJerks", "questGuzzlr", "questI01Scapegoat", "questI02Beat", "questL02Larva", "questL03Rat", "questL04Bat", "questL05Goblin", "questL06Friar", "questL07Cyrptic", "questL08Trapper", "questL09Topping", "questL10Garbage", "questL11Black", "questL11Business", "questL11Curses", "questL11Desert", "questL11Doctor", "questL11MacGuffin", "questL11Manor", "questL11Palindome", "questL11Pyramid", "questL11Ron", "questL11Shen", "questL11Spare", "questL11Worship", "questL12HippyFrat", "questL12War", "questL13Final", "questL13Warehouse", "questLTTQuestByWire", "questM01Untinker", "questM02Artist", "questM03Bugbear", "questM05Toot", "questM06Gourd", "questM07Hammer", "questM08Baker", "questM09Rocks", "questM10Azazel", "questM11Postal", "questM12Pirate", "questM13Escape", "questM14Bounty", "questM15Lol", "questM16Temple", "questM17Babies", "questM18Swamp", "questM19Hippy", "questM20Necklace", "questM21Dance", "questM22Shirt", "questM23Meatsmith", "questM24Doc", "questM25Armorer", "questM26Oracle", "questMaelstromOfLovers", "questPAGhost", "questRufus", "questS01OldGuy", "questS02Monkees", "_questPartyFair", "_questPirateRealm"];

var booleanPropertiesSet = new Set(booleanProperties);
var numericPropertiesSet = new Set(numericProperties);
var numericOrStringPropertiesSet = new Set(numericOrStringProperties);
var stringPropertiesSet = new Set(stringProperties);
var locationPropertiesSet = new Set(locationProperties);
var monsterPropertiesSet = new Set(monsterProperties);
var familiarPropertiesSet = new Set(familiarProperties);
var statPropertiesSet = new Set(statProperties);
var phylumPropertiesSet = new Set(phylumProperties);
var itemPropertiesSet = new Set(itemProperties);
var questPropertiesSet = new Set(questProperties);
/**
 * Determine whether a property has a boolean value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a boolean value
 */
function isBooleanProperty(property) {
  return booleanPropertiesSet.has(property);
}
/**
 * Determine whether a property has a numeric value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a numeric value
 */
function isNumericProperty(property) {
  return numericPropertiesSet.has(property);
}
/**
 * Determine whether a property has a numeric or string value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a numeric or string value
 */
function isNumericOrStringProperty(property) {
  return numericOrStringPropertiesSet.has(property);
}
/**
 * Determine whether a property has a string value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a string value
 */
function isStringProperty(property) {
  return stringPropertiesSet.has(property);
}
/**
 * Determine whether a property has a Location value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a Location value
 */
function isLocationProperty(property) {
  return locationPropertiesSet.has(property);
}
/**
 * Determine whether a property has a Monster value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a Monster value
 */
function isMonsterProperty(property) {
  return monsterPropertiesSet.has(property);
}
/**
 * Determine whether a property has a Familiar value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a Familiar value
 */
function isFamiliarProperty(property) {
  return familiarPropertiesSet.has(property);
}
/**
 * Determine whether a property has a Stat value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a Stat value
 */
function isStatProperty(property) {
  return statPropertiesSet.has(property);
}
/**
 * Determine whether a property has a Phylum value
 *
 * @param property Property to check
 * @returns Whether the supplied property has a Phylum value
 */
function isPhylumProperty(property) {
  return phylumPropertiesSet.has(property);
}
/**
 * Determine whether a property has an Item value
 *
 * @param property Property to check
 * @returns Whether the supplied property has an Item value
 */
function isItemProperty(property) {
  return itemPropertiesSet.has(property);
}
/**
 * Determine whether a property stores a quest status.
 *
 * @param property Property to check
 * @returns Whether the property is a known quest status preference
 */
function isQuestProperty(property) {
  return questPropertiesSet.has(property);
}

var createPropertyGetter = transform => (property, default_) => {
  var value = kolmafia.getProperty(property);
  if (default_ !== undefined && value === "") {
    return default_;
  }
  return transform(value, property);
};
function createMafiaClassPropertyGetter(Type,
// eslint-disable-next-line @typescript-eslint/no-explicit-any
toType) {
  var numericPropertyNames = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  return createPropertyGetter((value, property) => {
    if (value === "") return null;
    var v = numericPropertyNames.includes(property) ? value.match(/^[0-9]+$/) ? toType(parseInt(value)) : null : toType(value);
    return v === Type.none ? null : v;
  });
}
var getString = createPropertyGetter(value => value);
var getBoolean = createPropertyGetter(value => value === "true");
var getNumber = createPropertyGetter(value => Number(value));
var getFamiliar = createMafiaClassPropertyGetter(kolmafia.Familiar, kolmafia.toFamiliar, familiarNumericProperties);
var getItem = createMafiaClassPropertyGetter(kolmafia.Item, kolmafia.toItem, itemNumericProperties);
var getLocation$2 = createMafiaClassPropertyGetter(kolmafia.Location, kolmafia.toLocation);
var getMonster = createMafiaClassPropertyGetter(kolmafia.Monster, kolmafia.toMonster, monsterNumericProperties);
var getPhylum = createMafiaClassPropertyGetter(kolmafia.Phylum, kolmafia.toPhylum);
var getStat = createMafiaClassPropertyGetter(kolmafia.Stat, kolmafia.toStat);
/**
 * Gets the value of a mafia property, either built in or custom
 *
 * @param property Name of the property
 * @param _default Default value for the property to take if not set
 * @returns Value of the mafia property
 */
function get$1(property, _default) {
  var value = getString(property);
  // Handle known properties.
  if (isBooleanProperty(property)) {
    return getBoolean(property, _default) ?? false;
  } else if (isNumericProperty(property)) {
    return getNumber(property, _default) ?? 0;
  } else if (isNumericOrStringProperty(property)) {
    return value.match(/^\d+$/) ? parseInt(value) : value;
  } else if (isLocationProperty(property)) {
    return getLocation$2(property, _default);
  } else if (isMonsterProperty(property)) {
    return getMonster(property, _default);
  } else if (isFamiliarProperty(property)) {
    return getFamiliar(property, _default);
  } else if (isStatProperty(property)) {
    return getStat(property, _default);
  } else if (isPhylumProperty(property)) {
    return getPhylum(property, _default);
  } else if (isItemProperty(property)) {
    return getItem(property, _default);
  } else if (isQuestProperty(property) || isStringProperty(property)) {
    return value === "" && _default !== undefined ? _default : value;
  }
  // Not a KnownProperty from here on out.
  if (_default instanceof kolmafia.Location) {
    return getLocation$2(property, _default);
  } else if (_default instanceof kolmafia.Monster) {
    return getMonster(property, _default);
  } else if (_default instanceof kolmafia.Familiar) {
    return getFamiliar(property, _default);
  } else if (_default instanceof kolmafia.Stat) {
    return getStat(property, _default);
  } else if (_default instanceof kolmafia.Phylum) {
    return getPhylum(property, _default);
  } else if (_default instanceof kolmafia.Item) {
    return getItem(property, _default);
  } else if (typeof _default === "boolean") {
    return value === "true" ? true : value === "false" ? false : _default;
  } else if (typeof _default === "number") {
    return value === "" ? _default : parseInt(value);
  } else if (value === "") {
    return _default === undefined ? "" : _default;
  } else {
    return value;
  }
}
/**
 * Sets the value of a mafia property, either built in or custom
 *
 * @param property Name of the property
 * @param value Value to give the property
 * @returns Value that was set
 */
function _set(property, value) {
  var stringValue = value === null ? "" : value.toString();
  kolmafia.setProperty(property, stringValue);
  return value;
}
/**
 * Sets the value of a set of mafia properties
 *
 * @param properties Set of properties
 */
function setProperties(properties) {
  for (var _i = 0, _Object$entries = Object.entries(properties); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      prop = _Object$entries$_i[0],
      value = _Object$entries$_i[1];
    _set(prop, value);
  }
}
/**
 * Carries out a callback during which a set of properties will be set as supplied
 *
 * @param properties Properties to set during callback
 * @param callback Callback to execute with set properties
 * @returns Return value of the supplied callback
 */
function withProperties(properties, callback) {
  var propertiesBackup = Object.fromEntries(Object.entries(properties).map(_ref => {
    var _ref2 = _slicedToArray(_ref, 1),
      prop = _ref2[0];
    return [prop, getString(prop)];
  }));
  setProperties(properties);
  try {
    return callback();
  } finally {
    setProperties(propertiesBackup);
  }
}
/**
 * Carries out a callback during which a property will be set as supplied
 *
 * @param property Property to set during callback
 * @param value Value to set property during callback
 * @param callback Callback to execute with set properties
 * @returns Return value of the supplied callback
 */
function withProperty(property, value, callback) {
  return withProperties({
    [property]: value
  }, callback);
}
/**
 * Carries out a callback during which a set of choices will be handled as supplied
 *
 * @param choices Choices to set during callback
 * @param callback Callback to execute with set choices
 * @returns Return value of the supplied callback
 */
function withChoices(choices, callback) {
  var properties = Object.fromEntries(Object.entries(choices).map(_ref3 => {
    var _ref4 = _slicedToArray(_ref3, 2),
      choice = _ref4[0],
      option = _ref4[1];
    return [`choiceAdventure${choice}`, option];
  }));
  return withProperties(properties, callback);
}
/**
 * Carries out a callback during which a choice will be handled as supplied
 *
 * @param choice Choice to set during callback
 * @param value How to handle choice during callback
 * @param callback Callback to execute with set properties
 * @returns Return value of the supplied callback
 */
function withChoice(choice, value, callback) {
  return withChoices({
    [choice]: value
  }, callback);
}
var PropertiesManager = /*#__PURE__*/function () {
  function PropertiesManager() {
    _classCallCheck(this, PropertiesManager);
    _defineProperty(this, "properties", {});
  }
  return _createClass(PropertiesManager, [{
    key: "storedValues",
    get: function get() {
      return this.properties;
    }
    /**
     * Sets a collection of properties to the given values, storing the old values.
     *
     * @param propertiesToSet A Properties object, keyed by property name.
     */
  }, {
    key: "set",
    value: function set(propertiesToSet) {
      for (var _i2 = 0, _Object$entries2 = Object.entries(propertiesToSet); _i2 < _Object$entries2.length; _i2++) {
        var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2),
          propertyName = _Object$entries2$_i[0],
          propertyValue = _Object$entries2$_i[1];
        if (!(propertyName in this.properties)) {
          this.properties[propertyName] = kolmafia.propertyExists(propertyName) ? getString(propertyName) : PropertiesManager.EMPTY_PREFERENCE;
        }
        _set(propertyName, propertyValue);
      }
    }
    /**
     * Sets a collection of choice adventure properties to the given values, storing the old values.
     *
     * @param choicesToSet An object keyed by choice adventure number.
     */
  }, {
    key: "setChoices",
    value: function setChoices(choicesToSet) {
      this.set(Object.fromEntries(Object.entries(choicesToSet).map(_ref5 => {
        var _ref6 = _slicedToArray(_ref5, 2),
          choiceNumber = _ref6[0],
          choiceValue = _ref6[1];
        return [`choiceAdventure${choiceNumber}`, choiceValue];
      })));
    }
    /**
     * Sets a single choice adventure property to the given value, storing the old value.
     *
     * @param choiceToSet The number of the choice adventure to set the property for.
     * @param value The value to assign to that choice adventure.
     */
  }, {
    key: "setChoice",
    value: function setChoice(choiceToSet, value) {
      this.setChoices({
        [choiceToSet]: value
      });
    }
    /**
     * Resets the given properties to their original stored value. Does not delete entries from the manager.
     *
     * @param properties Collection of properties to reset.
     */
  }, {
    key: "reset",
    value: function reset() {
      for (var _len = arguments.length, properties = new Array(_len), _key = 0; _key < _len; _key++) {
        properties[_key] = arguments[_key];
      }
      for (var _i3 = 0, _properties = properties; _i3 < _properties.length; _i3++) {
        var property = _properties[_i3];
        if (!(property in this.properties)) continue;
        var value = this.properties[property];
        if (value === PropertiesManager.EMPTY_PREFERENCE) {
          kolmafia.removeProperty(property);
        } else {
          _set(property, value);
        }
      }
    }
    /**
     * Iterates over all stored values, setting each property back to its original stored value. Does not delete entries from the manager.
     */
  }, {
    key: "resetAll",
    value: function resetAll() {
      _callSpread(this.reset, this, _toConsumableArray(Object.keys(this.properties)));
    }
    /**
     * Stops storing the original values of inputted properties.
     *
     * @param properties Properties for the manager to forget.
     */
  }, {
    key: "clear",
    value: function clear() {
      for (var _len2 = arguments.length, properties = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        properties[_key2] = arguments[_key2];
      }
      for (var _i4 = 0, _properties2 = properties; _i4 < _properties2.length; _i4++) {
        var property = _properties2[_i4];
        if (this.properties[property]) {
          delete this.properties[property];
        }
      }
    }
    /**
     * Clears all properties.
     */
  }, {
    key: "clearAll",
    value: function clearAll() {
      this.properties = {};
    }
    /**
     * Increases a numeric property to the given value if necessary.
     *
     * @param property The numeric property we want to potentially raise.
     * @param value The minimum value we want that property to have.
     * @returns Whether we needed to change the property.
     */
  }, {
    key: "setMinimumValue",
    value: function setMinimumValue(property, value) {
      if (get$1(property, 0) < value) {
        this.set({
          [property]: value
        });
        return true;
      }
      return false;
    }
    /**
     * Decrease a numeric property to the given value if necessary.
     *
     * @param property The numeric property we want to potentially lower.
     * @param value The maximum value we want that property to have.
     * @returns Whether we needed to change the property.
     */
  }, {
    key: "setMaximumValue",
    value: function setMaximumValue(property, value) {
      if (get$1(property, 0) > value) {
        this.set({
          [property]: value
        });
        return true;
      }
      return false;
    }
    /**
     * Creates a new PropertiesManager with identical stored values to this one.
     *
     * @returns A new PropertiesManager, with identical stored values to this one.
     */
  }, {
    key: "clone",
    value: function clone() {
      var newGuy = new PropertiesManager();
      newGuy.properties = this.storedValues;
      return newGuy;
    }
    /**
     * Clamps a numeric property, modulating it up or down to fit within a specified range
     *
     * @param property The numeric property to clamp
     * @param min The lower bound for what we want the property to be allowed to be.
     * @param max The upper bound for what we want the property to be allowed to be.
     * @returns Whether we ended up changing the property or not.
     */
  }, {
    key: "clamp",
    value: function clamp(property, min, max) {
      if (max < min) return false;
      var start = get$1(property);
      this.setMinimumValue(property, min);
      this.setMaximumValue(property, max);
      return start !== get$1(property);
    }
    /**
     * Determines whether this PropertiesManager has identical stored values to another.
     *
     * @param other The PropertiesManager to compare to this one.
     * @returns Whether their StoredValues are identical.
     */
  }, {
    key: "equals",
    value: function equals(other) {
      var thisProps = Object.entries(this.storedValues);
      var otherProps = new Map(Object.entries(other.storedValues));
      if (thisProps.length !== otherProps.size) return false;
      for (var _i5 = 0, _thisProps = thisProps; _i5 < _thisProps.length; _i5++) {
        var _thisProps$_i = _slicedToArray(_thisProps[_i5], 2),
          propertyName = _thisProps$_i[0],
          propertyValue = _thisProps$_i[1];
        if (otherProps.get(propertyName) === propertyValue) return false;
      }
      return true;
    }
    /**
     * Merges a PropertiesManager onto this one, letting the input win in the event that both PropertiesManagers have a value stored.
     *
     * @param other The PropertiesManager to be merged onto this one.
     * @returns A new PropertiesManager with stored values from both its parents.
     */
  }, {
    key: "merge",
    value: function merge(other) {
      var newGuy = new PropertiesManager();
      newGuy.properties = _objectSpread2(_objectSpread2({}, this.properties), other.properties);
      return newGuy;
    }
    /**
     * Merges an arbitrary collection of PropertiesManagers, letting the rightmost PropertiesManager win in the event of verlap.
     *
     * @param mergees The PropertiesManagers to merge together.
     * @returns A PropertiesManager that is just an amalgam of all the constituents.
     */
  }], [{
    key: "merge",
    value: function merge() {
      for (var _len3 = arguments.length, mergees = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        mergees[_key3] = arguments[_key3];
      }
      if (mergees.length === 0) return new PropertiesManager();
      return mergees.reduce((a, b) => a.merge(b));
    }
  }]);
}();
_defineProperty(PropertiesManager, "EMPTY_PREFERENCE", Symbol("empty preference"));

/**
 * Type guard against null value
 *
 * @param value Value that could be null
 * @returns Confirmation that the value is not null
 */
function notNull(value) {
  return value !== null;
}
/**
 * Clamp a number between lower and upper bounds.
 *
 * @param n Number to clamp.
 * @param min Lower bound.
 * @param max Upper bound.
 * @returns Clamped value
 */
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}
/**
 * Split an array into chunkSize sized chunks
 *
 * @param array Array to split
 * @param chunkSize Size of chunk
 * @returns Split array
 */
function chunk(array, chunkSize) {
  var result = [];
  for (var i = 0; i < array.length; i += chunkSize) {
    result.push(array.slice(i, i + chunkSize));
  }
  return result;
}
/**
 * Sum an array of numbers.
 *
 * @param addends Addends to sum.
 * @param x Property or mapping function of addends to sum
 * @returns Sum of numbers
 */
function sum(addends, x) {
  return addends.reduce((subtotal, element) => subtotal + (typeof x === "function" ? x(element) : element[x]), 0);
}
/**
 * Sum array of numbers
 *
 * @param addends Numbers to sum
 * @returns Sum of numbers
 */
function sumNumbers(addends) {
  return sum(addends, x => x);
}
/**
 * Checks if a given item is in a readonly array, acting as a typeguard.
 *
 * @param item Needle
 * @param array Readonly array haystack
 * @returns Whether the item is in the array, and narrows the type of the item.
 */
function arrayContains(item, array) {
  return array.includes(item);
}
/**
 * Checks if two arrays contain the same elements in the same quantity.
 *
 * @param a First array for comparison
 * @param b Second array for comparison
 * @returns Whether the two arrays are equal, irrespective of order.
 */
function setEqual(a, b) {
  var sortedA = _toConsumableArray(a).sort();
  var sortedB = _toConsumableArray(b).sort();
  return a.length === b.length && sortedA.every((item, index) => item === sortedB[index]);
}
/**
 * Reverses keys and values for a given map
 *
 * @param map Map to invert
 * @returns Inverted map
 */
function invertMap(map) {
  var returnValue = new Map();
  var _iterator = _createForOfIteratorHelper(map),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      returnValue.set(value, key);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return returnValue;
}
/**
 * Splits a string by commas while also respecting escaping commas with a backslash
 *
 * @param str String to split
 * @returns List of tokens
 */
function splitByCommasWithEscapes(str) {
  var returnValue = [];
  var ignoreNext = false;
  var currentString = "";
  var _iterator2 = _createForOfIteratorHelper(str.split("")),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var char = _step2.value;
      if (char === "\\") {
        ignoreNext = true;
      } else {
        if (char == "," && !ignoreNext) {
          returnValue.push(currentString.trim());
          currentString = "";
        } else {
          currentString += char;
        }
        ignoreNext = false;
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  returnValue.push(currentString.trim());
  return returnValue;
}
/**
 * Find the best element of an array, where "best" is defined by some given criteria.
 *
 * @param array The array to traverse and find the best element of.
 * @param optimizer Either a key on the objects we're looking at that corresponds to numerical values, or a function for mapping these objects to numbers. Essentially, some way of assigning value to the elements of the array.
 * @param reverse Make this true to find the worst element of the array, and false to find the best. Defaults to false.
 * @returns Best element by optimizer function
 */
function maxBy(array, optimizer) {
  var reverse = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  if (!array.length) throw new Error("Cannot call maxBy on an empty array!");
  if (typeof optimizer === "function") {
    return _toConsumableArray(array).reduce((_ref6, other) => {
      var value = _ref6.value,
        item = _ref6.item;
      var otherValue = optimizer(other);
      return value >= otherValue !== reverse ? {
        value,
        item
      } : {
        value: otherValue,
        item: other
      };
    }, {
      item: array[0],
      value: optimizer(array[0])
    }).item;
  } else {
    return array.reduce((a, b) => a[optimizer] >= b[optimizer] !== reverse ? a : b);
  }
}
/**
 * Compare arrays shallowly
 *
 * @param left One array to compare
 * @param right The other array to compare
 * @returns Whether the two arrays are shallowly equal
 */
function arrayEquals(left, right) {
  if (left.length !== right.length) return false;
  return left.every((element, index) => element === right[index]);
}
/**
 * Used to collapse a Delayed<T, S> object into an entity of type "T" as represented by the object.
 *
 * @param delayedObject Object of type Delayed<T, S> that represents either a value of type T or a function returning a value of type T.
 * @param args The arguments to pass to the delay function
 * @returns The return value of the function, if delayedObject is a function. Otherwise, this returns the original element.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function undelay(delayedObject) {
  for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
    args[_key2 - 1] = arguments[_key2];
  }
  return typeof delayedObject === "function" ? delayedObject.apply(void 0, args) : delayedObject;
}

var concatTemplateString = function concatTemplateString(literals) {
  for (var _len = arguments.length, placeholders = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    placeholders[_key - 1] = arguments[_key];
  }
  return literals.raw.reduce((acc, literal, i) => acc + literal + (placeholders[i] ?? ""), "");
};
var handleTypeGetError = (Type, error) => {
  var message = `${error}`;
  var match = message.match(RegExp(`Bad ${Type.name.toLowerCase()} value: .*`));
  if (match) {
    kolmafia.print(`${match[0]}; if you're certain that this ${Type.name} exists and is spelled correctly, please update KoLMafia`, "red");
  } else {
    kolmafia.print(message);
  }
};
var createSingleConstant = (Type, converter) => {
  var tagFunction = function tagFunction(literals) {
    for (var _len2 = arguments.length, placeholders = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      placeholders[_key2 - 1] = arguments[_key2];
    }
    var input = concatTemplateString.apply(void 0, [literals].concat(placeholders));
    try {
      return Type.get(input);
    } catch (error) {
      handleTypeGetError(Type, error);
    }
    kolmafia.abort();
  };
  tagFunction.cls = Type;
  tagFunction.none = Type.none;
  tagFunction.get = name => {
    var value = converter(name);
    return value === Type.none ? null : value;
  };
  return tagFunction;
};
var createPluralConstant = Type => {
  var tagFunction = function tagFunction(literals) {
    for (var _len3 = arguments.length, placeholders = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      placeholders[_key3 - 1] = arguments[_key3];
    }
    var input = concatTemplateString.apply(void 0, [literals].concat(placeholders));
    if (input === "") {
      return Type.all();
    }
    try {
      return Type.get(splitByCommasWithEscapes(input));
    } catch (error) {
      handleTypeGetError(Type, error);
    }
    kolmafia.abort();
  };
  tagFunction.all = () => Type.all();
  return tagFunction;
};
/**
 * A Bounty specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Bounty, kolmafia.toBounty);
/**
 * A list of Bounties specified by a comma-separated list of names.
 * For a list of all possible Bounties, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Bounty);
/**
 * A Class specified by name.
 *
 * @category In-game constant
 */
var $class = createSingleConstant(kolmafia.Class, kolmafia.toClass);
/**
 * A list of Classes specified by a comma-separated list of names.
 * For a list of all possible Classes, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Class);
/**
 * A Coinmaster specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Coinmaster, kolmafia.toCoinmaster);
/**
 * A list of Coinmasters specified by a comma-separated list of names.
 * For a list of all possible Coinmasters, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Coinmaster);
/**
 * An Effect specified by name.
 *
 * @category In-game constant
 */
var $effect = createSingleConstant(kolmafia.Effect, kolmafia.toEffect);
/**
 * A list of Effects specified by a comma-separated list of names.
 * For a list of all possible Effects, leave the template string blank.
 *
 * @category In-game constant
 */
var $effects = createPluralConstant(kolmafia.Effect);
/**
 * An Element specified by name.
 *
 * @category In-game constant
 */
var $element = createSingleConstant(kolmafia.Element, kolmafia.toElement);
/**
 * A list of Elements specified by a comma-separated list of names.
 * For a list of all possible Elements, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Element);
/**
 * A Familiar specified by name.
 *
 * @category In-game constant
 */
var $familiar = createSingleConstant(kolmafia.Familiar, kolmafia.toFamiliar);
/**
 * A list of Familiars specified by a comma-separated list of names.
 * For a list of all possible Familiars, leave the template string blank.
 *
 * @category In-game constant
 */
var $familiars = createPluralConstant(kolmafia.Familiar);
/**
 * An Item specified by name.
 *
 * @category In-game constant
 */
var $item = createSingleConstant(kolmafia.Item, kolmafia.toItem);
/**
 * A list of Items specified by a comma-separated list of names.
 * For a list of all possible Items, leave the template string blank.
 *
 * @category In-game constant
 */
var $items = createPluralConstant(kolmafia.Item);
/**
 * A Location specified by name.
 *
 * @category In-game constant
 */
var $location = createSingleConstant(kolmafia.Location, kolmafia.toLocation);
/**
 * A list of Locations specified by a comma-separated list of names.
 * For a list of all possible Locations, leave the template string blank.
 *
 * @category In-game constant
 */
var $locations = createPluralConstant(kolmafia.Location);
/**
 * A Modifier specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Modifier, kolmafia.toModifier);
/**
 * A list of Modifiers specified by a comma-separated list of names.
 * For a list of all possible Modifiers, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Modifier);
/**
 * A Monster specified by name.
 *
 * @category In-game constant
 */
var $monster = createSingleConstant(kolmafia.Monster, kolmafia.toMonster);
/**
 * A list of Monsters specified by a comma-separated list of names.
 * For a list of all possible Monsters, leave the template string blank.
 *
 * @category In-game constant
 */
var $monsters = createPluralConstant(kolmafia.Monster);
/**
 * A Path specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Path, kolmafia.toPath);
/**
 * A list of Paths specified by a comma-separated list of names.
 * For a list of all possible Paths, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Path);
/**
 * A Phylum specified by name.
 *
 * @category In-game constant
 */
var $phylum = createSingleConstant(kolmafia.Phylum, kolmafia.toPhylum);
/**
 * A list of Phyla specified by a comma-separated list of names.
 * For a list of all possible Phyla, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Phylum);
/**
 * A Servant specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Servant, kolmafia.toServant);
/**
 * A list of Servants specified by a comma-separated list of names.
 * For a list of all possible Servants, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Servant);
/**
 * A Skill specified by name.
 *
 * @category In-game constant
 */
var $skill = createSingleConstant(kolmafia.Skill, kolmafia.toSkill);
/**
 * A list of Skills specified by a comma-separated list of names.
 * For a list of all possible Skills, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Skill);
/**
 * A Slot specified by name.
 *
 * @category In-game constant
 */
var $slot = createSingleConstant(kolmafia.Slot, kolmafia.toSlot);
/**
 * A list of Slots specified by a comma-separated list of names.
 * For a list of all possible Slots, leave the template string blank.
 *
 * @category In-game constant
 */
var $slots = createPluralConstant(kolmafia.Slot);
/**
 * A Stat specified by name.
 *
 * @category In-game constant
 */
var $stat = createSingleConstant(kolmafia.Stat, kolmafia.toStat);
/**
 * A list of Stats specified by a comma-separated list of names.
 * For a list of all possible Stats, leave the template string blank.
 *
 * @category In-game constant
 */
var $stats = createPluralConstant(kolmafia.Stat);
/**
 * A Thrall specified by name.
 *
 * @category In-game constant
 */
createSingleConstant(kolmafia.Thrall, kolmafia.toThrall);
/**
 * A list of Thralls specified by a comma-separated list of names.
 * For a list of all possible Thralls, leave the template string blank.
 *
 * @category In-game constant
 */
createPluralConstant(kolmafia.Thrall);

/**
 * Determine whether the Skill or Effect provided is an Accordion Thief song
 *
 * @category General
 * @param skillOrEffect The Skill or Effect
 * @returns Whether it's a song
 */
function isSong(skillOrEffect) {
  if (skillOrEffect instanceof kolmafia.Effect && skillOrEffect.attributes.includes("song")) {
    return true;
  } else {
    var skill = skillOrEffect instanceof kolmafia.Effect ? kolmafia.toSkill(skillOrEffect) : skillOrEffect;
    return skill.class === $class`Accordion Thief` && skill.buff;
  }
}
/**
 * List all active Effects
 *
 * @category General
 * @returns List of Effects
 */
function getActiveEffects() {
  return Object.keys(kolmafia.myEffects()).map(e => kolmafia.Effect.get(e));
}
/**
 * Determine the player's remaining stomach space
 *
 * @category General
 * @returns Remaining stomach space
 */
function getRemainingStomach() {
  return kolmafia.fullnessLimit() - kolmafia.myFullness();
}
/**
 * Determine whether the player "has" any entity which one could feasibly "have".
 *
 * @category General
 * @param thing Thing to check
 * @param quantity Minimum quantity the player must have to pass
 * @returns Whether the player meets the requirements of owning the supplied thing
 */
function have$a(thing) {
  var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  if (thing instanceof kolmafia.Effect) {
    return kolmafia.haveEffect(thing) >= quantity;
  }
  if (thing instanceof kolmafia.Familiar) {
    return kolmafia.haveFamiliar(thing);
  }
  if (thing instanceof kolmafia.Item) {
    return kolmafia.availableAmount(thing) >= quantity;
  }
  if (thing instanceof kolmafia.Servant) {
    return kolmafia.haveServant(thing);
  }
  if (thing instanceof kolmafia.Skill) {
    return kolmafia.haveSkill(thing);
  }
  if (thing instanceof kolmafia.Thrall) {
    var thrall = kolmafia.myThrall();
    return thrall.id === thing.id && thrall.level >= quantity;
  }
  return false;
}
/**
 * Determine whether a given item is in the player's campground
 *
 * @category General
 * @param item The Item KoLmafia uses to represent the campground item
 * @returns Whether the item is in the campground
 */
function haveInCampground(item) {
  return Object.keys(kolmafia.getCampground()).map(i => kolmafia.Item.get(i)).includes(item);
}
var Wanderer;
(function (Wanderer) {
  Wanderer["Digitize"] = "Digitize Monster";
  Wanderer["Enamorang"] = "Enamorang Monster";
  Wanderer["Familiar"] = "Familiar";
  Wanderer["Holiday"] = "Holiday Monster";
  Wanderer["Kramco"] = "Kramco";
  Wanderer["Nemesis"] = "Nemesis Assassin";
  Wanderer["Portscan"] = "portscan.edu";
  Wanderer["Romantic"] = "Romantic Monster";
  Wanderer["Vote"] = "Vote Monster";
})(Wanderer || (Wanderer = {}));
({
  pumpkin: $item`packet of pumpkin seeds`,
  peppermint: $item`Peppermint Pip Packet`,
  skeleton: $item`packet of dragon's teeth`,
  beer: $item`packet of beer seeds`,
  winter: $item`packet of winter seeds`,
  thanksgarden: $item`packet of thanksgarden seeds`,
  grass: $item`packet of tall grass seeds`,
  mushroom: $item`packet of mushroom spores`,
  rock: $item`packet of rock seeds`,
  black_rose: $item`black garden rose`
});
[Wanderer.Digitize, Wanderer.Portscan];
/**
 * Determines the chance the player will encounter a sausage goblin on the
 * next turn, providing the Kramco Sausage-o-Matic is equipped.
 *
 * @category Wanderers
 * @returns Chance that the sausage goblin is due (as a number between 0 and 1)
 */
function getKramcoWandererChance() {
  var fights = get$1("_sausageFights");
  var lastFight = get$1("_lastSausageMonsterTurn");
  var totalTurns = kolmafia.totalTurnsPlayed();
  if (fights < 1) {
    return lastFight === totalTurns && kolmafia.myTurncount() < 1 ? 0.5 : 1.0;
  }
  var turnsSinceLastFight = totalTurns - lastFight;
  return Math.min(1.0, (turnsSinceLastFight + 1) / (5 + fights * 3 + Math.max(0, fights - 5) ** 3));
}
var foldGroupCache = new Map();
/**
 * Determines the fold group (if any) of which the given item is a part
 *
 * @category General
 * @param item Item that is part of the required fold group
 * @param cache Whether to query the fold group cache
 * @returns List of items in the fold group
 */
function getFoldGroup(item) {
  var cache = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  if (cache) {
    var cached = foldGroupCache.get(item);
    if (cached !== undefined) return cached;
  }
  var result = Object.entries(kolmafia.getRelated(item, "fold")).sort((_ref, _ref2) => {
    var _ref3 = _slicedToArray(_ref, 2),
      a = _ref3[1];
    var _ref4 = _slicedToArray(_ref2, 2),
      b = _ref4[1];
    return a - b;
  }).map(_ref5 => {
    var _ref6 = _slicedToArray(_ref5, 1),
      i = _ref6[0];
    return kolmafia.Item.get(i);
  });
  var _iterator = _createForOfIteratorHelper(result),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var fold = _step.value;
      foldGroupCache.set(fold, result);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return result;
}
/**
 * Translate mafia's multi-dimensional array prefs into a multi-dimensional array
 * @param prop The name of the mafia string property to process
 * @param outerDelimiter The "outer" delimiter, which separates tuples from eachother
 * @param innerDelimiter The "inner" delimieter, which separates the elements of tuples from eachother
 * @param mappers An array of string => whatever mapping functions that turn this into the actual objects we want
 * @returns An array of typed tuples, based on the given inputs
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function multiSplit(prop, outerDelimiter, innerDelimiter, mappers) {
  var initialSplit = get$1(prop).split(outerDelimiter).filter(Boolean);
  var multiDimensionalArray = outerDelimiter === innerDelimiter ? chunk(initialSplit, mappers.length) : initialSplit.map(entry => entry.split(innerDelimiter));
  return multiDimensionalArray.map(tup => mappers.map((func, index) => func(tup[index])));
}
/**
 * Remove an effect
 *
 * @category General
 * @param effect Effect to remove
 * @returns Success
 */
function uneffect(effect) {
  return kolmafia.cliExecute(`uneffect ${effect.name}`);
}
// Map the non-numeric quest steps to sensible values for comparison
var QuestState;
(function (QuestState) {
  QuestState[QuestState["UNSTARTED"] = -1] = "UNSTARTED";
  QuestState[QuestState["STARTED"] = 0] = "STARTED";
  QuestState[QuestState["FINISHED"] = 999] = "FINISHED";
  // no quest status; rejected the call to adventure
  QuestState[QuestState["BLANK"] = Infinity] = "BLANK";
})(QuestState || (QuestState = {}));
/**
 * Get a sensible numeric value for progress on a quest, for numeric comparison.
 *
 * @param property Quest preference to read
 * @param default_ Numeric value to use when the preference is blank
 * @returns A number, either referring directly to the step value or referring to the QuestState enum.
 */
function getStep(property) {
  var default_ = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : QuestState.BLANK;
  var step = get$1(property);
  switch (step) {
    case "unstarted":
      return QuestState.UNSTARTED;
    case "started":
      return QuestState.STARTED;
    case "completed":
    case "finished":
      return QuestState.FINISHED;
    case "":
      return default_;
    default:
      if (/^step\d+(?:\.\d+)?$/.test(step)) return Number(step.slice(4));
      throw new Error(`Quest state parsing error: ${property} was ${step}.`);
  }
}
var EnsureError = /*#__PURE__*/function (_Error) {
  function EnsureError(cause, reason) {
    var _this;
    _classCallCheck(this, EnsureError);
    _this = _callSuper(this, EnsureError, [`Failed to ensure ${cause.name}!${reason ? ` ${reason}` : ""}`]);
    _this.name = "Ensure Error";
    return _this;
  }
  _inherits(EnsureError, _Error);
  return _createClass(EnsureError);
}(/*#__PURE__*/_wrapNativeSuper(Error));
/**
 * Tries to get an effect using the default method
 *
 * @param ef effect to try to get
 * @param turns turns to aim for; default of 1
 * @throws {EnsureError} Throws an error if the effect cannot be guaranteed
 */
function ensureEffect(ef) {
  var turns = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  if (kolmafia.haveEffect(ef) < turns) {
    if (ef.default === null) {
      throw new EnsureError(ef, "No default action");
    }
    if (!kolmafia.cliExecute(ef.default) || kolmafia.haveEffect(ef) === 0) {
      throw new EnsureError(ef);
    }
  }
}
var valueMap = new Map();
var MALL_VALUE_MODIFIER = 0.9;
/**
 * Determiens the average value (based on mallprice and autosell) of a collection of items
 *
 * @param items items whose value you care about
 * @returns Average value of items
 */
function getSaleValue() {
  for (var _len = arguments.length, items = new Array(_len), _key = 0; _key < _len; _key++) {
    items[_key] = arguments[_key];
  }
  return items.map(item => {
    if (valueMap.has(item)) return valueMap.get(item) || 0;
    if (item.discardable) {
      valueMap.set(item, kolmafia.mallPrice(item) > Math.max(2 * kolmafia.autosellPrice(item), 100) ? MALL_VALUE_MODIFIER * kolmafia.mallPrice(item) : kolmafia.autosellPrice(item));
    } else {
      valueMap.set(item, kolmafia.mallPrice(item) > 100 ? MALL_VALUE_MODIFIER * kolmafia.mallPrice(item) : 0);
    }
    return valueMap.get(item) || 0;
  }).reduce((s, price) => s + price, 0) / items.length;
}
/**
 * Determines the weight-coefficient of any leprechaunning that this familiar may find itself doing
 * Assumes the familiar is nude and thus fails for hatrack & pantsrack
 * For the Mutant Cactus Bud, returns the efficacy-multiplier instead
 *
 * @param familiar The familiar whose leprechaun multiplier you're interested in
 * @returns Weight-coefficient
 */
function findLeprechaunMultiplier(familiar) {
  if (familiar === $familiar`Mutant Cactus Bud`) {
    return kolmafia.numericModifier(familiar, "Leprechaun Effectiveness", 1, $item.none);
  }
  if (familiar === $familiar`Reanimated Reanimator`) return 0;
  var meatBonus = kolmafia.numericModifier(familiar, "Meat Drop", 1, $item.none);
  if (meatBonus === 0) return 0;
  return Math.pow(Math.sqrt(meatBonus / 2 + 55 / 4 + 3) - Math.sqrt(55) / 2, 2);
}
var holidayWanderers = new Map([["El Dia De Los Muertos Borrachos", $monsters`Novia Cadáver, Novio Cadáver, Padre Cadáver, Persona Inocente Cadáver`], ["Feast of Boris", $monsters`Candied Yam Golem, Malevolent Tofurkey, Possessed Can of Cranberry Sauce, Stuffing Golem`], ["Talk Like a Pirate Day", $monsters`ambulatory pirate, migratory pirate, peripatetic pirate`]]);
/**
 * Get today's holiday wanderers
 *
 * @returns List of holiday wanderer Monsters
 */
function getTodaysHolidayWanderers() {
  return kolmafia.holiday().split(" / ").flatMap(holiday => holidayWanderers.get(holiday) ?? []);
}
/**
 * Determines whether or not we can safely call visitUrl(), based on whether we're in a fight, multi-fight, choice, etc
 *
 * @returns Whether urls can be safely visited
 */
function canVisitUrl() {
  if (kolmafia.currentRound()) {
    logger.debug(`Current round is ${kolmafia.currentRound()}; you're in combat.`);
    return false;
  }
  if (kolmafia.inMultiFight()) {
    logger.debug("You're in a multifight.");
    return false;
  }
  if (kolmafia.choiceFollowsFight()) {
    logger.debug("A choice follows this fight.");
    return false;
  }
  if (kolmafia.handlingChoice()) {
    logger.debug("You're currently in a choice adventure");
    return false;
  }
  return true;
}
new Map([["standing around flexing their muscles and using grip exercisers", $stat`Muscle`], ["sitting around playing chess and solving complicated-looking logic puzzles", $stat`Mysticality`], ["all wearing sunglasses and dancing", $stat`Moxie`]]);
new Map([["people, all of whom appear to be on fire", $element`hot`], ["people, surrounded by a cloud of eldritch mist", $element`spooky`], ["greasy-looking people furtively skulking around", $element`sleaze`], ["people, surrounded by garbage and clouds of flies", $element`stench`], ["people, clustered around a group of igloos", $element`cold`]]);
new Map([["smoldering bushes on the outskirts of a hedge maze", $element`hot`], ["creepy-looking black bushes on the outskirts of a hedge maze", $element`spooky`], ["purplish, greasy-looking hedges", $element`sleaze`], ["nasty-looking, dripping green bushes on the outskirts of a hedge maze", $element`stench`], ["frost-rimed bushes on the outskirts of a hedge maze", $element`cold`]]);
new Map([["smoke rising from deeper within the maze", $element`hot`], ["a miasma of eldritch vapors rising from deeper within the maze", $element`spooky`], ["a greasy purple cloud hanging over the center of the maze", $element`sleaze`], ["a cloud of green gas hovering over the maze", $element`stench`], ["wintry mists rising from deeper within the maze", $element`cold`]]);
new Map([["with lava slowly oozing out of it", $element`hot`], ["surrounded by creepy black mist", $element`spooky`], ["that occasionally vomits out a greasy ball of hair", $element`sleaze`], ["disgorging a really surprising amount of sewage", $element`stench`], ["occasionally disgorging a bunch of ice cubes", $element`cold`]]);
/**
 * Use an item with visitUrl instead of `use`; this is sometimes useful
 *
 * @param item The item you want to use
 * @returns The html of the resulting page
 */
function directlyUse(item) {
  return kolmafia.visitUrl(`inv_use.php?which=3&whichitem=${item.id}&pwd`);
}
/**
 * @param [type="all"] the type of crafting to check for free crafts
 * @returns the number of free crafts available of that type
 */
function freeCrafts() {
  var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "all";
  var effectCrafts = effect => Math.floor(kolmafia.haveEffect(effect) / 5);
  var all = (have$a($skill`Rapid Prototyping`) ? 5 - get$1("_rapidPrototypingUsed") : 0) + (have$a($skill`Expert Corner-Cutter`) ? 5 - get$1("_expertCornerCutterUsed") : 0) + effectCrafts($effect`Inigo's Incantation of Inspiration`) + effectCrafts($effect`Craft Tea`) + effectCrafts($effect`Cooking Concentrate`);
  var food = type === "food" ? 5 - get$1("_cookbookbatCrafting") : 0;
  var smith = type === "smith" ? 5 - get$1("_thorsPliersCrafting") : 0;
  var booze = 0; // currently there is no booze specific free crafting skill
  return all + food + smith + booze;
}
var realmTypes = ["spooky", "stench", "hot", "cold", "sleaze", "fantasy", "pirate", "cyber"];
var todayOrAlways = x => get$1(`_${x}Today`) || get$1(`${x}Always`);
/**
 * @param identifier which realm to check for
 * @returns if that realm is available
 */
function realmAvailable(identifier) {
  switch (identifier) {
    case "fantasy":
      return todayOrAlways("fr");
    case "pirate":
      return todayOrAlways("pr");
    case "cyber":
      return todayOrAlways("cr");
    default:
      return todayOrAlways(`${identifier}Airport`);
  }
}
/**
 * Compute the currently available Lucky Gold Ring Currencies
 * @param realm the realm type to consider
 * @returns The currency for the given zone
 */
function realmCurrency(realm) {
  switch (realm) {
    case "sleaze":
      return $item`Beach Buck`;
    case "spooky":
      return $item`Coinspiracy`;
    case "stench":
      return $item`FunFunds™`;
    case "cold":
      return $item`Wal-Mart gift certificate`;
    case "hot":
      return $item`Volcoino`;
    case "fantasy":
      return $item`Rubee™`;
    case "cyber":
      return $item`0`;
    default:
      return null;
  }
}
/**
 * Compute which Lucky Gold Ring currencies are currently available
 * @returns a list of currently available currencies
 */
function lgrCurrencies() {
  return realmTypes.filter(realm => realmAvailable(realm) && !(realm === "sleaze" && get$1("_luckyGoldRingBeachBuck") >= 25) && !(realm === "spooky" && get$1("_luckyGoldRingCoinspiracy") >= 25) && !(realm === "stench" && get$1("_luckyGoldRingFunFunds") >= 15) && !(realm === "cold" && get$1("_luckyGoldRingWalmart") >= 15) && !(realm === "hot" && get$1("_luckyGoldRingVolcoino") >= 2) && !(realm === "fantasy" && get$1("_luckyGoldRingRubee") >= 10) && !(realm === "cyber" && get$1("_luckyGoldRingBit") >= 10)).map(realmCurrency).filter(notNull);
}
var regularFamiliarTags = Object.freeze(["animal", "insect", "haseyes", "haswings", "fast", "bite", "flies", "hashands", "wearsclothes", "organic", "vegetable", "hovers", "edible", "food", "sentient", "cute", "mineral", "polygonal", "object", "undead", "cantalk", "evil", "orb", "spooky", "sleaze", "aquatic", "swims", "isclothes", "phallic", "stench", "hot", "hasbeak", "haslegs", "robot", "technological", "hard", "cold", "hasbones", "hasclaws", "reallyevil", "good", "person", "humanoid", "animatedart", "software", "hasshell", "hasstinger"]);
new Set(regularFamiliarTags);
new Map([[$familiar`Nursine`, ["ult_bearhug"]], [$familiar`Caramel`, ["ult_sticktreats"]], [$familiar`Smashmoth`, ["ult_owlstare"]], [$familiar`Slotter`, ["ult_bloodbath"]], [$familiar`Cornbeefadon`, ["ult_pepperscorn"]], [$familiar`Mu`, ["ult_rainbowstorm"]]]);

/** THIS FILE IS AUTOMATICALLY GENERATED. See tools/parseItemSkillNames.ts for more information */
var overlappingItemNames = new Set(["spider web", "really sticky spider web", "dictionary", "NG", "Cloaca-Cola", "yo-yo", "top", "ball", "kite", "yo", "red potion", "blue potion", "bowling ball", "adder", "red button", "tennis ball", "pile of sand", "mushroom", "deluxe mushroom", "spoon"]);
var overlappingSkillNames = new Set(["Lightning Bolt", "Shoot", "Thrust-Smack", "Headbutt", "Toss", "Knife in the Dark", "Sing", "Disarm", "Static Shock", "LIGHT", "BURN", "Extract", "Meteor Shower", "Snipe", "Bite", "Kick", "Punt", "Howl", "Cleave", "Boil", "Slice", "Rainbow"]);

var MACRO_NAME = "Script Autoattack Macro";
/**
 * Get the KoL native ID of the macro with name name.
 *
 * @param name Name of the macro
 * @category Combat
 * @returns {number} The macro ID.
 */
function getMacroId() {
  var name = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : MACRO_NAME;
  var query = `//select[@name="macroid"]/option[text()="${name}"]/@value`;
  var macroText = kolmafia.visitUrl("account_combatmacros.php");
  var macroMatches = kolmafia.xpath(macroText, query);
  if (macroMatches.length === 0) {
    kolmafia.visitUrl("account_combatmacros.php?action=new");
    var newMacroText = kolmafia.visitUrl(`account_combatmacros.php?macroid=0&name=${name}&macrotext=abort&action=save`);
    macroMatches = kolmafia.xpath(newMacroText, query);
  }
  if (macroMatches.length === 0) {
    // We may have hit the macro cap
    if (kolmafia.xpath(macroText, '//select[@name="macroid"]/option').length >= 100) {
      throw new InvalidMacroError(`Please delete at least one existing macro to make some space for Libram`);
    }
    // Otherwise who knows why it failed
    throw new InvalidMacroError(`Could not find or create macro ${name}`);
  }
  return parseInt(macroMatches[0], 10);
}
/**
 * Converts an item name to a Item, or passes through an existing instance of Item
 *
 * @param itemOrName Item name or Item instance
 * @returns KoLmafia Item instance
 */
function itemOrNameToItem(itemOrName) {
  return typeof itemOrName === "string" ? kolmafia.Item.get(itemOrName) : itemOrName;
}
/**
 * Create a string of the item or items provided that is compatible with BALLS syntax and is non-ambiguous
 *
 * @param itemOrItems Item name, item instance, or 2-tuple of item name or item instance
 * @returns BALLS macro-compatible value for item or items provided
 */
function itemOrItemsBallsMacroName(itemOrItems) {
  if (Array.isArray(itemOrItems)) {
    return itemOrItems.map(itemOrItemsBallsMacroName).join(", ");
  } else {
    var item = itemOrNameToItem(itemOrItems);
    return !overlappingItemNames.has(item.name) ? item.name : item.id.toFixed(0);
  }
}
/**
 * Generate a BALLS macro condition to check wither the player has either a single or a 2-tuple of combat items
 *
 * @param itemOrItems Single or 2-tuple of combat items
 * @returns BALLS macro condition
 */
function itemOrItemsBallsMacroPredicate(itemOrItems) {
  if (Array.isArray(itemOrItems)) {
    if (itemOrItems[0] === itemOrItems[1]) return `hastwocombatitems ${itemOrItemsBallsMacroName(itemOrItems[0])}`;
    return itemOrItems.map(itemOrItemsBallsMacroPredicate).join(" && ");
  } else {
    return `hascombatitem ${itemOrItemsBallsMacroName(itemOrItems)}`;
  }
}
/**
 * Converts a skill name to a Skill, or passes through an existing instance of Skill
 *
 * @param skillOrName Skill name or Skill instance
 * @returns KoLmafia Skill instance
 */
function skillOrNameToSkill(skillOrName) {
  if (typeof skillOrName === "string") {
    return kolmafia.Skill.get(skillOrName);
  } else {
    return skillOrName;
  }
}
/**
 * Get a skill name in a form that is appropriate for BALLS macros
 *
 * @param skillOrName Skill name or Skill instance
 * @returns BALLS macro-suitable skill name
 */
function skillBallsMacroName(skillOrName) {
  var skill = skillOrNameToSkill(skillOrName);
  return skill.name.match(/^[A-Za-z ]+$/) && !overlappingSkillNames.has(skill.name) ? skill.name : skill.id;
}
/**
 * Reduces a list of items into pairs to funksling.
 *
 * @param items - The items to be reduced.
 * @returns The reduced list of items or item pairs.
 */
function funkslingReduce() {
  for (var _len = arguments.length, items = new Array(_len), _key = 0; _key < _len; _key++) {
    items[_key] = arguments[_key];
  }
  return items.reduce((acc, item, i, arr) => i % 2 === 0 ? acc.concat(i + 1 < arr.length ? [[item, arr[i + 1]]] : [item]) : acc, []);
}
var InvalidMacroError = /*#__PURE__*/function (_Error) {
  function InvalidMacroError() {
    _classCallCheck(this, InvalidMacroError);
    return _callSuper(this, InvalidMacroError, arguments);
  }
  _inherits(InvalidMacroError, _Error);
  return _createClass(InvalidMacroError);
}(/*#__PURE__*/_wrapNativeSuper(Error));
/**
 * BALLS macro builder for direct submission to KoL.
 * Create a new macro with `new Macro()` and add steps using the instance methods.
 * Uses a fluent interface, so each step returns the object for easy chaining of steps.
 * Each method is also defined as a static method that creates a new Macro with only that step.
 * For example, you can do `Macro.skill('Saucestorm').attack()`.
 */
var Macro$1 = /*#__PURE__*/function () {
  function Macro() {
    _classCallCheck(this, Macro);
    _defineProperty(this, "components", []);
    _defineProperty(this, "name", MACRO_NAME);
  }
  return _createClass(Macro, [{
    key: "toString",
    value:
    /**
     * Convert macro to string.
     *
     * @returns BALLS macro
     */
    function toString() {
      return (this.components.join(";") + ";").replace(/;;+/g, ";");
    }
    /**
     * Gives your macro a new name to be used when saving an autoattack.
     *
     * @param name The name to be used when saving as an autoattack.
     * @returns The macro in question
     */
  }, {
    key: "rename",
    value: function rename(name) {
      this.name = name;
      return this;
    }
    /**
     * Creates a new Macro with a name other than the default name.
     *
     * @param name The name to assign this macro.
     * @returns A new Macro with the assigned name.
     */
  }, {
    key: "save",
    value:
    /**
     * Save a macro to a Mafia property for use in a consult script.
     */
    function save() {
      _set(Macro.SAVED_MACRO_PROPERTY, this.toString());
    }
    /**
     * Load a saved macro from the Mafia property.
     *
     * @returns Loaded macro text
     */
  }, {
    key: "step",
    value:
    /**
     * Statefully add one or several steps to a macro.
     *
     * @param nextSteps The steps to add to the macro.
     * @returns {Macro} This object itself.
     */
    function step() {
      var _ref, _this$components;
      for (var _len2 = arguments.length, nextSteps = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        nextSteps[_key2] = arguments[_key2];
      }
      var nextStepsStrings = _callSpread((_ref = []).concat, _ref, _toConsumableArray(nextSteps.map(x => x instanceof Macro ? x.components : [x])));
      _callSpread((_this$components = this.components).push, _this$components, _toConsumableArray(nextStepsStrings.filter(Boolean)));
      return this;
    }
    /**
     * Statefully add one or several steps to a macro.
     *
     * @param nextSteps The steps to add to the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "submit",
    value:
    /**
     * Submit the built macro to KoL. Only works inside combat.
     *
     * @returns Contents of the fight page after macro submission
     */
    function submit() {
      var final = this.toString();
      return kolmafia.visitUrl(`fight.php?action=macro&macrotext=${kolmafia.urlEncode(final)}`, true, true);
    }
    /**
     * Set this macro as a KoL native autoattack.
     */
  }, {
    key: "setAutoAttack",
    value: function setAutoAttack() {
      var id = Macro.cachedMacroIds.get(this.name);
      if (id === undefined) {
        id = getMacroId(this.name);
        Macro.cachedMacroIds.set(this.name, id);
      }
      if (kolmafia.getAutoAttack() === 99000000 + id && this.toString() === Macro.cachedAutoAttacks.get(this.name)) {
        // This macro is already set. Don"t make the server request.
        return;
      }
      kolmafia.visitUrl(`account_combatmacros.php?macroid=${id}&name=${kolmafia.urlEncode(this.name)}&macrotext=${kolmafia.urlEncode(this.toString())}&action=save`, true, true);
      kolmafia.visitUrl(`account.php?am=1&action=autoattack&value=${99000000 + id}&ajax=1`);
      Macro.cachedAutoAttacks.set(this.name, this.toString());
    }
    /**
     * Renames the macro, then sets it as an autoattack.
     *
     * @param name The name to save the macro under as an autoattack.
     */
  }, {
    key: "setAutoAttackAs",
    value: function setAutoAttackAs(name) {
      this.name = name;
      this.setAutoAttack();
    }
    /**
     * Clear all cached autoattacks, and delete all stored macros server-side.
     */
  }, {
    key: "abort",
    value:
    /**
     * Add an "abort" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
    function abort() {
      return this.step("abort");
    }
    /**
     * Create a new macro with an "abort" step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "abortWithWarning",
    value:
    /**
     * Adds an "abort" step to this macro, with a warning message to print
     *
     * @param warning The warning message to print
     * @returns  {Macro} This object itself.
     */
    function abortWithWarning(warning) {
      return this.step(`abort "${warning}"`);
    }
    /**
     * Create a new macro with an "abort" step to this macro, with a warning message to print
     *
     * @param warning The warning message to print
     * @returns {Macro} This object itself.
     */
  }, {
    key: "strict",
    value:
    /**
     * Add a "strict" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
    function strict() {
      return this.step("strict");
    }
    /**
     * Add a "strict" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "lenient",
    value:
    /**
     * Add a "lenient" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
    function lenient() {
      return this.step("lenient");
    }
    /**
     * Add a "lenient" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "scrollWhenDone",
    value:
    /**
     * Add a "scrollwhendone" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
    function scrollWhenDone() {
      return this.step("scrollwhendone");
    }
    /**
     * Add a "scrollwhendone" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "icon",
    value:
    /**
     * Add an "icon [image]" step to this macro.
     *
     * @param item The item to use for the image.
     * @returns {Macro} This object itself.
     */
    function icon(item) {
      return this.step(`icon ${item.image.replace(/\.[^.]+$/, "")}`);
    }
    /**
     * Add an "icon [image]" step to this macro.
     *
     * @param item The item to use for the image.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "runaway",
    value:
    /**
     * Add a "runaway" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
    function runaway() {
      return this.step("runaway");
    }
    /**
     * Create a new macro with an "runaway" step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "if_",
    value:
    /**
     * Add an "if" statement to this macro.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
    function if_(condition, ifTrue, ifFalse) {
      this.step(`if ${Macro.makeBALLSPredicate(condition)}`).step(ifTrue);
      if (ifFalse) {
        this.step("else").step(ifFalse);
      }
      return this.step("endif");
    }
    /**
     * Create a new macro with an "if" statement.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "ifNot",
    value:
    /**
     * Add an "if" statement to this macro, inverting the condition.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the negated condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
    function ifNot(condition, ifTrue, ifFalse) {
      return this.if_(`!${Macro.makeBALLSPredicate(condition)}`, ifTrue, ifFalse);
    }
    /**
     * Create a new macro with an "if" statement, inverting the condition.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the negated condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "while_",
    value:
    /**
     * Add a "while" statement to this macro.
     *
     * @param condition The BALLS condition for the while statement.
     * @param contents Loop to repeat while the condition is true.
     * @returns {Macro} This object itself.
     */
    function while_(condition, contents) {
      return this.step(`while ${Macro.makeBALLSPredicate(condition)}`).step(contents).step("endwhile");
    }
    /**
     * Create a new macro with a "while" statement.
     *
     * @param condition The BALLS condition for the while statement.
     * @param contents Loop to repeat while the condition is true.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "externalIf",
    value:
    /**
     * Conditionally add a step to a macro based on a condition evaluated at the time of building the macro.
     *
     * @param condition The JS condition.
     * @param ifTrue Continuation to add if the condition is true.
     * @param ifFalse Optional input to turn this into an if...else statement.
     * @returns {Macro} This object itself.
     */
    function externalIf(condition, ifTrue, ifFalse) {
      if (condition) return this.step(ifTrue);else if (ifFalse) return this.step(ifFalse);else return this;
    }
    /**
     * Create a new macro with a condition evaluated at the time of building the macro.
     *
     * @param condition The JS condition.
     * @param ifTrue Continuation to add if the condition is true.
     * @param ifFalse Optional input to turn this into an if...else statement.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "repeat",
    value:
    /**
     * Add a repeat step to the macro.
     *
     * @param condition The BALLS condition for the repeat statement, optional.
     * @returns {Macro} This object itself.
     */
    function repeat(condition) {
      return condition === undefined ? this.step("repeat") : this.step(`repeat ${Macro.makeBALLSPredicate(condition)}`);
    }
    /**
     * Add one or more skill cast steps to the macro.
     *
     * @param skills Skills to cast.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "skill",
    value: function skill() {
      for (var _len3 = arguments.length, skills = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        skills[_key3] = arguments[_key3];
      }
      return _callSpread(this.step, this, _toConsumableArray(skills.map(skill => {
        return `skill ${skillBallsMacroName(skill)}`;
      })));
    }
    /**
     * Create a new macro with one or more skill cast steps.
     *
     * @param skills Skills to cast.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "trySkill",
    value:
    /**
     * Add one or more skill cast steps to the macro, where each step checks if you have the skill first.
     *
     * @param skills Skills to try casting.
     * @returns {Macro} This object itself.
     */
    function trySkill() {
      for (var _len4 = arguments.length, skills = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        skills[_key4] = arguments[_key4];
      }
      return _callSpread(this.step, this, _toConsumableArray(skills.map(skillOrName => skillOrNameToSkill(skillOrName)).map(skill => {
        return Macro.if_(Macro.makeBALLSPredicate(skill), Macro.skill(skill));
      })));
    }
    /**
     * Create a new macro with one or more skill cast steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try casting.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "trySkillRepeat",
    value:
    /**
     * Add one or more skill-cast-and-repeat steps to the macro, where each step checks if you have the skill first.
     *
     * @param skills Skills to try repeatedly casting.
     * @returns {Macro} This object itself.
     */
    function trySkillRepeat() {
      for (var _len5 = arguments.length, skills = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
        skills[_key5] = arguments[_key5];
      }
      return _callSpread(this.step, this, _toConsumableArray(skills.map(skillOrName => skillOrNameToSkill(skillOrName)).map(skill => {
        return Macro.if_(Macro.makeBALLSPredicate(skill), Macro.skill(skill).repeat(skill));
      })));
    }
    /**
     * Create a new macro with one or more skill-cast-and-repeat steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try repeatedly casting.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "item",
    value:
    /**
     * Add one or more item steps to the macro.
     *
     * @param items Items to use. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
    function item() {
      for (var _len6 = arguments.length, items = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
        items[_key6] = arguments[_key6];
      }
      return _callSpread(this.step, this, _toConsumableArray(items.map(itemOrItems => {
        return `use ${itemOrItemsBallsMacroName(itemOrItems)}`;
      })));
    }
    /**
     * Create a new macro with one or more item steps.
     *
     * @param items Items to use. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "itemQueue",
    value:
    /**
     * Create a new macro with one or more item queue steps.
     * Items will be funkslinged if available.
     *
     * @param items Items to use.
     * @param condition The BALLS condition for the usequeue statement, optional.
     * @param single Whether we should refrain from funkslinging: `true` if you want to avoid funkslinging, defaults to `false`.
     * @returns {Macro} This object itself.
     */
    function itemQueue(items, condition) {
      var single = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      if (items.length === 0) return this;
      return this.step(`${single ? "usesinglequeue" : "usequeue"} ${condition ? `until ${Macro.makeBALLSPredicate(condition)} :: ` : ""}${items.slice(0, 20).map(itemOrItemsBallsMacroName).join(", ")}`).itemQueue(items.slice(20), condition);
    }
    /**
     * Create a new macro with one or more item queue steps.
     * Items will be funkslinged if available.
     *
     * @param items Items to use.
     * @param condition The BALLS condition for the usequeue statement, optional.
     * @param single Whether we should refrain from funkslinging: `true` if you want to avoid funkslinging, defaults to `false`.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "tryItem",
    value:
    /**
     * Add one or more item steps to the macro, where each step checks to see if you have the item first.
     *
     * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
    function tryItem() {
      for (var _len7 = arguments.length, items = new Array(_len7), _key7 = 0; _key7 < _len7; _key7++) {
        items[_key7] = arguments[_key7];
      }
      return _callSpread(this.step, this, _toConsumableArray(items.map(item => {
        return Macro.if_(itemOrItemsBallsMacroPredicate(item), Macro.item(item));
      })));
    }
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first.
     *
     * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "funkslingItem",
    value:
    /**
     * Add one or more item steps to the macro, and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
    function funkslingItem() {
      return _callSpread(this.item, this, _toConsumableArray(funkslingReduce.apply(void 0, arguments)));
    }
    /**
     * Create a new macro with one or more item steps, and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "tryFunkslingItem",
    value:
    /**
     * Add one or more item steps to the macro, where each step checks to see if you have the item first,
     * and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
    function tryFunkslingItem() {
      return _callSpread(this.tryItem, this, _toConsumableArray(funkslingReduce.apply(void 0, arguments)));
    }
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first,
     * and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "attack",
    value:
    /**
     * Add an attack step to the macro.
     *
     * @returns {Macro} This object itself.
     */
    function attack() {
      return this.step("attack");
    }
    /**
     * Create a new macro with an attack step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "jiggle",
    value:
    /**
     * Add a "jiggle" step to the macro.
     *
     * @returns {Macro} This object itself.
     */
    function jiggle() {
      return this.step("jiggle");
    }
    /**
     * Create a new macro with a jiggle step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "ifHolidayWanderer",
    value:
    /**
     * Create an if_ statement based on what holiday of loathing it currently is. On non-holidays, returns the original macro, unmutated.
     *
     * @param macro The macro to place in the if_ statement
     * @returns This macro with supplied macro wapped in if statement matching holiday wanderers
     */
    function ifHolidayWanderer(macro) {
      var todaysWanderers = getTodaysHolidayWanderers();
      if (todaysWanderers.length === 0) return this;
      return this.if_(todaysWanderers.map(monster => `monsterid ${monster.id}`).join(" || "), macro);
    }
    /**
     * Create a new macro starting with an ifHolidayWanderer step.
     *
     * @param macro The macro to place inside the if_ statement
     * @returns New macro with supplied macro wrapped in if statement matching holiday wanderers
     */
  }, {
    key: "ifNotHolidayWanderer",
    value:
    /**
     * Create an if_ statement based on what holiday of loathing it currently is. On non-holidays, returns the original macro, with the input macro appended.
     *
     * @param macro The macro to place in the if_ statement.
     * @returns This macro with supplied macro wrapped in if statement matching monsters that are not holiday wanderers
     */
    function ifNotHolidayWanderer(macro) {
      var todaysWanderers = getTodaysHolidayWanderers();
      if (todaysWanderers.length === 0) return this.step(macro);
      return this.if_(todaysWanderers.map(monster => `!monsterid ${monster.id}`).join(" && "), macro);
    }
    /**
     * Create a new macro starting with an ifNotHolidayWanderer step.
     *
     * @param macro The macro to place inside the if_ statement
     * @returns New macro with supplied macro wrapped in if statement matching monsters that are not holiday wanderers
     */
  }, {
    key: "beginif",
    value:
    /**
     * Create a longer if...elif block, starting with this if statement.
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @returns A MacroIfBlock that holds this macro on it, and will return to this macro upon calling either .else() or .endif()
     */
    function beginif(condition, ifTrue) {
      return new MacroIfBlock(this, condition, ifTrue);
    }
    /**
     * Create a Macro that begins with longer if...elif block, starting with this if statement.
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @returns A MacroIfBlock that holds this macro on it, and will return to this macro upon calling either .else() or .endif()
     */
  }], [{
    key: "rename",
    value: function rename(name) {
      return new this().rename(name);
    }
  }, {
    key: "load",
    value: function load() {
      var _this;
      return _callSpread((_this = new this()).step, _this, _toConsumableArray(get$1(Macro.SAVED_MACRO_PROPERTY).split(";")));
    }
    /**
     * Clear the saved macro in the Mafia property.
     */
  }, {
    key: "clearSaved",
    value: function clearSaved() {
      kolmafia.removeProperty(Macro.SAVED_MACRO_PROPERTY);
    }
  }, {
    key: "step",
    value: function step() {
      var _this2;
      return (_this2 = new this()).step.apply(_this2, arguments);
    }
  }, {
    key: "clearAutoAttackMacros",
    value: function clearAutoAttackMacros() {
      var _iterator = _createForOfIteratorHelper(Macro.cachedAutoAttacks.keys()),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var name = _step.value;
          var id = Macro.cachedMacroIds.get(name) ?? getMacroId(name);
          kolmafia.visitUrl(`account_combatmacros.php?macroid=${id}&action=edit&what=Delete&confirm=1`);
          Macro.cachedAutoAttacks.delete(name);
          Macro.cachedMacroIds.delete(name);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "abort",
    value: function abort() {
      return new this().abort();
    }
  }, {
    key: "abortWithWarning",
    value: function abortWithWarning(warning) {
      return new this().abortWithWarning(warning);
    }
  }, {
    key: "strict",
    value: function strict() {
      return new this().strict();
    }
  }, {
    key: "lenient",
    value: function lenient() {
      return new this().lenient();
    }
  }, {
    key: "scrollWhenDone",
    value: function scrollWhenDone() {
      return new this().scrollWhenDone();
    }
  }, {
    key: "icon",
    value: function icon(item) {
      return new this().icon(item);
    }
  }, {
    key: "runaway",
    value: function runaway() {
      return new this().runaway();
    }
    /**
     *
     * @param condition The BALLS condition or a type to make a condition for (Monster, Item, Skill, etc.)
     * @returns {string} The BALLS condition string
     */
  }, {
    key: "makeBALLSPredicate",
    value: function makeBALLSPredicate(condition) {
      if (condition instanceof kolmafia.Monster) {
        return `monsterid ${condition.id}`;
      } else if (condition instanceof Array) {
        if (condition[0] instanceof kolmafia.Item) return itemOrItemsBallsMacroPredicate(condition);
        return `(${condition.map(entry => Macro.makeBALLSPredicate(entry)).join(" || ")})`;
      } else if (condition instanceof kolmafia.Effect) {
        return `haseffect ${condition.id}`;
      } else if (condition instanceof kolmafia.Skill) {
        return condition.combat ? `hasskill ${skillBallsMacroName(condition)}` : `knowsskill ${condition.id}`;
      } else if (condition instanceof kolmafia.Item) {
        if (!condition.combat) {
          throw new InvalidMacroError(`Item ${condition} cannot be made a valid BALLS predicate (it is not combat-usable)`);
        }
        return `hascombatitem ${itemOrItemsBallsMacroName(condition)}`;
      } else if (condition instanceof kolmafia.Location) {
        var snarfblat = condition.id;
        if (snarfblat < 1) {
          throw new InvalidMacroError(`Location ${condition} cannot be made a valid BALLS predicate (it has no location id)`);
        }
        return `snarfblat ${snarfblat}`;
      } else if (condition instanceof kolmafia.Class) {
        if (condition.id > 6) {
          throw new InvalidMacroError(`Class ${condition} cannot be made a valid BALLS predicate (it is not a standard class)`);
        }
        return condition.toString().replaceAll(" ", "").toLowerCase();
      } else if (condition instanceof kolmafia.Stat) {
        return `${condition.toString().toLowerCase()}class`;
      } else if (condition instanceof kolmafia.Phylum) {
        return `monsterphylum ${condition}`;
      } else if (condition instanceof kolmafia.Element) {
        return `monsterelement ${condition}`;
      } else if (["indoor", "outdoor", "underground", "underwater", "none"].includes(condition)) {
        return `environment ${condition}`;
      }
      return condition;
    }
  }, {
    key: "if_",
    value: function if_(condition, ifTrue, ifFalse) {
      return new this().if_(condition, ifTrue, ifFalse);
    }
  }, {
    key: "ifNot",
    value: function ifNot(condition, ifTrue, ifFalse) {
      return new this().ifNot(condition, ifTrue, ifFalse);
    }
  }, {
    key: "while_",
    value: function while_(condition, contents) {
      return new this().while_(condition, contents);
    }
  }, {
    key: "externalIf",
    value: function externalIf(condition, ifTrue, ifFalse) {
      return new this().externalIf(condition, ifTrue, ifFalse);
    }
  }, {
    key: "skill",
    value: function skill() {
      var _this3;
      return (_this3 = new this()).skill.apply(_this3, arguments);
    }
  }, {
    key: "trySkill",
    value: function trySkill() {
      var _this4;
      return (_this4 = new this()).trySkill.apply(_this4, arguments);
    }
  }, {
    key: "trySkillRepeat",
    value: function trySkillRepeat() {
      var _this5;
      return (_this5 = new this()).trySkillRepeat.apply(_this5, arguments);
    }
  }, {
    key: "item",
    value: function item() {
      var _this6;
      return (_this6 = new this()).item.apply(_this6, arguments);
    }
  }, {
    key: "itemQueue",
    value: function itemQueue(items, condition) {
      var single = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      return new this().itemQueue(items, condition, single);
    }
  }, {
    key: "tryItem",
    value: function tryItem() {
      var _this7;
      return (_this7 = new this()).tryItem.apply(_this7, arguments);
    }
  }, {
    key: "funkslingItem",
    value: function funkslingItem() {
      var _this8;
      return (_this8 = new this()).funkslingItem.apply(_this8, arguments);
    }
  }, {
    key: "tryFunkslingItem",
    value: function tryFunkslingItem() {
      var _this9;
      return (_this9 = new this()).tryFunkslingItem.apply(_this9, arguments);
    }
  }, {
    key: "attack",
    value: function attack() {
      return new this().attack();
    }
  }, {
    key: "jiggle",
    value: function jiggle() {
      return new this().jiggle();
    }
  }, {
    key: "ifHolidayWanderer",
    value: function ifHolidayWanderer(macro) {
      return new this().ifHolidayWanderer(macro);
    }
  }, {
    key: "ifNotHolidayWanderer",
    value: function ifNotHolidayWanderer(macro) {
      return new this().ifNotHolidayWanderer(macro);
    }
  }, {
    key: "beginif",
    value: function beginif(condition, ifTrue) {
      return new this().beginif(condition, ifTrue);
    }
  }]);
}();
/**
 * Adventure in a location and handle all combats with a given macro.
 * To use this function you will need to create a consult script that runs Macro.load().submit() and a CCS that calls that consult script.
 * See examples/consult.ts for an example.
 *
 * @category Combat
 * @param loc Location to adventure in.
 * @param macro Macro to execute.
 */
_defineProperty(Macro$1, "SAVED_MACRO_PROPERTY", "libram_savedMacro");
_defineProperty(Macro$1, "cachedMacroIds", new Map());
_defineProperty(Macro$1, "cachedAutoAttacks", new Map());
var StrictMacro = /*#__PURE__*/function (_Macro2) {
  function StrictMacro() {
    _classCallCheck(this, StrictMacro);
    return _callSuper(this, StrictMacro, arguments);
  }
  _inherits(StrictMacro, _Macro2);
  return _createClass(StrictMacro, [{
    key: "skill",
    value:
    /**
     * Add one or more skill cast steps to the macro.
     *
     * @param skills Skills to cast.
     * @returns {StrictMacro} This object itself.
     */
    function skill() {
      for (var _len8 = arguments.length, skills = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
        skills[_key8] = arguments[_key8];
      }
      return _superPropGet(StrictMacro, "skill", this, 3)(skills);
    }
    /**
     * Create a new macro with one or more skill cast steps.
     *
     * @param skills Skills to cast.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "item",
    value:
    /**
     * Add one or more item steps to the macro.
     *
     * @param items Items to use. Pass a tuple [item1, item2] to funksling.
     * @returns {StrictMacro} This object itself.
     */
    function item() {
      for (var _len9 = arguments.length, items = new Array(_len9), _key9 = 0; _key9 < _len9; _key9++) {
        items[_key9] = arguments[_key9];
      }
      return _superPropGet(StrictMacro, "item", this, 3)(items);
    }
    /**
     * Create a new macro with one or more item steps.
     *
     * @param items Items to use. Pass a tuple [item1, item2] to funksling.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "trySkill",
    value:
    /**
     * Add one or more skill cast steps to the macro, where each step checks if you have the skill first.
     *
     * @param skills Skills to try casting.
     * @returns {StrictMacro} This object itself.
     */
    function trySkill() {
      for (var _len0 = arguments.length, skills = new Array(_len0), _key0 = 0; _key0 < _len0; _key0++) {
        skills[_key0] = arguments[_key0];
      }
      return _superPropGet(StrictMacro, "trySkill", this, 3)(skills);
    }
    /**
     * Create a new macro with one or more skill cast steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try casting.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "tryItem",
    value:
    /**
     * Add one or more item steps to the macro, where each step checks to see if you have the item first.
     *
     * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
     * @returns {StrictMacro} This object itself.
     */
    function tryItem() {
      for (var _len1 = arguments.length, items = new Array(_len1), _key1 = 0; _key1 < _len1; _key1++) {
        items[_key1] = arguments[_key1];
      }
      return _superPropGet(StrictMacro, "tryItem", this, 3)(items);
    }
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first.
     *
     * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "funkslingItem",
    value:
    /**
     * Add one or more item steps to the macro, and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {StrictMacro} This object itself.
     */
    function funkslingItem() {
      for (var _len10 = arguments.length, items = new Array(_len10), _key10 = 0; _key10 < _len10; _key10++) {
        items[_key10] = arguments[_key10];
      }
      return _superPropGet(StrictMacro, "funkslingItem", this, 3)(items);
    }
    /**
     * Create a new macro with one or more item steps, and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "tryFunkslingItem",
    value:
    /**
     * Add one or more item steps to the macro, where each step checks to see if you have the item first,
     * and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {StrictMacro} This object itself.
     */
    function tryFunkslingItem() {
      for (var _len11 = arguments.length, items = new Array(_len11), _key11 = 0; _key11 < _len11; _key11++) {
        items[_key11] = arguments[_key11];
      }
      return _superPropGet(StrictMacro, "tryFunkslingItem", this, 3)(items);
    }
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first,
     * and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {StrictMacro} This object itself.
     */
  }, {
    key: "trySkillRepeat",
    value:
    /**
     * Add one or more skill-cast-and-repeat steps to the macro, where each step checks if you have the skill first.
     *
     * @param skills Skills to try repeatedly casting.
     * @returns {StrictMacro} This object itself.
     */
    function trySkillRepeat() {
      for (var _len12 = arguments.length, skills = new Array(_len12), _key12 = 0; _key12 < _len12; _key12++) {
        skills[_key12] = arguments[_key12];
      }
      return _superPropGet(StrictMacro, "trySkillRepeat", this, 3)(skills);
    }
    /**
     * Create a new macro with one or more skill-cast-and-repeat steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try repeatedly casting.
     * @returns {StrictMacro} This object itself.
     */
  }], [{
    key: "skill",
    value: function skill() {
      var _this0;
      return (_this0 = new this()).skill.apply(_this0, arguments);
    }
  }, {
    key: "item",
    value: function item() {
      var _this1;
      return (_this1 = new this()).item.apply(_this1, arguments);
    }
  }, {
    key: "trySkill",
    value: function trySkill() {
      var _this10;
      return (_this10 = new this()).trySkill.apply(_this10, arguments);
    }
  }, {
    key: "tryItem",
    value: function tryItem() {
      var _this11;
      return (_this11 = new this()).tryItem.apply(_this11, arguments);
    }
  }, {
    key: "funkslingItem",
    value: function funkslingItem() {
      var _this12;
      return (_this12 = new this()).funkslingItem.apply(_this12, arguments);
    }
  }, {
    key: "tryFunkslingItem",
    value: function tryFunkslingItem() {
      var _this13;
      return (_this13 = new this()).tryFunkslingItem.apply(_this13, arguments);
    }
  }, {
    key: "trySkillRepeat",
    value: function trySkillRepeat() {
      var _this14;
      return (_this14 = new this()).trySkillRepeat.apply(_this14, arguments);
    }
  }]);
}(Macro$1);
var MacroIfBlock = /*#__PURE__*/function () {
  function MacroIfBlock(macro, condition, ifTrue) {
    _classCallCheck(this, MacroIfBlock);
    _defineProperty(this, "root", void 0);
    _defineProperty(this, "components", []);
    _defineProperty(this, "baseClass", void 0);
    this.root = macro;
    this.baseClass = this.root.constructor;
    this.append(this.baseClass.if_(condition, ifTrue));
    this.components.pop(); // Remove "endif";
  }
  return _createClass(MacroIfBlock, [{
    key: "append",
    value: function append() {
      var _this$components2;
      for (var _len13 = arguments.length, components = new Array(_len13), _key13 = 0; _key13 < _len13; _key13++) {
        components[_key13] = arguments[_key13];
      }
      _callSpread((_this$components2 = this.components).push, _this$components2, _toConsumableArray(components.flatMap(component => component instanceof Macro$1 ? component.components : component)));
      return this;
    }
    /**
     * Append an elif statement to this if block.
     * @param condition The condition for the elif statement.
     * @param macro The macro within the elif statement.
     * @returns This same MacroIfBlock; call endif() or else() to return to your macro.
     */
  }, {
    key: "elseIf",
    value: function elseIf(condition, macro) {
      return this.append(`elif ${this.baseClass.makeBALLSPredicate(condition)}`, macro);
    }
    /**
     * End the elif block, and return to your initial macro.
     * @returns The macro that started this elif block, with all steps appended and the `if` statement closed.
     */
  }, {
    key: "endif",
    value: function endif() {
      var _this$root;
      return _callSpread((_this$root = this.root).step, _this$root, _toConsumableArray(this.components)).step("endif");
    }
    /**
     * End your elif block with a final `else`, and return to your initial macro.
     * @param macro The macro to pass into the `else` block.
     * @returns The macro that started this elif block, with all steps appended and the `if` statement closed.
     */
  }, {
    key: "else",
    value: function _else(macro) {
      return this.append("else", macro).endif();
    }
  }]);
}();

function toMaximizerName(_ref) {
  var name = _ref.name,
    id = _ref.id;
  return name.includes(";") ? `¶${id}` : name;
}
/**
 * Merges a partial set of maximizer options onto a full set maximizer options. We merge via overriding for all boolean properties and for onlySlot, and concat all other array properties.
 *
 * @param defaultOptions MaximizeOptions to use as a "base."
 * @param addendums Options to attempt to merge onto defaultOptions.
 * @returns Merged maximizer options
 */
function mergeMaximizeOptions(defaultOptions, addendums) {
  return {
    updateOnFamiliarChange: addendums.updateOnFamiliarChange ?? defaultOptions.updateOnFamiliarChange,
    updateOnCanEquipChanged: addendums.updateOnCanEquipChanged ?? defaultOptions.updateOnCanEquipChanged,
    updateOnLocationChange: addendums.updateOnLocationChange ?? defaultOptions.updateOnLocationChange,
    useOutfitCaching: addendums.useOutfitCaching ?? defaultOptions.useOutfitCaching,
    forceEquip: [].concat(_toConsumableArray(defaultOptions.forceEquip), _toConsumableArray(addendums.forceEquip ?? [])),
    preventEquip: [].concat(_toConsumableArray(defaultOptions.preventEquip), _toConsumableArray(addendums.preventEquip ?? [])).filter(item => {
      var _addendums$forceEquip;
      return !defaultOptions.forceEquip.includes(item) && !((_addendums$forceEquip = addendums.forceEquip) !== null && _addendums$forceEquip !== void 0 && _addendums$forceEquip.includes(item));
    }),
    bonusEquip: new Map([].concat(_toConsumableArray(defaultOptions.bonusEquip), _toConsumableArray(addendums.bonusEquip ?? []))),
    onlySlot: addendums.onlySlot ?? defaultOptions.onlySlot,
    preventSlot: [].concat(_toConsumableArray(defaultOptions.preventSlot), _toConsumableArray(addendums.preventSlot ?? [])),
    forceUpdate: addendums.forceUpdate ?? defaultOptions.forceUpdate,
    modes: _objectSpread2(_objectSpread2({}, defaultOptions.modes), addendums.modes ?? {})
  };
}
var defaultMaximizeOptions = {
  updateOnFamiliarChange: true,
  updateOnCanEquipChanged: true,
  updateOnLocationChange: false,
  useOutfitCaching: true,
  forceEquip: [],
  preventEquip: [],
  bonusEquip: new Map(),
  onlySlot: [],
  preventSlot: [],
  forceUpdate: false,
  modes: {}
};
/**
 *
 * @param options Default options for each maximizer run.
 * @param options.updateOnFamiliarChange Re-run the maximizer if familiar has changed. Default true.
 * @param options.updateOnCanEquipChanged Re-run the maximizer if stats have changed what can be equipped. Default true.
 * @param options.forceEquip Equipment to force-equip ("equip X").
 * @param options.preventEquip Equipment to prevent equipping ("-equip X").
 * @param options.bonusEquip Equipment to apply a bonus to ("200 bonus X").
 */
function setDefaultMaximizeOptions(options) {
  Object.assign(defaultMaximizeOptions, options);
}
var modeableCommands$1 = ["backupcamera", "umbrella", "snowsuit", "edpiece", "retrocape", "parka", "jillcandle"];
var modeableItems = {
  backupcamera: $item`backup camera`,
  umbrella: $item`unbreakable umbrella`,
  snowsuit: $item`Snow Suit`,
  edpiece: $item`The Crown of Ed the Undying`,
  retrocape: $item`unwrapped knock-off retro superhero cape`,
  parka: $item`Jurassic Parka`,
  jillcandle: $item`LED candle`
};
var modeableState = {
  backupcamera: () => kolmafia.getProperty("backupCameraMode"),
  umbrella: () => kolmafia.getProperty("umbrellaState"),
  snowsuit: () => kolmafia.getProperty("snowsuit"),
  edpiece: () => kolmafia.getProperty("edPiece"),
  retrocape: () => kolmafia.getProperty("retroCapeSuperhero") + " " + kolmafia.getProperty("retroCapeWashingInstructions"),
  parka: () => kolmafia.getProperty("parkaMode"),
  jillcandle: () => kolmafia.getProperty("ledCandleMode")
};
/**
 * Get set of current modes for modeables
 *
 * @returns Set of modes
 */
function getCurrentModes$1() {
  var modes = {};
  var _iterator = _createForOfIteratorHelper(modeableCommands$1),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var key = _step.value;
      if (kolmafia.haveEquipped(modeableItems[key])) {
        modes[key] = modeableState[key]();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return modes;
}
/**
 * Apply set of modes
 *
 * @param modes Modes to apply
 */
function applyModes(modes) {
  var _iterator2 = _createForOfIteratorHelper(modeableCommands$1),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var command = _step2.value;
      if (kolmafia.haveEquipped(modeableItems[command]) && modes[command] !== undefined) {
        if (modeableState[command]() !== modes[command]) {
          kolmafia.cliExecute(command + " " + modes[command]);
        }
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
// Subset of slots that are valid for caching.
var cachedSlots = $slots`hat, weapon, off-hand, back, shirt, pants, acc1, acc2, acc3, familiar`;
var CacheEntry = /*#__PURE__*/_createClass(function CacheEntry(equipment, rider, familiar, canEquipItemCount, modes) {
  _classCallCheck(this, CacheEntry);
  _defineProperty(this, "equipment", void 0);
  _defineProperty(this, "rider", void 0);
  _defineProperty(this, "familiar", void 0);
  _defineProperty(this, "canEquipItemCount", void 0);
  _defineProperty(this, "modes", void 0);
  this.equipment = equipment;
  this.rider = rider;
  this.familiar = familiar;
  this.canEquipItemCount = canEquipItemCount;
  this.modes = modes;
});
var _outfitSlots = /*#__PURE__*/new WeakMap();
var _useHistory = /*#__PURE__*/new WeakMap();
var _maxSize = /*#__PURE__*/new WeakMap();
var OutfitLRUCache = /*#__PURE__*/function () {
  function OutfitLRUCache(maxSize) {
    _classCallCheck(this, OutfitLRUCache);
    // Current outfits allocated
    _classPrivateFieldInitSpec(this, _outfitSlots, []);
    // Array of indices into #outfitSlots in order of use. Most recent at the front.
    _classPrivateFieldInitSpec(this, _useHistory, []);
    _classPrivateFieldInitSpec(this, _maxSize, void 0);
    _classPrivateFieldSet2(_maxSize, this, maxSize);
  }
  return _createClass(OutfitLRUCache, [{
    key: "checkConsistent",
    value: function checkConsistent() {
      if (_classPrivateFieldGet2(_useHistory, this).length !== _classPrivateFieldGet2(_outfitSlots, this).length || !_toConsumableArray(_classPrivateFieldGet2(_useHistory, this)).sort().every((value, index) => value === index)) {
        throw new Error("Outfit cache consistency failed.");
      }
    }
  }, {
    key: "promote",
    value: function promote(index) {
      _classPrivateFieldSet2(_useHistory, this, [index].concat(_toConsumableArray(_classPrivateFieldGet2(_useHistory, this).filter(i => i !== index))));
      this.checkConsistent();
    }
  }, {
    key: "get",
    value: function get(key) {
      var index = _classPrivateFieldGet2(_outfitSlots, this).indexOf(key);
      if (index < 0) return undefined;
      this.promote(index);
      return `${OutfitLRUCache.OUTFIT_PREFIX} ${index}`;
    }
  }, {
    key: "insert",
    value: function insert(key) {
      var lastUseIndex = undefined;
      if (_classPrivateFieldGet2(_outfitSlots, this).length >= _classPrivateFieldGet2(_maxSize, this)) {
        lastUseIndex = _classPrivateFieldGet2(_useHistory, this).pop();
        if (lastUseIndex === undefined) {
          throw new Error("Outfit cache consistency failed.");
        }
        _classPrivateFieldGet2(_useHistory, this).splice(0, 0, lastUseIndex);
        _classPrivateFieldGet2(_outfitSlots, this)[lastUseIndex] = key;
        this.checkConsistent();
        return `${OutfitLRUCache.OUTFIT_PREFIX} ${lastUseIndex}`;
      } else {
        var index = _classPrivateFieldGet2(_outfitSlots, this).push(key) - 1;
        _classPrivateFieldGet2(_useHistory, this).splice(0, 0, index);
        this.checkConsistent();
        return `${OutfitLRUCache.OUTFIT_PREFIX} ${index}`;
      }
    }
  }, {
    key: "clear",
    value: function clear() {
      _classPrivateFieldSet2(_outfitSlots, this, []);
      _classPrivateFieldSet2(_useHistory, this, []);
    }
  }]);
}();
/**
 * Save current equipment as KoL-native outfit.
 *
 * @param name Name of new outfit.
 */
_defineProperty(OutfitLRUCache, "OUTFIT_PREFIX", "Script Outfit");
function saveOutfit(name) {
  kolmafia.cliExecute(`outfit save ${name}`);
}
// Objective cache entries.
var cachedObjectives = {};
// Outfit cache entries. Keep 6 by default to avoid cluttering list.
var outfitCache = new OutfitLRUCache(6);
// Cache to prevent rescanning all items unnecessarily
var cachedStats = [0, 0, 0];
var cachedCanEquipItemCount = 0;
/**
 * Count the number of unique items that can be equipped.
 *
 * @returns The count of unique items.
 */
function canEquipItemCount() {
  var stats = $stats`Muscle, Mysticality, Moxie`.map(stat => Math.min(kolmafia.myBasestat(stat), 300));
  if (stats.every((value, index) => value === cachedStats[index])) {
    return cachedCanEquipItemCount;
  }
  cachedStats = stats;
  cachedCanEquipItemCount = kolmafia.Item.all().filter(item => kolmafia.canEquip(item)).length;
  return cachedCanEquipItemCount;
}
/**
 * Checks the objective cache for a valid entry.
 *
 * @param cacheKey The cache key to check.
 * @param options Set of maximizer options
 * @returns A valid CacheEntry or null.
 */
function checkCache(cacheKey, options) {
  var entry = cachedObjectives[cacheKey];
  if (!entry) {
    return null;
  }
  if (options.updateOnFamiliarChange && kolmafia.myFamiliar() !== entry.familiar) {
    logger.warning("Equipment found in maximize cache but familiar is different.");
    return null;
  }
  if (options.updateOnCanEquipChanged && entry.canEquipItemCount !== canEquipItemCount()) {
    logger.warning("Equipment found in maximize cache but equippable item list is out of date.");
    return null;
  }
  return entry;
}
/**
 * Applies equipment that was found in the cache.
 *
 * @param entry The CacheEntry to apply
 * @param options Set of maximizer options
 */
function applyCached(entry, options) {
  var outfitName = options.useOutfitCaching ? outfitCache.get(entry) : undefined;
  if (outfitName) {
    if (!kolmafia.isWearingOutfit(outfitName)) {
      kolmafia.outfit(outfitName);
    }
    var familiarEquip = entry.equipment.get($slot`familiar`);
    if (familiarEquip) kolmafia.equip($slot`familiar`, familiarEquip);
  } else {
    var _iterator3 = _createForOfIteratorHelper(entry.equipment),
      _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
        var _step3$value = _slicedToArray(_step3.value, 2),
          slot = _step3$value[0],
          item = _step3$value[1];
        if (kolmafia.equippedItem(slot) !== item && kolmafia.availableAmount(item) > 0) {
          kolmafia.equip(slot, item);
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (verifyCached(entry) && options.useOutfitCaching) {
      var _outfitName = outfitCache.insert(entry);
      logger.info(`Saving equipment to outfit ${_outfitName}.`);
      saveOutfit(_outfitName);
    }
  }
  if (kolmafia.equippedAmount($item`Crown of Thrones`) > 0 && entry.rider.get($item`Crown of Thrones`)) {
    kolmafia.enthroneFamiliar(entry.rider.get($item`Crown of Thrones`) || $familiar.none);
  }
  if (kolmafia.equippedAmount($item`Buddy Bjorn`) > 0 && entry.rider.get($item`Buddy Bjorn`)) {
    kolmafia.bjornifyFamiliar(entry.rider.get($item`Buddy Bjorn`) || $familiar.none);
  }
  applyModes(_objectSpread2(_objectSpread2({}, entry.modes), options.modes));
}
var slotStructure = [$slots`hat`, $slots`back`, $slots`shirt`, $slots`weapon, off-hand`, $slots`pants`, $slots`acc1, acc2, acc3`, $slots`familiar`];
/**
 * Verifies that a CacheEntry was applied successfully.
 *
 * @param entry The CacheEntry to verify
 * @param warn Whether to warn if the cache could not be applied
 * @returns If all desired equipment was appliedn in the correct slots.
 */
function verifyCached(entry) {
  var warn = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  var success = true;
  var _iterator4 = _createForOfIteratorHelper(slotStructure),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var slotGroup = _step4.value;
      var desiredSlots = slotGroup.map(slot => [slot, entry.equipment.get(slot) ?? null]).filter(_ref2 => {
        var _ref3 = _slicedToArray(_ref2, 2),
          item = _ref3[1];
        return item !== null;
      });
      var desiredSet = desiredSlots.map(_ref4 => {
        var _ref5 = _slicedToArray(_ref4, 2),
          item = _ref5[1];
        return item;
      });
      var equippedSet = desiredSlots.map(_ref6 => {
        var _ref7 = _slicedToArray(_ref6, 1),
          slot = _ref7[0];
        return kolmafia.equippedItem(slot);
      });
      if (!setEqual(desiredSet, equippedSet)) {
        if (warn) {
          logger.warning(`Failed to apply cached ${desiredSet.join(", ")} in ${slotGroup.join(", ")}.`);
        }
        success = false;
      }
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  if (kolmafia.equippedAmount($item`Crown of Thrones`) > 0 && entry.rider.get($item`Crown of Thrones`)) {
    if (entry.rider.get($item`Crown of Thrones`) !== kolmafia.myEnthronedFamiliar()) {
      if (warn) {
        logger.warning(`Failed to apply ${entry.rider.get($item`Crown of Thrones`)} in ${$item`Crown of Thrones`}.`);
      }
      success = false;
    }
  }
  if (kolmafia.equippedAmount($item`Buddy Bjorn`) > 0 && entry.rider.get($item`Buddy Bjorn`)) {
    if (entry.rider.get($item`Buddy Bjorn`) !== kolmafia.myBjornedFamiliar()) {
      if (warn) {
        logger.warning(`Failed to apply${entry.rider.get($item`Buddy Bjorn`)} in ${$item`Buddy Bjorn`}.`);
      }
      success = false;
    }
  }
  return success;
}
/**
 * Save current equipment to the objective cache.
 *
 * @param cacheKey The cache key to save.
 * @param options Set of maximizer options
 */
function saveCached(cacheKey, options) {
  var equipment = new Map();
  var rider = new Map();
  var _iterator5 = _createForOfIteratorHelper(cachedSlots),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var _slot2 = _step5.value;
      equipment.set(_slot2, kolmafia.equippedItem(_slot2));
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  if (kolmafia.equippedAmount($item`card sleeve`) > 0) {
    equipment.set($slot`card-sleeve`, kolmafia.equippedItem($slot`card-sleeve`));
  }
  if (kolmafia.equippedAmount($item`Crown of Thrones`) > 0) {
    rider.set($item`Crown of Thrones`, kolmafia.myEnthronedFamiliar());
  }
  if (kolmafia.equippedAmount($item`Buddy Bjorn`) > 0) {
    rider.set($item`Buddy Bjorn`, kolmafia.myBjornedFamiliar());
  }
  if (options.preventSlot && options.preventSlot.length > 0) {
    var _iterator6 = _createForOfIteratorHelper(options.preventSlot),
      _step6;
    try {
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
        var slot = _step6.value;
        equipment.delete(slot);
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
    if (options.preventSlot.includes($slot`buddy-bjorn`)) {
      rider.delete($item`Buddy Bjorn`);
    }
    if (options.preventSlot.includes($slot`crown-of-thrones`)) {
      rider.delete($item`Crown of Thrones`);
    }
  }
  if (options.onlySlot && options.onlySlot.length > 0) {
    var _iterator7 = _createForOfIteratorHelper(kolmafia.Slot.all()),
      _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
        var _slot = _step7.value;
        if (!options.onlySlot.includes(_slot)) {
          equipment.delete(_slot);
        }
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    if (!options.onlySlot.includes($slot`buddy-bjorn`)) {
      rider.delete($item`Buddy Bjorn`);
    }
    if (!options.onlySlot.includes($slot`crown-of-thrones`)) {
      rider.delete($item`Crown of Thrones`);
    }
  }
  var entry = new CacheEntry(equipment, rider, kolmafia.myFamiliar(), canEquipItemCount(), _objectSpread2(_objectSpread2({}, getCurrentModes$1()), options.modes));
  cachedObjectives[cacheKey] = entry;
  if (options.useOutfitCaching) {
    var outfitName = outfitCache.insert(entry);
    logger.info(`Saving equipment to outfit ${outfitName}.`);
    saveOutfit(outfitName);
  }
}
/**
 * Run the maximizer, but only if the objective and certain pieces of game state haven't changed since it was last run.
 *
 * @param objectives Objectives to maximize for.
 * @param options Options for this run of the maximizer.
 * @param options.updateOnFamiliarChange Re-run the maximizer if familiar has changed. Default true.
 * @param options.updateOnCanEquipChanged Re-run the maximizer if stats have changed what can be equipped. Default true.
 * @param options.forceEquip Equipment to force-equip ("equip X").
 * @param options.preventEquip Equipment to prevent equipping ("-equip X").
 * @param options.bonusEquip Equipment to apply a bonus to ("200 bonus X").
 * @returns Whether the maximize call succeeded.
 */
function maximizeCached(objectives) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var fullOptions = mergeMaximizeOptions(defaultMaximizeOptions, options);
  var forceEquip = fullOptions.forceEquip,
    preventEquip = fullOptions.preventEquip,
    bonusEquip = fullOptions.bonusEquip,
    onlySlot = fullOptions.onlySlot,
    preventSlot = fullOptions.preventSlot,
    forceUpdate = fullOptions.forceUpdate;
  // Sort each group in objective to ensure consistent ordering in string
  var objective = _toConsumableArray(new Set([].concat(_toConsumableArray(objectives.sort()), _toConsumableArray(forceEquip.map(item => `"equip ${toMaximizerName(item)}"`).sort()), _toConsumableArray(preventEquip.map(item => `-"equip ${toMaximizerName(item)}"`).sort()), _toConsumableArray(onlySlot.map(slot => `${slot}`).sort()), _toConsumableArray(preventSlot.map(slot => `-${slot}`).sort()), _toConsumableArray(Array.from(bonusEquip.entries()).filter(_ref8 => {
    var _ref9 = _slicedToArray(_ref8, 2),
      bonus = _ref9[1];
    return bonus !== 0;
  }).map(_ref0 => {
    var _ref1 = _slicedToArray(_ref0, 2),
      item = _ref1[0],
      bonus = _ref1[1];
    return `${Math.round(bonus * 100) / 100} "bonus ${toMaximizerName(item)}"`;
  }).sort())))).join(", ");
  // Items equipped in slots not touched by the maximizer must be in the cache key
  var untouchedSlots = cachedSlots.filter(slot => preventSlot.includes(slot) || onlySlot.length > 0 && !onlySlot.includes(slot));
  var cacheKey = [objective].concat(_toConsumableArray(untouchedSlots.map(slot => `${slot}:${kolmafia.equippedItem(slot)}`).sort()), [have$a($effect`Offhand Remarkable`), options.updateOnLocationChange && kolmafia.myLocation()]).join("; ");
  var cacheEntry = checkCache(cacheKey, fullOptions);
  if (cacheEntry && !forceUpdate) {
    if (verifyCached(cacheEntry, false)) return true;
    logger.info("Equipment found in maximize cache, equipping...");
    applyCached(cacheEntry, fullOptions);
    if (verifyCached(cacheEntry)) {
      logger.info(`Equipped cached ${cacheKey}`);
      return true;
    }
    logger.warning("Maximize cache application failed, maximizing...");
  }
  var result = kolmafia.maximize(objective, false);
  saveCached(cacheKey, fullOptions);
  return result;
}
function mergeOptionalOptions(optionsA, optionsB) {
  for (var _len = arguments.length, keys = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
    keys[_key - 2] = arguments[_key];
  }
  return keys.reduce((current, key) => _objectSpread2(_objectSpread2({}, current), (optionsA[key] || optionsB[key]) === undefined ? {} : {
    [key]: optionsA[key] || optionsB[key]
  }), {});
}
var _maximizeParameters = /*#__PURE__*/new WeakMap();
var _maximizeOptions = /*#__PURE__*/new WeakMap();
var Requirement = /*#__PURE__*/function () {
  /**
   * A convenient way of combining maximization parameters and options
   *
   * @param maximizeParameters Parameters you're attempting to maximize
   * @param maximizeOptions Object potentially containing forceEquips, bonusEquips, preventEquips, and preventSlots
   */
  function Requirement(maximizeParameters, maximizeOptions) {
    _classCallCheck(this, Requirement);
    _classPrivateFieldInitSpec(this, _maximizeParameters, void 0);
    _classPrivateFieldInitSpec(this, _maximizeOptions, void 0);
    _classPrivateFieldSet2(_maximizeParameters, this, maximizeParameters);
    _classPrivateFieldSet2(_maximizeOptions, this, maximizeOptions);
  }
  return _createClass(Requirement, [{
    key: "maximizeParameters",
    get: function get() {
      return _classPrivateFieldGet2(_maximizeParameters, this);
    }
  }, {
    key: "maximizeOptions",
    get: function get() {
      return _classPrivateFieldGet2(_maximizeOptions, this);
    }
    /**
     * Merges two requirements, concanating relevant arrays. Typically used in static form.
     *
     * @param other Requirement to merge with.
     * @returns A new merged Requirement
     */
  }, {
    key: "merge",
    value: function merge(other) {
      var _optionsA$bonusEquip, _optionsB$bonusEquip;
      var optionsA = this.maximizeOptions;
      var optionsB = other.maximizeOptions;
      var optionalBooleans = mergeOptionalOptions(optionsA, optionsB, "updateOnFamiliarChange", "updateOnCanEquipChanged", "updateOnLocationChange", "forceUpdate");
      return new Requirement([].concat(_toConsumableArray(this.maximizeParameters), _toConsumableArray(other.maximizeParameters)), _objectSpread2(_objectSpread2({}, optionalBooleans), {}, {
        forceEquip: [].concat(_toConsumableArray(optionsA.forceEquip ?? []), _toConsumableArray(other.maximizeOptions.forceEquip ?? [])).filter(x => {
          var _other$maximizeOption;
          return !((_other$maximizeOption = other.maximizeOptions.preventEquip) !== null && _other$maximizeOption !== void 0 && _other$maximizeOption.includes(x));
        }),
        preventEquip: [].concat(_toConsumableArray(optionsA.preventEquip ?? []), _toConsumableArray(other.maximizeOptions.preventEquip ?? [])).filter(x => {
          var _other$maximizeOption2;
          return !((_other$maximizeOption2 = other.maximizeOptions.forceEquip) !== null && _other$maximizeOption2 !== void 0 && _other$maximizeOption2.includes(x));
        }),
        bonusEquip: new Map([].concat(_toConsumableArray(((_optionsA$bonusEquip = optionsA.bonusEquip) === null || _optionsA$bonusEquip === void 0 ? void 0 : _optionsA$bonusEquip.entries()) ?? []), _toConsumableArray(((_optionsB$bonusEquip = optionsB.bonusEquip) === null || _optionsB$bonusEquip === void 0 ? void 0 : _optionsB$bonusEquip.entries()) ?? []))),
        onlySlot: [].concat(_toConsumableArray(optionsA.onlySlot ?? []), _toConsumableArray(optionsB.onlySlot ?? [])),
        preventSlot: [].concat(_toConsumableArray(optionsA.preventSlot ?? []), _toConsumableArray(optionsB.preventSlot ?? []))
      }));
    }
    /**
     * Merges a set of requirements together, starting with an empty requirement.
     *
     * @param allRequirements Requirements to merge
     * @returns Merged requirements
     */
  }, {
    key: "maximize",
    value:
    /**
     * Runs maximizeCached, using the maximizeParameters and maximizeOptions contained by this requirement.
     *
     * @returns Whether the maximize call succeeded.
     */
    function maximize() {
      return maximizeCached(this.maximizeParameters, this.maximizeOptions);
    }
    /**
     * Merges requirements, and then runs maximizeCached on the combined requirement.
     *
     * @param requirements Requirements to maximize on
     */
  }], [{
    key: "merge",
    value: function merge(allRequirements) {
      return allRequirements.reduce((x, y) => x.merge(y), new Requirement([], {}));
    }
  }, {
    key: "maximize",
    value: function maximize() {
      for (var _len2 = arguments.length, requirements = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        requirements[_key2] = arguments[_key2];
      }
      Requirement.merge(requirements).maximize();
    }
  }]);
}();

var ridingFamiliars = [{
  familiar: $familiar`Puck Man`,
  drops: $items`yellow pixel`,
  probability: 0.25,
  dropPredicate: () => get$1("_yellowPixelDropsCrown") < 25
}, {
  familiar: $familiar`Ms. Puck Man`,
  drops: $items`yellow pixel`,
  probability: 0.25,
  dropPredicate: () => get$1("_yellowPixelDropsCrown") < 25
}, {
  familiar: $familiar`Grimstone Golem`,
  drops: $items`grimstone mask`,
  probability: 0.5,
  dropPredicate: () => get$1("_grimstoneMaskDropsCrown") < 1
}, {
  familiar: $familiar`Knob Goblin Organ Grinder`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Happy Medium`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Garbage Fire`,
  drops: $items`burning newspaper`,
  probability: 0.5,
  dropPredicate: () => get$1("_garbageFireDropsCrown") < 3
}, {
  familiar: $familiar`Machine Elf`,
  drops: $items`abstraction: sensation, abstraction: thought, abstraction: action, abstraction: category, abstraction: perception, abstraction: purpose`,
  probability: 0.2,
  dropPredicate: () => get$1("_abstractionDropsCrown") < 25
}, {
  familiar: $familiar`Trick-or-Treating Tot`,
  drops: $items`hoarded candy wad`,
  probability: 0.5,
  dropPredicate: () => get$1("_hoardedCandyDropsCrown") < 3
}, {
  familiar: $familiar`Warbear Drone`,
  drops: $items`warbear whosit`,
  probability: 1 / 4.5
}, {
  familiar: $familiar`Li'l Xenomorph`,
  drops: $items`lunar isotope`,
  probability: 0.05
}, {
  familiar: $familiar`Pottery Barn Owl`,
  drops: $items`volcanic ash`,
  probability: 0.1
}, {
  familiar: $familiar`Grim Brother`,
  drops: $items`grim fairy tale`,
  probability: 1,
  dropPredicate: () => get$1("_grimFairyTaleDropsCrown") < 2
}, {
  familiar: $familiar`Optimistic Candle`,
  drops: $items`glob of melted wax`,
  probability: 1,
  dropPredicate: () => get$1("_optimisticCandleDropsCrown") < 3
}, {
  familiar: $familiar`Adventurous Spelunker`,
  drops: $items`teflon ore, velcro ore, vinyl ore, cardboard ore, styrofoam ore, bubblewrap ore`,
  probability: 1,
  dropPredicate: () => get$1("_oreDropsCrown") < 6
}, {
  familiar: $familiar`Twitching Space Critter`,
  drops: $items`space beast fur`,
  probability: 1,
  dropPredicate: () => get$1("_spaceFurDropsCrown") < 1
}, {
  familiar: $familiar`Party Mouse`,
  drops: 50,
  probability: 0.05
}, {
  familiar: $familiar`Yule Hound`,
  drops: $items`candy cane`,
  probability: 1
}, {
  familiar: $familiar`Gluttonous Green Ghost`,
  drops: $items`bean burrito, enchanted bean burrito, jumping bean burrito`,
  probability: 1
}, {
  familiar: $familiar`Reassembled Blackbird`,
  drops: $items`blackberry`,
  probability: 1
}, {
  familiar: $familiar`Reconstituted Crow`,
  drops: $items`blackberry`,
  probability: 1
}, {
  familiar: $familiar`Hunchbacked Minion`,
  drops: new Map([[$item`disembodied brain`, 0.02], [$item`skeleton bone`, 0.98]]),
  probability: 1
}, {
  familiar: $familiar`Reanimated Reanimator`,
  drops: $items`hot wing, broken skull`,
  probability: 1
}, {
  familiar: $familiar`Attention-Deficit Demon`,
  drops: $items`chorizo brownies, white chocolate and tomato pizza, carob chunk noodles`,
  probability: 1
}, {
  familiar: $familiar`Piano Cat`,
  drops: $items`beertini, papaya slung, salty slug, tomato daiquiri`,
  probability: 1
}, {
  familiar: $familiar`Golden Monkey`,
  drops: $items`gold nuggets`,
  probability: 0.5
}, {
  familiar: $familiar`Robot Reindeer`,
  drops: $items`candy cane, eggnog, fruitcake, gingerbread bugbear`,
  probability: 0.3
}, {
  familiar: $familiar`Stocking Mimic`,
  drops: $items`Angry Farmer candy, Cold Hots candy, Rock Pops, Tasty Fun Good rice candy, Wint-O-Fresh mint`,
  probability: 0.3
}, {
  familiar: $familiar`BRICKO chick`,
  drops: $items`BRICKO brick`,
  probability: 1
}, {
  familiar: $familiar`Cotton Candy Carnie`,
  drops: $items`cotton candy pinch`,
  probability: 1
}, {
  familiar: $familiar`Untamed Turtle`,
  drops: $items`snailmail bits, turtlemail bits, turtle wax`,
  probability: 0.35
}, {
  familiar: $familiar`Astral Badger`,
  drops: $items`spooky mushroom, Knob mushroom, Knoll mushroom`,
  probability: 1
}, {
  familiar: $familiar`Green Pixie`,
  drops: $items`bottle of tequila`,
  probability: 0.2
}, {
  familiar: $familiar`Angry Goat`,
  drops: $items`goat cheese pizza`,
  probability: 1
}, {
  familiar: $familiar`Adorable Seal Larva`,
  drops: $items`stench nuggets, spooky nuggets, hot nuggets, cold nuggets, sleaze nuggets`,
  probability: 0.35
}, {
  familiar: $familiar`Ancient Yuletide Troll`,
  drops: $items`candy cane, eggnog, fruitcake, gingerbread bugbear`,
  probability: 0.3
}, {
  familiar: $familiar`Sweet Nutcracker`,
  drops: $items`candy cane, eggnog, fruitcake, gingerbread bugbear`,
  probability: 0.3
}, {
  familiar: $familiar`Casagnova Gnome`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Coffee Pixie`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Dancing Frog`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Grouper Groupie`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Hand Turkey`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Hippo Ballerina`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Jitterbug`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Leprechaun`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Obtuse Angel`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Psychedelic Bear`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Robortender`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Ghost of Crimbo Commerce`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Hobo Monkey`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Rockin' Robin`,
  drops: 60,
  probability: 1
}, {
  familiar: $familiar`Feral Kobold`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Oily Woim`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Cat Burglar`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Misshapen Animal Skeleton`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Gelatinous Cubeling`,
  drops: 0,
  probability: 0
}, {
  familiar: $familiar`Frozen Gravy Fairy`,
  drops: $items`cold nuggets`,
  probability: 1
}, {
  familiar: $familiar`Stinky Gravy Fairy`,
  drops: $items`stench nuggets`,
  probability: 1
}, {
  familiar: $familiar`Sleazy Gravy Fairy`,
  drops: $items`sleaze nuggets`,
  probability: 1
}, {
  familiar: $familiar`Spooky Gravy Fairy`,
  drops: $items`spooky nuggets`,
  probability: 1
}, {
  familiar: $familiar`Mini Kiwi`,
  drops: $items`mini kiwi`,
  probability: 0.08
}, {
  familiar: $familiar`Flaming Gravy Fairy`,
  // drops a hot nugget every combat, 5 of which can be used to make a hot wad
  drops: $items`hot nuggets`,
  probability: 1
}, {
  familiar: $familiar`Hobo in Sheep's Clothing`,
  drops: $items`green pixel`,
  probability: 0.03
}, {
  familiar: $familiar`Piranha Plant`,
  drops: $items`green pixel`,
  probability: 1
}, {
  familiar: $familiar`He-Boulder`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Mini-Adventurer`,
  drops: 60,
  probability: 1
}, {
  familiar: $familiar`Nanorhino`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Spirit Hobo`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Temporal Riftlet`,
  drops: 30,
  probability: 1
}, {
  familiar: $familiar`Wereturtle`,
  drops: 30,
  probability: 1
}
// {
//   familiar: $familiar`Cocoabo`,
//   drops: $items`white chocolate chips`,
//   probability: "spade me",
// },
// {
//   familiar: $familiar`Crimbo Elf`,
//   drops: $items`candy cane, Cold Hots candy, Wint-O-Fresh mint`,
//   probability: "spade me",
// },
// {
//   familiar: $familiar`Cookbookbat`,
//   drops: $items`bowl of cottage cheese, flat dough, magicalness-in-a-can, spices, strawberry, wad of dough`,
//   probability: "spade me",
// },
];
var FULL_RIDING_LIST = [].concat(_toConsumableArray(ridingFamiliars), _toConsumableArray(kolmafia.Familiar.all().filter(f => !ridingFamiliars.some(_ref => {
  var familiar = _ref.familiar;
  return familiar === f;
})).map(familiar => ({
  familiar,
  drops: 0,
  probability: 1
}))));
/**
 * Value a specified familiar Crown rider
 *
 * @param rider Familiar to value
 * @param modifierValueFunction Value of the extra modifiers the familiar provides,
 * @param dropsValueFunction Value to assign the drops of the familiar gives
 * @param ignoreLimitedDrops Whether to ignore drops that are daily or otherwise limited
 * @returns Rider value (in meat)
 */
function valueRider(rider, modifierValueFunction, dropsValueFunction) {
  var ignoreLimitedDrops = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
  var dropValue = !rider.dropPredicate || rider.dropPredicate() && !ignoreLimitedDrops ? rider.probability * (typeof rider.drops === "number" ? rider.drops : dropsValueFunction(rider.drops)) : 0;
  var modifierValue = modifierValueFunction(rider.familiar);
  return dropValue + modifierValue;
}
var riderModes = new Map();
var DEFAULTS = {
  modifierValueFunction: () => 0,
  dropsValueFunction: () => 0,
  ignoreLimitedDrops: false,
  excludeCurrentFamiliar: true
};
/**
 * Creates a rider mode for this session
 *
 * @param name Rider mode name
 * @param details An object consisting of various settings for the RiderMode:
 * @param details.modifierValueFunction Function to value a familiar itself, often using modifiers,
 * @param details.dropsValueFunction Function to value the drops of a familiar, which are stored as an `Item[]` or `Map<Item, number>`
 * @param details.ignoreLimitedDrops Whether to ignore daily or otherwise limited drops
 * @param details.excludeCurrentFamiliar Whether to exclude the active familiar supplied to `pickRider`
 * @returns Map of all rider modes created this session, including the one that was just made
 */
function createRiderMode(name, details) {
  return riderModes.set(name, _objectSpread2(_objectSpread2({}, DEFAULTS), details));
}
var riderLists = new Map();
/**
 * Pick a rider
 *
 * @param mode Mode by which to select possible riders
 * @param activeFamiliar Familiar to exclude when the mode excludes the active familiar; defaults to the player's current familiar
 * @returns Picked familiar rider or null if no rider could be selected
 */
function pickRider(mode) {
  var activeFamiliar = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : kolmafia.myFamiliar();
  var modeData = riderModes.get(mode);
  if (!modeData) return null;
  var modifierValueFunction = modeData.modifierValueFunction,
    dropsValueFunction = modeData.dropsValueFunction,
    ignoreLimitedDrops = modeData.ignoreLimitedDrops,
    excludeCurrentFamiliar = modeData.excludeCurrentFamiliar;
  if (!riderLists.has(mode)) {
    riderLists.set(mode, FULL_RIDING_LIST.filter(_ref2 => {
      var familiar = _ref2.familiar;
      return have$a(familiar);
    }).map(rider => _objectSpread2(_objectSpread2({}, rider), {}, {
      value: valueRider(rider, modifierValueFunction, dropsValueFunction, ignoreLimitedDrops)
    })).sort((_ref3, _ref4) => {
      var a = _ref3.value;
      var b = _ref4.value;
      return b - a;
    }));
  }
  var list = riderLists.get(mode);
  if (list) {
    var riderToReturn = list.find(_ref5 => {
      var dropPredicate = _ref5.dropPredicate,
        familiar = _ref5.familiar;
      return ((dropPredicate === null || dropPredicate === void 0 ? void 0 : dropPredicate()) ?? true) && (!excludeCurrentFamiliar || activeFamiliar !== familiar);
    });
    return riderToReturn ?? null;
  }
  return null;
}

var Copier = /*#__PURE__*/_createClass(function Copier(couldCopy, prepare, canCopy, copiedMonster, fightCopy) {
  _classCallCheck(this, Copier);
  _defineProperty(this, "couldCopy", void 0);
  _defineProperty(this, "prepare", void 0);
  _defineProperty(this, "canCopy", void 0);
  _defineProperty(this, "copiedMonster", void 0);
  _defineProperty(this, "fightCopy", null);
  this.couldCopy = couldCopy;
  this.prepare = prepare;
  this.canCopy = canCopy;
  this.copiedMonster = copiedMonster;
  if (fightCopy) this.fightCopy = fightCopy;
});

/**
 * @returns Whether we `have` the Crimbo Shrub in our terrarium
 */
function have$9() {
  return have$a($familiar`Crimbo Shrub`);
}
var Toppers = {
  Muscle: 1,
  Mysticality: 2,
  Moxie: 3
};
var Lights = {
  "Prismatic Damage": 1,
  "Hot Damage": 2,
  "Cold Damage": 3,
  "Stench Damage": 4,
  "Spooky Damage": 5,
  "Sleaze Damage": 6
};
var Garland = {
  "HP Regen": 1,
  "PvP Fights": 2,
  Blocking: 3
};
var Gifts = {
  "Yellow Ray": 1,
  "Red Ray": 2,
  Gifts: 3
};
var Prefs = {
  Muscle: "Muscle",
  Mysticality: "Mysticality",
  Moxie: "Moxie",
  Prismatic: "Prismatic Damage",
  Hot: "Hot Damage",
  Cold: "Cold Damage",
  Stench: "Stench Damage",
  Spooky: "Spooky Damage",
  Sleaze: "Sleaze Damage",
  HP: "HP Regen",
  PvP: "PvP Fights",
  blocking: "Blocking",
  yellow: "Yellow Ray",
  meat: "Red Ray",
  gifts: "Gifts"
};
/**
 * Internal function used to check whether decour perfectly matches what we want
 *
 * @param topper Topper to check for
 * @param lights Lights to check for
 * @param garland Garland to check for
 * @param gifts Gifts to check for
 * @returns Whether every single decour matches what we expect
 */
function isDecoratedWith(topper, lights, garland, gifts) {
  var decorations = [get$1("shrubTopper"), get$1("shrubLights"), get$1("shrubGarland"), get$1("shrubGifts")].map(x => Prefs[x]);
  return [topper, lights, garland, gifts].every((x, i) => x === decorations[i]);
}
/**
 * Decorates our Crimbo Shrub with the chosen decour, if able
 *
 * @param topper The shrub Topper to select
 * @param lights The shrub Lights to select
 * @param garland The shrub Garland to select
 * @param gifts The shrub Gifts to select
 * @returns Whether the shrub's decour perfectly matches the given decour
 */
function decorate(topper, lights, garland, gifts) {
  if (!have$9()) return false;
  if (get$1("_shrubDecorated")) return isDecoratedWith(topper, lights, garland, gifts);
  if (!have$a($item`box of old Crimbo decorations`)) {
    kolmafia.useFamiliar($familiar`Crimbo Shrub`);
  }
  directlyUse($item`box of old Crimbo decorations`);
  kolmafia.visitUrl(`choice.php?whichchoice=999&pwd=&option=1&topper=${Toppers[topper]}&lights=${Lights[lights]}&garland=${Garland[garland]}&gift=${Gifts[gifts]}`);
  return isDecoratedWith(topper, lights, garland, gifts);
}

/**
 * @returns Whether or not you can currently access Gingerbread City
 */
function available$1() {
  return (get$1("gingerbreadCityAvailable") || get$1("_gingerbreadCityToday")) && turns() < availableTurns();
}
function turns() {
  return get$1("_gingerbreadCityTurns") + (get$1("_gingerbreadClockAdvanced") ? 5 : 0);
}
function availableTurns() {
  return 20 + (get$1("gingerExtraAdventures") ? 10 : 0);
}
/**
 * @returns The number of Gingerbread encounters until it's Midnight in the city; this may be negative if the time has passed
 */
function minutesToMidnight() {
  return 19 - turns();
}
/**
 * @returns The number of Gingerbread encounters until it's Noon in the city; this may be negative if the time has passed
 */
function minutesToNoon() {
  return 9 - turns();
}
var LOCATIONS = Object.freeze($locations`Gingerbread Civic Center, Gingerbread Train Station, Gingerbread Industrial Zone, Gingerbread Upscale Retail District, Gingerbread Sewers`);
new Map([[$location`Gingerbread Train Station`, 1204], [$location`Gingerbread Civic Center`, 1202], [$location`Gingerbread Industrial Zone`, 1206], [$location`Gingerbread Upscale Retail District`, 1208]]);
new Map([[$location`Gingerbread Train Station`, 1205], [$location`Gingerbread Civic Center`, 1203], [$location`Gingerbread Industrial Zone`, 1207], [$location`Gingerbread Upscale Retail District`, 1209]]);

/**
 * Returns Infinity for counters that do not exist, and otherwise returns the duration of the counter
 *
 * @param counter The name of the counter in question
 * @returns Infinity if the counter does not exist; otherwise returns the duration of the counter
 */
function get(counter) {
  var value = kolmafia.getCounter(counter);
  // getCounter returns -1 for counters that don't exist, but it also returns -1 for counters whose value is -1
  if (value === -1) {
    // if we have a counter with value -1, we check to see if that counter exists via getCounters()
    // We return null if it doesn't exist
    return kolmafia.getCounters(counter, -1, -1).trim() === "" ? Infinity : -1;
  }
  return value;
}

var item$6 = $item`Source terminal`;
/**
 * @returns Is the terminal currently installed & available in our campground?
 */
function have$8() {
  return haveInCampground(item$6);
}
/**
 * Buffs that can be acquired from Enhance
 *
 * - Items: +30% Item Drop
 * - Meat: +60% Meat Drop
 * - Init: +50% Initiative
 * - Critical: +10% chance of Critical Hit, +10% chance of Spell Critical Hit
 * - Damage: +5 Prismatic Damage
 * - Substats: +3 Stats Per Fight
 */
({
  Items: $effect`items.enh`,
  Meat: $effect`meat.enh`,
  Init: $effect`init.enh`,
  Critical: $effect`critical.enh`,
  Damage: $effect`damage.enh`,
  Substats: $effect`substats.enh`
});
/**
 * Rollover buffs that can be acquired from Enquiry
 */
({
  /** +5 Familiar Weight */
  Familiar: $effect`familiar.enq`,
  /** +25 ML */
  Monsters: $effect`monsters.enq`,
  /** +5 Prismatic Resistance */
  Protect: $effect`protect.enq`,
  /** +100% Muscle, +100% Mysticality, +100% Moxie */
  Stats: $effect`stats.enq`
});
/**
 * Skills that can be acquired from Enhance
 */
var Skills = {
  /** Collect Source essence from enemies once per combat */
  Extract: $skill`Extract`,
  /** Stagger and create a wandering monster 1-3 times per day */
  Digitize: $skill`Digitize`,
  /** Stagger and deal 25% of enemy HP in damage once per combat */
  Compress: $skill`Compress`,
  /** Double monster's HP, attack, defence, attacks per round and item drops once per fight and once per day (five in The Source) */
  Duplicate: $skill`Duplicate`,
  /** Causes government agent/Source Agent wanderer next turn once per combat and three times per day */
  Portscan: $skill`Portscan`,
  /** Increase Max MP by 100% and recover 1000 MP once per combat with a 30 turn cooldown */
  Turbo: $skill`Turbo`
};
/**
 * Make a skill available.
 * The Source Terminal can give the player access to two skills at any time
 *
 * @param skills Skill or 2-tuple of Skills to learn
 * @see Skills
 * @returns Whether our current skills match the ones we asked for
 */
function educate(skills) {
  var skillsArray = Array.isArray(skills) ? skills.slice(0, 2) : [skills];
  if (arrayEquals(skillsArray, getSkills())) return true;
  var _iterator = _createForOfIteratorHelper(skillsArray),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var skill = _step.value;
      if (!Object.values(Skills).includes(skill)) return false;
      kolmafia.cliExecute(`terminal educate ${skill.name.toLowerCase()}.edu`);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return true;
}
/**
 * @returns The Skills currently available from Source Terminal
 */
function getSkills() {
  return ["sourceTerminalEducate1", "sourceTerminalEducate2"].map(p => get$1(p)).filter(Boolean).map(s => kolmafia.Skill.get(s.slice(0, -4)));
}
/**
 * @param skills A Skill or 2-tuple of Skills to check if we currently have active
 * @returns Whether the input agrees with our current skills
 */
function isCurrentSkill(skills) {
  var currentSkills = getSkills();
  var skillsArray = Array.isArray(skills) ? skills.slice(0, 2) : [skills];
  return skillsArray.every(skill => currentSkills.includes(skill));
}
/**
 * Items that can be generated by the Source Terminal
 */
new Map([[$item`browser cookie`, "food.ext"], [$item`hacked gibson`, "booze.ext"], [$item`Source shades`, "goggles.ext"], [$item`Source terminal GRAM chip`, "gram.ext"], [$item`Source terminal PRAM chip`, "pram.ext"], [$item`Source terminal SPAM chip`, "spam.ext"], [$item`Source terminal CRAM chip`, "cram.ext"], [$item`Source terminal DRAM chip`, "dram.ext"], [$item`Source terminal TRAM chip`, "tram.ext"], [$item`software bug`, "familiar.ext"]]);
/**
 * @returns chips currently installed to player's Source Terminal
 */
function getChips() {
  return get$1("sourceTerminalChips").split(",");
}
/**
 * @returns number of times digitize was cast today
 */
function getDigitizeUses() {
  return get$1("_sourceTerminalDigitizeUses");
}
/**
 * @returns Monster that is currently digitized, else `null`
 */
function getDigitizeMonster() {
  return get$1("_sourceTerminalDigitizeMonster");
}
/**
 * @returns number of digitized monsters encountered since it was last cast
 */
function getDigitizeMonsterCount() {
  return get$1("_sourceTerminalDigitizeMonsterCount");
}
/**
 * @returns maximum number of digitizes player can cast
 */
function getMaximumDigitizeUses() {
  var chips = getChips();
  return 1 + (chips.includes("TRAM") ? 1 : 0) + (chips.includes("TRIGRAM") ? 1 : 0);
}
/**
 * @returns the current day's number of remaining digitize uses
 */
function getDigitizeUsesRemaining() {
  return getMaximumDigitizeUses() - getDigitizeUses();
}
/**
 * @returns whether the player could theoretically cast Digitize
 */
function couldDigitize() {
  return getDigitizeUses() < getMaximumDigitizeUses();
}
/**
 * Sets Digitize to be one of our skills if it currently isn't
 *
 * @returns Whether we expect that Digitize is one of our active skills now
 */
function prepareDigitize() {
  if (!isCurrentSkill(Skills.Digitize)) {
    return educate(Skills.Digitize);
  }
  return true;
}
/**
 * Determines whether the player can cast Digitize immediately
 * This only considers whether the player has learned the skill
 * and has sufficient daily casts remaining, not whether they have sufficient MP
 *
 * @returns Whether the player can currently cast digitize, ignoring the MP cost but accounting for other factors
 */
function canDigitize() {
  return couldDigitize() && getSkills().includes(Skills.Digitize);
}
new Copier(() => couldDigitize(), () => prepareDigitize(), () => canDigitize(), () => getDigitizeMonster());
/**
 * @returns number of times duplicate was cast today
 */
function getDuplicateUses() {
  return get$1("_sourceTerminalDuplicateUses");
}
/**
 * @returns maximum number of times duplicate can be used
 */
function maximumDuplicateUses() {
  return kolmafia.myPath() === kolmafia.Path.get("The Source") ? 5 : 1;
}
/**
 * @returns number of remaining times duplicate can be used today
 */
function duplicateUsesRemaining() {
  return maximumDuplicateUses() - getDuplicateUses();
}

/**
 * The Robortender itself
 */
$familiar`Robortender`;
new Map([[$phylum`Bug`, $item`pickled grasshopper`],
// bottle of anís
[$phylum`Constellation`, kolmafia.Item.get(9348)], [$phylum`Demon`, $item`bottle of novelty hot sauce`], [$phylum`Elemental`, $item`elemental sugarcube`], [$phylum`Elf`, $item`peppermint sprig`], [$phylum`Fish`, $item`bottle of clam juice`], [$phylum`Goblin`, $item`cocktail mushroom`], [$phylum`Hippy`, $item`shot of granola liqueur`], [$phylum`Hobo`, $item`can of cherry-flavored sterno`], [$phylum`Horror`, $item`lump of black ichor`], [$phylum`Humanoid`, $item`bottle of gregnadigne`],
// bottle of Crème de Fugu
[$phylum`Mer-kin`, kolmafia.Item.get(9358)], [$phylum`Orc`, $item`baby oil shooter`], [$phylum`Penguin`, $item`fish head`], [$phylum`Pirate`, $item`limepatch`], [$phylum`Plant`, $item`pile of dirt`], [$phylum`Slime`, $item`slime shooter`], [$phylum`Weird`, $item`imaginary lemon`]]);
var minorDrinks = $items`literal grasshopper, double entendre, Phlegethon, Siberian sunrise, mentholated wine, low tide martini, shroomtini, morning dew, whiskey squeeze, great old fashioned, Gnomish sagngria, vodka stinger, extremely slippery nipple, piscatini, Churchill, soilzerac, London frog, nothingtini`;
var majorDrinks = $items`eighth plague, single entendre, reverse Tantalus, elemental caipiroska, Feliz Navidad, Bloody Nora, moreltini, hell in a bucket, Newark, R'lyeh, Gnollish sangria, vodka barracuda, Mysterious Island iced tea, drive-by shooting, gunner's daughter, dirt julep, Simepore slime, Phil Collins`;
var drinks = [].concat(_toConsumableArray(minorDrinks), _toConsumableArray(majorDrinks));
/**
 * @returns An array consisting of the drinks you've fed your robortender today.
 */
function currentDrinks() {
  var pref = get$1("_roboDrinks");
  if (!pref) return [];
  return pref.split(",").filter(x => x.trim()).map(name => kolmafia.toItem(name)).filter(drink => drinks.includes(drink));
}

var item$5 = $item`SongBoom™ BoomBox`;
/**
 * @returns Whether we `have` the SongBoom™ BoomBox
 */
function have$7() {
  return have$a(item$5);
}
var keywords = {
  "Eye of the Giger": "spooky",
  "Food Vibrations": "food",
  "Remainin' Alive": "dr",
  "These Fists Were Made for Punchin'": "damage",
  "Total Eclipse of Your Meat": "meat"
};
var songBoomSongs = new Set(Object.keys(keywords));
/**
 * @returns The `SongBoomSong` you currently have active; `null` if none is active at this time
 */
function song() {
  var stored = get$1("boomBoxSong");
  return songBoomSongs.has(stored) ? stored : null;
}
/**
 * @returns Song changes left today.
 */
function songChangesLeft() {
  return get$1("_boomBoxSongsLeft");
}
/**
 * Change the song. Throws an error if unable.
 *
 * @param newSong Song to change to.
 * @returns Whether we successfully changed the song; `false` thus means that this was already our current song.
 */
function setSong(newSong) {
  if (song() !== newSong) {
    if (songChangesLeft() === 0) throw new Error("Out of song changes!");
    kolmafia.cliExecute(`boombox ${keywords[newSong] }`);
    return true;
  } else {
    return false;
  }
}

var item$4 = $item`Guzzlr tablet`;
/**
 * Determines whether you `have` Guzzlr
 *
 * @returns Whether you `have` Guzzlr
 */
function have$6() {
  return have$a(item$4);
}
/**
 * Internal function used to navigate the Guzzlr interface
 *
 * @param option Choice option to select
 */
function useTabletWithChoice(option) {
  withChoice(1412, option, () => kolmafia.use(1, item$4));
}
/**
 * Determines whether you currently have an active Guzzlr quest
 *
 * @returns Whether you currently have an active Guzzlr quest
 */
function isQuestActive() {
  return get$1("questGuzzlr") !== "unstarted";
}
/**
 * Determines total number of Platinum deliveries completed
 *
 * @returns Platinum deliveries completed overall
 */
function getPlatinum() {
  return get$1("guzzlrPlatinumDeliveries");
}
/**
 * Determines the number of Platinum deliveries completed today
 *
 * @returns Platinum deliveries completed today
 */
function getPlatinumToday() {
  return get$1("_guzzlrPlatinumDeliveries");
}
/**
 * Determines whether you are currently eligible to do a Platinum delivery
 *
 * @returns Whether you are currently eligible to do a Platinum delivery
 */
function canPlatinum() {
  return !isQuestActive() && getGold() >= 5 && getPlatinumToday() < 1;
}
/**
 * Determines whether you have fully unlocked the Platinum delivery bonuses (done >= 30)
 *
 * @returns Whether you have fully unlocked the Platinum delivery enchantment bonuses
 */
function haveFullPlatinumBonus() {
  return getPlatinum() >= 30;
}
/**
 * Accepts a Platinum delivery
 *
 * @returns Whether we succeeded in this endeavor
 */
function acceptPlatinum() {
  if (!canPlatinum()) return false;
  useTabletWithChoice(4);
  return true;
}
/**
 * Determines total number of Gold deliveries completed
 *
 * @returns Gold deliveries completed overall
 */
function getGold() {
  return get$1("guzzlrGoldDeliveries");
}
/**
 * Determines the number of Gold deliveries completed today
 *
 * @returns Gold deliveries completed today
 */
function getGoldToday() {
  return get$1("_guzzlrGoldDeliveries");
}
/**
 * Determines whether you are currently eligible to do a Gold delivery
 *
 * @returns Whether you are currently eligible to do a Gold delivery
 */
function canGold() {
  return !isQuestActive() && getBronze() >= 5 && getGoldToday() < 3;
}
/**
 * Determines whether you have fully unlocked the Gold delivery bonuses (done >= 150)
 *
 * @returns Whether you have fully unlocked the Gold delivery enchantment bonuses
 */
function haveFullGoldBonus() {
  return getGold() >= 150;
}
/**
 * Accepts a Gold delivery
 *
 * @returns Whether we succeeded in this endeavor
 */
function acceptGold() {
  if (!canGold()) return false;
  useTabletWithChoice(3);
  return true;
}
/**
 * Determines total number of Bronze deliveries completed
 *
 * @returns Bronze deliveries completed overall
 */
function getBronze() {
  return get$1("guzzlrBronzeDeliveries");
}
/**
 * Determines whether you have fully unlocked the Bronze delivery bonuses (done >= 196)
 *
 * @returns Whether you have fully unlocked the Bronze delivery enchantment bonuses
 */
function haveFullBronzeBonus() {
  return getBronze() >= 196;
}
/**
 * Accepts a Bronze delivery
 *
 * @returns Whether we succeeded in this endeavor
 */
function acceptBronze() {
  if (isQuestActive()) return false;
  useTabletWithChoice(2);
  return true;
}
/**
 * Determines whether we can abandon the current Guzzlr quest
 *
 * @returns Whether we are able to abandon our current Guzzlr quest
 */
function canAbandon() {
  return isQuestActive() && !get$1("_guzzlrQuestAbandoned");
}
/**
 * Abandons Guzzlr quest
 *
 * @returns `false` if we were unable to abandon a quest; `true` otherwise
 */
function abandon() {
  if (!canAbandon()) return false;
  kolmafia.visitUrl("inventory.php?tap=guzzlr", false);
  kolmafia.runChoice(1);
  kolmafia.runChoice(5);
  return true;
}
/**
 * Determines the target location for your current Guzzlr quest
 *
 * @returns The current target location for your Guzzlr quest, if it exists
 */
function getLocation$1() {
  return get$1("guzzlrQuestLocation");
}
/**
 * Determines the tier of your current Guzzlr quest
 *
 * @returns The tier of your current Guzzlr quest; `null` if there is no active quest
 */
function getTier() {
  var tier = get$1("guzzlrQuestTier");
  return tier === "" ? null : tier;
}
/**
 * Determines the current booze item you need to deliver for your current Guzzlr quest
 *
 * @returns The booze item associated with your Guzzlr quest if it exists; `null` otherwise
 */
function getBooze() {
  return get$1("guzzlrQuestBooze");
}
/**
 * List of the platinum cocktails
 */
$items`Buttery Boy, Steamboat, Ghiaccio Colada, Nog-on-the-Cob, Sourfinger`;
var ingredientToPlatinumCocktail = new Map([[$item`miniature boiler`, $item`Steamboat`], [$item`cold wad`, $item`Ghiaccio Colada`], [$item`robin's egg`, $item`Nog-on-the-Cob`], [$item`mangled finger`, $item`Sourfinger`], [$item`Dish of Clarified Butter`, $item`Buttery Boy`]]);
invertMap(ingredientToPlatinumCocktail);
/**
 * Determines the cheapest Platinum cocktail to obtain or produce
 *
 * @param freeCraft Defaults to `true`; if set to `false`, will count the price of any turns spent cocktailcrafting
 * @returns The expected price of the cheapest Platinum cocktail to obtain or produce
 */
function getCheapestPlatinumCocktail() {
  var freeCraft = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
  if (freeCraft) {
    return maxBy(Array.from(ingredientToPlatinumCocktail), ingredientAndCocktail => _callSpread(Math.min, Math, _toConsumableArray(ingredientAndCocktail.map(item => kolmafia.mallPrice(item)))), true)[1];
  } else {
    return maxBy(Array.from(ingredientToPlatinumCocktail), _ref => {
      var _ref2 = _slicedToArray(_ref, 2),
        cocktail = _ref2[1];
      return kolmafia.mallPrice(cocktail);
    })[1];
  }
}
/**
 * Calculates the expected Guzzlrbuck reward for completing your current Guzzlr quest
 *
 * @param usePants Whether or not we should account for Guzzlr pants in our calculation
 * @returns The expected Guzzlrbuck reward of our current Guzzlr quest
 */
function expectedReward() {
  var usePants = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  switch (getTier()) {
    case "platinum":
      // 20-25
      return 22.5 + (usePants ? 5 : 0);
    case "gold":
      // 5-7
      return 6 + (usePants ? 3 : 0);
    case "bronze":
      // 2-4
      return 3 + (usePants ? 3 : 0);
    default:
      return 0;
  }
}

var orb = kolmafia.Item.get("miniature crystal ball");
/**
 * Determines whether you `have` the Miniature Crystal Ball
 *
 * @returns Whether you `have` the Miniature Crystal Ball
 */
function have$5() {
  return kolmafia.availableAmount(orb) > 0;
}
/**
 * @returns A map keyed by locations and whose values are monsters, representing all active orb predictions
 */
function getPrediction() {
  return new Map(multiSplit("crystalBallPredictions", "|", ":", [Number, kolmafia.toLocation, kolmafia.toMonster]).map(_ref => {
    var _ref2 = _slicedToArray(_ref, 3),
      location = _ref2[1],
      monster = _ref2[2];
    return [location, monster];
  }));
}
var getLastPondered = () => `${kolmafia.myTotalTurnsSpent()};${kolmafia.totalTurnsPlayed()};${get$1("lastAdventure")}`;
var lastPondered = "";
/**
 * Ponders your orb (if it is able to do so safely) and then returns a Map keyed by location consisting of extant predictions
 *
 * @returns A map of all predictions currently active in an adventurer's miniature crystal ball, after visiting the "ponder" URL to refresh them.
 */
function ponder() {
  if (!have$5()) return new Map();
  if (lastPondered !== getLastPondered()) {
    if (canVisitUrl()) {
      logger.debug("Now pondering Crystal Ball.");
      kolmafia.visitUrl("inventory.php?ponder=1", false);
      lastPondered = getLastPondered();
    } else {
      logger.debug("Failed to ponder Crystall Ball.");
    }
  }
  return getPrediction();
}

var item$3 = kolmafia.Item.get("autumn-aton");
/**
 * Is the autumn-aton currently in your inventory, available to deploy?
 *
 * @returns The whether the autumn-aton is currently available for deployment
 */
function available() {
  return kolmafia.availableAmount(item$3) > 0;
}
/**
 * Internal function used to parse the fallbot's choice adventure to determine which zones are currently available
 *
 * @param html The pagetext of the fallbot's choice adventure
 * @returns The locations currently available to send the fallbot to
 */
function checkLocations(html) {
  return kolmafia.xpath(html, '//select[@name="heythereprogrammer"]//option[position()>1]/@value').map(id => kolmafia.toLocation(Number(id)));
}
/**
 * @returns The current location the autumn-aton is questing in; null if it is not on a quest.
 */
function currentlyIn() {
  return get$1("autumnatonQuestLocation");
}
function validateLocation(list, location) {
  return list.some(loc => loc.id === location.id);
}
/**
 * Deploy the autumn-aton to a location of your choosing.
 *
 * @param target A location to send the autumn-aton to, or a prioritized list of locations to send it to, or a function to pick which location to send it to.
 * @param upgrade Should we apply any upgrades we see available?
 * @returns Where we ended up sending the autumn-aton; null if we didn't send it off.
 */
function sendTo(target) {
  var upgrade = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  if (!available()) return null;
  var pageHtml = directlyUse(item$3);
  if (upgrade && kolmafia.availableChoiceOptions()[1]) kolmafia.runChoice(1);
  var locationsAvailable = checkLocations(pageHtml);
  var location = target instanceof kolmafia.Location ? target : Array.isArray(target) ? target.find(l => validateLocation(locationsAvailable, l)) : target(locationsAvailable);
  if (!location) return null;
  if (!validateLocation(locationsAvailable, location)) return null;
  if (!kolmafia.handlingChoice()) directlyUse(item$3);
  kolmafia.runChoice(2, `heythereprogrammer=${location.id}`);
  if (kolmafia.handlingChoice()) kolmafia.visitUrl("main.php");
  return location;
}
/**
 * The mafia names for the autumn-aton upgrades
 */
var possibleUpgrades = ["leftarm1", "leftleg1", "rightarm1", "rightleg1", "base_blackhat", "cowcatcher", "periscope", "radardish", "dualexhaust"];
/**
 * @returns An array containing the upgrades that you currently have on your autumn-aton.
 */
function currentUpgrades() {
  return get$1("autumnatonUpgrades").split(",");
}
/**
 * @returns The number of turns remaining in your current autumn-aton quest. This number may be negative for any number of reasons.
 */
function turnsLeft() {
  return get$1("autumnatonQuestTurn") - kolmafia.totalTurnsPlayed();
}
/**
 * @returns The number of leg-upgrades your autumn-aton has installed
 */
function legs() {
  return currentUpgrades().filter(u => u.includes("leg")).length;
}
/**
 * @returns The number of turns we expect your next autumn-aton quest to take.
 */
function turnsForQuest() {
  return 11 * Math.max(1, get$1("_autumnatonQuests") - legs());
}
/**
 * @returns The current visual acuity level of your autumn-aton as determined by the current upgrade-state.
 */
function visualAcuity() {
  var visualUpgrades = ["periscope", "radardish"];
  return 1 + currentUpgrades().filter(u => visualUpgrades.includes(u)).length;
}
/**
 * @returns The number of items from a zone we expect the autumn-aton to steal based on the current upgrade-state. It may not succeed in stealing every item it can.
 */
function zoneItems() {
  return 3 + currentUpgrades().filter(u => u.includes("arm")).length;
}
/**
 * @returns The number of seasonal items we expect the autumn-aton to return with given its current upgrade-state.
 */
function seasonalItems() {
  return currentUpgrades().includes("cowcatcher") ? 2 : 1;
}
var difficulties = ["low", "mid", "high"];
var UNIQUES = {
  outdoor: {
    low: {
      index: 4,
      item: $item`autumn leaf`
    },
    mid: {
      index: 2,
      item: $item`autumn debris shield`
    },
    high: {
      index: 6,
      item: $item`autumn leaf pendant`
    }
  },
  indoor: {
    low: {
      index: 0,
      item: $item`AutumnFest ale`
    },
    mid: {
      index: 3,
      item: $item`autumn-spice donut`
    },
    high: {
      index: 7,
      item: $item`autumn breeze`
    }
  },
  underground: {
    low: {
      index: 1,
      item: $item`autumn sweater-weather sweater`
    },
    mid: {
      index: 5,
      item: $item`autumn dollar`
    },
    high: {
      index: 8,
      item: $item`autumn years wisdom`
    }
  }
};
/**
 * Determines and returns the upgrade and item drop associated with the given location
 *
 * @param location The location to check the expected autumn-aton-unique drops of
 * @returns `null` if the location has no upgrade or drop; otherwise, the upgrade and the autumn-aton item associated with that item
 */
function getUniques(location) {
  var env = location.environment;
  var difficulty = location.difficultyLevel;
  if (arrayContains(env, ["outdoor", "indoor", "underground"]) && arrayContains(difficulty, difficulties)) {
    var _UNIQUES$env$difficul = UNIQUES[env][difficulty],
      index = _UNIQUES$env$difficul.index,
      _item = _UNIQUES$env$difficul.item;
    return {
      upgrade: possibleUpgrades[index],
      item: _item
    };
  }
  return null;
}

var locket = $item`combat lover's locket`;
/**
 * @returns Whether you `have` the Combat Lover's Locket
 */
function have$4() {
  return have$a(locket);
}
/**
 * Parses getLocketMonsters and returns the collection of all Monsters as an Array.
 *
 * @returns An array consisting of all Monsters you can hypothetically fight, regardless of whether they've been fought today.
 */
function unlockedLocketMonsters() {
  return Object.entries(kolmafia.getLocketMonsters()).map(_ref5 => {
    var _ref6 = _slicedToArray(_ref5, 1),
      name = _ref6[0];
    return kolmafia.toMonster(name);
  });
}
function parseLocketProperty() {
  return get$1("_locketMonstersFought").split(",").filter(id => id.trim().length > 0);
}
/**
 * Determines how many reminisces remain by parsing the _locketMonstersFought property.
 *
 * @returns The number of reminisces a player has available; 0 if they lack the Locket.
 */
function reminiscesLeft() {
  return have$4() ? clamp(3 - parseLocketProperty().length, 0, 3) : 0;
}

kolmafia.toItem("June cleaver");
/**
 * Determines the number of times today you can skip a june cleaver choice
 *
 * @returns The number of additional times you can select option 4 in a cleaver choice today.
 */
function skipsRemaining() {
  return 5 - get$1("_juneCleaverSkips");
}
var choices = [1467, 1468, 1469, 1470, 1471, 1472, 1473, 1474, 1475];

var item$2 = $item`A Guide to Burning Leaves`;
var burnFor = new Map([[$monster`flaming leaflet`, 11], [$item`autumnic bomb`, 37], [$item`impromptu torch`, 42], [$item`flaming fig leaf`, 43], [$item`smoldering drape`, 44], [$item`distilled resin`, 50], [$item`autumnal aegis`, 66], [$item`lit leaf lasso`, 69], [$item`forest canopy bed`, 74], [$item`autumnic balm`, 99], [$monster`flaming monstera`, 111], [$item`day shortener`, 222], [$monster`leaviathan`, 666], [$item`coping juice`, 1111], [$item`smoldering leafcutter ant egg`, 6666], [$item`super-heated leaf`, 11111]]);
/**
 * @returns Whether or not we currently `have` the GuidetoBurningLeaves
 */
function have$3() {
  return haveInCampground(item$2);
}

var helmet = $item`Apriling band helmet`;
/**
 * @returns whether you `have` the Apriling band helmet
 */
function have$2() {
  return have$a(helmet);
}
var MARCHING_SONGS = Object.freeze(["Apriling Band Patrol Beat", "Apriling Band Battle Cadence", "Apriling Band Celebration Bop"]);
Object.freeze(MARCHING_SONGS.map(song => kolmafia.toEffect(song)));
var INSTRUMENTS = Object.freeze(["Apriling band saxophone", "Apriling band quad tom", "Apriling band tuba", "Apriling band staff", "Apriling band piccolo"]);
Object.freeze(INSTRUMENTS.map(instrument => kolmafia.toItem(instrument)));
var visitConduct = () => kolmafia.visitUrl("inventory.php?pwd&action=apriling");
function makeConductFunction(mafiaClass, canDo, set, offset) {
  return input => {
    if (!canDo()) return false;
    var _ref = typeof input === "string" ? [input, mafiaClass.get(input)] : [input.name, input],
      _ref2 = _slicedToArray(_ref, 2),
      name = _ref2[0],
      instance = _ref2[1];
    if (have$a(instance)) return true;
    var key = set.indexOf(name);
    if (key === -1) return false;
    visitConduct();
    kolmafia.runChoice(key + offset);
    kolmafia.runChoice(9);
    return have$a(instance);
  };
}
/**
 * @returns Whether we can currently change the marching song of our Apriling Band
 */
function canChangeSong() {
  return have$2() && get$1("nextAprilBandTurn") <= kolmafia.totalTurnsPlayed();
}
/**
 * Instructs your Apriling band to play the given song, returning whether it's successfully playing
 *
 * @param song The song for your band to play--either the effect's name or the effect itself.
 *
 * @returns Whether we have the effect, at the end of all things
 */
var changeSong = makeConductFunction(kolmafia.Effect, canChangeSong, MARCHING_SONGS, 1);

var item$1 = $item`TakerSpace letter of Marque`;
/**
 * Determines whether the TakerSpace letter of Marque is your current workshed
 *
 * @returns Whether the TakerSpace letter of Marque is your current workshed
 */
function installed() {
  return kolmafia.getWorkshed() === item$1;
}
var RESOURCES = ["Spice", "Rum", "Anchor", "Mast", "Silk", "Gold"];
var RECIPES = new Map([[$item`deft pirate hook`, [0, 0, 1, 1, 0, 1]], [$item`iron tricorn hat`, [0, 0, 2, 1, 0, 0]], [$item`jolly roger flag`, [0, 1, 0, 1, 1, 0]], [$item`sleeping profane parrot`, [15, 3, 0, 0, 2, 1]], [$item`pirrrate's currrse`, [2, 2, 0, 0, 0, 0]], [$item`tankard of spiced rum`, [1, 2, 0, 0, 0, 0]], [$item`tankard of spiced Goldschlepper`, [0, 2, 0, 0, 0, 1]], [$item`packaged luxury garment`, [0, 0, 0, 0, 3, 2]], [$item`harpoon`, [0, 0, 0, 2, 0, 0]], [$item`chili powder cutlass`, [5, 0, 1, 0, 0, 0]], [$item`cursed Aztec tamale`, [2, 0, 0, 0, 0, 0]], [$item`jolly roger tattoo kit`, [0, 6, 1, 1, 0, 6]], [$item`golden pet rock`, [0, 0, 0, 0, 0, 7]], [$item`groggles`, [0, 6, 0, 0, 0, 0]], [$item`pirate dinghy`, [0, 0, 1, 1, 1, 0]], [$item`anchor bomb`, [0, 1, 3, 1, 0, 1]], [$item`silky pirate drawers`, [0, 0, 0, 0, 2, 0]], [$item`spices`, [1, 0, 0, 0, 0, 0]]]);
var defaultAmount = resource => ["Silk", "Gold"].includes(resource) ? 1 : 3;
/**
 * Collect daily resources from takerspace if you haven't yet today and are able to
 * @returns Whether we successfully collected supplies
 */
function collect() {
  if (!installed() || get$1("_takerSpaceSuppliesDelivered")) return false;
  kolmafia.visitUrl("campground.php?action=workshed", false);
  return get$1("_takerSpaceSuppliesDelivered");
}
/**
 * Determine how much of a resource you will have when the TakerSpace is installed
 * @param resource The resource in question
 * @returns The amount of that resource that you will have when the TakerSpace is installed
 */
function amount(resource) {
  collect();
  return get$1(`takerSpace${resource}`) + (!installed() && !get$1("_workshedItemUsed") ? defaultAmount(resource) : 0);
}
/**
 * Determine the Recipe for a given item
 * @param item The item in question
 * @returns The Recipe for that item, as a length-6 array in the order Spice, Rum, Anchor, Mast, Silk, Gold
 */
function recipeFor(item) {
  var result = RECIPES.get(item);
  return result ? _toConsumableArray(result) : null;
}
/**
 * @returns Your current available resources, as a length-6 array in the order Spice, Rum, Anchor, Mast, Silk, Gold
 */
function currentResources() {
  collect();
  return RESOURCES.map(amount);
}
/**
 * Determine if you have enough resources to make a particular item
 * @param item The item in question
 * @param amount The number of the item to make; defaults to one
 * @returns Whether we have enough resources available to make the amount of the item
 */
function haveEnoughFor(item) {
  var amount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  var recipe = recipeFor(item);
  if (!recipe) return false;
  return currentResources().every((resource, index) => resource >= amount * recipe[index]);
}
/**
 * Determines if you're currently able to make a particular item
 * @param item The item in question
 * @param amount The number of the item to make; defaults to one
 * @returns Whether we currently can make the item--that is, whether the TakerSpace is in your workshed and you have enough resources
 */
function canMake(item) {
  var amount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  return installed() && haveEnoughFor(item, amount);
}
/**
 * Attempts to make a particular item
 * @param item The item in question
 * @param amount The number of the item to make; defaults to one
 * @returns Whether we succeeded in our endeavor
 */
function make(item) {
  var amount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  return canMake(item, amount) && kolmafia.create(item, amount);
}

var peridot = $item`Peridot of Peril`;
/**
 * @returns Whether you `have` the Peridot of Peril.
 */
function have$1() {
  return have$a(peridot);
}
/**
 * Determine if you've already used your peridot NC in a particular location today.
 * @param location The location in question.
 *
 * @returns Whether or not you've used the peridot in that location yet today.
 */
function periledToday(location) {
  return RegExp(`(?:^|,)${location.id}(?:$|,)`).test(get$1("_perilLocations"));
}
/**
 * Determine if you can get the peridot NC in a particular location.
 * @param location The location in question.
 *
 * @returns Whether or not you can currently get the peridot NC in that location.
 */
function canImperil(location) {
  return have$1() && location.wanderers && location.combatPercent >= 0 && kolmafia.getMonsters(location).length > 0 && !periledToday(location);
}
var toChoiceOption = m => `1&bandersnatch=${m.id}`;
/**
 * Create a choices object keyed by choice id, instead of property name.
 * @param monster The monster in question.
 * @returns An object keyed by choice id, with values of choice options.
 */
function getChoiceObject(monster) {
  return {
    1557: toChoiceOption(monster)
  };
}

var item = $item`Monodent of the Sea`;
({
  SummonAWave: $skill`Sea *dent: Summon a Wave`,
  ThrowALightningBolt: $skill`Sea *dent: Throw a Lightning Bolt`,
  TalkToSomeFish: $skill`Sea *dent: Talk to Some Fish`
});
/**
 * @returns Whether you `have` the Monodent of the Sea.
 */
function have() {
  return have$a(item);
}
/**
 * Check monster eligibility for Talk to Some Fish.
 * @param monster The monster to turn into some fish.
 * @returns Whether the monster can be turned into Some Fish.
 */
function canFishify(monster) {
  return monster !== kolmafia.Monster.none && monster.phylum !== $phylum`fish` && !monster.boss && monster.instakillable;
}
/**
 * @returns The current location flooded by Summon a Wave; null if none.
 */
function waveZone() {
  return get$1("_seadentWaveZone");
}

/**
 * Represents an exception thrown when the current KoLmafia version does not
 * match an expected condition.
 */
var KolmafiaVersionError = /*#__PURE__*/function (_Error) {
  function KolmafiaVersionError(message) {
    var _this;
    _classCallCheck(this, KolmafiaVersionError);
    _this = _callSuper(this, KolmafiaVersionError, [message]);
    // Explicitly set the prototype, so that 'instanceof' still works in Node.js
    // even when the class is transpiled down to ES5
    // See: https://github.com/Microsoft/TypeScript-wiki/blob/master/Breaking-Changes.md#extending-built-ins-like-error-array-and-map-may-no-longer-work
    // Note that this code isn't needed for Rhino.
    Object.setPrototypeOf(_this, KolmafiaVersionError.prototype);
    return _this;
  }
  _inherits(KolmafiaVersionError, _Error);
  return _createClass(KolmafiaVersionError);
}(/*#__PURE__*/_wrapNativeSuper(Error));
// Manually set class name, so that the stack trace shows proper name in Rhino
KolmafiaVersionError.prototype.name = "KolmafiaVersionError";
/**
 * Returns the currently executing script name, suitable for embedding in an
 * error message.
 *
 * @returns Path of the main script wrapped in single-quotes, or `"This script"`
 *    if the path cannot be determined
 */
function getScriptName() {
  var _require$main;
  // In Rhino, the current script name is available in require.main.id
  var scriptName = (_require$main = require.main) === null || _require$main === void 0 ? void 0 : _require$main.id;
  return scriptName ? `'${scriptName}'` : "This script";
}
/**
 * If KoLmafia's revision number is less than `revision`, throws an exception.
 * Otherwise, does nothing.
 *
 * This behaves like the `since rXXX;` statement in ASH.
 *
 * @param revision Revision number
 * @throws {KolmafiaVersionError}
 *    If KoLmafia's revision number is less than `revision`.
 * @throws {TypeError} If `revision` is not an integer
 * @example
 * ```ts
 * // Throws if KoLmafia revision is less than r20500
 * sinceKolmafiaRevision(20500);
 * ```
 */
function sinceKolmafiaRevision(revision) {
  if (!Number.isInteger(revision)) {
    throw new TypeError(`Invalid revision number ${revision} (must be an integer)`);
  }
  // Based on net.sourceforge.kolmafia.textui.Parser.sinceException()
  var currentRevision = kolmafia.getRevision();
  if (currentRevision > 0 && currentRevision < revision) {
    throw new KolmafiaVersionError(`${getScriptName()} requires revision r${revision} of kolmafia or higher (current: ${kolmafia.getRevision()}). Up-to-date builds can be found at https://ci.kolmafia.us/.`);
  }
}

/**
 * Return a mapping of the session items, mapping foldable items to a single of their forms
 *
 * @param sessionOnly should closet, DC, and storage be ignored for the session calculation
 * @returns the item session results, with foldables mapped to a single of their folding forms
 */
function mySessionItemsWrapper() {
  var sessionOnly = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var manyToOne = (primary, mapped) => mapped.map(target => [target, primary]);
  var foldable = item => manyToOne(item, getFoldGroup(item));
  var itemMappings = new Map([].concat(_toConsumableArray(foldable($item`liar's pants`)), _toConsumableArray(foldable($item`ice pick`)), _toConsumableArray(manyToOne($item`Spooky Putty sheet`, [$item`Spooky Putty monster`].concat(_toConsumableArray(getFoldGroup($item`Spooky Putty sheet`))))), _toConsumableArray(foldable($item`stinky cheese sword`)), _toConsumableArray(foldable($item`naughty paper shuriken`)), _toConsumableArray(foldable($item`Loathing Legion knife`)), _toConsumableArray(foldable($item`deceased crimbo tree`)), _toConsumableArray(foldable($item`makeshift turban`)), _toConsumableArray(foldable($item`turtle wax shield`)), _toConsumableArray(foldable($item`metallic foil bow`)), _toConsumableArray(foldable($item`ironic moustache`)), _toConsumableArray(foldable($item`bugged balaclava`)), _toConsumableArray(foldable($item`toggle switch (Bartend)`)), _toConsumableArray(foldable($item`mushroom cap`)), _toConsumableArray(manyToOne($item`can of Rain-Doh`, $items`empty Rain-Doh can`)), _toConsumableArray(manyToOne($item`meteorite fragment`, $items`meteorite earring, meteorite necklace, meteorite ring`)), _toConsumableArray(manyToOne($item`Sneaky Pete's leather jacket`, $items`Sneaky Pete's leather jacket (collar popped)`)), _toConsumableArray(manyToOne($item`Boris's Helm`, $items`Boris's Helm (askew)`)), _toConsumableArray(manyToOne($item`Jarlsberg's pan`, $items`Jarlsberg's pan (Cosmic portal mode)`)), _toConsumableArray(manyToOne($item`tiny plastic sword`, $items`grogtini, bodyslam, dirty martini, vesper, cherry bomb, sangria del diablo`)), _toConsumableArray(manyToOne($item`earthenware muffin tin`, $items`blueberry muffin, bran muffin, chocolate chip muffin`)), _toConsumableArray(manyToOne($item`ChibiBuddy™ (on)`, $items`ChibiBuddy™ (off)`))));
  var inventory = new Map();
  var invLocations = sessionOnly ? [kolmafia.mySessionItems] : [kolmafia.mySessionItems, kolmafia.getCloset, kolmafia.getDisplay, kolmafia.getStorage];
  if (!sessionOnly) {
    for (var _i = 0, _Object$entries = Object.entries(kolmafia.getCampground()); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
        itemStr = _Object$entries$_i[0],
        quantity = _Object$entries$_i[1];
      if (!quantity) continue;
      var item = kolmafia.toItem(itemStr);
      if (item === $item`big rock`) continue; // Used to represent an empty house slot
      var mappedItem = itemMappings.get(item) ?? item;
      inventory.set(mappedItem, quantity + (inventory.get(mappedItem) ?? 0));
    }
  }
  for (var _i2 = 0, _invLocations = invLocations; _i2 < _invLocations.length; _i2++) {
    var inventoryFunc = _invLocations[_i2];
    for (var _i3 = 0, _Object$entries2 = Object.entries(inventoryFunc()); _i3 < _Object$entries2.length; _i3++) {
      var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i3], 2),
        _itemStr = _Object$entries2$_i[0],
        _quantity = _Object$entries2$_i[1];
      if (!_quantity) continue;
      var _item = kolmafia.toItem(_itemStr);
      var _mappedItem = itemMappings.get(_item) ?? _item;
      inventory.set(_mappedItem, _quantity + (inventory.get(_mappedItem) ?? 0));
      if (inventory.get(_mappedItem) === 0) inventory.delete(_mappedItem);
    }
  }
  return inventory;
}
/**
 * Perform a binary element-wise operation on two inventories
 *
 * @param a The LHS inventory to perform the operation on
 * @param b The RHS inventory to perform the operation on
 * @param op an operator to compute between the sets
 * @returns a new map representing the combined inventories
 */
function inventoryOperation(a, b, op) {
  // return every entry that is in a and not in b
  var difference = new Map();
  var _iterator = _createForOfIteratorHelper(new Set([].concat(_toConsumableArray(a.keys()), _toConsumableArray(b.keys())))),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var item = _step.value;
      difference.set(item, op(a.get(item) ?? 0, b.get(item) ?? 0));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  var diffEntries = _toConsumableArray(difference.entries());
  return new Map(diffEntries.filter(_ref => {
    var _ref2 = _slicedToArray(_ref, 2),
      value = _ref2[1];
    return value !== 0;
  }));
}
/**
 * A wrapper around tracking items and meat gained from this session
 * Smartly handles foldables being added/removed based on their state
 * Provides operations to add sessions and subtract Sessions so you can isolate the value of each Session using a baseline
 *
 * @member meat the raw meat associated with this Session
 * @member items a map representing the items gained/lost during this Session
 */
var Session = /*#__PURE__*/function () {
  /**
   * Construct a new session
   *
   * @param meat the amount of meat associated with this session
   * @param items the items associated with this session
   * @param totalTurns the number of turns associated with this session
   */
  function Session(meat, items, totalTurns) {
    _classCallCheck(this, Session);
    _defineProperty(this, "meat", void 0);
    _defineProperty(this, "items", void 0);
    _defineProperty(this, "totalTurns", void 0);
    this.meat = meat;
    this.items = items;
    this.totalTurns = totalTurns;
  }
  /**
   * Register session results that do not get tracked natively
   *
   * @param target either the Item or a string saying "meat" of what quantity to modify
   * @param quantity How much to modify the tracked amount by
   */
  return _createClass(Session, [{
    key: "register",
    value: function register(target, quantity) {
      if (target === "meat") {
        this.meat += quantity;
      } else {
        this.items.set(target, (this.items.get(target) ?? 0) + quantity);
      }
    }
    /**
     * Value this session
     *
     * @param itemValue a function that, when given an item, will give a meat value of the item
     * @returns ItemResult with the full value of this session given the input function
     */
  }, {
    key: "value",
    value: function value(itemValue) {
      // TODO: add garbo specific pricing (sugar equipment for synth, etc.)
      var turns = this.totalTurns;
      var meat = Math.floor(this.meat);
      var itemDetails = _toConsumableArray(this.items.entries()).map(_ref3 => {
        var _ref4 = _slicedToArray(_ref3, 2),
          item = _ref4[0],
          quantity = _ref4[1];
        return {
          item,
          quantity,
          // only run itemValue if quantity is nonzero
          value: quantity ? itemValue(item) * quantity : 0
        };
      });
      var items = Math.floor(sum(itemDetails, "value"));
      return {
        meat,
        items,
        total: meat + items,
        itemDetails,
        turns
      };
    }
    /**
     * Subtract the contents of another session from this one, removing any items that have a resulting quantity of 0
     *  (this will ignore elements in b but not in a)
     *
     * @param other the session from which to pull values to remove from this session
     * @returns a new session representing the difference between this session and the other session
     */
  }, {
    key: "diff",
    value: function diff(other) {
      return new Session(this.meat - other.meat, inventoryOperation(this.items, other.items, (a, b) => a - b), this.totalTurns - other.totalTurns);
    }
    /**
     * Subtract the contents of snasphot b from session a, removing any items that have a resulting quantity of 0
     *  (this will ignore elements in b but not in a)
     *
     * @param a the session from which to subtract elements
     * @param b the session from which to add elements
     * @returns a new session representing the difference between a and b
     */
  }, {
    key: "add",
    value:
    /**
     * Generate a new session combining multiple sessions together
     *
     * @param other the session from which to add elements to this set
     * @returns a new session representing the addition of other to this
     */
    function add(other) {
      return new Session(this.meat + other.meat, inventoryOperation(this.items, other.items, (a, b) => a + b), this.totalTurns + other.totalTurns);
    }
    /**
     * Combine the contents of sessions
     *
     * @param sessions the set of sessions to combine together
     * @returns a new session representing the difference between a and b
     */
  }, {
    key: "toFile",
    value:
    /**
     * Export this session to a file in the data/ directory. Conventionally this file should end in ".json"
     *
     * @param filename The file into which to export
     */
    function toFile(filename) {
      var val = {
        meat: this.meat,
        items: Object.fromEntries(_toConsumableArray(this.items.entries()).sort((_ref5, _ref6) => {
          var _ref7 = _slicedToArray(_ref5, 1),
            a = _ref7[0];
          var _ref8 = _slicedToArray(_ref6, 1),
            b = _ref8[0];
          return a.id - b.id;
        })),
        totalTurns: this.totalTurns
      };
      kolmafia.bufferToFile(JSON.stringify(val, null, 2), Session.getFilepath(filename));
    }
    /**
     * Import a session from a file in the data/ directory. Conventionally the file should end in ".json"
     *
     * @param filename The file from which to import
     * @returns the session represented by the file
     */
  }, {
    key: "computeMPA",
    value:
    /**
     * @param other the session to diff against this session when computing MPA
     * @param options options for computing MPA
     * @param options.value a function to compute the meat value of a given item
     * @param options.isOutlier a function to compute if an item is considered an outlier. By default, no items are outliers
     * @param options.excludeValue meat values to exclude when calculating specific portions of the MPA
     * @param options.excludeValue.meat how much meat to exclude when calculating the meat portion of MPA
     * @param options.excludeValue.item how much meat to exclude when calculating hte item portion of MPA
     * @returns an analysis of the effective MPA for the given session
     */
    function computeMPA(other, options) {
      return Session.computeMPA(this, other, options);
    }
  }], [{
    key: "diff",
    value: function diff(a, b) {
      return a.diff(b);
    }
  }, {
    key: "add",
    value: function add() {
      for (var _len = arguments.length, sessions = new Array(_len), _key = 0; _key < _len; _key++) {
        sessions[_key] = arguments[_key];
      }
      return sessions.reduce((previousSession, currentSession) => previousSession.add(currentSession));
    }
  }, {
    key: "getFilepath",
    value: function getFilepath(filename) {
      return filename.endsWith(".json") ? filename : `snapshots/${kolmafia.myName()}/${kolmafia.todayToString()}_${filename}.json`;
    }
  }, {
    key: "fromFile",
    value: function fromFile(filename) {
      var fileValue = kolmafia.fileToBuffer(Session.getFilepath(filename));
      // fileToBuffer returns empty string for files that don't exist
      if (fileValue.length > 0) {
        var val = JSON.parse(fileValue);
        var parsedItems = Object.entries(val.items).map(_ref9 => {
          var _ref0 = _slicedToArray(_ref9, 2),
            itemStr = _ref0[0],
            quantity = _ref0[1];
          return [kolmafia.toItem(itemStr), quantity];
        });
        return new Session(val.meat, new Map(parsedItems), val.totalTurns ?? 0);
      } else {
        // if the file does not exist, return an empty session
        return new Session(0, new Map(), 0);
      }
    }
    /**
     * Return the meat and items for the current session
     *
     * @param sessionOnly should closet, DC, and storage be ignored for the session calculation
     * @returns current session
     */
  }, {
    key: "current",
    value: function current() {
      var sessionOnly = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var meat = sessionOnly ? [kolmafia.mySessionMeat] : [kolmafia.mySessionMeat, kolmafia.myClosetMeat, kolmafia.myStorageMeat];
      return new Session(sum(meat, f => f()), mySessionItemsWrapper(sessionOnly), kolmafia.totalTurnsPlayed());
    }
    /**
     * @param baseline the base session to use when computing MPA
     * @param full the full session to use when computing MPA
     * @param options options for computing MPA
     * @param options.value a function to compute the meat value of a given item
     * @param options.isOutlier a function to compute if an item is considered an outlier. By default, no items are outliers
     * @param options.excludeValue meat values to exclude when calculating specific portions of the MPA
     * @param options.excludeValue.meat how much meat to exclude when calculating the meat portion of MPA
     * @param options.excludeValue.item how much meat to exclude when calculating hte item portion of MPA
     * @returns an analysis of the effective MPA for the given session
     */
  }, {
    key: "computeMPA",
    value: function computeMPA(baseline, full, options) {
      var value = options.value;
      var excludeValue = options.excludeValue ?? {
        meat: 0,
        item: 0
      };
      var isOutlier = options.isOutlier;
      var result = full.diff(baseline).value(value);
      var meatValue = result.meat - (excludeValue.meat ?? 0);
      var outlierItems = isOutlier ? result.itemDetails.filter(isOutlier) : [];
      var outliersValue = sum(outlierItems, detail => detail.value);
      var itemValue = result.items - outliersValue - (excludeValue.item ?? 0);
      var turns = result.turns;
      return {
        mpa: {
          effective: (meatValue + itemValue) / turns,
          total: (meatValue + itemValue + outliersValue) / turns,
          meat: meatValue / turns,
          items: itemValue / turns
        },
        values: {
          effective: meatValue + itemValue,
          total: meatValue + itemValue + outliersValue,
          meat: meatValue,
          items: itemValue
        },
        outlierItems: outlierItems,
        turns: turns
      };
    }
  }]);
}();

/**
 * The strategy to use for combat for a task, which indicates what to do
 * for each monster.
 *
 * There are two ways to specify in a task what to do for a given monster:
 *   1. Provide a macro directly through .macro(macro, ...monsters)
 *   2. Provide an action through .action(action, ...monsters)
 *
 * An action is a strategy for dealing with a monster that is not fully
 * defined in the task. The possible actions are set with the type parameter A.
 * Actions should typically end the fight.
 *
 * For example, a task may want to banish a monster but not necessarily know or
 * care which banisher is used. Instead, it is best for the engine to determine
 * which banisher to use on the monster. To facilitate this, "banish" can be
 * defined as an action, e.g. with CombatStrategy<"banish">;
 *
 * Each action can be resolved by the engine by:
 *   1. Providing a default macro for the action through ActionDefaults<A>,
 *      which can be done through combat_defaults in Engine options, or
 *   2. Providing a CombatResource for the action through CombatResources<A>.
 *      This is typically done in Engine.customize() by checking if a given
 *      action is requested by the task with combat.can(.), and then providing
 *      an appropriate resource with resources.provide(.).
 *
 * A monster may have both a macro and an action defined, and a macro or action
 * can be specified to be done on all monsters. The order of combat is then:
 * 1. The macro(s) given in .startingMacro().
 * 2. The monster-specific macro(s) from .macro().
 * 3. The general macro(s) from .macro().
 * 4. The monster-specific action from .action().
 * 5. The general action from .action().
 *
 * If an autoattack is set with .autoattack(), the order of the autoattack is:
 * 1. The monster-specific macro(s) from .autoattack().
 * 2. The general macro(s) from .autoattack().
 */
var CombatStrategy = /*#__PURE__*/function () {
  function CombatStrategy() {
    _classCallCheck(this, CombatStrategy);
    this.macros = new Map();
    this.autoattacks = new Map();
    this.actions = new Map();
    this.ccs_entries = new Map();
  }
  /**
   * Add a macro to perform for this monster. If multiple macros are given
   * for the same monster, they are concatinated.
   *
   * @param macro The macro to perform.
   * @param monsters Which monsters to use the macro on. If not given, add the
   *  macro as a general macro.
   * @param prepend If true, add the macro before all previous macros for
   *    the same monster. If false, add after all previous macros.
   * @returns this
   */
  return _createClass(CombatStrategy, [{
    key: "macro",
    value: function macro(_macro, monsters, prepend) {
      var _a, _b;
      if (monsters === undefined) {
        if (this.default_macro === undefined) this.default_macro = [];
        if (prepend) this.default_macro.unshift(_macro);else this.default_macro.push(_macro);
      } else {
        if (monsters instanceof kolmafia.Monster) monsters = [monsters];
        var _iterator = _createForOfIteratorHelper(monsters),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var monster = _step.value;
            if (!this.macros.has(monster)) this.macros.set(monster, []);
            if (prepend) (_a = this.macros.get(monster)) === null || _a === void 0 ? void 0 : _a.unshift(_macro);else (_b = this.macros.get(monster)) === null || _b === void 0 ? void 0 : _b.push(_macro);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      return this;
    }
    /**
     * Add a macro to perform as an autoattack for this monster. If multiple
     * macros are given for the same monster, they are concatinated.
     *
     * @param macro The macro to perform as autoattack.
     * @param monsters Which monsters to use the macro on. If not given, add the
     *  macro as a general macro.
     * @param prepend If true, add the macro before all previous autoattack
     *    macros for the same monster. If false, add after all previous macros.
     * @returns this
     */
  }, {
    key: "autoattack",
    value: function autoattack(macro, monsters, prepend) {
      var _a, _b;
      if (monsters === undefined) {
        if (this.default_autoattack === undefined) this.default_autoattack = [];
        if (prepend) this.default_autoattack.unshift(macro);else this.default_autoattack.push(macro);
      } else {
        if (monsters instanceof kolmafia.Monster) monsters = [monsters];
        var _iterator2 = _createForOfIteratorHelper(monsters),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var monster = _step2.value;
            if (!this.autoattacks.has(monster)) this.autoattacks.set(monster, []);
            if (prepend) (_a = this.autoattacks.get(monster)) === null || _a === void 0 ? void 0 : _a.unshift(macro);else (_b = this.autoattacks.get(monster)) === null || _b === void 0 ? void 0 : _b.push(macro);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      return this;
    }
    /**
     * Add a macro to perform at the start of combat.
     * @param macro The macro to perform.
     * @param prepend If true, add the macro before all previous starting
     *    macros. If false, add after all previous starting macros.
     * @returns this
     */
  }, {
    key: "startingMacro",
    value: function startingMacro(macro, prepend) {
      if (this.starting_macro === undefined) this.starting_macro = [];
      if (prepend) this.starting_macro.unshift(macro);else this.starting_macro.push(macro);
      return this;
    }
    /**
     * Add an action to perform for this monster. Only one action can be set for
     * each monster; any previous actions are overwritten.
     *
     * @param action The action to perform.
     * @param monsters Which monsters to use the action on. If not given, set the
     *  action as the general action for all monsters.
     * @returns this
     */
  }, {
    key: "action",
    value: function action(_action, monsters) {
      if (monsters === undefined) {
        this.default_action = _action;
      } else if (monsters instanceof kolmafia.Monster) {
        this.actions.set(monsters, _action);
      } else {
        var _iterator3 = _createForOfIteratorHelper(monsters),
          _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
            var monster = _step3.value;
            this.actions.set(monster, _action);
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      }
      return this;
    }
    /**
     * Add a separate entry in the grimoire-generated CCS file for the specified
     * monster. If multiple entries are given for the same monster, they are
     * concatinated.
     *
     * This should typically be only used rarely, on monsters for which KoL does
     * not support macros in combat (e.g. rampaging adding machine).
     *
     * @param entry The entry to add for the given monster.
     * @param monsters Which monsters to add the entry to.
     * @param prepend If true, add the entry before all previous entries. If
     *   false, add after all previous entries.
     */
  }, {
    key: "ccs",
    value: function ccs(entry, monsters, prepend) {
      var _a, _b;
      if (monsters instanceof kolmafia.Monster) monsters = [monsters];
      var _iterator4 = _createForOfIteratorHelper(monsters),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var monster = _step4.value;
          if (!this.ccs_entries.has(monster)) this.ccs_entries.set(monster, []);
          if (prepend) (_a = this.ccs_entries.get(monster)) === null || _a === void 0 ? void 0 : _a.unshift(entry);else (_b = this.ccs_entries.get(monster)) === null || _b === void 0 ? void 0 : _b.push(entry);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      return this;
    }
    /**
     * Check if the provided action was requested for any monsters, or for the
     * general action.
     */
  }, {
    key: "can",
    value: function can(action) {
      if (action === this.default_action) return true;
      return Array.from(this.actions.values()).includes(action);
    }
    /**
     * Return the general action (if it exists).
     */
  }, {
    key: "getDefaultAction",
    value: function getDefaultAction() {
      return this.default_action;
    }
    /**
     * Return all monsters where the provided action was requested.
     */
  }, {
    key: "where",
    value: function where(action) {
      return Array.from(this.actions.keys()).filter(key => this.actions.get(key) === action);
    }
    /**
     * Return the requested action (if it exists) for the provided monster.
     */
  }, {
    key: "currentStrategy",
    value: function currentStrategy(monster) {
      var _a;
      return (_a = this.actions.get(monster)) !== null && _a !== void 0 ? _a : this.default_action;
    }
    /**
     * Perform a deep copy of this combat strategy.
     */
  }, {
    key: "clone",
    value: function clone() {
      var result = new CombatStrategy();
      if (this.starting_macro) result.starting_macro = _toConsumableArray(this.starting_macro);
      if (this.default_macro) result.default_macro = _toConsumableArray(this.default_macro);
      var _iterator5 = _createForOfIteratorHelper(this.macros),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var pair = _step5.value;
          result.macros.set(pair[0], _toConsumableArray(pair[1]));
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      if (this.default_autoattack) result.default_autoattack = _toConsumableArray(this.default_autoattack);
      var _iterator6 = _createForOfIteratorHelper(this.autoattacks),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var _pair = _step6.value;
          result.autoattacks.set(_pair[0], _toConsumableArray(_pair[1]));
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      result.default_action = this.default_action;
      var _iterator7 = _createForOfIteratorHelper(this.actions),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var _pair2 = _step7.value;
          result.actions.set(_pair2[0], _pair2[1]);
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      var _iterator8 = _createForOfIteratorHelper(this.ccs_entries),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var _pair3 = _step8.value;
          result.ccs_entries.set(_pair3[0], _toConsumableArray(_pair3[1]));
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      return result;
    }
    /**
     * Compile this combat strategy into a complete macro.
     *
     * @param resources The resources to use to fulfil actions.
     * @param defaults Macros to perform for each action without a resource.
     * @param location The adventuring location, if known.
     * @param ctx: The current engine state to be passed to task functions.
     * @returns The compiled macro.
     */
  }, {
    key: "compile",
    value: function compile(resources, defaults, location, ctx) {
      var _a, _b;
      var result = new Macro$1();
      // If there is macro precursor, do it now
      if (this.starting_macro) {
        _callSpread(result.step, result, _toConsumableArray(this.starting_macro.map(macro => undelay(macro, ctx))));
      }
      // Perform any monster-specific macros (these may or may not end the fight)
      var monster_macros = new CompressedMacro();
      this.macros.forEach((value, key) => {
        var _Macro;
        monster_macros.add(key, _callSpread((_Macro = new Macro$1()).step, _Macro, _toConsumableArray(value.map(macro => undelay(macro, ctx)))));
      });
      result.step(monster_macros.compile());
      // Perform the non-monster specific macro
      if (this.default_macro) _callSpread(result.step, result, _toConsumableArray(this.default_macro.map(macro => undelay(macro, ctx))));
      // Perform any monster-specific actions (these should end the fight)
      var monster_actions = new CompressedMacro();
      this.actions.forEach((action, key) => {
        var _a, _b;
        var macro = (_a = resources.getMacro(action, ctx)) !== null && _a !== void 0 ? _a : (_b = defaults === null || defaults === void 0 ? void 0 : defaults[action]) === null || _b === void 0 ? void 0 : _b.call(defaults, key);
        if (macro) monster_actions.add(key, new Macro$1().step(macro));
      });
      result.step(monster_actions.compile());
      // Perform the non-monster specific action (these should end the fight)
      if (this.default_action) {
        var macro = (_a = resources.getMacro(this.default_action, ctx)) !== null && _a !== void 0 ? _a : (_b = defaults === null || defaults === void 0 ? void 0 : defaults[this.default_action]) === null || _b === void 0 ? void 0 : _b.call(defaults, location);
        if (macro) result.step(macro);
      }
      return result;
    }
    /**
     * Compile the autoattack of this combat strategy into a complete macro.
     *
     * @param ctx: The current engine state to be passed to task functions.
     * @returns The compiled autoattack macro.
     */
  }, {
    key: "compileAutoattack",
    value: function compileAutoattack(ctx) {
      var result = new Macro$1();
      // Perform any monster-specific autoattacks (these may or may not end the fight)
      var monster_macros = new CompressedMacro();
      this.autoattacks.forEach((value, key) => {
        var _Macro2;
        monster_macros.add(key, _callSpread((_Macro2 = new Macro$1()).step, _Macro2, _toConsumableArray(value.map(macro => undelay(macro, ctx)))));
      });
      result.step(monster_macros.compile());
      // Perform the non-monster specific macro
      if (this.default_autoattack) _callSpread(result.step, result, _toConsumableArray(this.default_autoattack.map(macro => undelay(macro, ctx))));
      return result;
    }
    /**
     * Compile the CCS entries of this combat strategy into a single array.
     *
     * @returns The lines of a CCS file, not including the [default] macro.
     */
  }, {
    key: "compileCcs",
    value: function compileCcs() {
      var result = [];
      var _iterator9 = _createForOfIteratorHelper(this.ccs_entries),
        _step9;
      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var ccs_entry = _step9.value;
          _callSpread(result.push, result, [`[${ccs_entry[0].name}]`].concat(_toConsumableArray(ccs_entry[1])));
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
      return result;
    }
    /**
     * For advanced users, this method will generate a fluent API for requesting
     * actions. That is, it allows you to do
     *   combat.banish(monster1).kill(monster2)
     * instead of
     *   combat.action("banish", monster1).action("kill", monster2)
     *
     * Example usage:
     *   const myActions = ["kill", "banish"] as const;
     *   class MyCombatStrategy extends CombatStrategy.withActions(myActions) {}
     *
     *   const foo: MyCombatStrategy = new MyCombatStrategy();
     *   const bar: MyCombatStrategy = foo.banish($monster`crate`).kill($monster`tumbleweed`);
     */
  }], [{
    key: "withActions",
    value: function withActions(actions) {
      var CombatStrategyWithActions = /*#__PURE__*/function (_this) {
        function CombatStrategyWithActions() {
          _classCallCheck(this, CombatStrategyWithActions);
          return _callSuper(this, CombatStrategyWithActions, arguments);
        }
        _inherits(CombatStrategyWithActions, _this);
        return _createClass(CombatStrategyWithActions);
      }(this); // eslint-disable-next-line @typescript-eslint/no-explicit-any
      var proto = CombatStrategyWithActions.prototype;
      var _iterator0 = _createForOfIteratorHelper(actions),
        _step0;
      try {
        var _loop = function _loop() {
          var action = _step0.value;
          proto[action] = function (monsters) {
            return this.action(action, monsters);
          };
        };
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          _loop();
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
      return CombatStrategyWithActions;
    }
  }]);
}();
/**
 * A class to build a macro that combines if statements (keyed on monster) with
 * identical body into a single if statement, to avoid the 37-action limit.
 * Ex: [if x; A; if y; B; if z; A;] will turn into [if x || z; A; if y; B]
 */
var CompressedMacro = /*#__PURE__*/function () {
  function CompressedMacro() {
    _classCallCheck(this, CompressedMacro);
    this.components = new Map();
  }
  /**
   * Set the macro for a given monster (replacing any previous macros).
   */
  return _createClass(CompressedMacro, [{
    key: "add",
    value: function add(monster, macro) {
      var _a;
      var macro_text = macro.toString();
      if (macro_text.length === 0) return;
      if (!this.components.has(macro_text)) this.components.set(macro_text, [monster]);else (_a = this.components.get(macro_text)) === null || _a === void 0 ? void 0 : _a.push(monster);
    }
    /**
     * Compile the compressed form of the macro.
     */
  }, {
    key: "compile",
    value: function compile() {
      var result = new Macro$1();
      this.components.forEach((monsters, macro) => {
        var condition = monsters.map(mon => `monsterid ${mon.id}`).join(" || ");
        result.if_(condition, macro);
      });
      return result;
    }
  }]);
}();
/**
 * A class for providing resources to fulfil combat actions.
 */
var CombatResources = /*#__PURE__*/function () {
  function CombatResources() {
    _classCallCheck(this, CombatResources);
    this.resources = new Map();
  }
  /**
   * Use the provided resource to fulfil the provided action.
   * (If the resource is undefined, this does nothing).
   */
  return _createClass(CombatResources, [{
    key: "provide",
    value: function provide(action, resource) {
      if (resource === undefined) return;
      this.resources.set(action, resource);
    }
    /**
     * Return true if the provided action has a resource provided.
     */
  }, {
    key: "has",
    value: function has(action) {
      return this.resources.has(action);
    }
    /**
     * Returns the resource for the provided action, if set.
     */
  }, {
    key: "get",
    value: function get(action) {
      return this.resources.get(action);
    }
    /**
     * Return all provided combat resources.
     */
  }, {
    key: "all",
    value: function all() {
      return Array.from(this.resources.values());
    }
    /**
     * Get the macro provided by the resource for this action, or undefined if
     * no resource was provided.
     */
  }, {
    key: "getMacro",
    value: function getMacro(action, ctx) {
      var resource = this.resources.get(action);
      if (resource === undefined) return undefined;
      if (resource.do instanceof kolmafia.Item) return new Macro$1().item(resource.do);
      if (resource.do instanceof kolmafia.Skill) return new Macro$1().skill(resource.do);
      return undelay(resource.do, ctx);
    }
  }]);
}();

var FORCE_REFRESH_REQUIREMENT = new Requirement([], {
  forceUpdate: true
});
var outfitSlots = ["hat", "back", "weapon", "offhand", "shirt", "pants", "acc1", "acc2", "acc3", "famequip"];
var weaponHands = i => i ? kolmafia.weaponHands(i) : 0;
var modeableCommands = ["backupcamera", "umbrella", "snowsuit", "edpiece", "retrocape", "parka", "jillcandle"];
var Outfit = /*#__PURE__*/function () {
  function Outfit() {
    _classCallCheck(this, Outfit);
    this.equips = new Map();
    this.riders = new Map();
    this.modes = {};
    this.skipDefaults = false;
    this.modifier = [];
    this.avoid = [];
    this.bonuses = new Map();
    this.postActions = [];
    this.preActions = [];
  }
  /**
   * Create an outfit from your current player state.
   */
  return _createClass(Outfit, [{
    key: "equippedAmount",
    value:
    /**
     * Check how many of an item is equipped on the outfit.
     */
    function equippedAmount(item) {
      return _toConsumableArray(this.equips.values()).filter(i => i === item).length;
    }
  }, {
    key: "isAvailable",
    value: function isAvailable(item) {
      var _a;
      if ((_a = this.avoid) === null || _a === void 0 ? void 0 : _a.includes(item)) return false;
      if (!have$a(item, this.equippedAmount(item) + 1)) return false;
      if (kolmafia.booleanModifier(item, "Single Equip") && this.equippedAmount(item) > 0) return false;
      return true;
    }
    /**
     * Check whether an item is equipped on the outfit, optionally in a specific slot.
     */
  }, {
    key: "haveEquipped",
    value: function haveEquipped(item, slot) {
      if (slot === undefined) return this.equippedAmount(item) > 0;
      return this.equips.get(slot) === item;
    }
  }, {
    key: "equipItemNone",
    value: function equipItemNone(item, slot) {
      if (item !== $item.none) return false;
      if (slot === undefined) return true;
      if (this.equips.has(slot)) return false;
      this.equips.set(slot, item);
      return true;
    }
  }, {
    key: "equipNonAccessory",
    value: function equipNonAccessory(item, slot) {
      if ($slots`acc1, acc2, acc3`.includes(kolmafia.toSlot(item))) return false;
      if (slot !== undefined && slot !== kolmafia.toSlot(item)) return false;
      if (this.equips.has(kolmafia.toSlot(item))) return false;
      switch (kolmafia.toSlot(item)) {
        case $slot`off-hand`:
          if (this.equips.has($slot`weapon`) && weaponHands(this.equips.get($slot`weapon`)) !== 1) {
            return false;
          }
          break;
        case $slot`familiar`:
          if (this.familiar !== undefined && !kolmafia.canEquip(this.familiar, item)) return false;
          break;
        case $slot`weapon`:
          if (!weaponsCompatible(item, this.equips.get($slot`off-hand`))) return false;
          break;
      }
      if (kolmafia.toSlot(item) !== $slot`familiar` && !kolmafia.canEquip(item)) return false;
      this.equips.set(kolmafia.toSlot(item), item);
      return true;
    }
  }, {
    key: "equipAccessory",
    value: function equipAccessory(item, slot) {
      if (![undefined].concat(_toConsumableArray($slots`acc1, acc2, acc3`)).includes(slot)) return false;
      if (kolmafia.toSlot(item) !== $slot`acc1`) return false;
      if (!kolmafia.canEquip(item)) return false;
      if (slot === undefined) {
        // We don't care which of the accessory slots we equip in
        var empty = $slots`acc1, acc2, acc3`.find(s => !this.equips.has(s));
        if (empty === undefined) return false;
        this.equips.set(empty, item);
      } else {
        if (this.equips.has(slot)) return false;
        this.equips.set(slot, item);
      }
      return true;
    }
  }, {
    key: "equipUsingDualWield",
    value: function equipUsingDualWield(item, slot) {
      if (![undefined, $slot`off-hand`].includes(slot)) return false;
      if (kolmafia.toSlot(item) !== $slot`weapon`) return false;
      if (this.equips.has($slot`weapon`) && weaponHands(this.equips.get($slot`weapon`)) !== 1) {
        return false;
      }
      if (this.equips.has($slot`off-hand`)) return false;
      if (!have$a($skill`Double-Fisted Skull Smashing`)) return false;
      if (weaponHands(item) !== 1) return false;
      if (!kolmafia.canEquip(item)) return false;
      if (!weaponsCompatible(this.equips.get($slot`weapon`), item)) return false;
      this.equips.set($slot`off-hand`, item);
      return true;
    }
  }, {
    key: "getHoldingFamiliar",
    value: function getHoldingFamiliar(item) {
      switch (kolmafia.toSlot(item)) {
        case $slot`weapon`:
          return $familiar`Disembodied Hand`;
        case $slot`off-hand`:
          return $familiar`Left-Hand Man`;
        case $slot`pants`:
          return $familiar`Fancypants Scarecrow`;
        case $slot`hat`:
          return $familiar`Mad Hatrack`;
        default:
          return undefined;
      }
    }
    /**
     * Returns the bonus value associated with a given item.
     *
     * @param item The item to check the bonus of.
     * @returns The bonus assigned to that item.
     */
  }, {
    key: "getBonus",
    value: function getBonus(item) {
      var _a;
      return (_a = this.bonuses.get(item)) !== null && _a !== void 0 ? _a : 0;
    }
    /**
     * Applies a value to any existing bonus this item has, using a rule assigned by the `reducer` parameter
     *
     * @param item The item to try to apply a bonus to.
     * @param value The value to try to apply.
     * @param reducer Function that combines new and current bonus
     * @returns The total assigned bonus to that item.
     */
  }, {
    key: "applyBonus",
    value: function applyBonus(item, value, reducer) {
      var previous = this.getBonus(item);
      return this.setBonus(item, reducer(value, previous));
    }
    /**
     * Sets the bonus value of an item equal to a given value, overriding any current bonus assigned.
     *
     * @param item The item to try to apply a bonus to.
     * @param value The value to try to apply.
     * @returns The total assigned bonus to that item.
     */
  }, {
    key: "setBonus",
    value: function setBonus(item, value) {
      this.bonuses.set(item, value);
      return value;
    }
    /**
     * Adds a value to any existing bonus this item has
     *
     * @param item The item to try to add a bonus to.
     * @param value The value to try to add.
     * @returns The total assigned bonus to that item.
     */
  }, {
    key: "addBonus",
    value: function addBonus(item, value) {
      return this.applyBonus(item, value, (a, b) => a + b);
    }
    /**
     * Apply the given items' bonuses to the outfit, using a rule given by the reducer
     *
     * @param items A map containing items and their bonuses
     * @param reducer A way of combining new bonuses with existing bonuses
     */
  }, {
    key: "applyBonuses",
    value: function applyBonuses(items, reducer) {
      var _iterator = _createForOfIteratorHelper(items),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _step$value = _slicedToArray(_step.value, 2),
            item = _step$value[0],
            value = _step$value[1];
          this.applyBonus(item, value, reducer);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    /**
     * Sets the bonuses of the given items, overriding existing bonuses
     *
     * @param items Map containing items and bonuses
     */
  }, {
    key: "setBonuses",
    value: function setBonuses(items) {
      this.applyBonuses(items, a => a);
    }
    /**
     * Adds the bonuses of the given items to any existing bonuses they ahave
     *
     * @param items Map containing items and bonuses
     */
  }, {
    key: "addBonuses",
    value: function addBonuses(items) {
      this.applyBonuses(items, (a, b) => a + b);
    }
  }, {
    key: "equipUsingFamiliar",
    value: function equipUsingFamiliar(item, slot) {
      if (![undefined, $slot`familiar`].includes(slot)) return false;
      if (this.equips.has($slot`familiar`)) return false;
      if (kolmafia.booleanModifier(item, "Single Equip")) return false;
      var familiar = this.getHoldingFamiliar(item);
      // Hats/pants don't get the full effect on the familiar, unlike weapons/off-hands which are basically all fully functional
      if (familiar === undefined || $familiars`Fancypants Scarecrow, Mad Hatrack`.includes(familiar) && slot === undefined) {
        return false;
      }
      if (!this.equip(familiar)) return false;
      this.equips.set($slot`familiar`, item);
      return true;
    }
  }, {
    key: "equipItem",
    value: function equipItem(item, slot) {
      return this.haveEquipped(item, slot) || this.equipItemNone(item, slot) || this.isAvailable(item) && (this.equipNonAccessory(item, slot) || this.equipAccessory(item, slot) || this.equipUsingDualWield(item, slot) || this.equipUsingFamiliar(item, slot));
    }
  }, {
    key: "equipFamiliar",
    value: function equipFamiliar(familiar) {
      if (familiar === this.familiar) return true;
      if (this.familiar !== undefined) return false;
      if (familiar !== $familiar.none) {
        if (!have$a(familiar)) return false;
        if (Array.from(this.riders.values()).includes(familiar)) return false;
      }
      var item = this.equips.get($slot`familiar`);
      if (item !== undefined && item !== $item.none && !kolmafia.canEquip(familiar, item)) return false;
      this.familiar = familiar;
      return true;
    }
  }, {
    key: "equipSpec",
    value: function equipSpec(spec) {
      var _this$avoid;
      var _a, _b, _c, _d, _e, _f;
      var succeeded = true;
      for (var _i = 0, _outfitSlots = outfitSlots; _i < _outfitSlots.length; _i++) {
        var slotName = _outfitSlots[_i];
        var slot = (_a = new Map([["famequip", $slot`familiar`], ["offhand", $slot`off-hand`]]).get(slotName)) !== null && _a !== void 0 ? _a : kolmafia.toSlot(slotName);
        var itemOrItems = spec[slotName];
        if (itemOrItems !== undefined && !this.equip(itemOrItems, slot)) succeeded = false;
      }
      var _iterator2 = _createForOfIteratorHelper((_b = spec === null || spec === void 0 ? void 0 : spec.equip) !== null && _b !== void 0 ? _b : []),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var item = _step2.value;
          if (!this.equip(item)) succeeded = false;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if ((spec === null || spec === void 0 ? void 0 : spec.familiar) !== undefined) {
        if (!this.equip(spec.familiar)) succeeded = false;
      }
      _callSpread((_this$avoid = this.avoid).push, _this$avoid, _toConsumableArray((_c = spec === null || spec === void 0 ? void 0 : spec.avoid) !== null && _c !== void 0 ? _c : []));
      this.skipDefaults = this.skipDefaults || ((_d = spec.skipDefaults) !== null && _d !== void 0 ? _d : false);
      if (spec.modifier) {
        var _this$modifier;
        if (Array.isArray(spec.modifier)) _callSpread((_this$modifier = this.modifier).push, _this$modifier, _toConsumableArray(spec.modifier));else this.modifier.push(spec.modifier);
      }
      if (spec.modes) {
        if (!this.setModes(spec.modes)) {
          succeeded = false;
        }
      }
      if (spec.riders) {
        if (spec.riders["buddy-bjorn"] && !this.bjornify(spec.riders["buddy-bjorn"])) succeeded = false;
        if (spec.riders["crown-of-thrones"] && !this.enthrone(spec.riders["crown-of-thrones"])) succeeded = false;
      }
      if (spec.bonuses) {
        this.addBonuses(spec.bonuses);
      }
      _callSpread(this.beforeDress, this, _toConsumableArray((_e = spec.beforeDress) !== null && _e !== void 0 ? _e : []));
      _callSpread(this.afterDress, this, _toConsumableArray((_f = spec.afterDress) !== null && _f !== void 0 ? _f : []));
      return succeeded;
    }
    /**
     * Equip the first thing that can be equipped to the outfit.
     *
     * @param things The things to equip.
     * @param slot The slot to equip them.
     * @returns True if one of the things is equipped, and false otherwise.
     */
  }, {
    key: "equipFirst",
    value: function equipFirst(things, slot) {
      // some() returns false on an empty array, yet every() returns true.
      // This keeps behavior consistent between slotful and slotless equipping.
      if (things.length === 0) return true;
      return things.some(val => this.equip(val, slot));
    }
    /**
     * Equip a thing to the outfit.
     *
     * If no slot is given, then the thing will be equipped wherever possible
     * (possibly using dual-wielding, any of the accessory slots, or as
     * familiar equipment). If it is impossible to add this thing anywhere to
     * the outfit, this function will return false.
     *
     * If a slot is given, the item will be equipped only in that slot. If the
     * slot is filled with a different item, this function will return false.
     *
     * If the thing is already equipped in the provided slot, or if no slot is
     * given and the thing is already equipped in any slot, this function will
     * return true and not change the outfit.
     *
     * @param thing The thing or things to equip.
     * @param slot The slot to equip them.
     * @returns True if the thing was sucessfully equipped, and false otherwise.
     */
  }, {
    key: "equip",
    value: function equip(thing, slot) {
      if (Array.isArray(thing)) {
        if (slot !== undefined) return this.equipFirst(thing, slot);
        return thing.every(val => this.equip(val));
      }
      if (thing instanceof kolmafia.Item) return this.equipItem(thing, slot);
      if (thing instanceof kolmafia.Familiar) return this.equipFamiliar(thing);
      if (thing instanceof Outfit) return this.equipSpec(thing.spec());
      return this.equipSpec(thing);
    }
  }, {
    key: "equipRider",
    value:
    /**
     * Add a rider to the outfit.
     *
     * This function does *not* equip the corresponding item; it must be equipped separately.
     *
     * If a familiar is already specified as the rider that is different from the provided target, this function will return false and not change the rider.
     * @param target The familiar to use as the rider, or a ranked list of familiars to try to use as the rider.
     * @returns True if we successfully set the slot to a valid rider.
     */
    function equipRider(target, slot) {
      var current = this.riders.get(slot);
      var targets = Array.isArray(target) ? target : [target];
      if (current) {
        return targets.includes(current);
      }
      // Gather the set of riders that are equipped in other rider slots.
      var otherRiders = _toConsumableArray(this.riders.entries()).filter(_ref => {
        var _ref2 = _slicedToArray(_ref, 1),
          key = _ref2[0];
        return slot !== key;
      }).map(_ref3 => {
        var _ref4 = _slicedToArray(_ref3, 2),
          value = _ref4[1];
        return value;
      });
      var fam = targets.find(f => have$a(f) && this.familiar !== f && !otherRiders.includes(f));
      if (fam) {
        this.riders.set(slot, fam);
        return true;
      }
      return false;
    }
    /**
     * Add a bjornified familiar to the outfit.
     *
     * This function does *not* equip the buddy bjorn itself; it must be equipped separately.
     *
     * If a familiar is already specified for the buddy bjorn that is different from the provided target, this function will return false and not change the buddy bjorn.
     * @param target The familiar to bjornify, or a ranked list of familiars to try to bjornify.
     * @returns True if we successfully set the bjorn to a valid target.
     */
  }, {
    key: "bjornify",
    value: function bjornify(target) {
      return this.equipRider(target, $slot`buddy-bjorn`);
    }
    /**
     * Add anenthroned familiar to the outfit.
     *
     * This function does *not* equip the crown of thrones itself; it must be equipped separately.
     *
     * If a familiar is already specified for the crown of thrones that is different from the provided target, this function will return false and not change the crown of thrones.
     * @param target The familiar to enthrone, or a ranked list of familiars to try to enthrone.
     * @returns True if we successfully set the enthrone to a valid target.
     */
  }, {
    key: "enthrone",
    value: function enthrone(target) {
      return this.equipRider(target, $slot`crown-of-thrones`);
    }
    /**
     * Set the provided modes for items that may be equipped in the outfit.
     *
     * This function does *not* equip items for the set modes; they must be
     * equipped separately.
     *
     * If a mode is already set for an item that is different from the provided
     * mode, this function will return false and not change the mode for that
     * item. (But other modes might still be changed if they are compatible.)
     *
     * Note that the superhero and instuctions of a retrocape can be set
     * independently (`undefined` is treated as "don't care").
     *
     * @param modes Modes to set in this outfit.
     * @returns True if all modes were sucessfully set, and false otherwise.
     */
  }, {
    key: "setModes",
    value: function setModes(modes) {
      var _a, _b;
      var compatible = true;
      // Check if the new modes are compatible with existing modes
      for (var _i2 = 0, _modeableCommands = modeableCommands; _i2 < _modeableCommands.length; _i2++) {
        var mode = _modeableCommands[_i2];
        if (mode === "retrocape") continue; // checked below
        if (this.modes[mode] && modes[mode] && this.modes[mode] !== modes[mode]) {
          compatible = false;
        }
      }
      // Check if retrocape modes are compatible
      // (Parts that are undefined are compatible with everything)
      if (this.modes["retrocape"] && modes["retrocape"]) {
        if (this.modes["retrocape"][0] && modes["retrocape"][0] && this.modes["retrocape"][0] !== modes["retrocape"][0]) {
          compatible = false;
        }
        if (this.modes["retrocape"][1] && modes["retrocape"][1] && this.modes["retrocape"][1] !== modes["retrocape"][1]) {
          compatible = false;
        }
        this.modes["retrocape"][0] = (_a = this.modes["retrocape"][0]) !== null && _a !== void 0 ? _a : modes["retrocape"][0];
        this.modes["retrocape"][1] = (_b = this.modes["retrocape"][1]) !== null && _b !== void 0 ? _b : modes["retrocape"][1];
      }
      this.modes = _objectSpread2(_objectSpread2({}, modes), this.modes);
      return compatible;
    }
    /**
     * Check if it is possible to equip a thing to this outfit using .equip().
     *
     * This does not change the current outfit.
     *
     * @param thing The thing to equip.
     * @param slot The slot to equip them.
     * @returns True if this thing can be equipped.
     */
  }, {
    key: "canEquip",
    value: function canEquip(thing, slot) {
      var outfit = this.clone();
      return outfit.equip(thing, slot);
    }
    /**
     * Check if it is possible to equip a thing to this outfit using .equip(); if it is, do so.
     *
     * This does change the current outfit.
     * @param thing The thing to equip.
     * @param slot The slot to equip them.
     * @returns True if this thing was successfully equipped.
     */
  }, {
    key: "tryEquip",
    value: function tryEquip(thing, slot) {
      return this.canEquip(thing, slot) && this.equip(thing, slot);
    }
  }, {
    key: "afterDress",
    value: function afterDress() {
      var _this$postActions;
      (_this$postActions = this.postActions).push.apply(_this$postActions, arguments);
    }
  }, {
    key: "beforeDress",
    value: function beforeDress() {
      var _this$preActions;
      (_this$preActions = this.preActions).push.apply(_this$preActions, arguments);
    }
    /**
     * Equip this outfit.
     */
  }, {
    key: "_dress",
    value: function _dress(refreshed) {
      if (this.familiar) kolmafia.useFamiliar(this.familiar);
      var targetEquipment = Array.from(this.equips.values());
      var usedSlots = new Set();
      // First, we equip non-accessory equipment.
      var nonaccessorySlots = $slots`weapon, off-hand, hat, back, shirt, pants, familiar`;
      var bjorn = this.riders.get($slot`buddy-bjorn`);
      if (bjorn && (this.equips.get($slot`back`) === $item`Buddy Bjorn` || this.getBonus($item`Buddy Bjorn`))) {
        usedSlots.add($slot`buddy-bjorn`);
        usedSlots.add($slot`crown-of-thrones`);
      }
      var crown = this.riders.get($slot`crown-of-thrones`);
      if (crown && (this.equips.get($slot`hat`) === $item`Crown of Thrones` || this.getBonus($item`Crown of Thrones`))) {
        usedSlots.add($slot`buddy-bjorn`);
        usedSlots.add($slot`crown-of-thrones`);
      }
      // Then, we remove existing equipment only when it would block the new outfit:
      // 1. An existing 2-handed weapon would block offhands
      if (weaponHands(kolmafia.equippedItem($slot`weapon`)) !== 1 && this.equips.has($slot`offhand`) && !this.equips.has($slot`weapon`)) kolmafia.equip($slot`weapon`, $item.none);
      // 2. An existing dual-fisted ranged weapon would block melee weapons.
      if (!weaponsCompatible(this.equips.get($slot`weapon`), kolmafia.equippedItem($slot`off-hand`))) kolmafia.equip($slot`off-hand`, $item.none);
      // 3. Equipment that will be used in a different slot than
      // where it is currently equipped, to avoid a mafia issue.
      // Order is anchored here to prevent DFSS shenanigans
      var _iterator3 = _createForOfIteratorHelper(nonaccessorySlots),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var slot = _step3.value;
          if (targetEquipment.includes(kolmafia.equippedItem(slot)) && this.equips.get(slot) !== kolmafia.equippedItem(slot) || this.avoid.includes(kolmafia.equippedItem(slot))) kolmafia.equip(slot, $item.none);
        }
        // Then we equip all the non-accessory equipment.
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      var _iterator4 = _createForOfIteratorHelper(nonaccessorySlots),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var _slot = _step4.value;
          var equipment = this.equips.get(_slot);
          if (equipment) {
            kolmafia.equip(_slot, equipment);
            usedSlots.add(_slot);
          }
        }
        // Next, we equip accessories
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      var accessorySlots = $slots`acc1, acc2, acc3`;
      var accessoryEquips = accessorySlots.map(slot => this.equips.get(slot)).filter(item => item !== undefined);
      // To plan how to equip accessories, first check which accessories are
      // already equipped in some accessory slot. There is no need to move them,
      // since KoL doesn't care what order accessories are equipped in.
      var missingAccessories = []; // accessories that are not already equipped
      var _iterator5 = _createForOfIteratorHelper(accessoryEquips),
        _step5;
      try {
        var _loop = function _loop() {
          var accessory = _step5.value;
          var alreadyEquipped = accessorySlots.find(slot => !usedSlots.has(slot) && kolmafia.equippedItem(slot) === accessory);
          if (alreadyEquipped) {
            usedSlots.add(alreadyEquipped);
          } else {
            missingAccessories.push(accessory);
          }
        };
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          _loop();
        }
        // Then, for all accessories that are not currently equipped, use the first
        // open slot to place them.
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      for (var _i3 = 0, _missingAccessories = missingAccessories; _i3 < _missingAccessories.length; _i3++) {
        var accessory = _missingAccessories[_i3];
        var unusedSlot = accessorySlots.find(slot => !usedSlots.has(slot));
        if (unusedSlot === undefined) {
          // This should only occur if there is a bug in .dress()
          throw `No accessory slots remaining`;
        }
        kolmafia.equip(unusedSlot, accessory);
        usedSlots.add(unusedSlot);
      }
      // Remaining slots are filled by the maximizer
      var modes = convertToLibramModes(this.modes);
      if (this.modifier.length > 0 || _toConsumableArray(this.bonuses).filter(_ref5 => {
        var _ref6 = _slicedToArray(_ref5, 2),
          value = _ref6[1];
        return value;
      }).length > 0) {
        var allRequirements = [new Requirement(this.modifier, {
          forceEquip: _toConsumableArray(this.equips).filter(_ref7 => {
            var _ref8 = _slicedToArray(_ref7, 2),
              slot = _ref8[0],
              item = _ref8[1];
            return item !== $item.none && (slot !== $slot`familiar` || $slots`familiar, off-hand`.includes(kolmafia.toSlot(item)));
          }).map(_ref9 => {
            var _ref0 = _slicedToArray(_ref9, 2),
              item = _ref0[1];
            return item;
          }),
          preventSlot: _toConsumableArray(usedSlots),
          preventEquip: this.avoid,
          modes: modes,
          bonusEquip: this.bonuses
        })];
        if (refreshed) allRequirements.push(FORCE_REFRESH_REQUIREMENT);
        if (!Requirement.merge(allRequirements).maximize()) {
          if (!refreshed) {
            kolmafia.cliExecute("refresh inventory");
            this._dress(true);
            return;
          } else throw new Error("Failed to maximize properly!");
        }
        kolmafia.logprint(`Maximize: ${this.modifier}`);
      }
      // Set the modes of any equipped items.
      applyModes(modes);
      // Handle the rider slots next
      if (bjorn && kolmafia.haveEquipped($item`Buddy Bjorn`)) {
        if (kolmafia.myEnthronedFamiliar() === bjorn) kolmafia.enthroneFamiliar($familiar.none);
        if (kolmafia.myBjornedFamiliar() !== bjorn) kolmafia.bjornifyFamiliar(bjorn);
      }
      if (crown && kolmafia.haveEquipped($item`Crown of Thrones`)) {
        if (kolmafia.myBjornedFamiliar() === crown) kolmafia.bjornifyFamiliar($familiar.none);
        if (kolmafia.myEnthronedFamiliar() !== crown) kolmafia.enthroneFamiliar(crown);
      }
      // Verify that all equipment was indeed equipped
      if (this.familiar !== undefined && kolmafia.myFamiliar() !== this.familiar) throw `Failed to fully dress (expected: familiar ${this.familiar})`;
      var _iterator6 = _createForOfIteratorHelper(nonaccessorySlots),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var _slot2 = _step6.value;
          if (this.equips.has(_slot2) && kolmafia.equippedItem(_slot2) !== this.equips.get(_slot2)) {
            throw `Failed to fully dress (expected: ${_slot2} ${this.equips.get(_slot2)})`;
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      var _iterator7 = _createForOfIteratorHelper(accessoryEquips),
        _step7;
      try {
        var _loop2 = function _loop2() {
          var accessory = _step7.value;
          if (kolmafia.equippedAmount(accessory) < accessoryEquips.filter(acc => acc === accessory).length) {
            throw `Failed to fully dress (expected: acc ${accessory})`;
          }
        };
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          _loop2();
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      for (var _i4 = 0, _arr = [[$slot`buddy-bjorn`, $item`Buddy Bjorn`, kolmafia.myBjornedFamiliar], [$slot`crown-of-thrones`, $item`Crown of Thrones`, kolmafia.myEnthronedFamiliar]]; _i4 < _arr.length; _i4++) {
        var _arr$_i = _slicedToArray(_arr[_i4], 3),
          rider = _arr$_i[0],
          throne = _arr$_i[1],
          checkingFunction = _arr$_i[2];
        var wanted = this.riders.get(rider);
        if (_toConsumableArray(this.equips.values()).includes(throne) && wanted && checkingFunction() !== wanted) {
          throw `Failed to fully dress: (expected ${rider} ${wanted})`;
        }
      }
    }
  }, {
    key: "dress",
    value: function dress() {
      var _iterator8 = _createForOfIteratorHelper(this.preActions),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var action = _step8.value;
          action();
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      this._dress(false);
      var _iterator9 = _createForOfIteratorHelper(this.postActions),
        _step9;
      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var _action = _step9.value;
          _action();
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
    }
    /**
     * Build an Outfit identical to this outfit.
     */
  }, {
    key: "clone",
    value: function clone() {
      var result = new Outfit();
      result.equips = new Map(this.equips);
      result.skipDefaults = this.skipDefaults;
      result.familiar = this.familiar;
      result.modifier = _toConsumableArray(this.modifier);
      result.avoid = _toConsumableArray(this.avoid);
      result.modes = _objectSpread2({}, this.modes);
      result.riders = new Map(this.riders);
      result.bonuses = new Map(this.bonuses);
      _callSpread(result.beforeDress, result, _toConsumableArray(this.preActions));
      _callSpread(result.afterDress, result, _toConsumableArray(this.postActions));
      return result;
    }
    /**
     * Build an OutfitSpec identical to this outfit.
     */
  }, {
    key: "spec",
    value: function spec() {
      var _a;
      var result = {
        modifier: _toConsumableArray(this.modifier),
        avoid: _toConsumableArray(this.avoid),
        skipDefaults: this.skipDefaults,
        modes: _objectSpread2({}, this.modes),
        bonuses: new Map(this.bonuses)
      };
      if (this.familiar) result.familiar = this.familiar;
      // Add all equipment forced in a particular slot
      for (var _i5 = 0, _outfitSlots2 = outfitSlots; _i5 < _outfitSlots2.length; _i5++) {
        var slotName = _outfitSlots2[_i5];
        var entry = this.equips.get((_a = new Map([["famequip", $slot`familiar`], ["offhand", $slot`off-hand`]]).get(slotName)) !== null && _a !== void 0 ? _a : kolmafia.toSlot(slotName));
        if (entry) result[slotName] = entry;
      }
      // Include the riders
      var riders = {};
      var buddyRider = this.riders.get($slot`buddy-bjorn`);
      if (buddyRider !== undefined) riders["buddy-bjorn"] = buddyRider;
      var throneRider = this.riders.get($slot`crown-of-thrones`);
      if (throneRider !== undefined) riders["crown-of-thrones"] = throneRider;
      if (buddyRider !== undefined || throneRider !== undefined) result.riders = riders;
      if (this.preActions.length) result.beforeDress = this.preActions;
      if (this.postActions.length) result.afterDress = this.postActions;
      return result;
    }
  }], [{
    key: "current",
    value: function current() {
      var _a;
      var outfit = new Outfit();
      var familiar = kolmafia.myFamiliar();
      if (outfit.equip(familiar)) {
        throw `Failed to create outfit from current state (expected: familiar ${familiar})`;
      }
      for (var _i6 = 0, _outfitSlots3 = outfitSlots; _i6 < _outfitSlots3.length; _i6++) {
        var slotName = _outfitSlots3[_i6];
        var slot = (_a = new Map([["famequip", $slot`familiar`], ["offhand", $slot`off-hand`]]).get(slotName)) !== null && _a !== void 0 ? _a : kolmafia.toSlot(slotName);
        var item = kolmafia.equippedItem(slot);
        if (!outfit.equip(item, slot)) {
          throw `Failed to create outfit from current state (expected: ${slot} ${item})`;
        }
      }
      if (kolmafia.haveEquipped($item`Crown of Thrones`)) outfit.riders.set($slot`crown-of-thrones`, kolmafia.myEnthronedFamiliar());
      if (kolmafia.haveEquipped($item`Buddy Bjorn`)) outfit.riders.set($slot`buddy-bjorn`, kolmafia.myBjornedFamiliar());
      outfit.setModes(getCurrentModes());
      return outfit;
    }
  }, {
    key: "from",
    value: function from(spec) {
      var error = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var _a;
      var outfit = new Outfit();
      if (spec instanceof Requirement) {
        var result = {};
        result.modifier = spec.maximizeParameters;
        if ((_a = spec.maximizeOptions.forceEquip) === null || _a === void 0 ? void 0 : _a.length) {
          result.equip = spec.maximizeOptions.forceEquip;
        }
        result.avoid = spec.maximizeOptions.preventEquip;
        result.bonuses = spec.maximizeOptions.bonusEquip;
        if (spec.maximizeOptions.modes) {
          result.modes = convertFromLibramModes(spec.maximizeOptions.modes);
        }
        // Not sure if this is necessary
        var cleanedResult = Object.fromEntries(_toConsumableArray(Object.entries(result)).filter(_ref1 => {
          var _ref10 = _slicedToArray(_ref1, 2),
            v = _ref10[1];
          return v !== undefined;
        }));
        return Outfit.from(cleanedResult);
      }
      var success = outfit.equip(spec);
      if (!success && error) throw error;
      return success ? outfit : null;
    }
  }]);
}();
/**
 * Get the modes of this outfit in a type compatible with Libram.
 *
 * This conversion is needed since we store the retrocape modes
 * internally as an array, but libram uses a string.
 *
 * @returns The modes equipped to this outfit.
 */
function convertToLibramModes(modes) {
  var _a;
  return {
    backupcamera: modes["backupcamera"],
    umbrella: modes["umbrella"],
    snowsuit: modes["snowsuit"],
    edpiece: modes["edpiece"],
    retrocape: (_a = modes["retrocape"]) === null || _a === void 0 ? void 0 : _a.filter(s => s !== undefined).join(" "),
    parka: modes["parka"],
    jillcandle: modes["jillcandle"]
  };
}
function convertFromLibramModes(modes) {
  return modes.retrocape ? _objectSpread2(_objectSpread2({}, modes), {}, {
    retrocape: modes.retrocape.split(" ")
  }) : modes;
}
/**
 * Get the current modes of all items.
 *
 * @returns The current mode settings for all items, equipped or not.
 */
function getCurrentModes() {
  return {
    backupcamera: getMode("backupCameraMode", ["ml", "meat", "init"]),
    umbrella: getMode("umbrellaState", ["broken", "forward-facing", "bucket style", "pitchfork style", "constantly twirling", "cocoon"]),
    snowsuit: getMode("snowsuit", ["eyebrows", "smirk", "nose", "goatee", "hat"]),
    edpiece: getMode("edPiece", ["bear", "owl", "puma", "hyena", "mouse", "weasel", "fish"]),
    retrocape: [getMode("retroCapeSuperhero", ["vampire", "heck", "robot"]), getMode("retroCapeWashingInstructions", ["hold", "thrill", "kiss", "kill"])],
    parka: getMode("parkaMode", ["kachungasaur", "dilophosaur", "ghostasaurus", "spikolodon", "pterodactyl"]),
    jillcandle: getMode("jillcandle", ["disco", "ultraviolet", "reading", "red"])
  };
}
/**
 * Get the current value for a mode in a type-safe way.
 *
 * @param property The mafia property for the mode.
 * @param options A typed list of options for the mode.
 * @returns The mode if the property value matched a valid option, or undefined.
 */
function getMode(property, options) {
  var val = get$1(property, "");
  return options.find(s => s === val); // .includes has type issues
}
/**
 * Returns true if the provided weapons are compatible for dual-wielding.
 * (Ranged weapons cannot be equipped alongside melee/myst weapons).
 */
function weaponsCompatible(weapon, offhand) {
  if (!weapon || weapon === $item`none`) return true;
  if (!offhand || offhand === $item`none`) return true;
  if (kolmafia.toSlot(offhand) !== $slot`weapon`) return true;
  var weaponStat = kolmafia.weaponType(weapon);
  var offhandStat = kolmafia.weaponType(offhand);
  if (weaponStat === $stat`Moxie` && (offhandStat === $stat`Mysticality` || offhandStat === $stat`Muscle`)) return false;
  if (offhandStat === $stat`Moxie` && (weaponStat === $stat`Mysticality` || weaponStat === $stat`Muscle`)) return false;
  return true;
}

var grimoireCCS = "grimoire_macro";
/**
 * An Engine which allows for custom engine state. Most beginning users should
 * use the Engine class instead.
 */
var ContextualEngine = /*#__PURE__*/function () {
  /**
   * Create the engine.
   * @param tasks A list of tasks for looking up task dependencies.
   * @param options Basic configuration of the engine.
   */
  function ContextualEngine(tasks, options) {
    _classCallCheck(this, ContextualEngine);
    this.attempts = {};
    this.propertyManager = new PropertiesManager();
    this.tasks_by_name = new Map();
    this.cachedCcsContents = "";
    this.options = options !== null && options !== void 0 ? options : {};
    this.tasks = tasks.map(task => _objectSpread2(_objectSpread2({}, this.options.default_task_options), task));
    var _iterator = _createForOfIteratorHelper(this.tasks),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var task = _step.value;
        this.tasks_by_name.set(task.name, task);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    this.initPropertiesManager(this.propertyManager);
  }
  /**
   * Determine the next task to perform.
   * By default, this is the first task in the task list that is available.
   * @returns The next task to perform, or undefined if no tasks are available.
   */
  return _createClass(ContextualEngine, [{
    key: "getNextTask",
    value: function getNextTask() {
      return this.tasks.find(task => this.available(task));
    }
    /**
     * Continually get the next task and execute it.
     * @param actions If given, only perform up to this many tasks.
     */
  }, {
    key: "run",
    value: function run(actions) {
      for (var i = 0; i < (actions !== null && actions !== void 0 ? actions : Infinity); i++) {
        var task = this.getNextTask();
        if (!task) return;
        this.execute(task);
      }
    }
    /**
     * Close the engine and reset all properties.
     * After this has been called, this object should not be used.
     */
  }, {
    key: "destruct",
    value: function destruct() {
      this.propertyManager.resetAll();
      kolmafia.setAutoAttack(0);
    }
    /**
     * Check if the given task is available at this moment.
     * @param task: The task to check.
     * @returns true if all dependencies are complete and the task is ready.
     *  Note that dependencies are not checked transitively. That is, if
     *  A depends on B which depends on C, then A is ready if B is complete
     *  (regardless of if C is complete or not).
     */
  }, {
    key: "available",
    value: function available(task) {
      var _a, _b;
      if (((_a = task.limit) === null || _a === void 0 ? void 0 : _a.skip) !== undefined && this.attempts[task.name] >= task.limit.skip) return false;
      var _iterator2 = _createForOfIteratorHelper((_b = task.after) !== null && _b !== void 0 ? _b : []),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var after = _step2.value;
          var after_task = this.tasks_by_name.get(after);
          if (after_task === undefined) throw `Unknown task dependency ${after} on ${task.name}`;
          if (!after_task.completed(this.getContext(task))) return false;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      if (task.ready && !task.ready(this.getContext(task))) return false;
      if (task.completed(this.getContext(task))) return false;
      return true;
    }
    /**
     * Perform all steps to execute the provided task.
     * This is the main entry point for the Engine.
     * @param task The current executing task.
     */
  }, {
    key: "execute",
    value: function execute(task) {
      var _a, _b, _c, _d, _e;
      this.printExecutingMessage(task);
      // Determine the proper postcondition for after the task executes.
      var postcondition = (_b = (_a = task.limit) === null || _a === void 0 ? void 0 : _a.guard) === null || _b === void 0 ? void 0 : _b.call(_a, this.getContext(task));
      // Acquire any items and effects first, possibly for later execution steps.
      this.acquireItems(task);
      this.acquireEffects(task);
      // Prepare the outfit, with resources.
      var task_combat = (_d = (_c = task.combat) === null || _c === void 0 ? void 0 : _c.clone()) !== null && _d !== void 0 ? _d : new CombatStrategy();
      var outfit = this.createOutfit(task);
      var task_resources = new CombatResources();
      this.customize(task, outfit, task_combat, task_resources);
      this.dress(task, outfit);
      // Prepare combat and choices
      this.setCombat(task, task_combat, task_resources);
      this.setChoices(task, this.propertyManager);
      // Actually perform the task
      var _iterator3 = _createForOfIteratorHelper(task_resources.all()),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var resource = _step3.value;
          (_e = resource.prepare) === null || _e === void 0 ? void 0 : _e.call(resource, this.getContext(task));
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      this.prepare(task);
      this.do(task);
      while (this.shouldRepeatAdv(task)) {
        _set("lastEncounter", "");
        this.do(task);
      }
      this.post(task);
      // Mark that we tried the task, and apply limits
      this.markAttempt(task);
      this.checkLimits(task, postcondition);
    }
    /**
     * Print a message to indicate the task has begun.
     * @param task The current executing task.
     */
  }, {
    key: "printExecutingMessage",
    value: function printExecutingMessage(task) {
      kolmafia.print(``);
      kolmafia.print(`Executing ${task.name}`, "blue");
    }
    /**
     * Acquire all items for the task.
     * @param task The current executing task.
     */
  }, {
    key: "acquireItems",
    value: function acquireItems(task) {
      var _a;
      var acquire = undelay(task.acquire, this.getContext(task));
      var _iterator4 = _createForOfIteratorHelper(acquire || []),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var to_get = _step4.value;
          var num_needed = (_a = to_get.num) !== null && _a !== void 0 ? _a : 1;
          var num_have = kolmafia.itemAmount(to_get.item) + kolmafia.equippedAmount(to_get.item);
          if (num_needed <= num_have) continue;
          if (to_get.useful !== undefined && !to_get.useful()) continue;
          if (to_get.get) {
            to_get.get();
          } else if (to_get.price !== undefined) {
            kolmafia.buy(to_get.item, num_needed - num_have, to_get.price);
          } else if (Object.keys(kolmafia.getRelated(to_get.item, "fold")).length > 0) {
            kolmafia.cliExecute(`fold ${to_get.item}`);
          } else {
            kolmafia.retrieveItem(to_get.item, num_needed);
          }
          if (kolmafia.itemAmount(to_get.item) + kolmafia.equippedAmount(to_get.item) < num_needed && !to_get.optional) {
            throw `Task ${task.name} was unable to acquire ${num_needed} ${to_get.item}`;
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
    }
    /**
     * Acquire all effects for the task.
     * @param task The current executing task.
     */
  }, {
    key: "acquireEffects",
    value: function acquireEffects(task) {
      var _a;
      var effects = (_a = undelay(task.effects, this.getContext(task))) !== null && _a !== void 0 ? _a : [];
      var songs = effects.filter(effect => isSong(effect));
      if (songs.length > maxSongs()) throw "Too many AT songs";
      var extraSongs = Object.keys(kolmafia.myEffects()).map(effectName => kolmafia.toEffect(effectName)).filter(effect => isSong(effect) && !songs.includes(effect));
      while (songs.length + extraSongs.length > maxSongs()) {
        var toRemove = extraSongs.pop();
        if (toRemove === undefined) {
          break;
        } else {
          uneffect(toRemove);
        }
      }
      var _iterator5 = _createForOfIteratorHelper(effects),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var effect = _step5.value;
          ensureEffect(effect);
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    }
    /**
     * Create an outfit for the task with all required equipment.
     * @param task The current executing task.
     */
  }, {
    key: "createOutfit",
    value: function createOutfit(task) {
      var spec = undelay(task.outfit, this.getContext(task));
      if (spec instanceof Outfit) return spec.clone();
      var outfit = new Outfit();
      if (spec !== undefined) {
        if (!outfit.equip(spec) && !this.options.allow_partial_outfits) {
          throw `Unable to equip all items for ${task.name}`;
        }
      }
      return outfit;
    }
    /**
     * Equip the outfit for the task.
     * @param task The current executing task.
     * @param outfit The outfit for the task, possibly augmented by the engine.
     */
  }, {
    key: "dress",
    value: function dress(task, outfit) {
      if (task.do instanceof kolmafia.Location) kolmafia.setLocation(task.do);
      outfit.dress();
    }
    /* eslint-disable @typescript-eslint/no-unused-vars */
    /**
     * Perform any engine-specific customization for the outfit and combat plan.
     *
     * This is a natural method to override in order to:
     *   * Enable the use of any resources in the outfit or combat (e.g., allocate banishers).
     *   * Equip a default outfit.
     *   * Determine additional monster macros at a global level (e.g., use flyers).
     * @param task The current executing task.
     * @param outfit The outfit for the task.
     * @param combat The combat strategy so far for the task.
     * @param resources The combat resources assigned so far for the task.
     */
  }, {
    key: "customize",
    value: function customize(task, outfit, combat, resources) {
      // do nothing by default
    }
    /* eslint-enable @typescript-eslint/no-unused-vars */
    /**
     * Set the choice settings for the task.
     * @param task The current executing task.
     * @param manager The property manager to use.
     */
  }, {
    key: "setChoices",
    value: function setChoices(task, manager) {
      var _a;
      for (var _i = 0, _Object$entries = Object.entries(undelay((_a = task.choices) !== null && _a !== void 0 ? _a : {}, this.getContext(task))); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
          key = _Object$entries$_i[0],
          value = _Object$entries$_i[1];
        if (value === undefined) continue;
        manager.setChoice(parseInt(key), value);
      }
    }
    /**
     * Save the combat macro for this task.
     * @param task The current executing task.
     * @param task_combat The completed combat strategy far for the task.
     * @param task_resources The combat resources assigned for the task.
     */
  }, {
    key: "setCombat",
    value: function setCombat(task, task_combat, task_resources) {
      var _a;
      // Save regular combat macro
      var macro = task_combat.compile(task_resources, (_a = this.options) === null || _a === void 0 ? void 0 : _a.combat_defaults, task.do instanceof kolmafia.Location ? task.do : undefined, this.getContext(task));
      macro.save();
      if (!this.options.ccs) {
        // Use the macro through a CCS file
        var otherCCSEntries = task_combat.compileCcs();
        var ccsContents = ["[default]", `"${macro.toString()}"`].concat(_toConsumableArray(otherCCSEntries)).join("\n");
        // Log Macro + other CCS
        kolmafia.logprint(`CCS: ${ccsContents.replace("\n", "\\n ")}`);
        if (ccsContents !== this.cachedCcsContents) {
          kolmafia.writeCcs(ccsContents, grimoireCCS);
          kolmafia.cliExecute(`ccs ${grimoireCCS}`); // force Mafia to reparse the ccs
          this.cachedCcsContents = ccsContents;
        }
      }
      // Save autoattack combat macro
      var autoattack = task_combat.compileAutoattack(this.getContext(task));
      if (autoattack.toString().length > 1) {
        kolmafia.logprint(`Autoattack macro: ${autoattack.toString()}`);
        autoattack.setAutoAttack();
      } else {
        kolmafia.setAutoAttack(0);
      }
    }
    /**
     * Do any task-specific preparation.
     * @param task The current executing task.
     */
  }, {
    key: "prepare",
    value: function prepare(task) {
      var _a;
      (_a = task.prepare) === null || _a === void 0 ? void 0 : _a.call(task, this.getContext(task));
    }
    /**
     * Actually perform the task.
     * @param task The current executing task.
     */
  }, {
    key: "do",
    value: function _do(task) {
      var result = typeof task.do === "function" ? task.do(this.getContext(task)) : task.do;
      if (result instanceof kolmafia.Location) kolmafia.adv1(result, -1, "");
      kolmafia.runCombat();
      while (kolmafia.inMultiFight()) kolmafia.runCombat();
      if (kolmafia.choiceFollowsFight()) kolmafia.runChoice(-1);
    }
    /**
     * Check if the task.do should be immediately repeated without any prep.
     *
     * By default, this is only used to repeat a task if we hit one of:
     *   1. Halloweener dog noncombats,
     *   2. June cleaver noncombats,
     *   3. Lil' Doctor™ bag noncombat, or
     *   4. Turtle taming noncombats.
     * @param task The current executing task.
     * @returns True if the task should be immediately repeated.
     */
  }, {
    key: "shouldRepeatAdv",
    value: function shouldRepeatAdv(task) {
      return task.do instanceof kolmafia.Location && lastEncounterWasWanderingNC();
    }
    /**
     * Do any task-specific wrapup activities.
     * @param task The current executing task.
     */
  }, {
    key: "post",
    value: function post(task) {
      var _a;
      (_a = task.post) === null || _a === void 0 ? void 0 : _a.call(task, this.getContext(task));
    }
    /**
     * Mark that an attempt was made on the current task.
     * @param task The current executing task.
     */
  }, {
    key: "markAttempt",
    value: function markAttempt(task) {
      if (!(task.name in this.attempts)) this.attempts[task.name] = 0;
      this.attempts[task.name]++;
    }
    /**
     * Check if the task has passed any of its internal limits.
     * @param task The task to check.
     * @param postcondition The postcondition from the task guard.
     * @throws An error if any of the internal limits have been passed.
     */
  }, {
    key: "checkLimits",
    value: function checkLimits(task, postcondition) {
      var _a;
      if (!task.limit) return;
      var failureMessage = task.limit.message ? ` ${task.limit.message}` : "";
      if (!task.completed(this.getContext(task))) {
        if (task.limit.tries && this.attempts[task.name] >= task.limit.tries) throw `Task ${task.name} did not complete within ${task.limit.tries} attempts. Please check what went wrong.${failureMessage}`;
        if (task.limit.soft && this.attempts[task.name] >= task.limit.soft) throw `Task ${task.name} did not complete within ${task.limit.soft} attempts. Please check what went wrong (you may just be unlucky).${failureMessage}`;
        if (task.limit.turns && task.do instanceof kolmafia.Location && task.do.turnsSpent >= task.limit.turns) throw `Task ${task.name} did not complete within ${task.limit.turns} turns. Please check what went wrong.${failureMessage}`;
        if (task.limit.unready && ((_a = task.ready) === null || _a === void 0 ? void 0 : _a.call(task, this.getContext(task)))) throw `Task ${task.name} is still ready, but it should not be. Please check what went wrong.${failureMessage}`;
        if (task.limit.completed) throw `Task ${task.name} is not completed, but it should be. Please check what went wrong.${failureMessage}`;
      }
      if (postcondition && !postcondition()) {
        throw `Task ${task.name} failed its guard. Please check what went wrong.${failureMessage}`;
      }
    }
  }, {
    key: "getDefaultSettings",
    value: function getDefaultSettings() {
      return this.constructor.defaultSettings;
    }
    /**
     * Initialize properties for the script.
     * @param manager The properties manager to use.
     */
  }, {
    key: "initPropertiesManager",
    value: function initPropertiesManager(manager) {
      var _a;
      // Properties adapted from garbo
      manager.set(this.getDefaultSettings());
      if (this.options.ccs !== "") {
        if (this.options.ccs === undefined && kolmafia.readCcs(grimoireCCS) === "") {
          // Write a simple CCS so we can switch to it
          kolmafia.writeCcs("[ default ]\nabort", grimoireCCS);
        }
        manager.set({
          customCombatScript: (_a = this.options.ccs) !== null && _a !== void 0 ? _a : grimoireCCS
        });
      }
    }
  }]);
}();
ContextualEngine.defaultSettings = {
  logPreferenceChange: true,
  logPreferenceChangeFilter: _toConsumableArray(new Set([].concat(_toConsumableArray(get$1("logPreferenceChangeFilter").split(",")), ["libram_savedMacro", "maximizerMRUList", "testudinalTeachings", "_lastCombatStarted"]))).sort().filter(a => a).join(","),
  battleAction: "custom combat script",
  autoSatisfyWithMall: true,
  autoSatisfyWithNPCs: true,
  autoSatisfyWithCoinmasters: true,
  autoSatisfyWithStash: false,
  dontStopForCounters: true,
  maximizerFoldables: true,
  hpAutoRecovery: "-0.05",
  hpAutoRecoveryTarget: "0.0",
  mpAutoRecovery: "-0.05",
  mpAutoRecoveryTarget: "0.0",
  afterAdventureScript: "",
  betweenBattleScript: "",
  choiceAdventureScript: "",
  familiarScript: "",
  currentMood: "apathetic",
  autoTuxedo: true,
  autoPinkyRing: true,
  autoGarish: true,
  allowNonMoodBurning: false,
  allowSummonBurning: true,
  libramSkillsSoftcore: "none"
};
var Engine = /*#__PURE__*/function (_ContextualEngine) {
  function Engine() {
    _classCallCheck(this, Engine);
    return _callSuper(this, Engine, arguments);
  }
  _inherits(Engine, _ContextualEngine);
  return _createClass(Engine, [{
    key: "getContext",
    value:
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    function getContext(task) {
      return;
    }
  }]);
}(ContextualEngine);
function maxSongs() {
  return have$a($skill`Mariachi Memory`) ? 4 : 3;
}
var wanderingNCs = new Set([
// Halloweener dog noncombats
"Wooof! Wooooooof!", "Playing Fetch*",
// June cleaver noncombats
"Aunts not Ants", "Bath Time", "Beware of Aligator", "Delicious Sprouts", "Hypnotic Master", "Lost and Found", "Poetic Justice", "Summer Days", "Teacher's Pet",
// Lil' Doctor™ bag noncombat
"A Pound of Cure",
// 11 Things I H8 About U
"Eye-Eye-Eye!"]);
var environmentSpecificNCs = new Map([["Even Tamer Than Usual", "indoor"], ["Never Break the Chain", "indoor"], ["Close, but Yes Cigar", "indoor"], ["Armchair Quarterback", "indoor"], ["This Turtle Rocks!", "outdoor"], ["Really Sticking Her Neck Out", "outdoor"], ["It Came from Beneath the Sewer? Great!", "outdoor"], ["Don't Be Alarmed, Now", "outdoor"], ["Puttin' it on Wax", "underground"], ["More Like... Hurtle", "underground"], ["Musk! Musk! Musk!", "underground"], ["Silent Strolling", "underwater"]]);
var zoneSpecificNCs = new Map(Object.entries(kolmafia.fileToBuffer("data/encounters.txt").split("\n").reduce((obj, line) => {
  var _a;
  var _line$split = line.split("\t"),
    _line$split2 = _slicedToArray(_line$split, 3),
    location = _line$split2[0],
    type = _line$split2[1],
    name = _line$split2[2];
  if (type !== "TURTLE" || location === "*") return obj;
  return _objectSpread2(_objectSpread2({}, obj), {}, {
    [name]: [].concat(_toConsumableArray((_a = obj[name]) !== null && _a !== void 0 ? _a : []), [kolmafia.toLocation(location)])
  });
}, {})));
/**
 * Return true if the last adv was one of:
 *   1. Halloweener dog noncombats,
 *   2. June cleaver noncombats,
 *   3. Lil' Doctor™ bag noncombat, or
 *   4. Turtle taming noncombats.
 */
function lastEncounterWasWanderingNC() {
  var _a, _b, _c;
  var last = get$1("lastEncounter");
  if (zoneSpecificNCs.has(last)) {
    // Handle NCs with a duplicated name
    var zones = (_a = zoneSpecificNCs.get(last)) !== null && _a !== void 0 ? _a : [];
    return zones.includes((_b = get$1("lastAdventure")) !== null && _b !== void 0 ? _b : $location.none);
  } else {
    var environment = environmentSpecificNCs.get(last);
    if (environment === ((_c = get$1("lastAdventure")) === null || _c === void 0 ? void 0 : _c.environment)) return true;
    return wanderingNCs.has(last);
  }
}

/**
 * Extract a list of tasks from the provided quests.
 *
 * Each task name is prepended with the quest name ("Quest Name/Task Name").
 * The quest-local names referred to in task.after are updated appropriately.
 * The task completion condition is updated to include the quest completion.
 *
 * Tasks are returned in-order: all tasks from the first quest, then all tasks
 * from the second quest, etc.
 *
 * @param quests The list of quests. This method does not modify the quest
 *    objects or their tasks.
 * @param implicitAfter If true, each task with task.after = undefined will
 *    have a dependency added on the previous task in the list.
 * @returns A list of tasks from the input quests (with updated properties).
 */
function getTasks(quests) {
  var implicitAfter = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var verifyTaskDependencies = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  var _a;
  var result = [];
  var _iterator = _createForOfIteratorHelper(quests),
    _step;
  try {
    var _loop = function _loop() {
      var quest = _step.value;
      var questCompleted = quest.completed;
      var questReady = quest.ready;
      var _iterator2 = _createForOfIteratorHelper(quest.tasks),
        _step2;
      try {
        var _loop2 = function _loop2() {
          var task = _step2.value;
          // Include quest name in task names and dependencies (unless dependency quest is given)
          var renamedTask = _objectSpread2({}, task);
          renamedTask.name = `${quest.name}/${task.name}`;
          renamedTask.after = (_a = task.after) === null || _a === void 0 ? void 0 : _a.map(after => after.includes("/") ? after : `${quest.name}/${after}`);
          // Include previous task as a dependency
          if (implicitAfter && task.after === undefined && result.length > 0) renamedTask.after = [result[result.length - 1].name];
          // Include quest completion in task completion
          if (questCompleted !== undefined) {
            var taskCompleted = task.completed;
            renamedTask.completed = ctx => questCompleted(ctx) || taskCompleted(ctx);
          }
          var taskReady = renamedTask.ready;
          if (questReady !== undefined && taskReady !== undefined) {
            renamedTask.ready = ctx => questReady(ctx) && taskReady(ctx);
          } else if (questReady !== undefined) {
            renamedTask.ready = ctx => questReady(ctx);
          }
          result.push(renamedTask);
        };
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          _loop2();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    };
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      _loop();
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (verifyTaskDependencies) verifyDependencies(result);
  return result;
}
function verifyDependencies(tasks) {
  var _a;
  // Verify the dependency names of all tasks
  var names = new Set();
  var _iterator3 = _createForOfIteratorHelper(tasks),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var task = _step3.value;
      names.add(task.name);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  var _iterator4 = _createForOfIteratorHelper(tasks),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var _task = _step4.value;
      var _iterator5 = _createForOfIteratorHelper((_a = _task.after) !== null && _a !== void 0 ? _a : []),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var after = _step5.value;
          if (!names.has(after)) {
            throw `Unknown task dependency ${after} of ${_task.name}`;
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return tasks;
}

var defaultOptionalEffects = [{
  effect: $effect`Empathy`,
  skill: $skill`Empathy of the Newt`
}, {
  effect: $effect`Thoughtful Empathy`,
  skill: $skill`Empathy of the Newt`,
  condition: () => have$a($item`April Shower Thoughts shield`)
}, {
  effect: $effect`Leash of Linguini`,
  skill: $skill`Leash of Linguini`
}, {
  effect: $effect`Blood Bond`,
  skill: $skill`Blood Bond`
}, {
  effect: $effect`Elemental Saucesphere`,
  skill: $skill`Elemental Saucesphere`
}, {
  effect: $effect`Astral Shell`,
  skill: $skill`Astral Shell`
}, {
  effect: $effect`Only Dogs Love a Drunken Sailor`,
  skill: $skill`Only Dogs Love a Drunken Sailor`
}];
function validDefaultEffects() {
  return defaultOptionalEffects.filter(optionalEffect => {
    var _optionalEffect$condi;
    return have$a(optionalEffect.skill) && (((_optionalEffect$condi = optionalEffect.condition) === null || _optionalEffect$condi === void 0 ? void 0 : _optionalEffect$condi.call(optionalEffect)) ?? true);
  });
}
function defaultEffects() {
  return validDefaultEffects().map(optionalEffect => optionalEffect.effect);
}
function prebuff(turns) {
  var _iterator = _createForOfIteratorHelper(validDefaultEffects()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var ef = _step.value;
      var casts = Math.ceil((turns - kolmafia.haveEffect(ef.effect)) / kolmafia.turnsPerCast(ef.skill));
      if (casts > 0) {
        // this should automatically handle maintaining hp/mp
        kolmafia.cliExecute(`cast ${casts} ${ef.skill} ^ ${ef.effect}`);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
}

/** Reward data maintained by tools/updateSocp.mts. */
// SoCP drop list updated 18 December 2026
var dailySpecials = {
  "Five": {
    "min": 10,
    "max": 100,
    "items": ["Crimbo salad", "aspirin", "bark rootbeer", "bottle of bubbles", "bubble-wrap simulator", "drive-thru burger", "elven moonshine", "industrially-crushed ice", "laser-broiled pear", "paperclip", "steamed oyster", "stuffed doppelshifter", "stuffed gray blob", "flour cookie"]
  },
  "Four": {
    "min": 101,
    "max": 500,
    "items": ["\"caramel\" orange", "BittyCar HotCar", "Crimbeau de toilette", "Crimbo Factory surprise box", "Crimboysters Rockefeller", "Elf Guard safety bear", "Uncle Greenspan's Bathroom Finance Guide", "battered Crimbo Crate", "bottle of Crimbognac", "cheap elven gloves", "cloning kit", "clovermint", "cyborg stompin' boot", "elven socks", "iron chain", "penguin thesaurus", "peppermint-scented socks", "pine cone", "reindeer hammer", "stuffed kraken", "deck of tropical cards", "set of jacks", "lollipop cufflinks"]
  },
  "Three": {
    "min": 501,
    "max": 1500,
    "items": ["C.B.F.G.", "ChibiBuddy™ (off)", "Crimbuccaneer premium booty sack", "Crimbuccaneer squirtblunderbuss", "Elf Guard honor present", "Elf Guard squirtgun", "Fuzzby", "Satan hat", "antique nutcracker beard", "antique nutcracker boots", "antique nutcracker cape", "antique nutcracker drumstick", "antique nutcracker epaulets", "antique nutcracker hat", "antique nutcracker pants", "antique nutcracker sword", "antique nutcracker waistcoat", "augmented-reality shades", "biomechanical crimborg helmet", "biomechanical crimborg leg armor", "candy egg deviler", "cheerful Crimbo sweater", "cheerful pajama pants", "crystal belt buckle", "depleted Crimbonium football helmet", "dusty Crimbo crate", "electronic dulcimer pants", "elven tambourine", "fitness wristband", "golden fleece", "lucky napkin", "miniature goose mask", "nylon Christmas stockings", "portable steam unit", "roboduck-on-a-string", "saffron antaravasaka", "snow belly", "snow hat", "snow pants", "sucker hakama", "sucker kabuto", "sucker tachi", "tinsel orb", "carnivorous potted plant", "string of Crimbo lights", "Crimbo ukulele", "brainwave-controlled unicorn horn"]
  },
  "Two": {
    "min": 1501,
    "max": 2500,
    "items": ["A Crimbo Carol, Ch. 1", "A Crimbo Carol, Ch. 2", "A Crimbo Carol, Ch. 3", "A Crimbo Carol, Ch. 4", "A Crimbo Carol, Ch. 5", "A Crimbo Carol, Ch. 6", "CRIMBCO Employee Handbook (chapter 1)", "CRIMBCO Employee Handbook (chapter 2)", "CRIMBCO Employee Handbook (chapter 3)", "CRIMBCO Employee Handbook (chapter 4)", "CRIMBCO Employee Handbook (chapter 5)", "Hanukkimbo dreidl", "Jackass Plumber home game", "Lil' Snowball Factory", "Mini-Crimbot crate", "The Big Book of Communism", "Trivial Avocations board game", "barrel-aged eggnog", "deactivated mini-Trainbot", "deluxe fax machine", "festive egg sac", "pet anchor", "pet bad vibe", "portable photocopier", "robotronic egg", "sturdy Crimbo crate", "warehouse key", "yule pup", "Lump-Stacking for Beginners", "The Spirit of Giving", "tropical wrapping paper"]
  },
  "One": {
    "min": 2501,
    "max": 3000,
    "items": ["Carol of the Bulls", "Carol of the Hells", "Carol of the Thrills", "Crimbot ROM: Mathematical Precision", "Crimbot ROM: Rapid Prototyping", "Crimbot ROM: Ruthless Efficiency", "Rethinking Candy", "The Journal of Mime Science Vol. 1", "The Journal of Mime Science Vol. 2", "The Journal of Mime Science Vol. 3", "The Journal of Mime Science Vol. 4", "The Journal of Mime Science Vol. 5", "The Journal of Mime Science Vol. 6", "Tickle-Me Emilio", "tiny plastic sword", "warbear requisition box", "Elf Guard temporary (permanent) tattoo", "Crimbuccaneer tattoo gift certificate"]
  }
};

/**
 * Value the next knucklebone after reserving enough for two of each better
 * daily special. Prices are evaluated lazily and cached; current bone balance
 * is read on each call.
 * This models one rotation of the special pool, without forecasting future drops.
 *
 * @param value Value function for a tradeable reward.
 * @returns A knucklebone valuation function, with an optional arg for available bones.
 */
function makeKnuckleboneValue(value) {
  var rewards;
  return function () {
    var bones = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : kolmafia.itemAmount($item`knucklebone`) + kolmafia.closetAmount($item`knucklebone`) + kolmafia.storageAmount($item`knucklebone`);
    rewards ?? (rewards = Object.values(dailySpecials).flatMap(_ref => {
      var min = _ref.min,
        max = _ref.max,
        items = _ref.items;
      var cost = (min + max) / 2;
      return kolmafia.Item.get(items).filter(item => item.tradeable).map(item => ({
        cost,
        meatPerBone: value(item) / cost
      }));
    }).filter(_ref2 => {
      var meatPerBone = _ref2.meatPerBone;
      return meatPerBone > 0;
    }).sort((a, b) => b.meatPerBone - a.meatPerBone));
    var _iterator = _createForOfIteratorHelper(rewards),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _step.value,
          cost = _step$value.cost,
          meatPerBone = _step$value.meatPerBone;
        if (bones < 2 * cost) return meatPerBone;
        bones -= 2 * cost;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return 0;
  };
}

function makeValue() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var regularValueCache = new Map();
  var historicalValueCache = new Map();
  var inputValues = options.itemValues ? _toConsumableArray(options.itemValues.entries()).map(_ref => {
    var _ref2 = _slicedToArray(_ref, 2),
      item = _ref2[0],
      val = _ref2[1];
    return [item, () => undelay(val)];
  }) : [];
  var specialValueLookup = new Map([[$item`Freddy Kruegerand`, _callSpread(currency, void 0, _toConsumableArray($items`bottle of Bloodweiser, electric Kool-Aid, Dreadsylvanian skeleton key`))], [$item`Beach Buck`, currency($item`one-day ticket to Spring Break Beach`)], [$item`Coinspiracy`, _callSpread(currency, void 0, _toConsumableArray($items`Merc Core deployment orders, karma shawarma`))], [$item`FunFunds™`, currency($item`one-day ticket to Dinseylandfill`)], [$item`Volcoino`, currency($item`one-day ticket to That 70s Volcano`)], [$item`Wal-Mart gift certificate`, currency($item`one-day ticket to The Glaciest`)], [$item`cop dollar`, currency($item`shoe gum`)], [$item`Rubee™`, currency($item`FantasyRealm guest pass`)], [$item`Guzzlrbuck`, currency($item`Never Don't Stop Not Striving`)]].concat(_toConsumableArray(complexCandy()), [[$item`Merc Core deployment orders`, () => value($item`one-day ticket to Conspiracy Island`)], [$item`free-range mushroom`, () => 3 * Math.max(value($item`mushroom tea`) - value($item`soda water`), value($item`mushroom whiskey`) - value($item`fermenting powder`), value($item`mushroom filet`))], [$item`little firkin`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`martini, screwdriver, strawberry daiquiri, margarita, vodka martini, tequila sunrise, bottle of Amontillado, barrel-aged martini, barrel gun`))], [$item`normal barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`a little sump'm sump'm, pink pony, rockin' wagon, roll in the hay, slip 'n' slide, slap and tickle`))], [$item`big tun`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`gibson, gin and tonic, mimosette, tequila sunset, vodka and tonic, zmobie`))], [$item`weathered barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`bean burrito, enchanted bean burrito, jumping bean burrito`))], [$item`dusty barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`spicy bean burrito, spicy enchanted bean burrito, spicy jumping bean burrito`))], [$item`disintegrating barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`insanely spicy bean burrito, insanely spicy enchanted bean burrito, insanely spicy jumping bean burrito`))], [$item`moist barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`cast, concentrated magicalness pill, enchanted barbell, giant moxie weed, Mountain Stream soda`))], [$item`rotting barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`Doc Galaktik's Ailment Ointment, extra-strength strongness elixir, jug-o-magicalness, Marquis de Poivre soda, suntan lotion of moxiousness`))], [$item`mouldering barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`creepy ginger ale, haunted battery, scroll of drastic healing, synthetic marrow, the funk`))], [$item`barnacled barrel`, () => _callSpread(averageValue, void 0, _toConsumableArray($items`Alewife™ Ale, bazookafish bubble gum, beefy fish meat, eel battery, glistening fish meat, ink bladder, pufferfish spine, shark cartilage, slick fish meat, slug of rum, slug of shochu, slug of vodka, temporary teardrop tattoo`))], [$item`psychoanalytic jar`, () =>
  // Exclude jick because he's rate-limited
  _callSpread(Math.max, Math, _toConsumableArray($items`jar of psychoses (The Meatsmith), jar of psychoses (The Captain of the Gourd), jar of psychoses (The Crackpot Mystic), jar of psychoses (The Pretentious Artist), jar of psychoses (The Old Man), jar of psychoses (The Suspicious-Looking Guy)`.map(jar => value(jar))))], [$item`warbear whosit`, () => (0.35 * _callSpread(averageValue, void 0, _toConsumableArray($items`warbear auto-anvil, warbear chemistry lab, warbear high-efficiency still, warbear induction oven, warbear jackhammer drill press, warbear LP-ROM burner, warbear energy bracers, warbear exhaust manifold, warbear exo-arm, warbear foil hat, warbear laser beacon, warbear oil pan`)) + 0.65 * _callSpread(averageValue, void 0, _toConsumableArray($items`warbear metalworking primer, warbear beeping telegram, warbear gyrocopter, warbear procedural hilarity drone, warbear robo-camouflage unit, warbear sequential gaiety distribution system`))) / 100]], _toConsumableArray($items`worthless gewgaw, worthless knick-knack, worthless trinket`.map(i => [i, _callSpread(currency, void 0, _toConsumableArray($items`seal tooth, chisel, petrified noodles, jabañero pepper, banjo strings, hot buttered roll, wooden figurine, ketchup, catsup, volleyball`).concat(_toConsumableArray(kolmafia.myClass() === $class`Seal Clubber` ? $items`figurine of an ancient seal` : [])))])), [[$item`Boris's key`, () => value($item`Boris's key lime`) - value($item`lime`)], [$item`Jarlsberg's key`, () => value($item`Jarlsberg's key lime`) - value($item`lime`)], [$item`Sneaky Pete's key`, () => value($item`Sneaky Pete's key lime`) - value($item`lime`)], [$item`fat loot token`, _callSpread(currency, void 0, _toConsumableArray($items`Boris's key, Jarlsberg's key, Sneaky Pete's key, Boris's ring, Jarlsberg's earring, Sneaky Pete's breath spray, potato sprout, sewing kit, Spellbook: Singer's Faithful Ocelot, Spellbook: Drescher's Annoying Noise, Spellbook: Walberg's Dim Bulb, dried gelatinous cube`))], [$item`inflammable leaf`, inflammableLeafCurrency()], [$item`envelope full of Meat`, () => 50_000], [$item`crystalline cheer`, _callSpread(currency, void 0, _toConsumableArray($items`stale cheer wine, stale Cheer-E-Os, Cheer-Up soda, cheer-o-gram, cheerful antler hat, cheerful Crimbo sweater, cheerful pajama pants`))], [$item`knucklebone`, makeKnuckleboneValue(value)]], _toConsumableArray(kolmafia.Familiar.all().map(f => kolmafia.familiarEquipment(f)).filter(i => i !== $item.none && i.tradeable && i.discardable).map(i => [i, () => Math.min(saleValue(i, false), value($item`box of Familiar Jacks`))])), _toConsumableArray(inputValues)));
  var exclusions = new Set([
  // For tradeable items which can be "consumed" infinitely
  $item`ChibiBuddy™ (off)`]);
  function saleValue(item, useHistorical) {
    if (useHistorical) {
      if (kolmafia.historicalAge(item) <= 7.0 && kolmafia.historicalPrice(item) > 0) {
        var isMallMin = kolmafia.historicalPrice(item) === Math.max(100, 2 * kolmafia.autosellPrice(item));
        return isMallMin ? kolmafia.autosellPrice(item) : 0.9 * kolmafia.historicalPrice(item);
      }
    }
    return getSaleValue(item);
  }
  function currency() {
    for (var _len = arguments.length, items = new Array(_len), _key = 0; _key < _len; _key++) {
      items[_key] = arguments[_key];
    }
    var unitCost = items.map(i => {
      var coinmaster = kolmafia.Coinmaster.all().find(c => kolmafia.sellsItem(c, i));
      if (!coinmaster) {
        return [i, Infinity];
      } else {
        return [i, kolmafia.sellPrice(coinmaster, i) || Infinity];
      }
    });
    return () => _callSpread(Math.max, Math, _toConsumableArray(unitCost.map(_ref3 => {
      var _ref4 = _slicedToArray(_ref3, 2),
        item = _ref4[0],
        cost = _ref4[1];
      return value(item) / cost;
    })));
  }
  function inflammableLeafCurrency() {
    if (!have$3()) return () => 0;
    var ignored = $items`lit leaf lasso, day shortener`; // Ignore limited purchases
    var unitCost = _toConsumableArray(burnFor).filter(entry => entry[0] instanceof kolmafia.Item && entry[0].tradeable && !ignored.includes(entry[0]));
    return () => _callSpread(Math.max, Math, _toConsumableArray(unitCost.map(_ref5 => {
      var _ref6 = _slicedToArray(_ref5, 2),
        item = _ref6[0],
        cost = _ref6[1];
      return value(item) / cost;
    })));
  }
  function complexCandy() {
    var candies = kolmafia.Item.all().filter(i => i.candyType === "complex");
    var candyLookup = [[], [], [], [], []];
    var _iterator = _createForOfIteratorHelper(candies),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var candy = _step.value;
        var id = kolmafia.toInt(candy) % 5;
        if (candy.tradeable) {
          candyLookup[id].push(candy);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var candyIdPrices = candies.filter(i => !i.tradeable).map(i => [i, () => _callSpread(Math.min, Math, _toConsumableArray(candyLookup[kolmafia.toInt(i) % 5].map(i => value(i))))]);
    return candyIdPrices;
  }
  function value(inputItem) {
    var useHistorical = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var _ref7 = inputItem instanceof kolmafia.Item ? {
        item: inputItem,
        quantity: 1
      } : inputItem,
      item = _ref7.item,
      quantity = _ref7.quantity;
    if (exclusions.has(item)) return 0;
    var cachedValue = regularValueCache.get(item) ?? (useHistorical ? historicalValueCache.get(item) : undefined);
    if (cachedValue === undefined) {
      var specialValueCompute = specialValueLookup.get(item);
      var _value = (specialValueCompute === null || specialValueCompute === void 0 ? void 0 : specialValueCompute()) ?? saleValue(item, useHistorical);
      (useHistorical ? historicalValueCache : regularValueCache).set(item, _value);
      return _value;
    }
    return quantity * cachedValue;
  }
  function averageValue() {
    for (var _len2 = arguments.length, items = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      items[_key2] = arguments[_key2];
    }
    return sum(items, value) / items.length;
  }
  return {
    averageValue,
    value
  };
}

var draggableFights = ["backup", "wanderer", "yellow ray", "freefight", "freerun", "conditional freefight",
// This is a free fight that will not always be successful, like Darts Bullseye
"freefight (no items)" // This is a free fight that causes you to get no item drops, like Assert your authority
];
function isDraggableFight(fight) {
  return draggableFights.includes(fight);
}
var UnlockableZones = [{
  zone: "Spaaace",
  available: () => have$a($effect`Transpondent`),
  unlocker: $item`transporter transponder`,
  noInv: false
}, {
  zone: "Wormwood",
  available: () => have$a($effect`Absinthe-Minded`),
  unlocker: $item`tiny bottle of absinthe`,
  noInv: false
}, {
  zone: "Rabbit Hole",
  available: () => have$a($effect`Down the Rabbit Hole`),
  unlocker: $item`"DRINK ME" potion`,
  noInv: false
}, {
  zone: "Conspiracy Island",
  available: () => realmAvailable("spooky"),
  unlocker: $item`one-day ticket to Conspiracy Island`,
  noInv: true
}, {
  zone: "Dinseylandfill",
  available: () => realmAvailable("stench"),
  unlocker: $item`one-day ticket to Dinseylandfill`,
  noInv: true
}, {
  zone: "The Glaciest",
  available: () => realmAvailable("cold"),
  unlocker: $item`one-day ticket to The Glaciest`,
  noInv: true
}, {
  zone: "Spring Break Beach",
  available: () => realmAvailable("sleaze"),
  unlocker: $item`one-day ticket to Spring Break Beach`,
  noInv: true
}];
function underwater(location) {
  var _MonodentOfTheSea$wav;
  return location.environment === "underwater" || ((_MonodentOfTheSea$wav = waveZone()) === null || _MonodentOfTheSea$wav === void 0 ? void 0 : _MonodentOfTheSea$wav.id) === location.id;
}
var ILLEGAL_PARENTS = ["Clan Basement", "Psychoses", "PirateRealm", "A Monorail Station", "Memories"];
var ILLEGAL_ZONES = ["The Drip", "Suburbs", "The Mer-Kin Deepcity"];
var canAdventureOrUnlockSkipList = [].concat(_toConsumableArray($locations`Endless Hell Labyrinth, The Caliginous Abyss, The Skate Park, The Bubblin' Caldera, Barrrney's Barrr, The F'c'le, The Poop Deck, Belowdecks, The Secret Government Laboratory, The Dire Warren, Inside the Palindome, The Haiku Dungeon, An Incredibly Strange Place (Bad Trip), An Incredibly Strange Place (Mediocre Trip), An Incredibly Strange Place (Great Trip), El Vibrato Island, The Daily Dungeon, Trick-or-Treating, Seaside Megalopolis, The Orcish Frat House, Through the Spacegate, Mt. Molehill`), _toConsumableArray(kolmafia.Location.all().filter(_ref => {
  var parent = _ref.parent,
    zone = _ref.zone;
  return ILLEGAL_PARENTS.includes(parent) || ILLEGAL_ZONES.includes(zone);
})));
function canAdventureOrUnlock(loc) {
  var includeUnlockable = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
  var underwaterAllowed = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var skiplist = _toConsumableArray(canAdventureOrUnlockSkipList);
  if (!have$a($effect`Ultrahydrated`)) {
    skiplist.push($location`The Oasis`);
  }
  if (!have$a($item`repaid diaper`) && have$a($item`Great Wolf's beastly trousers`)) {
    skiplist.push($location`The Icy Peak`);
  }
  if (minutesToNoon() === 0 || minutesToMidnight() === 0) {
    _callSpread(skiplist.push, skiplist, _toConsumableArray(LOCATIONS));
  }
  if (!goingPostalSafe() || !have$a($item`Hey Deze map`) && !have$a($item`Hey Deze nuts`) && !haveInCampground($item`pagoda plans`) // Quest not tracked, but these three checks work
  ) {
    skiplist.push($location`Pandamonium Slums`);
  }
  var canUnlock = includeUnlockable && UnlockableZones.some(z => loc.zone === z.zone && (z.available() || !z.noInv));
  return !(underwater(loc) && !(have$a($effect`Fishy`) && underwaterAllowed)) && !skiplist.includes(loc) && (kolmafia.canAdventure(loc) || canUnlock);
}
function unlock(loc, value) {
  var unlockableZone = UnlockableZones.find(z => z.zone === loc.zone);
  if (!unlockableZone) return kolmafia.canAdventure(loc);
  if (unlockableZone.available()) return true;
  withProperty("autoBuyPriceLimit", value, () => kolmafia.retrieveItem(unlockableZone.unlocker, 1));
  if (!have$a(unlockableZone.unlocker)) return false;
  return kolmafia.use(unlockableZone.unlocker);
}
var backupSkiplist = $locations`The Mansion of Dr. Weirdeaux, Professor Jacking's Huge-A-Ma-Tron, Your Mushroom Garden, The Island Barracks`;
// These are locations where all non-combats have skips or lead to a combat.
var backupSafelist = $locations`The Haunted Gallery, The Haunted Ballroom, The Haunted Library, The Penultimate Fantasy Airship, Cobb's Knob Barracks, The Castle in the Clouds in the Sky (Basement), The Castle in the Clouds in the Sky (Ground Floor), The Castle in the Clouds in the Sky (Top Floor), The Haiku Dungeon, Twin Peak, A Mob of Zeppelin Protesters, The Upper Chamber, The Orcish Frat House`;
// These are locations where all non-combats are skippable
var yellowRaySafelist = $locations`Madness Bakery, The Overgrown Lot, The Skeleton Store, The Haunted Gallery, The Haunted Ballroom, The Haunted Library, Cobb's Knob Barracks, The Castle in the Clouds in the Sky (Basement), The Castle in the Clouds in the Sky (Ground Floor), The Haiku Dungeon, Twin Peak, A Mob of Zeppelin Protesters, The Upper Chamber`;
function canWanderTypeBackup(location) {
  return !backupSkiplist.includes(location) && (location.combatPercent >= 100 || backupSafelist.includes(location));
}
function canWanderTypeFreeFight(location) {
  if (location === $location`The Fun-Guy Mansion` && get$1("funGuyMansionKills") >= 100) {
    return false;
  }
  return !backupSkiplist.includes(location) && (location.combatPercent >= 100 || yellowRaySafelist.includes(location));
}
var wandererSkiplist = $locations`The Smut Orc Logging Camp, The Batrat and Ratbat Burrow, Guano Junction, The Beanbat Chamber, A-Boo Peak, The Mouldering Mansion, The Rogue Windmill, The Stately Pleasure Dome, Pandamonium Slums, Lair of the Ninja Snowmen`;
function canWanderTypeWander(location) {
  return !wandererSkiplist.includes(location) && location.wanderers;
}
function canWander(location, type, underwaterAllowed) {
  if (underwater(location) && !underwaterAllowed) return false;
  switch (type) {
    case "backup":
    case "freerun":
      return canWanderTypeBackup(location);
    case "freefight":
    case "yellow ray":
    case "conditional freefight":
    case "freefight (no items)":
      return canWanderTypeFreeFight(location);
    case "wanderer":
      return canWanderTypeWander(location);
  }
}
var WandererTarget = /*#__PURE__*/_createClass(
/**
 * Process for determining where to put a wanderer to extract additional value from it
 * @param options An object containing the following  keys:
 * @param options.name name of this wanderer - for documentation/logging purposes
 * @param options.location returns the location to adventure to target this; null only if something goes wrong
 * @param options.zoneValue value of an encounter existing within a zone, regardless of which monster you fight
 * @param options.monsterBonusValues A map of monsters and their expected non-itemdrop bonus value from this wanderer for encountering it
 * @param options.monsterItemValues A map of monsters and their expected itemdrop value from this wanderer for encountering it
 * @param options.prepareTurn attempt to set up, spending meat and or items as necessary
 */
function WandererTarget(_ref2) {
  var name = _ref2.name,
    location = _ref2.location,
    zoneValue = _ref2.zoneValue,
    _ref2$monsterBonusVal = _ref2.monsterBonusValues,
    monsterBonusValues = _ref2$monsterBonusVal === void 0 ? new Map() : _ref2$monsterBonusVal,
    _ref2$monsterItemValu = _ref2.monsterItemValues,
    monsterItemValues = _ref2$monsterItemValu === void 0 ? new Map() : _ref2$monsterItemValu,
    _ref2$prepareTurn = _ref2.prepareTurn,
    prepareTurn = _ref2$prepareTurn === void 0 ? () => true : _ref2$prepareTurn;
  _classCallCheck(this, WandererTarget);
  _defineProperty(this, "name", void 0);
  _defineProperty(this, "location", void 0);
  _defineProperty(this, "zoneValue", void 0);
  _defineProperty(this, "monsterBonusValues", void 0);
  _defineProperty(this, "monsterItemValues", void 0);
  _defineProperty(this, "prepareTurn", void 0);
  this.name = name;
  this.location = location;
  this.zoneValue = zoneValue;
  this.monsterBonusValues = monsterBonusValues;
  this.monsterItemValues = monsterItemValues;
  this.prepareTurn = prepareTurn;
});
function defaultFactory() {
  return [new WandererTarget({
    name: "Default",
    location: $location`The Haunted Kitchen`,
    zoneValue: 0
  })];
}
var WanderingSources = [{
  name: "CMG",
  item: $item`cursed magnifying glass`,
  max: 3,
  property: "_voidFreeFights",
  type: "wanderer"
}, {
  name: "Voter",
  item: $item`"I Voted!" sticker`,
  max: 3,
  property: "_voteFreeFights",
  type: "wanderer"
}, {
  name: "Voter",
  item: $item`"I Voted!" sticker`,
  max: 3,
  property: "_voteFreeFights",
  type: "wanderer"
}, {
  name: "Backup",
  item: $item`backup camera`,
  max: 11,
  property: "_backUpUses",
  type: "backup"
}];
function wandererTurnsAvailableToday(options, location, requiresMonsterKill) {
  var canWanderCache = {
    backup: canWander(location, "backup", options.underwaterAllowed),
    wanderer: canWander(location, "wanderer", options.underwaterAllowed),
    "yellow ray": canWander(location, "yellow ray", options.underwaterAllowed),
    freefight: canWander(location, "freefight", options.underwaterAllowed),
    "conditional freefight": canWander(location, "conditional freefight", options.underwaterAllowed),
    "freefight (no items)": canWander(location, "freefight (no items)", options.underwaterAllowed),
    freerun: canWander(location, "freerun", options.underwaterAllowed)
  };
  var digitize = canWanderCache["backup"] && options.digitzesRemaining ? options.digitzesRemaining(options.estimatedTurns()) : 0;
  var pigSkinnerRay = canWanderCache["backup"] && have$a($skill`Free-For-All`) ? Math.floor(options.estimatedTurns() / 25) : 0;
  var yellowRayCooldown = have$a($skill`Fondeluge`) ? 50 : 100;
  var yellowRay = canWanderCache["yellow ray"] ? Math.floor(options.estimatedTurns() / yellowRayCooldown) : 0;
  var wanderers = sum(WanderingSources, source => canWanderCache[source.type] && have$a(source.item) ? clamp(get$1(source.property), 0, source.max) : 0);
  // This is the ELG cooldown for spring shoes
  var freeRun = !requiresMonsterKill && canWanderCache["freerun"] && have$a($item`spring shoes`) ? Math.floor(options.estimatedTurns() / 30) : 0;
  return digitize + pigSkinnerRay + yellowRay + wanderers + freeRun;
}
var LIMITED_BOFA_DROPS = $items`pocket wish, tattered scrap of paper`;
function bofaValue(_ref3, monster) {
  var plentifulMonsters = _ref3.plentifulMonsters,
    itemValue = _ref3.itemValue,
    effectValue = _ref3.effectValue;
  switch (monster.factType) {
    case "item":
      {
        var item = kolmafia.itemFact(monster);
        var quantity = kolmafia.numericFact(monster);
        if (LIMITED_BOFA_DROPS.includes(item) && plentifulMonsters.some(monster => kolmafia.toItem(monster.fact) === item)) {
          return 0;
        }
        return quantity * itemValue(item);
      }
    case "effect":
      {
        var effect = kolmafia.effectFact(monster);
        var duration = kolmafia.numericFact(monster);
        return effectValue(effect, duration);
      }
    case "meat":
      {
        return kolmafia.numericFact(monster);
      }
    default:
      return 0;
  }
}
function questBetween(quest, lower, upper) {
  var inclusive = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
  var step = getStep(quest, QuestState.FINISHED);
  return inclusive ? step >= lower && step <= upper : step > lower && step < upper;
}
// Going Postal tracking is not especially granular.
var goingPostalSafe = () => !questBetween("questM11Postal", QuestState.UNSTARTED, QuestState.FINISHED, false);
var alwaysSafeUltraRares = $locations`The Cola Wars Battlefield, The Icy Peak, Cobb's Knob Treasury, Cobb's Knob Menagerie\, Level 1, The Dungeons of Doom, A Mob of Zeppelin Protesters, Camp Logging Camp`;
function getAvailableUltraRareZones() {
  var zones = _toConsumableArray(alwaysSafeUltraRares);
  if ($location`The Haunted Billiards Room`.turnsSpent > 0) {
    zones.push($location`The Haunted Billiards Room`); // no better check for pool cue adventure
  }
  if (getStep("questG03Ego") !== QuestState.STARTED) {
    if (!questBetween("questG04Nemesis", QuestState.STARTED, 2)) {
      zones.push($location`The Unquiet Garves`);
    }
    if (goingPostalSafe()) zones.push($location`The VERY Unquiet Garves`);
  }
  if (have$a($item`the Slug Lord's map`) &&
  // Quest not tracked, but certainly if you currently own the map you aren't going to get it again
  goingPostalSafe() && getStep("questG08Moxie") !== QuestState.STARTED && getStep("questM02Artist") !== QuestState.STARTED) {
    zones.push($location`The Sleazy Back Alley`);
  }
  if (goingPostalSafe() && (have$a($item`Hey Deze map`) || have$a($item`Hey Deze nuts`) || haveInCampground($item`pagoda plans`)) // Quest not tracked, but these three checks work
  ) {
    zones.push($location`Pandamonium Slums`);
  }
  if (questBetween("questL11Palindome", 1, 5)) {
    zones.push($location`Inside the Palindome`); // Step 1 is having rearranged the photos, which means you got all the superlikelies already
  }
  if (goingPostalSafe() && $location`The Spooky Forest`.turnsSpent - $location`The Spooky Forest`.lastNoncombatTurnsSpent >= 7) {
    zones.push($location`The Spooky Forest`);
  }
  return zones.filter(l => kolmafia.canAdventure(l));
}
/**
 * Retrieve an element from a map if it exists; setting a value for the given key if it doesn't.
 * @param map The map in question.
 * @param key The key to try to retrieve from the map.
 * @param defaultValue A delayed value to assign to the key in the map if there isn't already an existing object.
 * @returns The retrieved value, which, by the end of this function, will exist in the map.
 */
function ensureMapElement(map, key, defaultValue) {
  var current = map.get(key);
  if (map.has(key)) return current;
  var value = undelay(defaultValue);
  map.set(key, value);
  return value;
}
/**
 * Add the values of a numeric-valued map to another with the same key type, mutating the first map.
 * @param left The "left" addend map. This map will be mutated by this function.
 * @param right The "right" addend map, to be added to the left.
 */
function addMaps(left, right) {
  var _iterator2 = _createForOfIteratorHelper(right),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _step2$value = _slicedToArray(_step2.value, 2),
        key = _step2$value[0],
        value = _step2$value[1];
      var current = left.get(key) ?? 0;
      left.set(key, current + value);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
var BAD_ATTRIBUTES = ["LUCKY", "ULTRARARE", "BOSS"];
function availableMonsters(location) {
  kolmafia.appearanceRates(location, true); // Force a recalculation
  var rates = kolmafia.appearanceRates(location);
  return kolmafia.getMonsters(location).filter(m => !BAD_ATTRIBUTES.some(attribute => m.attributes.includes(attribute)) && rates[m.name] > 0);
}
var UNPERIDOTABLE_MONSTERS = new Set([].concat(_toConsumableArray(kolmafia.modifierEval("G") < 4 ? $monsters`alielf, cat-alien, dog-alien` : []), _toConsumableArray($monsters`Arizona bark scorpion, swimming pool monster`)));
function averageMonsterValue(monsterValues, rates) {
  return sum(_toConsumableArray(monsterValues.entries()), _ref4 => {
    var _ref5 = _slicedToArray(_ref4, 2),
      monster = _ref5[0],
      value = _ref5[1];
    return value * (rates[monster.name] / 100);
  });
}

function considerAbandon(options, locationSkiplist) {
  var location = getLocation$1();
  var remaningTurns = Math.ceil((100 - get$1("guzzlrDeliveryProgress")) / (10 - get$1("_guzzlrDeliveries")));
  kolmafia.print(`Got guzzlr quest ${getTier()} at ${getLocation$1()} with remaining turns ${remaningTurns}`);
  if (canAbandon() && (
  // consider abandoning
  !location ||
  // if mafia failed to track the location correctly
  locationSkiplist.includes(location) || !canAdventureOrUnlock(location, true, options.underwaterAllowed) ||
  // or the zone is marked as "generally cannot adv"
  options.ascend && wandererTurnsAvailableToday(options, location, true) < remaningTurns) // or ascending and not enough turns to finish
  ) {
    kolmafia.print("Abandoning...");
    abandon();
  }
}
function acceptGuzzlrQuest(options, locationSkiplist) {
  if (isQuestActive()) considerAbandon(options, locationSkiplist);
  while (!isQuestActive()) {
    kolmafia.print("Picking a guzzlr quest");
    if (canPlatinum() && !(options.prioritizeCappingGuzzlr && haveFullPlatinumBonus())) {
      acceptPlatinum();
    } else if (canGold() && (haveFullBronzeBonus() || !haveFullGoldBonus())) {
      // if gold is not maxed, do that first since they are limited per day
      acceptGold();
    } else {
      // fall back to bronze when can't plat, can't gold, or bronze is not maxed
      acceptBronze();
    }
    considerAbandon(options, locationSkiplist);
  }
}
function guzzlrValuePerTurn(buckValue, tier, guzzlrBooze) {
  var turnsToCompleteQuest = 100 / Math.max(3, 10 - get$1("_guzzlrDeliveries"));
  var boozePrice = kolmafia.mallPrice(guzzlrBooze);
  switch (tier) {
    case null:
      return 0;
    case "bronze":
      return (3 * buckValue - boozePrice) / turnsToCompleteQuest;
    case "gold":
      return (6 * buckValue - boozePrice) / turnsToCompleteQuest;
    case "platinum":
      return (21.5 * buckValue - boozePrice) / turnsToCompleteQuest;
  }
}
function guzzlrFactory(type, locationSkiplist, options) {
  if (have$6() && type !== "freerun") {
    var buckValue = options.itemValue($item`Guzzlrbuck`);
    acceptGuzzlrQuest(options, locationSkiplist);
    var location = getLocation$1();
    if (location !== null) {
      var guzzlrBooze = getTier() === "platinum" ? getCheapestPlatinumCocktail() : getBooze();
      return guzzlrBooze ? [new WandererTarget({
        name: "Guzzlr",
        location: location,
        zoneValue: guzzlrValuePerTurn(buckValue, getTier(), guzzlrBooze),
        prepareTurn: () => {
          if (!guzzlrBooze) {
            // this is an error state - accepted a guzzlr quest but mafia doesn't know the booze
            return false;
          }
          if (!have$a(guzzlrBooze)) {
            var fancy = guzzlrBooze && kolmafia.craftType(guzzlrBooze).includes("fancy");
            if (guzzlrBooze && (!fancy || fancy && freeCrafts("booze") > 0)) {
              kolmafia.retrieveItem(guzzlrBooze);
            } else if (guzzlrBooze) {
              withProperty("autoBuyPriceLimit", buckValue * expectedReward(), () => kolmafia.retrieveItem(guzzlrBooze, 1));
            }
          }
          return have$a(guzzlrBooze);
        }
      })] : [];
    }
  }
  return [];
}

var LovebugTargets = [
// exclude barf mountain because we spend most of our turns there anyway
{
  element: "cold",
  location: $location`VYKEA`,
  currency: $item`Wal-Mart gift certificate`
}, {
  element: "sleaze",
  location: $location`The Fun-Guy Mansion`,
  currency: $item`Beach Buck`
}, {
  element: "spooky",
  location: $location`The Deep Dark Jungle`,
  currency: $item`Coinspiracy`
}];
function lovebugsFactory(type, _locationSkiplist, options) {
  if (get$1("lovebugsUnlocked") && type !== "freerun") {
    return LovebugTargets.filter(t => realmAvailable(t.element)).map(t => new WandererTarget({
      name: `Lovebugs`,
      location: t.location,
      zoneValue: options.itemValue(t.currency) * 0.05
    }));
  }
  return [];
}

function valueMonster(m, forceItemDrops, options) {
  var canDuplicate = have$8() && duplicateUsesRemaining() > 0;
  var canMctwist = have$a($item`pro skateboard`) && !get$1("_epicMcTwistUsed");
  var possibleDuplicateFactor = 2 ** [canDuplicate, canMctwist].filter(Boolean).length;
  var items = kolmafia.itemDropsArray(m).filter(drop => ["", "n"].includes(drop.type));
  var duplicateFactor = !m.attributes.includes("NOCOPY") ? possibleDuplicateFactor : 1;
  // TODO: this should consider unbuffed meat drop and unbuffed item drop, probably
  var meat = clamp(kolmafia.meatDrop(m) / 2, 0, 1000);
  var itemValue = duplicateFactor * sum(items, drop => {
    var yrRate = (drop.type === "" && forceItemDrops ? 100 : drop.rate) / 100;
    return yrRate * options.itemValue(drop.drop);
  });
  return itemValue + meat;
}
function monsterValues$1(location, forceItemDrops, options) {
  var monsters = availableMonsters(location);
  if (monsters.length === 0) {
    return new Map();
  }
  var monsterValues = new Map(monsters.map(m => {
    return [m, valueMonster(m, forceItemDrops, options)];
  }));
  return monsterValues;
}
// Monster item drop values
function itemDropFactory(type, locationSkiplist, options) {
  if (["yellow ray", "freefight", "conditional freefight"].includes(type)) {
    var validLocations = kolmafia.Location.all().filter(location => canWander(location, "yellow ray", options.underwaterAllowed) && canAdventureOrUnlock(location) && !locationSkiplist.includes(location));
    return _toConsumableArray(validLocations).map(l => {
      return new WandererTarget({
        name: `Item Drop Values`.concat(type === "yellow ray" ? ` (Guaranteed Drops)` : ""),
        location: l,
        zoneValue: 0,
        monsterItemValues: monsterValues$1(l, type === "yellow ray", options)
      });
    });
  }
  return [];
}

var bonusColor = ["black", "blue", "green", "red"];
var TREASURE_HOUSE_FAT_LOOT_TOKEN_COST = 20000;
// taken from tour guide, who took it from beldur
var locationColor = {
  black: $location`Vanya's Castle`,
  blue: $location`Megalo-City`,
  green: $location`Hero's Field`,
  red: $location`The Fungus Plains`
};
function value(color, options) {
  var denominator = options.ascend ? TREASURE_HOUSE_FAT_LOOT_TOKEN_COST - get$1("8BitScore") : TREASURE_HOUSE_FAT_LOOT_TOKEN_COST;
  return options.itemValue($item`fat loot token`) * kolmafia.eightBitPoints(locationColor[color]) / denominator;
}
function eightbitFactory(type, locationSkiplist, options) {
  if (have$a($item`continuum transfunctioner`) && !["backup", "freerun"].includes(type) && get$1("8BitScore") < TREASURE_HOUSE_FAT_LOOT_TOKEN_COST) {
    return bonusColor.map(color => new WandererTarget({
      name: `8-bit (${color})`,
      location: locationColor[color],
      zoneValue: value(color, options)
    })).filter(t => !locationSkiplist.includes(t.location));
  }
  return [];
}

function gingerbreadFactory(type, _locationSkiplist, options) {
  if (type !== "wanderer" && available$1() && minutesToMidnight() !== 0 && minutesToNoon() !== 0 && (minutesToMidnight() > 0 && (kolmafia.availableAmount($item`sprinkles`) > 5 || kolmafia.haveOutfit("gingerbread best")) || minutesToNoon() > 0)) {
    var turnsUntilNextNC = minutesToNoon() > 0 ? minutesToNoon() : minutesToMidnight();
    return [new WandererTarget({
      name: "Gingerbread Minutes",
      location: $location`Gingerbread Civic Center`,
      // 50 value is arbitrary until we have proper valuation of our options from Midnight and Noons NCs
      zoneValue: wandererTurnsAvailableToday(options, $location`Gingerbread Civic Center`, false) > turnsUntilNextNC ? 50 : 0
    })];
  }
  return [];
}

function ultraRareFactory(type, _locationSkiplist, options) {
  return getAvailableUltraRareZones().filter(l => kolmafia.canAdventure(l)).map(z => {
    var _itemDropsArray$;
    var ultraRareMonster = kolmafia.getMonsters(z).find(m => m.attributes.includes("ULTRARARE"));
    return new WandererTarget({
      name: `UltraRare Monster ${ultraRareMonster}`,
      location: z,
      zoneValue: options.itemValue(((_itemDropsArray$ = kolmafia.itemDropsArray(ultraRareMonster ?? $monster.none)[0]) === null || _itemDropsArray$ === void 0 ? void 0 : _itemDropsArray$.drop) ?? $item.none) / 500_000_000 // Ultra rares are rare, let's say 1 in 500 million to be conservative
    });
  });
}

function cookbookbatQuestFactory(type, locationSkiplist, options) {
  var questLocation = get$1("_cookbookbatQuestLastLocation");
  var questReward = get$1("_cookbookbatQuestIngredient");
  var questMonster = get$1("_cookbookbatQuestMonster");
  // TODO: These are fixed in mafia (we get the correct location), however we cannot use peridot to target them for cookbookbat specifically, because we cannot know which monster cookbookbat wants because of duplicate names
  var blackListedLocations = $locations`The Orcish Frat House, The Orcish Frat House (Bombed Back to the Stone Age)`;
  if (["yellow ray", "freefight", "freerun", "conditional freefight", "freefight (no items)"].includes(type) &&
  // Runs still get you the quest reward
  questLocation && questReward && questMonster && !locationSkiplist.includes(questLocation) && !blackListedLocations.includes(questLocation)) {
    return [new WandererTarget({
      name: `Cookbookbat Quest`,
      location: questLocation,
      zoneValue: 0,
      monsterBonusValues: new Map([[questMonster, 3 * options.itemValue(questReward)]])
    })];
  }
  return [];
}

function monsterValues(location, options) {
  var monsters = availableMonsters(location);
  return new Map(monsters.map(m => {
    return [m, bofaValue(options, m)];
  }));
}
function bofaFactory(type, locationSkiplist, options) {
  if (["yellow ray", "freefight", "conditional freefight", "freefight (no items)"].includes(type) && have$a($skill`Just the Facts`)) {
    var validLocations = kolmafia.Location.all().filter(location => canWander(location, "yellow ray", options.underwaterAllowed) && canAdventureOrUnlock(location, true, options.underwaterAllowed) && !locationSkiplist.includes(location));
    return _toConsumableArray(validLocations).map(l => {
      return new WandererTarget({
        name: `Book of Facts`,
        location: l,
        zoneValue: 0,
        monsterBonusValues: monsterValues(l, options)
      });
    });
  }
  return [];
}

var PearlTargets = [
// estimating progress at some lower rates, 3.3 is with just passives.
// TODO value resistances when targeting these, maybe make a pref or something that records our expected amount?
{
  location: $location`The Briniest Deepests`,
  completionPref: "_unblemishedPearlTheBriniestDeepests",
  progressPref: "_unblemishedPearlTheBriniestDeepestsProgress",
  estimatedProgress: 3.3,
  maximizeElement: $element`Cold`
}, {
  location: $location`Madness Reef`,
  completionPref: "_unblemishedPearlMadnessReef",
  progressPref: "_unblemishedPearlMadnessReefProgress",
  estimatedProgress: 3.3,
  maximizeElement: $element`Stench`
}, {
  location: $location`Anemone Mine`,
  completionPref: "_unblemishedPearlAnemoneMine",
  progressPref: "_unblemishedPearlAnemoneMineProgress",
  estimatedProgress: 3.3,
  maximizeElement: $element`Spooky`
}, {
  location: $location`The Dive Bar`,
  completionPref: "_unblemishedPearlDiveBar",
  progressPref: "_unblemishedPearlDiveBarProgress",
  estimatedProgress: 3.3,
  maximizeElement: $element`Sleaze`
}, {
  location: $location`The Marinara Trench`,
  completionPref: "_unblemishedPearlMarinaraTrench",
  progressPref: "_unblemishedPearlMarinaraTrenchProgress",
  estimatedProgress: 3.3,
  maximizeElement: $element`Hot`
}];
// We need to throw this to the maximizer somehow so that we properly value elemental bonuses
/* function elementalBonus(element: Element): number {
  const resistance = numericModifier(
    $modifier`${element.toString()} Resistance`
  );

  const progress = (resistance: number) =>
    Math.min(0.1, Math.max(0.017, 0.017 * Math.floor(resistance / 3)));

  const turns = (resistance: number) =>
    Math.ceil(1 / progress(resistance));

  return get("valueOfAdventure", 4000) * (turns(resistance) - turns(resistance + 1));
} */
function turnsRemainingToComplete(progressPref, estimatedProgress) {
  var progressRemaining = 100 - get$1(progressPref, 0);
  return Math.ceil(progressRemaining / estimatedProgress);
}
function pearlFactory(type, _locationSkiplist, options) {
  if (have$a($effect`Fishy`) && type !== "freerun") {
    return PearlTargets.filter(t => !get$1(t.completionPref) && wandererTurnsAvailableToday(options, t.location, true) >= turnsRemainingToComplete(t.progressPref, t.estimatedProgress)).map(t => new WandererTarget({
      name: `${t.location} Pearl`,
      location: t.location,
      zoneValue: options.itemValue($item`unblemished pearl`) * (t.estimatedProgress / 100)
    }));
  }
  return [];
}

function yachtzeeFactory(type, locationSkiplist, options) {
  if (realmAvailable("sleaze") && have$a($effect`Fishy`) && get$1("encountersUntilYachtzeeChoice") !== 0 && ["backup", "wanderer", "yellow ray", "freefight", "freerun", "conditional freefight", "freefight (no items)"].includes(type) && !locationSkiplist.includes($location`The Sunken Party Yacht`)) {
    var canFinishDelay = wandererTurnsAvailableToday(options, $location`The Sunken Party Yacht`, false) > get$1("encountersUntilYachtzeeChoice");
    return [new WandererTarget({
      name: "Yachtzee Countdown",
      location: $location`The Sunken Party Yacht`,
      zoneValue: options.ascend && !canFinishDelay // If we're ascending and don't have wanderer turns to finish delay, just use fallback value
      ? 20 : (20000 - get$1("valueOfAdventure")) / 19
    })];
  }
  return [];
}

var wanderFactories = [defaultFactory, itemDropFactory, lovebugsFactory, guzzlrFactory, eightbitFactory, gingerbreadFactory, ultraRareFactory, cookbookbatQuestFactory, bofaFactory, pearlFactory, yachtzeeFactory];
function zoneAverageMonsterValue(location, monsterBonusValues, monsterItemValues) {
  var rates = kolmafia.appearanceRates(location, true);
  var averageBonusValue = averageMonsterValue(monsterBonusValues, rates);
  var averageItemValue = averageMonsterValue(monsterItemValues, rates);
  return averageBonusValue + averageItemValue;
}
function targetedMonsterValue(monsterBonusValues, monsterItemValues) {
  var monsterTotalValue = new Map(monsterBonusValues);
  addMaps(monsterTotalValue, monsterItemValues);
  var availableMonsters = _toConsumableArray(monsterTotalValue.entries()).filter(_ref => {
    var _ref2 = _slicedToArray(_ref, 1),
      m = _ref2[0];
    return !UNPERIDOTABLE_MONSTERS.has(m);
  });
  if (availableMonsters.length === 0) return [$monster.none, 0];
  return maxBy(availableMonsters, 1);
}
function zoneRefractedGazeValue(location, monsterBonusValues, monsterItemValues) {
  var totalItemValue = sumNumbers(_toConsumableArray(monsterItemValues.values()));
  // If we aren't using Feesh, we will get bonuses from one monster, but lose the items from that monster
  var rates = kolmafia.appearanceRates(location, true);
  var averageBonusValue = averageMonsterValue(monsterBonusValues, rates);
  var averageItemValue = averageMonsterValue(monsterItemValues, rates);
  var noFeesh = totalItemValue - averageItemValue + averageBonusValue;
  // Monsters that cannot become fish still contribute the ordinary Gaze value.
  var unconvertedRates = Object.fromEntries(Object.entries(rates).map(_ref3 => {
    var _ref4 = _slicedToArray(_ref3, 2),
      name = _ref4[0],
      rate = _ref4[1];
    return [name, canFishify(kolmafia.Monster.get(name)) ? 0 : rate];
  }));
  var withFeesh = totalItemValue - averageMonsterValue(monsterItemValues, unconvertedRates) + averageMonsterValue(monsterBonusValues, unconvertedRates);
  return {
    withFeesh,
    noFeesh
  };
}
function updateZoneData(zoneData, wanderer) {
  zoneData.targets.push(wanderer);
  addMaps(zoneData.monsterBonusValues, wanderer.monsterBonusValues);
  addMaps(zoneData.monsterItemValues, wanderer.monsterItemValues);
  zoneData.zoneValue += wanderer.zoneValue;
}
function determineWandererLocationInfo(shouldRefract, shouldFeesh, shouldPeridot, bestMonsterCandidate, monsterTargetedValue, monsterAverageValue, refractedGazeValue) {
  if (shouldRefract) {
    return {
      bestMonster: $monster.none,
      monsterValue: refractedGazeValue,
      shouldBcz: true,
      shouldFeesh
    };
  }
  if (shouldPeridot) {
    return {
      bestMonster: bestMonsterCandidate,
      monsterValue: monsterTargetedValue,
      shouldBcz: false,
      shouldFeesh: false
    };
  }
  return {
    bestMonster: $monster.none,
    monsterValue: monsterAverageValue,
    shouldBcz: false,
    shouldFeesh: false
  };
}
function bestWander(type, locationSkiplist, nameSkiplist, options) {
  var locationValues = new Map();
  // Create data for zone/monster values from all factories
  for (var _i = 0, _wanderFactories = wanderFactories; _i < _wanderFactories.length; _i++) {
    var wanderFactory = _wanderFactories[_i];
    var wanderTargets = wanderFactory(type, locationSkiplist, options);
    var _iterator = _createForOfIteratorHelper(wanderTargets),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var wanderTarget = _step.value;
        if (!nameSkiplist.includes(wanderTarget.name) && !locationSkiplist.includes(wanderTarget.location) && canWander(wanderTarget.location, type, options.underwaterAllowed)) {
          var location = wanderTarget.location;
          // Retrieve existing data for location if extant
          var zoneData = ensureMapElement(locationValues, location, {
            location,
            targets: [],
            zoneValue: 0,
            monsterBonusValues: new Map(),
            monsterItemValues: new Map()
          });
          updateZoneData(zoneData, wanderTarget);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  // Determine combined values, and whether best forced target is better than the best average location drops
  var locationMonsterValues = new Map();
  var _iterator2 = _createForOfIteratorHelper(locationValues),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var _step2$value = _slicedToArray(_step2.value, 2),
        _location = _step2$value[0],
        _step2$value$ = _step2$value[1],
        targets = _step2$value$.targets,
        zoneValue = _step2$value$.zoneValue,
        monsterBonusValues = _step2$value$.monsterBonusValues,
        monsterItemValues = _step2$value$.monsterItemValues;
      var monsterAverageValue = zoneAverageMonsterValue(_location, monsterBonusValues, monsterItemValues);
      var _zoneRefractedGazeVal = zoneRefractedGazeValue(_location, monsterBonusValues, monsterItemValues),
        withFeesh = _zoneRefractedGazeVal.withFeesh,
        noFeesh = _zoneRefractedGazeVal.noFeesh;
      var shouldFeeshCandidate = have() && withFeesh > noFeesh;
      var refractedGazeValue = options.canRefractedGaze && type !== "conditional freefight" ? shouldFeeshCandidate ? withFeesh : noFeesh : 0;
      var _targetedMonsterValue = targetedMonsterValue(monsterBonusValues, monsterItemValues),
        _targetedMonsterValue2 = _slicedToArray(_targetedMonsterValue, 2),
        bestMonsterCandidate = _targetedMonsterValue2[0],
        monsterTargetedValue = _targetedMonsterValue2[1];
      var shouldRefract = refractedGazeValue > monsterAverageValue && refractedGazeValue > monsterTargetedValue;
      var shouldPeridot = canImperil(_location) && !shouldRefract && monsterTargetedValue > monsterAverageValue;
      var _determineWandererLoc = determineWandererLocationInfo(shouldRefract, shouldFeeshCandidate, shouldPeridot, bestMonsterCandidate, monsterTargetedValue, monsterAverageValue, refractedGazeValue),
        bestMonster = _determineWandererLoc.bestMonster,
        monsterValue = _determineWandererLoc.monsterValue,
        shouldBcz = _determineWandererLoc.shouldBcz,
        shouldFeesh = _determineWandererLoc.shouldFeesh;
      locationMonsterValues.set(_location, {
        location: _location,
        targets,
        peridotMonster: bestMonster,
        value: zoneValue + monsterValue,
        useRefractedGaze: shouldBcz,
        useFeesh: shouldFeesh
      });
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  if (locationMonsterValues.size === 0) {
    throw "Could not determine a wander target!";
  }
  return maxBy(_toConsumableArray(locationMonsterValues.values()), "value");
}
/**
 * Recursively Check for zones to wander to
 * @param type type of fight we are looking for
 * @param nameSkiplist Any wanderer tasks that should be skipped because they could not be prepared
 * @param locationSkiplist Any locations that should be skipped because they could not be unlocked
 * @returns A location at which to wander
 */
function wanderWhere(options, type) {
  var nameSkiplist = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var locationSkiplist = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  var candidate = bestWander(type, locationSkiplist, nameSkiplist, options);
  var failed = candidate.targets.filter(target => !target.prepareTurn());
  var badLocation = !canAdventureOrUnlock(candidate.location, true, options.underwaterAllowed) || !unlock(candidate.location, candidate.value) || !canWander(candidate.location, type, options.underwaterAllowed) ? [candidate.location] : [];
  if (failed.length > 0 || badLocation.length > 0) {
    return wanderWhere(options, type, [].concat(_toConsumableArray(nameSkiplist), _toConsumableArray(failed.map(target => target.name))), [].concat(_toConsumableArray(locationSkiplist), badLocation));
  } else {
    var targets = candidate.targets.map(t => t.name).join("; ");
    var value = candidate.value.toFixed(2);
    var peridotPrintText = candidate.peridotMonster !== $monster.none ? `, forcing ${candidate.peridotMonster.name},` : "";
    var bczPrintText = candidate.useRefractedGaze ? `, using Refracted Gaze${candidate.useFeesh ? ` with Monodent` : ""},` : "";
    kolmafia.print(`Wandering at ${candidate.location}${peridotPrintText}${bczPrintText} for expected value ${value} (${targets})`, kolmafia.isDarkMode() ? "yellow" : "blue");
    return {
      location: candidate.location,
      peridotMonster: candidate.peridotMonster,
      familiar: candidate.targets.find(t => t.name.includes(`Cookbookbat`)) ? $familiar`Cookbookbat` : $familiar`none`,
      useRefractedGaze: candidate.useRefractedGaze ?? false,
      useFeesh: candidate.useFeesh ?? false
    };
  }
}
var WandererManager = /*#__PURE__*/function () {
  function WandererManager(_options) {
    _classCallCheck(this, WandererManager);
    _defineProperty(this, "unsupportedChoices", new Map([[$location`The Spooky Forest`, {
      502: 2,
      505: 2
    }], [$location`Guano Junction`, {
      1427: 1
    }], [$location`The Hidden Apartment Building`, {
      780: 6,
      1578: 6
    }], [$location`The Black Forest`, {
      923: 1,
      924: 1
    }], [$location`LavaCo™ Lamp Factory`, {
      1091: 9
    }], [$location`The Haunted Laboratory`, {
      884: 6
    }], [$location`The Haunted Nursery`, {
      885: 6
    }], [$location`The Haunted Storage Room`, {
      886: 6
    }], [$location`The Haunted Ballroom`,
    // Skip, and Choose currently playing song, or skip
    () => ({
      90: 3,
      106: get$1("lastQuartetRequest") || 4
    })], [$location`The Haunted Library`, {
      163: 4,
      888: 5,
      889: 5
    }], [$location`The Haunted Gallery`, {
      89: 6,
      91: 2
    }], [$location`The Hidden Park`, {
      789: 6
    }], [$location`A Mob of Zeppelin Protesters`, {
      1432: 1,
      856: 2,
      857: 3,
      858: 2
    }], [$location`A-Boo Peak`, {
      1430: 2
    }], [$location`Sloppy Seconds Diner`, {
      919: 6
    }], [$location`VYKEA`, {
      1115: 6
    }], [$location`The Ice Hotel`, (options, valueOfTurn) => {
      var valueOfCertificates = get$1("_iceHotelRoomsRaided") ? 0 : options.itemValue($item`Wal-Mart gift certificate`) * 3;
      return {
        1116: valueOfCertificates > valueOfTurn ? 5 : 6
      };
    }], [$location`The Castle in the Clouds in the Sky (Basement)`, {
      669: 1,
      670: 4,
      671: 4
    }], [$location`The Haunted Bedroom`, {
      876: 1,
      // old leather wallet, 500 meat
      877: 1,
      // old coin purse, 500 meat
      878: 1,
      // 400-600 meat
      879: 2,
      // grouchy spirit
      880: 2 // a dumb 75 meat club
    }], [$location`The Copperhead Club`, {
      855: 4
    }], [$location`The Haunted Bathroom`, {
      882: 2
    }],
    // skip; it's the towel adventure but we don't want towels
    [$location`The Castle in the Clouds in the Sky (Top Floor)`, {
      1431: 1,
      675: 4,
      // Go to Steampunk choice
      676: 4,
      // Go to Punk Rock choice
      677: 1,
      // Fight Steam Punk Giant
      678: 3 // Go to Steampunk choice
    }], [$location`The Castle in the Clouds in the Sky (Ground Floor)`, {
      672: 3,
      // Skip
      673: 3,
      // Skip
      674: 3,
      // Skip
      1026: 3 // Skip
    }], [$location`The Hidden Office Building`, {
      786: 6
    }], [$location`The Hidden Temple`, {
      581: 3
    }],
    // Fight clan of cave bars
    [$location`Cobb's Knob Barracks`, {
      522: 2
    }],
    // skip
    [$location`The Penultimate Fantasy Airship`, {
      178: 2,
      182: 1
    }],
    // Skip, and Fight random enemy
    [$location`The Haiku Dungeon`, {
      297: 3
    }],
    // skip
    [$location`The Orcish Frat House`, {
      1425: 4
    }],
    // fight eXtreme Sports Orcs
    [$location`Madness Bakery`, {
      1061: 6
    }], [$location`The Skeleton Store`, {
      1060: 5
    }], [$location`The Overgrown Lot`, {
      1062: 7
    }], [$location`The Haunted Billiards Room`, {
      1436: 2,
      875: 3
    }],
    // Hustle away from the ghost
    [$location`The Wreck of the Edgar Fitzsimmons`, {
      299: 2
    }],
    // Skip Hatch
    [$location`An Octopus's Garden`, {
      298: 2
    }],
    // Skip Garden
    [$location`Madness Reef`, {
      311: 2
    }],
    // Skip Trading scales TODO handle value trading
    [$location`The Dive Bar`, (options, valueOfTurn) => {
      return {
        309: options.itemValue($item`seaode`) > valueOfTurn ? 1 : 2
      };
    }], [$location`The Marinara Trench`, (options, valueOfTurn) => {
      return {
        304: options.itemValue($item`bubbling tempura batter`) > valueOfTurn ? 1 : 2,
        305: 2 // Skip globes of deep sauce
      };
    }]]));
    _defineProperty(this, "equipment", new Map([].concat(_toConsumableArray(kolmafia.Location.all().filter(l => l.zone === "The 8-Bit Realm").map(l => [l, $items`continuum transfunctioner`])), [[$location`Shadow Rift (The 8-Bit Realm)`, $items`continuum transfunctioner`]])));
    _defineProperty(this, "cacheKey", "");
    _defineProperty(this, "targets", {});
    _defineProperty(this, "options", void 0);
    this.options = _options;
  }
  /**
   * Cached computation of optimal wanderer target; clear cache with the `.clear()` method.
   */
  return _createClass(WandererManager, [{
    key: "getTarget",
    value: function getTarget(wanderer) {
      var _this$targets, _ref6;
      var _ref5 = isDraggableFight(wanderer) ? {
          draggableFight: wanderer,
          options: {}
        } : {
          draggableFight: wanderer.wanderer,
          options: wanderer
        },
        draggableFight = _ref5.draggableFight,
        options = _ref5.options;
      var _options$allowEquipme = options.allowEquipment,
        allowEquipment = _options$allowEquipme === void 0 ? false : _options$allowEquipme;
      var newKey = `${kolmafia.myTotalTurnsSpent()};${kolmafia.totalTurnsPlayed()};${get$1("familiarSweat")}`;
      if (this.cacheKey !== newKey) this.clear();
      this.cacheKey = newKey;
      return (_this$targets = this.targets)[_ref6 = `${draggableFight}:${allowEquipment}`] ?? (_this$targets[_ref6] = this.resolveTarget(wanderer));
    }
    /**
     * Uncached computation of optimal wanderer target.
     */
  }, {
    key: "resolveTarget",
    value: function resolveTarget(wanderer) {
      var _ref7 = isDraggableFight(wanderer) ? {
          wanderer
        } : wanderer,
        draggableFight = _ref7.wanderer,
        _ref7$allowEquipment = _ref7.allowEquipment,
        allowEquipment = _ref7$allowEquipment === void 0 ? false : _ref7$allowEquipment;
      return wanderWhere(this.options, draggableFight, [], allowEquipment ? [] : _toConsumableArray(this.equipment.keys()));
    }
  }, {
    key: "getChoices",
    value: function getChoices(target) {
      var takeTurnForProfit = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : this.options.takeTurnForProfit;
      // A resolved target keeps Peridot choices tied to the same monster the
      // outfit was built for, even if preparing that outfit changes game state.
      var _ref8 = target instanceof kolmafia.Location ? {
          location: target,
          peridotMonster: $monster.none
        } : typeof target === "object" && "location" in target ? target : this.getTarget(target),
        location = _ref8.location,
        peridotMonster = _ref8.peridotMonster;
      var valueOfTurn = takeTurnForProfit ? (this.options.valueOfAdventure ?? 0) + sum(getActiveEffects(), e => this.options.effectValue(e, 1)) : Infinity;
      var baseChoices = this.unsupportedChoices.get(location) ?? {};
      if (peridotMonster !== $monster.none) {
        var peridotChoice = getChoiceObject(peridotMonster);
        var newChoices = Object.assign(peridotChoice, baseChoices);
        return undelay(newChoices, this.options, valueOfTurn);
      }
      return undelay(baseChoices, this.options, valueOfTurn);
    }
  }, {
    key: "clear",
    value: function clear() {
      this.targets = {};
    }
  }, {
    key: "getEquipment",
    value: function getEquipment(wanderer) {
      return this.equipment.get(wanderer instanceof kolmafia.Location ? wanderer : this.getTarget(wanderer).location) ?? [];
    }
  }, {
    key: "peridotMonster",
    value: function peridotMonster(wanderer) {
      return this.getTarget(wanderer).peridotMonster;
    }
  }, {
    key: "getFamiliar",
    value: function getFamiliar(wanderer) {
      return this.getTarget(wanderer).familiar;
    }
  }]);
}();

var DEFAULT_VALUE_FUNCTIONS = makeValue();

var AutumnAtonManager = /*#__PURE__*/function () {
  function AutumnAtonManager(_ref) {
    var averageItemValue = _ref.averageItemValue,
      estimatedTurns = _ref.estimatedTurns,
      estimatedTurnsTomorrow = _ref.estimatedTurnsTomorrow;
    _classCallCheck(this, AutumnAtonManager);
    _defineProperty(this, "averageItemValue", DEFAULT_VALUE_FUNCTIONS.averageValue);
    _defineProperty(this, "estimatedTurns", kolmafia.myAdventures);
    _defineProperty(this, "estimatedTurnsTomorrow", () => 0);
    _defineProperty(this, "bestLocation", locations => maxBy(this.bestLocationsByUpgrade(locations), it => this.averageValue(it)));
    if (averageItemValue) this.averageItemValue = averageItemValue;
    if (estimatedTurns) this.estimatedTurns = estimatedTurns;
    if (estimatedTurnsTomorrow) {
      this.estimatedTurnsTomorrow = estimatedTurnsTomorrow;
    }
  }
  return _createClass(AutumnAtonManager, [{
    key: "seasonalItemValue",
    value: function seasonalItemValue(location, seasonalOverride) {
      var _AutumnAton$getUnique;
      // Find the value of the drops based on zone difficulty/type
      var autumnItems = $items`autumn leaf, AutumnFest ale, autumn breeze, autumn dollar, autumn years wisdom`;
      var avgValueOfRandomAutumnItem = this.averageItemValue.apply(this, _toConsumableArray(autumnItems));
      var autumnMeltables = $items`autumn debris shield, autumn leaf pendant, autumn sweater-weather sweater`;
      var autumnItem = (_AutumnAton$getUnique = getUniques(location)) === null || _AutumnAton$getUnique === void 0 ? void 0 : _AutumnAton$getUnique.item;
      var seasonalItemDrops = seasonalOverride ?? seasonalItems();
      if (autumnItem) {
        return (seasonalItemDrops > 1 ? avgValueOfRandomAutumnItem : 0) + (autumnMeltables.includes(autumnItem) ?
        // If we already have the meltable, then we get a random item, else value at 0
        kolmafia.availableAmount(autumnItem) > 0 ? avgValueOfRandomAutumnItem : 0 : this.averageItemValue(autumnItem));
      } else {
        // If we're in a location without any uniques, we still get cowcatcher items
        return seasonalItemDrops > 1 ? avgValueOfRandomAutumnItem : 0;
      }
    }
  }, {
    key: "averageValue",
    value: function averageValue(location, acuityOverride, slotOverride) {
      if (location === $location`Shadow Rift`) {
        kolmafia.setLocation($location`Shadow Rift`);
      } // FIXME This bypasses a mafia bug where ingress is not updated
      var monsters = availableMonsters(location);
      if (monsters.length === 0) {
        return this.seasonalItemValue(location); // We still get seasonal items, even if there are no monsters
      } else {
        var maximumDrops = slotOverride ?? zoneItems();
        var acuityCutoff = 20 - (acuityOverride ?? visualAcuity()) * 5;
        var validDrops = monsters.flatMap(m => kolmafia.itemDropsArray(m)).map(_ref2 => {
          var rate = _ref2.rate,
            type = _ref2.type,
            drop = _ref2.drop;
          return {
            value: !["c", "0", "a"].includes(type) ? this.averageItemValue(drop) : 0,
            preAcuityExpectation: ["c", "0", ""].includes(type) ? 2 * rate / 100 : 0,
            postAcuityExpectation: rate >= acuityCutoff && ["c", "0", ""].includes(type) ? 8 * rate / 100 : 0
          };
        });
        var overallExpectedDropQuantity = sum(validDrops, _ref3 => {
          var preAcuityExpectation = _ref3.preAcuityExpectation,
            postAcuityExpectation = _ref3.postAcuityExpectation;
          return preAcuityExpectation + postAcuityExpectation;
        });
        var expectedCollectionValue = sum(validDrops, _ref4 => {
          var value = _ref4.value,
            preAcuityExpectation = _ref4.preAcuityExpectation,
            postAcuityExpectation = _ref4.postAcuityExpectation;
          // This gives us the adjusted amount to fit within our total amount of available drop slots
          var adjustedDropAmount = (preAcuityExpectation + postAcuityExpectation) * Math.min(1, maximumDrops / overallExpectedDropQuantity);
          return adjustedDropAmount * value;
        });
        return this.seasonalItemValue(location) + expectedCollectionValue;
      }
    }
  }, {
    key: "expectedRemainingExpeditions",
    value: function expectedRemainingExpeditions() {
      var legs$1 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : legs();
      // Better estimate upgrade value if not ascending
      var availableAutumnatonTurns = this.estimatedTurns() - turnsLeft() + this.estimatedTurnsTomorrow();
      var quests = get$1("_autumnatonQuests");
      var legOffsetFactor = 11 * Math.max(quests - legs$1 - 1, 0);
      return Math.floor(Math.sqrt(quests ** 2 + 2 * (availableAutumnatonTurns - legOffsetFactor) / 11));
    }
  }, {
    key: "profitFromExtraAcuity",
    value: function profitFromExtraAcuity(bestLocationContainingUpgrade, bestLocationWithInstalledUpgrade) {
      return this.averageValue(bestLocationContainingUpgrade) + this.averageValue(bestLocationWithInstalledUpgrade) * Math.max(0, this.expectedRemainingExpeditions() - 1);
    }
  }, {
    key: "profitFromExtraLeg",
    value: function profitFromExtraLeg(bestLocationContainingUpgrade, bestLocationWithInstalledUpgrade) {
      return this.averageValue(bestLocationContainingUpgrade) + this.averageValue(bestLocationWithInstalledUpgrade) * Math.max(0, this.expectedRemainingExpeditions(legs() + 1) - 1);
    }
  }, {
    key: "profitFromExtraArm",
    value: function profitFromExtraArm(bestLocationContainingUpgrade, bestLocationWithInstalledUpgrade) {
      return this.averageValue(bestLocationContainingUpgrade) + this.averageValue(bestLocationWithInstalledUpgrade) * Math.max(0, this.expectedRemainingExpeditions() - 1);
    }
  }, {
    key: "profitFromExtraAutumnItem",
    value: function profitFromExtraAutumnItem(bestLocationContainingUpgrade, bestLocationWithInstalledUpgrade) {
      return this.averageValue(bestLocationContainingUpgrade) + (this.seasonalItemValue(bestLocationWithInstalledUpgrade) + this.averageValue(bestLocationWithInstalledUpgrade)) * Math.max(0, this.expectedRemainingExpeditions() - 1);
    }
  }, {
    key: "makeUpgradeValuator",
    value: function makeUpgradeValuator(fullLocations, currentBestLocation) {
      return upgrade => {
        var upgradeLocations = fullLocations.filter(location => {
          var _AutumnAton$getUnique2;
          return ((_AutumnAton$getUnique2 = getUniques(location)) === null || _AutumnAton$getUnique2 === void 0 ? void 0 : _AutumnAton$getUnique2.upgrade) === upgrade;
        });
        if (!upgradeLocations.length) {
          return {
            upgrade,
            profit: 0
          };
        }
        var bestLocationContainingUpgrade = maxBy(upgradeLocations, l => this.averageValue(l));
        switch (upgrade) {
          case "periscope":
          case "radardish":
            {
              var bestLocationWithInstalledUpgrade = maxBy(fullLocations, loc => this.averageValue(loc, visualAcuity() + 1));
              return {
                upgrade,
                profit: this.profitFromExtraAcuity(bestLocationContainingUpgrade, bestLocationWithInstalledUpgrade)
              };
            }
          case "rightleg1":
          case "leftleg1":
            {
              return {
                upgrade,
                profit: this.profitFromExtraLeg(bestLocationContainingUpgrade, currentBestLocation)
              };
            }
          case "rightarm1":
          case "leftarm1":
            {
              var _bestLocationWithInstalledUpgrade = maxBy(fullLocations, loc => this.averageValue(loc, undefined, zoneItems() + 1));
              return {
                upgrade,
                profit: this.profitFromExtraArm(bestLocationContainingUpgrade, _bestLocationWithInstalledUpgrade)
              };
            }
          case "cowcatcher":
            {
              return {
                upgrade,
                profit: this.profitFromExtraAutumnItem(bestLocationContainingUpgrade, currentBestLocation)
              };
            }
          default:
            {
              return {
                upgrade,
                profit: 0
              };
            }
        }
      };
    }
  }, {
    key: "bestLocationsByUpgrade",
    value: function bestLocationsByUpgrade(fullLocations) {
      var validLocations = fullLocations.filter(l => l.parent !== "Clan Basement" && !AutumnAtonManager.locationBanlist.includes(l));
      // This function shouldn't be getting called if we don't have an expedition left
      if (this.expectedRemainingExpeditions() < 1) {
        return validLocations;
      }
      var currentUpgrades$1 = currentUpgrades();
      var acquirableUpgrades = AutumnAtonManager.profitRelevantUpgrades.filter(upgrade => !currentUpgrades$1.includes(upgrade));
      if (acquirableUpgrades.length === 0) {
        return validLocations;
      }
      var currentBestLocation = maxBy(validLocations, l => this.averageValue(l));
      var currentExpectedProfit = this.averageValue(currentBestLocation) * this.expectedRemainingExpeditions();
      var upgradeValuations = acquirableUpgrades.map(this.makeUpgradeValuator(validLocations, currentBestLocation));
      var _maxBy = maxBy(upgradeValuations, "profit"),
        highestValueUpgrade = _maxBy.upgrade,
        profitFromBestUpgrade = _maxBy.profit;
      if (profitFromBestUpgrade > currentExpectedProfit) {
        var upgradeLocations = validLocations.filter(location => {
          var _AutumnAton$getUnique3;
          return ((_AutumnAton$getUnique3 = getUniques(location)) === null || _AutumnAton$getUnique3 === void 0 ? void 0 : _AutumnAton$getUnique3.upgrade) === highestValueUpgrade;
        });
        return upgradeLocations;
      } else {
        return validLocations;
      }
    }
  }]);
}();
_defineProperty(AutumnAtonManager, "locationBanlist", $locations`The Daily Dungeon`);
// The Daily Dungeon has no native monsters
_defineProperty(AutumnAtonManager, "profitRelevantUpgrades", ["leftarm1", "leftleg1", "rightarm1", "rightleg1", "cowcatcher", "periscope", "radardish"]);

$items`cotton candy bale, cotton candy cone, cotton candy pillow, cotton candy pinch, cotton candy plug, cotton candy skoshe, cotton candy smidgen, crazy little Turkish delight, Daffy Taffy, Elvish delight, explosion-flavored chewing gum, green candy heart, green gummi ingot, gummi canary, gummi salamander, gummi snake, Gummi-Gnauga, honey stick, honey-dipped locust, jabañero-flavored chewing gum, lavender candy heart, lime-and-chile-flavored chewing gum, marzipan skull, Mr. Mediocrebar, orange candy heart, pack of chewing gum, pickle-flavored chewing gum, Piddles, pile of candy, pink candy heart, pixellated candy heart, Polka Pop, red gummi ingot, Rock Pops, Senior Mints, Steal This Candy, Sugar Cog, sugar shard, tamarind-flavored chewing gum, Tasty Fun Good rice candy, white candy heart, white chocolate chips, Wint-O-Fresh mint, yellow candy heart, yellow gummi ingot, Yummy Tummy bean`;

var _valueFunctions;
// note: add spirits
var valueFunctions = () => _valueFunctions ?? (_valueFunctions = makeValue({
  itemValues: new Map([[$item`fake hand`, 50000]])
}));
function garboValue() {
  var _valueFunctions2;
  return (_valueFunctions2 = valueFunctions()).averageValue.apply(_valueFunctions2, arguments);
}

var juneCleaverChoiceValues = {
  1467: {
    1: 0,
    2: 0,
    3: 5 * get$1("valueOfAdventure")
  },
  1468: {
    1: 0,
    2: 5,
    3: 0
  },
  1469: {
    1: 0,
    2: $item`Dad's brandy`,
    3: 1500
  },
  1470: {
    1: 0,
    2: $item`teacher's pen`,
    3: 0
  },
  1471: {
    1: $item`savings bond`,
    2: 250,
    3: 0
  },
  1472: {
    1: $item`trampled ticket stub`,
    2: $item`fire-roasted lake trout`,
    3: 0
  },
  1473: {
    1: $item`gob of wet hair`,
    2: 0,
    3: 0
  },
  1474: {
    1: 0,
    2: $item`guilty sprout`,
    3: 0
  },
  1475: {
    1: $item`mother's necklace`,
    2: 0,
    3: 0
  }
};
function valueJuneCleaverOption(result) {
  return result instanceof kolmafia.Item ? garboValue(result) : result;
}
function bestJuneCleaverOption(id) {
  var options = [1, 2, 3];
  return maxBy(options, option => valueJuneCleaverOption(juneCleaverChoiceValues[id][option]));
}
var juneCleaverSkipChoices;
function skipJuneCleaverChoices() {
  if (!juneCleaverSkipChoices) {
    juneCleaverSkipChoices = _toConsumableArray(choices).sort((a, b) => valueJuneCleaverOption(juneCleaverChoiceValues[a][bestJuneCleaverOption(a)]) - valueJuneCleaverOption(juneCleaverChoiceValues[b][bestJuneCleaverOption(b)])).splice(0, 3);
  }
  return juneCleaverSkipChoices;
}
function shouldSkip(choice) {
  return skipsRemaining() > 0 && skipJuneCleaverChoices().includes(choice);
}

function shouldRedigitize() {
  var digitizesLeft = getDigitizeUsesRemaining();
  var monsterCount = getDigitizeMonsterCount() + 1;
  // triangular number * 10 - 3
  var digitizeAdventuresUsed = monsterCount * (monsterCount + 1) * 5 - 3;
  // Redigitize if fewer adventures than this digitize usage.
  return have$8() && canDigitize() && kolmafia.myAdventures() / 0.96 < digitizesLeft * digitizeAdventuresUsed;
}
var HIGHLIGHT = kolmafia.isDarkMode() ? "yellow" : "blue";
function printh(message) {
  kolmafia.print(message, HIGHLIGHT);
}
function printd(message) {
  if (args.debug) {
    kolmafia.print(message, HIGHLIGHT);
  }
}
var monsterManuelCached = undefined;
function monsterManuelAvailable() {
  if (monsterManuelCached !== undefined) return Boolean(monsterManuelCached);
  monsterManuelCached = kolmafia.visitUrl("questlog.php?which=3").includes("Monster Manuel");
  return Boolean(monsterManuelCached);
}
function sober() {
  return kolmafia.myInebriety() <= kolmafia.inebrietyLimit() + (kolmafia.myFamiliar() === $familiar`Stooper` ? -1 : 0);
}
var args = Args.create("crimbo26", "A script for farming skeleton stuff", {
  ascend: Args.flag({
    help: "Whether you plan to ascend right after this",
    default: false
  }),
  turns: Args.number({
    help: "The number of turns to run (use negative numbers for the number of turns remaining)",
    default: Infinity
  }),
  location: Args.location({
    help: "The location to adventure in.",
    default: $location`Endless Hell Labyrinth`
  }),
  mode: Args.string({
    help: "What to do in the Endless Hell Labyrinth.",
    options: [["adventure", "Adventure in the zone given by poi."], ["factoids", "Collect factoids for monsters."], ["towers", "Fight in guard towers."], ["piles", "Collect gem piles."], ["meat", "Collect meat mounds."], ["vein", "Mine gem veins."]],
    default: "adventure"
  }),
  poi: Args.string({
    help: "The three letters POI."
  }),
  element: Args.string({
    help: "Only visit rooms of this element.",
    options: [["physical"], ["hot"], ["cold"], ["stench"], ["spooky"], ["sleaze"]]
  }),
  shrub: Args.boolean({
    help: "Whether to use the Crimbo Shrub when farming Crimbo zones.",
    default: false
  }),
  debug: Args.flag({
    help: "Turn on debug printing",
    default: false
  })
});
function untangleDigitizes(turnCount, chunks) {
  var turnsPerChunk = turnCount / chunks;
  var monstersPerChunk = Math.sqrt((turnsPerChunk + 3) / 5 + 1 / 4) - 1 / 2;
  return Math.round(chunks * monstersPerChunk);
}

/**
 *
 * @returns The number of digitized monsters that we expect to fight today
 */
function digitizedMonstersRemaining() {
  var turns = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : kolmafia.myTurncount();
  if (!have$8()) return 0;
  var digitizesLeft = getDigitizeUsesRemaining();
  if (digitizesLeft === getMaximumDigitizeUses()) {
    return untangleDigitizes(turns, getMaximumDigitizeUses());
  }
  var monsterCount = getDigitizeMonsterCount() + 1;
  var turnsLeftAtNextMonster = turns - get("Digitize Monster");
  if (turnsLeftAtNextMonster <= 0) return 0;
  var turnsAtLastDigitize = turnsLeftAtNextMonster + ((monsterCount + 1) * monsterCount * 5 - 3);
  return untangleDigitizes(turnsAtLastDigitize, digitizesLeft + 1) - getDigitizeMonsterCount();
}

function getLocation() {
  return args.location;
}
function isCrimboZone(location) {
  return location.zone.startsWith("Crimbo");
}

function shrineGaze() {
  var hiddencity = get$1("hiddenBowlingAlleyProgress") !== 8;
  var dailyDungeon = get$1("dailyDungeonDone") || ["It's Almost Certainly a Trap", "I Wanna Be a Door"].includes(get$1("_lastDailyDungeonEncounter"));
  if (!hiddencity && !dailyDungeon) return;
  var orbLoc = hiddencity ? $location`An Overgrown Shrine (Southeast)` : $location`The Daily Dungeon`;
  if (!kolmafia.canAdventure(orbLoc)) return;
  if (hiddencity) {
    try {
      kolmafia.print("Gazing at a shrine to reset the orb prediction");
      kolmafia.equip(orb);
      var encounter = kolmafia.visitUrl(kolmafia.toUrl(orbLoc));
      if (!encounter.includes("Fire When Ready")) {
        kolmafia.print("Unable to stare longingly at a shrine ball cradle");
      }
      // Walk away
      kolmafia.runChoice(6);
    } catch (e) {
      kolmafia.print(`We ran into an issue when gazing at a shrine for balls: ${e}.`, "red");
    }
  } else try {
    kolmafia.print("Gazing at daily dungeon to reset the orb prediction");
    kolmafia.equip(orb);
    withChoices({
      692: 8,
      693: 3
    }, () => kolmafia.adv1($location`The Daily Dungeon`, -1, ""));
  } catch (e) {
    kolmafia.print(`We ran into an issue when gazing at a shrine for balls: ${e}.`, "red");
  }
  ponder();
}

var _CrimboEngine;
var introAdventures = [];
var CrimboStrategy = /*#__PURE__*/function (_CombatStrategy) {
  function CrimboStrategy(macro) {
    var _this;
    _classCallCheck(this, CrimboStrategy);
    _this = _callSuper(this, CrimboStrategy);
    _this.macro(macro).autoattack(macro);
    return _this;
  }
  _inherits(CrimboStrategy, _CombatStrategy);
  return _createClass(CrimboStrategy);
}(CombatStrategy);
var CrimboEngine = /*#__PURE__*/function (_Engine) {
  function CrimboEngine() {
    _classCallCheck(this, CrimboEngine);
    return _callSuper(this, CrimboEngine, arguments);
  }
  _inherits(CrimboEngine, _Engine);
  return _createClass(CrimboEngine, [{
    key: "do",
    value: function _do(task) {
      _superPropGet(CrimboEngine, "do", this, 3)([task]);
      if (have$5() && !kolmafia.haveEquipped(orb) && getPrediction().has(getLocation())) {
        shrineGaze();
      }
    }
  }, {
    key: "available",
    value: function available(task) {
      var sobriety = undelay(task.sobriety);
      var sobrietyMatches = sobriety === "either" || sober() && sobriety === "sober" || !sober() && sobriety === "drunk";
      return sobrietyMatches && _superPropGet(CrimboEngine, "available", this, 3)([task]);
    }
  }, {
    key: "execute",
    value: function execute(task) {
      _superPropGet(CrimboEngine, "execute", this, 3)([task]);
    }
  }, {
    key: "setChoices",
    value: function setChoices(task, manager) {
      _superPropGet(CrimboEngine, "setChoices", this, 3)([task, manager]);
      if (kolmafia.equippedAmount($item`June cleaver`) > 0) {
        this.propertyManager.setChoices(Object.fromEntries(choices.map(choice => [choice, shouldSkip(choice) ? 4 : bestJuneCleaverOption(choice)])));
      }
      this.propertyManager.setChoices({
        955: 2
      });
    }
  }, {
    key: "shouldRepeatAdv",
    value: function shouldRepeatAdv(task) {
      if (["Poetic Justice", "Lost and Found"].includes(get$1("lastEncounter"))) {
        printd("Skipping repeating Adventure despite free NC (beaten up)");
        return false;
      }
      if (introAdventures.includes(get$1("lastEncounter"))) {
        printd(`Hit Intro adventure ${get$1("lastEncounter")} which is a free NC`);
        return true;
      }
      // We have a dedicated June Cleaver task
      // Keeping the special casing for poetic justice/lost and found around for future forks
      if (task.name.includes("June Cleaver")) return false;
      return _superPropGet(CrimboEngine, "shouldRepeatAdv", this, 3)([task]);
    }
  }, {
    key: "print",
    value: function print() {
      printd(`Task List:`);
      var _iterator = _createForOfIteratorHelper(this.tasks),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var task = _step.value;
          printd(`${task.name}: available:${this.available(task)}`);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  }, {
    key: "destruct",
    value: function destruct() {
      _superPropGet(CrimboEngine, "destruct", this, 3)([]);
      kolmafia.setAutoAttack(0);
    }
  }]);
}(Engine);
_CrimboEngine = CrimboEngine;
_defineProperty(CrimboEngine, "defaultSettings", _objectSpread2(_objectSpread2({}, _superPropGet(_CrimboEngine, "defaultSettings", _CrimboEngine)), {}, {
  choiceAdventureScript: "crimbo_choice.js",
  stillsuitFamiliar: "mosquito",
  recoveryScript: ""
}));

var standardFamiliars = [{
  familiar: $familiar`Obtuse Angel`,
  value: () => 0.02 * garboValue($item`time's arrow`)
}, {
  familiar: $familiar`Stocking Mimic`,
  value: _ref => {
    var allowEquipment = _ref.allowEquipment;
    return (allowEquipment ? _callSpread(garboValue, void 0, _toConsumableArray($items`Polka Pop, BitterSweetTarts, Piddles`)) / 6 : 0) + (1 / 3 + (have$a($effect`Jingle Jangle Jingle`) ? 0.1 : 0)) * (kolmafia.familiarWeight($familiar`Stocking Mimic`) + kolmafia.weightAdjustment());
  }
}, {
  familiar: $familiar`Shorter-Order Cook`,
  value: _ref2 => {
    var allowEquipment = _ref2.allowEquipment;
    return _callSpread(garboValue, void 0, _toConsumableArray($items`short beer, short stack of pancakes, short stick of butter, short glass of water, short white`)) / (allowEquipment ? 9 : 11);
  }
}, {
  familiar: $familiar`Robortender`,
  value: () => garboValue($item`elemental sugarcube`) / 5 + (currentDrinks().includes($item`Feliz Navidad`) ? get$1("garbo_felizValue", 0) * 0.25 : 0) + (currentDrinks().includes($item`Newark`) ? get$1("garbo_newarkValue", 0) * 0.25 : 0)
}, {
  familiar: $familiar`Twitching Space Critter`,
  // Item is ludicrously overvalued and incredibly low-volume.
  // We can remove this cap once the price reaches a lower equilibrium
  // we probably won't, but we can.
  value: () => Math.min(garboValue($item`twitching space egg`) * 0.0002, 690)
}, {
  familiar: $familiar`Hobo Monkey`,
  value: () => 75
}, {
  familiar: $familiar`Red-Nosed Snapper`,
  value: _ref3 => {
    var location = _ref3.location;
    return location === $location`Crimbo Train (Caboose)` ? garboValue($item`industrial lubricant`) / 11 : 0;
  }
}, {
  familiar: $familiar`Cookbookbat`,
  value: () => 3 * _callSpread(garboValue, void 0, _toConsumableArray($items`Vegetable of Jarlsberg, Yeast of Boris, St. Sneaky Pete's Whey`)) / 11
},
// For crimbo25, all the mobs in the zones are skeletons so we should only use this familiar there as we have 100% chance of getting a bone
// {
//  familiar: $familiar`Skeleton of Crimbo Past`,
//  value: () => (get("_knuckleboneDrops") < 100 ? 100_000 : 0),
// },
{
  familiar: maxBy(kolmafia.Familiar.all().filter(have$a), findLeprechaunMultiplier),
  value: () => 1
}];
function getConstantValueFamiliars() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return standardFamiliars.filter(_ref4 => {
    var familiar = _ref4.familiar;
    return have$a(familiar);
  }).map(_ref5 => {
    var familiar = _ref5.familiar,
      value = _ref5.value;
    return {
      familiar,
      expectedValue: value(options),
      leprechaunMultiplier: findLeprechaunMultiplier(familiar),
      limit: "none"
    };
  });
}

function dropValue(drop) {
  return drop instanceof kolmafia.Item ? garboValue(drop) : garboValue.apply(void 0, _toConsumableArray(drop));
}
function valueStandardDropFamiliar(_ref) {
  var familiar = _ref.familiar,
    expected = _ref.expected,
    drop = _ref.drop,
    additionalValue = _ref.additionalValue;
  var expectedTurns = expected[familiar.dropsToday] || Infinity;
  var expectedValue = dropValue(drop) / expectedTurns + ((additionalValue === null || additionalValue === void 0 ? void 0 : additionalValue()) ?? 0);
  return {
    familiar,
    expectedValue,
    leprechaunMultiplier: findLeprechaunMultiplier(familiar),
    limit: "drops"
  };
}
var rotatingFamiliars = [{
  familiar: $familiar`Fist Turkey`,
  expected: [3.91, 4.52, 4.52, 5.29, 5.29],
  drop: $item`Ambitious Turkey`
}, {
  familiar: $familiar`Llama Lama`,
  expected: [3.42, 3.91, 4.52, 5.29, 5.29],
  drop: $item`llama lama gong`
}, {
  familiar: $familiar`Astral Badger`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`astral mushroom`
}, {
  familiar: $familiar`Li'l Xenomorph`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`transporter transponder`
}, {
  familiar: $familiar`Rogue Program`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`Game Grid token`
}, {
  familiar: $familiar`Bloovian Groose`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`groose grease`
}, {
  familiar: $familiar`Baby Sandworm`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`agua de vida`
}, {
  familiar: $familiar`Green Pixie`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`tiny bottle of absinthe`
}, {
  familiar: $familiar`Blavious Kloop`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`devilish folio`
}, {
  familiar: $familiar`Galloping Grill`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`hot ashes`
}, {
  familiar: $familiar`Grim Brother`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`grim fairy tale`
}, {
  familiar: $familiar`Golden Monkey`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`powdered gold`
}, {
  familiar: $familiar`Unconscious Collective`,
  expected: [3.03, 3.42, 3.91, 4.52, 5.29],
  drop: $item`Unconscious Collective Dream Jar`
}, {
  familiar: $familiar`Ms. Puck Man`,
  expected: Array($familiar`Ms. Puck Man`.dropsLimit).fill(12.85),
  drop: $item`power pill`,
  additionalValue: () => garboValue($item`yellow pixel`)
}, {
  familiar: $familiar`Puck Man`,
  expected: Array($familiar`Puck Man`.dropsLimit).fill(12.85),
  drop: $item`power pill`,
  additionalValue: () => garboValue($item`yellow pixel`)
}, {
  familiar: $familiar`Adventurous Spelunker`,
  expected: [7.0],
  drop: $item`Tales of Spelunking`
}, {
  familiar: $familiar`Angry Jung Man`,
  expected: [30.0],
  drop: $item`psychoanalytic jar`
}, {
  familiar: $familiar`Grimstone Golem`,
  expected: [45.0],
  drop: $item`grimstone mask`
}, {
  familiar: $familiar`Cookbookbat`,
  expected: [33.0],
  drop: [$item`Recipe of Before Yore: Deep Dish of Legend`, $item`Recipe of Before Yore: Pizza of Legend`, $item`Recipe of Before Yore: Calzone of Legend`, $item`Recipe of Before Yore: plain calzone`, $item`Recipe of Before Yore: roasted vegetable focaccia`, $item`Recipe of Before Yore: baked veggie ricotta`, $item`Recipe of Before Yore: roasted vegetable of J.`, $item`Recipe of Before Yore: Pete's rich ricotta`, $item`Recipe of Before Yore: Boris's bread`, $item`Recipe of Before Yore: Boris's beer`, $item`Recipe of Before Yore: honey bun of Boris`, $item`Recipe of Before Yore: ratatouille de Jarlsberg`, $item`Recipe of Before Yore: Jarlsberg's vegetable soup`, $item`Recipe of Before Yore: Pete's wily whey bar`, $item`Recipe of Before Yore: St. Pete's sneaky smoothie`],
  additionalValue: () => 3 * _callSpread(garboValue, void 0, _toConsumableArray($items`Vegetable of Jarlsberg, Yeast of Boris, St. Sneaky Pete's Whey`)) / 11
}];
function getDropFamiliars() {
  return rotatingFamiliars.map(valueStandardDropFamiliar).filter(_ref2 => {
    var familiar = _ref2.familiar,
      expectedValue = _ref2.expectedValue,
      leprechaunMultiplier = _ref2.leprechaunMultiplier;
    return have$a(familiar) && (expectedValue || leprechaunMultiplier);
  });
}

var experienceFamiliars = [{
  familiar: $familiar`Pocket Professor`,
  used: "_thesisDelivered",
  useValue: 11 * get$1("valueOfAdventure")
}, {
  familiar: $familiar`Grey Goose`,
  used: "_meatifyMatterUsed",
  useValue: 15 ** 4
}];
function valueExperienceFamiliar(_ref) {
  var familiar = _ref.familiar,
    useValue = _ref.useValue;
  var currentExp = familiar.experience || (have$a($familiar`Shorter-Order Cook`) ? 100 : 0);
  var experienceNeeded = 400 - currentExp;
  var estimatedExperience = 3;
  return {
    familiar,
    expectedValue: useValue / (experienceNeeded / estimatedExperience),
    leprechaunMultiplier: findLeprechaunMultiplier(familiar),
    limit: "experience"
  };
}
function getExperienceFamiliars() {
  return experienceFamiliars.filter(_ref2 => {
    var used = _ref2.used,
      familiar = _ref2.familiar;
    return have$a(familiar) && !get$1(used) && familiar.experience < 400;
  }).map(valueExperienceFamiliar);
}

function timeToMeatify() {
  if (!have$a($familiar`Grey Goose`) || get$1("_meatifyMatterUsed") || !sober()) {
    return false;
  } else if ($familiar`Grey Goose`.experience >= 400) return true;else if (kolmafia.myAdventures() > 50) return false;

  // Check Wanderers
  var totalTurns = kolmafia.totalTurnsPlayed();
  var baseMeat = have$a($item`SongBoom™ BoomBox`) ? 275 : 250;
  var usingLatte = have$a($item`latte lovers member's mug`) && get$1("latteModifier").split(",").includes("Meat Drop: 40");
  var nextProtonicGhost = have$a($item`protonic accelerator pack`) ? Math.max(1, get$1("nextParanormalActivity") - totalTurns) : Infinity;
  var nextVoteMonster = have$a($item`"I Voted!" sticker`) && get$1("_voteFreeFights") < 3 ? Math.max(0, (totalTurns % 11 - 1) % 11) : Infinity;
  var nextVoidMonster = have$a($item`cursed magnifying glass`) && get$1("_voidFreeFights") < 5 && get$1("valueOfFreeFight", 2000) / 13 > baseMeat * (usingLatte ? 0.75 : 0.6) ? -get$1("cursedMagnifyingGlassCount") % 13 : Infinity;

  // If any of the above are 0, then
  // (1) We should be fighting a free fight
  // (2) We meatify if Grey Goose is sufficiently heavy and we don't have another free wanderer in our remaining turns

  var freeFightNow = get$1("questPAGhost") !== "unstarted" || nextVoteMonster === 0 || nextVoidMonster === 0;
  var delay = Math.min(nextProtonicGhost, nextVoteMonster === 0 ? get$1("_voteFreeFights") < 2 ? 11 : Infinity : nextVoteMonster, nextVoidMonster === 0 ? 13 : nextVoidMonster);
  if (delay < kolmafia.myAdventures()) return false;
  // We can wait for the next free fight
  else if (freeFightNow || $familiar`Grey Goose`.experience >= 121) return true;
  return false;
}
function canOpenRedPresent() {
  return have$a($familiar`Crimbo Shrub`) && !have$a($effect`Everything Looks Red`) && get$1("shrubGifts") === "meat" && sober();
}

var DEFAULT_MENU_OPTIONS = {
  canChooseMacro: true,
  location: $location`none`,
  extraFamiliars: [],
  includeExperienceFamiliars: true,
  allowAttackFamiliars: true,
  allowEquipment: true
};
function menu() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var fullOptions = _objectSpread2(_objectSpread2({}, DEFAULT_MENU_OPTIONS), options);
  var includeExperienceFamiliars = fullOptions.includeExperienceFamiliars,
    canChooseMacro = fullOptions.canChooseMacro,
    location = fullOptions.location,
    extraFamiliars = fullOptions.extraFamiliars,
    allowAttackFamiliars = fullOptions.allowAttackFamiliars;
  var familiarMenu = [].concat(_toConsumableArray(getConstantValueFamiliars(fullOptions)), _toConsumableArray(getDropFamiliars()), _toConsumableArray(includeExperienceFamiliars ? getExperienceFamiliars() : []), _toConsumableArray(extraFamiliars), [{
    familiar: $familiar.none,
    expectedValue: 0,
    leprechaunMultiplier: 0,
    limit: "none"
  }]);
  if (canChooseMacro && sober()) {
    if (timeToMeatify()) {
      familiarMenu.push({
        familiar: $familiar`Grey Goose`,
        expectedValue: (Math.max(kolmafia.familiarWeight($familiar`Grey Goose`) - 5), 0) ** 4,
        leprechaunMultiplier: 0,
        limit: "experience"
      });
    }
    if (canOpenRedPresent()) {
      familiarMenu.push({
        familiar: $familiar`Crimbo Shrub`,
        expectedValue: 2500,
        leprechaunMultiplier: 0,
        limit: "special"
      });
    }
    if (location.zone === "Dinseylandfill" && have$a($familiar`Space Jellyfish`)) {
      familiarMenu.push({
        familiar: $familiar`Space Jellyfish`,
        expectedValue: garboValue($item`stench jelly`) / (get$1("_spaceJellyfishDrops") < 5 ? get$1("_spaceJellyfishDrops") + 1 : 20),
        leprechaunMultiplier: 0,
        limit: "special"
      });
    }
  }
  if (!allowAttackFamiliars) {
    return familiarMenu.filter(fam => !(fam.familiar.physicalDamage || fam.familiar.elementalDamage));
  }
  return familiarMenu;
}
function freeFightFamiliarData() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var compareFamiliars = (a, b) => {
    if (a.expectedValue === b.expectedValue) {
      return a.leprechaunMultiplier > b.leprechaunMultiplier ? a : b;
    }
    return a.expectedValue > b.expectedValue ? a : b;
  };
  return menu(options).reduce(compareFamiliars);
}
function freeFightFamiliar() {
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return freeFightFamiliarData(options).familiar;
}

var gooKillSkills = [{
  skill: $skill`Nantlers`,
  stat: $stat`muscle`
}, {
  skill: $skill`Nanoshock`,
  stat: $stat`mysticality`
}, {
  skill: $skill`Audioclasm`,
  stat: $stat`moxie`
}];
var Macro = /*#__PURE__*/function (_StrictMacro) {
  function Macro() {
    _classCallCheck(this, Macro);
    return _callSuper(this, Macro, arguments);
  }
  _inherits(Macro, _StrictMacro);
  return _createClass(Macro, [{
    key: "tryHaveSkill",
    value: function tryHaveSkill(skill) {
      return this.externalIf(have$a(skill), Macro.trySkill(skill));
    }
  }, {
    key: "tryHaveItem",
    value: function tryHaveItem(item) {
      return this.externalIf(have$a(item), Macro.tryItem(item));
    }
  }, {
    key: "redigitize",
    value: function redigitize() {
      return this.externalIf(shouldRedigitize(), Macro.if_(get$1("_sourceTerminalDigitizeMonster") ?? $monster.none, Macro.skill($skill`Digitize`)));
    }
  }, {
    key: "doItems",
    value: function doItems(wanted) {
      var steps = new Macro();
      var items = wanted.filter(i => have$a(i));
      if (items.length) {
        if (!have$a($skill`Ambidextrous Funkslinging`)) {
          var _iterator = _createForOfIteratorHelper(items),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var item = _step.value;
              steps.tryItem(item);
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        } else {
          for (var i = 0; i <= items.length; i += 2) {
            var chunk = items.slice(i, i + 2);
            if (chunk.length === 2) steps.tryItem(chunk);else steps.tryItem.apply(steps, _toConsumableArray(chunk));
          }
        }
      }
      return this.step(steps);
    }
  }, {
    key: "doStandardItems",
    value: function doStandardItems() {
      return this.doItems($items`Rain-Doh blue balls, Time-Spinner, Rain-Doh indigo cup, porquoise-handled sixgun`);
    }
  }, {
    key: "doHardItems",
    value: function doHardItems() {
      return this.doItems($items`Mayor Ghost's scissors, train whistle, Rain-Doh blue balls, Time-Spinner, little red book, Rain-Doh indigo cup, porquoise-handled sixgun`);
    }
  }, {
    key: "familiarActions",
    value: function familiarActions() {
      return this.externalIf(canOpenRedPresent() && kolmafia.myFamiliar() === $familiar`Crimbo Shrub`, Macro.trySkill($skill`Open a Big Red Present`)).externalIf(timeToMeatify() && kolmafia.myFamiliar() === $familiar`Grey Goose`, Macro.trySkill($skill`Meatify Matter`));
    }
  }, {
    key: "hardKill",
    value: function hardKill() {
      if (kolmafia.myClass() === $class`Grey Goo`) return this;
      return this.externalIf(kolmafia.myBuffedstat($stat`mysticality`) >= kolmafia.myBuffedstat($stat`muscle`) || kolmafia.weaponType(kolmafia.equippedItem($slot`weapon`)) !== $stat`muscle`, Macro.trySkillRepeat($skill`Saucegeyser`)).externalIf(kolmafia.haveSkill($skill`Shieldbutt`) && kolmafia.itemType(kolmafia.equippedItem($slot`offhand`)) === "shield" && kolmafia.myClass() === $class`Turtle Tamer`, Macro.trySkillRepeat($skill`Shieldbutt`)).trySkillRepeat($skill`Lunging Thrust-Smack`).trySkillRepeat($skill`Kneebutt`);
    }
  }, {
    key: "gooKill",
    value: function gooKill() {
      if (kolmafia.myClass() !== $class`Grey Goo`) return this;
      var gooKillSkill = maxBy(gooKillSkills.filter(_ref => {
        var skill = _ref.skill;
        return have$a(skill);
      }), _ref2 => {
        var stat = _ref2.stat;
        return kolmafia.myBuffedstat(stat);
      }).skill;
      return this.externalIf(monsterManuelAvailable() && kolmafia.haveSkill($skill`Infinite Loop`), Macro.while_(`monsterhpabove ${kolmafia.myBuffedstat($stat`moxie`)}`, Macro.skill(gooKillSkill)).skill($skill`Infinite Loop`).repeat(), Macro.skill(gooKillSkill).repeat());
    }
  }, {
    key: "standardCombat",
    value: function standardCombat() {
      return this.tryHaveSkill($skill`Curse of Weaksauce`).familiarActions().miscSkills().doStandardItems().gooKill().attack().repeat();
    }
  }, {
    key: "hardCombat",
    value: function hardCombat() {
      return this.tryHaveSkill($skill`Curse of Weaksauce`).familiarActions().externalIf(have$a($skill`Meteor Lore`), Macro.skill($skill`Micrometeorite`)).doHardItems().miscSkills().gooKill().hardKill().attack().repeat();
    }
  }, {
    key: "miscSkills",
    value: function miscSkills() {
      return this.tryHaveSkill($skill`Pocket Crumbs`).externalIf(song() === "Total Eclipse of Your Meat", Macro.tryHaveSkill($skill`Sing Along`)).externalIf(kolmafia.haveEquipped($item`Pantsgiving`), Macro.trySkill($skill`Pocket Crumbs`)).externalIf(getSkills().includes($skill`Extract`), Macro.trySkill($skill`Extract`));
    }
  }, {
    key: "pickpocket",
    value: function pickpocket() {
      return this.step("pickpocket");
    }
  }, {
    key: "itemOrSkill",
    value: function itemOrSkill(thing) {
      if (thing instanceof kolmafia.Item) return this.item(thing);else return this.skill(thing);
    }

    // Every round in an elemental labyrinth room costs HP whatever the monster does, so there the crimbo macros spend no round on setup.
  }, {
    key: "crimboKillWith",
    value: function crimboKillWith(thing, elemental) {
      return this.externalIf(!elemental, Macro.pickpocket()).itemOrSkill(thing);
    }
  }, {
    key: "crimboRunWith",
    value: function crimboRunWith(thing, elemental) {
      return this.externalIf(!elemental, Macro.pickpocket()).itemOrSkill(thing);
    }
  }, {
    key: "crimboCombat",
    value: function crimboCombat(elemental) {
      return this.externalIf(!elemental, Macro.pickpocket()).trySkill($skill`Darts: Aim for the Bullseye`).externalIf(elemental, Macro.gooKill().hardKill().attack().repeat(), Macro.hardCombat());
    }
  }], [{
    key: "tryHaveSkill",
    value: function tryHaveSkill(skill) {
      return new Macro().tryHaveSkill(skill);
    }
  }, {
    key: "tryHaveItem",
    value: function tryHaveItem(item) {
      return new Macro().tryHaveItem(item);
    }
  }, {
    key: "redigitize",
    value: function redigitize() {
      return new Macro().redigitize();
    }
  }, {
    key: "doItems",
    value: function doItems(wanted) {
      return new Macro().doItems(wanted);
    }
  }, {
    key: "doStandardItems",
    value: function doStandardItems() {
      return new Macro().doStandardItems();
    }
  }, {
    key: "doHardItems",
    value: function doHardItems() {
      return new Macro().doHardItems();
    }
  }, {
    key: "familiarActions",
    value: function familiarActions() {
      return new Macro().familiarActions();
    }
  }, {
    key: "hardKill",
    value: function hardKill() {
      return new Macro().hardKill();
    }
  }, {
    key: "gooKill",
    value: function gooKill() {
      return new Macro().gooKill();
    }
  }, {
    key: "standardCombat",
    value: function standardCombat() {
      return new Macro().standardCombat();
    }
  }, {
    key: "hardCombat",
    value: function hardCombat() {
      return new Macro().hardCombat();
    }
  }, {
    key: "miscSkills",
    value: function miscSkills() {
      return new Macro().miscSkills();
    }
  }, {
    key: "pickpocket",
    value: function pickpocket() {
      return new Macro().pickpocket();
    }
  }, {
    key: "crimboKillWith",
    value: function crimboKillWith(thing, elemental) {
      return new Macro().crimboKillWith(thing, elemental);
    }
  }, {
    key: "crimboRunWith",
    value: function crimboRunWith(thing, elemental) {
      return new Macro().crimboRunWith(thing, elemental);
    }
  }, {
    key: "crimboCombat",
    value: function crimboCombat(elemental) {
      return new Macro().crimboCombat(elemental);
    }
  }]);
}(StrictMacro);

var _wanderer;
function wanderer() {
  return _wanderer ?? (_wanderer = new WandererManager({
    ascend: args.ascend,
    estimatedTurns: kolmafia.myAdventures,
    itemValue: garboValue,
    // TODO: value NC and Res
    effectValue: () => 0,
    prioritizeCappingGuzzlr: false,
    underwaterAllowed: false,
    freeFightExtraValue: () => 0,
    digitzesRemaining: digitizedMonstersRemaining,
    plentifulMonsters: [get$1("_sourceTerminalDigitizeMonster")].concat(_toConsumableArray(kolmafia.getMonsters(getLocation()))).filter(notNull)
  }));
}

function ifHave(slot, item, condition) {
  return item && have$a(item) && kolmafia.canEquip(item) && undelay(condition ?? true) ? Object.fromEntries([[slot, item]]) : {};
}
sober() ? {} : {
  offhand: $item`Drunkula's wineglass`
};

// export const orbSpec = () => {
//   if (!CrystalBall.have()) return {};
//   const island = getIsland();

//   const prediction = CrystalBall.getPrediction().get(island.location);
//   if (!prediction || prediction === island.orbTarget) return { famequip: CrystalBall.orb };
//   return {};
// };

function mergeSpecs() {
  for (var _len = arguments.length, outfits = new Array(_len), _key = 0; _key < _len; _key++) {
    outfits[_key] = arguments[_key];
  }
  return outfits.reduce((current, next) => _objectSpread2(_objectSpread2({}, next), current), {});
}
var adventuresFamiliars = allowEquipment => allowEquipment && have$a($item`gnomish housemaid's kgnee`) ? $familiars`Reagnimated Gnome, Temporal Riftlet` : $familiars`Temporal Riftlet`;
var chooseFamiliar = function chooseFamiliar() {
  var _options$location, _options$location2;
  var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  if (((_options$location = options.location) === null || _options$location === void 0 ? void 0 : _options$location.zone) === "Crimbo26" || ((_options$location2 = options.location) === null || _options$location2 === void 0 ? void 0 : _options$location2.zone) === "Override") {
    if (args.shrub && get$1("shrubGifts") === "gifts") return $familiar`Crimbo Shrub`;
    var adventuresFamiliar = adventuresFamiliars(options.allowEquipment).find(have$a);
    if (adventuresFamiliar) return adventuresFamiliar;
  }
  return (kolmafia.canInteract() && sober() ? adventuresFamiliars(options.allowEquipment) : []).find(f => have$a(f)) ?? freeFightFamiliar(options);
};
var dropsValueFunction = drops => drops instanceof Map ? sum(_toConsumableArray(drops.entries()), _ref => {
  var _ref2 = _slicedToArray(_ref, 2),
    item = _ref2[0],
    quantity = _ref2[1];
  return quantity * garboValue(item);
}) : garboValue.apply(void 0, _toConsumableArray(drops));
createRiderMode("rider", {
  dropsValueFunction
});
function ensureRider() {
  var result = pickRider("rider");
  if (!result) kolmafia.abort("Failed to make sensible bjorn decision!");
  return result;
}
function taskOutfit(_ref3) {
  var wandererType = _ref3.wandererType,
    isFree = _ref3.isFree;
  var location = wandererType instanceof kolmafia.Location ? wandererType : wanderer().getTarget(wandererType).location;
  for (var _len2 = arguments.length, outfits = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
    outfits[_key2 - 1] = arguments[_key2];
  }
  var mergedOutfits = mergeSpecs.apply(void 0, outfits);
  var outfit = Outfit.from(mergedOutfits, new Error("Failed to build outfits"));
  var familiar = chooseFamiliar({
    location,
    allowEquipment: !("famequip" in mergedOutfits)
  });
  outfit.equip(familiar);
  var famEquipByPreference = [equipmentFamiliars.get(familiar), $item`tiny stillsuit`, $item`amulet coin`].filter(item => item !== undefined);
  outfit.equip(famEquipByPreference, $slot`familiar`);
  var weapon = mergeSpecs(ifHave("weapon", $item`June cleaver`), ifHave("weapon", $item`Fourth of May Cosplay Saber`));
  outfit.equip(weapon);
  var offhand = mergeSpecs(ifHave("offhand", $item`Drunkula's wineglass`, kolmafia.myInebriety() > kolmafia.inebrietyLimit()), ifHave("offhand", $item`cursed magnifying glass`, !isFree && get$1("_voidFreeFights") < 5 && get$1("cursedMagnifyingGlassCount") < 13), ifHave("offhand", $item`carnivorous potted plant`, !isFree), ifHave("offhand", $item`June cleaver`, !outfit.haveEquipped($item`June cleaver`) && outfit.canEquip($item`June cleaver`)));
  outfit.equip(offhand);
  var back = mergeSpecs(ifHave("back", $item`protonic accelerator pack`, get$1("questPAGhost") === "unstarted" && get$1("nextParanormalActivity") <= kolmafia.totalTurnsPlayed() && sober()), ifHave("back", $item`Buddy Bjorn`));
  outfit.equip(back);
  var pants = mergeSpecs(ifHave("pants", $item`designer sweatpants`, 25 * get$1("_sweatOutSomeBoozeUsed") + get$1("sweat") < 75), ifHave("pants", $item`Pantsgiving`, get$1("_pantsgivingCount") < 50 || get$1("_pantsgivingFullness") < 2 && getRemainingStomach() === 0), ifHave("pants", $item`tearaway pants`, kolmafia.getMonsters(location).some(_ref4 => {
    var phylum = _ref4.phylum;
    return phylum === $phylum`plant`;
  })));
  outfit.equip(pants);
  if (!outfit.haveEquipped($item`Buddy Bjorn`)) outfit.equip(ifHave("hat", $item`Crown of Thrones`));
  var _iterator = _createForOfIteratorHelper(getBestAccessories(location, isFree)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _step.value,
        item = _step$value.item,
        value = _step$value.value;
      if (value === Infinity) outfit.equip(item);else outfit.addBonus(item, value);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (outfit.haveEquipped($item`Buddy Bjorn`)) {
    outfit.bjornify(ensureRider().familiar);
  } else if (outfit.haveEquipped($item`Crown of Thrones`)) {
    outfit.enthrone(ensureRider().familiar);
  }
  if ($familiars`Peace Turkey, Temporal Riftlet, Reagnimated Gnome`.includes(outfit.familiar)) {
    outfit.modifier.push("1 Familiar Weight");
  }
  return outfit;
}
var equipmentFamiliars = new Map([[$familiar`Reagnimated Gnome`, $item`gnomish housemaid's kgnee`], [$familiar`Shorter-Order Cook`, $item`blue plate`], [$familiar`Stocking Mimic`, $item`bag of many confections`], [$familiar`Skeleton of Crimbo Past`, $item`small peppermint-flavored sugar walking crook`]]);
function luckyGoldRing() {
  // Volcoino has a low drop rate which isn't accounted for here
  // Overestimating until it drops is probably fine, don't @ me
  var dropValues = [100].concat(_toConsumableArray([kolmafia.itemAmount($item`hobo nickel`) > 0 ? 100 : 0,
  // This should be closeted
  kolmafia.itemAmount($item`sand dollar`) > 0 ? garboValue($item`sand dollar`) : 0,
  // This should be closeted
  kolmafia.itemAmount($item`Freddy Kruegerand`) > 0 ? garboValue($item`Freddy Kruegerand`) : 0].concat(_toConsumableArray(lgrCurrencies().map(item => item === $item`0` ? _callSpread(garboValue, void 0, _toConsumableArray($items`0, 1`)) : garboValue(item)))).filter(value => value > 0)));

  // Items drop every ~10 turns
  return sumNumbers(dropValues) / dropValues.length / 10;
}
var accessories = [{
  item: $item`mafia thumb ring`,
  valueFunction: _ref5 => {
    var isFree = _ref5.isFree;
    return !isFree ? (1 / 0.96 - 1) * get$1("valueOfAdventure") : 0;
  }
}, {
  item: $item`lucky gold ring`,
  valueFunction: luckyGoldRing
}, {
  item: $item`Mr. Screege's spectacles`,
  valueFunction: () => 180
}, {
  item: $item`Mr. Cheeng's spectacles`,
  valueFunction: () => 220
}, {
  item: $item`Everfull Dart Holster`,
  valueFunction: _ref6 => {
    var location = _ref6.location,
      isFree = _ref6.isFree;
    return sober() && !isFree && isCrimboZone(location) && !have$a($effect`Everything Looks Red`) ? Infinity : 0;
  }
}];
function getBestAccessories(location, isFree) {
  return accessories.filter(_ref7 => {
    var item = _ref7.item;
    return have$a(item) && kolmafia.canEquip(item);
  }).map(_ref8 => {
    var item = _ref8.item,
      valueFunction = _ref8.valueFunction;
    return {
      item,
      value: valueFunction({
        location,
        isFree
      })
    };
  }).sort((_ref9, _ref0) => {
    var a = _ref9.value;
    var b = _ref0.value;
    return b - a;
  }).splice(0, 3);
}

var digitizes = get$1("_sourceTerminalDigitizeMonsterCount");
var GLOBAL_QUEST = {
  name: "Merry Crimbo!",
  tasks: [{
    name: "June Cleaver",
    ready: () => have$a($item`June cleaver`) && get$1("_juneCleaverFightsLeft") === 0,
    do: kolmafia.myInebriety() <= kolmafia.inebrietyLimit() ? $location`Noob Cave` : $location`Drunken Stupor`,
    outfit: {
      weapon: $item`June cleaver`
    },
    completed: () => get$1("_juneCleaverFightsLeft") > 0,
    sobriety: "either",
    combat: new CrimboStrategy(() => Macro.abort())
  }, {
    name: "Proton Ghost",
    ready: () => have$a($item`protonic accelerator pack`) && get$1("questPAGhost") !== "unstarted" && !!get$1("ghostLocation"),
    do: () => {
      var location = get$1("ghostLocation");
      if (location) {
        return location;
      } else {
        throw "Could not determine Proton Ghost location!";
      }
    },
    outfit: () => taskOutfit({
      wandererType: get$1("ghostLocation") ?? $location.none,
      isFree: true
    }, {
      back: $item`protonic accelerator pack`,
      avoid: get$1("ghostLocation") === $location`The Icy Peak` ? $items`Great Wolf's beastly trousers` : []
    }),
    completed: () => get$1("questPAGhost") === "unstarted",
    combat: new CrimboStrategy(() => Macro.trySkill($skill`Sing Along`).trySkill($skill`Shoot Ghost`).trySkill($skill`Shoot Ghost`).trySkill($skill`Shoot Ghost`).trySkill($skill`Trap Ghost`)),
    sobriety: "sober"
  }, {
    name: "Grey You Attack Skill",
    completed: () => have$a($skill`Nantlers`) || have$a($skill`Nanoshock`) || have$a($skill`Audioclasm`),
    do: $location`The Haunted Storage Room`,
    ready: () => kolmafia.myClass() === $class`Grey Goo` && kolmafia.canAdventure($location`The Haunted Storage Room`),
    combat: new CrimboStrategy(() => Macro.attack().repeat()),
    sobriety: "sober"
  }, {
    name: "Vote Wanderer",
    ready: () => have$a($item`"I Voted!" sticker`) && kolmafia.totalTurnsPlayed() % 11 === 1 && get$1("lastVoteMonsterTurn") < kolmafia.totalTurnsPlayed() && get$1("_voteFreeFights") < 3,
    do: () => wanderer().getTarget("wanderer").location,
    outfit: () => taskOutfit({
      wandererType: "wanderer",
      isFree: true
    }, {
      acc3: $item`"I Voted!" sticker`
    }),
    choices: () => wanderer().getChoices("wanderer"),
    completed: () => get$1("lastVoteMonsterTurn") === kolmafia.totalTurnsPlayed(),
    combat: new CrimboStrategy(() => Macro.redigitize().standardCombat()),
    sobriety: "either"
  }, {
    name: "Digitize Wanderer",
    ready: () => get("Digitize") <= 0,
    outfit: () => {
      var _get;
      return taskOutfit({
        wandererType: "wanderer",
        isFree: (_get = get$1("_sourceTerminalDigitizeMonster")) === null || _get === void 0 ? void 0 : _get.attributes.includes("FREE")
      });
    },
    completed: () => get$1("_sourceTerminalDigitizeMonsterCount") !== digitizes,
    do: () => wanderer().getTarget("wanderer").location,
    post: () => digitizes = get$1("_sourceTerminalDigitizeMonsterCount"),
    choices: () => wanderer().getChoices("wanderer"),
    combat: new CrimboStrategy(() => Macro.redigitize().standardCombat()),
    sobriety: "either"
  }, {
    name: "Void Monster",
    ready: () => have$a($item`cursed magnifying glass`) && get$1("cursedMagnifyingGlassCount") === 13,
    completed: () => get$1("_voidFreeFights") >= 5,
    outfit: () => taskOutfit({
      wandererType: "wanderer",
      isFree: true
    }, {
      offhand: $item`cursed magnifying glass`
    }),
    do: () => wanderer().getTarget("wanderer").location,
    choices: () => wanderer().getChoices("wanderer"),
    sobriety: "sober",
    combat: new CrimboStrategy(() => Macro.standardCombat())
  }, {
    name: "Sausage Goblin",
    ready: () => have$a($item`Kramco Sausage-o-Matic™`) && getKramcoWandererChance() >= 1,
    completed: () => getKramcoWandererChance() < 1,
    outfit: () => taskOutfit({
      wandererType: "wanderer",
      isFree: true
    }, sober() ? {
      offhand: $item`Kramco Sausage-o-Matic™`
    } : {
      offhand: $item`Drunkula's wineglass`,
      familiar: $familiar`Left-Hand Man`,
      famequip: $item`Kramco Sausage-o-Matic™`
    }),
    do: () => wanderer().getTarget("wanderer").location,
    choices: () => wanderer().getChoices("wanderer"),
    sobriety: () => have$a($familiar`Left-Hand Man`) ? "either" : "sober",
    combat: new CrimboStrategy(() => Macro.standardCombat())
  }]
};

var GRID_SIZE = 1333;
var GRID_CENTRE = 666;
var ROOM_CODE_COUNT = 26 * 26 * 26;
var UPDATE_OVERLAP = 50;
var ELEMENTS = ["", "physical", "hot", "cold", "stench", "spooky", "sleaze"];

// [grid index, element | exits << 3, code, POI prototype, POI title, guard tower, POI image]

// tower grid index -> [the tower outside it, open]

var words = null;
var towers = {};
var protos = {};
var spent = new Set();
var towersUsed = new Set();
var seq = 0;
var rows = new Map();
var rooms = null;
var monstersByLetter = null;
function pageVar(page, name) {
  var match = page.match(new RegExp(`^var ${name} = (.+?);\\s*(?://|$)`, "m"));
  return match ? JSON.parse(match[1]) : null;
}
function fetchUpdates(since) {
  for (var more = true; more;) {
    var updates = JSON.parse(kolmafia.visitUrl(`crimbo26.php?action=updates&since=${since}&mine=1`, false));
    var _iterator = _createForOfIteratorHelper(updates.rooms),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var row = _step.value;
        rows.set(row[0], row);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    Object.assign(protos, updates.protos);
    if (updates.towers) towers = updates.towers;
    if (updates.spent) spent = new Set(updates.spent);
    if (updates.towersused) towersUsed = new Set(updates.towersused);
    more = updates.more && updates.seq > since;
    since = updates.seq;
    seq = Math.max(seq, updates.seq);
  }
  rooms = null;
}
function refreshLabyrinth() {
  if (words) {
    fetchUpdates(Math.max(0, seq - UPDATE_OVERLAP));
    return;
  }
  var page = kolmafia.visitUrl("crimbo26.php", false);
  var live = pageVar(page, "LIVE");
  words = pageVar(page, "WORDS");
  if (!words || !live) throw new Error("Could not read the Hell Labyrinth map");
  towers = live.towers ?? {};
  Object.assign(protos, live.protos);
  fetchUpdates(0);
}

// A room is locked while any guard tower on its chain, innermost first, is closed.
function isLocked(gate) {
  for (var hops = 0; gate && hops < 100; hops++) {
    var tower = towers[gate];
    if (!tower) return false;
    if (!tower[1]) return true;
    gate = tower[0];
  }
  return false;
}
function toRoom(row, zoneWords) {
  var element = ELEMENTS[row[1] & 7];
  var code = row[2];
  if (!element || code >= ROOM_CODE_COUNT) return null;
  var letters = [Math.floor(code / 676), Math.floor(code / 26) % 26, code % 26];
  var lists = [zoneWords[`${element}_1`], zoneWords[`${element}_2`], zoneWords.all_3];
  var parts = letters.map((letter, index) => {
    var _lists$index;
    return ((_lists$index = lists[index]) === null || _lists$index === void 0 ? void 0 : _lists$index[letter]) ?? "";
  });
  if (parts.some(part => !part)) return null;
  return {
    index: row[0],
    x: row[0] % GRID_SIZE - GRID_CENTRE,
    y: Math.floor(row[0] / GRID_SIZE) - GRID_CENTRE,
    letters: letters.map(letter => String.fromCharCode(97 + letter)).join(""),
    name: `The ${parts.map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ")}`,
    element,
    gate: row[5],
    proto: row[3]
  };
}

/**
 * @returns The open rooms with a valid zone that no closed guard tower locks.
 */
function openRooms() {
  if (!words) refreshLabyrinth();
  var zoneWords = words ?? {};
  rooms ?? (rooms = _toConsumableArray(rows.values()).map(row => toRoom(row, zoneWords)).filter(room => room !== null && !isLocked(room.gate)));
  return rooms;
}

/**
 * @returns Whether the room is in an elemental region, which costs HP every combat round.
 */
function isElementalRoom(room) {
  return room.element !== "physical";
}
function roomDistance(room) {
  return Math.hypot(room.x, room.y);
}

// Zones farther from the start are better, e.g. their monsters drop Hell gems more often.
function farthestRoom(candidates) {
  return candidates.length ? maxBy(candidates, roomDistance) : null;
}

/**
 * @param letters The zone's three letters, e.g. "fxw" for The Fiendish X-Ray Windmill.
 * @param element Only rooms of this element, e.g. "physical"; any element when absent.
 * @returns The open room with those letters farthest from the start.
 */
function roomWithLetters(letters, element) {
  var room = farthestRoom(openRooms().filter(room => room.letters === letters && (!element || room.element === element)));
  if (!room) {
    throw new Error(`No open, unlocked ${element ? `${element} ` : ""}Hell Labyrinth zone with the letters ${letters}`);
  }
  return room;
}

/**
 * @returns The 26 labyrinth monsters by their zone letter.
 */
function labyrinthMonsters() {
  monstersByLetter ?? (monstersByLetter = new Map(kolmafia.getMonsters($location`Endless Hell Labyrinth`).flatMap(monster => {
    var _exec;
    var letter = (_exec = /^hellmob([a-z])\.gif$/.exec(monster.image)) === null || _exec === void 0 ? void 0 : _exec[1];
    return letter ? [[letter, monster]] : [];
  })));
  return monstersByLetter;
}
function roomMonsters(room) {
  var monsters = labyrinthMonsters();
  return _toConsumableArray(room.letters).flatMap(letter => monsters.get(letter) ?? []);
}

/**
 * @param kind The POI prototype's key, e.g. "trial" for a pile of gems.
 * @returns The unlocked POIs of that kind this player can still use.
 */
function availablePois(kind) {
  return openRooms().filter(room => {
    var _protos$room$proto;
    return ((_protos$room$proto = protos[room.proto]) === null || _protos$room$proto === void 0 ? void 0 : _protos$room$proto.k) === kind && !spent.has(room.index);
  });
}

/**
 * @returns The guard towers this player can still fight: standing, unlocked and not fought out.
 */
function availableTowers() {
  return availablePois("guardtower").filter(room => {
    var _towers$room$index;
    return ((_towers$room$index = towers[room.index]) === null || _towers$room$index === void 0 ? void 0 : _towers$room$index[1]) === 0 && !towersUsed.has(room.index);
  });
}
function adventureIn(room) {
  var turns = kolmafia.myTurncount();
  var page = kolmafia.visitUrl(`crimbo26.php?action=adventure&pos=${room.x},${room.y}`, false);
  if (kolmafia.handlingChoice()) kolmafia.runChoice(-1);
  // a fight the autoattack already won leaves no round and, when free, no turn
  else if (kolmafia.currentRound() === 0 && !page.includes("MONSTERID") && kolmafia.myTurncount() === turns) {
    throw new Error(`Could not adventure in ${room.name} at ${room.x}, ${room.y}`);
  }
}

/**
 * Opens a room's POI choice.
 * @returns The POI's page and its choice's options, empty when no choice opened.
 */
function visitPoi(room) {
  var page = kolmafia.visitUrl(`crimbo26.php?action=poi&pos=${room.x},${room.y}`, false);
  return {
    page,
    options: kolmafia.handlingChoice() ? kolmafia.availableChoiceOptions() : {}
  };
}
function leavePoi() {
  kolmafia.visitUrl("crimbo26.php?action=leave", false);
}

var MAX_FACTOIDS = 3;
var LOCKET = $item`combat lover's locket`;
var inElement = room => !args.element || room.element === args.element;
var hellRoom = null;
function areaRoom() {
  hellRoom ?? (hellRoom = roomWithLetters((args.poi ?? "").toLowerCase(), args.element));
  return hellRoom;
}
var ADVENTURE = {
  done: () => false,
  room: areaRoom,
  adventure: () => adventureIn(areaRoom())
};

// KoLmafia doesn't cache a monster missing from your Manuel, so every uncached lookup is a page request.
var factoidCounts = new Map();
function factoids(monster) {
  var count = factoidCounts.get(monster);
  if (count === undefined) {
    count = kolmafia.monsterFactoidsAvailable(monster, false);
    factoidCounts.set(monster, count);
  }
  return count;
}
var factoidRoom = null;
var factoidLetters = "";
var factoidRooms = null;
// The room with the most monsters still missing factoids, staying put on a tie.
function chooseFactoidRoom() {
  var letters = _toConsumableArray(labyrinthMonsters()).filter(_ref => {
    var _ref2 = _slicedToArray(_ref, 2),
      monster = _ref2[1];
    return factoids(monster) < MAX_FACTOIDS;
  }).map(_ref3 => {
    var _ref4 = _slicedToArray(_ref3, 1),
      letter = _ref4[0];
    return letter;
  }).join("");
  var rooms = openRooms();
  if (letters === factoidLetters && rooms === factoidRooms) return factoidRoom;
  factoidLetters = letters;
  factoidRooms = rooms;
  var scored = rooms.filter(inElement).map(room => ({
    room,
    score: _toConsumableArray(room.letters).filter(letter => letters.includes(letter)).length
  }));
  var top = scored.reduce((best, _ref5) => {
    var score = _ref5.score;
    return Math.max(best, score);
  }, 0);
  var best = scored.filter(_ref6 => {
    var score = _ref6.score;
    return top && score === top;
  }).map(_ref7 => {
    var room = _ref7.room;
    return room;
  });
  factoidRoom = best.find(_ref8 => {
    var index = _ref8.index;
    return index === (factoidRoom === null || factoidRoom === void 0 ? void 0 : factoidRoom.index);
  }) ?? farthestRoom(best);
  return factoidRoom;
}

// The locket's monster list can't be read once its reminisces are spent, so then none count as known.
var locketKnown = null;
var locketFought = new Set();
function needsLocket(monster) {
  if (!have$4()) return false;
  locketKnown ?? (locketKnown = new Set(reminiscesLeft() > 0 ? unlockedLocketMonsters() : []));
  return !locketKnown.has(monster) && !locketFought.has(monster);
}
var FACTOIDS = {
  done: () => !chooseFactoidRoom(),
  room: chooseFactoidRoom,
  adventure: () => {
    var room = chooseFactoidRoom();
    if (room) adventureIn(room);
  },
  outfit: () => {
    var room = chooseFactoidRoom();
    return room && roomMonsters(room).some(needsLocket) ? {
      equip: [LOCKET]
    } : {};
  },
  post: () => {
    var monster = kolmafia.lastMonster();
    if (factoidCounts.has(monster)) {
      factoidCounts.set(monster, kolmafia.monsterFactoidsAvailable(monster, false));
    }
    if (kolmafia.haveEquipped(LOCKET)) locketFought.add(monster);
  }
};
var finishedTowers = new Set();
var towerRoom = null;
function chooseTower() {
  var towers = availableTowers().filter(room => inElement(room) && !finishedTowers.has(room.index));
  towerRoom = towers.find(_ref9 => {
    var index = _ref9.index;
    return index === (towerRoom === null || towerRoom === void 0 ? void 0 : towerRoom.index);
  }) ?? farthestRoom(towers);
  return towerRoom;
}
var TOWERS = {
  done: () => !chooseTower(),
  room: chooseTower,
  adventure: () => {
    var tower = chooseTower();
    if (!tower) return;
    var _visitPoi = visitPoi(tower),
      options = _visitPoi.options;
    var fight = Object.entries(options).find(_ref0 => {
      var _ref1 = _slicedToArray(_ref0, 2),
        text = _ref1[1];
      return /attack|fight/i.test(text);
    });
    if (fight) {
      kolmafia.runChoice(Number(fight[0]));
      return;
    }
    printh(`No fight option at the guard tower in ${tower.name} (${tower.x}, ${tower.y}): ${JSON.stringify(options)}`);
    finishedTowers.add(tower.index);
  },
  post: () => {
    leavePoi();
    refreshLabyrinth();
  }
};
var PILE_GEMS = new Map([["hot", $item`Hell ruby`], ["cold", $item`Hell sapphire`], ["stench", $item`Hell emerald`], ["spooky", $item`Hell hematite`], ["sleaze", $item`Hell amethyst`]]);
// The spreadsheet's piles need about 1 resistance per 15 squares from the start; a visit shows a pile's own requirement.
var PILE_DISTANCE_PER_RESISTANCE = 15;
var pileRequirements = new Map();
var unreachablePiles = new Set();
function resistanceModifier(element) {
  return `${element.charAt(0).toUpperCase()}${element.slice(1)} Resistance`;
}
function pileRequirement(pile) {
  return pileRequirements.get(pile.index) ?? Math.ceil(roomDistance(pile) / PILE_DISTANCE_PER_RESISTANCE);
}
function gemPiles(element) {
  return availablePois("trial").filter(room => room.element === element && inElement(room) && !unreachablePiles.has(room.index));
}

// The elemental gem you have fewest of, among those with a pile left in reach.
function pileGem() {
  var gems = _toConsumableArray(PILE_GEMS).filter(_ref10 => {
    var _ref11 = _slicedToArray(_ref10, 1),
      element = _ref11[0];
    return gemPiles(element).length > 0;
  }).map(_ref12 => {
    var _ref13 = _slicedToArray(_ref12, 2),
      element = _ref13[0],
      gem = _ref13[1];
    return {
      element,
      gem
    };
  });
  return gems.length ? maxBy(gems, _ref14 => {
    var gem = _ref14.gem;
    return kolmafia.availableAmount(gem);
  }, true) : null;
}
var EQUIPMENT_FAMILIARS = $familiars`Disembodied Hand, Left-Hand Man`;
var resistanceSwitches = new Map();
function resistanceFamiliarSwitches(modifier) {
  var switches = resistanceSwitches.get(modifier);
  if (!switches) {
    switches = kolmafia.Familiar.all().filter(familiar => have$a(familiar) && (EQUIPMENT_FAMILIARS.includes(familiar) || kolmafia.numericModifier(familiar, modifier, kolmafia.familiarWeight(familiar) + kolmafia.weightAdjustment(), $item.none) > 0)).map(familiar => `+switch ${familiar}`);
    resistanceSwitches.set(modifier, switches);
  }
  return switches;
}

// The resistance a pile's page asks for, if it names one.
function requiredResistance(page) {
  var text = page.replace(/<[^>]*>/g, " ");
  var match = /(\d+)[^\d.]{0,40}resist/i.exec(text) ?? /resist[^\d.]{0,40}?(\d+)/i.exec(text);
  return match ? Number(match[1]) : null;
}
var pileVisit = null;
var PILES = {
  done: () => !pileGem(),
  room: () => null,
  noncombat: true,
  ownOutfit: () => {
    var target = pileGem();
    if (!target) return {};
    var modifier = resistanceModifier(target.element);
    return {
      modifier: [modifier].concat(_toConsumableArray(resistanceFamiliarSwitches(modifier)))
    };
  },
  adventure: () => {
    var target = pileGem();
    if (!target) return;
    var element = target.element,
      gem = target.gem;
    var resistance = kolmafia.numericModifier(resistanceModifier(element));
    var piles = gemPiles(element);
    var pile = farthestRoom(piles.filter(room => pileRequirement(room) <= resistance));
    if (!pile) {
      printh(`No ${element} gem pile is in reach of ${resistance} ${resistanceModifier(element)}`);
      var _iterator = _createForOfIteratorHelper(piles),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var room = _step.value;
          unreachablePiles.add(room.index);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return;
    }
    var _visitPoi2 = visitPoi(pile),
      page = _visitPoi2.page,
      options = _visitPoi2.options;
    var required = requiredResistance(page);
    if (required !== null) {
      pileRequirements.set(pile.index, required);
      if (required > resistance) return;
    }
    var take = Object.entries(options).find(_ref15 => {
      var _ref16 = _slicedToArray(_ref15, 2),
        label = _ref16[1];
      return /pick them up/i.test(label);
    });
    if (!take) {
      printh(`No gem option at the pile in ${pile.name} (${pile.x}, ${pile.y}): ${JSON.stringify(options)}`);
      unreachablePiles.add(pile.index);
      return;
    }
    pileVisit = {
      pile,
      gem,
      amount: kolmafia.availableAmount(gem),
      resistance
    };
    kolmafia.runChoice(Number(take[0]));
  },
  post: () => {
    if (pileVisit && kolmafia.availableAmount(pileVisit.gem) <= pileVisit.amount) {
      pileRequirements.set(pileVisit.pile.index, pileVisit.resistance + 1);
    }
    pileVisit = null;
    leavePoi();
    refreshLabyrinth();
  }
};

// The farthest unspent POI of a kind, taken with its option that costs a turn.
function poiActivity(kind, ownOutfit) {
  var finished = new Set();
  var choose = () => farthestRoom(availablePois(kind).filter(room => inElement(room) && !finished.has(room.index)));
  return {
    done: () => !choose(),
    room: () => null,
    noncombat: true,
    ownOutfit,
    adventure: () => {
      var poi = choose();
      if (!poi) return;
      var _visitPoi3 = visitPoi(poi),
        options = _visitPoi3.options;
      // POI actions show their turn cost, e.g. "Pick them Up (1)" or "Mine the Vein (1 Adventure)"
      var take = Object.entries(options).find(_ref17 => {
        var _ref18 = _slicedToArray(_ref17, 2),
          label = _ref18[1];
        return /\(1(?: Adventure)?\)$/i.test(label);
      });
      if (take) {
        kolmafia.runChoice(Number(take[0]));
        return;
      }
      printh(`No ${kind} option in ${poi.name} (${poi.x}, ${poi.y}): ${JSON.stringify(options)}`);
      finished.add(poi.index);
    },
    post: () => {
      leavePoi();
      refreshLabyrinth();
    }
  };
}
var MEAT = poiActivity("meat");
var VEIN_PICKAXES = $items`7-Foot Dwarven mattock, Mer-kin digpick, dwarvish war mattock`;
var UNTESTED_PICKAXES = $items`cyber-mattock, high-energy mining laser, high-temperature mining drill, battery-powered drill`;
var HAND = $familiar`Disembodied Hand`;
var VEIN = poiActivity("vein", () => _objectSpread2(_objectSpread2({}, have$a(HAND) ? {
  familiar: HAND
} : {}), {}, {
  bonuses: new Map([].concat(_toConsumableArray(VEIN_PICKAXES.map(pickaxe => [pickaxe, 200])), _toConsumableArray(UNTESTED_PICKAXES.map(pickaxe => [pickaxe, 100]))))
}));
var ACTIVITIES = {
  adventure: ADVENTURE,
  factoids: FACTOIDS,
  towers: TOWERS,
  piles: PILES,
  meat: MEAT,
  vein: VEIN
};
var activity = () => ACTIVITIES[args.mode] ?? ADVENTURE;
var hellOutfit = () => {
  var _activity$outfit, _activity;
  return ((_activity$outfit = (_activity = activity()).outfit) === null || _activity$outfit === void 0 ? void 0 : _activity$outfit.call(_activity)) ?? {};
};
var isElemental = () => {
  var room = activity().room();
  return room !== null && isElementalRoom(room);
};
function freeKillTask(fragment, action) {
  var source = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  return _objectSpread2(_objectSpread2({
    name: `${action}`,
    do: () => activity().adventure(),
    post: () => {
      var _activity$post, _activity2;
      return (_activity$post = (_activity2 = activity()).post) === null || _activity$post === void 0 ? void 0 : _activity$post.call(_activity2);
    },
    sobriety: "sober",
    outfit: () => taskOutfit({
      isFree: true,
      wandererType: getLocation()
    }, source, hellOutfit()),
    combat: new CrimboStrategy(() => Macro.crimboKillWith(action, isElemental()))
  }, fragment), {}, {
    completed: () => activity().noncombat || activity().done() || fragment.completed()
  });
}

// function freeRunTask(
//   fragment: Omit<CrimboTask, "do" | "sobriety" | "name" | "outfit" | "combat">,
//   action: Item | Skill,
//   source: OutfitSpec = {},
// ): CrimboTask {
//   return {
//     name: `${action}`,
//     do: () => getLocation(),
//     sobriety: "sober",
//     outfit: () => islandOutfit("freerun", source),
//     combat: new CrimboStrategy(() => Macro.crimboRunWith(action, isElemental())),
//     ...fragment,
//   };
// }

// const NC_FORCERS = [
//       {
//       name: "Clara's Bell",
//       completed: () => get("_claraBellUsed"),
//       ready: () => have($item`Clara's bell`),
//       do: () => use($item`Clara's bell`),
//       sobriety: "either",
//     },
//     {
//       name: "Pillkeeper",
//       completed: () => get("_freePillKeeperUsed"),
//       ready: () => have($item`Eight Days a Week Pill Keeper`),
//       do: () => cliExecute("pillkeeper noncombat"),
//       sobriety: "either",
//     },
//     {
//       name: "Fiesta Exit",
//       completed: () => CinchoDeMayo.currentCinch() < 60,
//       ready: () => CinchoDeMayo.have(),
//       do: () => useSkill($skill`Cincho: Fiesta Exit`),
//       sobriety: "either",
//     },
//     {
//       name: "Apriling Tuba",
//       completed: () => !AprilingBandHelmet.canPlay("Apriling band tuba"),
//       do: () => AprilingBandHelmet.play("Apriling band tuba"),
//       sobriety: "either",
//     },
// ];

var HELL_QUEST = {
  name: "Crimbo26",
  tasks: [
  // {
  //   name: "Forced Noncombat",
  //   completed: () => !get("noncombatForcerActive"),
  //   do: () => getLocation(),
  //   sobriety: "either",
  //   outfit: () => ({
  //     ...(myInebriety() > inebrietyLimit()
  //       ? { offhand: $item`Drunkula's wineglass` }
  //       : {}),
  //   }),
  // },
  // Timer Free Kills
  freeKillTask({
    completed: () => have$a($effect`Everything Looks Yellow`),
    ready: () => have$a($item`Jurassic Parka`) && have$a($skill`Torso Awareness`)
  }, $skill`Spit jurassic acid`, {
    shirt: $item`Jurassic Parka`,
    modes: {
      parka: "dilophosaur"
    }
  }), freeKillTask({
    completed: () => have$a($effect`Everything Looks Red`),
    ready: () => have$a($skill`Free-For-All`)
  }, $skill`Free-For-All`),
  // Timer Free Runs
  // freeRunTask(
  //   {
  //     ready: () => AsdonMartin.installed(),
  //     prepare: () => AsdonMartin.fillTo(50),
  //     completed: () => true,
  //     // getBanishedMonsters().has($skill`Asdon Martin: Spring-Loaded Front Bumper`),
  //   },
  //   $skill`Asdon Martin: Spring-Loaded Front Bumper`,
  // ),
  // freeRunTask(
  //   {
  //     ready: () => have($item`spring shoes`),
  //     completed: () => have($effect`Everything Looks Green`),
  //   },
  //   $skill`Spring Away`,
  //   { acc1: $item`spring shoes` },
  // ),
  // freeRunTask(
  //   {
  //     completed: () => get("cosmicBowlingBallReturnCombats") >= 1,
  //     ready: () => get("hasCosmicBowlingBall"),
  //   },
  //   $skill`Bowl a Curveball`,
  // ),
  // NC Forcers
  //...NC_FORCERS,
  // Free Kills
  freeKillTask({
    completed: () => get$1("shockingLickCharges") === 0
  }, $skill`Shocking Lick`), freeKillTask({
    completed: () => get$1("_firedJokestersGun"),
    ready: () => have$a($item`The Jokester's gun`)
  }, $skill`Fire the Jokester's Gun`, {
    weapon: $item`The Jokester's gun`
  }), freeKillTask({
    completed: () => get$1("_shatteringPunchUsed") >= 3,
    ready: () => have$a($skill`Shattering Punch`)
  }, $skill`Shattering Punch`), freeKillTask({
    completed: () => get$1("_gingerbreadMobHitUsed"),
    ready: () => have$a($skill`Gingerbread Mob Hit`)
  }, $skill`Gingerbread Mob Hit`), freeKillTask({
    completed: () => get$1("_shadowBricksUsed") >= 13,
    ready: () => kolmafia.mallPrice($item`shadow brick`) < get$1("valueOfAdventure"),
    acquire: [{
      item: $item`shadow brick`
    }]
  }, $item`shadow brick`), freeKillTask({
    completed: () => get$1("_usedReplicaBatoomerang") >= 3,
    ready: () => have$a($item`replica bat-oomerang`)
  }, $item`replica bat-oomerang`), freeKillTask({
    completed: () => get$1("_chestXRayUsed") >= 3,
    ready: () => have$a($item`Lil' Doctor™ bag`)
  }, $skill`Chest X-Ray`, {
    acc1: $item`Lil' Doctor™ bag`
  }), freeKillTask({
    completed: () => get$1("_assertYourAuthorityCast") >= 3,
    ready: () => $items`Sheriff moustache, Sheriff badge, Sheriff pistol`.every(it => have$a(it))
  }, $skill`Assert your Authority`, {
    weapon: $item`Sheriff pistol`,
    acc1: $item`Sheriff badge`,
    acc2: $item`Sheriff moustache`
  }),
  // Free Runs
  // freeRunTask(
  //   {
  //     completed: () => get("_feelHatredUsed") >= 3,
  //     ready: () => have($skill`Emotionally Chipped`),
  //   },
  //   $skill`Feel Hatred`,
  // ),
  // freeRunTask(
  //   {
  //     completed: () => get("_snokebombUsed") >= 3,
  //     ready: () => have($skill`Snokebomb`),
  //   },
  //   $skill`Snokebomb`,
  // ),
  // freeRunTask(
  //   {
  //     completed: () => get("_reflexHammerUsed") >= 3,
  //     ready: () => have($item`Lil' Doctor™ bag`),
  //   },
  //   $skill`Reflex Hammer`,
  //   { acc1: $item`Lil' Doctor™ bag` },
  // ),
  // Regular Attack
  {
    name: "Hell Adventuring",
    completed: () => kolmafia.myAdventures() === 0 || activity().done(),
    do: () => activity().adventure(),
    post: () => {
      var _activity$post2, _activity3;
      return (_activity$post2 = (_activity3 = activity()).post) === null || _activity$post2 === void 0 ? void 0 : _activity$post2.call(_activity3);
    },
    combat: new CrimboStrategy(() => Macro.crimboCombat(isElemental())),
    outfit: () => {
      var _activity$ownOutfit, _activity4;
      return ((_activity$ownOutfit = (_activity4 = activity()).ownOutfit) === null || _activity$ownOutfit === void 0 ? void 0 : _activity$ownOutfit.call(_activity4)) ?? taskOutfit({
        isFree: false,
        wandererType: getLocation()
      }, hellOutfit());
    },
    sobriety: "either"
  }]
};

var poisons = $effects`Hardly Poisoned at All, A Little Bit Poisoned, Somewhat Poisoned, Really Quite Poisoned, Majorly Poisoned`;
var SETUP_QUEST = {
  name: "Setup",
  tasks: [{
    name: "Validate Location",
    completed: () => args.location.zone === "Crimbo26" || args.location.zone === "Override",
    do: () => kolmafia.abort(`${args.location} zone '${args.location.zone}' is not Crimbo26 or Override`),
    sobriety: "either",
    limit: {
      skip: 1
    }
  }, {
    name: "Beaten Up",
    completed: () => !have$a($effect`Beaten Up`),
    do: () => {
      if (["Poetic Justice", "Lost and Found"].includes(get$1("lastEncounter"))) {
        uneffect($effect`Beaten Up`);
      }
      if (have$a($effect`Beaten Up`)) {
        throw "Got beaten up for no discernable reason!";
      }
    },
    sobriety: "either"
  }, {
    name: "Disco Nap",
    ready: () => have$a($skill`Disco Nap`) && have$a($skill`Adventurer of Leisure`),
    completed: () => poisons.every(e => !have$a(e)),
    do: () => kolmafia.useSkill($skill`Disco Nap`),
    sobriety: "either"
  }, {
    name: "Antidote",
    completed: () => poisons.every(e => !have$a(e)),
    do: () => poisons.forEach(e => uneffect(e)),
    sobriety: "either"
  }, {
    name: "Recover",
    ready: () => have$a($skill`Cannelloni Cocoon`),
    completed: () => kolmafia.myHp() / kolmafia.myMaxhp() >= 0.75,
    do: () => {
      kolmafia.useSkill($skill`Cannelloni Cocoon`);
    },
    sobriety: "either"
  }, {
    name: "Recover Failed",
    completed: () => kolmafia.myHp() / kolmafia.myMaxhp() >= 0.5,
    do: () => {
      throw "Unable to heal above 50% HP, heal yourself!";
    },
    sobriety: "either"
  }, {
    name: "Recover MP",
    completed: () => kolmafia.myMp() >= Math.min(250, kolmafia.myMaxmp()),
    do: () => kolmafia.restoreMp(300),
    sobriety: "sober"
  }, {
    name: "Kgnee",
    completed: () => !have$a($familiar`Reagnimated Gnome`) || have$a($item`gnomish housemaid's kgnee`),
    do: () => {
      kolmafia.cliExecute("make 1 gnomish housemaid's kgnee");
    },
    outfit: {
      familiar: $familiar`Reagnimated Gnome`
    },
    sobriety: "sober"
  }, {
    name: "Decorations",
    completed: () => !args.shrub || !have$9() || get$1("_shrubDecorated"),
    do: () => {
      if (!have$a($item`box of old Crimbo decorations`)) kolmafia.useFamiliar($familiar`Crimbo Shrub`);
      decorate(kolmafia.myPrimestat().toString(), "Prismatic Damage", "Blocking", "Gifts");
    },
    sobriety: "either"
  }, {
    name: "MCD",
    completed: () => !kolmafia.currentMcd(),
    do: () => kolmafia.changeMcd(0),
    sobriety: "either"
  }, {
    name: "The Captain",
    completed: () => get$1("_mummeryMods").includes("Meat Drop"),
    ready: () => have$a($item`mumming trunk`) && $familiars`Reagnimated Gnome, Temporal Riftlet`.some(have$a),
    sobriety: "either",
    do: () => {
      var fam = $familiars`Reagnimated Gnome, Temporal Riftlet`.find(have$a);
      if (fam) {
        kolmafia.useFamiliar(fam);
        kolmafia.cliExecute("mummery meat");
      } else kolmafia.abort("Something went wrong with the mumming trunk");
    }
  }, {
    name: "Closet Sand Dollars",
    completed: () => kolmafia.itemAmount($item`sand dollar`) === 0,
    do: () => kolmafia.putCloset(kolmafia.itemAmount($item`sand dollar`), $item`sand dollar`),
    sobriety: "either"
  }, {
    name: "Closet Hobo Nickels",
    completed: () => kolmafia.itemAmount($item`hobo nickel`) === 0 || !have$a($familiar`Hobo Monkey`) && !have$a($item`hobo nickel`, 1000),
    do: () => kolmafia.putCloset(kolmafia.itemAmount($item`hobo nickel`), $item`hobo nickel`),
    sobriety: "either"
  }, {
    name: "Autumn-Aton",
    completed: () => currentlyIn() !== null,
    do: () => {
      sendTo($locations`Christmas Island, The Toxic Teacups, The Oasis, The Deep Dark Jungle, The Bubblin' Caldera, The Neverending Party, The Sleazy Back Alley`);
    },
    ready: () => available() && turnsForQuest() < kolmafia.myAdventures() + 10,
    sobriety: "either"
  }, {
    name: "Deft Pirate Hook",
    completed: () => have$a($item`deft pirate hook`),
    ready: () => canMake($item`deft pirate hook`),
    do: () => make($item`deft pirate hook`),
    sobriety: "either"
  }, {
    name: "Apriling Band",
    completed: () => have$a($effect`Apriling Band Patrol Beat`),
    ready: () => canChangeSong(),
    do: () => changeSong("Apriling Band Patrol Beat"),
    sobriety: "either"
  }, {
    name: "Boombox",
    completed: () => !have$7() || song() === "Food Vibrations" || songChangesLeft() === 0,
    do: () => setSong("Food Vibrations"),
    sobriety: "either"
  }, {
    name: "Futuristic Gear",
    completed: () => have$a($item`futuristic shirt`),
    ready: () => have$a($item`wardrobe-o-matic`) && kolmafia.myLevel() >= 20,
    do: () => kolmafia.use($item`wardrobe-o-matic`),
    sobriety: "either"
  }]
};

var turncount = kolmafia.myTurncount();
var completed = () => args.turns > 0 ? kolmafia.myTurncount() - turncount >= args.turns || kolmafia.myAdventures() === 0 : kolmafia.myAdventures() <= -args.turns;
var Tasks = getTasks([SETUP_QUEST, _objectSpread2(_objectSpread2({}, GLOBAL_QUEST), {}, {
  completed
}), _objectSpread2(_objectSpread2({}, HELL_QUEST), {}, {
  completed,
  ready: () => isCrimboZone(getLocation())
})]);

function main(command) {
  Args.fill(args, command);
  if (args.help) {
    Args.showHelp(args);
    return;
  }
  if (args.mode === "adventure" && !/^[a-z]{3}$/i.test(args.poi ?? "")) {
    throw new Error("mode=adventure needs poi, the three letters of a labyrinth zone (e.g. poi=fxw)");
  }
  if (args.mode === "factoids" && !monsterManuelAvailable()) {
    throw new Error("mode=factoids needs a Monster Manuel");
  }
  setDefaultMaximizeOptions({
    preventEquip: $items`familiar shackle`,
    preventSlot: $slots`crown-of-thrones, buddy-bjorn`
  });
  sinceKolmafiaRevision(29524); // Endless Hell Labyrinth monsters

  var targetTurns = args.turns > 0 && args.turns !== Infinity ? args.turns :
  // Add args.turns to adventures in case it's a negative input, harmless if it's 0
  // Multiply by 1.3 as a generous estimate of turngen from things like gnome and mafia ring
  Math.ceil((kolmafia.myAdventures() + (args.turns < 0 ? args.turns : 0)) * 1.3);
  prebuff(targetTurns);
  var engine = new CrimboEngine(Tasks, {
    default_task_options: {
      effects: defaultEffects()
    }
  });
  engine.print();
  var sessionStart = Session.current();
  try {
    engine.run();
  } finally {
    engine.destruct();
  }
  var sessionResults = Session.current().diff(sessionStart);
  printh(`SESSION RESULTS:`);
  var _iterator = _createForOfIteratorHelper(sessionResults.items.entries()),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        item = _step$value[0],
        count = _step$value[1];
      printh(`ITEM ${item} QTY ${count}`);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
}

exports.main = main;
