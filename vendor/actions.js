// @bun
// ../node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// ../node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => lazyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
// ../node_modules/@hatch/space-sdk/dist/server-contract.js
var ACTION_BRAND = "@hatch/space-sdk/action/v1";
var LEGACY_ACTION_BRAND = Symbol.for("@hatch/space-sdk/action");
function createDefineAction() {
  return function defineAction(spec) {
    return {
      __brand: ACTION_BRAND,
      request: spec.request,
      response: spec.response,
      ...spec.description !== undefined ? { description: spec.description } : {},
      ...spec.privileged !== undefined ? { privileged: spec.privileged } : {},
      handler: spec.handler
    };
  };
}
// ../node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

// ../node_modules/drizzle-orm/version.js
var version2 = "0.45.2";

// ../node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version2);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}

// ../node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../node_modules/drizzle-orm/utils.js
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};
function and(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" and ")),
    new StringChunk(")")
  ]);
}
function or(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" or ")),
    new StringChunk(")")
  ]);
}

// ../node_modules/drizzle-orm/sql/expressions/select.js
function desc(column) {
  return sql`${column} desc`;
}
// ../node_modules/@hatch/space-sdk/dist/saved_product_lists.js
var SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE = "saved_product_lists_owner_only";
var SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND = "@hatch/space-sdk/SavedProductListsUnavailableError/v1";

class SavedProductListsUnavailableError extends Error {
  __brand = SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  code = SAVED_PRODUCT_LISTS_OWNER_ONLY_CODE;
  constructor(message = "Live saved products are available only to the Space owner", options) {
    super(message, options);
    this.name = "SavedProductListsUnavailableError";
  }
  static is(value) {
    if (value instanceof SavedProductListsUnavailableError)
      return true;
    return typeof value === "object" && value !== null && value.__brand === SAVED_PRODUCT_LISTS_UNAVAILABLE_BRAND;
  }
}
var CHECKED_FIELDS = ["name", "price", "sale_price", "currency"];
function sameSave(a, b) {
  return a.product.citation_id !== undefined && a.product.citation_id === b.product.citation_id && a.product.url === b.product.url && a.savedAt !== null && a.savedAt === b.savedAt;
}
function mergeSavedProductListsCache(previous, next) {
  if (!previous)
    return next;
  return {
    lists: next.lists.map((list) => {
      const earlier = previous.lists.find((candidate) => candidate.list === list.list);
      if (!earlier)
        return list;
      return {
        ...list,
        items: list.items.map((item) => {
          if (item.product.type !== "catalog" || item.price !== "saved" && item.price !== "refreshing") {
            return item;
          }
          const checked = earlier.items.find((candidate) => (candidate.price === "current" || candidate.price === "cached") && sameSave(candidate, item));
          if (!checked)
            return item;
          const product = { ...item.product };
          for (const field of CHECKED_FIELDS) {
            if (checked.product[field] === undefined)
              delete product[field];
            else
              product[field] = checked.product[field];
          }
          return { ...item, product, price: "cached" };
        })
      };
    })
  };
}

// ../node_modules/@hatch/space-sdk/dist/saved_products_action.js
var MAX_LISTS = 20;
var MAX_LIST_NAME_BYTES = 256;
var CACHE_TABLE = "hatch_saved_products";
var IMAGE_KEY = /^saved-products\/[0-9a-f]{64}\.img$/;
var IMAGE_CONTENT_TYPES = new Set(["image/png", "image/jpeg", "image/gif", "image/webp"]);
var MAX_COMMIT_ATTEMPTS = 5;
var displayMessage = string2().refine((message) => message.trim().length > 0);
var savedProductsMessagesSchema = object({
  currentPrice: displayMessage,
  lastCheckedPrice: displayMessage,
  savedPrice: displayMessage,
  snapshotNotice: displayMessage,
  unavailableNotice: displayMessage,
  ownerSharedCopyNotice: displayMessage
});
var ENGLISH_MESSAGES = {
  currentPrice: "Current price",
  lastCheckedPrice: "Last checked price",
  savedPrice: "Saved price",
  snapshotNotice: "These are the saved products from the owner's last visit; prices may have changed since.",
  unavailableNotice: "Saved products aren't available in this copy.",
  ownerSharedCopyNotice: "This is your shared copy. Open the original Space in Muse to see live saved products."
};
var SAVED_PRODUCTS_REQUEST_SCHEMA = object({}).strict();
var PRODUCT_SCHEMA = object({
  type: _enum(["catalog", "marketplace", "browser"]),
  url: string2(),
  name: string2(),
  image_url: string2().nullable().optional(),
  citation_id: string2().optional(),
  product_id: string2().optional(),
  provider: string2().optional(),
  retailer_name: string2().optional(),
  brand: string2().optional(),
  price: string2().optional(),
  sale_price: string2().optional(),
  currency: string2().optional()
}).catchall(json());
var SAVED_PRODUCTS_RESPONSE_SCHEMA = object({
  lists: array(object({
    list: string2(),
    missing: boolean2(),
    items: array(object({
      product: PRODUCT_SCHEMA,
      image: string2().nullable(),
      priceLabel: string2().nullable()
    }))
  })),
  snapshotAt: string2().nullable(),
  notice: string2().nullable()
});
function savedProductsActionFor() {
  const defineAction = createDefineAction();
  return function savedProductsAction(options) {
    const configured = options?.messages;
    const messages = configured === "en" ? ENGLISH_MESSAGES : authoredMessages(configured);
    const selection = selectionOf(options);
    return defineAction({
      request: SAVED_PRODUCTS_REQUEST_SCHEMA,
      response: SAVED_PRODUCTS_RESPONSE_SCHEMA,
      description: "Returns the owner's saved product lists for this page: live for the owner, and the owner's last saved copy for anyone else.",
      handler: (ctx) => readSavedProducts(ctx, selection, messages)
    });
  };
}
function authoredMessages(configured) {
  const result = savedProductsMessagesSchema.safeParse(configured);
  if (!result.success) {
    throw new TypeError(`savedProductsAction requires messages: "en" for an English Space or all six display messages in the Space's language`);
  }
  return result.data;
}
function selectionOf(options) {
  if (options.lists === undefined)
    return { key: "declared", lists: [] };
  const lists = [...options.lists];
  if (lists.length === 0 || lists.length > MAX_LISTS) {
    throw new TypeError("savedProductsAction takes 1 to 20 list names");
  }
  const encoder = new TextEncoder;
  for (const name of lists) {
    if (typeof name !== "string" || name.length === 0 || encoder.encode(name).length > MAX_LIST_NAME_BYTES) {
      throw new TypeError("savedProductsAction takes list names of 1 to 256 UTF-8 bytes");
    }
  }
  if (new Set(lists).size !== lists.length) {
    throw new TypeError("savedProductsAction takes unique list names");
  }
  return { key: `lists:${JSON.stringify(lists)}`, lists };
}
async function readSavedProducts(ctx, selection, messages) {
  const startedMs = Date.now();
  let live;
  try {
    live = await ctx.tool.saved_product_lists(selection.lists);
  } catch (error) {
    if (!SavedProductListsUnavailableError.is(error))
      throw error;
    return savedCopy(ctx, selection, messages);
  }
  const lists = await commitLiveRead(ctx, selection, live, startedMs);
  return {
    lists: await publicLists(ctx, lists, { live: true, messages }),
    snapshotAt: null,
    notice: null
  };
}
async function savedCopy(ctx, selection, messages) {
  const ownerCopy = ctx.viewer?.source === "cloudflare" && ctx.viewer.isOwner === true;
  const unavailable = { lists: [], snapshotAt: null, notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.unavailableNotice };
  const declared = ctx.savedProductLists;
  const names = selection.lists.length === 0 ? declared : selection.lists;
  if (declared === undefined || names === undefined || names.some((name) => !declared.includes(name))) {
    return unavailable;
  }
  const db = ctx.db();
  const row = await cacheTableExists(db) ? await readRow(db, selection) : null;
  if (row === null)
    return unavailable;
  const saved = new Map(row.lists.lists.map((list) => [list.list, list]));
  const lists = names.flatMap((name) => saved.get(name) ?? []);
  if (lists.length === 0)
    return unavailable;
  return {
    lists: await publicLists(ctx, { lists }, { live: false, messages }),
    snapshotAt: row.readAt,
    notice: ownerCopy ? messages.ownerSharedCopyNotice : messages.snapshotNotice
  };
}
async function commitLiveRead(ctx, selection, live, startedMs) {
  const db = ctx.db();
  await db.run(sql`CREATE TABLE IF NOT EXISTS hatch_saved_products (
      selection TEXT PRIMARY KEY NOT NULL,
      revision INTEGER NOT NULL,
      started_ms INTEGER NOT NULL,
      read_at TEXT NOT NULL,
      fingerprint TEXT NOT NULL,
      lists TEXT NOT NULL
    )`);
  const readAt = new Date().toISOString();
  const fresh = withoutPhotoUrls(live);
  for (let attempt = 0;attempt < MAX_COMMIT_ATTEMPTS; attempt += 1) {
    const row = await readRow(db, selection);
    if (row !== null && row.startedMs > startedMs)
      return row.lists;
    const merged = mergeSavedProductListsCache(row?.lists, fresh);
    const fingerprint = await fingerprintOf(merged);
    const body = JSON.stringify(merged);
    const committed = row === null ? await db.all(sql`INSERT INTO hatch_saved_products (selection, revision, started_ms, read_at, fingerprint, lists)
              VALUES (${selection.key}, 1, ${startedMs}, ${readAt}, ${fingerprint}, ${body})
              ON CONFLICT(selection) DO NOTHING RETURNING revision`) : await db.all(sql`UPDATE hatch_saved_products
              SET revision = revision + 1, started_ms = ${startedMs}, read_at = ${readAt},
                fingerprint = ${fingerprint}, lists = ${body}
              WHERE selection = ${selection.key} AND revision = ${row.revision} RETURNING revision`);
    if (committed.length === 0)
      continue;
    if (row?.fingerprint !== fingerprint)
      ctx.invalidateQueries();
    return merged;
  }
  throw new Error("the saved products cache kept changing during this read; try again");
}
async function cacheTableExists(db) {
  const rows = await db.all(sql`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ${CACHE_TABLE}`);
  return rows.length > 0;
}
var STORED_ITEM = object({
  product: PRODUCT_SCHEMA,
  image: _null3(),
  imageKey: string2().regex(IMAGE_KEY).nullable(),
  imageVersion: string2().min(1).nullable(),
  savedAt: string2().nullable(),
  price: _enum(["current", "saved", "refreshing", "cached"])
});
var STORED_LISTS = object({
  lists: array(object({ list: string2(), missing: boolean2(), items: array(STORED_ITEM) }))
});
var STORED_ROW = object({
  revision: number2().int(),
  started_ms: number2().int(),
  read_at: string2(),
  fingerprint: string2(),
  lists: string2()
});
async function readRow(db, selection) {
  const rows = await db.all(sql`SELECT revision, started_ms, read_at, fingerprint, lists FROM hatch_saved_products
      WHERE selection = ${selection.key}`);
  if (rows.length === 0)
    return null;
  const row = STORED_ROW.safeParse(rows[0]);
  let lists;
  try {
    lists = row.success ? JSON.parse(row.data.lists) : undefined;
  } catch {
    lists = undefined;
  }
  const parsed = STORED_LISTS.safeParse(lists);
  if (!row.success || !parsed.success) {
    throw new Error("the saved products cache in this Space's database is unreadable");
  }
  return {
    revision: row.data.revision,
    startedMs: row.data.started_ms,
    readAt: row.data.read_at,
    fingerprint: row.data.fingerprint,
    lists: parsed.data
  };
}
function withoutPhotoUrls(lists) {
  return {
    lists: lists.lists.map((list) => ({
      ...list,
      items: list.items.map((item) => ({ ...item, image: null }))
    }))
  };
}
async function fingerprintOf(lists) {
  const shown = lists.lists.map((list) => ({
    list: list.list,
    missing: list.missing,
    items: list.items.map((item) => {
      const { image_url: _expiring, ...product } = item.product;
      return {
        product,
        imageKey: item.imageKey,
        imageVersion: item.imageVersion,
        savedAt: item.savedAt,
        price: item.price === "current" || item.price === "cached" ? "checked" : "saved"
      };
    })
  }));
  const bytes = new TextEncoder().encode(canonicalJson(shown));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function canonicalJson(value) {
  if (Array.isArray(value))
    return `[${value.map(canonicalJson).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value).filter(([, field]) => field !== undefined).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    return `{${entries.map(([key, field]) => `${JSON.stringify(key)}:${canonicalJson(field)}`).join(",")}}`;
  }
  return JSON.stringify(value);
}
async function publicLists(ctx, lists, { live, messages }) {
  const photos = new Map;
  const photo = (item) => {
    const { imageKey: key, imageVersion: version } = item;
    if (key === null || version === null)
      return Promise.resolve(null);
    const cacheKey = `${key}
${version}`;
    let url = photos.get(cacheKey);
    if (url === undefined) {
      url = live ? versionedUrl(ctx, key, version) : storedPhotoUrl(ctx, key);
      photos.set(cacheKey, url);
    }
    return url;
  };
  return Promise.all(lists.lists.map(async (list) => ({
    list: list.list,
    missing: list.missing,
    items: await Promise.all(list.items.map(async (item) => ({
      product: item.product,
      image: await photo(item),
      priceLabel: priceLabel(item, live, messages)
    })))
  })));
}
async function storedPhotoUrl(ctx, key) {
  const stored = await ctx.blobs.head(key);
  if (stored === null || stored.key !== key || !IMAGE_CONTENT_TYPES.has(stored.contentType) || stored.size <= 0 || stored.etag.length === 0) {
    return null;
  }
  return versionedUrl(ctx, key, stored.etag);
}
async function versionedUrl(ctx, key, version) {
  const url = await ctx.blobs.getUrl(key);
  const hash = url.indexOf("#");
  const [base, fragment] = hash === -1 ? [url, ""] : [url.slice(0, hash), url.slice(hash)];
  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}${fragment}`;
}
function priceLabel(item, live, messages) {
  const { price, sale_price: sale } = item.product;
  if (!price && !sale)
    return null;
  switch (item.price) {
    case "current":
      return live ? messages.currentPrice : messages.lastCheckedPrice;
    case "cached":
      return messages.lastCheckedPrice;
    case "saved":
    case "refreshing":
      return messages.savedPrice;
  }
}

// ../node_modules/@hatch/space-sdk/dist/index.js
var defineAction = createDefineAction();
var savedProductsAction = savedProductsActionFor();

// ../node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer2(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer: integer2,
    numeric,
    real,
    text
  };
}

// ../node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// src/schema.ts
var rooms = sqliteTable("rooms", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  state: text("state").notNull(),
  version: integer2("version").notNull().default(1),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var officialScores = sqliteTable("official_scores", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull().unique(),
  vitorias: integer2("vitorias").notNull().default(0),
  vices: integer2("vices").notNull().default(0),
  campeonatos: integer2("campeonatos").notNull().default(0),
  rodadas: integer2("rodadas").notNull().default(0),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var scoreEvents = sqliteTable("score_events", {
  id: text("id").primaryKey(),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var profiles = sqliteTable("profiles", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull().unique(),
  friendCode: text("friend_code").notNull().unique(),
  token: text("token"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var friendships = sqliteTable("friendships", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  ownerKey: text("owner_key").notNull(),
  friendKey: text("friend_key").notNull(),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var categoryScores = sqliteTable("category_scores", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull(),
  category: text("category", { enum: ["oficial", "mista", "bots"] }).notNull(),
  partidas: integer2("partidas").notNull().default(0),
  vitorias: integer2("vitorias").notNull().default(0),
  rodadasVencidas: integer2("rodadas_vencidas").notNull().default(0),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var matchHistory = sqliteTable("match_history", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  nameKey: text("name_key").notNull(),
  category: text("category", { enum: ["oficial", "mista", "bots"] }).notNull(),
  champion: integer2("champion").notNull().default(0),
  rodadasVencidas: integer2("rodadas_vencidas").notNull().default(0),
  humans: integer2("humans").notNull().default(0),
  bots: integer2("bots").notNull().default(0),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});

// src/actions.ts
var emptyNight = () => ({ presidente: 0, cuzao: 0, kings: 0, passes: 0, goles: 0 });
var RANK_LABELS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
var MIN_PLAYERS = 4;
var MAX_PLAYERS = 8;
var HAND_SIZE = 9;
var KING_RANK = 12;
var TOTAL_ROUNDS = 6;
var COUNTED_ROUNDS = 5;
var OFFICIAL_PLAYERS = 5;
var BOT_DELAY_MS = 1400;
var TRICK_PAUSE_MS = 2200;
var CRAZY_CHANCE = 0.18;
var VOTE_CHANCE = 0.3;
var VOTE_MS = 30000;
var BLOCK_CHOICE_MS = 15000;
var TAUNTS = ["passa logo", "foi mal", "kkkkk", "vai tomar shot", "slk, que isso?", "confia"];
var TIER_LABELS = {
  raso: "Raso",
  raro: "Raro",
  rasgado: "Rasgado"
};
var GOLDEN_POWERS = [
  {
    id: "olho",
    name: "Olho Dourado",
    tier: "raso",
    weight: 16,
    humanWeight: 4,
    botWeight: 28,
    description: "uma vez por rodada, voc\xEA toca num jogador e espia as cartas da m\xE3o dele"
  },
  {
    id: "escudo",
    name: "Escudo do Shot",
    tier: "raso",
    weight: 14,
    humanWeight: 3,
    botWeight: 26,
    description: "voc\xEA escapa de um shot uma vez na partida (shot dobrado vira shot normal)"
  },
  {
    id: "carta-baixa",
    name: "Carta Baixa",
    tier: "raso",
    weight: 14,
    humanWeight: 3,
    botWeight: 26,
    description: "uma vez por rodada, voc\xEA pode jogar cartas menores que a mesa, na mesma quantidade, e continua na rodada \u2014 a mesa continua valendo a carta maior"
  },
  {
    id: "espelho",
    name: "Espelho Dourado",
    tier: "raro",
    weight: 15,
    humanWeight: 16,
    botWeight: 7,
    description: "voc\xEA pode jogar igual \xE0 mesa e ganhar (mesa Q, voc\xEA joga Q)"
  },
  {
    id: "sequencia",
    name: "Sequ\xEAncia Dourada",
    tier: "raro",
    weight: 12,
    humanWeight: 13,
    botWeight: 5,
    description: "voc\xEA pode responder com uma escadinha do mesmo tamanho (mesa 888, voc\xEA joga 9, 10, J)"
  },
  {
    id: "troca",
    name: "Troca Dourada",
    tier: "raro",
    weight: 11,
    humanWeight: 11,
    botWeight: 5,
    description: "uma vez por partida, voc\xEA d\xE1 automaticamente a sua pior carta e recebe uma carta aleat\xF3ria de outro jogador \u2014 nunca sai sua carta boa"
  },
  {
    id: "pular-proximo",
    name: "Pular o Pr\xF3ximo",
    tier: "rasgado",
    weight: 9,
    humanWeight: 22,
    botWeight: 1.8,
    description: "depois que voc\xEA joga, voc\xEA escolhe algu\xE9m pra pular uma vez s\xF3: ele perde s\xF3 a pr\xF3xima vez dele, logo depois da sua jogada, e se a mesa voltar pra ele joga normal. Ou voc\xEA n\xE3o bloqueia ningu\xE9m"
  },
  {
    id: "dobrada",
    name: "Carta Dobrada",
    tier: "rasgado",
    weight: 6,
    humanWeight: 16,
    botWeight: 0.8,
    description: "uma carta sua vale por duas iguais (mesa 77, voc\xEA joga um 8 sozinho como se fosse 88)"
  },
  {
    id: "duas-vezes",
    name: "Jogar Duas Vezes",
    tier: "rasgado",
    weight: 3,
    humanWeight: 12,
    botWeight: 0.4,
    description: "na sua vez voc\xEA joga e logo em seguida joga de novo por cima da pr\xF3pria carta"
  }
];
var powerTierOf = (id) => GOLDEN_POWERS.find((p) => p.id === id)?.tier ?? "raso";
var rasoCount = (player) => player.powers.filter((id) => powerTierOf(id) === "raso").length;
var powerSchema = _enum([
  "olho",
  "escudo",
  "carta-baixa",
  "espelho",
  "sequencia",
  "troca",
  "pular-proximo",
  "dobrada",
  "duas-vezes"
]);
var roundModeSchema = _enum(["normal", "invertida", "pares", "gole", "dourada-extra"]);
var sentenceSchema = _enum(["perdoar", "normal", "dobrado"]);
var nextChoiceSchema = _enum(["normal", "invertida", "pares", "dourada-extra"]);
var nightSchema = object({
  presidente: number2(),
  cuzao: number2(),
  kings: number2(),
  passes: number2(),
  goles: number2()
});
var rankLabel = (rank) => RANK_LABELS[rank] ?? "?";
var cardLabel = (card) => rankLabel(card.rank);
var emptyStats = () => ({ presidente: 0, vice: 0, cuzinho: 0, cuzao: 0, partidas: 0 });
var strength = (rank, mode) => mode === "invertida" ? 12 - rank : rank;
var instantRank = (mode) => mode === "invertida" ? 0 : KING_RANK;
var MODE_LABELS = {
  normal: "rodada normal",
  invertida: "rodada invertida (A \xE9 a maior carta, K \xE9 a menor)",
  pares: "rodada s\xF3 pares (abertura sempre com par)",
  gole: "rodada do gole (quem passar toma um gole)",
  "dourada-extra": "rodada com carta dourada extra"
};
var cardSchema = object({ id: string2(), rank: number2(), suit: number2() });
var publicStateSchema = object({
  code: string2(),
  phase: _enum(["lobby", "playing", "finished"]),
  matchNumber: number2(),
  championshipNumber: number2(),
  championshipOver: boolean2(),
  totalRounds: number2(),
  countedRounds: number2(),
  isOfficial: boolean2(),
  championNames: array(string2()),
  allCountedOfficial: boolean2(),
  roundHistory: array(object({
    round: number2(),
    counted: boolean2(),
    official: boolean2(),
    presidente: string2(),
    vice: string2().nullable(),
    cuzinho: string2().nullable(),
    cuzao: string2()
  })),
  standings: array(object({
    playerId: string2(),
    name: string2(),
    isBot: boolean2(),
    isMe: boolean2(),
    vitoriasOficiais: number2(),
    vitoriasMesa: number2(),
    vices: number2(),
    cuzoes: number2()
  })),
  version: number2(),
  hostId: string2(),
  myId: string2(),
  isHost: boolean2(),
  canSkipTurn: boolean2(),
  turnPlayerId: string2().nullable(),
  players: array(object({
    id: string2(),
    name: string2(),
    isBot: boolean2(),
    isHost: boolean2(),
    cardCount: number2(),
    place: number2().nullable(),
    title: string2().nullable(),
    readyNext: boolean2(),
    online: boolean2(),
    passed: boolean2(),
    skipped: boolean2(),
    powers: array(powerSchema),
    shotsTaken: number2(),
    drunkLevel: number2(),
    lastShotAmount: number2(),
    lastShotRound: number2(),
    night: nightSchema,
    stats: object({
      presidente: number2(),
      vice: number2(),
      cuzinho: number2(),
      cuzao: number2(),
      partidas: number2()
    })
  })),
  roundMode: roundModeSchema,
  pendingRoundMode: roundModeSchema.nullable(),
  serverNow: number2(),
  taunts: array(object({
    seq: number2(),
    playerId: string2(),
    playerName: string2(),
    text: string2(),
    at: number2(),
    isMe: boolean2(),
    targetName: string2().nullable(),
    forMe: boolean2()
  })),
  vote: object({
    id: number2(),
    round: number2(),
    cuzaoId: string2(),
    cuzaoName: string2(),
    hasNext: boolean2(),
    deadline: number2().nullable(),
    canVoteSentence: boolean2(),
    mySentenceVote: sentenceSchema.nullable(),
    myNextVote: nextChoiceSchema.nullable(),
    sentenceCounts: object({ perdoar: number2(), normal: number2(), dobrado: number2() }),
    nextCounts: object({
      normal: number2(),
      invertida: number2(),
      pares: number2(),
      "dourada-extra": number2()
    }),
    votedCount: number2(),
    eligibleCount: number2()
  }).nullable(),
  lastVoteResult: object({
    seq: number2(),
    cuzaoName: string2(),
    sentence: sentenceSchema,
    nextMode: nextChoiceSchema.nullable(),
    sentenceCounts: object({ perdoar: number2(), normal: number2(), dobrado: number2() }),
    nextCounts: object({
      normal: number2(),
      invertida: number2(),
      pares: number2(),
      "dourada-extra": number2()
    })
  }).nullable(),
  nightTitles: array(object({ id: string2(), label: string2(), playerName: string2(), detail: string2() })),
  myHand: array(cardSchema),
  myExchangeNote: string2().nullable(),
  myPowers: array(powerSchema),
  myPowerUses: object({
    olhoUsed: boolean2(),
    cartaBaixaUsed: boolean2(),
    trocaUsed: boolean2(),
    escudoUsed: boolean2()
  }),
  myCategory: _enum(["oficial", "mista", "bots"]),
  goldenCount: number2(),
  lastGolden: object({
    seq: number2(),
    playerId: string2(),
    playerName: string2(),
    power: powerSchema,
    reason: _enum(["sorteio", "votacao", "tres-vitorias", "maluca"])
  }).nullable(),
  trick: object({
    leaderId: string2(),
    requiredCount: number2(),
    requiredRank: number2(),
    currentPlay: object({
      playerId: string2(),
      playerName: string2(),
      cards: array(cardSchema),
      kind: _enum(["normal", "sequencia", "espelho", "dobrada", "carta-baixa"])
    }).nullable(),
    extraTurnFor: string2().nullable(),
    blockChoice: object({
      holderId: string2(),
      holderName: string2(),
      deadline: number2().nullable(),
      isMine: boolean2()
    }).nullable(),
    blockedIds: array(string2()),
    pile: array(object({
      playerId: string2(),
      playerName: string2(),
      cards: array(cardSchema),
      kind: _enum(["normal", "sequencia", "espelho", "dobrada", "carta-baixa"])
    })),
    winnerName: string2().nullable(),
    nextLeaderName: string2().nullable()
  }).nullable(),
  log: array(string2())
});
var sessionResponse = object({
  code: string2(),
  token: string2(),
  playerId: string2(),
  profileToken: string2().nullable(),
  state: publicStateSchema
});
var stateResponse = object({ state: publicStateSchema });
var okResponse = object({ ok: literal(true) });
var peekResponse = object({
  state: publicStateSchema,
  peek: object({
    targetId: string2(),
    targetName: string2(),
    cards: array(cardSchema),
    via: _enum(["presidente", "olho"])
  })
});
var trocaResponse = object({
  state: publicStateSchema,
  targetName: string2(),
  given: cardSchema,
  received: cardSchema
});
var leaderboardResponse = object({
  players: array(object({
    name: string2(),
    vitorias: number2(),
    vices: number2(),
    campeonatos: number2(),
    rodadas: number2()
  }))
});
var categoryStatsSchema = object({
  partidas: number2(),
  vitorias: number2(),
  rodadasVencidas: number2()
});
var profileResponse = object({
  name: string2(),
  friendCode: string2(),
  profileToken: string2(),
  friends: array(object({
    name: string2(),
    friendCode: string2(),
    online: boolean2(),
    roomCode: string2().nullable()
  })),
  invites: array(object({ id: string2(), fromName: string2(), code: string2(), at: number2() })),
  titles: array(object({ id: string2(), label: string2(), detail: string2() })),
  categories: object({
    oficial: categoryStatsSchema,
    mista: categoryStatsSchema,
    bots: categoryStatsSchema
  }),
  history: array(object({
    id: string2(),
    category: _enum(["oficial", "mista", "bots"]),
    champion: boolean2(),
    rodadasVencidas: number2(),
    humans: number2(),
    bots: number2(),
    at: number2()
  }))
});
var nameField = string2().trim().min(1, "Escreve seu nome pra entrar.").max(20);
var codeField = string2().trim().min(4).max(4);
var authFields = { code: codeField, token: string2().min(1) };
async function loadRoom(ctx, code) {
  const db = ctx.db();
  const rows = await db.select().from(rooms).where(eq(rooms.code, code)).limit(1);
  return rows[0] ?? null;
}
function parseState(raw) {
  const state = JSON.parse(raw);
  state.botMoveAt ??= null;
  state.championshipNumber ??= 1;
  state.roundHistory ??= [];
  state.pendingScoreEvents ??= [];
  state.championshipOver ??= state.phase === "finished" && state.matchNumber >= TOTAL_ROUNDS;
  state.goldenUsed ??= [];
  state.lastGolden ??= null;
  state.goldenSeq ??= 0;
  state.roundMode ??= "normal";
  state.pendingRoundMode ??= null;
  state.taunts ??= [];
  state.tauntSeq ??= 0;
  state.vote ??= null;
  state.voteSeq ??= 0;
  state.goldenSorteioCount ??= Math.min(3, state.goldenUsed.length);
  state.rasgadoExtraUsed ??= false;
  state.invites ??= [];
  state.lastVoteResult ??= null;
  for (const r of state.roundHistory) {
    r.humans ??= r.official ? OFFICIAL_PLAYERS : 0;
    r.bots ??= 0;
  }
  for (const t of state.taunts) {
    t.targetId ??= null;
    t.targetName ??= null;
  }
  if (state.lastGolden)
    state.lastGolden.reason ??= "sorteio";
  for (const p of state.players) {
    const legacy = p;
    p.powers ??= legacy.power ? [legacy.power] : [];
    delete legacy.power;
    p.shotsTaken ??= (p.stats?.cuzao ?? 0) + (p.stats?.cuzinho ?? 0);
    p.drunkLevel ??= Math.min(3, p.shotsTaken);
    p.lastShotAmount ??= 0;
    p.lastShotRound ??= 0;
    p.night ??= emptyNight();
    p.lastTauntAt ??= 0;
    p.lastBlockTargetId ??= null;
    p.olhoUsed ??= false;
    p.cartaBaixaUsed ??= false;
    p.trocaUsed ??= false;
    p.escudoUsed ??= false;
  }
  if (state.trick) {
    const trick = state.trick;
    if (trick.currentPlay && !trick.currentPlay.playerName) {
      trick.currentPlay.playerName = state.players.find((p) => p.id === trick.currentPlay?.playerId)?.name ?? "Algu\xE9m";
    }
    trick.plays ??= trick.currentPlay ? [trick.currentPlay] : [];
    for (const play of trick.plays) {
      play.kind ??= "normal";
      play.effectiveRank ??= play.cards[0]?.rank ?? -1;
      play.effectiveCount ??= play.cards.length;
    }
    trick.extraTurnFor ??= null;
    trick.blockChoice ??= null;
    trick.blockedIds ??= [];
    trick.pendingLeaderId ??= null;
    trick.winnerName ??= null;
    trick.clearAt ??= null;
  }
  return state;
}
async function withRoom(ctx, code, fn) {
  const db = ctx.db();
  for (let attempt = 0;attempt < 6; attempt++) {
    const row = await loadRoom(ctx, code);
    if (!row)
      throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
    const state = parseState(row.state);
    const result = fn(state);
    const updated = await db.update(rooms).set({ state: JSON.stringify(state), version: row.version + 1, updatedAt: new Date }).where(and(eq(rooms.id, row.id), eq(rooms.version, row.version))).returning();
    if (updated.length > 0)
      return { state, version: row.version + 1, result };
  }
  throw new Error("Muita gente jogando ao mesmo tempo. Tenta de novo.");
}
function findMe(state, token) {
  const me = state.players.find((p) => p.token !== null && p.token === token);
  if (!me)
    throw new Error("Voc\xEA n\xE3o est\xE1 mais nessa sala. Entra de novo com o c\xF3digo.");
  return me;
}
var isOfficialRoom = (state) => state.players.length === OFFICIAL_PLAYERS && state.players.every((p) => !p.isBot);
function matchCategory(state) {
  const counted = state.roundHistory.filter((r) => r.counted);
  if (counted.length >= COUNTED_ROUNDS) {
    if (counted.every((r) => r.official))
      return "oficial";
    if (counted.every((r) => r.humans === 1 && r.bots > 0))
      return "bots";
    return "mista";
  }
  const humans = state.players.filter((p) => !p.isBot).length;
  const bots = state.players.length - humans;
  if (isOfficialRoom(state) && counted.every((r) => r.official))
    return "oficial";
  if (humans === 1 && bots > 0 && counted.every((r) => r.humans === 1))
    return "bots";
  return "mista";
}
var hasPower = (player, power) => player.powers.includes(power);
function standings(state) {
  const map = new Map;
  const ensure = (id, name, isBot = false) => {
    let row = map.get(id);
    if (!row) {
      row = { playerId: id, name, isBot, vitoriasOficiais: 0, vitoriasMesa: 0, vices: 0, cuzoes: 0 };
      map.set(id, row);
    }
    return row;
  };
  for (const p of state.players)
    ensure(p.id, p.name, p.isBot);
  for (const r of state.roundHistory) {
    if (!r.counted)
      continue;
    const pres = ensure(r.presidenteId, r.presidente);
    pres.vitoriasMesa += 1;
    if (r.official)
      pres.vitoriasOficiais += 1;
    if (r.viceId && r.vice)
      ensure(r.viceId, r.vice).vices += 1;
    ensure(r.cuzaoId, r.cuzao).cuzoes += 1;
  }
  return [...map.values()].sort((a, b) => b.vitoriasOficiais - a.vitoriasOficiais || b.vitoriasMesa - a.vitoriasMesa || b.vices - a.vices || a.cuzoes - b.cuzoes || a.name.localeCompare(b.name));
}
function championNames(state) {
  if (!state.championshipOver)
    return [];
  const rows = standings(state).filter((r) => r.vitoriasMesa > 0);
  const top = rows[0];
  if (!top)
    return [];
  return rows.filter((r) => r.vitoriasOficiais === top.vitoriasOficiais && r.vitoriasMesa === top.vitoriasMesa && r.vices === top.vices && r.cuzoes === top.cuzoes).map((r) => r.name);
}
var allCountedOfficial = (state) => state.roundHistory.filter((r) => r.counted && r.official).length >= COUNTED_ROUNDS;
function nightTitles(state) {
  const cats = [
    { id: "rei", label: "Rei da noite", pick: (p) => p.night.presidente, detail: (n) => `${n}\xD7 Presidente` },
    { id: "cuzao", label: "Mais foi Cuz\xE3o", pick: (p) => p.night.cuzao, detail: (n) => `${n}\xD7 Cuz\xE3o` },
    {
      id: "bebado",
      label: "B\xEAbado oficial",
      pick: (p) => p.drunkLevel,
      detail: (n) => `n\xEDvel ${n} de bebedeira, estrelas girando`,
      min: 3
    },
    { id: "kings", label: "Mais jogou K", pick: (p) => p.night.kings, detail: (n) => `${n} K na mesa` },
    { id: "passes", label: "Mais passou a vez", pick: (p) => p.night.passes, detail: (n) => `${n} passadas` },
    { id: "goles", label: "Mais tomou gole", pick: (p) => p.night.goles, detail: (n) => `${n} goles` }
  ];
  const titles = [];
  for (const cat of cats) {
    const best = Math.max(0, ...state.players.map(cat.pick));
    if (best < (cat.min ?? 1))
      continue;
    const names = state.players.filter((p) => cat.pick(p) === best).map((p) => p.name);
    titles.push({ id: cat.id, label: cat.label, playerName: names.join(" e "), detail: cat.detail(best) });
  }
  return titles;
}
function voteCounts(state) {
  const sentenceCounts = { perdoar: 0, normal: 0, dobrado: 0 };
  const nextCounts = { normal: 0, invertida: 0, pares: 0, "dourada-extra": 0 };
  if (state.vote) {
    for (const v of Object.values(state.vote.sentenceVotes))
      sentenceCounts[v] += 1;
    for (const v of Object.values(state.vote.nextVotes))
      nextCounts[v] += 1;
  }
  return { sentenceCounts, nextCounts };
}
function publicState(state, me, version) {
  const now = Date.now();
  const turnPlayer = state.players.find((p) => p.id === state.turnPlayerId) ?? null;
  const trick = state.trick;
  const current = trick?.currentPlay ?? null;
  return {
    code: state.code,
    phase: state.phase,
    matchNumber: state.matchNumber,
    championshipNumber: state.championshipNumber,
    championshipOver: state.championshipOver,
    totalRounds: TOTAL_ROUNDS,
    countedRounds: COUNTED_ROUNDS,
    isOfficial: isOfficialRoom(state),
    championNames: championNames(state),
    allCountedOfficial: allCountedOfficial(state),
    roundHistory: state.roundHistory.map((r) => ({
      round: r.round,
      counted: r.counted,
      official: r.official,
      presidente: r.presidente,
      vice: r.vice,
      cuzinho: r.cuzinho,
      cuzao: r.cuzao
    })),
    standings: standings(state).map((r) => ({ ...r, isMe: r.playerId === me.id })),
    version,
    hostId: state.hostId,
    myId: me.id,
    isHost: me.id === state.hostId,
    canSkipTurn: state.phase === "playing" && turnPlayer !== null && !turnPlayer.isBot && turnPlayer.id !== me.id && (now - turnPlayer.lastSeen > (isOfficialRoom(state) ? 30000 : 60000) || isOfficialRoom(state) && me.id === state.hostId),
    turnPlayerId: state.turnPlayerId,
    players: state.players.map((p) => ({
      id: p.id,
      name: p.name,
      isBot: p.isBot,
      isHost: p.id === state.hostId,
      cardCount: p.hand.length,
      place: p.place,
      title: p.title,
      readyNext: p.readyNext,
      online: p.isBot || now - p.lastSeen < 20000,
      passed: trick?.actions[p.id] === "pass",
      skipped: trick?.actions[p.id] === "skip",
      powers: p.powers,
      shotsTaken: p.shotsTaken,
      drunkLevel: p.drunkLevel,
      lastShotAmount: p.lastShotAmount,
      lastShotRound: p.lastShotRound,
      night: p.night,
      stats: p.stats
    })),
    roundMode: state.roundMode,
    pendingRoundMode: state.pendingRoundMode,
    serverNow: now,
    taunts: state.taunts.filter((t) => !t.targetId || t.playerId === me.id || t.targetId === me.id).slice(-6).map((t) => ({
      seq: t.seq,
      playerId: t.playerId,
      playerName: t.playerName,
      text: t.text,
      at: t.at,
      isMe: t.playerId === me.id,
      targetName: t.targetName,
      forMe: t.targetId === me.id
    })),
    vote: state.vote ? {
      id: state.vote.id,
      round: state.vote.round,
      cuzaoId: state.vote.cuzaoId,
      cuzaoName: state.vote.cuzaoName,
      hasNext: state.vote.hasNext,
      deadline: state.vote.deadline,
      canVoteSentence: me.id !== state.vote.cuzaoId,
      mySentenceVote: state.vote.sentenceVotes[me.id] ?? null,
      myNextVote: state.vote.nextVotes[me.id] ?? null,
      ...voteCounts(state),
      votedCount: state.players.filter((p) => (p.id === state.vote?.cuzaoId || state.vote?.sentenceVotes[p.id]) && (!state.vote?.hasNext || state.vote?.nextVotes[p.id])).length,
      eligibleCount: state.players.length
    } : null,
    lastVoteResult: state.lastVoteResult,
    nightTitles: nightTitles(state),
    myHand: me.hand,
    myExchangeNote: me.exchangeNote,
    myPowers: me.powers,
    myPowerUses: {
      olhoUsed: me.olhoUsed,
      cartaBaixaUsed: me.cartaBaixaUsed,
      trocaUsed: me.trocaUsed,
      escudoUsed: me.escudoUsed
    },
    myCategory: matchCategory(state),
    goldenCount: state.goldenUsed.length,
    lastGolden: state.lastGolden,
    trick: trick ? {
      leaderId: trick.leaderId,
      requiredCount: current ? current.effectiveCount : 0,
      requiredRank: current ? current.effectiveRank : -1,
      currentPlay: current ? {
        playerId: current.playerId,
        playerName: current.playerName,
        cards: current.cards,
        kind: current.kind
      } : null,
      extraTurnFor: trick.extraTurnFor,
      blockChoice: trick.blockChoice ? {
        holderId: trick.blockChoice.holderId,
        holderName: state.players.find((p) => p.id === trick.blockChoice?.holderId)?.name ?? "Algu\xE9m",
        deadline: trick.blockChoice.deadline,
        isMine: trick.blockChoice.holderId === me.id
      } : null,
      blockedIds: trick.blockedIds,
      pile: trick.plays.map((play) => ({
        playerId: play.playerId,
        playerName: play.playerName,
        cards: play.cards,
        kind: play.kind
      })),
      winnerName: trick.pendingLeaderId ? trick.winnerName : null,
      nextLeaderName: trick.pendingLeaderId ? state.players.find((p) => p.id === trick.pendingLeaderId)?.name ?? null : null
    } : null,
    log: state.log.slice(-8)
  };
}
function log(state, message) {
  state.log.push(message);
  if (state.log.length > 40)
    state.log = state.log.slice(-40);
}
function shuffledDeck() {
  const cards = [];
  for (let deck = 0;deck < 2; deck++) {
    for (let rank = 0;rank < 13; rank++) {
      for (let suit = 0;suit < 4; suit++) {
        cards.push({ id: `${deck}-${rank}-${suit}`, rank, suit });
      }
    }
  }
  for (let i = cards.length - 1;i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = cards[i];
    const b = cards[j];
    if (a && b) {
      cards[i] = b;
      cards[j] = a;
    }
  }
  return cards;
}
var sortHand = (hand, mode = "normal") => hand.sort((a, b) => strength(a.rank, mode) - strength(b.rank, mode) || a.suit - b.suit);
function pushTaunt(state, player, text, target = null) {
  state.tauntSeq += 1;
  state.taunts.push({
    seq: state.tauntSeq,
    playerId: player.id,
    playerName: player.name,
    text,
    at: Date.now(),
    targetId: target?.id ?? null,
    targetName: target?.name ?? null
  });
  if (state.taunts.length > 12)
    state.taunts = state.taunts.slice(-12);
  player.lastTauntAt = Date.now();
  if (!target)
    log(state, `${player.name}: \u201C${text}\u201D`);
}
function botTaunt(state, bot, text, chance) {
  if (!bot.isBot || Math.random() >= chance)
    return;
  const last = state.taunts[state.taunts.length - 1];
  if (last && Date.now() - last.at < 6000)
    return;
  pushTaunt(state, bot, text);
}
var activePlayers = (state) => state.players.filter((p) => p.hand.length > 0);
function nextActiveAfter(state, fromSeat) {
  const n = state.players.length;
  for (let step = 1;step <= n; step++) {
    const p = state.players[(fromSeat + step) % n];
    if (p && p.hand.length > 0)
      return p;
  }
  return null;
}
function seatOf(state, playerId) {
  return state.players.findIndex((p) => p.id === playerId);
}
function powerWeightFor(state, recipient, power) {
  const hasHuman = state.players.some((p) => !p.isBot);
  const hasBot = state.players.some((p) => p.isBot);
  if (!hasHuman || !hasBot)
    return power.weight;
  return recipient.isBot ? power.botWeight : power.humanWeight;
}
var formatChance = (weight) => `${String(weight).replace(".", ",")}%`;
function drawPower(state, recipient, filter) {
  const remaining = GOLDEN_POWERS.filter((p) => !state.goldenUsed.includes(p.id) && (!filter || filter(p)));
  if (remaining.length === 0)
    return null;
  const totalWeight = remaining.reduce((sum, p) => sum + powerWeightFor(state, recipient, p), 0);
  let roll = Math.random() * totalWeight;
  for (const power of remaining) {
    roll -= powerWeightFor(state, recipient, power);
    if (roll < 0)
      return power;
  }
  return remaining[remaining.length - 1] ?? null;
}
function recipientWeight(player) {
  return player.powers.length === 1 && rasoCount(player) === 1 ? 2 : 1;
}
function pickRecipient(eligible) {
  if (eligible.length === 0)
    return null;
  const humans = eligible.filter((p) => !p.isBot);
  const bots = eligible.filter((p) => p.isBot);
  const pool = humans.length > 0 && bots.length > 0 ? Math.random() < 0.8 ? humans : bots : eligible;
  const total = pool.reduce((sum, p) => sum + recipientWeight(p), 0);
  let roll = Math.random() * total;
  for (const player of pool) {
    roll -= recipientWeight(player);
    if (roll < 0)
      return player;
  }
  return pool[pool.length - 1] ?? null;
}
function awardGoldenTo(state, recipient, reason) {
  const onlyOneRaso = recipient.powers.length === 1 && rasoCount(recipient) === 1;
  const filter = reason === "maluca" ? (p) => p.tier === "rasgado" : onlyOneRaso && reason !== "tres-vitorias" ? (p) => p.tier === "raso" : rasoCount(recipient) >= 2 ? (p) => p.tier !== "raso" : undefined;
  const chosen = drawPower(state, recipient, filter);
  if (!chosen)
    return false;
  recipient.powers.push(chosen.id);
  state.goldenUsed.push(chosen.id);
  state.goldenSeq += 1;
  if (reason === "sorteio")
    state.goldenSorteioCount += 1;
  state.lastGolden = {
    seq: state.goldenSeq,
    playerId: recipient.id,
    playerName: recipient.name,
    power: chosen.id,
    reason
  };
  const tier = TIER_LABELS[chosen.tier];
  log(state, reason === "tres-vitorias" ? `\u2728 ${recipient.name} ganhou 3 rodadas e pegou um poder dourado EXTRA (${tier}): ${chosen.name}: ${chosen.description}. Vale pelo resto da partida e acumula com o que j\xE1 tiver!` : reason === "maluca" ? `\uD83C\uDF00\u2728 A rodada maluca soltou um poder RASGADO extra! ${recipient.name} ganhou ${chosen.name}: ${chosen.description}. Vale pelo resto da partida!` : reason === "votacao" ? `\u2728 Carta dourada extra da vota\xE7\xE3o! ${recipient.name} ganhou o poder ${tier} ${chosen.name}: ${chosen.description}. Vale pelo resto da partida!` : `\u2728 Carta dourada! ${recipient.name} ganhou o poder ${tier} ${chosen.name} (${formatChance(powerWeightFor(state, recipient, chosen))} de chance): ${chosen.description}. Vale pelo resto da partida! (${state.goldenSorteioCount} de 3 cartas douradas)`);
  return true;
}
function awardGolden(state, reason = "sorteio") {
  if (reason === "sorteio" && (state.matchNumber > 3 || state.goldenSorteioCount >= 3)) {
    return false;
  }
  if (state.goldenUsed.length >= GOLDEN_POWERS.length)
    return false;
  const rasoLeft = GOLDEN_POWERS.some((p) => p.tier === "raso" && !state.goldenUsed.includes(p.id));
  let eligible;
  if (reason === "maluca") {
    eligible = state.players.filter((p) => p.powers.length === 0);
    if (eligible.length === 0) {
      eligible = state.players.filter((p) => p.powers.length === 1 && rasoCount(p) === 1);
    }
  } else {
    eligible = state.players.filter((p) => p.powers.length === 0 || rasoLeft && p.powers.length === 1 && rasoCount(p) === 1);
  }
  const recipient = pickRecipient(eligible);
  if (!recipient)
    return false;
  return awardGoldenTo(state, recipient, reason);
}
function resetGolden(state) {
  state.goldenUsed = [];
  state.lastGolden = null;
  state.goldenSorteioCount = 0;
  state.rasgadoExtraUsed = false;
  for (const p of state.players) {
    p.powers = [];
    p.olhoUsed = false;
    p.cartaBaixaUsed = false;
    p.trocaUsed = false;
    p.escudoUsed = false;
  }
}
function applyShot(state, player, amount) {
  if (amount <= 0) {
    player.lastShotAmount = 0;
    player.lastShotRound = state.matchNumber;
    return 0;
  }
  let taken = amount;
  if (hasPower(player, "escudo") && !player.escudoUsed) {
    player.escudoUsed = true;
    taken = amount - 1;
    log(state, taken === 0 ? `\uD83D\uDEE1\uFE0F ${player.name} usou o Escudo do Shot e escapou do shot!` : `\uD83D\uDEE1\uFE0F ${player.name} usou o Escudo do Shot: o shot dobrado virou shot normal!`);
  }
  player.shotsTaken += taken;
  player.drunkLevel += taken;
  player.lastShotAmount = taken;
  player.lastShotRound = state.matchNumber;
  if (taken > 0 && player.drunkLevel >= 3) {
    log(state, `\uD83E\uDD43 ${player.name} virou B\xCABADO OFICIAL (n\xEDvel ${player.drunkLevel})! Estrelas girando na cabe\xE7a e boneco torto na cadeira.`);
  }
  return taken;
}
function classifyPlay(player, cards, current, mode) {
  const sorted = [...cards].sort((a, b) => a.rank - b.rank || a.suit - b.suit);
  const rank = sorted[0]?.rank ?? -1;
  const allEqual = sorted.every((c) => c.rank === rank);
  if (!current) {
    if (!allEqual)
      throw new Error("S\xF3 pode jogar cartas iguais juntas (ex.: dois 6).");
    if (mode === "pares" && sorted.length !== 2) {
      const hasPair = player.hand.some((c) => player.hand.filter((h) => h.rank === c.rank).length >= 2);
      if (!(sorted.length === 1 && (player.hand.length === 1 || !hasPair))) {
        throw new Error("Rodada s\xF3 pares: a abertura \xE9 sempre um par (duas cartas iguais). S\xF3 pode abrir com 1 se n\xE3o tiver nenhum par na m\xE3o.");
      }
    }
    return { kind: "normal", effectiveRank: rank, effectiveCount: sorted.length, cards: sorted };
  }
  const reqCount = current.effectiveCount;
  const reqRank = current.effectiveRank;
  const stronger = (r) => strength(r, mode) > strength(reqRank, mode);
  const beatHint = mode === "invertida" ? `mais forte que ${rankLabel(reqRank)} (na invertida o A \xE9 a maior e o K \xE9 a menor)` : `maior que ${rankLabel(reqRank)}`;
  const isSequence = sorted.length >= 2 && sorted.every((c, i) => i === 0 || c.rank === (sorted[i - 1]?.rank ?? -2) + 1);
  const weakest = mode === "invertida" ? sorted[sorted.length - 1]?.rank ?? -1 : rank;
  if (isSequence && sorted.length === reqCount && stronger(weakest)) {
    if (!hasPower(player, "sequencia")) {
      throw new Error("Escadinha s\xF3 com a Sequ\xEAncia Dourada. Sem ela, s\xF3 cartas iguais e mais fortes.");
    }
    return { kind: "sequencia", effectiveRank: weakest, effectiveCount: reqCount, cards: sorted };
  }
  if (sorted.length === 1 && reqCount === 2 && stronger(rank)) {
    if (!hasPower(player, "dobrada")) {
      throw new Error(`Tem que jogar ${reqCount} cartas iguais, igual \xE0 jogada da mesa. Uma carta sozinha valendo por duas s\xF3 com a Carta Dobrada.`);
    }
    return { kind: "dobrada", effectiveRank: rank, effectiveCount: 2, cards: sorted };
  }
  if (allEqual && sorted.length === reqCount && strength(rank, mode) < strength(reqRank, mode)) {
    if (hasPower(player, "carta-baixa") && !player.cartaBaixaUsed) {
      return { kind: "carta-baixa", effectiveRank: reqRank, effectiveCount: reqCount, cards: sorted };
    }
    throw new Error(hasPower(player, "carta-baixa") ? `Voc\xEA j\xE1 usou a Carta Baixa nesta rodada. Pra ganhar da mesa tem que ser ${beatHint}, ou passa.` : `Carta menor que ${rankLabel(reqRank)} n\xE3o ganha da mesa. S\xF3 com a Carta Baixa d\xE1 pra jogar por baixo e continuar. Tem que ser ${beatHint}, ou passa.`);
  }
  if (!allEqual) {
    throw new Error(hasPower(player, "sequencia") ? `Com a Sequ\xEAncia Dourada: ${reqCount} cartas em escadinha ${beatHint} (ex.: mesa 888, joga 9, 10, J). Ou ${reqCount} cartas iguais e mais fortes.` : "S\xF3 pode jogar cartas iguais juntas (ex.: dois 6).");
  }
  if (sorted.length !== reqCount) {
    throw new Error(`Tem que jogar ${reqCount} carta${reqCount > 1 ? "s iguais" : ""}, igual \xE0 jogada da mesa.`);
  }
  if (rank === reqRank) {
    if (hasPower(player, "espelho")) {
      return { kind: "espelho", effectiveRank: rank, effectiveCount: reqCount, cards: sorted };
    }
    throw new Error(`Igual a ${rankLabel(reqRank)} n\xE3o ganha da mesa. S\xF3 com o Espelho Dourado d\xE1 pra jogar igual e ganhar.`);
  }
  if (!stronger(rank))
    throw new Error(`Tem que ser ${beatHint}.`);
  return { kind: "normal", effectiveRank: rank, effectiveCount: reqCount, cards: sorted };
}
function describePlay(playerName, play) {
  const labels = play.cards.map(cardLabel).join(", ");
  if (play.kind === "sequencia")
    return `${playerName} jogou a Sequ\xEAncia Dourada: ${labels}! Pra ganhar dela, precisa de carta mais forte que ${rankLabel(play.effectiveRank)} na mesma quantidade.`;
  if (play.kind === "espelho")
    return `${playerName} usou o Espelho Dourado: jogou igual \xE0 mesa (${labels}) e ganhou!`;
  if (play.kind === "dobrada")
    return `${playerName} usou a Carta Dobrada: um ${labels} sozinho valendo como ${labels}${labels}!`;
  if (play.kind === "carta-baixa")
    return `${playerName} usou a Carta Baixa: jogou ${labels} por baixo de ${rankLabel(play.effectiveRank)} e continua na rodada! A mesa continua valendo ${rankLabel(play.effectiveRank)}.`;
  return `${playerName} jogou ${play.cards.length > 1 ? `${play.cards.length} cartas de ${rankLabel(play.effectiveRank)}` : `um ${rankLabel(play.effectiveRank)}`}.`;
}
function startMatch(state, exchange, leaderId) {
  const deck = shuffledDeck();
  state.matchNumber += 1;
  state.placements = [];
  state.vote = null;
  state.lastVoteResult = null;
  if (state.pendingRoundMode) {
    state.roundMode = state.pendingRoundMode;
    state.pendingRoundMode = null;
  } else if (state.matchNumber > 1 && Math.random() < CRAZY_CHANCE) {
    const crazy = ["invertida", "pares", "gole"];
    state.roundMode = crazy[Math.floor(Math.random() * crazy.length)] ?? "normal";
  } else {
    state.roundMode = "normal";
  }
  const mode = state.roundMode;
  for (const [i, player] of state.players.entries()) {
    player.hand = sortHand(deck.slice(i * HAND_SIZE, (i + 1) * HAND_SIZE), mode);
    player.place = null;
    player.readyNext = false;
    player.exchangeNote = null;
    player.olhoUsed = false;
    player.cartaBaixaUsed = false;
  }
  if (exchange) {
    const byTitle = (title) => state.players.find((p) => p.title === title);
    const pairs = [
      [byTitle("Presidente"), byTitle("Cuz\xE3o"), 2],
      [byTitle("Vice-Presidente"), byTitle("Cuzinho"), 1]
    ];
    for (const [winner, loser, count] of pairs) {
      if (!winner || !loser || winner.id === loser.id)
        continue;
      const loserSorted = [...loser.hand].sort((a, b) => strength(b.rank, mode) - strength(a.rank, mode));
      const taken = loserSorted.slice(0, count);
      const winnerSorted = [...winner.hand].sort((a, b) => strength(a.rank, mode) - strength(b.rank, mode));
      const given = winnerSorted.slice(0, count);
      loser.hand = sortHand([...loser.hand.filter((c) => !taken.some((t) => t.id === c.id)), ...given], mode);
      winner.hand = sortHand([...winner.hand.filter((c) => !given.some((g) => g.id === c.id)), ...taken], mode);
      winner.exchangeNote = `Troca feita: voc\xEA pegou ${taken.map(cardLabel).join(" e ")} do ${loser.title} ${loser.name} e deu ${given.map(cardLabel).join(" e ")}.`;
      loser.exchangeNote = `Troca feita: o ${winner.title} ${winner.name} pegou ${count === 1 ? "sua carta" : "suas cartas"} ${taken.map(cardLabel).join(" e ")} e te deu ${given.map(cardLabel).join(" e ")}.`;
      log(state, `Troca de cartas: ${winner.name} (${winner.title}) \u2194 ${loser.name} (${loser.title}).`);
    }
  }
  state.phase = "playing";
  state.trick = newTrick(leaderId);
  state.turnPlayerId = leaderId;
  const leader = state.players.find((p) => p.id === leaderId);
  const roundLabel = state.matchNumber === 1 ? "Rodada de defini\xE7\xE3o (n\xE3o conta pras vit\xF3rias)" : `Rodada ${state.matchNumber - 1} de ${COUNTED_ROUNDS}${isOfficialRoom(state) ? " \xB7 oficial" : " \xB7 n\xE3o oficial"}`;
  log(state, `${roundLabel} come\xE7ou! ${leader?.name ?? "Algu\xE9m"} joga primeiro: ${mode === "pares" ? "um par de cartas iguais" : "1 carta ou mais cartas iguais"}.`);
  if (mode !== "normal") {
    log(state, `\uD83C\uDF00 Rodada maluca: ${MODE_LABELS[mode]}!`);
  }
  awardGolden(state, "sorteio");
  if (mode === "dourada-extra")
    awardGolden(state, "votacao");
  if ((mode === "invertida" || mode === "pares" || mode === "gole") && !state.rasgadoExtraUsed && Math.random() < 0.5 && awardGolden(state, "maluca")) {
    state.rasgadoExtraUsed = true;
  }
  scheduleBot(state);
}
function newTrick(leaderId) {
  return {
    leaderId,
    currentPlay: null,
    plays: [],
    passes: 0,
    actions: {},
    extraTurnFor: null,
    blockChoice: null,
    blockedIds: [],
    pendingLeaderId: null,
    winnerName: null,
    clearAt: null
  };
}
function scheduleBot(state, delayMs = BOT_DELAY_MS) {
  const current = state.players.find((p) => p.id === state.turnPlayerId);
  state.botMoveAt = state.phase === "playing" && current?.isBot && !state.trick?.pendingLeaderId && !state.trick?.blockChoice ? Date.now() + delayMs : null;
}
function maybeOpenVote(state, cuzao) {
  if (Math.random() >= VOTE_CHANCE)
    return;
  state.voteSeq += 1;
  const vote = {
    id: state.voteSeq,
    round: state.matchNumber,
    cuzaoId: cuzao.id,
    cuzaoName: cuzao.name,
    hasNext: !state.championshipOver,
    deadline: isOfficialRoom(state) ? Date.now() + VOTE_MS : null,
    sentenceVotes: {},
    nextVotes: {}
  };
  for (const bot of state.players.filter((p) => p.isBot)) {
    if (bot.id !== cuzao.id) {
      const roll = Math.random();
      vote.sentenceVotes[bot.id] = roll < 0.25 ? "perdoar" : roll < 0.7 ? "normal" : "dobrado";
    }
    if (vote.hasNext) {
      const roll = Math.random();
      vote.nextVotes[bot.id] = roll < 0.35 ? "normal" : roll < 0.6 ? "invertida" : roll < 0.8 ? "pares" : "dourada-extra";
    }
  }
  state.vote = vote;
  log(state, `\uD83D\uDDF3\uFE0F Vota\xE7\xE3o surpresa! A galera decide a senten\xE7a do Cuz\xE3o ${cuzao.name}${vote.hasNext ? " e o modo da pr\xF3xima rodada" : ""}.${vote.deadline ? " Corre que tem prazo!" : " Sem pressa: fecha quando todo mundo votar."}`);
}
function voteComplete(state) {
  const vote = state.vote;
  if (!vote)
    return true;
  return state.players.every((p) => (p.id === vote.cuzaoId || vote.sentenceVotes[p.id]) && (!vote.hasNext || vote.nextVotes[p.id]));
}
function resolveVote(state) {
  const vote = state.vote;
  if (!vote)
    return;
  const { sentenceCounts, nextCounts } = voteCounts(state);
  const winner = (counts, fallback) => {
    const entries = Object.entries(counts);
    const best = Math.max(...entries.map(([, n]) => n));
    const tops = entries.filter(([, n]) => n === best);
    return best > 0 && tops.length === 1 ? tops[0]?.[0] ?? fallback : fallback;
  };
  const sentence = winner(sentenceCounts, "normal");
  const nextMode = vote.hasNext ? winner(nextCounts, "normal") : null;
  state.lastVoteResult = {
    seq: vote.id,
    cuzaoName: vote.cuzaoName,
    sentence,
    nextMode,
    sentenceCounts,
    nextCounts
  };
  if (nextMode)
    state.pendingRoundMode = nextMode;
  const sentenced = state.players.find((p) => p.id === vote.cuzaoId);
  if (sentenced) {
    applyShot(state, sentenced, sentence === "dobrado" ? 2 : sentence === "normal" ? 1 : 0);
  }
  state.vote = null;
  log(state, sentence === "perdoar" ? `\uD83D\uDDF3\uFE0F Resultado da vota\xE7\xE3o: a galera perdoou! ${vote.cuzaoName} escapou do shot dessa vez.` : sentence === "dobrado" ? `\uD83D\uDDF3\uFE0F Resultado da vota\xE7\xE3o: sem d\xF3! ${vote.cuzaoName} toma shot DOBRADO!` : `\uD83D\uDDF3\uFE0F Resultado da vota\xE7\xE3o: shot normal pra ${vote.cuzaoName}.`);
  if (nextMode) {
    log(state, `\uD83D\uDDF3\uFE0F Pr\xF3xima rodada: ${MODE_LABELS[nextMode]}.`);
  }
}
function finishMatch(state) {
  const last = activePlayers(state)[0];
  if (last && last.place === null) {
    last.place = state.placements.length + 1;
    state.placements.push(last.id);
  }
  const total = state.placements.length;
  for (const player of state.players) {
    if (player.place === null)
      continue;
    player.stats.partidas += 1;
    if (player.place === 1) {
      player.title = "Presidente";
      player.stats.presidente += 1;
      player.night.presidente += 1;
    } else if (player.place === total) {
      player.title = "Cuz\xE3o";
      player.stats.cuzao += 1;
      player.night.cuzao += 1;
    } else if (player.place === 2 && total >= 4) {
      player.title = "Vice-Presidente";
      player.stats.vice += 1;
    } else if (player.place === total - 1 && total >= 4) {
      player.title = "Cuzinho";
      player.stats.cuzinho += 1;
    } else {
      player.title = null;
    }
    player.readyNext = player.isBot;
  }
  state.phase = "finished";
  state.turnPlayerId = null;
  state.trick = null;
  state.botMoveAt = null;
  const cuzao = state.players.find((p) => p.title === "Cuz\xE3o");
  const cuzinho = state.players.find((p) => p.title === "Cuzinho");
  const presidente = state.players.find((p) => p.title === "Presidente");
  const vice = state.players.find((p) => p.title === "Vice-Presidente");
  const counted = state.matchNumber >= 2 && state.matchNumber <= TOTAL_ROUNDS;
  const official = isOfficialRoom(state);
  if (presidente && cuzao && !state.roundHistory.some((r) => r.round === state.matchNumber)) {
    state.roundHistory.push({
      round: state.matchNumber,
      counted,
      official,
      humans: state.players.filter((p) => !p.isBot).length,
      bots: state.players.filter((p) => p.isBot).length,
      presidenteId: presidente.id,
      presidente: presidente.name,
      viceId: vice?.id ?? null,
      vice: vice?.name ?? null,
      cuzinho: cuzinho?.name ?? null,
      cuzaoId: cuzao.id,
      cuzao: cuzao.name
    });
    if (counted && official) {
      state.pendingScoreEvents.push({
        id: `${state.code}-p${state.championshipNumber}-r${state.matchNumber}`,
        kind: "round",
        participants: state.players.map((p) => p.name),
        presidente: presidente.name,
        vice: vice?.name ?? null
      });
    }
  }
  state.championshipOver = state.matchNumber >= TOTAL_ROUNDS;
  if (counted && presidente && !state.championshipOver) {
    const wins = state.roundHistory.filter((r) => r.counted && r.presidenteId === presidente.id).length;
    if (wins === 3 && !awardGoldenTo(state, presidente, "tres-vitorias")) {
      log(state, `\u2728 ${presidente.name} ganhou 3 rodadas! Mas os poderes dourados j\xE1 apareceram todos nessa partida, ent\xE3o n\xE3o sobrou poder extra.`);
    }
  }
  for (const p of state.players) {
    p.lastShotAmount = 0;
    p.lastShotRound = state.matchNumber;
  }
  if (cuzao)
    maybeOpenVote(state, cuzao);
  if (cuzinho)
    applyShot(state, cuzinho, 1);
  if (cuzao && !state.vote)
    applyShot(state, cuzao, 1);
  const roundName = state.matchNumber === 1 ? "rodada de defini\xE7\xE3o" : `rodada ${state.matchNumber - 1} de ${COUNTED_ROUNDS}`;
  log(state, `Fim da ${roundName}! ${presidente?.name ?? "?"} \xE9 o Presidente${counted ? official ? " e ganhou 1 vit\xF3ria oficial" : " (n\xE3o oficial: vit\xF3ria n\xE3o conta)" : " (essa n\xE3o conta pras vit\xF3rias)"}. ${cuzao?.name ?? "?"} \xE9 o Cuz\xE3o: ${state.vote ? "a senten\xE7a vai pra vota\xE7\xE3o!" : "shot\xE3o de vodka!"} ${cuzinho ? `${cuzinho.name} \xE9 o Cuzinho: shot pequeno!` : ""}`);
  if (state.championshipOver) {
    const champs = championNames(state);
    const category = matchCategory(state);
    state.pendingScoreEvents.push({
      id: `${state.code}-p${state.championshipNumber}-partida`,
      kind: "partida",
      participants: state.players.filter((p) => !p.isBot).map((p) => p.name),
      entries: state.players.filter((p) => !p.isBot).map((p) => ({
        name: p.name,
        category,
        champion: champs.includes(p.name),
        rodadasVencidas: state.roundHistory.filter((r) => r.counted && r.presidenteId === p.id).length,
        humans: state.players.filter((x) => !x.isBot).length,
        bots: state.players.filter((x) => x.isBot).length
      }))
    });
    if (allCountedOfficial(state) && champs.length > 0) {
      state.pendingScoreEvents.push({
        id: `${state.code}-p${state.championshipNumber}-champion`,
        kind: "championship",
        participants: state.players.map((p) => p.name),
        champions: champs
      });
    }
    log(state, champs.length > 0 ? `Fim da partida! ${champs.join(" e ")} ${champs.length > 1 ? "s\xE3o os campe\xF5es" : "\xE9 o campe\xE3o"}${allCountedOfficial(state) ? " oficial" : " da mesa (sem t\xEDtulo oficial)"}.` : "Fim da partida!");
  }
}
function closeTrick(state, leader, winnerName) {
  const trick = state.trick;
  if (!trick)
    return;
  trick.pendingLeaderId = leader.id;
  trick.winnerName = winnerName;
  trick.clearAt = Date.now() + TRICK_PAUSE_MS;
  state.turnPlayerId = null;
  state.botMoveAt = null;
}
function advanceTurnFrom(state, fromSeat) {
  const trick = state.trick;
  if (!trick)
    return;
  let seat = fromSeat;
  for (let guard = 0;guard <= state.players.length * 2 + 2; guard++) {
    const next = nextActiveAfter(state, seat);
    if (!next) {
      state.turnPlayerId = null;
      return;
    }
    if (trick.blockedIds.includes(next.id)) {
      trick.blockedIds = trick.blockedIds.filter((id) => id !== next.id);
      trick.actions[next.id] = "skip";
      trick.passes += 1;
      log(state, `${next.name} pulou uma vez por causa do bloqueio! Agora volta a jogar normal.`);
      if (maybeEndTrick(state))
        return;
      seat = seatOf(state, next.id);
      continue;
    }
    state.turnPlayerId = next.id;
    scheduleBot(state);
    return;
  }
  state.turnPlayerId = null;
}
function applyBlockChoice(state, holder, targetId) {
  const trick = state.trick;
  if (!trick)
    return;
  trick.blockChoice = null;
  const target = targetId ? state.players.find((p) => p.id === targetId) : null;
  if (target && target.id !== holder.id && target.hand.length > 0) {
    if (!trick.blockedIds.includes(target.id))
      trick.blockedIds.push(target.id);
    holder.lastBlockTargetId = target.id;
    log(state, `${holder.name} usou o Pular o Pr\xF3ximo: ${target.name} vai pular uma vez s\xF3, na pr\xF3xima vez dele!`);
  } else {
    log(state, `${holder.name} n\xE3o bloqueou ningu\xE9m desta vez.`);
  }
  advanceTurnFrom(state, seatOf(state, holder.id));
}
function botChooseBlock(state, bot) {
  const trick = state.trick;
  if (!trick?.blockChoice)
    return;
  const profile = botProfile(state);
  const candidates = activePlayers(state).filter((p) => p.id !== bot.id && !trick.blockedIds.includes(p.id));
  if (candidates.length === 0 || Math.random() < profile.blockNone) {
    applyBlockChoice(state, bot, null);
    return;
  }
  const fresh = candidates.filter((p) => p.id !== bot.lastBlockTargetId);
  let pool = fresh.length > 0 ? fresh : candidates;
  const human = soloHuman(state);
  if (human && pool.length > 1 && pool.some((p) => p.id === human.id) && Math.random() >= profile.blockHuman) {
    pool = pool.filter((p) => p.id !== human.id);
  }
  const threat = [...pool].sort((a, b) => a.hand.length - b.hand.length)[0];
  const target = threat && threat.hand.length <= 2 && Math.random() < profile.blockThreat ? threat : pool[Math.floor(Math.random() * pool.length)];
  applyBlockChoice(state, bot, target?.id ?? null);
}
function applyPlay(state, player, cards) {
  const trick = state.trick;
  if (!trick)
    return;
  const isExtraTurn = trick.extraTurnFor === player.id;
  const classified = classifyPlay(player, cards, trick.currentPlay, state.roundMode);
  if (classified.kind === "carta-baixa")
    player.cartaBaixaUsed = true;
  player.night.kings += cards.filter((c) => c.rank === KING_RANK).length;
  player.hand = player.hand.filter((c) => !cards.some((played) => played.id === c.id));
  trick.currentPlay = {
    playerId: player.id,
    playerName: player.name,
    seat: seatOf(state, player.id),
    cards: classified.cards,
    kind: classified.kind,
    effectiveRank: classified.effectiveRank,
    effectiveCount: classified.effectiveCount
  };
  trick.plays.push(trick.currentPlay);
  trick.passes = 0;
  trick.actions[player.id] = "play";
  if (isExtraTurn)
    trick.extraTurnFor = null;
  log(state, describePlay(player.name, classified));
  if (player.hand.length === 0 && player.place === null) {
    player.place = state.placements.length + 1;
    state.placements.push(player.id);
    log(state, `${player.name} ficou sem cartas! (${player.place}\xBA lugar)`);
  }
  if (activePlayers(state).length <= 1) {
    finishMatch(state);
    return;
  }
  if (classified.kind !== "carta-baixa" && cards.some((c) => c.rank === instantRank(state.roundMode))) {
    const leader = player.hand.length > 0 ? player : nextActiveAfter(state, seatOf(state, player.id));
    if (leader) {
      closeTrick(state, leader, player.name);
      log(state, `${player.name} jogou ${rankLabel(instantRank(state.roundMode))} e ganhou a mesa na hora! ${leader.name} abre a pr\xF3xima: ${state.roundMode === "pares" ? "um par de cartas iguais" : "1 carta ou mais cartas iguais"}.`);
      botTaunt(state, player, "vai tomar shot", 0.5);
      return;
    }
  }
  if (classified.kind !== "normal")
    botTaunt(state, player, "kkkkk", 0.4);
  if (hasPower(player, "duas-vezes") && !isExtraTurn && player.hand.length > 0) {
    trick.extraTurnFor = player.id;
    state.turnPlayerId = player.id;
    log(state, `${player.name} tem Jogar Duas Vezes: joga de novo por cima da pr\xF3pria carta!`);
    scheduleBot(state);
    return;
  }
  if (hasPower(player, "pular-proximo") && activePlayers(state).length > 1) {
    const now = Date.now();
    trick.blockChoice = {
      holderId: player.id,
      deadline: isOfficialRoom(state) ? now + BLOCK_CHOICE_MS : null,
      chooseAt: now + 1200
    };
    state.turnPlayerId = null;
    state.botMoveAt = null;
    log(state, `${player.name} tem Pular o Pr\xF3ximo: est\xE1 escolhendo quem vai pular uma vez (ou ningu\xE9m)\u2026`);
    return;
  }
  advanceTurnFrom(state, seatOf(state, player.id));
}
function maybeEndTrick(state) {
  const trick = state.trick;
  if (!trick?.currentPlay || trick.pendingLeaderId || state.phase !== "playing")
    return false;
  const winningPlay = [...trick.plays].reverse().find((play) => play.kind !== "carta-baixa") ?? trick.currentPlay;
  const winner = state.players.find((p) => p.id === winningPlay.playerId);
  const winnerActive = !!winner && winner.hand.length > 0;
  const passesNeeded = winnerActive ? activePlayers(state).length - 1 : activePlayers(state).length;
  if (trick.passes < passesNeeded)
    return false;
  const leader = winnerActive ? winner : nextActiveAfter(state, winningPlay.seat);
  if (!leader)
    return false;
  closeTrick(state, leader, winningPlay.playerName);
  log(state, `${trick.winnerName} ganhou a mesa! ${leader.name} abre a pr\xF3xima: 1 carta ou mais cartas iguais.`);
  return true;
}
function applyPass(state, player) {
  const trick = state.trick;
  if (!trick)
    return;
  if (trick.extraTurnFor === player.id) {
    trick.extraTurnFor = null;
    log(state, `${player.name} n\xE3o jogou de novo. A vez passa pro pr\xF3ximo.`);
    advanceTurnFrom(state, seatOf(state, player.id));
    return;
  }
  trick.actions[player.id] = "pass";
  trick.passes += 1;
  player.night.passes += 1;
  if (state.roundMode === "gole") {
    player.night.goles += 1;
    log(state, `${player.name} passou e tomou um gole! \uD83E\uDD43`);
  } else {
    log(state, `${player.name} passou.`);
  }
  botTaunt(state, player, "foi mal", 0.12);
  if (maybeEndTrick(state))
    return;
  advanceTurnFrom(state, seatOf(state, player.id));
}
var BOT_PROFILE_NORMAL = {
  pass: 0.2,
  breakSet: 0.3,
  jump: 0.25,
  kSave: 0.7,
  passVsHuman: 0,
  urgentPass: 0,
  leadWaste: 0,
  forgetPower: 0,
  declineExtra: 0,
  cartaBaixa: 0.75,
  troca: 0.35,
  blockNone: 0.25,
  blockHuman: 1,
  blockThreat: 0.6
};
var BOT_PROFILE_SOLO_SUAVE = {
  pass: 0.235,
  breakSet: 0.345,
  jump: 0.295,
  kSave: 0.62,
  passVsHuman: 0.05,
  urgentPass: 0.03,
  leadWaste: 0.05,
  forgetPower: 0.1,
  declineExtra: 0.12,
  cartaBaixa: 0.68,
  troca: 0.3,
  blockNone: 0.32,
  blockHuman: 0.6,
  blockThreat: 0.52
};
var BOT_PROFILE_SOLO_FORTE = {
  pass: 0.27,
  breakSet: 0.4,
  jump: 0.35,
  kSave: 0.5,
  passVsHuman: 0.1,
  urgentPass: 0.07,
  leadWaste: 0.1,
  forgetPower: 0.18,
  declineExtra: 0.24,
  cartaBaixa: 0.55,
  troca: 0.22,
  blockNone: 0.44,
  blockHuman: 0.45,
  blockThreat: 0.42
};
function soloHuman(state) {
  const humans = state.players.filter((p) => !p.isBot);
  const bots = state.players.length - humans.length;
  return humans.length === 1 && bots > 0 ? humans[0] ?? null : null;
}
function botProfile(state) {
  if (!soloHuman(state))
    return BOT_PROFILE_NORMAL;
  const bots = state.players.filter((p) => p.isBot).length;
  const t = Math.min(1.6, Math.max(0, (bots - 3) / 2));
  const lerp = (a, b) => a + (b - a) * t;
  return {
    pass: lerp(BOT_PROFILE_SOLO_SUAVE.pass, BOT_PROFILE_SOLO_FORTE.pass),
    breakSet: lerp(BOT_PROFILE_SOLO_SUAVE.breakSet, BOT_PROFILE_SOLO_FORTE.breakSet),
    jump: lerp(BOT_PROFILE_SOLO_SUAVE.jump, BOT_PROFILE_SOLO_FORTE.jump),
    kSave: lerp(BOT_PROFILE_SOLO_SUAVE.kSave, BOT_PROFILE_SOLO_FORTE.kSave),
    passVsHuman: lerp(BOT_PROFILE_SOLO_SUAVE.passVsHuman, BOT_PROFILE_SOLO_FORTE.passVsHuman),
    urgentPass: lerp(BOT_PROFILE_SOLO_SUAVE.urgentPass, BOT_PROFILE_SOLO_FORTE.urgentPass),
    leadWaste: lerp(BOT_PROFILE_SOLO_SUAVE.leadWaste, BOT_PROFILE_SOLO_FORTE.leadWaste),
    forgetPower: lerp(BOT_PROFILE_SOLO_SUAVE.forgetPower, BOT_PROFILE_SOLO_FORTE.forgetPower),
    declineExtra: lerp(BOT_PROFILE_SOLO_SUAVE.declineExtra, BOT_PROFILE_SOLO_FORTE.declineExtra),
    cartaBaixa: lerp(BOT_PROFILE_SOLO_SUAVE.cartaBaixa, BOT_PROFILE_SOLO_FORTE.cartaBaixa),
    troca: lerp(BOT_PROFILE_SOLO_SUAVE.troca, BOT_PROFILE_SOLO_FORTE.troca),
    blockNone: lerp(BOT_PROFILE_SOLO_SUAVE.blockNone, BOT_PROFILE_SOLO_FORTE.blockNone),
    blockHuman: lerp(BOT_PROFILE_SOLO_SUAVE.blockHuman, BOT_PROFILE_SOLO_FORTE.blockHuman),
    blockThreat: lerp(BOT_PROFILE_SOLO_SUAVE.blockThreat, BOT_PROFILE_SOLO_FORTE.blockThreat)
  };
}
function botUsePowers(state, bot, profile) {
  const opponents = state.players.filter((p) => p.id !== bot.id && p.hand.length > 0);
  if (opponents.length === 0)
    return;
  if (hasPower(bot, "olho") && !bot.olhoUsed && Math.random() < 0.5) {
    bot.olhoUsed = true;
    const target = opponents[Math.floor(Math.random() * opponents.length)];
    if (target)
      log(state, `${bot.name} usou o Olho Dourado e espiou a m\xE3o de ${target.name}!`);
  }
  if (hasPower(bot, "troca") && !bot.trocaUsed && bot.hand.length > 1 && Math.random() < profile.troca) {
    const target = opponents[Math.floor(Math.random() * opponents.length)];
    if (!target)
      return;
    const mode = state.roundMode;
    const weakest = [...bot.hand].sort((a, b) => strength(a.rank, mode) - strength(b.rank, mode))[0];
    const received = target.hand[Math.floor(Math.random() * target.hand.length)];
    if (!weakest || !received)
      return;
    bot.trocaUsed = true;
    bot.hand = sortHand([...bot.hand.filter((c) => c.id !== weakest.id), received], mode);
    target.hand = sortHand([...target.hand.filter((c) => c.id !== received.id), weakest], mode);
    log(state, `${bot.name} usou a Troca Dourada e trocou uma carta com ${target.name}!`);
  }
}
function botMove(state, bot) {
  const trick = state.trick;
  if (!trick)
    return;
  const profile = botProfile(state);
  botUsePowers(state, bot, profile);
  const groups = new Map;
  for (const card of bot.hand) {
    const group = groups.get(card.rank) ?? [];
    group.push(card);
    groups.set(card.rank, group);
  }
  const mode = state.roundMode;
  const ranksAsc = [...groups.keys()].sort((a, b) => strength(a, mode) - strength(b, mode));
  if (!trick.currentPlay) {
    if (mode === "pares") {
      const pairRank = ranksAsc.find((r) => (groups.get(r) ?? []).length >= 2);
      if (pairRank !== undefined) {
        applyPlay(state, bot, (groups.get(pairRank) ?? []).slice(0, 2));
      } else {
        const weakest = ranksAsc[0];
        if (weakest !== undefined)
          applyPlay(state, bot, (groups.get(weakest) ?? []).slice(0, 1));
      }
      return;
    }
    if (Math.random() < profile.leadWaste && bot.hand.length > 4) {
      const highRanks = ranksAsc.filter((r) => strength(r, mode) >= 9 && (groups.get(r) ?? []).length < bot.hand.length);
      const wasteRank = highRanks[Math.floor(Math.random() * highRanks.length)];
      if (wasteRank !== undefined) {
        applyPlay(state, bot, (groups.get(wasteRank) ?? []).slice(0, 1));
        return;
      }
    }
    const lowest = ranksAsc[0];
    if (lowest === undefined)
      return;
    const group = groups.get(lowest) ?? [];
    if (group.length === bot.hand.length) {
      applyPlay(state, bot, group);
    } else if (group.length > 1 && Math.random() < profile.breakSet) {
      applyPlay(state, bot, group.slice(0, 1));
    } else {
      applyPlay(state, bot, group.slice(0, Math.min(group.length, 3)));
    }
    return;
  }
  const requiredCount = trick.currentPlay.effectiveCount;
  const requiredRank = trick.currentPlay.effectiveRank;
  const winner = state.players.find((p) => p.id === trick.currentPlay?.playerId);
  const isExtraTurn = trick.extraTurnFor === bot.id;
  const candidates = [];
  const forgetPower = Math.random() < profile.forgetPower;
  const stronger = (r) => strength(r, mode) > strength(requiredRank, mode);
  for (const rank of ranksAsc) {
    const group = groups.get(rank) ?? [];
    if (stronger(rank) && group.length >= requiredCount) {
      candidates.push({ cards: group.slice(0, requiredCount), effectiveRank: rank });
    }
    if (!forgetPower && hasPower(bot, "espelho") && rank === requiredRank && group.length >= requiredCount) {
      candidates.push({ cards: group.slice(0, requiredCount), effectiveRank: rank });
    }
    if (!forgetPower && hasPower(bot, "dobrada") && requiredCount === 2 && stronger(rank) && group.length >= 1) {
      candidates.push({ cards: group.slice(0, 1), effectiveRank: rank });
    }
  }
  if (!forgetPower && hasPower(bot, "sequencia") && requiredCount >= 2) {
    for (const weakest of ranksAsc) {
      if (!stronger(weakest))
        continue;
      const cards = [];
      for (let i = 0;i < requiredCount; i++) {
        const r = mode === "invertida" ? weakest - i : weakest + i;
        const card = (groups.get(r) ?? [])[0];
        if (card)
          cards.push(card);
      }
      if (cards.length === requiredCount) {
        candidates.push({ cards, effectiveRank: weakest });
        break;
      }
    }
  }
  candidates.sort((a, b) => strength(a.effectiveRank, mode) - strength(b.effectiveRank, mode) || a.cards.length - b.cards.length);
  if (candidates.length === 0) {
    if (hasPower(bot, "carta-baixa") && !bot.cartaBaixaUsed && Math.random() < profile.cartaBaixa) {
      const lower = ranksAsc.filter((r) => strength(r, mode) < strength(requiredRank, mode) && (groups.get(r) ?? []).length >= requiredCount).sort((a, b) => strength(b, mode) - strength(a, mode))[0];
      if (lower !== undefined) {
        applyPlay(state, bot, (groups.get(lower) ?? []).slice(0, requiredCount));
        return;
      }
    }
    applyPass(state, bot);
    return;
  }
  if (isExtraTurn && Math.random() < profile.declineExtra) {
    applyPass(state, bot);
    return;
  }
  const urgent = (winner?.hand.length ?? 9) <= 2 || bot.hand.length <= 3;
  if (!isExtraTurn) {
    if (!urgent && Math.random() < profile.pass) {
      applyPass(state, bot);
      return;
    }
    if (urgent && Math.random() < profile.urgentPass) {
      applyPass(state, bot);
      return;
    }
    const human = soloHuman(state);
    if (human && winner?.id === human.id && Math.random() < profile.passVsHuman) {
      applyPass(state, bot);
      return;
    }
  }
  let pick = candidates[0];
  if (candidates.length > 1 && Math.random() < profile.jump) {
    pick = candidates[Math.floor(Math.random() * candidates.length)] ?? pick;
  }
  if (!pick) {
    applyPass(state, bot);
    return;
  }
  if (pick.cards.some((c) => c.rank === instantRank(mode)) && bot.hand.length > 6 && (winner?.hand.length ?? 9) > 1) {
    if (Math.random() < profile.kSave) {
      applyPass(state, bot);
      return;
    }
  }
  applyPlay(state, bot, pick.cards);
}
function shuffleSeats(state) {
  for (let i = state.players.length - 1;i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = state.players[i];
    const b = state.players[j];
    if (a && b) {
      state.players[i] = b;
      state.players[j] = a;
    }
  }
}
function advanceTimed(state) {
  const now = Date.now();
  if (state.vote?.deadline && now >= state.vote.deadline) {
    resolveVote(state);
    maybeStartNext(state);
    return true;
  }
  if (state.phase !== "playing" || !state.trick)
    return false;
  const trick = state.trick;
  if (trick.blockChoice) {
    const holder = state.players.find((p) => p.id === trick.blockChoice?.holderId);
    if (!holder) {
      trick.blockChoice = null;
      return true;
    }
    if (holder.isBot && now >= trick.blockChoice.chooseAt) {
      botChooseBlock(state, holder);
      return true;
    }
    if (trick.blockChoice.deadline && now >= trick.blockChoice.deadline) {
      applyBlockChoice(state, holder, null);
      return true;
    }
    return false;
  }
  if (trick.pendingLeaderId) {
    if (trick.clearAt !== null && now < trick.clearAt)
      return false;
    const leader = state.players.find((p) => p.id === trick.pendingLeaderId && p.hand.length > 0) ?? nextActiveAfter(state, trick.currentPlay?.seat ?? -1);
    if (!leader)
      return false;
    state.trick = newTrick(leader.id);
    state.turnPlayerId = leader.id;
    scheduleBot(state, 900);
    return true;
  }
  const current = state.players.find((p) => p.id === state.turnPlayerId);
  if (!current?.isBot)
    return false;
  if (state.botMoveAt === null) {
    scheduleBot(state, 800);
    return true;
  }
  if (now < state.botMoveAt)
    return false;
  state.botMoveAt = null;
  botMove(state, current);
  return true;
}
function maybeStartNext(state) {
  if (state.phase !== "finished" || state.championshipOver)
    return false;
  if (state.vote)
    return false;
  if (state.players.length < MIN_PLAYERS)
    return false;
  const humansReady = state.players.every((p) => p.isBot || p.readyNext);
  if (!humansReady)
    return false;
  const presidente = state.players.find((p) => p.title === "Presidente");
  startMatch(state, true, presidente?.id ?? state.players[0]?.id ?? state.hostId);
  return true;
}
function newPlayer(name, isBot) {
  return {
    id: crypto.randomUUID(),
    token: isBot ? null : crypto.randomUUID(),
    name,
    isBot,
    hand: [],
    place: null,
    title: null,
    readyNext: isBot,
    lastSeen: Date.now(),
    exchangeNote: null,
    powers: [],
    olhoUsed: false,
    cartaBaixaUsed: false,
    trocaUsed: false,
    escudoUsed: false,
    stats: emptyStats(),
    shotsTaken: 0,
    drunkLevel: 0,
    lastShotAmount: 0,
    lastShotRound: 0,
    night: emptyNight(),
    lastTauntAt: 0,
    lastBlockTargetId: null
  };
}
var BOT_NAMES = ["Bot Z\xE9", "Bot Maria", "Bot Tonho", "Bot L\xFAcia", "Bot Beto", "Bot Nina", "Bot Rafa"];
function roomCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0;i < 4; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}
async function bumpScore(ctx, name, delta) {
  const db = ctx.db();
  const nameKey = name.trim().toLowerCase();
  const rows = await db.select().from(officialScores).where(eq(officialScores.nameKey, nameKey)).limit(1);
  const existing = rows[0];
  if (existing) {
    await db.update(officialScores).set({
      name: name.trim(),
      vitorias: existing.vitorias + (delta.vitorias ?? 0),
      vices: existing.vices + (delta.vices ?? 0),
      campeonatos: existing.campeonatos + (delta.campeonatos ?? 0),
      rodadas: existing.rodadas + (delta.rodadas ?? 0),
      updatedAt: new Date
    }).where(eq(officialScores.id, existing.id));
  } else {
    await db.insert(officialScores).values({
      name: name.trim(),
      nameKey,
      vitorias: delta.vitorias ?? 0,
      vices: delta.vices ?? 0,
      campeonatos: delta.campeonatos ?? 0,
      rodadas: delta.rodadas ?? 0
    });
  }
}
async function flushScoreEvents(ctx, events) {
  if (events.length === 0)
    return;
  const db = ctx.db();
  for (const event of events) {
    try {
      await db.insert(scoreEvents).values({ id: event.id });
    } catch {
      continue;
    }
    if (event.kind === "partida") {
      for (const entry of event.entries ?? []) {
        await bumpCategoryScore(ctx, entry);
        try {
          await db.insert(matchHistory).values({
            id: `${event.id}-${entry.name.trim().toLowerCase()}`,
            name: entry.name.trim(),
            nameKey: entry.name.trim().toLowerCase(),
            category: entry.category,
            champion: entry.champion ? 1 : 0,
            rodadasVencidas: entry.rodadasVencidas,
            humans: entry.humans,
            bots: entry.bots
          });
        } catch {}
      }
    } else if (event.kind === "round") {
      for (const name of event.participants) {
        await bumpScore(ctx, name, {
          rodadas: 1,
          vitorias: name === event.presidente ? 1 : 0,
          vices: name === event.vice ? 1 : 0
        });
      }
    } else {
      for (const name of event.champions ?? []) {
        await bumpScore(ctx, name, { campeonatos: 1 });
      }
    }
  }
}
async function bumpCategoryScore(ctx, entry) {
  const db = ctx.db();
  const nameKey = entry.name.trim().toLowerCase();
  const rows = await db.select().from(categoryScores).where(and(eq(categoryScores.nameKey, nameKey), eq(categoryScores.category, entry.category))).limit(1);
  const existing = rows[0];
  if (existing) {
    await db.update(categoryScores).set({
      name: entry.name.trim(),
      partidas: existing.partidas + 1,
      vitorias: existing.vitorias + (entry.champion ? 1 : 0),
      rodadasVencidas: existing.rodadasVencidas + entry.rodadasVencidas,
      updatedAt: new Date
    }).where(eq(categoryScores.id, existing.id));
  } else {
    await db.insert(categoryScores).values({
      name: entry.name.trim(),
      nameKey,
      category: entry.category,
      partidas: 1,
      vitorias: entry.champion ? 1 : 0,
      rodadasVencidas: entry.rodadasVencidas
    });
  }
}
var nameKeyOf = (name) => name.trim().toLowerCase();
function friendCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0;i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
}
async function ensureProfile(ctx, name) {
  const db = ctx.db();
  const nameKey = nameKeyOf(name);
  const rows = await db.select().from(profiles).where(eq(profiles.nameKey, nameKey)).limit(1);
  const existing = rows[0];
  if (existing) {
    const patch = { updatedAt: new Date };
    if (existing.name !== name.trim())
      patch.name = name.trim();
    if (!existing.token)
      patch.token = crypto.randomUUID();
    if (patch.name || patch.token) {
      await db.update(profiles).set(patch).where(eq(profiles.id, existing.id));
      if (patch.name)
        existing.name = patch.name;
      if (patch.token)
        existing.token = patch.token;
    }
    return { profile: existing, created: false };
  }
  for (let attempt = 0;attempt < 8; attempt++) {
    const code = friendCode();
    try {
      const inserted = await db.insert(profiles).values({ name: name.trim(), nameKey, friendCode: code, token: crypto.randomUUID() }).returning();
      const row = inserted[0];
      if (row)
        return { profile: row, created: true };
    } catch {
      const again = await db.select().from(profiles).where(eq(profiles.nameKey, nameKey)).limit(1);
      if (again[0])
        return { profile: again[0], created: false };
    }
  }
  throw new Error("N\xE3o deu pra criar seu c\xF3digo de amigo agora. Tenta de novo.");
}
async function authorizeProfile(ctx, name, token) {
  const { profile, created } = await ensureProfile(ctx, name);
  if (!created && (!token || token !== profile.token)) {
    throw new Error(`O nome \u201C${profile.name}\u201D j\xE1 tem perfil criado em outro aparelho, ent\xE3o n\xE3o d\xE1 pra abrir ele daqui. Se \xE9 voc\xEA, usa o aparelho onde criou \u2014 ou escolhe outro nome.`);
  }
  return profile;
}
async function profileData(ctx, name, token) {
  const db = ctx.db();
  const profile = await authorizeProfile(ctx, name, token);
  const now = Date.now();
  await db.update(profiles).set({ updatedAt: new Date(now) }).where(eq(profiles.id, profile.id));
  const roomRows = await db.select().from(rooms).orderBy(desc(rooms.updatedAt)).limit(200);
  const presence = new Map;
  const invites = [];
  for (const row of roomRows) {
    let room;
    try {
      room = parseState(row.state);
    } catch {
      continue;
    }
    for (const player of room.players) {
      if (player.isBot)
        continue;
      const key = nameKeyOf(player.name);
      const prev = presence.get(key);
      if (!prev || player.lastSeen > prev.lastSeen) {
        presence.set(key, { code: room.code, lastSeen: player.lastSeen });
      }
    }
    for (const invite of room.invites) {
      if (invite.toNameKey === profile.nameKey && now - invite.at < 10 * 60000) {
        invites.push({
          id: invite.id,
          fromName: invite.fromName,
          code: invite.code,
          at: invite.at
        });
      }
    }
  }
  invites.sort((a, b) => b.at - a.at);
  const links = await db.select().from(friendships).where(eq(friendships.ownerKey, profile.nameKey));
  const friends = [];
  for (const link of links) {
    const rows = await db.select().from(profiles).where(eq(profiles.nameKey, link.friendKey)).limit(1);
    const friend = rows[0];
    if (!friend)
      continue;
    const seen = presence.get(friend.nameKey);
    const inRoom = seen && now - seen.lastSeen < 45000 ? seen.code : null;
    friends.push({
      name: friend.name,
      friendCode: friend.friendCode,
      online: !!inRoom || now - friend.updatedAt.getTime() < 45000,
      roomCode: inRoom
    });
  }
  friends.sort((a, b) => Number(b.online) - Number(a.online) || a.name.localeCompare(b.name));
  const empty = () => ({ partidas: 0, vitorias: 0, rodadasVencidas: 0 });
  const categories = { oficial: empty(), mista: empty(), bots: empty() };
  const scoreRows = await db.select().from(categoryScores).where(eq(categoryScores.nameKey, profile.nameKey));
  for (const row of scoreRows) {
    categories[row.category] = {
      partidas: row.partidas,
      vitorias: row.vitorias,
      rodadasVencidas: row.rodadasVencidas
    };
  }
  const historyRows = await db.select().from(matchHistory).where(eq(matchHistory.nameKey, profile.nameKey)).orderBy(desc(matchHistory.createdAt)).limit(12);
  const officialRows = await db.select().from(officialScores).where(eq(officialScores.nameKey, profile.nameKey)).limit(1);
  const official = officialRows[0];
  const totalPartidas = categories.oficial.partidas + categories.mista.partidas + categories.bots.partidas;
  const totalVitorias = categories.oficial.vitorias + categories.mista.vitorias + categories.bots.vitorias;
  const totalRodadas = categories.oficial.rodadasVencidas + categories.mista.rodadasVencidas + categories.bots.rodadasVencidas;
  const titles = [];
  const earn = (id, label, detail, ok) => {
    if (ok)
      titles.push({ id, label, detail });
  };
  earn("estreante", "Estreante", "terminou a primeira partida", totalPartidas >= 1);
  earn("rei-da-mesa", "Rei da Mesa", `${totalVitorias} vit\xF3rias de partida`, totalVitorias >= 3);
  earn("presidente-nato", "Presidente Nato", `${totalRodadas} rodadas vencidas no total`, totalRodadas >= 10);
  earn("cacador-de-bots", "Ca\xE7ador de Bots", `${categories.bots.vitorias} vit\xF3rias contra bots`, categories.bots.vitorias >= 3);
  earn("sobrevivente", "Sobrevivente da Mista", `${categories.mista.vitorias} vit\xF3rias em partidas mistas`, categories.mista.vitorias >= 3);
  earn("lenda-oficial", "Lenda Oficial", `${official?.campeonatos ?? 0}\xD7 campe\xE3o oficial`, (official?.campeonatos ?? 0) >= 1);
  earn("quase-la", "Quase L\xE1", `${official?.vices ?? 0}\xD7 Vice em rodada oficial`, (official?.vices ?? 0) >= 3);
  earn("veterano", "Veterano da Noite", `${totalPartidas} partidas completas`, totalPartidas >= 10);
  return {
    name: profile.name,
    friendCode: profile.friendCode,
    profileToken: profile.token ?? "",
    friends,
    invites: invites.slice(0, 5),
    titles,
    categories,
    history: historyRows.map((r) => ({
      id: r.id,
      category: r.category,
      champion: r.champion === 1,
      rodadasVencidas: r.rodadasVencidas,
      humans: r.humans,
      bots: r.bots,
      at: r.createdAt.getTime()
    }))
  };
}
async function areFriends(ctx, aName, bName) {
  const db = ctx.db();
  const rows = await db.select().from(friendships).where(and(eq(friendships.ownerKey, nameKeyOf(aName)), eq(friendships.friendKey, nameKeyOf(bName)))).limit(1);
  return rows.length > 0;
}
function startNewChampionship(state, fallbackLeaderId) {
  state.championshipNumber += 1;
  state.matchNumber = 0;
  state.championshipOver = false;
  state.roundHistory = [];
  resetGolden(state);
  state.vote = null;
  state.lastVoteResult = null;
  state.pendingRoundMode = null;
  for (const p of state.players) {
    p.title = null;
    p.stats = emptyStats();
    p.shotsTaken = 0;
    p.drunkLevel = 0;
    p.lastShotAmount = 0;
    p.lastShotRound = 0;
    p.readyNext = p.isBot;
  }
  log(state, "Nova partida! Rodada de defini\xE7\xE3o primeiro: ela n\xE3o conta pras vit\xF3rias.");
  shuffleSeats(state);
  const leader = state.players[Math.floor(Math.random() * state.players.length)];
  startMatch(state, false, leader?.id ?? fallbackLeaderId);
}
var Actions = {
  createRoom: defineAction({
    description: "Creates a new game room and returns its 4-letter code plus the host's session.",
    request: object({ name: nameField }),
    response: sessionResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const { profile, created } = await ensureProfile(ctx, args.name);
      const host = newPlayer(args.name, false);
      for (let attempt = 0;attempt < 8; attempt++) {
        const code = roomCode();
        const state = {
          code,
          hostId: host.id,
          phase: "lobby",
          matchNumber: 0,
          championshipNumber: 1,
          championshipOver: false,
          roundHistory: [],
          pendingScoreEvents: [],
          players: [host],
          turnPlayerId: null,
          trick: null,
          botMoveAt: null,
          placements: [],
          goldenUsed: [],
          lastGolden: null,
          goldenSeq: 0,
          goldenSorteioCount: 0,
          rasgadoExtraUsed: false,
          invites: [],
          roundMode: "normal",
          pendingRoundMode: null,
          taunts: [],
          tauntSeq: 0,
          vote: null,
          voteSeq: 0,
          lastVoteResult: null,
          log: [`${host.name} criou a sala. Manda o c\xF3digo ${code} pros amigos!`]
        };
        try {
          await db.insert(rooms).values({ code, state: JSON.stringify(state) });
        } catch {
          continue;
        }
        ctx.invalidateQueries();
        return {
          code,
          token: host.token ?? "",
          playerId: host.id,
          profileToken: created ? profile.token : null,
          state: publicState(state, host, 1)
        };
      }
      throw new Error("N\xE3o deu pra criar a sala agora. Tenta de novo.");
    }
  }),
  joinRoom: defineAction({
    description: "Joins a room by its 4-letter code. Rejoining with the same name after being away reclaims your seat.",
    request: object({ code: codeField, name: nameField }),
    response: sessionResponse,
    async handler(ctx, args) {
      const { profile, created } = await ensureProfile(ctx, args.name);
      const code = args.code.toUpperCase();
      const { state, version, result } = await withRoom(ctx, code, (state) => {
        const existing = state.players.find((p) => !p.isBot && p.name.toLowerCase() === args.name.toLowerCase());
        if (existing) {
          if (Date.now() - existing.lastSeen < 60000) {
            throw new Error("J\xE1 tem algu\xE9m com esse nome na sala. Escolhe outro nome.");
          }
          existing.token = crypto.randomUUID();
          existing.lastSeen = Date.now();
          log(state, `${existing.name} voltou pra sala.`);
          return existing;
        }
        if (state.phase === "playing") {
          throw new Error("A partida j\xE1 come\xE7ou. Espera terminar pra entrar na pr\xF3xima.");
        }
        if (state.players.length >= MAX_PLAYERS) {
          throw new Error("A sala j\xE1 est\xE1 cheia (8 jogadores).");
        }
        const player = newPlayer(args.name, false);
        state.players.push(player);
        state.invites = state.invites.filter((invite) => invite.toNameKey !== nameKeyOf(args.name));
        log(state, `${player.name} entrou na sala.`);
        return player;
      });
      ctx.invalidateQueries();
      return {
        code,
        token: result.token ?? "",
        playerId: result.id,
        profileToken: created ? profile.token : null,
        state: publicState(state, result, version)
      };
    }
  }),
  getState: defineAction({
    description: "Returns the room state filtered for the requesting player (only their own hand). Clients poll this to stay in sync.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const row = await loadRoom(ctx, code);
      if (!row)
        throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
      const state = parseState(row.state);
      const me = findMe(state, args.token);
      const now = Date.now();
      const advanced = advanceTimed(state);
      if (advanced || now - me.lastSeen > 8000) {
        me.lastSeen = now;
        const db = ctx.db();
        const updated = await db.update(rooms).set({
          state: JSON.stringify(state),
          version: advanced ? row.version + 1 : row.version,
          updatedAt: new Date
        }).where(and(eq(rooms.id, row.id), eq(rooms.version, row.version))).returning();
        if (updated.length > 0) {
          if (advanced) {
            await flushScoreEvents(ctx, state.pendingScoreEvents);
            ctx.invalidateQueries();
          }
          return { state: publicState(state, me, advanced ? row.version + 1 : row.version) };
        }
        const fresh = await loadRoom(ctx, code);
        if (!fresh)
          throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
        const freshState = parseState(fresh.state);
        return { state: publicState(freshState, findMe(freshState, args.token), fresh.version) };
      }
      return { state: publicState(state, me, row.version) };
    }
  }),
  startGame: defineAction({
    description: "Host starts a partida from the lobby (4\u20138 players): round 1 defines titles, then 5 counted rounds.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode come\xE7ar a partida.");
        if (state.phase !== "lobby")
          throw new Error("A partida j\xE1 come\xE7ou.");
        if (state.players.length < MIN_PLAYERS) {
          throw new Error(`Precisa de pelo menos ${MIN_PLAYERS} jogadores pra come\xE7ar.`);
        }
        state.matchNumber = 0;
        state.championshipOver = false;
        state.roundHistory = [];
        resetGolden(state);
        state.vote = null;
        state.lastVoteResult = null;
        state.pendingRoundMode = null;
        state.taunts = [];
        for (const p of state.players) {
          p.title = null;
          p.stats = emptyStats();
          p.shotsTaken = 0;
          p.drunkLevel = 0;
          p.lastShotAmount = 0;
          p.lastShotRound = 0;
          p.night = emptyNight();
        }
        shuffleSeats(state);
        const leader = state.players[Math.floor(Math.random() * state.players.length)];
        startMatch(state, false, leader?.id ?? me.id);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  addBot: defineAction({
    description: "Host adds a bot player (lobby or between matches), handy for testing or filling the table.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode adicionar bot.");
        if (state.phase === "playing")
          throw new Error("N\xE3o d\xE1 pra adicionar bot no meio da partida.");
        if (state.players.length >= MAX_PLAYERS)
          throw new Error("A sala j\xE1 est\xE1 cheia (8 jogadores).");
        const used = new Set(state.players.map((p) => p.name));
        const name = BOT_NAMES.find((n) => !used.has(n)) ?? `Bot ${state.players.length + 1}`;
        const bot = newPlayer(name, true);
        state.players.push(bot);
        log(state, `${name} entrou na sala.`);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  removePlayer: defineAction({
    description: "Host removes a player (usually a bot) from the lobby or between matches.",
    request: object({ ...authFields, playerId: string2().min(1) }),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode tirar algu\xE9m.");
        if (state.phase === "playing")
          throw new Error("N\xE3o d\xE1 pra tirar algu\xE9m no meio da partida.");
        if (args.playerId === state.hostId)
          throw new Error("Voc\xEA n\xE3o pode se tirar da pr\xF3pria sala.");
        const target = state.players.find((p) => p.id === args.playerId);
        if (!target)
          throw new Error("Jogador n\xE3o encontrado.");
        state.players = state.players.filter((p) => p.id !== args.playerId);
        log(state, `${target.name} saiu da sala.`);
        maybeStartNext(state);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  playCards: defineAction({
    description: "Plays the selected cards: 1+ equal cards when leading, or the same count of a higher rank when following \u2014 or a carta dourada power play (sequ\xEAncia, espelho, carta dobrada) when the player holds that power.",
    request: object({
      ...authFields,
      cardIds: array(string2().min(1)).min(1).max(HAND_SIZE)
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "playing" || !state.trick)
          throw new Error("N\xE3o tem partida rolando.");
        if (state.turnPlayerId !== me.id)
          throw new Error("Ainda n\xE3o \xE9 a sua vez.");
        const cards = args.cardIds.map((id) => me.hand.find((c) => c.id === id));
        if (cards.some((c) => !c))
          throw new Error("Essas cartas n\xE3o est\xE3o na sua m\xE3o.");
        const played = cards.filter((c) => !!c);
        classifyPlay(me, played, state.trick.currentPlay, state.roundMode);
        applyPlay(state, me, played);
        scheduleBot(state);
        return me;
      });
      await flushScoreEvents(ctx, state.pendingScoreEvents);
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  passTurn: defineAction({
    description: "Passes the turn when the player can't (or doesn't want to) beat the current play.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "playing" || !state.trick)
          throw new Error("N\xE3o tem partida rolando.");
        if (state.turnPlayerId !== me.id)
          throw new Error("Ainda n\xE3o \xE9 a sua vez.");
        if (!state.trick.currentPlay) {
          throw new Error("Voc\xEA come\xE7a a rodada: tem que jogar pelo menos 1 carta.");
        }
        applyPass(state, me);
        scheduleBot(state);
        return me;
      });
      await flushScoreEvents(ctx, state.pendingScoreEvents);
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  skipTurn: defineAction({
    description: "Skips the current player's turn: only if they went offline, or (official matches only) by the host. Outside official matches there is no waiting-time limit to play a card.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (state.phase !== "playing" || !state.trick)
          throw new Error("N\xE3o tem partida rolando.");
        const current = state.players.find((p) => p.id === state.turnPlayerId);
        if (!current || current.isBot)
          throw new Error("N\xE3o tem vez pra pular agora.");
        if (current.id === me.id)
          throw new Error("\xC9 a sua vez: joga ou passa.");
        const official = isOfficialRoom(state);
        const offline = Date.now() - current.lastSeen > (official ? 30000 : 60000);
        if (!offline && !(official && me.id === state.hostId)) {
          throw new Error(official ? "S\xF3 quem criou a sala pode pular a vez de algu\xE9m online." : "Fora das oficiais n\xE3o tem tempo de espera pra jogar: s\xF3 d\xE1 pra pular quem ficou offline.");
        }
        log(state, `A vez de ${current.name} foi pulada.`);
        if (state.trick.currentPlay) {
          applyPass(state, current);
        } else if (state.roundMode === "pares") {
          const sorted = [...current.hand].sort((a, b) => strength(a.rank, state.roundMode) - strength(b.rank, state.roundMode));
          const pairFirst = sorted.find((c) => sorted.filter((h) => h.rank === c.rank).length >= 2);
          if (pairFirst) {
            applyPlay(state, current, sorted.filter((c) => c.rank === pairFirst.rank).slice(0, 2));
          } else if (sorted[0]) {
            applyPlay(state, current, [sorted[0]]);
          }
        } else {
          const lowest = [...current.hand].sort((a, b) => strength(a.rank, state.roundMode) - strength(b.rank, state.roundMode))[0];
          if (lowest)
            applyPlay(state, current, [lowest]);
        }
        scheduleBot(state);
        return me;
      });
      await flushScoreEvents(ctx, state.pendingScoreEvents);
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  readyNext: defineAction({
    description: "Marks (or unmarks) Play for the next round; when everyone marked, the next round starts with the card exchange. After the partida ends this is the revanche: when every human taps it, a fresh partida starts in the same room.",
    request: object({ ...authFields, ready: boolean2() }),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "finished")
          throw new Error("A rodada ainda n\xE3o terminou.");
        me.readyNext = args.ready;
        if (state.championshipOver) {
          if (args.ready)
            log(state, `${me.name} quer revanche!`);
          const humansReady = state.players.every((p) => p.isBot || p.readyNext);
          if (humansReady && !state.vote && state.players.length >= MIN_PLAYERS) {
            startNewChampionship(state, me.id);
          }
          return me;
        }
        if (args.ready)
          log(state, `${me.name} marcou Play pra pr\xF3xima rodada.`);
        maybeStartNext(state);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  forceNextMatch: defineAction({
    description: "Host starts the next round right away, without waiting for everyone's Play.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode come\xE7ar assim.");
        if (state.phase !== "finished")
          throw new Error("A rodada ainda n\xE3o terminou.");
        if (state.championshipOver) {
          throw new Error("A partida acabou! Come\xE7a uma nova partida.");
        }
        if (state.vote)
          throw new Error("Tem vota\xE7\xE3o rolando! Espera ela fechar pra come\xE7ar.");
        if (state.players.length < MIN_PLAYERS) {
          throw new Error(`Precisa de pelo menos ${MIN_PLAYERS} jogadores pra pr\xF3xima rodada.`);
        }
        const presidente = state.players.find((p) => p.title === "Presidente");
        startMatch(state, true, presidente?.id ?? state.players[0]?.id ?? me.id);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  backToLobby: defineAction({
    description: "Host sends everyone back to the waiting room, ending the current match.",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode voltar pra espera.");
        state.phase = "lobby";
        state.trick = null;
        state.turnPlayerId = null;
        state.botMoveAt = null;
        state.placements = [];
        if (state.matchNumber > 0)
          state.championshipNumber += 1;
        state.matchNumber = 0;
        state.championshipOver = false;
        state.roundHistory = [];
        resetGolden(state);
        state.vote = null;
        state.lastVoteResult = null;
        state.pendingRoundMode = null;
        state.roundMode = "normal";
        for (const p of state.players) {
          p.hand = [];
          p.place = null;
          p.title = null;
          p.readyNext = p.isBot;
          p.exchangeNote = null;
          p.stats = emptyStats();
          p.shotsTaken = 0;
          p.drunkLevel = 0;
          p.lastShotAmount = 0;
          p.lastShotRound = 0;
        }
        log(state, "Todo mundo voltou pra sala de espera.");
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  leaveRoom: defineAction({
    description: "Leaves the room; mid-match the player's cards are discarded and the game continues.",
    request: object(authFields),
    response: okResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const db = ctx.db();
      for (let attempt = 0;attempt < 6; attempt++) {
        const row = await loadRoom(ctx, code);
        if (!row)
          return { ok: true };
        const state = parseState(row.state);
        const me = state.players.find((p) => p.token !== null && p.token === args.token);
        if (!me)
          return { ok: true };
        const wasTurn = state.turnPlayerId === me.id;
        if (state.trick?.extraTurnFor === me.id)
          state.trick.extraTurnFor = null;
        const wasChoosingBlock = state.trick?.blockChoice?.holderId === me.id;
        if (state.trick) {
          state.trick.blockedIds = state.trick.blockedIds.filter((id) => id !== me.id);
          if (wasChoosingBlock)
            state.trick.blockChoice = null;
        }
        const mySeat = seatOf(state, me.id);
        state.players = state.players.filter((p) => p.id !== me.id);
        state.placements = state.placements.filter((id) => id !== me.id);
        if (state.vote) {
          delete state.vote.sentenceVotes[me.id];
          delete state.vote.nextVotes[me.id];
          if (voteComplete(state))
            resolveVote(state);
        }
        log(state, `${me.name} saiu da sala.`);
        if (!state.players.some((p) => !p.isBot)) {
          await flushScoreEvents(ctx, state.pendingScoreEvents);
          await db.delete(rooms).where(eq(rooms.id, row.id));
          ctx.invalidateQueries();
          return { ok: true };
        }
        if (state.hostId === me.id) {
          const newHost = state.players.find((p) => !p.isBot) ?? state.players[0];
          if (newHost) {
            state.hostId = newHost.id;
            log(state, `${newHost.name} agora \xE9 o dono da sala.`);
          }
        }
        if (state.phase === "playing" && state.trick) {
          if (activePlayers(state).length <= 1) {
            finishMatch(state);
          } else {
            if (!state.trick.currentPlay && state.trick.leaderId === me.id) {
              const leader = nextActiveAfter(state, mySeat - 1);
              if (leader) {
                state.trick.leaderId = leader.id;
                state.turnPlayerId = leader.id;
              }
            } else if (wasChoosingBlock) {
              advanceTurnFrom(state, mySeat - 1);
            } else if (wasTurn) {
              if (!maybeEndTrick(state)) {
                const next = nextActiveAfter(state, mySeat - 1);
                state.turnPlayerId = next?.id ?? null;
              }
            } else {
              maybeEndTrick(state);
            }
            scheduleBot(state);
          }
        }
        if (state.phase === "finished")
          maybeStartNext(state);
        const updated = await db.update(rooms).set({ state: JSON.stringify(state), version: row.version + 1, updatedAt: new Date }).where(and(eq(rooms.id, row.id), eq(rooms.version, row.version))).returning();
        if (updated.length > 0) {
          await flushScoreEvents(ctx, state.pendingScoreEvents);
          ctx.invalidateQueries();
          return { ok: true };
        }
      }
      return { ok: true };
    }
  }),
  newChampionship: defineAction({
    description: "Host starts a fresh partida after the previous one ended (1 defini\xE7\xE3o round + 5 counted rounds).",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        if (me.id !== state.hostId)
          throw new Error("S\xF3 quem criou a sala pode come\xE7ar a nova partida.");
        if (state.phase !== "finished" || !state.championshipOver) {
          throw new Error("A partida ainda n\xE3o acabou.");
        }
        if (state.players.length < MIN_PLAYERS) {
          throw new Error(`Precisa de pelo menos ${MIN_PLAYERS} jogadores pra nova partida.`);
        }
        startNewChampionship(state, me.id);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  chooseBlock: defineAction({
    description: "Pular o Pr\xF3ximo: depois de jogar, o dono do poder escolhe quem vai pular uma vez s\xF3 (targetId) ou n\xE3o bloquear ningu\xE9m (targetId null). O escolhido perde s\xF3 a pr\xF3xima vez dele; se a mesa voltar pra ele, joga normal.",
    request: object({ ...authFields, targetId: string2().min(1).nullable() }),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        const trick = state.trick;
        if (state.phase !== "playing" || !trick?.blockChoice) {
          throw new Error("N\xE3o tem escolha de bloqueio rolando agora.");
        }
        if (trick.blockChoice.holderId !== me.id) {
          throw new Error("Quem escolhe quem bloquear \xE9 o dono do Pular o Pr\xF3ximo.");
        }
        if (args.targetId !== null) {
          const target = state.players.find((p) => p.id === args.targetId);
          if (!target || target.id === me.id || target.hand.length === 0) {
            throw new Error("Escolhe um jogador com cartas na m\xE3o pra bloquear.");
          }
          if (trick.blockedIds.includes(target.id)) {
            throw new Error(`${target.name} j\xE1 vai pular uma vez.`);
          }
        }
        applyBlockChoice(state, me, args.targetId);
        return me;
      });
      await flushScoreEvents(ctx, state.pendingScoreEvents);
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  sendTaunt: defineAction({
    description: "Alfinetada direcionada: manda uma zoa\xE7\xE3o pronta (passa logo, foi mal, kkkkk, vai tomar shot\u2026) s\xF3 pro amigo escolhido na mesa (targetId). S\xF3 quem mandou e o amigo veem. Bot n\xE3o recebe alfinetada.",
    request: object({
      ...authFields,
      text: _enum(TAUNTS),
      targetId: string2().min(1)
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const row = await loadRoom(ctx, code);
      if (!row)
        throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
      const before = parseState(row.state);
      const meBefore = findMe(before, args.token);
      const targetBefore = before.players.find((p) => p.id === args.targetId);
      if (!targetBefore || targetBefore.isBot || targetBefore.id === meBefore.id) {
        throw new Error("Escolhe um amigo da mesa pra zoar. Bot n\xE3o recebe alfinetada!");
      }
      if (!await areFriends(ctx, meBefore.name, targetBefore.name)) {
        throw new Error(`${targetBefore.name} ainda n\xE3o \xE9 seu amigo no jogo. Adiciona ele pelo c\xF3digo de amigo na tela inicial e a\xED sim zoa!`);
      }
      const { state, version, result: me } = await withRoom(ctx, code, (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (Date.now() - me.lastTauntAt < 1200) {
          throw new Error("Calma a\xED, uma alfinetada por vez!");
        }
        const target = state.players.find((p) => p.id === args.targetId);
        if (!target || target.isBot || target.id === me.id) {
          throw new Error("Escolhe um amigo da mesa pra zoar. Bot n\xE3o recebe alfinetada!");
        }
        pushTaunt(state, me, args.text, target);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  castVote: defineAction({
    description: "Vota na vota\xE7\xE3o surpresa do fim da rodada: senten\xE7a do Cuz\xE3o (perdoar/normal/dobrado; o Cuz\xE3o n\xE3o vota) e/ou modo da pr\xF3xima rodada (normal/invertida/pares/dourada-extra). Fecha quando todo mundo votou ou o prazo acaba.",
    request: object({
      ...authFields,
      sentence: sentenceSchema.optional(),
      next: nextChoiceSchema.optional()
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (!state.vote)
          throw new Error("N\xE3o tem vota\xE7\xE3o rolando agora.");
        if (state.vote.deadline && Date.now() >= state.vote.deadline) {
          resolveVote(state);
          maybeStartNext(state);
          return me;
        }
        if (args.sentence) {
          if (me.id === state.vote.cuzaoId) {
            throw new Error("Voc\xEA \xE9 o Cuz\xE3o: n\xE3o vota na pr\xF3pria senten\xE7a!");
          }
          state.vote.sentenceVotes[me.id] = args.sentence;
        }
        if (args.next && state.vote.hasNext) {
          state.vote.nextVotes[me.id] = args.next;
        }
        if (voteComplete(state)) {
          resolveVote(state);
          maybeStartNext(state);
        }
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  peekPlayer: defineAction({
    description: "Presidente espiando: enquanto voc\xEA \xE9 o Presidente da rodada, toca num jogador e v\xEA as cartas da m\xE3o dele.",
    request: object({ ...authFields, targetId: string2().min(1) }),
    response: peekResponse,
    async handler(ctx, args) {
      const { state, version, result } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "playing")
          throw new Error("N\xE3o tem rodada rolando.");
        if (me.title !== "Presidente") {
          throw new Error("S\xF3 o Presidente pode ver as cartas dos outros tocando neles.");
        }
        const target = state.players.find((p) => p.id === args.targetId);
        if (!target || target.id === me.id)
          throw new Error("Escolhe outro jogador pra espiar.");
        return {
          me,
          peek: {
            targetId: target.id,
            targetName: target.name,
            cards: [...target.hand],
            via: "presidente"
          }
        };
      });
      ctx.invalidateQueries();
      return { state: publicState(state, result.me, version), peek: result.peek };
    }
  }),
  useOlho: defineAction({
    description: "Olho Dourado (poder Raso): uma vez por rodada, espia as cartas da m\xE3o de um jogador.",
    request: object({ ...authFields, targetId: string2().min(1) }),
    response: peekResponse,
    async handler(ctx, args) {
      const { state, version, result } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "playing")
          throw new Error("N\xE3o tem rodada rolando.");
        if (!hasPower(me, "olho"))
          throw new Error("Voc\xEA n\xE3o tem o Olho Dourado.");
        if (me.olhoUsed)
          throw new Error("Voc\xEA j\xE1 usou o Olho Dourado nesta rodada.");
        const target = state.players.find((p) => p.id === args.targetId);
        if (!target || target.id === me.id || target.hand.length === 0) {
          throw new Error("Escolhe um jogador com cartas na m\xE3o pra espiar.");
        }
        me.olhoUsed = true;
        log(state, `${me.name} usou o Olho Dourado e espiou a m\xE3o de ${target.name}!`);
        return {
          me,
          peek: {
            targetId: target.id,
            targetName: target.name,
            cards: [...target.hand],
            via: "olho"
          }
        };
      });
      ctx.invalidateQueries();
      return { state: publicState(state, result.me, version), peek: result.peek };
    }
  }),
  useTroca: defineAction({
    description: "Troca Dourada (poder Raro): uma vez por partida, d\xE1 automaticamente a sua pior carta e recebe uma carta aleat\xF3ria de outro jogador.",
    request: object({
      ...authFields,
      targetId: string2().min(1)
    }),
    response: trocaResponse,
    async handler(ctx, args) {
      const { state, version, result } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.phase !== "playing")
          throw new Error("N\xE3o tem rodada rolando.");
        if (!hasPower(me, "troca"))
          throw new Error("Voc\xEA n\xE3o tem a Troca Dourada.");
        if (me.trocaUsed)
          throw new Error("Voc\xEA j\xE1 usou a Troca Dourada nesta partida.");
        const target = state.players.find((p) => p.id === args.targetId);
        if (!target || target.id === me.id || target.hand.length === 0) {
          throw new Error("Escolhe um jogador com cartas na m\xE3o pra trocar.");
        }
        const given = [...me.hand].sort((a, b) => strength(a.rank, state.roundMode) - strength(b.rank, state.roundMode) || a.suit - b.suit)[0];
        if (!given)
          throw new Error("Voc\xEA n\xE3o tem cartas na m\xE3o pra trocar.");
        const received = target.hand[Math.floor(Math.random() * target.hand.length)];
        if (!received)
          throw new Error("N\xE3o deu pra trocar agora. Tenta de novo.");
        me.trocaUsed = true;
        me.hand = sortHand([...me.hand.filter((c) => c.id !== given.id), received], state.roundMode);
        target.hand = sortHand([...target.hand.filter((c) => c.id !== received.id), given], state.roundMode);
        log(state, `${me.name} usou a Troca Dourada e trocou uma carta com ${target.name}!`);
        return { me, targetName: target.name, given, received };
      });
      ctx.invalidateQueries();
      return {
        state: publicState(state, result.me, version),
        targetName: result.targetName,
        given: result.given,
        received: result.received
      };
    }
  }),
  inviteFriend: defineAction({
    description: "Convida um amigo (adicionado pelo c\xF3digo de amigo) pra entrar nesta sala. O convite aparece na tela inicial dele.",
    request: object({ ...authFields, friendName: nameField }),
    response: stateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const row = await loadRoom(ctx, code);
      if (!row)
        throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
      const before = parseState(row.state);
      const meBefore = findMe(before, args.token);
      if (!await areFriends(ctx, meBefore.name, args.friendName)) {
        throw new Error(`${args.friendName} ainda n\xE3o \xE9 seu amigo no jogo. Adiciona ele pelo c\xF3digo de amigo primeiro.`);
      }
      const { state, version, result: me } = await withRoom(ctx, code, (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (state.players.some((p) => !p.isBot && nameKeyOf(p.name) === nameKeyOf(args.friendName))) {
          throw new Error(`${args.friendName} j\xE1 est\xE1 nesta sala!`);
        }
        state.invites = state.invites.filter((invite) => invite.toNameKey !== nameKeyOf(args.friendName));
        state.invites.push({
          id: crypto.randomUUID(),
          fromName: me.name,
          toName: args.friendName.trim(),
          toNameKey: nameKeyOf(args.friendName),
          code: state.code,
          at: Date.now()
        });
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  closeVote: defineAction({
    description: "Dono da sala fecha a vota\xE7\xE3o surpresa agora (fora das oficiais ela n\xE3o tem prazo).",
    request: object(authFields),
    response: stateResponse,
    async handler(ctx, args) {
      const { state, version, result: me } = await withRoom(ctx, args.code.toUpperCase(), (state) => {
        const me = findMe(state, args.token);
        me.lastSeen = Date.now();
        if (me.id !== state.hostId) {
          throw new Error("S\xF3 quem criou a sala pode fechar a vota\xE7\xE3o.");
        }
        if (!state.vote)
          throw new Error("N\xE3o tem vota\xE7\xE3o rolando agora.");
        resolveVote(state);
        maybeStartNext(state);
        return me;
      });
      ctx.invalidateQueries();
      return { state: publicState(state, me, version) };
    }
  }),
  addTableFriend: defineAction({
    description: "Adiciona como amigo um jogador de verdade que est\xE1 na mesma sala, tocando no personagem dele na mesa. A amizade \xE9 m\xE3o dupla, igual \xE0 do c\xF3digo de amigo.",
    request: object({ ...authFields, targetId: string2().min(1).max(100) }),
    response: object({
      ok: literal(true),
      friendName: string2(),
      alreadyFriend: boolean2()
    }),
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const row = await loadRoom(ctx, code);
      if (!row)
        throw new Error("Sala n\xE3o encontrada. Confere o c\xF3digo e tenta de novo.");
      const state = parseState(row.state);
      const me = findMe(state, args.token);
      const target = state.players.find((p) => p.id === args.targetId);
      if (!target)
        throw new Error("Esse jogador n\xE3o est\xE1 mais na sala.");
      if (target.isBot)
        throw new Error("Bot n\xE3o entra na lista de amigos!");
      if (target.id === me.id)
        throw new Error("Voc\xEA j\xE1 \xE9 seu pr\xF3prio amigo, p\xF4.");
      const db = ctx.db();
      const { profile: myProfile } = await ensureProfile(ctx, me.name);
      const { profile: friendProfile } = await ensureProfile(ctx, target.name);
      const alreadyFriend = await areFriends(ctx, me.name, target.name);
      if (!alreadyFriend) {
        await db.insert(friendships).values([
          { ownerKey: myProfile.nameKey, friendKey: friendProfile.nameKey },
          { ownerKey: friendProfile.nameKey, friendKey: myProfile.nameKey }
        ]);
      }
      ctx.invalidateQueries();
      return { ok: true, friendName: target.name, alreadyFriend };
    }
  }),
  getProfile: defineAction({
    description: "Perfil do jogador pelo nome: c\xF3digo de amigo, lista de amigos, vit\xF3rias separadas por categoria (oficiais, mistas e bots \u2014 partidas, vit\xF3rias de partida e rodadas vencidas) e hist\xF3rico das \xFAltimas partidas.",
    request: object({ name: nameField, profileToken: string2().max(100).optional() }),
    response: profileResponse,
    async handler(ctx, args) {
      return profileData(ctx, args.name, args.profileToken);
    }
  }),
  addFriend: defineAction({
    description: "Adiciona um amigo pelo c\xF3digo de amigo dele. A amizade \xE9 m\xE3o dupla: os dois passam a se ver na lista e podem se alfinetar na mesa.",
    request: object({
      name: nameField,
      profileToken: string2().max(100).optional(),
      friendCode: string2().trim().min(6, "O c\xF3digo de amigo tem 6 caracteres.").max(6)
    }),
    response: profileResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const me = await authorizeProfile(ctx, args.name, args.profileToken);
      const code = args.friendCode.trim().toUpperCase();
      if (code === me.friendCode) {
        throw new Error("Esse \xE9 o seu pr\xF3prio c\xF3digo! Pede o c\xF3digo do seu amigo.");
      }
      const rows = await db.select().from(profiles).where(eq(profiles.friendCode, code)).limit(1);
      const friend = rows[0];
      if (!friend) {
        throw new Error("N\xE3o achei ningu\xE9m com esse c\xF3digo de amigo. Confere as letras e tenta de novo.");
      }
      if (await areFriends(ctx, me.name, friend.name)) {
        throw new Error(`${friend.name} j\xE1 \xE9 seu amigo no jogo!`);
      }
      await db.insert(friendships).values([
        { ownerKey: me.nameKey, friendKey: friend.nameKey },
        { ownerKey: friend.nameKey, friendKey: me.nameKey }
      ]);
      ctx.invalidateQueries();
      return profileData(ctx, args.name, me.token ?? undefined);
    }
  }),
  removeFriend: defineAction({
    description: "Remove um amigo da lista (pros dois lados).",
    request: object({
      name: nameField,
      profileToken: string2().max(100).optional(),
      friendName: nameField
    }),
    response: profileResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const me = await authorizeProfile(ctx, args.name, args.profileToken);
      const meKey = me.nameKey;
      const friendKey = nameKeyOf(args.friendName);
      await db.delete(friendships).where(or(and(eq(friendships.ownerKey, meKey), eq(friendships.friendKey, friendKey)), and(eq(friendships.ownerKey, friendKey), eq(friendships.friendKey, meKey))));
      ctx.invalidateQueries();
      return profileData(ctx, args.name, me.token ?? undefined);
    }
  }),
  getLeaderboard: defineAction({
    description: "Aba de vit\xF3rias: official leaderboard accumulated by player name. Only rounds with exactly 5 real players and no bots count, and the defini\xE7\xE3o round never counts.",
    request: object({}),
    response: leaderboardResponse,
    async handler(ctx) {
      const db = ctx.db();
      const rows = await db.select().from(officialScores).orderBy(desc(officialScores.vitorias), desc(officialScores.campeonatos), desc(officialScores.vices)).limit(50);
      return {
        players: rows.map((r) => ({
          name: r.name,
          vitorias: r.vitorias,
          vices: r.vices,
          campeonatos: r.campeonatos,
          rodadas: r.rodadas
        }))
      };
    }
  })
};
export {
  Actions
};
