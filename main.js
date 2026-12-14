var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// assets/mediapipe/vision_bundle.cjs
var require_vision_bundle = __commonJS({
  "assets/mediapipe/vision_bundle.cjs"(exports2) {
    "use strict";
    function t(t2) {
      if (t2 && t2.__esModule) return t2;
      var e2 = /* @__PURE__ */ Object.create(null);
      return t2 && Object.keys(t2).forEach(function(n2) {
        if ("default" !== n2) {
          var r2 = Object.getOwnPropertyDescriptor(t2, n2);
          Object.defineProperty(e2, n2, r2.get ? r2 : { enumerable: true, get: function() {
            return t2[n2];
          } });
        }
      }), e2.default = t2, Object.freeze(e2);
    }
    Object.defineProperty(exports2, "__esModule", { value: true });
    var e = "undefined" != typeof self ? self : {};
    function n(t2, n2) {
      t: {
        for (var r2 = ["CLOSURE_FLAGS"], i2 = e, s2 = 0; s2 < r2.length; s2++) if (null == (i2 = i2[r2[s2]])) {
          r2 = null;
          break t;
        }
        r2 = i2;
      }
      return null != (t2 = r2 && r2[t2]) ? t2 : n2;
    }
    function r() {
      throw Error("Invalid UTF8");
    }
    function i(t2, e2) {
      return e2 = String.fromCharCode.apply(null, e2), null == t2 ? e2 : t2 + e2;
    }
    var s;
    var o;
    var a = "undefined" != typeof TextDecoder;
    var c;
    var h = "undefined" != typeof TextEncoder;
    function u(t2) {
      if (h) t2 = (c ||= new TextEncoder()).encode(t2);
      else {
        let n2 = 0;
        const r2 = new Uint8Array(3 * t2.length);
        for (let i2 = 0; i2 < t2.length; i2++) {
          var e2 = t2.charCodeAt(i2);
          if (e2 < 128) r2[n2++] = e2;
          else {
            if (e2 < 2048) r2[n2++] = e2 >> 6 | 192;
            else {
              if (e2 >= 55296 && e2 <= 57343) {
                if (e2 <= 56319 && i2 < t2.length) {
                  const s2 = t2.charCodeAt(++i2);
                  if (s2 >= 56320 && s2 <= 57343) {
                    e2 = 1024 * (e2 - 55296) + s2 - 56320 + 65536, r2[n2++] = e2 >> 18 | 240, r2[n2++] = e2 >> 12 & 63 | 128, r2[n2++] = e2 >> 6 & 63 | 128, r2[n2++] = 63 & e2 | 128;
                    continue;
                  }
                  i2--;
                }
                e2 = 65533;
              }
              r2[n2++] = e2 >> 12 | 224, r2[n2++] = e2 >> 6 & 63 | 128;
            }
            r2[n2++] = 63 & e2 | 128;
          }
        }
        t2 = n2 === r2.length ? r2 : r2.subarray(0, n2);
      }
      return t2;
    }
    function l(t2) {
      e.setTimeout(() => {
        throw t2;
      }, 0);
    }
    var f;
    var d = n(610401301, false);
    var p = n(748402147, true);
    function g() {
      var t2 = e.navigator;
      return t2 && (t2 = t2.userAgent) ? t2 : "";
    }
    var m = e.navigator;
    function y(t2) {
      return y[" "](t2), t2;
    }
    f = m && m.userAgentData || null, y[" "] = function() {
    };
    var _ = {};
    var v = null;
    function E(t2) {
      const e2 = t2.length;
      let n2 = 3 * e2 / 4;
      n2 % 3 ? n2 = Math.floor(n2) : -1 != "=.".indexOf(t2[e2 - 1]) && (n2 = -1 != "=.".indexOf(t2[e2 - 2]) ? n2 - 2 : n2 - 1);
      const r2 = new Uint8Array(n2);
      let i2 = 0;
      return function(t3, e3) {
        function n3(e4) {
          for (; r3 < t3.length; ) {
            const e5 = t3.charAt(r3++), n4 = v[e5];
            if (null != n4) return n4;
            if (!/^[\s\xa0]*$/.test(e5)) throw Error("Unknown base64 encoding at char: " + e5);
          }
          return e4;
        }
        w();
        let r3 = 0;
        for (; ; ) {
          const t4 = n3(-1), r4 = n3(0), i3 = n3(64), s2 = n3(64);
          if (64 === s2 && -1 === t4) break;
          e3(t4 << 2 | r4 >> 4), 64 != i3 && (e3(r4 << 4 & 240 | i3 >> 2), 64 != s2 && e3(i3 << 6 & 192 | s2));
        }
      }(t2, function(t3) {
        r2[i2++] = t3;
      }), i2 !== n2 ? r2.subarray(0, i2) : r2;
    }
    function w() {
      if (!v) {
        v = {};
        var t2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""), e2 = ["+/=", "+/", "-_=", "-_.", "-_"];
        for (let n2 = 0; n2 < 5; n2++) {
          const r2 = t2.concat(e2[n2].split(""));
          _[n2] = r2;
          for (let t3 = 0; t3 < r2.length; t3++) {
            const e3 = r2[t3];
            void 0 === v[e3] && (v[e3] = t3);
          }
        }
      }
    }
    var T = "undefined" != typeof Uint8Array;
    var A = !(!(d && f && f.brands.length > 0) && (-1 != g().indexOf("Trident") || -1 != g().indexOf("MSIE"))) && "function" == typeof btoa;
    var b = /[-_.]/g;
    var k = { "-": "+", _: "/", ".": "=" };
    function x(t2) {
      return k[t2] || "";
    }
    function S(t2) {
      if (!A) return E(t2);
      t2 = b.test(t2) ? t2.replace(b, x) : t2, t2 = atob(t2);
      const e2 = new Uint8Array(t2.length);
      for (let n2 = 0; n2 < t2.length; n2++) e2[n2] = t2.charCodeAt(n2);
      return e2;
    }
    function L(t2) {
      return T && null != t2 && t2 instanceof Uint8Array;
    }
    var R = {};
    function I() {
      return M ||= new P(null, R);
    }
    function F(t2) {
      C(R);
      var e2 = t2.g;
      return null == (e2 = null == e2 || L(e2) ? e2 : "string" == typeof e2 ? S(e2) : null) ? e2 : t2.g = e2;
    }
    var P = class {
      h() {
        return new Uint8Array(F(this) || 0);
      }
      constructor(t2, e2) {
        if (C(e2), this.g = t2, null != t2 && 0 === t2.length) throw Error("ByteString should be constructed with non-empty values");
      }
    };
    var M;
    var O;
    function C(t2) {
      if (t2 !== R) throw Error("illegal external caller");
    }
    function N(t2, e2) {
      t2.__closure__error__context__984382 || (t2.__closure__error__context__984382 = {}), t2.__closure__error__context__984382.severity = e2;
    }
    function U(t2) {
      return N(t2 = Error(t2), "warning"), t2;
    }
    function D(t2, e2) {
      if (null != t2) {
        var n2 = O ??= {}, r2 = n2[t2] || 0;
        r2 >= e2 || (n2[t2] = r2 + 1, N(t2 = Error(), "incident"), l(t2));
      }
    }
    function B() {
      return "function" == typeof BigInt;
    }
    var G = "function" == typeof Symbol && "symbol" == typeof Symbol();
    function j(t2, e2, n2 = false) {
      return "function" == typeof Symbol && "symbol" == typeof Symbol() ? n2 && Symbol.for && t2 ? Symbol.for(t2) : null != t2 ? Symbol(t2) : Symbol() : e2;
    }
    var V = j("jas", void 0, true);
    var X = j(void 0, "0di");
    var H = j(void 0, "1oa");
    var W = j(void 0, Symbol());
    var z = j(void 0, "0ub");
    var K = j(void 0, "0ubs");
    var Y = j(void 0, "0ubsb");
    var q = j(void 0, "0actk");
    var $ = j("m_m", "Pa", true);
    var J = j();
    var Z = { Ga: { value: 0, configurable: true, writable: true, enumerable: false } };
    var Q = Object.defineProperties;
    var tt = G ? V : "Ga";
    var et;
    var nt = [];
    function rt(t2, e2) {
      G || tt in t2 || Q(t2, Z), t2[tt] |= e2;
    }
    function it(t2, e2) {
      G || tt in t2 || Q(t2, Z), t2[tt] = e2;
    }
    function st(t2) {
      return rt(t2, 34), t2;
    }
    function ot(t2) {
      return rt(t2, 8192), t2;
    }
    it(nt, 7), et = Object.freeze(nt);
    var at = {};
    function ct(t2, e2) {
      return void 0 === e2 ? t2.h !== ht && !!(2 & (0 | t2.v[tt])) : !!(2 & e2) && t2.h !== ht;
    }
    var ht = {};
    function ut(t2, e2) {
      if (null != t2) {
        if ("string" == typeof t2) t2 = t2 ? new P(t2, R) : I();
        else if (t2.constructor !== P) if (L(t2)) t2 = t2.length ? new P(new Uint8Array(t2), R) : I();
        else {
          if (!e2) throw Error();
          t2 = void 0;
        }
      }
      return t2;
    }
    var lt = class {
      constructor(t2, e2, n2) {
        this.g = t2, this.h = e2, this.l = n2;
      }
      next() {
        const t2 = this.g.next();
        return t2.done || (t2.value = this.h.call(this.l, t2.value)), t2;
      }
      [Symbol.iterator]() {
        return this;
      }
    };
    var ft = Object.freeze({});
    function dt(t2, e2, n2) {
      const r2 = 128 & e2 ? 0 : -1, i2 = t2.length;
      var s2;
      (s2 = !!i2) && (s2 = null != (s2 = t2[i2 - 1]) && "object" == typeof s2 && s2.constructor === Object);
      const o2 = i2 + (s2 ? -1 : 0);
      for (e2 = 128 & e2 ? 1 : 0; e2 < o2; e2++) n2(e2 - r2, t2[e2]);
      if (s2) {
        t2 = t2[i2 - 1];
        for (const e3 in t2) !isNaN(e3) && n2(+e3, t2[e3]);
      }
    }
    var pt = {};
    function gt(t2) {
      return 128 & t2 ? pt : void 0;
    }
    function mt(t2) {
      return t2.Na = true, t2;
    }
    var yt = mt((t2) => "number" == typeof t2);
    var _t = mt((t2) => "string" == typeof t2);
    var vt = mt((t2) => "boolean" == typeof t2);
    var Et = "function" == typeof e.BigInt && "bigint" == typeof e.BigInt(0);
    function wt(t2) {
      var e2 = t2;
      if (_t(e2)) {
        if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e2)) throw Error(String(e2));
      } else if (yt(e2) && !Number.isSafeInteger(e2)) throw Error(String(e2));
      return Et ? BigInt(t2) : t2 = vt(t2) ? t2 ? "1" : "0" : _t(t2) ? t2.trim() || "0" : String(t2);
    }
    var Tt = mt((t2) => Et ? t2 >= bt && t2 <= xt : "-" === t2[0] ? St(t2, At) : St(t2, kt));
    var At = Number.MIN_SAFE_INTEGER.toString();
    var bt = Et ? BigInt(Number.MIN_SAFE_INTEGER) : void 0;
    var kt = Number.MAX_SAFE_INTEGER.toString();
    var xt = Et ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;
    function St(t2, e2) {
      if (t2.length > e2.length) return false;
      if (t2.length < e2.length || t2 === e2) return true;
      for (let n2 = 0; n2 < t2.length; n2++) {
        const r2 = t2[n2], i2 = e2[n2];
        if (r2 > i2) return false;
        if (r2 < i2) return true;
      }
    }
    var Lt = "function" == typeof Uint8Array.prototype.slice;
    var Rt;
    var It = 0;
    var Ft = 0;
    function Pt(t2) {
      const e2 = t2 >>> 0;
      It = e2, Ft = (t2 - e2) / 4294967296 >>> 0;
    }
    function Mt(t2) {
      if (t2 < 0) {
        Pt(-t2);
        const [e2, n2] = Vt(It, Ft);
        It = e2 >>> 0, Ft = n2 >>> 0;
      } else Pt(t2);
    }
    function Ot(t2) {
      const e2 = Rt ||= new DataView(new ArrayBuffer(8));
      e2.setFloat32(0, +t2, true), Ft = 0, It = e2.getUint32(0, true);
    }
    function Ct(t2, e2) {
      const n2 = 4294967296 * e2 + (t2 >>> 0);
      return Number.isSafeInteger(n2) ? n2 : Dt(t2, e2);
    }
    function Nt(t2, e2) {
      return wt(B() ? BigInt.asUintN(64, (BigInt(e2 >>> 0) << BigInt(32)) + BigInt(t2 >>> 0)) : Dt(t2, e2));
    }
    function Ut(t2, e2) {
      return B() ? wt(BigInt.asIntN(64, (BigInt.asUintN(32, BigInt(e2)) << BigInt(32)) + BigInt.asUintN(32, BigInt(t2)))) : wt(Gt(t2, e2));
    }
    function Dt(t2, e2) {
      if (t2 >>>= 0, (e2 >>>= 0) <= 2097151) var n2 = "" + (4294967296 * e2 + t2);
      else B() ? n2 = "" + (BigInt(e2) << BigInt(32) | BigInt(t2)) : (t2 = (16777215 & t2) + 6777216 * (n2 = 16777215 & (t2 >>> 24 | e2 << 8)) + 6710656 * (e2 = e2 >> 16 & 65535), n2 += 8147497 * e2, e2 *= 2, t2 >= 1e7 && (n2 += t2 / 1e7 >>> 0, t2 %= 1e7), n2 >= 1e7 && (e2 += n2 / 1e7 >>> 0, n2 %= 1e7), n2 = e2 + Bt(n2) + Bt(t2));
      return n2;
    }
    function Bt(t2) {
      return t2 = String(t2), "0000000".slice(t2.length) + t2;
    }
    function Gt(t2, e2) {
      if (2147483648 & e2) if (B()) t2 = "" + (BigInt(0 | e2) << BigInt(32) | BigInt(t2 >>> 0));
      else {
        const [n2, r2] = Vt(t2, e2);
        t2 = "-" + Dt(n2, r2);
      }
      else t2 = Dt(t2, e2);
      return t2;
    }
    function jt(t2) {
      if (t2.length < 16) Mt(Number(t2));
      else if (B()) t2 = BigInt(t2), It = Number(t2 & BigInt(4294967295)) >>> 0, Ft = Number(t2 >> BigInt(32) & BigInt(4294967295));
      else {
        const e2 = +("-" === t2[0]);
        Ft = It = 0;
        const n2 = t2.length;
        for (let r2 = e2, i2 = (n2 - e2) % 6 + e2; i2 <= n2; r2 = i2, i2 += 6) {
          const e3 = Number(t2.slice(r2, i2));
          Ft *= 1e6, It = 1e6 * It + e3, It >= 4294967296 && (Ft += Math.trunc(It / 4294967296), Ft >>>= 0, It >>>= 0);
        }
        if (e2) {
          const [t3, e3] = Vt(It, Ft);
          It = t3, Ft = e3;
        }
      }
    }
    function Vt(t2, e2) {
      return e2 = ~e2, t2 ? t2 = 1 + ~t2 : e2 += 1, [t2, e2];
    }
    function Xt(t2) {
      return Array.prototype.slice.call(t2);
    }
    var Ht = "function" == typeof BigInt ? BigInt.asIntN : void 0;
    var Wt = "function" == typeof BigInt ? BigInt.asUintN : void 0;
    var zt = Number.isSafeInteger;
    var Kt = Number.isFinite;
    var Yt = Math.trunc;
    var qt = wt(0);
    function $t(t2) {
      if (null != t2 && "number" != typeof t2) throw Error(`Value of float/double field must be a number, found ${typeof t2}: ${t2}`);
      return t2;
    }
    function Jt(t2) {
      return null == t2 || "number" == typeof t2 ? t2 : "NaN" === t2 || "Infinity" === t2 || "-Infinity" === t2 ? Number(t2) : void 0;
    }
    function Zt(t2) {
      if (null != t2 && "boolean" != typeof t2) {
        var e2 = typeof t2;
        throw Error(`Expected boolean but got ${"object" != e2 ? e2 : t2 ? Array.isArray(t2) ? "array" : e2 : "null"}: ${t2}`);
      }
      return t2;
    }
    function Qt(t2) {
      return null == t2 || "boolean" == typeof t2 ? t2 : "number" == typeof t2 ? !!t2 : void 0;
    }
    var te = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;
    function ee(t2) {
      switch (typeof t2) {
        case "bigint":
          return true;
        case "number":
          return Kt(t2);
        case "string":
          return te.test(t2);
        default:
          return false;
      }
    }
    function ne(t2) {
      if (null == t2) return t2;
      if ("string" == typeof t2 && t2) t2 = +t2;
      else if ("number" != typeof t2) return;
      return Kt(t2) ? 0 | t2 : void 0;
    }
    function re(t2) {
      if (null == t2) return t2;
      if ("string" == typeof t2 && t2) t2 = +t2;
      else if ("number" != typeof t2) return;
      return Kt(t2) ? t2 >>> 0 : void 0;
    }
    function ie(t2) {
      const e2 = t2.length;
      return ("-" === t2[0] ? e2 < 20 || 20 === e2 && t2 <= "-9223372036854775808" : e2 < 19 || 19 === e2 && t2 <= "9223372036854775807") ? t2 : (jt(t2), Gt(It, Ft));
    }
    function se(t2) {
      if (t2 = Yt(t2), !zt(t2)) {
        Mt(t2);
        var e2 = It, n2 = Ft;
        (t2 = 2147483648 & n2) && (n2 = ~n2 >>> 0, 0 == (e2 = 1 + ~e2 >>> 0) && (n2 = n2 + 1 >>> 0)), t2 = "number" == typeof (e2 = Ct(e2, n2)) ? t2 ? -e2 : e2 : t2 ? "-" + e2 : e2;
      }
      return t2;
    }
    function oe(t2) {
      var e2 = Yt(Number(t2));
      return zt(e2) ? String(e2) : (-1 !== (e2 = t2.indexOf(".")) && (t2 = t2.substring(0, e2)), ie(t2));
    }
    function ae(t2) {
      var e2 = Yt(Number(t2));
      return zt(e2) ? wt(e2) : (-1 !== (e2 = t2.indexOf(".")) && (t2 = t2.substring(0, e2)), B() ? wt(Ht(64, BigInt(t2))) : wt(ie(t2)));
    }
    function ce(t2) {
      return zt(t2) ? t2 = wt(se(t2)) : (t2 = Yt(t2), zt(t2) ? t2 = String(t2) : (Mt(t2), t2 = Gt(It, Ft)), t2 = wt(t2)), t2;
    }
    function he(t2) {
      const e2 = typeof t2;
      return null == t2 ? t2 : "bigint" === e2 ? wt(Ht(64, t2)) : ee(t2) ? "string" === e2 ? ae(t2) : ce(t2) : void 0;
    }
    function ue(t2) {
      if ("string" != typeof t2) throw Error();
      return t2;
    }
    function le(t2) {
      if (null != t2 && "string" != typeof t2) throw Error();
      return t2;
    }
    function fe(t2) {
      return null == t2 || "string" == typeof t2 ? t2 : void 0;
    }
    function de(t2, e2, n2, r2) {
      return null != t2 && t2[$] === at ? t2 : Array.isArray(t2) ? ((r2 = (n2 = 0 | t2[tt]) | 32 & r2 | 2 & r2) !== n2 && it(t2, r2), new e2(t2)) : (n2 ? 2 & r2 ? ((t2 = e2[X]) || (st((t2 = new e2()).v), t2 = e2[X] = t2), e2 = t2) : e2 = new e2() : e2 = void 0, e2);
    }
    function pe(t2, e2, n2) {
      if (e2) t: {
        if (!ee(e2 = t2)) throw U("int64");
        switch (typeof e2) {
          case "string":
            e2 = ae(e2);
            break t;
          case "bigint":
            e2 = wt(Ht(64, e2));
            break t;
          default:
            e2 = ce(e2);
        }
      }
      else e2 = he(t2);
      return null == (t2 = e2) ? n2 ? qt : void 0 : t2;
    }
    var ge = {};
    var me = function() {
      try {
        return y(new class extends Map {
          constructor() {
            super();
          }
        }()), false;
      } catch {
        return true;
      }
    }();
    var ye = class {
      constructor() {
        this.g = /* @__PURE__ */ new Map();
      }
      get(t2) {
        return this.g.get(t2);
      }
      set(t2, e2) {
        return this.g.set(t2, e2), this.size = this.g.size, this;
      }
      delete(t2) {
        return t2 = this.g.delete(t2), this.size = this.g.size, t2;
      }
      clear() {
        this.g.clear(), this.size = this.g.size;
      }
      has(t2) {
        return this.g.has(t2);
      }
      entries() {
        return this.g.entries();
      }
      keys() {
        return this.g.keys();
      }
      values() {
        return this.g.values();
      }
      forEach(t2, e2) {
        return this.g.forEach(t2, e2);
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
    var _e = me ? (Object.setPrototypeOf(ye.prototype, Map.prototype), Object.defineProperties(ye.prototype, { size: { value: 0, configurable: true, enumerable: true, writable: true } }), ye) : class extends Map {
      constructor() {
        super();
      }
    };
    function ve(t2) {
      return t2;
    }
    function Ee(t2) {
      if (2 & t2.J) throw Error("Cannot mutate an immutable Map");
    }
    var we = class extends _e {
      constructor(t2, e2, n2 = ve, r2 = ve) {
        super(), this.J = 0 | t2[tt], this.K = e2, this.S = n2, this.fa = this.K ? Te : r2;
        for (let i2 = 0; i2 < t2.length; i2++) {
          const s2 = t2[i2], o2 = n2(s2[0], false, true);
          let a2 = s2[1];
          e2 ? void 0 === a2 && (a2 = null) : a2 = r2(s2[1], false, true, void 0, void 0, this.J), super.set(o2, a2);
        }
      }
      V(t2) {
        return ot(Array.from(super.entries(), t2));
      }
      clear() {
        Ee(this), super.clear();
      }
      delete(t2) {
        return Ee(this), super.delete(this.S(t2, true, false));
      }
      entries() {
        if (this.K) {
          var t2 = super.keys();
          t2 = new lt(t2, Ae, this);
        } else t2 = super.entries();
        return t2;
      }
      values() {
        if (this.K) {
          var t2 = super.keys();
          t2 = new lt(t2, we.prototype.get, this);
        } else t2 = super.values();
        return t2;
      }
      forEach(t2, e2) {
        this.K ? super.forEach((n2, r2, i2) => {
          t2.call(e2, i2.get(r2), r2, i2);
        }) : super.forEach(t2, e2);
      }
      set(t2, e2) {
        return Ee(this), null == (t2 = this.S(t2, true, false)) ? this : null == e2 ? (super.delete(t2), this) : super.set(t2, this.fa(e2, true, true, this.K, false, this.J));
      }
      Ma(t2) {
        const e2 = this.S(t2[0], false, true);
        t2 = t2[1], t2 = this.K ? void 0 === t2 ? null : t2 : this.fa(t2, false, true, void 0, false, this.J), super.set(e2, t2);
      }
      has(t2) {
        return super.has(this.S(t2, false, false));
      }
      get(t2) {
        t2 = this.S(t2, false, false);
        const e2 = super.get(t2);
        if (void 0 !== e2) {
          var n2 = this.K;
          return n2 ? ((n2 = this.fa(e2, false, true, n2, this.ra, this.J)) !== e2 && super.set(t2, n2), n2) : e2;
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
    function Te(t2, e2, n2, r2, i2, s2) {
      return t2 = de(t2, r2, n2, s2), i2 && (t2 = He(t2)), t2;
    }
    function Ae(t2) {
      return [t2, this.get(t2)];
    }
    var be;
    function ke() {
      return be ||= new we(st([]), void 0, void 0, void 0, ge);
    }
    function xe(t2) {
      return W ? t2[W] : void 0;
    }
    function Se(t2, e2) {
      for (const n2 in t2) !isNaN(n2) && e2(t2, +n2, t2[n2]);
    }
    we.prototype.toJSON = void 0;
    var Le = class {
    };
    var Re = { Ka: true };
    function Ie(t2, e2) {
      e2 < 100 || D(K, 1);
    }
    function Fe(t2, e2, n2, r2) {
      const i2 = void 0 !== r2;
      r2 = !!r2;
      var s2, o2 = W;
      !i2 && G && o2 && (s2 = t2[o2]) && Se(s2, Ie), o2 = [];
      var a2 = t2.length;
      let c2;
      s2 = 4294967295;
      let h2 = false;
      const u2 = !!(64 & e2), l2 = u2 ? 128 & e2 ? 0 : -1 : void 0;
      1 & e2 || (c2 = a2 && t2[a2 - 1], null != c2 && "object" == typeof c2 && c2.constructor === Object ? s2 = --a2 : c2 = void 0, !u2 || 128 & e2 || i2 || (h2 = true, s2 = s2 - l2 + l2)), e2 = void 0;
      for (var f2 = 0; f2 < a2; f2++) {
        let i3 = t2[f2];
        if (null != i3 && null != (i3 = n2(i3, r2))) if (u2 && f2 >= s2) {
          const t3 = f2 - l2;
          (e2 ??= {})[t3] = i3;
        } else o2[f2] = i3;
      }
      if (c2) for (let t3 in c2) {
        if (null == (a2 = c2[t3]) || null == (a2 = n2(a2, r2))) continue;
        let i3;
        f2 = +t3, u2 && !Number.isNaN(f2) && (i3 = f2 + l2) < s2 ? o2[i3] = a2 : (e2 ??= {})[t3] = a2;
      }
      return e2 && (h2 ? o2.push(e2) : o2[s2] = e2), i2 && W && (t2 = xe(t2)) && t2 instanceof Le && (o2[W] = function(t3) {
        const e3 = new Le();
        return Se(t3, (t4, n3, r3) => {
          e3[n3] = Xt(r3);
        }), e3.da = t3.da, e3;
      }(t2)), o2;
    }
    function Pe(t2) {
      return t2[0] = Me(t2[0]), t2[1] = Me(t2[1]), t2;
    }
    function Me(t2) {
      switch (typeof t2) {
        case "number":
          return Number.isFinite(t2) ? t2 : "" + t2;
        case "bigint":
          return Tt(t2) ? Number(t2) : "" + t2;
        case "boolean":
          return t2 ? 1 : 0;
        case "object":
          if (Array.isArray(t2)) {
            var e2 = 0 | t2[tt];
            return 0 === t2.length && 1 & e2 ? void 0 : Fe(t2, e2, Me);
          }
          if (null != t2 && t2[$] === at) return Ne(t2);
          if (t2 instanceof P) {
            if (null == (e2 = t2.g)) t2 = "";
            else if ("string" == typeof e2) t2 = e2;
            else {
              if (A) {
                for (var n2 = "", r2 = 0, i2 = e2.length - 10240; r2 < i2; ) n2 += String.fromCharCode.apply(null, e2.subarray(r2, r2 += 10240));
                n2 += String.fromCharCode.apply(null, r2 ? e2.subarray(r2) : e2), e2 = btoa(n2);
              } else {
                void 0 === n2 && (n2 = 0), w(), n2 = _[n2], r2 = Array(Math.floor(e2.length / 3)), i2 = n2[64] || "";
                let t3 = 0, h2 = 0;
                for (; t3 < e2.length - 2; t3 += 3) {
                  var s2 = e2[t3], o2 = e2[t3 + 1], a2 = e2[t3 + 2], c2 = n2[s2 >> 2];
                  s2 = n2[(3 & s2) << 4 | o2 >> 4], o2 = n2[(15 & o2) << 2 | a2 >> 6], a2 = n2[63 & a2], r2[h2++] = c2 + s2 + o2 + a2;
                }
                switch (c2 = 0, a2 = i2, e2.length - t3) {
                  case 2:
                    a2 = n2[(15 & (c2 = e2[t3 + 1])) << 2] || i2;
                  case 1:
                    e2 = e2[t3], r2[h2] = n2[e2 >> 2] + n2[(3 & e2) << 4 | c2 >> 4] + a2 + i2;
                }
                e2 = r2.join("");
              }
              t2 = t2.g = e2;
            }
            return t2;
          }
          return t2 instanceof we ? t2 = 0 !== t2.size ? t2.V(Pe) : void 0 : void 0;
      }
      return t2;
    }
    var Oe;
    var Ce;
    function Ne(t2) {
      return Fe(t2 = t2.v, 0 | t2[tt], Me);
    }
    function Ue(t2, e2) {
      return De(t2, e2[0], e2[1]);
    }
    function De(t2, e2, n2, r2 = 0) {
      if (null == t2) {
        var i2 = 32;
        n2 ? (t2 = [n2], i2 |= 128) : t2 = [], e2 && (i2 = -16760833 & i2 | (1023 & e2) << 14);
      } else {
        if (!Array.isArray(t2)) throw Error("narr");
        if (i2 = 0 | t2[tt], p && 1 & i2) throw Error("rfarr");
        if (2048 & i2 && !(2 & i2) && function() {
          if (p) throw Error("carr");
          D(q, 5);
        }(), 256 & i2) throw Error("farr");
        if (64 & i2) return (i2 | r2) !== i2 && it(t2, i2 | r2), t2;
        if (n2 && (i2 |= 128, n2 !== t2[0])) throw Error("mid");
        t: {
          i2 |= 64;
          var s2 = (n2 = t2).length;
          if (s2) {
            var o2 = s2 - 1;
            const t3 = n2[o2];
            if (null != t3 && "object" == typeof t3 && t3.constructor === Object) {
              if ((o2 -= e2 = 128 & i2 ? 0 : -1) >= 1024) throw Error("pvtlmt");
              for (var a2 in t3) (s2 = +a2) < o2 && (n2[s2 + e2] = t3[a2], delete t3[a2]);
              i2 = -16760833 & i2 | (1023 & o2) << 14;
              break t;
            }
          }
          if (e2) {
            if ((a2 = Math.max(e2, s2 - (128 & i2 ? 0 : -1))) > 1024) throw Error("spvt");
            i2 = -16760833 & i2 | (1023 & a2) << 14;
          }
        }
      }
      return it(t2, 64 | i2 | r2), t2;
    }
    function Be(t2, e2) {
      if ("object" != typeof t2) return t2;
      if (Array.isArray(t2)) {
        var n2 = 0 | t2[tt];
        return 0 === t2.length && 1 & n2 ? void 0 : Ge(t2, n2, e2);
      }
      if (null != t2 && t2[$] === at) return Ve(t2);
      if (t2 instanceof we) {
        if (2 & (e2 = t2.J)) return t2;
        if (!t2.size) return;
        if (n2 = st(t2.V()), t2.K) for (t2 = 0; t2 < n2.length; t2++) {
          const r2 = n2[t2];
          let i2 = r2[1];
          i2 = null == i2 || "object" != typeof i2 ? void 0 : null != i2 && i2[$] === at ? Ve(i2) : Array.isArray(i2) ? Ge(i2, 0 | i2[tt], !!(32 & e2)) : void 0, r2[1] = i2;
        }
        return n2;
      }
      return t2 instanceof P ? t2 : void 0;
    }
    function Ge(t2, e2, n2) {
      return 2 & e2 || (!n2 || 4096 & e2 || 16 & e2 ? t2 = Xe(t2, e2, false, n2 && !(16 & e2)) : (rt(t2, 34), 4 & e2 && Object.freeze(t2))), t2;
    }
    function je(t2, e2, n2) {
      return t2 = new t2.constructor(e2), n2 && (t2.h = ht), t2.m = ht, t2;
    }
    function Ve(t2) {
      const e2 = t2.v, n2 = 0 | e2[tt];
      return ct(t2, n2) ? t2 : Ye(t2, e2, n2) ? je(t2, e2) : Xe(e2, n2);
    }
    function Xe(t2, e2, n2, r2) {
      return r2 ??= !!(34 & e2), t2 = Fe(t2, e2, Be, r2), r2 = 32, n2 && (r2 |= 2), it(t2, e2 = 16769217 & e2 | r2), t2;
    }
    function He(t2) {
      const e2 = t2.v, n2 = 0 | e2[tt];
      return ct(t2, n2) ? Ye(t2, e2, n2) ? je(t2, e2, true) : new t2.constructor(Xe(e2, n2, false)) : t2;
    }
    function We(t2) {
      if (t2.h !== ht) return false;
      var e2 = t2.v;
      return rt(e2 = Xe(e2, 0 | e2[tt]), 2048), t2.v = e2, t2.h = void 0, t2.m = void 0, true;
    }
    function ze(t2) {
      if (!We(t2) && ct(t2, 0 | t2.v[tt])) throw Error();
    }
    function Ke(t2, e2) {
      void 0 === e2 && (e2 = 0 | t2[tt]), 32 & e2 && !(4096 & e2) && it(t2, 4096 | e2);
    }
    function Ye(t2, e2, n2) {
      return !!(2 & n2) || !(!(32 & n2) || 4096 & n2) && (it(e2, 2 | n2), t2.h = ht, true);
    }
    var qe = wt(0);
    var $e = {};
    function Je(t2, e2, n2, r2, i2) {
      if (null !== (e2 = Ze(t2.v, e2, n2, i2)) || r2 && t2.m !== ht) return e2;
    }
    function Ze(t2, e2, n2, r2) {
      if (-1 === e2) return null;
      const i2 = e2 + (n2 ? 0 : -1), s2 = t2.length - 1;
      let o2, a2;
      if (!(s2 < 1 + (n2 ? 0 : -1))) {
        if (i2 >= s2) if (o2 = t2[s2], null != o2 && "object" == typeof o2 && o2.constructor === Object) n2 = o2[e2], a2 = true;
        else {
          if (i2 !== s2) return;
          n2 = o2;
        }
        else n2 = t2[i2];
        if (r2 && null != n2) {
          if (null == (r2 = r2(n2))) return r2;
          if (!Object.is(r2, n2)) return a2 ? o2[e2] = r2 : t2[i2] = r2, r2;
        }
        return n2;
      }
    }
    function Qe(t2, e2, n2, r2) {
      ze(t2), tn(t2 = t2.v, 0 | t2[tt], e2, n2, r2);
    }
    function tn(t2, e2, n2, r2, i2) {
      const s2 = n2 + (i2 ? 0 : -1);
      var o2 = t2.length - 1;
      if (o2 >= 1 + (i2 ? 0 : -1) && s2 >= o2) {
        const i3 = t2[o2];
        if (null != i3 && "object" == typeof i3 && i3.constructor === Object) return i3[n2] = r2, e2;
      }
      return s2 <= o2 ? (t2[s2] = r2, e2) : (void 0 !== r2 && (n2 >= (o2 = (e2 ??= 0 | t2[tt]) >> 14 & 1023 || 536870912) ? null != r2 && (t2[o2 + (i2 ? 0 : -1)] = { [n2]: r2 }) : t2[s2] = r2), e2);
    }
    function en() {
      return void 0 === ft ? 2 : 4;
    }
    function nn(t2, e2, n2, r2, i2) {
      let s2 = t2.v, o2 = 0 | s2[tt];
      r2 = ct(t2, o2) ? 1 : r2, i2 = !!i2 || 3 === r2, 2 === r2 && We(t2) && (s2 = t2.v, o2 = 0 | s2[tt]);
      let a2 = (t2 = sn(s2, e2)) === et ? 7 : 0 | t2[tt], c2 = on(a2, o2);
      var h2 = !(4 & c2);
      if (h2) {
        4 & c2 && (t2 = Xt(t2), a2 = 0, c2 = bn(c2, o2), o2 = tn(s2, o2, e2, t2));
        let r3 = 0, i3 = 0;
        for (; r3 < t2.length; r3++) {
          const e3 = n2(t2[r3]);
          null != e3 && (t2[i3++] = e3);
        }
        i3 < r3 && (t2.length = i3), n2 = -513 & (4 | c2), c2 = n2 &= -1025, c2 &= -4097;
      }
      return c2 !== a2 && (it(t2, c2), 2 & c2 && Object.freeze(t2)), rn(t2, c2, s2, o2, e2, r2, h2, i2);
    }
    function rn(t2, e2, n2, r2, i2, s2, o2, a2) {
      let c2 = e2;
      return 1 === s2 || 4 === s2 && (2 & e2 || !(16 & e2) && 32 & r2) ? an(e2) || ((e2 |= !t2.length || o2 && !(4096 & e2) || 32 & r2 && !(4096 & e2 || 16 & e2) ? 2 : 256) !== c2 && it(t2, e2), Object.freeze(t2)) : (2 === s2 && an(e2) && (t2 = Xt(t2), c2 = 0, e2 = bn(e2, r2), r2 = tn(n2, r2, i2, t2)), an(e2) || (a2 || (e2 |= 16), e2 !== c2 && it(t2, e2))), 2 & e2 || !(4096 & e2 || 16 & e2) || Ke(n2, r2), t2;
    }
    function sn(t2, e2, n2) {
      return t2 = Ze(t2, e2, n2), Array.isArray(t2) ? t2 : et;
    }
    function on(t2, e2) {
      return 2 & e2 && (t2 |= 2), 1 | t2;
    }
    function an(t2) {
      return !!(2 & t2) && !!(4 & t2) || !!(256 & t2);
    }
    function cn(t2) {
      return ut(t2, true);
    }
    function hn(t2) {
      t2 = Xt(t2);
      for (let e2 = 0; e2 < t2.length; e2++) {
        const n2 = t2[e2] = Xt(t2[e2]);
        Array.isArray(n2[1]) && (n2[1] = st(n2[1]));
      }
      return ot(t2);
    }
    function un(t2, e2, n2, r2) {
      ze(t2), tn(t2 = t2.v, 0 | t2[tt], e2, ("0" === r2 ? 0 === Number(n2) : n2 === r2) ? void 0 : n2);
    }
    function ln(t2, e2, n2) {
      if (2 & e2) throw Error();
      const r2 = gt(e2);
      let i2 = sn(t2, n2, r2), s2 = i2 === et ? 7 : 0 | i2[tt], o2 = on(s2, e2);
      return (2 & o2 || an(o2) || 16 & o2) && (o2 === s2 || an(o2) || it(i2, o2), i2 = Xt(i2), s2 = 0, o2 = bn(o2, e2), tn(t2, e2, n2, i2, r2)), o2 &= -13, o2 !== s2 && it(i2, o2), i2;
    }
    function fn(t2, e2) {
      var n2 = Cs;
      return gn(dn(t2 = t2.v), t2, void 0, n2) === e2 ? e2 : -1;
    }
    function dn(t2) {
      if (G) return t2[H] ?? (t2[H] = /* @__PURE__ */ new Map());
      if (H in t2) return t2[H];
      const e2 = /* @__PURE__ */ new Map();
      return Object.defineProperty(t2, H, { value: e2 }), e2;
    }
    function pn(t2, e2, n2, r2, i2) {
      const s2 = dn(t2), o2 = gn(s2, t2, e2, n2, i2);
      return o2 !== r2 && (o2 && (e2 = tn(t2, e2, o2, void 0, i2)), s2.set(n2, r2)), e2;
    }
    function gn(t2, e2, n2, r2, i2) {
      let s2 = t2.get(r2);
      if (null != s2) return s2;
      s2 = 0;
      for (let t3 = 0; t3 < r2.length; t3++) {
        const o2 = r2[t3];
        null != Ze(e2, o2, i2) && (0 !== s2 && (n2 = tn(e2, n2, s2, void 0, i2)), s2 = o2);
      }
      return t2.set(r2, s2), s2;
    }
    function mn(t2, e2, n2) {
      let r2 = 0 | t2[tt];
      const i2 = gt(r2), s2 = Ze(t2, n2, i2);
      let o2;
      if (null != s2 && s2[$] === at) {
        if (!ct(s2)) return We(s2), s2.v;
        o2 = s2.v;
      } else Array.isArray(s2) && (o2 = s2);
      if (o2) {
        const t3 = 0 | o2[tt];
        2 & t3 && (o2 = Xe(o2, t3));
      }
      return o2 = Ue(o2, e2), o2 !== s2 && tn(t2, r2, n2, o2, i2), o2;
    }
    function yn(t2, e2, n2, r2, i2) {
      let s2 = false;
      if (null != (r2 = Ze(t2, r2, i2, (t3) => {
        const r3 = de(t3, n2, false, e2);
        return s2 = r3 !== t3 && null != r3, r3;
      }))) return s2 && !ct(r2) && Ke(t2, e2), r2;
    }
    function _n(t2, e2, n2, r2) {
      let i2 = t2.v, s2 = 0 | i2[tt];
      if (null == (e2 = yn(i2, s2, e2, n2, r2))) return e2;
      if (s2 = 0 | i2[tt], !ct(t2, s2)) {
        const o2 = He(e2);
        o2 !== e2 && (We(t2) && (i2 = t2.v, s2 = 0 | i2[tt]), s2 = tn(i2, s2, n2, e2 = o2, r2), Ke(i2, s2));
      }
      return e2;
    }
    function vn(t2, e2, n2, r2, i2, s2, o2, a2) {
      var c2 = ct(t2, n2);
      s2 = c2 ? 1 : s2, o2 = !!o2 || 3 === s2, c2 = a2 && !c2, (2 === s2 || c2) && We(t2) && (n2 = 0 | (e2 = t2.v)[tt]);
      var h2 = (t2 = sn(e2, i2)) === et ? 7 : 0 | t2[tt], u2 = on(h2, n2);
      if (a2 = !(4 & u2)) {
        var l2 = t2, f2 = n2;
        const e3 = !!(2 & u2);
        e3 && (f2 |= 2);
        let i3 = !e3, s3 = true, o3 = 0, a3 = 0;
        for (; o3 < l2.length; o3++) {
          const t3 = de(l2[o3], r2, false, f2);
          if (t3 instanceof r2) {
            if (!e3) {
              const e4 = ct(t3);
              i3 &&= !e4, s3 &&= e4;
            }
            l2[a3++] = t3;
          }
        }
        a3 < o3 && (l2.length = a3), u2 |= 4, u2 = s3 ? -4097 & u2 : 4096 | u2, u2 = i3 ? 8 | u2 : -9 & u2;
      }
      if (u2 !== h2 && (it(t2, u2), 2 & u2 && Object.freeze(t2)), c2 && !(8 & u2 || !t2.length && (1 === s2 || 4 === s2 && (2 & u2 || !(16 & u2) && 32 & n2)))) {
        for (an(u2) && (t2 = Xt(t2), u2 = bn(u2, n2), n2 = tn(e2, n2, i2, t2)), r2 = t2, c2 = u2, h2 = 0; h2 < r2.length; h2++) (l2 = r2[h2]) !== (u2 = He(l2)) && (r2[h2] = u2);
        c2 |= 8, it(t2, u2 = c2 = r2.length ? 4096 | c2 : -4097 & c2);
      }
      return rn(t2, u2, e2, n2, i2, s2, a2, o2);
    }
    function En(t2, e2, n2) {
      const r2 = t2.v;
      return vn(t2, r2, 0 | r2[tt], e2, n2, en(), false, true);
    }
    function wn(t2) {
      return null == t2 && (t2 = void 0), t2;
    }
    function Tn(t2, e2, n2, r2, i2) {
      return Qe(t2, n2, r2 = wn(r2), i2), r2 && !ct(r2) && Ke(t2.v), t2;
    }
    function An(t2, e2, n2, r2) {
      t: {
        var i2 = r2 = wn(r2);
        ze(t2);
        const s2 = t2.v;
        let o2 = 0 | s2[tt];
        if (null == i2) {
          const t3 = dn(s2);
          if (gn(t3, s2, o2, n2) !== e2) break t;
          t3.set(n2, 0);
        } else o2 = pn(s2, o2, n2, e2);
        tn(s2, o2, e2, i2);
      }
      r2 && !ct(r2) && Ke(t2.v);
    }
    function bn(t2, e2) {
      return -273 & (2 & e2 ? 2 | t2 : -3 & t2);
    }
    function kn(t2, e2, n2, r2) {
      var i2 = r2;
      ze(t2), t2 = vn(t2, r2 = t2.v, 0 | r2[tt], n2, e2, 2, true), i2 = null != i2 ? i2 : new n2(), t2.push(i2), e2 = n2 = t2 === et ? 7 : 0 | t2[tt], (i2 = ct(i2)) ? (n2 &= -9, 1 === t2.length && (n2 &= -4097)) : n2 |= 4096, n2 !== e2 && it(t2, n2), i2 || Ke(r2);
    }
    function xn(t2, e2, n2) {
      return ne(Je(t2, e2, void 0, n2));
    }
    function Sn(t2, e2) {
      return Je(t2, e2, void 0, void 0, Jt) ?? 0;
    }
    function Ln(t2, e2, n2) {
      if (null != n2) {
        if ("number" != typeof n2) throw U("int32");
        if (!Kt(n2)) throw U("int32");
        n2 |= 0;
      }
      Qe(t2, e2, n2);
    }
    function Rn(t2, e2, n2) {
      Qe(t2, e2, $t(n2));
    }
    function In(t2, e2, n2) {
      un(t2, e2, le(n2), "");
    }
    function Fn(t2, e2, n2) {
      {
        ze(t2);
        const o2 = t2.v;
        let a2 = 0 | o2[tt];
        if (null == n2) tn(o2, a2, e2);
        else {
          var r2 = t2 = n2 === et ? 7 : 0 | n2[tt], i2 = an(t2), s2 = i2 || Object.isFrozen(n2);
          for (i2 || (t2 = 0), s2 || (n2 = Xt(n2), r2 = 0, t2 = bn(t2, a2), s2 = false), t2 |= 5, t2 |= (4 & t2 ? 512 & t2 ? 512 : 1024 & t2 ? 1024 : 0 : void 0) ?? 1024, i2 = 0; i2 < n2.length; i2++) {
            const e3 = n2[i2], o3 = ue(e3);
            Object.is(e3, o3) || (s2 && (n2 = Xt(n2), r2 = 0, t2 = bn(t2, a2), s2 = false), n2[i2] = o3);
          }
          t2 !== r2 && (s2 && (n2 = Xt(n2), t2 = bn(t2, a2)), it(n2, t2)), tn(o2, a2, e2, n2);
        }
      }
    }
    function Pn(t2, e2, n2) {
      ze(t2), nn(t2, e2, fe, 2, true).push(ue(n2));
    }
    var Mn = class {
      constructor(t2, e2, n2) {
        if (this.buffer = t2, n2 && !e2) throw Error();
        this.g = e2;
      }
    };
    function On(t2, e2) {
      if ("string" == typeof t2) return new Mn(S(t2), e2);
      if (Array.isArray(t2)) return new Mn(new Uint8Array(t2), e2);
      if (t2.constructor === Uint8Array) return new Mn(t2, false);
      if (t2.constructor === ArrayBuffer) return t2 = new Uint8Array(t2), new Mn(t2, false);
      if (t2.constructor === P) return e2 = F(t2) || new Uint8Array(0), new Mn(e2, true, t2);
      if (t2 instanceof Uint8Array) return t2 = t2.constructor === Uint8Array ? t2 : new Uint8Array(t2.buffer, t2.byteOffset, t2.byteLength), new Mn(t2, false);
      throw Error();
    }
    function Cn(t2, e2) {
      let n2, r2 = 0, i2 = 0, s2 = 0;
      const o2 = t2.h;
      let a2 = t2.g;
      do {
        n2 = o2[a2++], r2 |= (127 & n2) << s2, s2 += 7;
      } while (s2 < 32 && 128 & n2);
      if (s2 > 32) for (i2 |= (127 & n2) >> 4, s2 = 3; s2 < 32 && 128 & n2; s2 += 7) n2 = o2[a2++], i2 |= (127 & n2) << s2;
      if (jn(t2, a2), !(128 & n2)) return e2(r2 >>> 0, i2 >>> 0);
      throw Error();
    }
    function Nn(t2) {
      let e2 = 0, n2 = t2.g;
      const r2 = n2 + 10, i2 = t2.h;
      for (; n2 < r2; ) {
        const r3 = i2[n2++];
        if (e2 |= r3, 0 == (128 & r3)) return jn(t2, n2), !!(127 & e2);
      }
      throw Error();
    }
    function Un(t2) {
      const e2 = t2.h;
      let n2 = t2.g, r2 = e2[n2++], i2 = 127 & r2;
      if (128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 7, 128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 14, 128 & r2 && (r2 = e2[n2++], i2 |= (127 & r2) << 21, 128 & r2 && (r2 = e2[n2++], i2 |= r2 << 28, 128 & r2 && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++] && 128 & e2[n2++]))))) throw Error();
      return jn(t2, n2), i2;
    }
    function Dn(t2) {
      return Un(t2) >>> 0;
    }
    function Bn(t2) {
      var e2 = t2.h;
      const n2 = t2.g;
      var r2 = e2[n2], i2 = e2[n2 + 1];
      const s2 = e2[n2 + 2];
      return e2 = e2[n2 + 3], jn(t2, t2.g + 4), t2 = 2 * ((i2 = (r2 << 0 | i2 << 8 | s2 << 16 | e2 << 24) >>> 0) >> 31) + 1, r2 = i2 >>> 23 & 255, i2 &= 8388607, 255 == r2 ? i2 ? NaN : t2 * (1 / 0) : 0 == r2 ? 1401298464324817e-60 * t2 * i2 : t2 * Math.pow(2, r2 - 150) * (i2 + 8388608);
    }
    function Gn(t2) {
      return Un(t2);
    }
    function jn(t2, e2) {
      if (t2.g = e2, e2 > t2.l) throw Error();
    }
    function Vn(t2, e2) {
      if (e2 < 0) throw Error();
      const n2 = t2.g;
      if ((e2 = n2 + e2) > t2.l) throw Error();
      return t2.g = e2, n2;
    }
    function Xn(t2, e2) {
      if (0 == e2) return I();
      var n2 = Vn(t2, e2);
      return t2.Y && t2.j ? n2 = t2.h.subarray(n2, n2 + e2) : (t2 = t2.h, n2 = n2 === (e2 = n2 + e2) ? new Uint8Array(0) : Lt ? t2.slice(n2, e2) : new Uint8Array(t2.subarray(n2, e2))), 0 == n2.length ? I() : new P(n2, R);
    }
    var Hn = [];
    function Wn(t2, e2, n2, r2) {
      if (tr.length) {
        const i2 = tr.pop();
        return i2.o(r2), i2.g.init(t2, e2, n2, r2), i2;
      }
      return new Qn(t2, e2, n2, r2);
    }
    function zn(t2) {
      t2.g.clear(), t2.l = -1, t2.h = -1, tr.length < 100 && tr.push(t2);
    }
    function Kn(t2) {
      var e2 = t2.g;
      if (e2.g == e2.l) return false;
      t2.m = t2.g.g;
      var n2 = Dn(t2.g);
      if (e2 = n2 >>> 3, !((n2 &= 7) >= 0 && n2 <= 5)) throw Error();
      if (e2 < 1) throw Error();
      return t2.l = e2, t2.h = n2, true;
    }
    function Yn(t2) {
      switch (t2.h) {
        case 0:
          0 != t2.h ? Yn(t2) : Nn(t2.g);
          break;
        case 1:
          jn(t2 = t2.g, t2.g + 8);
          break;
        case 2:
          if (2 != t2.h) Yn(t2);
          else {
            var e2 = Dn(t2.g);
            jn(t2 = t2.g, t2.g + e2);
          }
          break;
        case 5:
          jn(t2 = t2.g, t2.g + 4);
          break;
        case 3:
          for (e2 = t2.l; ; ) {
            if (!Kn(t2)) throw Error();
            if (4 == t2.h) {
              if (t2.l != e2) throw Error();
              break;
            }
            Yn(t2);
          }
          break;
        default:
          throw Error();
      }
    }
    function qn(t2, e2, n2) {
      const r2 = t2.g.l;
      var i2 = Dn(t2.g);
      let s2 = (i2 = t2.g.g + i2) - r2;
      if (s2 <= 0 && (t2.g.l = i2, n2(e2, t2, void 0, void 0, void 0), s2 = i2 - t2.g.g), s2) throw Error();
      return t2.g.g = i2, t2.g.l = r2, e2;
    }
    function $n(t2) {
      var e2 = Dn(t2.g), n2 = Vn(t2 = t2.g, e2);
      if (t2 = t2.h, a) {
        var c2, h2 = t2;
        (c2 = o) || (c2 = o = new TextDecoder("utf-8", { fatal: true })), e2 = n2 + e2, h2 = 0 === n2 && e2 === h2.length ? h2 : h2.subarray(n2, e2);
        try {
          var u2 = c2.decode(h2);
        } catch (t3) {
          if (void 0 === s) {
            try {
              c2.decode(new Uint8Array([128]));
            } catch (t4) {
            }
            try {
              c2.decode(new Uint8Array([97])), s = true;
            } catch (t4) {
              s = false;
            }
          }
          throw !s && (o = void 0), t3;
        }
      } else {
        e2 = (u2 = n2) + e2, n2 = [];
        let s2, o2 = null;
        for (; u2 < e2; ) {
          var l2 = t2[u2++];
          l2 < 128 ? n2.push(l2) : l2 < 224 ? u2 >= e2 ? r() : (s2 = t2[u2++], l2 < 194 || 128 != (192 & s2) ? (u2--, r()) : n2.push((31 & l2) << 6 | 63 & s2)) : l2 < 240 ? u2 >= e2 - 1 ? r() : (s2 = t2[u2++], 128 != (192 & s2) || 224 === l2 && s2 < 160 || 237 === l2 && s2 >= 160 || 128 != (192 & (c2 = t2[u2++])) ? (u2--, r()) : n2.push((15 & l2) << 12 | (63 & s2) << 6 | 63 & c2)) : l2 <= 244 ? u2 >= e2 - 2 ? r() : (s2 = t2[u2++], 128 != (192 & s2) || s2 - 144 + (l2 << 28) >> 30 != 0 || 128 != (192 & (c2 = t2[u2++])) || 128 != (192 & (h2 = t2[u2++])) ? (u2--, r()) : (l2 = (7 & l2) << 18 | (63 & s2) << 12 | (63 & c2) << 6 | 63 & h2, l2 -= 65536, n2.push(55296 + (l2 >> 10 & 1023), 56320 + (1023 & l2)))) : r(), n2.length >= 8192 && (o2 = i(o2, n2), n2.length = 0);
        }
        u2 = i(o2, n2);
      }
      return u2;
    }
    function Jn(t2) {
      const e2 = Dn(t2.g);
      return Xn(t2.g, e2);
    }
    function Zn(t2, e2, n2) {
      var r2 = Dn(t2.g);
      for (r2 = t2.g.g + r2; t2.g.g < r2; ) n2.push(e2(t2.g));
    }
    var Qn = class {
      constructor(t2, e2, n2, r2) {
        if (Hn.length) {
          const i2 = Hn.pop();
          i2.init(t2, e2, n2, r2), t2 = i2;
        } else t2 = new class {
          constructor(t3, e3, n3, r3) {
            this.h = null, this.j = false, this.g = this.l = this.m = 0, this.init(t3, e3, n3, r3);
          }
          init(t3, e3, n3, { Y: r3 = false, ea: i2 = false } = {}) {
            this.Y = r3, this.ea = i2, t3 && (t3 = On(t3, this.ea), this.h = t3.buffer, this.j = t3.g, this.m = e3 || 0, this.l = void 0 !== n3 ? this.m + n3 : this.h.length, this.g = this.m);
          }
          clear() {
            this.h = null, this.j = false, this.g = this.l = this.m = 0, this.Y = false;
          }
        }(t2, e2, n2, r2);
        this.g = t2, this.m = this.g.g, this.h = this.l = -1, this.o(r2);
      }
      o({ ha: t2 = false } = {}) {
        this.ha = t2;
      }
    };
    var tr = [];
    function er(t2) {
      return t2 ? /^\d+$/.test(t2) ? (jt(t2), new nr(It, Ft)) : null : rr ||= new nr(0, 0);
    }
    var nr = class {
      constructor(t2, e2) {
        this.h = t2 >>> 0, this.g = e2 >>> 0;
      }
    };
    var rr;
    function ir(t2) {
      return t2 ? /^-?\d+$/.test(t2) ? (jt(t2), new sr(It, Ft)) : null : or ||= new sr(0, 0);
    }
    var sr = class {
      constructor(t2, e2) {
        this.h = t2 >>> 0, this.g = e2 >>> 0;
      }
    };
    var or;
    function ar(t2, e2, n2) {
      for (; n2 > 0 || e2 > 127; ) t2.g.push(127 & e2 | 128), e2 = (e2 >>> 7 | n2 << 25) >>> 0, n2 >>>= 7;
      t2.g.push(e2);
    }
    function cr(t2, e2) {
      for (; e2 > 127; ) t2.g.push(127 & e2 | 128), e2 >>>= 7;
      t2.g.push(e2);
    }
    function hr(t2, e2) {
      if (e2 >= 0) cr(t2, e2);
      else {
        for (let n2 = 0; n2 < 9; n2++) t2.g.push(127 & e2 | 128), e2 >>= 7;
        t2.g.push(1);
      }
    }
    function ur(t2) {
      var e2 = It;
      t2.g.push(e2 >>> 0 & 255), t2.g.push(e2 >>> 8 & 255), t2.g.push(e2 >>> 16 & 255), t2.g.push(e2 >>> 24 & 255);
    }
    function lr(t2, e2) {
      0 !== e2.length && (t2.l.push(e2), t2.h += e2.length);
    }
    function fr(t2, e2, n2) {
      cr(t2.g, 8 * e2 + n2);
    }
    function dr(t2, e2) {
      return fr(t2, e2, 2), e2 = t2.g.end(), lr(t2, e2), e2.push(t2.h), e2;
    }
    function pr(t2, e2) {
      var n2 = e2.pop();
      for (n2 = t2.h + t2.g.length() - n2; n2 > 127; ) e2.push(127 & n2 | 128), n2 >>>= 7, t2.h++;
      e2.push(n2), t2.h++;
    }
    function gr(t2, e2, n2) {
      fr(t2, e2, 2), cr(t2.g, n2.length), lr(t2, t2.g.end()), lr(t2, n2);
    }
    function mr(t2, e2, n2, r2) {
      null != n2 && (e2 = dr(t2, e2), r2(n2, t2), pr(t2, e2));
    }
    function yr() {
      const t2 = class {
        constructor() {
          throw Error();
        }
      };
      return Object.setPrototypeOf(t2, t2.prototype), t2;
    }
    var _r = yr();
    var vr = yr();
    var Er = yr();
    var wr = yr();
    var Tr = yr();
    var Ar = yr();
    var br = yr();
    var kr = yr();
    var xr = yr();
    var Sr = yr();
    function Lr(t2, e2, n2) {
      var r2 = t2.v;
      W && W in r2 && (r2 = r2[W]) && delete r2[e2.g], e2.h ? e2.j(t2, e2.h, e2.g, n2, e2.l) : e2.j(t2, e2.g, n2, e2.l);
    }
    var Rr = class {
      constructor(t2, e2) {
        this.v = De(t2, e2, void 0, 2048);
      }
      toJSON() {
        return Ne(this);
      }
      j() {
        var t2 = Lo, e2 = this.v, n2 = t2.g, r2 = W;
        if (G && r2 && null != e2[r2]?.[n2] && D(z, 3), e2 = t2.g, J && W && void 0 === J && (r2 = (n2 = this.v)[W]) && (r2 = r2.da)) try {
          r2(n2, e2, Re);
        } catch (t3) {
          l(t3);
        }
        return t2.h ? t2.m(this, t2.h, t2.g, t2.l) : t2.m(this, t2.g, t2.defaultValue, t2.l);
      }
      clone() {
        const t2 = this.v, e2 = 0 | t2[tt];
        return Ye(this, t2, e2) ? je(this, t2, true) : new this.constructor(Xe(t2, e2, false));
      }
    };
    Rr.prototype[$] = at, Rr.prototype.toString = function() {
      return this.v.toString();
    };
    var Ir = class {
      constructor(t2, e2, n2) {
        this.g = t2, this.h = e2, t2 = _r, this.l = !!t2 && n2 === t2 || false;
      }
    };
    function Fr(t2, e2) {
      return new Ir(t2, e2, _r);
    }
    function Pr(t2, e2, n2, r2, i2) {
      mr(t2, n2, Hr(e2, r2), i2);
    }
    var Mr = Fr(function(t2, e2, n2, r2, i2) {
      return 2 === t2.h && (qn(t2, mn(e2, r2, n2), i2), true);
    }, Pr);
    var Or = Fr(function(t2, e2, n2, r2, i2) {
      return 2 === t2.h && (qn(t2, mn(e2, r2, n2), i2), true);
    }, Pr);
    var Cr = Symbol();
    var Nr = Symbol();
    var Ur = Symbol();
    var Dr = Symbol();
    var Br = Symbol();
    var Gr;
    var jr;
    function Vr(t2, e2, n2, r2) {
      var i2 = r2[t2];
      if (i2) return i2;
      (i2 = {}).qa = r2, i2.T = function(t3) {
        switch (typeof t3) {
          case "boolean":
            return Oe ||= [0, void 0, true];
          case "number":
            return t3 > 0 ? void 0 : 0 === t3 ? Ce ||= [0, void 0] : [-t3, void 0];
          case "string":
            return [0, t3];
          case "object":
            return t3;
        }
      }(r2[0]);
      var s2 = r2[1];
      let o2 = 1;
      s2 && s2.constructor === Object && (i2.ba = s2, "function" == typeof (s2 = r2[++o2]) && (i2.ma = true, Gr ??= s2, jr ??= r2[o2 + 1], s2 = r2[o2 += 2]));
      const a2 = {};
      for (; s2 && Array.isArray(s2) && s2.length && "number" == typeof s2[0] && s2[0] > 0; ) {
        for (var c2 = 0; c2 < s2.length; c2++) a2[s2[c2]] = s2;
        s2 = r2[++o2];
      }
      for (c2 = 1; void 0 !== s2; ) {
        let t3;
        "number" == typeof s2 && (c2 += s2, s2 = r2[++o2]);
        var h2 = void 0;
        if (s2 instanceof Ir ? t3 = s2 : (t3 = Mr, o2--), t3?.l) {
          s2 = r2[++o2], h2 = r2;
          var u2 = o2;
          "function" == typeof s2 && (s2 = s2(), h2[u2] = s2), h2 = s2;
        }
        for (u2 = c2 + 1, "number" == typeof (s2 = r2[++o2]) && s2 < 0 && (u2 -= s2, s2 = r2[++o2]); c2 < u2; c2++) {
          const r3 = a2[c2];
          h2 ? n2(i2, c2, t3, h2, r3) : e2(i2, c2, t3, r3);
        }
      }
      return r2[t2] = i2;
    }
    function Xr(t2) {
      return Array.isArray(t2) ? t2[0] instanceof Ir ? t2 : [Or, t2] : [t2, void 0];
    }
    function Hr(t2, e2) {
      return t2 instanceof Rr ? t2.v : Array.isArray(t2) ? Ue(t2, e2) : void 0;
    }
    function Wr(t2, e2, n2, r2) {
      const i2 = n2.g;
      t2[e2] = r2 ? (t3, e3, n3) => i2(t3, e3, n3, r2) : i2;
    }
    function zr(t2, e2, n2, r2, i2) {
      const s2 = n2.g;
      let o2, a2;
      t2[e2] = (t3, e3, n3) => s2(t3, e3, n3, a2 ||= Vr(Nr, Wr, zr, r2).T, o2 ||= Kr(r2), i2);
    }
    function Kr(t2) {
      let e2 = t2[Ur];
      if (null != e2) return e2;
      const n2 = Vr(Nr, Wr, zr, t2);
      return e2 = n2.ma ? (t3, e3) => Gr(t3, e3, n2) : (t3, e3) => {
        for (; Kn(e3) && 4 != e3.h; ) {
          var r2 = e3.l, i2 = n2[r2];
          if (null == i2) {
            var s2 = n2.ba;
            s2 && (s2 = s2[r2]) && (null != (s2 = qr(s2)) && (i2 = n2[r2] = s2));
          }
          if (null == i2 || !i2(e3, t3, r2)) {
            if (i2 = (s2 = e3).m, Yn(s2), s2.ha) var o2 = void 0;
            else o2 = s2.g.g - i2, s2.g.g = i2, o2 = Xn(s2.g, o2);
            i2 = void 0, s2 = t3, o2 && ((i2 = s2[W] ?? (s2[W] = new Le()))[r2] ?? (i2[r2] = [])).push(o2);
          }
        }
        return (t3 = xe(t3)) && (t3.da = n2.qa[Br]), true;
      }, t2[Ur] = e2, t2[Br] = Yr.bind(t2), e2;
    }
    function Yr(t2, e2, n2, r2) {
      var i2 = this[Nr];
      const s2 = this[Ur], o2 = Ue(void 0, i2.T), a2 = xe(t2);
      if (a2) {
        var c2 = false, h2 = i2.ba;
        if (h2) {
          if (i2 = (e3, n3, i3) => {
            if (0 !== i3.length) if (h2[n3]) for (const t3 of i3) {
              e3 = Wn(t3);
              try {
                c2 = true, s2(o2, e3);
              } finally {
                zn(e3);
              }
            }
            else r2?.(t2, n3, i3);
          }, null == e2) Se(a2, i2);
          else if (null != a2) {
            const t3 = a2[e2];
            t3 && i2(a2, e2, t3);
          }
          if (c2) {
            let r3 = 0 | t2[tt];
            if (2 & r3 && 2048 & r3 && !n2?.Ka) throw Error();
            const i3 = gt(r3), s3 = (e3, s4) => {
              if (null != Ze(t2, e3, i3)) {
                if (1 === n2?.Qa) return;
                throw Error();
              }
              null != s4 && (r3 = tn(t2, r3, e3, s4, i3)), delete a2[e3];
            };
            null == e2 ? dt(o2, 0 | o2[tt], (t3, e3) => {
              s3(t3, e3);
            }) : s3(e2, Ze(o2, e2, i3));
          }
        }
      }
    }
    function qr(t2) {
      const e2 = (t2 = Xr(t2))[0].g;
      if (t2 = t2[1]) {
        const n2 = Kr(t2), r2 = Vr(Nr, Wr, zr, t2).T;
        return (t3, i2, s2) => e2(t3, i2, s2, r2, n2);
      }
      return e2;
    }
    function $r(t2, e2, n2) {
      t2[e2] = n2.h;
    }
    function Jr(t2, e2, n2, r2) {
      let i2, s2;
      const o2 = n2.h;
      t2[e2] = (t3, e3, n3) => o2(t3, e3, n3, s2 ||= Vr(Cr, $r, Jr, r2).T, i2 ||= Zr(r2));
    }
    function Zr(t2) {
      let e2 = t2[Dr];
      if (!e2) {
        const n2 = Vr(Cr, $r, Jr, t2);
        e2 = (t3, e3) => Qr(t3, e3, n2), t2[Dr] = e2;
      }
      return e2;
    }
    function Qr(t2, e2, n2) {
      dt(t2, 0 | t2[tt], (t3, r2) => {
        if (null != r2) {
          var i2 = function(t4, e3) {
            var n3 = t4[e3];
            if (n3) return n3;
            if ((n3 = t4.ba) && (n3 = n3[e3])) {
              var r3 = (n3 = Xr(n3))[0].h;
              if (n3 = n3[1]) {
                const e4 = Zr(n3), i3 = Vr(Cr, $r, Jr, n3).T;
                n3 = t4.ma ? jr(i3, e4) : (t5, n4, s2) => r3(t5, n4, s2, i3, e4);
              } else n3 = r3;
              return t4[e3] = n3;
            }
          }(n2, t3);
          i2 ? i2(e2, r2, t3) : t3 < 500 || D(Y, 3);
        }
      }), (t2 = xe(t2)) && Se(t2, (t3, n3, r2) => {
        for (lr(e2, e2.g.end()), t3 = 0; t3 < r2.length; t3++) lr(e2, F(r2[t3]) || new Uint8Array(0));
      });
    }
    var ti = wt(0);
    function ei(t2, e2) {
      if (Array.isArray(e2)) {
        var n2 = 0 | e2[tt];
        if (4 & n2) return e2;
        for (var r2 = 0, i2 = 0; r2 < e2.length; r2++) {
          const n3 = t2(e2[r2]);
          null != n3 && (e2[i2++] = n3);
        }
        return i2 < r2 && (e2.length = i2), (t2 = -1537 & (5 | n2)) !== n2 && it(e2, t2), 2 & t2 && Object.freeze(e2), e2;
      }
    }
    function ni(t2, e2, n2) {
      return new Ir(t2, e2, n2);
    }
    function ri(t2, e2, n2) {
      return new Ir(t2, e2, n2);
    }
    function ii(t2, e2, n2) {
      tn(t2, 0 | t2[tt], e2, n2, gt(0 | t2[tt]));
    }
    var si = Fr(function(t2, e2, n2, r2, i2) {
      if (2 !== t2.h) return false;
      if (t2 = Xt(t2 = qn(t2, Ue([void 0, void 0], r2), i2)), i2 = gt(r2 = 0 | e2[tt]), 2 & r2) throw Error();
      let s2 = Ze(e2, n2, i2);
      if (s2 instanceof we) 0 != (2 & s2.J) ? (s2 = s2.V(), s2.push(t2), tn(e2, r2, n2, s2, i2)) : s2.Ma(t2);
      else if (Array.isArray(s2)) {
        var o2 = 0 | s2[tt];
        8192 & o2 || it(s2, o2 |= 8192), 2 & o2 && (s2 = hn(s2), tn(e2, r2, n2, s2, i2)), s2.push(t2);
      } else tn(e2, r2, n2, ot([t2]), i2);
      return true;
    }, function(t2, e2, n2, r2, i2) {
      if (e2 instanceof we) e2.forEach((e3, s2) => {
        mr(t2, n2, Ue([s2, e3], r2), i2);
      });
      else if (Array.isArray(e2)) {
        for (let s2 = 0; s2 < e2.length; s2++) {
          const o2 = e2[s2];
          Array.isArray(o2) && mr(t2, n2, Ue(o2, r2), i2);
        }
        ot(e2);
      }
    });
    function oi(t2, e2, n2) {
      null != (e2 = Jt(e2)) && (fr(t2, n2, 5), t2 = t2.g, Ot(e2), ur(t2));
    }
    function ai(t2, e2, n2) {
      if (e2 = function(t3) {
        if (null == t3) return t3;
        const e3 = typeof t3;
        if ("bigint" === e3) return String(Ht(64, t3));
        if (ee(t3)) {
          if ("string" === e3) return oe(t3);
          if ("number" === e3) return se(t3);
        }
      }(e2), null != e2) {
        if ("string" == typeof e2) ir(e2);
        if (null != e2) switch (fr(t2, n2, 0), typeof e2) {
          case "number":
            t2 = t2.g, Mt(e2), ar(t2, It, Ft);
            break;
          case "bigint":
            n2 = BigInt.asUintN(64, e2), n2 = new sr(Number(n2 & BigInt(4294967295)), Number(n2 >> BigInt(32))), ar(t2.g, n2.h, n2.g);
            break;
          default:
            n2 = ir(e2), ar(t2.g, n2.h, n2.g);
        }
      }
    }
    function ci(t2, e2, n2) {
      null != (e2 = ne(e2)) && null != e2 && (fr(t2, n2, 0), hr(t2.g, e2));
    }
    function hi(t2, e2, n2) {
      null != (e2 = Qt(e2)) && (fr(t2, n2, 0), t2.g.g.push(e2 ? 1 : 0));
    }
    function ui(t2, e2, n2) {
      null != (e2 = fe(e2)) && gr(t2, n2, u(e2));
    }
    function li(t2, e2, n2, r2, i2) {
      mr(t2, n2, Hr(e2, r2), i2);
    }
    function fi(t2, e2, n2) {
      null != (e2 = null == e2 || "string" == typeof e2 || e2 instanceof P ? e2 : void 0) && gr(t2, n2, On(e2, true).buffer);
    }
    function di(t2, e2, n2) {
      null != (e2 = re(e2)) && null != e2 && (fr(t2, n2, 0), cr(t2.g, e2));
    }
    function pi(t2, e2, n2) {
      return (5 === t2.h || 2 === t2.h) && (e2 = ln(e2, 0 | e2[tt], n2), 2 == t2.h ? Zn(t2, Bn, e2) : e2.push(Bn(t2.g)), true);
    }
    var gi = ni(function(t2, e2, n2) {
      return 5 === t2.h && (ii(e2, n2, Bn(t2.g)), true);
    }, oi, kr);
    var mi = ri(pi, function(t2, e2, n2) {
      if (null != (e2 = ei(Jt, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
        var r2 = t2, i2 = n2, s2 = e2[o2];
        null != s2 && (fr(r2, i2, 5), r2 = r2.g, Ot(s2), ur(r2));
      }
    }, kr);
    var yi = ri(pi, function(t2, e2, n2) {
      if (null != (e2 = ei(Jt, e2)) && e2.length) {
        fr(t2, n2, 2), cr(t2.g, 4 * e2.length);
        for (let r2 = 0; r2 < e2.length; r2++) n2 = t2.g, Ot(e2[r2]), ur(n2);
      }
    }, kr);
    var _i = ni(function(t2, e2, n2) {
      return 5 === t2.h && (ii(e2, n2, 0 === (t2 = Bn(t2.g)) ? void 0 : t2), true);
    }, oi, kr);
    var vi = ni(function(t2, e2, n2) {
      return 0 !== t2.h ? t2 = false : (ii(e2, n2, Cn(t2.g, Ut)), t2 = true), t2;
    }, ai, Ar);
    var Ei = ni(function(t2, e2, n2) {
      return 0 !== t2.h ? e2 = false : (ii(e2, n2, (t2 = Cn(t2.g, Ut)) === ti ? void 0 : t2), e2 = true), e2;
    }, ai, Ar);
    var wi = ni(function(t2, e2, n2) {
      return 0 !== t2.h ? t2 = false : (ii(e2, n2, Cn(t2.g, Nt)), t2 = true), t2;
    }, function(t2, e2, n2) {
      if (e2 = function(t3) {
        if (null == t3) return t3;
        var e3 = typeof t3;
        if ("bigint" === e3) return String(Wt(64, t3));
        if (ee(t3)) {
          if ("string" === e3) return e3 = Yt(Number(t3)), zt(e3) && e3 >= 0 ? t3 = String(e3) : (-1 !== (e3 = t3.indexOf(".")) && (t3 = t3.substring(0, e3)), (e3 = "-" !== t3[0] && ((e3 = t3.length) < 20 || 20 === e3 && t3 <= "18446744073709551615")) || (jt(t3), t3 = Dt(It, Ft))), t3;
          if ("number" === e3) return (t3 = Yt(t3)) >= 0 && zt(t3) || (Mt(t3), t3 = Ct(It, Ft)), t3;
        }
      }(e2), null != e2) {
        if ("string" == typeof e2) er(e2);
        if (null != e2) switch (fr(t2, n2, 0), typeof e2) {
          case "number":
            t2 = t2.g, Mt(e2), ar(t2, It, Ft);
            break;
          case "bigint":
            n2 = BigInt.asUintN(64, e2), n2 = new nr(Number(n2 & BigInt(4294967295)), Number(n2 >> BigInt(32))), ar(t2.g, n2.h, n2.g);
            break;
          default:
            n2 = er(e2), ar(t2.g, n2.h, n2.g);
        }
      }
    }, br);
    var Ti = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, Un(t2.g)), true);
    }, ci, wr);
    var Ai = ri(function(t2, e2, n2) {
      return (0 === t2.h || 2 === t2.h) && (e2 = ln(e2, 0 | e2[tt], n2), 2 == t2.h ? Zn(t2, Un, e2) : e2.push(Un(t2.g)), true);
    }, function(t2, e2, n2) {
      if (null != (e2 = ei(ne, e2)) && e2.length) {
        n2 = dr(t2, n2);
        for (let n3 = 0; n3 < e2.length; n3++) hr(t2.g, e2[n3]);
        pr(t2, n2);
      }
    }, wr);
    var bi = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, 0 === (t2 = Un(t2.g)) ? void 0 : t2), true);
    }, ci, wr);
    var ki = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, Nn(t2.g)), true);
    }, hi, vr);
    var xi = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, false === (t2 = Nn(t2.g)) ? void 0 : t2), true);
    }, hi, vr);
    var Si = ri(function(t2, e2, n2) {
      return 2 === t2.h && (t2 = $n(t2), ln(e2, 0 | e2[tt], n2).push(t2), true);
    }, function(t2, e2, n2) {
      if (null != (e2 = ei(fe, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
        var r2 = t2, i2 = n2, s2 = e2[o2];
        null != s2 && gr(r2, i2, u(s2));
      }
    }, Er);
    var Li = ni(function(t2, e2, n2) {
      return 2 === t2.h && (ii(e2, n2, "" === (t2 = $n(t2)) ? void 0 : t2), true);
    }, ui, Er);
    var Ri = ni(function(t2, e2, n2) {
      return 2 === t2.h && (ii(e2, n2, $n(t2)), true);
    }, ui, Er);
    var Ii = function(t2, e2, n2 = _r) {
      return new Ir(t2, e2, n2);
    }(function(t2, e2, n2, r2, i2) {
      return 2 === t2.h && (r2 = Ue(void 0, r2), ln(e2, 0 | e2[tt], n2).push(r2), qn(t2, r2, i2), true);
    }, function(t2, e2, n2, r2, i2) {
      if (Array.isArray(e2)) {
        for (let s2 = 0; s2 < e2.length; s2++) li(t2, e2[s2], n2, r2, i2);
        1 & (t2 = 0 | e2[tt]) || it(e2, 1 | t2);
      }
    });
    var Fi = Fr(function(t2, e2, n2, r2, i2, s2) {
      if (2 !== t2.h) return false;
      let o2 = 0 | e2[tt];
      return pn(e2, o2, s2, n2, gt(o2)), qn(t2, e2 = mn(e2, r2, n2), i2), true;
    }, li);
    var Pi = ni(function(t2, e2, n2) {
      return 2 === t2.h && (ii(e2, n2, Jn(t2)), true);
    }, fi, xr);
    var Mi = ri(function(t2, e2, n2) {
      return (0 === t2.h || 2 === t2.h) && (e2 = ln(e2, 0 | e2[tt], n2), 2 == t2.h ? Zn(t2, Dn, e2) : e2.push(Dn(t2.g)), true);
    }, function(t2, e2, n2) {
      if (null != (e2 = ei(re, e2))) for (let o2 = 0; o2 < e2.length; o2++) {
        var r2 = t2, i2 = n2, s2 = e2[o2];
        null != s2 && (fr(r2, i2, 0), cr(r2.g, s2));
      }
    }, Tr);
    var Oi = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, 0 === (t2 = Dn(t2.g)) ? void 0 : t2), true);
    }, di, Tr);
    var Ci = ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, Un(t2.g)), true);
    }, function(t2, e2, n2) {
      null != (e2 = ne(e2)) && (e2 = parseInt(e2, 10), fr(t2, n2, 0), hr(t2.g, e2));
    }, Sr);
    var Ni = class {
      constructor(t2, e2) {
        var n2 = ts;
        this.g = t2, this.h = e2, this.m = _n, this.j = Tn, this.defaultValue = void 0, this.l = null != n2.Oa ? pt : void 0;
      }
      register() {
        y(this);
      }
    };
    function Ui(t2, e2) {
      return new Ni(t2, e2);
    }
    function Di(t2, e2) {
      return (n2, r2) => {
        {
          const s2 = { ea: true };
          r2 && Object.assign(s2, r2), n2 = Wn(n2, void 0, void 0, s2);
          try {
            const r3 = new t2(), s3 = r3.v;
            Kr(e2)(s3, n2);
            var i2 = r3;
          } finally {
            zn(n2);
          }
        }
        return i2;
      };
    }
    function Bi(t2) {
      return function() {
        const e2 = new class {
          constructor() {
            this.l = [], this.h = 0, this.g = new class {
              constructor() {
                this.g = [];
              }
              length() {
                return this.g.length;
              }
              end() {
                const t3 = this.g;
                return this.g = [], t3;
              }
            }();
          }
        }();
        Qr(this.v, e2, Vr(Cr, $r, Jr, t2)), lr(e2, e2.g.end());
        const n2 = new Uint8Array(e2.h), r2 = e2.l, i2 = r2.length;
        let s2 = 0;
        for (let t3 = 0; t3 < i2; t3++) {
          const e3 = r2[t3];
          n2.set(e3, s2), s2 += e3.length;
        }
        return e2.l = [n2], n2;
      };
    }
    var Gi = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var ji = [0, Li, ni(function(t2, e2, n2) {
      return 2 === t2.h && (ii(e2, n2, (t2 = Jn(t2)) === I() ? void 0 : t2), true);
    }, function(t2, e2, n2) {
      if (null != e2) {
        if (e2 instanceof Rr) {
          const r2 = e2.Ra;
          return void (r2 ? (e2 = r2(e2), null != e2 && gr(t2, n2, On(e2, true).buffer)) : D(Y, 3));
        }
        if (Array.isArray(e2)) return void D(Y, 3);
      }
      fi(t2, e2, n2);
    }, xr)];
    var Vi;
    var Xi = globalThis.trustedTypes;
    function Hi(t2) {
      var e2;
      return void 0 === Vi && (Vi = function() {
        let t3 = null;
        if (!Xi) return t3;
        try {
          const e3 = (t4) => t4;
          t3 = Xi.createPolicy("goog#html", { createHTML: e3, createScript: e3, createScriptURL: e3 });
        } catch (t4) {
        }
        return t3;
      }()), t2 = (e2 = Vi) ? e2.createScriptURL(t2) : t2, new class {
        constructor(t3) {
          this.g = t3;
        }
        toString() {
          return this.g + "";
        }
      }(t2);
    }
    function Wi(t2, ...e2) {
      if (0 === e2.length) return Hi(t2[0]);
      let n2 = t2[0];
      for (let r2 = 0; r2 < e2.length; r2++) n2 += encodeURIComponent(e2[r2]) + t2[r2 + 1];
      return Hi(n2);
    }
    var zi = [0, Ti, Ci, ki, -1, Ai, Ci, -1, ki];
    var Ki = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Yi = [0, ki, Ri, ki, Ci, -1, ri(function(t2, e2, n2) {
      return (0 === t2.h || 2 === t2.h) && (e2 = ln(e2, 0 | e2[tt], n2), 2 == t2.h ? Zn(t2, Gn, e2) : e2.push(Un(t2.g)), true);
    }, function(t2, e2, n2) {
      if (null != (e2 = ei(ne, e2)) && e2.length) {
        n2 = dr(t2, n2);
        for (let n3 = 0; n3 < e2.length; n3++) hr(t2.g, e2[n3]);
        pr(t2, n2);
      }
    }, Sr), Ri, -1, [0, ki, -1], Ci, ki, -1];
    var qi = [0, 3, ki, -1, 2, [0, [2], Ti, Fi, [0, ni(function(t2, e2, n2) {
      return 0 === t2.h && (ii(e2, n2, Dn(t2.g)), true);
    }, di, Tr)]], [0, Ci, ki, Ci, ki, Ci, ki, Ri, -1], [0, [3, 4], Ri, -1, Fi, [0, Ti], Fi, [0, Ci]], [0]];
    var $i = [0, Ri, -2];
    var Ji = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Zi = [0];
    var Qi = [0, Ti, ki, 1, ki, -4];
    var ts = class extends Rr {
      constructor(t2) {
        super(t2, 2);
      }
    };
    var es = {};
    es[336783863] = [0, Ri, ki, -1, Ti, [0, [1, 2, 3, 4, 5, 6, 7, 8, 9], Fi, Zi, Fi, Yi, Fi, $i, Fi, Qi, Fi, zi, Fi, [0, Ri, -2], Fi, [0, Ri, Ci], Fi, qi, Fi, [0, Ci, -1, ki]], [0, Ri], ki, [0, [1, 3], [2, 4], Fi, [0, Ai], -1, Fi, [0, Si], -1, Ii, [0, Ri, -1]], Ri];
    var ns = [0, Ei, -1, xi, -3, Ei, Ai, Li, bi, Ei, -1, xi, bi, xi, -2, Li];
    function rs(t2, e2) {
      Pn(t2, 3, e2);
    }
    function is(t2, e2) {
      Pn(t2, 4, e2);
    }
    var ss = class extends Rr {
      constructor(t2) {
        super(t2, 500);
      }
      o(t2) {
        return Tn(this, 0, 7, t2);
      }
    };
    var os = [-1, {}];
    var as = [0, Ri, 1, os];
    var cs = [0, Ri, Si, os];
    function hs(t2, e2) {
      kn(t2, 1, ss, e2);
    }
    function us(t2, e2) {
      Pn(t2, 10, e2);
    }
    function ls(t2, e2) {
      Pn(t2, 15, e2);
    }
    var fs = class extends Rr {
      constructor(t2) {
        super(t2, 500);
      }
      o(t2) {
        return Tn(this, 0, 1001, t2);
      }
    };
    var ds = [-500, Ii, [-500, Li, -1, Si, -3, [-2, es, ki], Ii, ji, bi, -1, as, cs, Ii, [0, Li, xi], Li, ns, bi, Si, 987, Si], 4, Ii, [-500, Ri, -1, [-1, {}], 998, Ri], Ii, [-500, Ri, Si, -1, [-2, {}, ki], 997, Si, -1], bi, Ii, [-500, Ri, Si, os, 998, Si], Si, bi, as, cs, Ii, [0, Li, -1, os], Si, -2, ns, Li, -1, xi, [0, xi, Oi], 978, os, Ii, ji];
    fs.prototype.g = Bi(ds);
    var ps = Di(fs, ds);
    var gs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var ms = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      g() {
        return En(this, gs, 1);
      }
    };
    var ys = [0, Ii, [0, Ti, gi, Ri, -1]];
    var _s = Di(ms, ys);
    var vs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Es = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var ws = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      l() {
        return _n(this, vs, 2);
      }
      g() {
        return En(this, Es, 5);
      }
    };
    var Ts = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, Si, Ai, yi, [0, Ci, [0, Ti, -3], [0, gi, -3], [0, Ti, -1, [0, Ii, [0, Ti, -2]]], Ii, [0, gi, -1, Ri, gi]], Ri, -1, vi, Ii, [0, Ti, gi], Si, vi]);
    var As = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var bs = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, Ii, [0, gi, -4]]);
    var ks = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var xs = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, Ii, [0, gi, -4]]);
    var Ss = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Ls = [0, Ti, -1, yi, Ci];
    var Rs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    Rs.prototype.g = Bi([0, gi, -4, vi]);
    var Is = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Fs = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, Ii, [0, 1, Ti, Ri, ys], vi]);
    var Ps = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Ms = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      na() {
        const t2 = Je(this, 1, void 0, void 0, cn);
        return null == t2 ? I() : t2;
      }
    };
    var Os = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Cs = [1, 2];
    var Ns = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, Ii, [0, Cs, Fi, [0, yi], Fi, [0, Pi], Ti, Ri], vi]);
    var Us = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Ds = [0, Ri, Ti, gi, Si, -1];
    var Bs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Gs = [0, ki, -1];
    var js = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Vs = [1, 2, 3, 4, 5, 6];
    var Xs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      g() {
        return null != Je(this, 1, void 0, void 0, cn);
      }
      l() {
        return null != fe(Je(this, 2));
      }
    };
    var Hs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      g() {
        return Qt(Je(this, 2)) ?? false;
      }
    };
    var Ws = [0, Pi, Ri, [0, Ti, vi, -1], [0, wi, vi]];
    var zs = [0, Ws, ki, [0, Vs, Fi, Qi, Fi, Yi, Fi, zi, Fi, Zi, Fi, $i, Fi, qi], Ci];
    var Ks = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Ys = [0, zs, gi, -1, Ti];
    var qs = Ui(502141897, Ks);
    es[502141897] = Ys;
    var $s = Di(class extends Rr {
      constructor(t2) {
        super(t2);
      }
    }, [0, [0, Ci, -1, mi, Mi], Ls]);
    var Js = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Zs = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Qs = [0, zs, gi, [0, zs], ki];
    var to = Ui(508968150, Zs);
    es[508968150] = [0, zs, Ys, Qs, gi, [0, [0, Ws]]], es[508968149] = Qs;
    var eo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
      l() {
        return _n(this, Us, 2);
      }
      g() {
        Qe(this, 2);
      }
    };
    var no = [0, zs, Ds];
    es[478825465] = no;
    var ro = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var io = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var so = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var oo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var ao = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var co = [0, zs, [0, zs], no, -1];
    var ho = [0, zs, gi, Ti];
    var uo = [0, zs, gi];
    var lo = [0, zs, ho, uo, gi];
    var fo = Ui(479097054, ao);
    es[479097054] = [0, zs, lo, co], es[463370452] = co, es[464864288] = ho;
    var po = Ui(462713202, oo);
    es[462713202] = lo, es[474472470] = uo;
    var go = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var mo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var yo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var _o = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var vo = [0, zs, gi, -1, Ti];
    var Eo = [0, zs, gi, ki];
    _o.prototype.g = Bi([0, zs, uo, [0, zs], Ys, Qs, vo, Eo]);
    var wo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var To = Ui(456383383, wo);
    es[456383383] = [0, zs, Ds];
    var Ao = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var bo = Ui(476348187, Ao);
    es[476348187] = [0, zs, Gs];
    var ko = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var xo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var So = [0, Ci, -1];
    var Lo = Ui(458105876, class extends Rr {
      constructor(t2) {
        super(t2);
      }
      g() {
        let t2;
        var e2 = this.v;
        const n2 = 0 | e2[tt];
        return t2 = ct(this, n2), e2 = function(t3, e3, n3, r2) {
          var i2 = xo;
          !r2 && We(t3) && (n3 = 0 | (e3 = t3.v)[tt]);
          var s2 = Ze(e3, 2);
          if (t3 = false, null == s2) {
            if (r2) return ke();
            s2 = [];
          } else if (s2.constructor === we) {
            if (!(2 & s2.J) || r2) return s2;
            s2 = s2.V();
          } else Array.isArray(s2) ? t3 = !!(2 & (0 | s2[tt])) : s2 = [];
          if (r2) {
            if (!s2.length) return ke();
            t3 || (t3 = true, st(s2));
          } else t3 && (t3 = false, ot(s2), s2 = hn(s2));
          return !t3 && 32 & n3 && rt(s2, 32), n3 = tn(e3, n3, 2, r2 = new we(s2, i2, pe, void 0)), t3 || Ke(e3, n3), r2;
        }(this, e2, n2, t2), !t2 && xo && (e2.ra = true), e2;
      }
    });
    es[458105876] = [0, So, si, [true, vi, [0, Ri, -1, Si]], [0, Ai, ki, Ci]];
    var Ro = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Io = Ui(458105758, Ro);
    es[458105758] = [0, zs, Ri, So];
    var Fo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Po = [0, _i, -1, xi];
    var Mo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Oo = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Co = [1, 2];
    Oo.prototype.g = Bi([0, Co, Fi, Po, Fi, [0, Ii, Po]]);
    var No = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Uo = Ui(443442058, No);
    es[443442058] = [0, zs, Ri, Ti, gi, Si, -1, ki, gi], es[514774813] = vo;
    var Do = class extends Rr {
      constructor(t2) {
        super(t2);
      }
    };
    var Bo = Ui(516587230, Do);
    function Go(t2, e2) {
      return e2 = e2 ? e2.clone() : new Us(), void 0 !== t2.displayNamesLocale ? Qe(e2, 1, le(t2.displayNamesLocale)) : void 0 === t2.displayNamesLocale && Qe(e2, 1), void 0 !== t2.maxResults ? Ln(e2, 2, t2.maxResults) : "maxResults" in t2 && Qe(e2, 2), void 0 !== t2.scoreThreshold ? Rn(e2, 3, t2.scoreThreshold) : "scoreThreshold" in t2 && Qe(e2, 3), void 0 !== t2.categoryAllowlist ? Fn(e2, 4, t2.categoryAllowlist) : "categoryAllowlist" in t2 && Qe(e2, 4), void 0 !== t2.categoryDenylist ? Fn(e2, 5, t2.categoryDenylist) : "categoryDenylist" in t2 && Qe(e2, 5), e2;
    }
    function jo(t2) {
      const e2 = Number(t2);
      return Number.isSafeInteger(e2) ? e2 : String(t2);
    }
    function Vo(t2, e2 = -1, n2 = "") {
      return { categories: t2.map((t3) => ({ index: xn(t3, 1) ?? 0 ?? -1, score: Sn(t3, 2) ?? 0, categoryName: fe(Je(t3, 3)) ?? "" ?? "", displayName: fe(Je(t3, 4)) ?? "" ?? "" })), headIndex: e2, headName: n2 };
    }
    function Xo(t2) {
      const e2 = { classifications: En(t2, Is, 1).map((t3) => Vo(_n(t3, ms, 4)?.g() ?? [], xn(t3, 2) ?? 0, fe(Je(t3, 3)) ?? "")) };
      return null != function(t3) {
        return null == t3 ? t3 : "bigint" == typeof t3 ? (Tt(t3) ? t3 = Number(t3) : (t3 = Ht(64, t3), t3 = Tt(t3) ? Number(t3) : String(t3)), t3) : ee(t3) ? "number" == typeof t3 ? se(t3) : oe(t3) : void 0;
      }(Je(t2, 2, void 0, void 0, he)) && (e2.timestampMs = jo(Je(t2, 2, void 0, void 0, he) ?? qe)), e2;
    }
    function Ho(t2) {
      var e2 = nn(t2, 3, Jt, en()), n2 = nn(t2, 2, ne, en()), r2 = nn(t2, 1, fe, en()), i2 = nn(t2, 9, fe, en());
      const s2 = { categories: [], keypoints: [] };
      for (let t3 = 0; t3 < e2.length; t3++) s2.categories.push({ score: e2[t3], index: n2[t3] ?? -1, categoryName: r2[t3] ?? "", displayName: i2[t3] ?? "" });
      if ((e2 = _n(t2, ws, 4)?.l()) && (s2.boundingBox = { originX: xn(e2, 1, $e) ?? 0, originY: xn(e2, 2, $e) ?? 0, width: xn(e2, 3, $e) ?? 0, height: xn(e2, 4, $e) ?? 0, angle: 0 }), _n(t2, ws, 4)?.g().length) for (const e3 of _n(t2, ws, 4).g()) s2.keypoints.push({ x: Je(e3, 1, void 0, $e, Jt) ?? 0, y: Je(e3, 2, void 0, $e, Jt) ?? 0, score: Je(e3, 4, void 0, $e, Jt) ?? 0, label: fe(Je(e3, 3, void 0, $e)) ?? "" });
      return s2;
    }
    function Wo(t2) {
      const e2 = [];
      for (const n2 of En(t2, ks, 1)) e2.push({ x: Sn(n2, 1) ?? 0, y: Sn(n2, 2) ?? 0, z: Sn(n2, 3) ?? 0, visibility: Sn(n2, 4) ?? 0 });
      return e2;
    }
    function zo(t2) {
      const e2 = [];
      for (const n2 of En(t2, As, 1)) e2.push({ x: Sn(n2, 1) ?? 0, y: Sn(n2, 2) ?? 0, z: Sn(n2, 3) ?? 0, visibility: Sn(n2, 4) ?? 0 });
      return e2;
    }
    function Ko(t2) {
      return Array.from(t2, (t3) => t3 > 127 ? t3 - 256 : t3);
    }
    function Yo(t2, e2) {
      if (t2.length !== e2.length) throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t2.length} vs. ${e2.length}).`);
      let n2 = 0, r2 = 0, i2 = 0;
      for (let s2 = 0; s2 < t2.length; s2++) n2 += t2[s2] * e2[s2], r2 += t2[s2] * t2[s2], i2 += e2[s2] * e2[s2];
      if (r2 <= 0 || i2 <= 0) throw Error("Cannot compute cosine similarity on embedding with 0 norm.");
      return n2 / Math.sqrt(r2 * i2);
    }
    var qo;
    es[516587230] = [0, zs, vo, Eo, gi], es[518928384] = Eo;
    var $o = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]);
    async function Jo(t2) {
      if (t2) return true;
      if (void 0 === qo) try {
        await WebAssembly.instantiate($o), qo = true;
      } catch {
        qo = false;
      }
      return qo;
    }
    async function Zo(t2, e2, n2) {
      return { wasmLoaderPath: `${e2}/${t2}_${n2 = `wasm${n2 ? "_module" : ""}${await Jo(n2) ? "" : "_nosimd"}_internal`}.js`, wasmBinaryPath: `${e2}/${t2}_${n2}.wasm` };
    }
    var Qo = class {
    };
    function ta() {
      var t2 = navigator;
      return "undefined" != typeof OffscreenCanvas && (!function(t3 = navigator) {
        return (t3 = t3.userAgent).includes("Safari") && !t3.includes("Chrome");
      }(t2) || !!((t2 = t2.userAgent.match(/Version\/([\d]+).*Safari/)) && t2.length >= 1 && Number(t2[1]) >= 17));
    }
    async function ea(e2) {
      if ("function" != typeof importScripts) {
        const t2 = document.createElement("script");
        return t2.src = e2.toString(), t2.crossOrigin = "anonymous", new Promise((e3, n2) => {
          t2.addEventListener("load", () => {
            e3();
          }, false), t2.addEventListener("error", (t3) => {
            n2(t3);
          }, false), document.body.appendChild(t2);
        });
      }
      try {
        importScripts(e2.toString());
      } catch (n2) {
        if (!(n2 instanceof TypeError)) throw n2;
        {
          const n3 = self.import;
          n3 ? await n3(e2.toString()) : await function(e3) {
            return Promise.resolve().then(function() {
              return t(require(e3));
            });
          }(e2.toString());
        }
      }
    }
    function na(t2) {
      return void 0 !== t2.videoWidth ? [t2.videoWidth, t2.videoHeight] : void 0 !== t2.naturalWidth ? [t2.naturalWidth, t2.naturalHeight] : void 0 !== t2.displayWidth ? [t2.displayWidth, t2.displayHeight] : [t2.width, t2.height];
    }
    function ra(t2, e2, n2) {
      t2.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"), n2(e2 = t2.i.stringToNewUTF8(e2)), t2.i._free(e2);
    }
    function ia(t2, e2, n2) {
      if (!t2.i.canvas) throw Error("No OpenGL canvas configured.");
      if (n2 ? t2.i._bindTextureToStream(n2) : t2.i._bindTextureToCanvas(), !(n2 = t2.i.canvas.getContext("webgl2") || t2.i.canvas.getContext("webgl"))) throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");
      t2.i.gpuOriginForWebTexturesIsBottomLeft && n2.pixelStorei(n2.UNPACK_FLIP_Y_WEBGL, true), n2.texImage2D(n2.TEXTURE_2D, 0, n2.RGBA, n2.RGBA, n2.UNSIGNED_BYTE, e2), t2.i.gpuOriginForWebTexturesIsBottomLeft && n2.pixelStorei(n2.UNPACK_FLIP_Y_WEBGL, false);
      const [r2, i2] = na(e2);
      return !t2.l || r2 === t2.i.canvas.width && i2 === t2.i.canvas.height || (t2.i.canvas.width = r2, t2.i.canvas.height = i2), [r2, i2];
    }
    function sa(t2, e2, n2) {
      t2.m || console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");
      const r2 = new Uint32Array(e2.length);
      for (let n3 = 0; n3 < e2.length; n3++) r2[n3] = t2.i.stringToNewUTF8(e2[n3]);
      e2 = t2.i._malloc(4 * r2.length), t2.i.HEAPU32.set(r2, e2 >> 2), n2(e2);
      for (const e3 of r2) t2.i._free(e3);
      t2.i._free(e2);
    }
    function oa(t2, e2, n2) {
      t2.i.simpleListeners = t2.i.simpleListeners || {}, t2.i.simpleListeners[e2] = n2;
    }
    function aa(t2, e2, n2) {
      let r2 = [];
      t2.i.simpleListeners = t2.i.simpleListeners || {}, t2.i.simpleListeners[e2] = (t3, e3, i2) => {
        e3 ? (n2(r2, i2), r2 = []) : r2.push(t3);
      };
    }
    Qo.forVisionTasks = function(t2, e2 = false) {
      return Zo("vision", t2 ?? Wi``, e2);
    }, Qo.forTextTasks = function(t2, e2 = false) {
      return Zo("text", t2 ?? Wi``, e2);
    }, Qo.forGenAiTasks = function(t2, e2 = false) {
      return Zo("genai", t2 ?? Wi``, e2);
    }, Qo.forAudioTasks = function(t2, e2 = false) {
      return Zo("audio", t2 ?? Wi``, e2);
    }, Qo.isSimdSupported = function(t2 = false) {
      return Jo(t2);
    };
    async function ca(t2, e2, n2, r2) {
      return t2 = await (async (t3, e3, n3, r3, i2) => {
        if (e3 && await ea(e3), !self.ModuleFactory) throw Error("ModuleFactory not set.");
        if (n3 && (await ea(n3), !self.ModuleFactory)) throw Error("ModuleFactory not set.");
        return self.Module && i2 && ((e3 = self.Module).locateFile = i2.locateFile, i2.mainScriptUrlOrBlob && (e3.mainScriptUrlOrBlob = i2.mainScriptUrlOrBlob)), i2 = await self.ModuleFactory(self.Module || i2), self.ModuleFactory = self.Module = void 0, new t3(i2, r3);
      })(t2, n2.wasmLoaderPath, n2.assetLoaderPath, e2, { locateFile: (t3) => t3.endsWith(".wasm") ? n2.wasmBinaryPath.toString() : n2.assetBinaryPath && t3.endsWith(".data") ? n2.assetBinaryPath.toString() : t3 }), await t2.o(r2), t2;
    }
    function ha(t2, e2) {
      const n2 = _n(t2.baseOptions, Xs, 1) || new Xs();
      "string" == typeof e2 ? (Qe(n2, 2, le(e2)), Qe(n2, 1)) : e2 instanceof Uint8Array && (Qe(n2, 1, ut(e2, false)), Qe(n2, 2)), Tn(t2.baseOptions, 0, 1, n2);
    }
    function ua(t2) {
      try {
        const e2 = t2.H.length;
        if (1 === e2) throw Error(t2.H[0].message);
        if (e2 > 1) throw Error("Encountered multiple errors: " + t2.H.map((t3) => t3.message).join(", "));
      } finally {
        t2.H = [];
      }
    }
    function la(t2, e2) {
      t2.C = Math.max(t2.C, e2);
    }
    function fa(t2, e2) {
      t2.B = new ss(), In(t2.B, 2, "PassThroughCalculator"), rs(t2.B, "free_memory"), is(t2.B, "free_memory_unused_out"), us(e2, "free_memory"), hs(e2, t2.B);
    }
    function da(t2, e2) {
      rs(t2.B, e2), is(t2.B, e2 + "_unused_out");
    }
    function pa(t2) {
      t2.g.addBoolToStream(true, "free_memory", t2.C);
    }
    var ga = class {
      constructor(t2) {
        this.g = t2, this.H = [], this.C = 0, this.g.setAutoRenderToScreen(false);
      }
      l(t2, e2 = true) {
        if (e2) {
          const e3 = t2.baseOptions || {};
          if (t2.baseOptions?.modelAssetBuffer && t2.baseOptions?.modelAssetPath) throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");
          if (!(_n(this.baseOptions, Xs, 1)?.g() || _n(this.baseOptions, Xs, 1)?.l() || t2.baseOptions?.modelAssetBuffer || t2.baseOptions?.modelAssetPath)) throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");
          if (function(t3, e4) {
            let n2 = _n(t3.baseOptions, js, 3);
            if (!n2) {
              var r2 = n2 = new js(), i2 = new Ji();
              An(r2, 4, Vs, i2);
            }
            "delegate" in e4 && ("GPU" === e4.delegate ? (e4 = n2, r2 = new Ki(), An(e4, 2, Vs, r2)) : (e4 = n2, r2 = new Ji(), An(e4, 4, Vs, r2))), Tn(t3.baseOptions, 0, 3, n2);
          }(this, e3), e3.modelAssetPath) return fetch(e3.modelAssetPath.toString()).then((t3) => {
            if (t3.ok) return t3.arrayBuffer();
            throw Error(`Failed to fetch model: ${e3.modelAssetPath} (${t3.status})`);
          }).then((t3) => {
            try {
              this.g.i.FS_unlink("/model.dat");
            } catch {
            }
            this.g.i.FS_createDataFile("/", "model.dat", new Uint8Array(t3), true, false, false), ha(this, "/model.dat"), this.m(), this.L();
          });
          if (e3.modelAssetBuffer instanceof Uint8Array) ha(this, e3.modelAssetBuffer);
          else if (e3.modelAssetBuffer) return async function(t3) {
            const e4 = [];
            for (var n2 = 0; ; ) {
              const { done: r2, value: i2 } = await t3.read();
              if (r2) break;
              e4.push(i2), n2 += i2.length;
            }
            if (0 === e4.length) return new Uint8Array(0);
            if (1 === e4.length) return e4[0];
            t3 = new Uint8Array(n2), n2 = 0;
            for (const r2 of e4) t3.set(r2, n2), n2 += r2.length;
            return t3;
          }(e3.modelAssetBuffer).then((t3) => {
            ha(this, t3), this.m(), this.L();
          });
        }
        return this.m(), this.L(), Promise.resolve();
      }
      L() {
      }
      ca() {
        let t2;
        if (this.g.ca((e2) => {
          t2 = ps(e2);
        }), !t2) throw Error("Failed to retrieve CalculatorGraphConfig");
        return t2;
      }
      setGraph(t2, e2) {
        this.g.attachErrorListener((t3, e3) => {
          this.H.push(Error(e3));
        }), this.g.Ja(), this.g.setGraph(t2, e2), this.B = void 0, ua(this);
      }
      finishProcessing() {
        this.g.finishProcessing(), ua(this);
      }
      close() {
        this.B = void 0, this.g.closeGraph();
      }
    };
    function ma(t2, e2) {
      if (!t2) throw Error(`Unable to obtain required WebGL resource: ${e2}`);
      return t2;
    }
    ga.prototype.close = ga.prototype.close;
    var ya = class {
      constructor(t2, e2, n2, r2) {
        this.g = t2, this.h = e2, this.m = n2, this.l = r2;
      }
      bind() {
        this.g.bindVertexArray(this.h);
      }
      close() {
        this.g.deleteVertexArray(this.h), this.g.deleteBuffer(this.m), this.g.deleteBuffer(this.l);
      }
    };
    function _a(t2, e2, n2) {
      const r2 = t2.g;
      if (n2 = ma(r2.createShader(n2), "Failed to create WebGL shader"), r2.shaderSource(n2, e2), r2.compileShader(n2), !r2.getShaderParameter(n2, r2.COMPILE_STATUS)) throw Error(`Could not compile WebGL shader: ${r2.getShaderInfoLog(n2)}`);
      return r2.attachShader(t2.h, n2), n2;
    }
    function va(t2, e2) {
      const n2 = t2.g, r2 = ma(n2.createVertexArray(), "Failed to create vertex array");
      n2.bindVertexArray(r2);
      const i2 = ma(n2.createBuffer(), "Failed to create buffer");
      n2.bindBuffer(n2.ARRAY_BUFFER, i2), n2.enableVertexAttribArray(t2.O), n2.vertexAttribPointer(t2.O, 2, n2.FLOAT, false, 0, 0), n2.bufferData(n2.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), n2.STATIC_DRAW);
      const s2 = ma(n2.createBuffer(), "Failed to create buffer");
      return n2.bindBuffer(n2.ARRAY_BUFFER, s2), n2.enableVertexAttribArray(t2.L), n2.vertexAttribPointer(t2.L, 2, n2.FLOAT, false, 0, 0), n2.bufferData(n2.ARRAY_BUFFER, new Float32Array(e2 ? [0, 1, 0, 0, 1, 0, 1, 1] : [0, 0, 0, 1, 1, 1, 1, 0]), n2.STATIC_DRAW), n2.bindBuffer(n2.ARRAY_BUFFER, null), n2.bindVertexArray(null), new ya(n2, r2, i2, s2);
    }
    function Ea(t2, e2) {
      if (t2.g) {
        if (e2 !== t2.g) throw Error("Cannot change GL context once initialized");
      } else t2.g = e2;
    }
    function wa(t2, e2, n2, r2) {
      return Ea(t2, e2), t2.h || (t2.m(), t2.D()), n2 ? (t2.u || (t2.u = va(t2, true)), n2 = t2.u) : (t2.A || (t2.A = va(t2, false)), n2 = t2.A), e2.useProgram(t2.h), n2.bind(), t2.l(), t2 = r2(), n2.g.bindVertexArray(null), t2;
    }
    function Ta(t2, e2, n2) {
      return Ea(t2, e2), t2 = ma(e2.createTexture(), "Failed to create texture"), e2.bindTexture(e2.TEXTURE_2D, t2), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_WRAP_S, e2.CLAMP_TO_EDGE), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_WRAP_T, e2.CLAMP_TO_EDGE), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_MIN_FILTER, n2 ?? e2.LINEAR), e2.texParameteri(e2.TEXTURE_2D, e2.TEXTURE_MAG_FILTER, n2 ?? e2.LINEAR), e2.bindTexture(e2.TEXTURE_2D, null), t2;
    }
    function Aa(t2, e2, n2) {
      Ea(t2, e2), t2.B || (t2.B = ma(e2.createFramebuffer(), "Failed to create framebuffe.")), e2.bindFramebuffer(e2.FRAMEBUFFER, t2.B), e2.framebufferTexture2D(e2.FRAMEBUFFER, e2.COLOR_ATTACHMENT0, e2.TEXTURE_2D, n2, 0);
    }
    function ba(t2) {
      t2.g?.bindFramebuffer(t2.g.FRAMEBUFFER, null);
    }
    var ka = class {
      H() {
        return "\n  precision mediump float;\n  varying vec2 vTex;\n  uniform sampler2D inputTexture;\n  void main() {\n    gl_FragColor = texture2D(inputTexture, vTex);\n  }\n ";
      }
      m() {
        const t2 = this.g;
        if (this.h = ma(t2.createProgram(), "Failed to create WebGL program"), this.X = _a(this, "\n  attribute vec2 aVertex;\n  attribute vec2 aTex;\n  varying vec2 vTex;\n  void main(void) {\n    gl_Position = vec4(aVertex, 0.0, 1.0);\n    vTex = aTex;\n  }", t2.VERTEX_SHADER), this.W = _a(this, this.H(), t2.FRAGMENT_SHADER), t2.linkProgram(this.h), !t2.getProgramParameter(this.h, t2.LINK_STATUS)) throw Error(`Error during program linking: ${t2.getProgramInfoLog(this.h)}`);
        this.O = t2.getAttribLocation(this.h, "aVertex"), this.L = t2.getAttribLocation(this.h, "aTex");
      }
      D() {
      }
      l() {
      }
      close() {
        if (this.h) {
          const t2 = this.g;
          t2.deleteProgram(this.h), t2.deleteShader(this.X), t2.deleteShader(this.W);
        }
        this.B && this.g.deleteFramebuffer(this.B), this.A && this.A.close(), this.u && this.u.close();
      }
    };
    var xa = class extends ka {
      H() {
        return "\n  precision mediump float;\n  uniform sampler2D backgroundTexture;\n  uniform sampler2D maskTexture;\n  uniform sampler2D colorMappingTexture;\n  varying vec2 vTex;\n  void main() {\n    vec4 backgroundColor = texture2D(backgroundTexture, vTex);\n    float category = texture2D(maskTexture, vTex).r;\n    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));\n    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);\n  }\n ";
      }
      D() {
        const t2 = this.g;
        t2.activeTexture(t2.TEXTURE1), this.C = Ta(this, t2, t2.LINEAR), t2.activeTexture(t2.TEXTURE2), this.j = Ta(this, t2, t2.NEAREST);
      }
      m() {
        super.m();
        const t2 = this.g;
        this.P = ma(t2.getUniformLocation(this.h, "backgroundTexture"), "Uniform location"), this.U = ma(t2.getUniformLocation(this.h, "colorMappingTexture"), "Uniform location"), this.M = ma(t2.getUniformLocation(this.h, "maskTexture"), "Uniform location");
      }
      l() {
        super.l();
        const t2 = this.g;
        t2.uniform1i(this.M, 0), t2.uniform1i(this.P, 1), t2.uniform1i(this.U, 2);
      }
      close() {
        this.C && this.g.deleteTexture(this.C), this.j && this.g.deleteTexture(this.j), super.close();
      }
    };
    var Sa = class extends ka {
      H() {
        return "\n  precision mediump float;\n  uniform sampler2D maskTexture;\n  uniform sampler2D defaultTexture;\n  uniform sampler2D overlayTexture;\n  varying vec2 vTex;\n  void main() {\n    float confidence = texture2D(maskTexture, vTex).r;\n    vec4 defaultColor = texture2D(defaultTexture, vTex);\n    vec4 overlayColor = texture2D(overlayTexture, vTex);\n    // Apply the alpha from the overlay and merge in the default color\n    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);\n    gl_FragColor = mix(defaultColor, overlayColor, confidence);\n  }\n ";
      }
      D() {
        const t2 = this.g;
        t2.activeTexture(t2.TEXTURE1), this.j = Ta(this, t2), t2.activeTexture(t2.TEXTURE2), this.C = Ta(this, t2);
      }
      m() {
        super.m();
        const t2 = this.g;
        this.M = ma(t2.getUniformLocation(this.h, "defaultTexture"), "Uniform location"), this.P = ma(t2.getUniformLocation(this.h, "overlayTexture"), "Uniform location"), this.I = ma(t2.getUniformLocation(this.h, "maskTexture"), "Uniform location");
      }
      l() {
        super.l();
        const t2 = this.g;
        t2.uniform1i(this.I, 0), t2.uniform1i(this.M, 1), t2.uniform1i(this.P, 2);
      }
      close() {
        this.j && this.g.deleteTexture(this.j), this.C && this.g.deleteTexture(this.C), super.close();
      }
    };
    function La(t2, e2) {
      switch (e2) {
        case 0:
          return t2.g.find((t3) => t3 instanceof Uint8Array);
        case 1:
          return t2.g.find((t3) => t3 instanceof Float32Array);
        case 2:
          return t2.g.find((t3) => "undefined" != typeof WebGLTexture && t3 instanceof WebGLTexture);
        default:
          throw Error(`Type is not supported: ${e2}`);
      }
    }
    function Ra(t2) {
      var e2 = La(t2, 1);
      if (!e2) {
        if (e2 = La(t2, 0)) e2 = new Float32Array(e2).map((t3) => t3 / 255);
        else {
          e2 = new Float32Array(t2.width * t2.height);
          const r2 = Fa(t2);
          var n2 = Ma(t2);
          if (Aa(n2, r2, Ia(t2)), "iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform) || navigator.userAgent.includes("Mac") && "document" in self && "ontouchend" in self.document) {
            n2 = new Float32Array(t2.width * t2.height * 4), r2.readPixels(0, 0, t2.width, t2.height, r2.RGBA, r2.FLOAT, n2);
            for (let t3 = 0, r3 = 0; t3 < e2.length; ++t3, r3 += 4) e2[t3] = n2[r3];
          } else r2.readPixels(0, 0, t2.width, t2.height, r2.RED, r2.FLOAT, e2);
        }
        t2.g.push(e2);
      }
      return e2;
    }
    function Ia(t2) {
      let e2 = La(t2, 2);
      if (!e2) {
        const n2 = Fa(t2);
        e2 = Oa(t2);
        const r2 = Ra(t2), i2 = Pa(t2);
        n2.texImage2D(n2.TEXTURE_2D, 0, i2, t2.width, t2.height, 0, n2.RED, n2.FLOAT, r2), Ca(t2);
      }
      return e2;
    }
    function Fa(t2) {
      if (!t2.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
      return t2.h || (t2.h = ma(t2.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t2.h;
    }
    function Pa(t2) {
      if (t2 = Fa(t2), !Na) if (t2.getExtension("EXT_color_buffer_float") && t2.getExtension("OES_texture_float_linear") && t2.getExtension("EXT_float_blend")) Na = t2.R32F;
      else {
        if (!t2.getExtension("EXT_color_buffer_half_float")) throw Error("GPU does not fully support 4-channel float32 or float16 formats");
        Na = t2.R16F;
      }
      return Na;
    }
    function Ma(t2) {
      return t2.l || (t2.l = new ka()), t2.l;
    }
    function Oa(t2) {
      const e2 = Fa(t2);
      e2.viewport(0, 0, t2.width, t2.height), e2.activeTexture(e2.TEXTURE0);
      let n2 = La(t2, 2);
      return n2 || (n2 = Ta(Ma(t2), e2, t2.m ? e2.LINEAR : e2.NEAREST), t2.g.push(n2), t2.j = true), e2.bindTexture(e2.TEXTURE_2D, n2), n2;
    }
    function Ca(t2) {
      t2.h.bindTexture(t2.h.TEXTURE_2D, null);
    }
    var Na;
    var Ua = class {
      constructor(t2, e2, n2, r2, i2, s2, o2) {
        this.g = t2, this.m = e2, this.j = n2, this.canvas = r2, this.l = i2, this.width = s2, this.height = o2, this.j && (0 === --Da && console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources."));
      }
      Fa() {
        return !!La(this, 0);
      }
      ka() {
        return !!La(this, 1);
      }
      R() {
        return !!La(this, 2);
      }
      ja() {
        return (e2 = La(t2 = this, 0)) || (e2 = Ra(t2), e2 = new Uint8Array(e2.map((t3) => Math.round(255 * t3))), t2.g.push(e2)), e2;
        var t2, e2;
      }
      ia() {
        return Ra(this);
      }
      N() {
        return Ia(this);
      }
      clone() {
        const t2 = [];
        for (const e2 of this.g) {
          let n2;
          if (e2 instanceof Uint8Array) n2 = new Uint8Array(e2);
          else if (e2 instanceof Float32Array) n2 = new Float32Array(e2);
          else {
            if (!(e2 instanceof WebGLTexture)) throw Error(`Type is not supported: ${e2}`);
            {
              const t3 = Fa(this), e3 = Ma(this);
              t3.activeTexture(t3.TEXTURE1), n2 = Ta(e3, t3, this.m ? t3.LINEAR : t3.NEAREST), t3.bindTexture(t3.TEXTURE_2D, n2);
              const r2 = Pa(this);
              t3.texImage2D(t3.TEXTURE_2D, 0, r2, this.width, this.height, 0, t3.RED, t3.FLOAT, null), t3.bindTexture(t3.TEXTURE_2D, null), Aa(e3, t3, n2), wa(e3, t3, false, () => {
                Oa(this), t3.clearColor(0, 0, 0, 0), t3.clear(t3.COLOR_BUFFER_BIT), t3.drawArrays(t3.TRIANGLE_FAN, 0, 4), Ca(this);
              }), ba(e3), Ca(this);
            }
          }
          t2.push(n2);
        }
        return new Ua(t2, this.m, this.R(), this.canvas, this.l, this.width, this.height);
      }
      close() {
        this.j && Fa(this).deleteTexture(La(this, 2)), Da = -1;
      }
    };
    Ua.prototype.close = Ua.prototype.close, Ua.prototype.clone = Ua.prototype.clone, Ua.prototype.getAsWebGLTexture = Ua.prototype.N, Ua.prototype.getAsFloat32Array = Ua.prototype.ia, Ua.prototype.getAsUint8Array = Ua.prototype.ja, Ua.prototype.hasWebGLTexture = Ua.prototype.R, Ua.prototype.hasFloat32Array = Ua.prototype.ka, Ua.prototype.hasUint8Array = Ua.prototype.Fa;
    var Da = 250;
    var Ba = { color: "white", lineWidth: 4, radius: 6 };
    function Ga(t2) {
      return { ...Ba, fillColor: (t2 = t2 || {}).color, ...t2 };
    }
    function ja(t2, e2) {
      return t2 instanceof Function ? t2(e2) : t2;
    }
    function Va(t2, e2, n2) {
      return Math.max(Math.min(e2, n2), Math.min(Math.max(e2, n2), t2));
    }
    function Xa(t2) {
      if (!t2.l) throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");
      return t2.l;
    }
    function Ha(t2) {
      if (!t2.j) throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");
      return t2.j;
    }
    function Wa(t2, e2, n2) {
      if (e2.R()) n2(e2.N());
      else {
        const r2 = e2.ka() ? e2.ia() : e2.ja();
        t2.m = t2.m ?? new ka();
        const i2 = Ha(t2);
        n2((t2 = new Ua([r2], e2.m, false, i2.canvas, t2.m, e2.width, e2.height)).N()), t2.close();
      }
    }
    function za(t2, e2, n2, r2) {
      const i2 = function(t3) {
        return t3.g || (t3.g = new xa()), t3.g;
      }(t2), s2 = Ha(t2), o2 = Array.isArray(n2) ? new ImageData(new Uint8ClampedArray(n2), 1, 1) : n2;
      wa(i2, s2, true, () => {
        !function(t4, e3, n3, r3) {
          const i3 = t4.g;
          if (i3.activeTexture(i3.TEXTURE0), i3.bindTexture(i3.TEXTURE_2D, e3), i3.activeTexture(i3.TEXTURE1), i3.bindTexture(i3.TEXTURE_2D, t4.C), i3.texImage2D(i3.TEXTURE_2D, 0, i3.RGBA, i3.RGBA, i3.UNSIGNED_BYTE, n3), t4.I && function(t5, e4) {
            if (t5 !== e4) return false;
            t5 = t5.entries(), e4 = e4.entries();
            for (const [n4, r4] of t5) {
              t5 = n4;
              const i4 = r4, s3 = e4.next();
              if (s3.done) return false;
              const [o3, a2] = s3.value;
              if (t5 !== o3 || i4[0] !== a2[0] || i4[1] !== a2[1] || i4[2] !== a2[2] || i4[3] !== a2[3]) return false;
            }
            return !!e4.next().done;
          }(t4.I, r3)) i3.activeTexture(i3.TEXTURE2), i3.bindTexture(i3.TEXTURE_2D, t4.j);
          else {
            t4.I = r3;
            const e4 = Array(1024).fill(0);
            r3.forEach((t5, n4) => {
              if (4 !== t5.length) throw Error(`Color at index ${n4} is not a four-channel value.`);
              e4[4 * n4] = t5[0], e4[4 * n4 + 1] = t5[1], e4[4 * n4 + 2] = t5[2], e4[4 * n4 + 3] = t5[3];
            }), i3.activeTexture(i3.TEXTURE2), i3.bindTexture(i3.TEXTURE_2D, t4.j), i3.texImage2D(i3.TEXTURE_2D, 0, i3.RGBA, 256, 1, 0, i3.RGBA, i3.UNSIGNED_BYTE, new Uint8Array(e4));
          }
        }(i2, e2, o2, r2), s2.clearColor(0, 0, 0, 0), s2.clear(s2.COLOR_BUFFER_BIT), s2.drawArrays(s2.TRIANGLE_FAN, 0, 4);
        const t3 = i2.g;
        t3.activeTexture(t3.TEXTURE0), t3.bindTexture(t3.TEXTURE_2D, null), t3.activeTexture(t3.TEXTURE1), t3.bindTexture(t3.TEXTURE_2D, null), t3.activeTexture(t3.TEXTURE2), t3.bindTexture(t3.TEXTURE_2D, null);
      });
    }
    function Ka(t2, e2, n2, r2) {
      const i2 = Ha(t2), s2 = function(t3) {
        return t3.h || (t3.h = new Sa()), t3.h;
      }(t2), o2 = Array.isArray(n2) ? new ImageData(new Uint8ClampedArray(n2), 1, 1) : n2, a2 = Array.isArray(r2) ? new ImageData(new Uint8ClampedArray(r2), 1, 1) : r2;
      wa(s2, i2, true, () => {
        var t3 = s2.g;
        t3.activeTexture(t3.TEXTURE0), t3.bindTexture(t3.TEXTURE_2D, e2), t3.activeTexture(t3.TEXTURE1), t3.bindTexture(t3.TEXTURE_2D, s2.j), t3.texImage2D(t3.TEXTURE_2D, 0, t3.RGBA, t3.RGBA, t3.UNSIGNED_BYTE, o2), t3.activeTexture(t3.TEXTURE2), t3.bindTexture(t3.TEXTURE_2D, s2.C), t3.texImage2D(t3.TEXTURE_2D, 0, t3.RGBA, t3.RGBA, t3.UNSIGNED_BYTE, a2), i2.clearColor(0, 0, 0, 0), i2.clear(i2.COLOR_BUFFER_BIT), i2.drawArrays(i2.TRIANGLE_FAN, 0, 4), i2.bindTexture(i2.TEXTURE_2D, null), (t3 = s2.g).activeTexture(t3.TEXTURE0), t3.bindTexture(t3.TEXTURE_2D, null), t3.activeTexture(t3.TEXTURE1), t3.bindTexture(t3.TEXTURE_2D, null), t3.activeTexture(t3.TEXTURE2), t3.bindTexture(t3.TEXTURE_2D, null);
      });
    }
    var Ya = class {
      constructor(t2, e2) {
        "undefined" != typeof CanvasRenderingContext2D && t2 instanceof CanvasRenderingContext2D || t2 instanceof OffscreenCanvasRenderingContext2D ? (this.l = t2, this.j = e2) : this.j = t2;
      }
      ya(t2, e2) {
        if (t2) {
          var n2 = Xa(this);
          e2 = Ga(e2), n2.save();
          var r2 = n2.canvas, i2 = 0;
          for (const s2 of t2) n2.fillStyle = ja(e2.fillColor, { index: i2, from: s2 }), n2.strokeStyle = ja(e2.color, { index: i2, from: s2 }), n2.lineWidth = ja(e2.lineWidth, { index: i2, from: s2 }), (t2 = new Path2D()).arc(s2.x * r2.width, s2.y * r2.height, ja(e2.radius, { index: i2, from: s2 }), 0, 2 * Math.PI), n2.fill(t2), n2.stroke(t2), ++i2;
          n2.restore();
        }
      }
      xa(t2, e2, n2) {
        if (t2 && e2) {
          var r2 = Xa(this);
          n2 = Ga(n2), r2.save();
          var i2 = r2.canvas, s2 = 0;
          for (const o2 of e2) {
            r2.beginPath(), e2 = t2[o2.start];
            const a2 = t2[o2.end];
            e2 && a2 && (r2.strokeStyle = ja(n2.color, { index: s2, from: e2, to: a2 }), r2.lineWidth = ja(n2.lineWidth, { index: s2, from: e2, to: a2 }), r2.moveTo(e2.x * i2.width, e2.y * i2.height), r2.lineTo(a2.x * i2.width, a2.y * i2.height)), ++s2, r2.stroke();
          }
          r2.restore();
        }
      }
      ua(t2, e2) {
        const n2 = Xa(this);
        e2 = Ga(e2), n2.save(), n2.beginPath(), n2.lineWidth = ja(e2.lineWidth, {}), n2.strokeStyle = ja(e2.color, {}), n2.fillStyle = ja(e2.fillColor, {}), n2.moveTo(t2.originX, t2.originY), n2.lineTo(t2.originX + t2.width, t2.originY), n2.lineTo(t2.originX + t2.width, t2.originY + t2.height), n2.lineTo(t2.originX, t2.originY + t2.height), n2.lineTo(t2.originX, t2.originY), n2.stroke(), n2.fill(), n2.restore();
      }
      va(t2, e2, n2 = [0, 0, 0, 255]) {
        this.l ? function(t3, e3, n3, r2) {
          const i2 = Ha(t3);
          Wa(t3, e3, (e4) => {
            za(t3, e4, n3, r2), (e4 = Xa(t3)).drawImage(i2.canvas, 0, 0, e4.canvas.width, e4.canvas.height);
          });
        }(this, t2, n2, e2) : za(this, t2.N(), n2, e2);
      }
      wa(t2, e2, n2) {
        this.l ? function(t3, e3, n3, r2) {
          const i2 = Ha(t3);
          Wa(t3, e3, (e4) => {
            Ka(t3, e4, n3, r2), (e4 = Xa(t3)).drawImage(i2.canvas, 0, 0, e4.canvas.width, e4.canvas.height);
          });
        }(this, t2, e2, n2) : Ka(this, t2.N(), e2, n2);
      }
      close() {
        this.g?.close(), this.g = void 0, this.h?.close(), this.h = void 0, this.m?.close(), this.m = void 0;
      }
    };
    function qa(t2, e2) {
      switch (e2) {
        case 0:
          return t2.g.find((t3) => t3 instanceof ImageData);
        case 1:
          return t2.g.find((t3) => "undefined" != typeof ImageBitmap && t3 instanceof ImageBitmap);
        case 2:
          return t2.g.find((t3) => "undefined" != typeof WebGLTexture && t3 instanceof WebGLTexture);
        default:
          throw Error(`Type is not supported: ${e2}`);
      }
    }
    function $a(t2) {
      var e2 = qa(t2, 0);
      if (!e2) {
        e2 = Za(t2);
        const n2 = Qa(t2), r2 = new Uint8Array(t2.width * t2.height * 4);
        Aa(n2, e2, Ja(t2)), e2.readPixels(0, 0, t2.width, t2.height, e2.RGBA, e2.UNSIGNED_BYTE, r2), ba(n2), e2 = new ImageData(new Uint8ClampedArray(r2.buffer), t2.width, t2.height), t2.g.push(e2);
      }
      return e2;
    }
    function Ja(t2) {
      let e2 = qa(t2, 2);
      if (!e2) {
        const n2 = Za(t2);
        e2 = tc(t2);
        const r2 = qa(t2, 1) || $a(t2);
        n2.texImage2D(n2.TEXTURE_2D, 0, n2.RGBA, n2.RGBA, n2.UNSIGNED_BYTE, r2), ec(t2);
      }
      return e2;
    }
    function Za(t2) {
      if (!t2.canvas) throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");
      return t2.h || (t2.h = ma(t2.canvas.getContext("webgl2"), "You cannot use a canvas that is already bound to a different type of rendering context.")), t2.h;
    }
    function Qa(t2) {
      return t2.l || (t2.l = new ka()), t2.l;
    }
    function tc(t2) {
      const e2 = Za(t2);
      e2.viewport(0, 0, t2.width, t2.height), e2.activeTexture(e2.TEXTURE0);
      let n2 = qa(t2, 2);
      return n2 || (n2 = Ta(Qa(t2), e2), t2.g.push(n2), t2.m = true), e2.bindTexture(e2.TEXTURE_2D, n2), n2;
    }
    function ec(t2) {
      t2.h.bindTexture(t2.h.TEXTURE_2D, null);
    }
    function nc(t2) {
      const e2 = Za(t2);
      return wa(Qa(t2), e2, true, () => function(t3, e3) {
        const n2 = t3.canvas;
        if (n2.width === t3.width && n2.height === t3.height) return e3();
        const r2 = n2.width, i2 = n2.height;
        return n2.width = t3.width, n2.height = t3.height, t3 = e3(), n2.width = r2, n2.height = i2, t3;
      }(t2, () => {
        if (e2.bindFramebuffer(e2.FRAMEBUFFER, null), e2.clearColor(0, 0, 0, 0), e2.clear(e2.COLOR_BUFFER_BIT), e2.drawArrays(e2.TRIANGLE_FAN, 0, 4), !(t2.canvas instanceof OffscreenCanvas)) throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");
        return t2.canvas.transferToImageBitmap();
      }));
    }
    Ya.prototype.close = Ya.prototype.close, Ya.prototype.drawConfidenceMask = Ya.prototype.wa, Ya.prototype.drawCategoryMask = Ya.prototype.va, Ya.prototype.drawBoundingBox = Ya.prototype.ua, Ya.prototype.drawConnectors = Ya.prototype.xa, Ya.prototype.drawLandmarks = Ya.prototype.ya, Ya.lerp = function(t2, e2, n2, r2, i2) {
      return Va(r2 * (1 - (t2 - e2) / (n2 - e2)) + i2 * (1 - (n2 - t2) / (n2 - e2)), r2, i2);
    }, Ya.clamp = Va;
    var rc = class {
      constructor(t2, e2, n2, r2, i2, s2, o2) {
        this.g = t2, this.j = e2, this.m = n2, this.canvas = r2, this.l = i2, this.width = s2, this.height = o2, (this.j || this.m) && (0 === --ic && console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources."));
      }
      Ea() {
        return !!qa(this, 0);
      }
      la() {
        return !!qa(this, 1);
      }
      R() {
        return !!qa(this, 2);
      }
      Ca() {
        return $a(this);
      }
      Ba() {
        var t2 = qa(this, 1);
        return t2 || (Ja(this), tc(this), t2 = nc(this), ec(this), this.g.push(t2), this.j = true), t2;
      }
      N() {
        return Ja(this);
      }
      clone() {
        const t2 = [];
        for (const e2 of this.g) {
          let n2;
          if (e2 instanceof ImageData) n2 = new ImageData(e2.data, this.width, this.height);
          else if (e2 instanceof WebGLTexture) {
            const t3 = Za(this), e3 = Qa(this);
            t3.activeTexture(t3.TEXTURE1), n2 = Ta(e3, t3), t3.bindTexture(t3.TEXTURE_2D, n2), t3.texImage2D(t3.TEXTURE_2D, 0, t3.RGBA, this.width, this.height, 0, t3.RGBA, t3.UNSIGNED_BYTE, null), t3.bindTexture(t3.TEXTURE_2D, null), Aa(e3, t3, n2), wa(e3, t3, false, () => {
              tc(this), t3.clearColor(0, 0, 0, 0), t3.clear(t3.COLOR_BUFFER_BIT), t3.drawArrays(t3.TRIANGLE_FAN, 0, 4), ec(this);
            }), ba(e3), ec(this);
          } else {
            if (!(e2 instanceof ImageBitmap)) throw Error(`Type is not supported: ${e2}`);
            Ja(this), tc(this), n2 = nc(this), ec(this);
          }
          t2.push(n2);
        }
        return new rc(t2, this.la(), this.R(), this.canvas, this.l, this.width, this.height);
      }
      close() {
        this.j && qa(this, 1).close(), this.m && Za(this).deleteTexture(qa(this, 2)), ic = -1;
      }
    };
    rc.prototype.close = rc.prototype.close, rc.prototype.clone = rc.prototype.clone, rc.prototype.getAsWebGLTexture = rc.prototype.N, rc.prototype.getAsImageBitmap = rc.prototype.Ba, rc.prototype.getAsImageData = rc.prototype.Ca, rc.prototype.hasWebGLTexture = rc.prototype.R, rc.prototype.hasImageBitmap = rc.prototype.la, rc.prototype.hasImageData = rc.prototype.Ea;
    var ic = 250;
    function sc(...t2) {
      return t2.map(([t3, e2]) => ({ start: t3, end: e2 }));
    }
    var oc = /* @__PURE__ */ function(t2) {
      return class extends t2 {
        Ja() {
          this.i._registerModelResourcesGraphService();
        }
      };
    }((ac = class {
      constructor(t2, e2) {
        this.l = true, this.i = t2, this.g = null, this.h = 0, this.m = "function" == typeof this.i._addIntToInputStream, void 0 !== e2 ? this.i.canvas = e2 : ta() ? this.i.canvas = new OffscreenCanvas(1, 1) : (console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."), this.i.canvas = document.createElement("canvas"));
      }
      async initializeGraph(t2) {
        const e2 = await (await fetch(t2)).arrayBuffer();
        t2 = !(t2.endsWith(".pbtxt") || t2.endsWith(".textproto")), this.setGraph(new Uint8Array(e2), t2);
      }
      setGraphFromString(t2) {
        this.setGraph(new TextEncoder().encode(t2), false);
      }
      setGraph(t2, e2) {
        const n2 = t2.length, r2 = this.i._malloc(n2);
        this.i.HEAPU8.set(t2, r2), e2 ? this.i._changeBinaryGraph(n2, r2) : this.i._changeTextGraph(n2, r2), this.i._free(r2);
      }
      configureAudio(t2, e2, n2, r2, i2) {
        this.i._configureAudio || console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'), ra(this, r2 || "input_audio", (r3) => {
          ra(this, i2 = i2 || "audio_header", (i3) => {
            this.i._configureAudio(r3, i3, t2, e2 ?? 0, n2);
          });
        });
      }
      setAutoResizeCanvas(t2) {
        this.l = t2;
      }
      setAutoRenderToScreen(t2) {
        this.i._setAutoRenderToScreen(t2);
      }
      setGpuBufferVerticalFlip(t2) {
        this.i.gpuOriginForWebTexturesIsBottomLeft = t2;
      }
      ca(t2) {
        oa(this, "__graph_config__", (e2) => {
          t2(e2);
        }), ra(this, "__graph_config__", (t3) => {
          this.i._getGraphConfig(t3, void 0);
        }), delete this.i.simpleListeners.__graph_config__;
      }
      attachErrorListener(t2) {
        this.i.errorListener = t2;
      }
      attachEmptyPacketListener(t2, e2) {
        this.i.emptyPacketListeners = this.i.emptyPacketListeners || {}, this.i.emptyPacketListeners[t2] = e2;
      }
      addAudioToStream(t2, e2, n2) {
        this.addAudioToStreamWithShape(t2, 0, 0, e2, n2);
      }
      addAudioToStreamWithShape(t2, e2, n2, r2, i2) {
        const s2 = 4 * t2.length;
        this.h !== s2 && (this.g && this.i._free(this.g), this.g = this.i._malloc(s2), this.h = s2), this.i.HEAPF32.set(t2, this.g / 4), ra(this, r2, (t3) => {
          this.i._addAudioToInputStream(this.g, e2, n2, t3, i2);
        });
      }
      addGpuBufferToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const [r2, i2] = ia(this, t2, e3);
          this.i._addBoundTextureToStream(e3, r2, i2, n2);
        });
      }
      addBoolToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          this.i._addBoolToInputStream(t2, e3, n2);
        });
      }
      addDoubleToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          this.i._addDoubleToInputStream(t2, e3, n2);
        });
      }
      addFloatToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          this.i._addFloatToInputStream(t2, e3, n2);
        });
      }
      addIntToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          this.i._addIntToInputStream(t2, e3, n2);
        });
      }
      addUintToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          this.i._addUintToInputStream(t2, e3, n2);
        });
      }
      addStringToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          ra(this, t2, (t3) => {
            this.i._addStringToInputStream(t3, e3, n2);
          });
        });
      }
      addStringRecordToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          sa(this, Object.keys(t2), (r2) => {
            sa(this, Object.values(t2), (i2) => {
              this.i._addFlatHashMapToInputStream(r2, i2, Object.keys(t2).length, e3, n2);
            });
          });
        });
      }
      addProtoToStream(t2, e2, n2, r2) {
        ra(this, n2, (n3) => {
          ra(this, e2, (e3) => {
            const i2 = this.i._malloc(t2.length);
            this.i.HEAPU8.set(t2, i2), this.i._addProtoToInputStream(i2, t2.length, e3, n3, r2), this.i._free(i2);
          });
        });
      }
      addEmptyPacketToStream(t2, e2) {
        ra(this, t2, (t3) => {
          this.i._addEmptyPacketToInputStream(t3, e2);
        });
      }
      addBoolVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateBoolVector(t2.length);
          if (!r2) throw Error("Unable to allocate new bool vector on heap.");
          for (const e4 of t2) this.i._addBoolVectorEntry(r2, e4);
          this.i._addBoolVectorToInputStream(r2, e3, n2);
        });
      }
      addDoubleVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateDoubleVector(t2.length);
          if (!r2) throw Error("Unable to allocate new double vector on heap.");
          for (const e4 of t2) this.i._addDoubleVectorEntry(r2, e4);
          this.i._addDoubleVectorToInputStream(r2, e3, n2);
        });
      }
      addFloatVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateFloatVector(t2.length);
          if (!r2) throw Error("Unable to allocate new float vector on heap.");
          for (const e4 of t2) this.i._addFloatVectorEntry(r2, e4);
          this.i._addFloatVectorToInputStream(r2, e3, n2);
        });
      }
      addIntVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateIntVector(t2.length);
          if (!r2) throw Error("Unable to allocate new int vector on heap.");
          for (const e4 of t2) this.i._addIntVectorEntry(r2, e4);
          this.i._addIntVectorToInputStream(r2, e3, n2);
        });
      }
      addUintVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateUintVector(t2.length);
          if (!r2) throw Error("Unable to allocate new unsigned int vector on heap.");
          for (const e4 of t2) this.i._addUintVectorEntry(r2, e4);
          this.i._addUintVectorToInputStream(r2, e3, n2);
        });
      }
      addStringVectorToStream(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const r2 = this.i._allocateStringVector(t2.length);
          if (!r2) throw Error("Unable to allocate new string vector on heap.");
          for (const e4 of t2) ra(this, e4, (t3) => {
            this.i._addStringVectorEntry(r2, t3);
          });
          this.i._addStringVectorToInputStream(r2, e3, n2);
        });
      }
      addBoolToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          this.i._addBoolToInputSidePacket(t2, e3);
        });
      }
      addDoubleToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          this.i._addDoubleToInputSidePacket(t2, e3);
        });
      }
      addFloatToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          this.i._addFloatToInputSidePacket(t2, e3);
        });
      }
      addIntToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          this.i._addIntToInputSidePacket(t2, e3);
        });
      }
      addUintToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          this.i._addUintToInputSidePacket(t2, e3);
        });
      }
      addStringToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          ra(this, t2, (t3) => {
            this.i._addStringToInputSidePacket(t3, e3);
          });
        });
      }
      addProtoToInputSidePacket(t2, e2, n2) {
        ra(this, n2, (n3) => {
          ra(this, e2, (e3) => {
            const r2 = this.i._malloc(t2.length);
            this.i.HEAPU8.set(t2, r2), this.i._addProtoToInputSidePacket(r2, t2.length, e3, n3), this.i._free(r2);
          });
        });
      }
      addBoolVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateBoolVector(t2.length);
          if (!n2) throw Error("Unable to allocate new bool vector on heap.");
          for (const e4 of t2) this.i._addBoolVectorEntry(n2, e4);
          this.i._addBoolVectorToInputSidePacket(n2, e3);
        });
      }
      addDoubleVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateDoubleVector(t2.length);
          if (!n2) throw Error("Unable to allocate new double vector on heap.");
          for (const e4 of t2) this.i._addDoubleVectorEntry(n2, e4);
          this.i._addDoubleVectorToInputSidePacket(n2, e3);
        });
      }
      addFloatVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateFloatVector(t2.length);
          if (!n2) throw Error("Unable to allocate new float vector on heap.");
          for (const e4 of t2) this.i._addFloatVectorEntry(n2, e4);
          this.i._addFloatVectorToInputSidePacket(n2, e3);
        });
      }
      addIntVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateIntVector(t2.length);
          if (!n2) throw Error("Unable to allocate new int vector on heap.");
          for (const e4 of t2) this.i._addIntVectorEntry(n2, e4);
          this.i._addIntVectorToInputSidePacket(n2, e3);
        });
      }
      addUintVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateUintVector(t2.length);
          if (!n2) throw Error("Unable to allocate new unsigned int vector on heap.");
          for (const e4 of t2) this.i._addUintVectorEntry(n2, e4);
          this.i._addUintVectorToInputSidePacket(n2, e3);
        });
      }
      addStringVectorToInputSidePacket(t2, e2) {
        ra(this, e2, (e3) => {
          const n2 = this.i._allocateStringVector(t2.length);
          if (!n2) throw Error("Unable to allocate new string vector on heap.");
          for (const e4 of t2) ra(this, e4, (t3) => {
            this.i._addStringVectorEntry(n2, t3);
          });
          this.i._addStringVectorToInputSidePacket(n2, e3);
        });
      }
      attachBoolListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachBoolListener(t3);
        });
      }
      attachBoolVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachBoolVectorListener(t3);
        });
      }
      attachIntListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachIntListener(t3);
        });
      }
      attachIntVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachIntVectorListener(t3);
        });
      }
      attachUintListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachUintListener(t3);
        });
      }
      attachUintVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachUintVectorListener(t3);
        });
      }
      attachDoubleListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachDoubleListener(t3);
        });
      }
      attachDoubleVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachDoubleVectorListener(t3);
        });
      }
      attachFloatListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachFloatListener(t3);
        });
      }
      attachFloatVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachFloatVectorListener(t3);
        });
      }
      attachStringListener(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachStringListener(t3);
        });
      }
      attachStringVectorListener(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachStringVectorListener(t3);
        });
      }
      attachProtoListener(t2, e2, n2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachProtoListener(t3, n2 || false);
        });
      }
      attachProtoVectorListener(t2, e2, n2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.i._attachProtoVectorListener(t3, n2 || false);
        });
      }
      attachAudioListener(t2, e2, n2) {
        this.i._attachAudioListener || console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'), oa(this, t2, (t3, n3) => {
          t3 = new Float32Array(t3.buffer, t3.byteOffset, t3.length / 4), e2(t3, n3);
        }), ra(this, t2, (t3) => {
          this.i._attachAudioListener(t3, n2 || false);
        });
      }
      finishProcessing() {
        this.i._waitUntilIdle();
      }
      closeGraph() {
        this.i._closeGraph(), this.i.simpleListeners = void 0, this.i.emptyPacketListeners = void 0;
      }
    }, class extends ac {
      get ga() {
        return this.i;
      }
      pa(t2, e2, n2) {
        ra(this, e2, (e3) => {
          const [r2, i2] = ia(this, t2, e3);
          this.ga._addBoundTextureAsImageToStream(e3, r2, i2, n2);
        });
      }
      Z(t2, e2) {
        oa(this, t2, e2), ra(this, t2, (t3) => {
          this.ga._attachImageListener(t3);
        });
      }
      aa(t2, e2) {
        aa(this, t2, e2), ra(this, t2, (t3) => {
          this.ga._attachImageVectorListener(t3);
        });
      }
    }));
    var ac;
    var cc = class extends oc {
    };
    async function hc(t2, e2, n2) {
      return async function(t3, e3, n3, r2) {
        return ca(t3, e3, n3, r2);
      }(t2, n2.canvas ?? (ta() ? void 0 : document.createElement("canvas")), e2, n2);
    }
    function uc(t2, e2, n2, r2) {
      if (t2.U) {
        const s2 = new Rs();
        if (n2?.regionOfInterest) {
          if (!t2.oa) throw Error("This task doesn't support region-of-interest.");
          var i2 = n2.regionOfInterest;
          if (i2.left >= i2.right || i2.top >= i2.bottom) throw Error("Expected RectF with left < right and top < bottom.");
          if (i2.left < 0 || i2.top < 0 || i2.right > 1 || i2.bottom > 1) throw Error("Expected RectF values to be in [0,1].");
          Rn(s2, 1, (i2.left + i2.right) / 2), Rn(s2, 2, (i2.top + i2.bottom) / 2), Rn(s2, 4, i2.right - i2.left), Rn(s2, 3, i2.bottom - i2.top);
        } else Rn(s2, 1, 0.5), Rn(s2, 2, 0.5), Rn(s2, 4, 1), Rn(s2, 3, 1);
        if (n2?.rotationDegrees) {
          if (n2?.rotationDegrees % 90 != 0) throw Error("Expected rotation to be a multiple of 90\xB0.");
          if (Rn(s2, 5, -Math.PI * n2.rotationDegrees / 180), n2?.rotationDegrees % 180 != 0) {
            const [t3, r3] = na(e2);
            n2 = Sn(s2, 3) * r3 / t3, i2 = Sn(s2, 4) * t3 / r3, Rn(s2, 4, n2), Rn(s2, 3, i2);
          }
        }
        t2.g.addProtoToStream(s2.g(), "mediapipe.NormalizedRect", t2.U, r2);
      }
      t2.g.pa(e2, t2.X, r2 ?? performance.now()), t2.finishProcessing();
    }
    function lc(t2, e2, n2) {
      if (t2.baseOptions?.g()) throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");
      uc(t2, e2, n2, t2.C + 1);
    }
    function fc(t2, e2, n2, r2) {
      if (!t2.baseOptions?.g()) throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");
      uc(t2, e2, n2, r2);
    }
    function dc(t2, e2, n2, r2) {
      var i2 = e2.data;
      const s2 = e2.width, o2 = s2 * (e2 = e2.height);
      if ((i2 instanceof Uint8Array || i2 instanceof Float32Array) && i2.length !== o2) throw Error("Unsupported channel count: " + i2.length / o2);
      return t2 = new Ua([i2], n2, false, t2.g.i.canvas, t2.P, s2, e2), r2 ? t2.clone() : t2;
    }
    var pc = class extends ga {
      constructor(t2, e2, n2, r2) {
        super(t2), this.g = t2, this.X = e2, this.U = n2, this.oa = r2, this.P = new ka();
      }
      l(t2, e2 = true) {
        if ("runningMode" in t2 && Qe(this.baseOptions, 2, Zt(!!t2.runningMode && "IMAGE" !== t2.runningMode)), void 0 !== t2.canvas && this.g.i.canvas !== t2.canvas) throw Error("You must create a new task to reset the canvas.");
        return super.l(t2, e2);
      }
      close() {
        this.P.close(), super.close();
      }
    };
    pc.prototype.close = pc.prototype.close;
    var gc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect_in", false), this.j = { detections: [] }, Tn(t2 = this.h = new Ks(), 0, 1, e2 = new Hs()), Rn(this.h, 2, 0.5), Rn(this.h, 3, 0.3);
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return "minDetectionConfidence" in t2 && Rn(this.h, 2, t2.minDetectionConfidence ?? 0.5), "minSuppressionThreshold" in t2 && Rn(this.h, 3, t2.minSuppressionThreshold ?? 0.3), this.l(t2);
      }
      F(t2, e2) {
        return this.j = { detections: [] }, lc(this, t2, e2), this.j;
      }
      G(t2, e2, n2) {
        return this.j = { detections: [] }, fc(this, t2, n2, e2), this.j;
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect_in"), ls(t2, "detections");
        const e2 = new ts();
        Lr(e2, qs, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.face_detector.FaceDetectorGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect_in"), is(n2, "DETECTIONS:detections"), n2.o(e2), hs(t2, n2), this.g.attachProtoVectorListener("detections", (t3, e3) => {
          for (const e4 of t3) t3 = Ts(e4), this.j.detections.push(Ho(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("detections", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    gc.prototype.detectForVideo = gc.prototype.G, gc.prototype.detect = gc.prototype.F, gc.prototype.setOptions = gc.prototype.o, gc.createFromModelPath = async function(t2, e2) {
      return hc(gc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, gc.createFromModelBuffer = function(t2, e2) {
      return hc(gc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, gc.createFromOptions = function(t2, e2) {
      return hc(gc, t2, e2);
    };
    var mc = sc([61, 146], [146, 91], [91, 181], [181, 84], [84, 17], [17, 314], [314, 405], [405, 321], [321, 375], [375, 291], [61, 185], [185, 40], [40, 39], [39, 37], [37, 0], [0, 267], [267, 269], [269, 270], [270, 409], [409, 291], [78, 95], [95, 88], [88, 178], [178, 87], [87, 14], [14, 317], [317, 402], [402, 318], [318, 324], [324, 308], [78, 191], [191, 80], [80, 81], [81, 82], [82, 13], [13, 312], [312, 311], [311, 310], [310, 415], [415, 308]);
    var yc = sc([263, 249], [249, 390], [390, 373], [373, 374], [374, 380], [380, 381], [381, 382], [382, 362], [263, 466], [466, 388], [388, 387], [387, 386], [386, 385], [385, 384], [384, 398], [398, 362]);
    var _c = sc([276, 283], [283, 282], [282, 295], [295, 285], [300, 293], [293, 334], [334, 296], [296, 336]);
    var vc = sc([474, 475], [475, 476], [476, 477], [477, 474]);
    var Ec = sc([33, 7], [7, 163], [163, 144], [144, 145], [145, 153], [153, 154], [154, 155], [155, 133], [33, 246], [246, 161], [161, 160], [160, 159], [159, 158], [158, 157], [157, 173], [173, 133]);
    var wc = sc([46, 53], [53, 52], [52, 65], [65, 55], [70, 63], [63, 105], [105, 66], [66, 107]);
    var Tc = sc([469, 470], [470, 471], [471, 472], [472, 469]);
    var Ac = sc([10, 338], [338, 297], [297, 332], [332, 284], [284, 251], [251, 389], [389, 356], [356, 454], [454, 323], [323, 361], [361, 288], [288, 397], [397, 365], [365, 379], [379, 378], [378, 400], [400, 377], [377, 152], [152, 148], [148, 176], [176, 149], [149, 150], [150, 136], [136, 172], [172, 58], [58, 132], [132, 93], [93, 234], [234, 127], [127, 162], [162, 21], [21, 54], [54, 103], [103, 67], [67, 109], [109, 10]);
    var bc = [...mc, ...yc, ..._c, ...Ec, ...wc, ...Ac];
    var kc = sc([127, 34], [34, 139], [139, 127], [11, 0], [0, 37], [37, 11], [232, 231], [231, 120], [120, 232], [72, 37], [37, 39], [39, 72], [128, 121], [121, 47], [47, 128], [232, 121], [121, 128], [128, 232], [104, 69], [69, 67], [67, 104], [175, 171], [171, 148], [148, 175], [118, 50], [50, 101], [101, 118], [73, 39], [39, 40], [40, 73], [9, 151], [151, 108], [108, 9], [48, 115], [115, 131], [131, 48], [194, 204], [204, 211], [211, 194], [74, 40], [40, 185], [185, 74], [80, 42], [42, 183], [183, 80], [40, 92], [92, 186], [186, 40], [230, 229], [229, 118], [118, 230], [202, 212], [212, 214], [214, 202], [83, 18], [18, 17], [17, 83], [76, 61], [61, 146], [146, 76], [160, 29], [29, 30], [30, 160], [56, 157], [157, 173], [173, 56], [106, 204], [204, 194], [194, 106], [135, 214], [214, 192], [192, 135], [203, 165], [165, 98], [98, 203], [21, 71], [71, 68], [68, 21], [51, 45], [45, 4], [4, 51], [144, 24], [24, 23], [23, 144], [77, 146], [146, 91], [91, 77], [205, 50], [50, 187], [187, 205], [201, 200], [200, 18], [18, 201], [91, 106], [106, 182], [182, 91], [90, 91], [91, 181], [181, 90], [85, 84], [84, 17], [17, 85], [206, 203], [203, 36], [36, 206], [148, 171], [171, 140], [140, 148], [92, 40], [40, 39], [39, 92], [193, 189], [189, 244], [244, 193], [159, 158], [158, 28], [28, 159], [247, 246], [246, 161], [161, 247], [236, 3], [3, 196], [196, 236], [54, 68], [68, 104], [104, 54], [193, 168], [168, 8], [8, 193], [117, 228], [228, 31], [31, 117], [189, 193], [193, 55], [55, 189], [98, 97], [97, 99], [99, 98], [126, 47], [47, 100], [100, 126], [166, 79], [79, 218], [218, 166], [155, 154], [154, 26], [26, 155], [209, 49], [49, 131], [131, 209], [135, 136], [136, 150], [150, 135], [47, 126], [126, 217], [217, 47], [223, 52], [52, 53], [53, 223], [45, 51], [51, 134], [134, 45], [211, 170], [170, 140], [140, 211], [67, 69], [69, 108], [108, 67], [43, 106], [106, 91], [91, 43], [230, 119], [119, 120], [120, 230], [226, 130], [130, 247], [247, 226], [63, 53], [53, 52], [52, 63], [238, 20], [20, 242], [242, 238], [46, 70], [70, 156], [156, 46], [78, 62], [62, 96], [96, 78], [46, 53], [53, 63], [63, 46], [143, 34], [34, 227], [227, 143], [123, 117], [117, 111], [111, 123], [44, 125], [125, 19], [19, 44], [236, 134], [134, 51], [51, 236], [216, 206], [206, 205], [205, 216], [154, 153], [153, 22], [22, 154], [39, 37], [37, 167], [167, 39], [200, 201], [201, 208], [208, 200], [36, 142], [142, 100], [100, 36], [57, 212], [212, 202], [202, 57], [20, 60], [60, 99], [99, 20], [28, 158], [158, 157], [157, 28], [35, 226], [226, 113], [113, 35], [160, 159], [159, 27], [27, 160], [204, 202], [202, 210], [210, 204], [113, 225], [225, 46], [46, 113], [43, 202], [202, 204], [204, 43], [62, 76], [76, 77], [77, 62], [137, 123], [123, 116], [116, 137], [41, 38], [38, 72], [72, 41], [203, 129], [129, 142], [142, 203], [64, 98], [98, 240], [240, 64], [49, 102], [102, 64], [64, 49], [41, 73], [73, 74], [74, 41], [212, 216], [216, 207], [207, 212], [42, 74], [74, 184], [184, 42], [169, 170], [170, 211], [211, 169], [170, 149], [149, 176], [176, 170], [105, 66], [66, 69], [69, 105], [122, 6], [6, 168], [168, 122], [123, 147], [147, 187], [187, 123], [96, 77], [77, 90], [90, 96], [65, 55], [55, 107], [107, 65], [89, 90], [90, 180], [180, 89], [101, 100], [100, 120], [120, 101], [63, 105], [105, 104], [104, 63], [93, 137], [137, 227], [227, 93], [15, 86], [86, 85], [85, 15], [129, 102], [102, 49], [49, 129], [14, 87], [87, 86], [86, 14], [55, 8], [8, 9], [9, 55], [100, 47], [47, 121], [121, 100], [145, 23], [23, 22], [22, 145], [88, 89], [89, 179], [179, 88], [6, 122], [122, 196], [196, 6], [88, 95], [95, 96], [96, 88], [138, 172], [172, 136], [136, 138], [215, 58], [58, 172], [172, 215], [115, 48], [48, 219], [219, 115], [42, 80], [80, 81], [81, 42], [195, 3], [3, 51], [51, 195], [43, 146], [146, 61], [61, 43], [171, 175], [175, 199], [199, 171], [81, 82], [82, 38], [38, 81], [53, 46], [46, 225], [225, 53], [144, 163], [163, 110], [110, 144], [52, 65], [65, 66], [66, 52], [229, 228], [228, 117], [117, 229], [34, 127], [127, 234], [234, 34], [107, 108], [108, 69], [69, 107], [109, 108], [108, 151], [151, 109], [48, 64], [64, 235], [235, 48], [62, 78], [78, 191], [191, 62], [129, 209], [209, 126], [126, 129], [111, 35], [35, 143], [143, 111], [117, 123], [123, 50], [50, 117], [222, 65], [65, 52], [52, 222], [19, 125], [125, 141], [141, 19], [221, 55], [55, 65], [65, 221], [3, 195], [195, 197], [197, 3], [25, 7], [7, 33], [33, 25], [220, 237], [237, 44], [44, 220], [70, 71], [71, 139], [139, 70], [122, 193], [193, 245], [245, 122], [247, 130], [130, 33], [33, 247], [71, 21], [21, 162], [162, 71], [170, 169], [169, 150], [150, 170], [188, 174], [174, 196], [196, 188], [216, 186], [186, 92], [92, 216], [2, 97], [97, 167], [167, 2], [141, 125], [125, 241], [241, 141], [164, 167], [167, 37], [37, 164], [72, 38], [38, 12], [12, 72], [38, 82], [82, 13], [13, 38], [63, 68], [68, 71], [71, 63], [226, 35], [35, 111], [111, 226], [101, 50], [50, 205], [205, 101], [206, 92], [92, 165], [165, 206], [209, 198], [198, 217], [217, 209], [165, 167], [167, 97], [97, 165], [220, 115], [115, 218], [218, 220], [133, 112], [112, 243], [243, 133], [239, 238], [238, 241], [241, 239], [214, 135], [135, 169], [169, 214], [190, 173], [173, 133], [133, 190], [171, 208], [208, 32], [32, 171], [125, 44], [44, 237], [237, 125], [86, 87], [87, 178], [178, 86], [85, 86], [86, 179], [179, 85], [84, 85], [85, 180], [180, 84], [83, 84], [84, 181], [181, 83], [201, 83], [83, 182], [182, 201], [137, 93], [93, 132], [132, 137], [76, 62], [62, 183], [183, 76], [61, 76], [76, 184], [184, 61], [57, 61], [61, 185], [185, 57], [212, 57], [57, 186], [186, 212], [214, 207], [207, 187], [187, 214], [34, 143], [143, 156], [156, 34], [79, 239], [239, 237], [237, 79], [123, 137], [137, 177], [177, 123], [44, 1], [1, 4], [4, 44], [201, 194], [194, 32], [32, 201], [64, 102], [102, 129], [129, 64], [213, 215], [215, 138], [138, 213], [59, 166], [166, 219], [219, 59], [242, 99], [99, 97], [97, 242], [2, 94], [94, 141], [141, 2], [75, 59], [59, 235], [235, 75], [24, 110], [110, 228], [228, 24], [25, 130], [130, 226], [226, 25], [23, 24], [24, 229], [229, 23], [22, 23], [23, 230], [230, 22], [26, 22], [22, 231], [231, 26], [112, 26], [26, 232], [232, 112], [189, 190], [190, 243], [243, 189], [221, 56], [56, 190], [190, 221], [28, 56], [56, 221], [221, 28], [27, 28], [28, 222], [222, 27], [29, 27], [27, 223], [223, 29], [30, 29], [29, 224], [224, 30], [247, 30], [30, 225], [225, 247], [238, 79], [79, 20], [20, 238], [166, 59], [59, 75], [75, 166], [60, 75], [75, 240], [240, 60], [147, 177], [177, 215], [215, 147], [20, 79], [79, 166], [166, 20], [187, 147], [147, 213], [213, 187], [112, 233], [233, 244], [244, 112], [233, 128], [128, 245], [245, 233], [128, 114], [114, 188], [188, 128], [114, 217], [217, 174], [174, 114], [131, 115], [115, 220], [220, 131], [217, 198], [198, 236], [236, 217], [198, 131], [131, 134], [134, 198], [177, 132], [132, 58], [58, 177], [143, 35], [35, 124], [124, 143], [110, 163], [163, 7], [7, 110], [228, 110], [110, 25], [25, 228], [356, 389], [389, 368], [368, 356], [11, 302], [302, 267], [267, 11], [452, 350], [350, 349], [349, 452], [302, 303], [303, 269], [269, 302], [357, 343], [343, 277], [277, 357], [452, 453], [453, 357], [357, 452], [333, 332], [332, 297], [297, 333], [175, 152], [152, 377], [377, 175], [347, 348], [348, 330], [330, 347], [303, 304], [304, 270], [270, 303], [9, 336], [336, 337], [337, 9], [278, 279], [279, 360], [360, 278], [418, 262], [262, 431], [431, 418], [304, 408], [408, 409], [409, 304], [310, 415], [415, 407], [407, 310], [270, 409], [409, 410], [410, 270], [450, 348], [348, 347], [347, 450], [422, 430], [430, 434], [434, 422], [313, 314], [314, 17], [17, 313], [306, 307], [307, 375], [375, 306], [387, 388], [388, 260], [260, 387], [286, 414], [414, 398], [398, 286], [335, 406], [406, 418], [418, 335], [364, 367], [367, 416], [416, 364], [423, 358], [358, 327], [327, 423], [251, 284], [284, 298], [298, 251], [281, 5], [5, 4], [4, 281], [373, 374], [374, 253], [253, 373], [307, 320], [320, 321], [321, 307], [425, 427], [427, 411], [411, 425], [421, 313], [313, 18], [18, 421], [321, 405], [405, 406], [406, 321], [320, 404], [404, 405], [405, 320], [315, 16], [16, 17], [17, 315], [426, 425], [425, 266], [266, 426], [377, 400], [400, 369], [369, 377], [322, 391], [391, 269], [269, 322], [417, 465], [465, 464], [464, 417], [386, 257], [257, 258], [258, 386], [466, 260], [260, 388], [388, 466], [456, 399], [399, 419], [419, 456], [284, 332], [332, 333], [333, 284], [417, 285], [285, 8], [8, 417], [346, 340], [340, 261], [261, 346], [413, 441], [441, 285], [285, 413], [327, 460], [460, 328], [328, 327], [355, 371], [371, 329], [329, 355], [392, 439], [439, 438], [438, 392], [382, 341], [341, 256], [256, 382], [429, 420], [420, 360], [360, 429], [364, 394], [394, 379], [379, 364], [277, 343], [343, 437], [437, 277], [443, 444], [444, 283], [283, 443], [275, 440], [440, 363], [363, 275], [431, 262], [262, 369], [369, 431], [297, 338], [338, 337], [337, 297], [273, 375], [375, 321], [321, 273], [450, 451], [451, 349], [349, 450], [446, 342], [342, 467], [467, 446], [293, 334], [334, 282], [282, 293], [458, 461], [461, 462], [462, 458], [276, 353], [353, 383], [383, 276], [308, 324], [324, 325], [325, 308], [276, 300], [300, 293], [293, 276], [372, 345], [345, 447], [447, 372], [352, 345], [345, 340], [340, 352], [274, 1], [1, 19], [19, 274], [456, 248], [248, 281], [281, 456], [436, 427], [427, 425], [425, 436], [381, 256], [256, 252], [252, 381], [269, 391], [391, 393], [393, 269], [200, 199], [199, 428], [428, 200], [266, 330], [330, 329], [329, 266], [287, 273], [273, 422], [422, 287], [250, 462], [462, 328], [328, 250], [258, 286], [286, 384], [384, 258], [265, 353], [353, 342], [342, 265], [387, 259], [259, 257], [257, 387], [424, 431], [431, 430], [430, 424], [342, 353], [353, 276], [276, 342], [273, 335], [335, 424], [424, 273], [292, 325], [325, 307], [307, 292], [366, 447], [447, 345], [345, 366], [271, 303], [303, 302], [302, 271], [423, 266], [266, 371], [371, 423], [294, 455], [455, 460], [460, 294], [279, 278], [278, 294], [294, 279], [271, 272], [272, 304], [304, 271], [432, 434], [434, 427], [427, 432], [272, 407], [407, 408], [408, 272], [394, 430], [430, 431], [431, 394], [395, 369], [369, 400], [400, 395], [334, 333], [333, 299], [299, 334], [351, 417], [417, 168], [168, 351], [352, 280], [280, 411], [411, 352], [325, 319], [319, 320], [320, 325], [295, 296], [296, 336], [336, 295], [319, 403], [403, 404], [404, 319], [330, 348], [348, 349], [349, 330], [293, 298], [298, 333], [333, 293], [323, 454], [454, 447], [447, 323], [15, 16], [16, 315], [315, 15], [358, 429], [429, 279], [279, 358], [14, 15], [15, 316], [316, 14], [285, 336], [336, 9], [9, 285], [329, 349], [349, 350], [350, 329], [374, 380], [380, 252], [252, 374], [318, 402], [402, 403], [403, 318], [6, 197], [197, 419], [419, 6], [318, 319], [319, 325], [325, 318], [367, 364], [364, 365], [365, 367], [435, 367], [367, 397], [397, 435], [344, 438], [438, 439], [439, 344], [272, 271], [271, 311], [311, 272], [195, 5], [5, 281], [281, 195], [273, 287], [287, 291], [291, 273], [396, 428], [428, 199], [199, 396], [311, 271], [271, 268], [268, 311], [283, 444], [444, 445], [445, 283], [373, 254], [254, 339], [339, 373], [282, 334], [334, 296], [296, 282], [449, 347], [347, 346], [346, 449], [264, 447], [447, 454], [454, 264], [336, 296], [296, 299], [299, 336], [338, 10], [10, 151], [151, 338], [278, 439], [439, 455], [455, 278], [292, 407], [407, 415], [415, 292], [358, 371], [371, 355], [355, 358], [340, 345], [345, 372], [372, 340], [346, 347], [347, 280], [280, 346], [442, 443], [443, 282], [282, 442], [19, 94], [94, 370], [370, 19], [441, 442], [442, 295], [295, 441], [248, 419], [419, 197], [197, 248], [263, 255], [255, 359], [359, 263], [440, 275], [275, 274], [274, 440], [300, 383], [383, 368], [368, 300], [351, 412], [412, 465], [465, 351], [263, 467], [467, 466], [466, 263], [301, 368], [368, 389], [389, 301], [395, 378], [378, 379], [379, 395], [412, 351], [351, 419], [419, 412], [436, 426], [426, 322], [322, 436], [2, 164], [164, 393], [393, 2], [370, 462], [462, 461], [461, 370], [164, 0], [0, 267], [267, 164], [302, 11], [11, 12], [12, 302], [268, 12], [12, 13], [13, 268], [293, 300], [300, 301], [301, 293], [446, 261], [261, 340], [340, 446], [330, 266], [266, 425], [425, 330], [426, 423], [423, 391], [391, 426], [429, 355], [355, 437], [437, 429], [391, 327], [327, 326], [326, 391], [440, 457], [457, 438], [438, 440], [341, 382], [382, 362], [362, 341], [459, 457], [457, 461], [461, 459], [434, 430], [430, 394], [394, 434], [414, 463], [463, 362], [362, 414], [396, 369], [369, 262], [262, 396], [354, 461], [461, 457], [457, 354], [316, 403], [403, 402], [402, 316], [315, 404], [404, 403], [403, 315], [314, 405], [405, 404], [404, 314], [313, 406], [406, 405], [405, 313], [421, 418], [418, 406], [406, 421], [366, 401], [401, 361], [361, 366], [306, 408], [408, 407], [407, 306], [291, 409], [409, 408], [408, 291], [287, 410], [410, 409], [409, 287], [432, 436], [436, 410], [410, 432], [434, 416], [416, 411], [411, 434], [264, 368], [368, 383], [383, 264], [309, 438], [438, 457], [457, 309], [352, 376], [376, 401], [401, 352], [274, 275], [275, 4], [4, 274], [421, 428], [428, 262], [262, 421], [294, 327], [327, 358], [358, 294], [433, 416], [416, 367], [367, 433], [289, 455], [455, 439], [439, 289], [462, 370], [370, 326], [326, 462], [2, 326], [326, 370], [370, 2], [305, 460], [460, 455], [455, 305], [254, 449], [449, 448], [448, 254], [255, 261], [261, 446], [446, 255], [253, 450], [450, 449], [449, 253], [252, 451], [451, 450], [450, 252], [256, 452], [452, 451], [451, 256], [341, 453], [453, 452], [452, 341], [413, 464], [464, 463], [463, 413], [441, 413], [413, 414], [414, 441], [258, 442], [442, 441], [441, 258], [257, 443], [443, 442], [442, 257], [259, 444], [444, 443], [443, 259], [260, 445], [445, 444], [444, 260], [467, 342], [342, 445], [445, 467], [459, 458], [458, 250], [250, 459], [289, 392], [392, 290], [290, 289], [290, 328], [328, 460], [460, 290], [376, 433], [433, 435], [435, 376], [250, 290], [290, 392], [392, 250], [411, 416], [416, 433], [433, 411], [341, 463], [463, 464], [464, 341], [453, 464], [464, 465], [465, 453], [357, 465], [465, 412], [412, 357], [343, 412], [412, 399], [399, 343], [360, 363], [363, 440], [440, 360], [437, 399], [399, 456], [456, 437], [420, 456], [456, 363], [363, 420], [401, 435], [435, 288], [288, 401], [372, 383], [383, 353], [353, 372], [339, 255], [255, 249], [249, 339], [448, 261], [261, 255], [255, 448], [133, 243], [243, 190], [190, 133], [133, 155], [155, 112], [112, 133], [33, 246], [246, 247], [247, 33], [33, 130], [130, 25], [25, 33], [398, 384], [384, 286], [286, 398], [362, 398], [398, 414], [414, 362], [362, 463], [463, 341], [341, 362], [263, 359], [359, 467], [467, 263], [263, 249], [249, 255], [255, 263], [466, 467], [467, 260], [260, 466], [75, 60], [60, 166], [166, 75], [238, 239], [239, 79], [79, 238], [162, 127], [127, 139], [139, 162], [72, 11], [11, 37], [37, 72], [121, 232], [232, 120], [120, 121], [73, 72], [72, 39], [39, 73], [114, 128], [128, 47], [47, 114], [233, 232], [232, 128], [128, 233], [103, 104], [104, 67], [67, 103], [152, 175], [175, 148], [148, 152], [119, 118], [118, 101], [101, 119], [74, 73], [73, 40], [40, 74], [107, 9], [9, 108], [108, 107], [49, 48], [48, 131], [131, 49], [32, 194], [194, 211], [211, 32], [184, 74], [74, 185], [185, 184], [191, 80], [80, 183], [183, 191], [185, 40], [40, 186], [186, 185], [119, 230], [230, 118], [118, 119], [210, 202], [202, 214], [214, 210], [84, 83], [83, 17], [17, 84], [77, 76], [76, 146], [146, 77], [161, 160], [160, 30], [30, 161], [190, 56], [56, 173], [173, 190], [182, 106], [106, 194], [194, 182], [138, 135], [135, 192], [192, 138], [129, 203], [203, 98], [98, 129], [54, 21], [21, 68], [68, 54], [5, 51], [51, 4], [4, 5], [145, 144], [144, 23], [23, 145], [90, 77], [77, 91], [91, 90], [207, 205], [205, 187], [187, 207], [83, 201], [201, 18], [18, 83], [181, 91], [91, 182], [182, 181], [180, 90], [90, 181], [181, 180], [16, 85], [85, 17], [17, 16], [205, 206], [206, 36], [36, 205], [176, 148], [148, 140], [140, 176], [165, 92], [92, 39], [39, 165], [245, 193], [193, 244], [244, 245], [27, 159], [159, 28], [28, 27], [30, 247], [247, 161], [161, 30], [174, 236], [236, 196], [196, 174], [103, 54], [54, 104], [104, 103], [55, 193], [193, 8], [8, 55], [111, 117], [117, 31], [31, 111], [221, 189], [189, 55], [55, 221], [240, 98], [98, 99], [99, 240], [142, 126], [126, 100], [100, 142], [219, 166], [166, 218], [218, 219], [112, 155], [155, 26], [26, 112], [198, 209], [209, 131], [131, 198], [169, 135], [135, 150], [150, 169], [114, 47], [47, 217], [217, 114], [224, 223], [223, 53], [53, 224], [220, 45], [45, 134], [134, 220], [32, 211], [211, 140], [140, 32], [109, 67], [67, 108], [108, 109], [146, 43], [43, 91], [91, 146], [231, 230], [230, 120], [120, 231], [113, 226], [226, 247], [247, 113], [105, 63], [63, 52], [52, 105], [241, 238], [238, 242], [242, 241], [124, 46], [46, 156], [156, 124], [95, 78], [78, 96], [96, 95], [70, 46], [46, 63], [63, 70], [116, 143], [143, 227], [227, 116], [116, 123], [123, 111], [111, 116], [1, 44], [44, 19], [19, 1], [3, 236], [236, 51], [51, 3], [207, 216], [216, 205], [205, 207], [26, 154], [154, 22], [22, 26], [165, 39], [39, 167], [167, 165], [199, 200], [200, 208], [208, 199], [101, 36], [36, 100], [100, 101], [43, 57], [57, 202], [202, 43], [242, 20], [20, 99], [99, 242], [56, 28], [28, 157], [157, 56], [124, 35], [35, 113], [113, 124], [29, 160], [160, 27], [27, 29], [211, 204], [204, 210], [210, 211], [124, 113], [113, 46], [46, 124], [106, 43], [43, 204], [204, 106], [96, 62], [62, 77], [77, 96], [227, 137], [137, 116], [116, 227], [73, 41], [41, 72], [72, 73], [36, 203], [203, 142], [142, 36], [235, 64], [64, 240], [240, 235], [48, 49], [49, 64], [64, 48], [42, 41], [41, 74], [74, 42], [214, 212], [212, 207], [207, 214], [183, 42], [42, 184], [184, 183], [210, 169], [169, 211], [211, 210], [140, 170], [170, 176], [176, 140], [104, 105], [105, 69], [69, 104], [193, 122], [122, 168], [168, 193], [50, 123], [123, 187], [187, 50], [89, 96], [96, 90], [90, 89], [66, 65], [65, 107], [107, 66], [179, 89], [89, 180], [180, 179], [119, 101], [101, 120], [120, 119], [68, 63], [63, 104], [104, 68], [234, 93], [93, 227], [227, 234], [16, 15], [15, 85], [85, 16], [209, 129], [129, 49], [49, 209], [15, 14], [14, 86], [86, 15], [107, 55], [55, 9], [9, 107], [120, 100], [100, 121], [121, 120], [153, 145], [145, 22], [22, 153], [178, 88], [88, 179], [179, 178], [197, 6], [6, 196], [196, 197], [89, 88], [88, 96], [96, 89], [135, 138], [138, 136], [136, 135], [138, 215], [215, 172], [172, 138], [218, 115], [115, 219], [219, 218], [41, 42], [42, 81], [81, 41], [5, 195], [195, 51], [51, 5], [57, 43], [43, 61], [61, 57], [208, 171], [171, 199], [199, 208], [41, 81], [81, 38], [38, 41], [224, 53], [53, 225], [225, 224], [24, 144], [144, 110], [110, 24], [105, 52], [52, 66], [66, 105], [118, 229], [229, 117], [117, 118], [227, 34], [34, 234], [234, 227], [66, 107], [107, 69], [69, 66], [10, 109], [109, 151], [151, 10], [219, 48], [48, 235], [235, 219], [183, 62], [62, 191], [191, 183], [142, 129], [129, 126], [126, 142], [116, 111], [111, 143], [143, 116], [118, 117], [117, 50], [50, 118], [223, 222], [222, 52], [52, 223], [94, 19], [19, 141], [141, 94], [222, 221], [221, 65], [65, 222], [196, 3], [3, 197], [197, 196], [45, 220], [220, 44], [44, 45], [156, 70], [70, 139], [139, 156], [188, 122], [122, 245], [245, 188], [139, 71], [71, 162], [162, 139], [149, 170], [170, 150], [150, 149], [122, 188], [188, 196], [196, 122], [206, 216], [216, 92], [92, 206], [164, 2], [2, 167], [167, 164], [242, 141], [141, 241], [241, 242], [0, 164], [164, 37], [37, 0], [11, 72], [72, 12], [12, 11], [12, 38], [38, 13], [13, 12], [70, 63], [63, 71], [71, 70], [31, 226], [226, 111], [111, 31], [36, 101], [101, 205], [205, 36], [203, 206], [206, 165], [165, 203], [126, 209], [209, 217], [217, 126], [98, 165], [165, 97], [97, 98], [237, 220], [220, 218], [218, 237], [237, 239], [239, 241], [241, 237], [210, 214], [214, 169], [169, 210], [140, 171], [171, 32], [32, 140], [241, 125], [125, 237], [237, 241], [179, 86], [86, 178], [178, 179], [180, 85], [85, 179], [179, 180], [181, 84], [84, 180], [180, 181], [182, 83], [83, 181], [181, 182], [194, 201], [201, 182], [182, 194], [177, 137], [137, 132], [132, 177], [184, 76], [76, 183], [183, 184], [185, 61], [61, 184], [184, 185], [186, 57], [57, 185], [185, 186], [216, 212], [212, 186], [186, 216], [192, 214], [214, 187], [187, 192], [139, 34], [34, 156], [156, 139], [218, 79], [79, 237], [237, 218], [147, 123], [123, 177], [177, 147], [45, 44], [44, 4], [4, 45], [208, 201], [201, 32], [32, 208], [98, 64], [64, 129], [129, 98], [192, 213], [213, 138], [138, 192], [235, 59], [59, 219], [219, 235], [141, 242], [242, 97], [97, 141], [97, 2], [2, 141], [141, 97], [240, 75], [75, 235], [235, 240], [229, 24], [24, 228], [228, 229], [31, 25], [25, 226], [226, 31], [230, 23], [23, 229], [229, 230], [231, 22], [22, 230], [230, 231], [232, 26], [26, 231], [231, 232], [233, 112], [112, 232], [232, 233], [244, 189], [189, 243], [243, 244], [189, 221], [221, 190], [190, 189], [222, 28], [28, 221], [221, 222], [223, 27], [27, 222], [222, 223], [224, 29], [29, 223], [223, 224], [225, 30], [30, 224], [224, 225], [113, 247], [247, 225], [225, 113], [99, 60], [60, 240], [240, 99], [213, 147], [147, 215], [215, 213], [60, 20], [20, 166], [166, 60], [192, 187], [187, 213], [213, 192], [243, 112], [112, 244], [244, 243], [244, 233], [233, 245], [245, 244], [245, 128], [128, 188], [188, 245], [188, 114], [114, 174], [174, 188], [134, 131], [131, 220], [220, 134], [174, 217], [217, 236], [236, 174], [236, 198], [198, 134], [134, 236], [215, 177], [177, 58], [58, 215], [156, 143], [143, 124], [124, 156], [25, 110], [110, 7], [7, 25], [31, 228], [228, 25], [25, 31], [264, 356], [356, 368], [368, 264], [0, 11], [11, 267], [267, 0], [451, 452], [452, 349], [349, 451], [267, 302], [302, 269], [269, 267], [350, 357], [357, 277], [277, 350], [350, 452], [452, 357], [357, 350], [299, 333], [333, 297], [297, 299], [396, 175], [175, 377], [377, 396], [280, 347], [347, 330], [330, 280], [269, 303], [303, 270], [270, 269], [151, 9], [9, 337], [337, 151], [344, 278], [278, 360], [360, 344], [424, 418], [418, 431], [431, 424], [270, 304], [304, 409], [409, 270], [272, 310], [310, 407], [407, 272], [322, 270], [270, 410], [410, 322], [449, 450], [450, 347], [347, 449], [432, 422], [422, 434], [434, 432], [18, 313], [313, 17], [17, 18], [291, 306], [306, 375], [375, 291], [259, 387], [387, 260], [260, 259], [424, 335], [335, 418], [418, 424], [434, 364], [364, 416], [416, 434], [391, 423], [423, 327], [327, 391], [301, 251], [251, 298], [298, 301], [275, 281], [281, 4], [4, 275], [254, 373], [373, 253], [253, 254], [375, 307], [307, 321], [321, 375], [280, 425], [425, 411], [411, 280], [200, 421], [421, 18], [18, 200], [335, 321], [321, 406], [406, 335], [321, 320], [320, 405], [405, 321], [314, 315], [315, 17], [17, 314], [423, 426], [426, 266], [266, 423], [396, 377], [377, 369], [369, 396], [270, 322], [322, 269], [269, 270], [413, 417], [417, 464], [464, 413], [385, 386], [386, 258], [258, 385], [248, 456], [456, 419], [419, 248], [298, 284], [284, 333], [333, 298], [168, 417], [417, 8], [8, 168], [448, 346], [346, 261], [261, 448], [417, 413], [413, 285], [285, 417], [326, 327], [327, 328], [328, 326], [277, 355], [355, 329], [329, 277], [309, 392], [392, 438], [438, 309], [381, 382], [382, 256], [256, 381], [279, 429], [429, 360], [360, 279], [365, 364], [364, 379], [379, 365], [355, 277], [277, 437], [437, 355], [282, 443], [443, 283], [283, 282], [281, 275], [275, 363], [363, 281], [395, 431], [431, 369], [369, 395], [299, 297], [297, 337], [337, 299], [335, 273], [273, 321], [321, 335], [348, 450], [450, 349], [349, 348], [359, 446], [446, 467], [467, 359], [283, 293], [293, 282], [282, 283], [250, 458], [458, 462], [462, 250], [300, 276], [276, 383], [383, 300], [292, 308], [308, 325], [325, 292], [283, 276], [276, 293], [293, 283], [264, 372], [372, 447], [447, 264], [346, 352], [352, 340], [340, 346], [354, 274], [274, 19], [19, 354], [363, 456], [456, 281], [281, 363], [426, 436], [436, 425], [425, 426], [380, 381], [381, 252], [252, 380], [267, 269], [269, 393], [393, 267], [421, 200], [200, 428], [428, 421], [371, 266], [266, 329], [329, 371], [432, 287], [287, 422], [422, 432], [290, 250], [250, 328], [328, 290], [385, 258], [258, 384], [384, 385], [446, 265], [265, 342], [342, 446], [386, 387], [387, 257], [257, 386], [422, 424], [424, 430], [430, 422], [445, 342], [342, 276], [276, 445], [422, 273], [273, 424], [424, 422], [306, 292], [292, 307], [307, 306], [352, 366], [366, 345], [345, 352], [268, 271], [271, 302], [302, 268], [358, 423], [423, 371], [371, 358], [327, 294], [294, 460], [460, 327], [331, 279], [279, 294], [294, 331], [303, 271], [271, 304], [304, 303], [436, 432], [432, 427], [427, 436], [304, 272], [272, 408], [408, 304], [395, 394], [394, 431], [431, 395], [378, 395], [395, 400], [400, 378], [296, 334], [334, 299], [299, 296], [6, 351], [351, 168], [168, 6], [376, 352], [352, 411], [411, 376], [307, 325], [325, 320], [320, 307], [285, 295], [295, 336], [336, 285], [320, 319], [319, 404], [404, 320], [329, 330], [330, 349], [349, 329], [334, 293], [293, 333], [333, 334], [366, 323], [323, 447], [447, 366], [316, 15], [15, 315], [315, 316], [331, 358], [358, 279], [279, 331], [317, 14], [14, 316], [316, 317], [8, 285], [285, 9], [9, 8], [277, 329], [329, 350], [350, 277], [253, 374], [374, 252], [252, 253], [319, 318], [318, 403], [403, 319], [351, 6], [6, 419], [419, 351], [324, 318], [318, 325], [325, 324], [397, 367], [367, 365], [365, 397], [288, 435], [435, 397], [397, 288], [278, 344], [344, 439], [439, 278], [310, 272], [272, 311], [311, 310], [248, 195], [195, 281], [281, 248], [375, 273], [273, 291], [291, 375], [175, 396], [396, 199], [199, 175], [312, 311], [311, 268], [268, 312], [276, 283], [283, 445], [445, 276], [390, 373], [373, 339], [339, 390], [295, 282], [282, 296], [296, 295], [448, 449], [449, 346], [346, 448], [356, 264], [264, 454], [454, 356], [337, 336], [336, 299], [299, 337], [337, 338], [338, 151], [151, 337], [294, 278], [278, 455], [455, 294], [308, 292], [292, 415], [415, 308], [429, 358], [358, 355], [355, 429], [265, 340], [340, 372], [372, 265], [352, 346], [346, 280], [280, 352], [295, 442], [442, 282], [282, 295], [354, 19], [19, 370], [370, 354], [285, 441], [441, 295], [295, 285], [195, 248], [248, 197], [197, 195], [457, 440], [440, 274], [274, 457], [301, 300], [300, 368], [368, 301], [417, 351], [351, 465], [465, 417], [251, 301], [301, 389], [389, 251], [394, 395], [395, 379], [379, 394], [399, 412], [412, 419], [419, 399], [410, 436], [436, 322], [322, 410], [326, 2], [2, 393], [393, 326], [354, 370], [370, 461], [461, 354], [393, 164], [164, 267], [267, 393], [268, 302], [302, 12], [12, 268], [312, 268], [268, 13], [13, 312], [298, 293], [293, 301], [301, 298], [265, 446], [446, 340], [340, 265], [280, 330], [330, 425], [425, 280], [322, 426], [426, 391], [391, 322], [420, 429], [429, 437], [437, 420], [393, 391], [391, 326], [326, 393], [344, 440], [440, 438], [438, 344], [458, 459], [459, 461], [461, 458], [364, 434], [434, 394], [394, 364], [428, 396], [396, 262], [262, 428], [274, 354], [354, 457], [457, 274], [317, 316], [316, 402], [402, 317], [316, 315], [315, 403], [403, 316], [315, 314], [314, 404], [404, 315], [314, 313], [313, 405], [405, 314], [313, 421], [421, 406], [406, 313], [323, 366], [366, 361], [361, 323], [292, 306], [306, 407], [407, 292], [306, 291], [291, 408], [408, 306], [291, 287], [287, 409], [409, 291], [287, 432], [432, 410], [410, 287], [427, 434], [434, 411], [411, 427], [372, 264], [264, 383], [383, 372], [459, 309], [309, 457], [457, 459], [366, 352], [352, 401], [401, 366], [1, 274], [274, 4], [4, 1], [418, 421], [421, 262], [262, 418], [331, 294], [294, 358], [358, 331], [435, 433], [433, 367], [367, 435], [392, 289], [289, 439], [439, 392], [328, 462], [462, 326], [326, 328], [94, 2], [2, 370], [370, 94], [289, 305], [305, 455], [455, 289], [339, 254], [254, 448], [448, 339], [359, 255], [255, 446], [446, 359], [254, 253], [253, 449], [449, 254], [253, 252], [252, 450], [450, 253], [252, 256], [256, 451], [451, 252], [256, 341], [341, 452], [452, 256], [414, 413], [413, 463], [463, 414], [286, 441], [441, 414], [414, 286], [286, 258], [258, 441], [441, 286], [258, 257], [257, 442], [442, 258], [257, 259], [259, 443], [443, 257], [259, 260], [260, 444], [444, 259], [260, 467], [467, 445], [445, 260], [309, 459], [459, 250], [250, 309], [305, 289], [289, 290], [290, 305], [305, 290], [290, 460], [460, 305], [401, 376], [376, 435], [435, 401], [309, 250], [250, 392], [392, 309], [376, 411], [411, 433], [433, 376], [453, 341], [341, 464], [464, 453], [357, 453], [453, 465], [465, 357], [343, 357], [357, 412], [412, 343], [437, 343], [343, 399], [399, 437], [344, 360], [360, 440], [440, 344], [420, 437], [437, 456], [456, 420], [360, 420], [420, 363], [363, 360], [361, 401], [401, 288], [288, 361], [265, 372], [372, 353], [353, 265], [390, 339], [339, 249], [249, 390], [339, 448], [448, 255], [255, 339]);
    function xc(t2) {
      t2.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] };
    }
    var Sc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", false), this.j = { faceLandmarks: [], faceBlendshapes: [], facialTransformationMatrixes: [] }, this.outputFacialTransformationMatrixes = this.outputFaceBlendshapes = false, Tn(t2 = this.h = new Zs(), 0, 1, e2 = new Hs()), this.A = new Js(), Tn(this.h, 0, 3, this.A), this.u = new Ks(), Tn(this.h, 0, 2, this.u), Ln(this.u, 4, 1), Rn(this.u, 2, 0.5), Rn(this.A, 2, 0.5), Rn(this.h, 4, 0.5);
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return "numFaces" in t2 && Ln(this.u, 4, t2.numFaces ?? 1), "minFaceDetectionConfidence" in t2 && Rn(this.u, 2, t2.minFaceDetectionConfidence ?? 0.5), "minTrackingConfidence" in t2 && Rn(this.h, 4, t2.minTrackingConfidence ?? 0.5), "minFacePresenceConfidence" in t2 && Rn(this.A, 2, t2.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in t2 && (this.outputFaceBlendshapes = !!t2.outputFaceBlendshapes), "outputFacialTransformationMatrixes" in t2 && (this.outputFacialTransformationMatrixes = !!t2.outputFacialTransformationMatrixes), this.l(t2);
      }
      F(t2, e2) {
        return xc(this), lc(this, t2, e2), this.j;
      }
      G(t2, e2, n2) {
        return xc(this), fc(this, t2, n2, e2), this.j;
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect"), ls(t2, "face_landmarks");
        const e2 = new ts();
        Lr(e2, to, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "NORM_LANDMARKS:face_landmarks"), n2.o(e2), hs(t2, n2), this.g.attachProtoVectorListener("face_landmarks", (t3, e3) => {
          for (const e4 of t3) t3 = xs(e4), this.j.faceLandmarks.push(Wo(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("face_landmarks", (t3) => {
          la(this, t3);
        }), this.outputFaceBlendshapes && (ls(t2, "blendshapes"), is(n2, "BLENDSHAPES:blendshapes"), this.g.attachProtoVectorListener("blendshapes", (t3, e3) => {
          if (this.outputFaceBlendshapes) for (const e4 of t3) t3 = _s(e4), this.j.faceBlendshapes.push(Vo(t3.g() ?? []));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("blendshapes", (t3) => {
          la(this, t3);
        })), this.outputFacialTransformationMatrixes && (ls(t2, "face_geometry"), is(n2, "FACE_GEOMETRY:face_geometry"), this.g.attachProtoVectorListener("face_geometry", (t3, e3) => {
          if (this.outputFacialTransformationMatrixes) for (const e4 of t3) (t3 = _n(t3 = $s(e4), Ss, 2)) && this.j.facialTransformationMatrixes.push({ rows: xn(t3, 1) ?? 0 ?? 0, columns: xn(t3, 2) ?? 0 ?? 0, data: nn(t3, 3, Jt, en()).slice() ?? [] });
          la(this, e3);
        }), this.g.attachEmptyPacketListener("face_geometry", (t3) => {
          la(this, t3);
        })), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Sc.prototype.detectForVideo = Sc.prototype.G, Sc.prototype.detect = Sc.prototype.F, Sc.prototype.setOptions = Sc.prototype.o, Sc.createFromModelPath = function(t2, e2) {
      return hc(Sc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Sc.createFromModelBuffer = function(t2, e2) {
      return hc(Sc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Sc.createFromOptions = function(t2, e2) {
      return hc(Sc, t2, e2);
    }, Sc.FACE_LANDMARKS_LIPS = mc, Sc.FACE_LANDMARKS_LEFT_EYE = yc, Sc.FACE_LANDMARKS_LEFT_EYEBROW = _c, Sc.FACE_LANDMARKS_LEFT_IRIS = vc, Sc.FACE_LANDMARKS_RIGHT_EYE = Ec, Sc.FACE_LANDMARKS_RIGHT_EYEBROW = wc, Sc.FACE_LANDMARKS_RIGHT_IRIS = Tc, Sc.FACE_LANDMARKS_FACE_OVAL = Ac, Sc.FACE_LANDMARKS_CONTOURS = bc, Sc.FACE_LANDMARKS_TESSELATION = kc;
    var Lc = sc([0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]);
    function Rc(t2) {
      t2.gestures = [], t2.landmarks = [], t2.worldLandmarks = [], t2.handedness = [];
    }
    function Ic(t2) {
      return 0 === t2.gestures.length ? { gestures: [], landmarks: [], worldLandmarks: [], handedness: [], handednesses: [] } : { gestures: t2.gestures, landmarks: t2.landmarks, worldLandmarks: t2.worldLandmarks, handedness: t2.handedness, handednesses: t2.handedness };
    }
    function Fc(t2, e2 = true) {
      const n2 = [];
      for (const i2 of t2) {
        var r2 = _s(i2);
        t2 = [];
        for (const n3 of r2.g()) r2 = e2 && null != xn(n3, 1) ? xn(n3, 1) ?? 0 : -1, t2.push({ score: Sn(n3, 2) ?? 0, index: r2, categoryName: fe(Je(n3, 3)) ?? "" ?? "", displayName: fe(Je(n3, 4)) ?? "" ?? "" });
        n2.push(t2);
      }
      return n2;
    }
    var Pc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", false), this.gestures = [], this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Tn(t2 = this.j = new ao(), 0, 1, e2 = new Hs()), this.u = new oo(), Tn(this.j, 0, 2, this.u), this.D = new so(), Tn(this.u, 0, 3, this.D), this.A = new io(), Tn(this.u, 0, 2, this.A), this.h = new ro(), Tn(this.j, 0, 3, this.h), Rn(this.A, 2, 0.5), Rn(this.u, 4, 0.5), Rn(this.D, 2, 0.5);
      }
      get baseOptions() {
        return _n(this.j, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.j, 0, 1, t2);
      }
      o(t2) {
        if (Ln(this.A, 3, t2.numHands ?? 1), "minHandDetectionConfidence" in t2 && Rn(this.A, 2, t2.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in t2 && Rn(this.u, 4, t2.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in t2 && Rn(this.D, 2, t2.minHandPresenceConfidence ?? 0.5), t2.cannedGesturesClassifierOptions) {
          var e2 = new eo(), n2 = e2, r2 = Go(t2.cannedGesturesClassifierOptions, _n(this.h, eo, 3)?.l());
          Tn(n2, 0, 2, r2), Tn(this.h, 0, 3, e2);
        } else void 0 === t2.cannedGesturesClassifierOptions && _n(this.h, eo, 3)?.g();
        return t2.customGesturesClassifierOptions ? (Tn(n2 = e2 = new eo(), 0, 2, r2 = Go(t2.customGesturesClassifierOptions, _n(this.h, eo, 4)?.l())), Tn(this.h, 0, 4, e2)) : void 0 === t2.customGesturesClassifierOptions && _n(this.h, eo, 4)?.g(), this.l(t2);
      }
      Ha(t2, e2) {
        return Rc(this), lc(this, t2, e2), Ic(this);
      }
      Ia(t2, e2, n2) {
        return Rc(this), fc(this, t2, n2, e2), Ic(this);
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect"), ls(t2, "hand_gestures"), ls(t2, "hand_landmarks"), ls(t2, "world_hand_landmarks"), ls(t2, "handedness");
        const e2 = new ts();
        Lr(e2, fo, this.j);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "HAND_GESTURES:hand_gestures"), is(n2, "LANDMARKS:hand_landmarks"), is(n2, "WORLD_LANDMARKS:world_hand_landmarks"), is(n2, "HANDEDNESS:handedness"), n2.o(e2), hs(t2, n2), this.g.attachProtoVectorListener("hand_landmarks", (t3, e3) => {
          for (const e4 of t3) {
            t3 = xs(e4);
            const n3 = [];
            for (const e5 of En(t3, ks, 1)) n3.push({ x: Sn(e5, 1) ?? 0, y: Sn(e5, 2) ?? 0, z: Sn(e5, 3) ?? 0, visibility: Sn(e5, 4) ?? 0 });
            this.landmarks.push(n3);
          }
          la(this, e3);
        }), this.g.attachEmptyPacketListener("hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoVectorListener("world_hand_landmarks", (t3, e3) => {
          for (const e4 of t3) {
            t3 = bs(e4);
            const n3 = [];
            for (const e5 of En(t3, As, 1)) n3.push({ x: Sn(e5, 1) ?? 0, y: Sn(e5, 2) ?? 0, z: Sn(e5, 3) ?? 0, visibility: Sn(e5, 4) ?? 0 });
            this.worldLandmarks.push(n3);
          }
          la(this, e3);
        }), this.g.attachEmptyPacketListener("world_hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoVectorListener("hand_gestures", (t3, e3) => {
          this.gestures.push(...Fc(t3, false)), la(this, e3);
        }), this.g.attachEmptyPacketListener("hand_gestures", (t3) => {
          la(this, t3);
        }), this.g.attachProtoVectorListener("handedness", (t3, e3) => {
          this.handedness.push(...Fc(t3)), la(this, e3);
        }), this.g.attachEmptyPacketListener("handedness", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    function Mc(t2) {
      return { landmarks: t2.landmarks, worldLandmarks: t2.worldLandmarks, handednesses: t2.handedness, handedness: t2.handedness };
    }
    Pc.prototype.recognizeForVideo = Pc.prototype.Ia, Pc.prototype.recognize = Pc.prototype.Ha, Pc.prototype.setOptions = Pc.prototype.o, Pc.createFromModelPath = function(t2, e2) {
      return hc(Pc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Pc.createFromModelBuffer = function(t2, e2) {
      return hc(Pc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Pc.createFromOptions = function(t2, e2) {
      return hc(Pc, t2, e2);
    }, Pc.HAND_CONNECTIONS = Lc;
    var Oc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", false), this.landmarks = [], this.worldLandmarks = [], this.handedness = [], Tn(t2 = this.h = new oo(), 0, 1, e2 = new Hs()), this.u = new so(), Tn(this.h, 0, 3, this.u), this.j = new io(), Tn(this.h, 0, 2, this.j), Ln(this.j, 3, 1), Rn(this.j, 2, 0.5), Rn(this.u, 2, 0.5), Rn(this.h, 4, 0.5);
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return "numHands" in t2 && Ln(this.j, 3, t2.numHands ?? 1), "minHandDetectionConfidence" in t2 && Rn(this.j, 2, t2.minHandDetectionConfidence ?? 0.5), "minTrackingConfidence" in t2 && Rn(this.h, 4, t2.minTrackingConfidence ?? 0.5), "minHandPresenceConfidence" in t2 && Rn(this.u, 2, t2.minHandPresenceConfidence ?? 0.5), this.l(t2);
      }
      F(t2, e2) {
        return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], lc(this, t2, e2), Mc(this);
      }
      G(t2, e2, n2) {
        return this.landmarks = [], this.worldLandmarks = [], this.handedness = [], fc(this, t2, n2, e2), Mc(this);
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect"), ls(t2, "hand_landmarks"), ls(t2, "world_hand_landmarks"), ls(t2, "handedness");
        const e2 = new ts();
        Lr(e2, po, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "LANDMARKS:hand_landmarks"), is(n2, "WORLD_LANDMARKS:world_hand_landmarks"), is(n2, "HANDEDNESS:handedness"), n2.o(e2), hs(t2, n2), this.g.attachProtoVectorListener("hand_landmarks", (t3, e3) => {
          for (const e4 of t3) t3 = xs(e4), this.landmarks.push(Wo(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoVectorListener("world_hand_landmarks", (t3, e3) => {
          for (const e4 of t3) t3 = bs(e4), this.worldLandmarks.push(zo(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("world_hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoVectorListener("handedness", (t3, e3) => {
          var n3 = this.handedness, r2 = n3.push;
          const i2 = [];
          for (const e4 of t3) {
            t3 = _s(e4);
            const n4 = [];
            for (const e5 of t3.g()) n4.push({ score: Sn(e5, 2) ?? 0, index: xn(e5, 1) ?? 0 ?? -1, categoryName: fe(Je(e5, 3)) ?? "" ?? "", displayName: fe(Je(e5, 4)) ?? "" ?? "" });
            i2.push(n4);
          }
          r2.call(n3, ...i2), la(this, e3);
        }), this.g.attachEmptyPacketListener("handedness", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Oc.prototype.detectForVideo = Oc.prototype.G, Oc.prototype.detect = Oc.prototype.F, Oc.prototype.setOptions = Oc.prototype.o, Oc.createFromModelPath = function(t2, e2) {
      return hc(Oc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Oc.createFromModelBuffer = function(t2, e2) {
      return hc(Oc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Oc.createFromOptions = function(t2, e2) {
      return hc(Oc, t2, e2);
    }, Oc.HAND_CONNECTIONS = Lc;
    var Cc = sc([0, 1], [1, 2], [2, 3], [3, 7], [0, 4], [4, 5], [5, 6], [6, 8], [9, 10], [11, 12], [11, 13], [13, 15], [15, 17], [15, 19], [15, 21], [17, 19], [12, 14], [14, 16], [16, 18], [16, 20], [16, 22], [18, 20], [11, 23], [12, 24], [23, 24], [23, 25], [24, 26], [25, 27], [26, 28], [27, 29], [28, 30], [29, 31], [30, 32], [27, 31], [28, 32]);
    function Nc(t2) {
      t2.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] };
    }
    function Uc(t2) {
      try {
        if (!t2.D) return t2.h;
        t2.D(t2.h);
      } finally {
        pa(t2);
      }
    }
    function Dc(t2, e2) {
      t2 = xs(t2), e2.push(Wo(t2));
    }
    var Bc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "input_frames_image", null, false), this.h = { faceLandmarks: [], faceBlendshapes: [], poseLandmarks: [], poseWorldLandmarks: [], poseSegmentationMasks: [], leftHandLandmarks: [], leftHandWorldLandmarks: [], rightHandLandmarks: [], rightHandWorldLandmarks: [] }, this.outputPoseSegmentationMasks = this.outputFaceBlendshapes = false, Tn(t2 = this.j = new _o(), 0, 1, e2 = new Hs()), this.I = new so(), Tn(this.j, 0, 2, this.I), this.W = new go(), Tn(this.j, 0, 3, this.W), this.u = new Ks(), Tn(this.j, 0, 4, this.u), this.O = new Js(), Tn(this.j, 0, 5, this.O), this.A = new mo(), Tn(this.j, 0, 6, this.A), this.M = new yo(), Tn(this.j, 0, 7, this.M), Rn(this.u, 2, 0.5), Rn(this.u, 3, 0.3), Rn(this.O, 2, 0.5), Rn(this.A, 2, 0.5), Rn(this.A, 3, 0.3), Rn(this.M, 2, 0.5), Rn(this.I, 2, 0.5);
      }
      get baseOptions() {
        return _n(this.j, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.j, 0, 1, t2);
      }
      o(t2) {
        return "minFaceDetectionConfidence" in t2 && Rn(this.u, 2, t2.minFaceDetectionConfidence ?? 0.5), "minFaceSuppressionThreshold" in t2 && Rn(this.u, 3, t2.minFaceSuppressionThreshold ?? 0.3), "minFacePresenceConfidence" in t2 && Rn(this.O, 2, t2.minFacePresenceConfidence ?? 0.5), "outputFaceBlendshapes" in t2 && (this.outputFaceBlendshapes = !!t2.outputFaceBlendshapes), "minPoseDetectionConfidence" in t2 && Rn(this.A, 2, t2.minPoseDetectionConfidence ?? 0.5), "minPoseSuppressionThreshold" in t2 && Rn(this.A, 3, t2.minPoseSuppressionThreshold ?? 0.3), "minPosePresenceConfidence" in t2 && Rn(this.M, 2, t2.minPosePresenceConfidence ?? 0.5), "outputPoseSegmentationMasks" in t2 && (this.outputPoseSegmentationMasks = !!t2.outputPoseSegmentationMasks), "minHandLandmarksConfidence" in t2 && Rn(this.I, 2, t2.minHandLandmarksConfidence ?? 0.5), this.l(t2);
      }
      F(t2, e2, n2) {
        const r2 = "function" != typeof e2 ? e2 : {};
        return this.D = "function" == typeof e2 ? e2 : n2, Nc(this), lc(this, t2, r2), Uc(this);
      }
      G(t2, e2, n2, r2) {
        const i2 = "function" != typeof n2 ? n2 : {};
        return this.D = "function" == typeof n2 ? n2 : r2, Nc(this), fc(this, t2, i2, e2), Uc(this);
      }
      m() {
        var t2 = new fs();
        us(t2, "input_frames_image"), ls(t2, "pose_landmarks"), ls(t2, "pose_world_landmarks"), ls(t2, "face_landmarks"), ls(t2, "left_hand_landmarks"), ls(t2, "left_hand_world_landmarks"), ls(t2, "right_hand_landmarks"), ls(t2, "right_hand_world_landmarks");
        const e2 = new ts(), n2 = new Gi();
        In(n2, 1, "type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"), function(t3, e3) {
          if (null != e3) if (Array.isArray(e3)) Qe(t3, 2, Fe(e3, 0, Me));
          else {
            if (!("string" == typeof e3 || e3 instanceof P || L(e3))) throw Error("invalid value in Any.value field: " + e3 + " expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");
            un(t3, 2, ut(e3, false), I());
          }
        }(n2, this.j.g());
        const r2 = new ss();
        In(r2, 2, "mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"), kn(r2, 8, Gi, n2), rs(r2, "IMAGE:input_frames_image"), is(r2, "POSE_LANDMARKS:pose_landmarks"), is(r2, "POSE_WORLD_LANDMARKS:pose_world_landmarks"), is(r2, "FACE_LANDMARKS:face_landmarks"), is(r2, "LEFT_HAND_LANDMARKS:left_hand_landmarks"), is(r2, "LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"), is(r2, "RIGHT_HAND_LANDMARKS:right_hand_landmarks"), is(r2, "RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"), r2.o(e2), hs(t2, r2), fa(this, t2), this.g.attachProtoListener("pose_landmarks", (t3, e3) => {
          Dc(t3, this.h.poseLandmarks), la(this, e3);
        }), this.g.attachEmptyPacketListener("pose_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoListener("pose_world_landmarks", (t3, e3) => {
          var n3 = this.h.poseWorldLandmarks;
          t3 = bs(t3), n3.push(zo(t3)), la(this, e3);
        }), this.g.attachEmptyPacketListener("pose_world_landmarks", (t3) => {
          la(this, t3);
        }), this.outputPoseSegmentationMasks && (is(r2, "POSE_SEGMENTATION_MASK:pose_segmentation_mask"), da(this, "pose_segmentation_mask"), this.g.Z("pose_segmentation_mask", (t3, e3) => {
          this.h.poseSegmentationMasks = [dc(this, t3, true, !this.D)], la(this, e3);
        }), this.g.attachEmptyPacketListener("pose_segmentation_mask", (t3) => {
          this.h.poseSegmentationMasks = [], la(this, t3);
        })), this.g.attachProtoListener("face_landmarks", (t3, e3) => {
          Dc(t3, this.h.faceLandmarks), la(this, e3);
        }), this.g.attachEmptyPacketListener("face_landmarks", (t3) => {
          la(this, t3);
        }), this.outputFaceBlendshapes && (ls(t2, "extra_blendshapes"), is(r2, "FACE_BLENDSHAPES:extra_blendshapes"), this.g.attachProtoListener("extra_blendshapes", (t3, e3) => {
          var n3 = this.h.faceBlendshapes;
          this.outputFaceBlendshapes && (t3 = _s(t3), n3.push(Vo(t3.g() ?? []))), la(this, e3);
        }), this.g.attachEmptyPacketListener("extra_blendshapes", (t3) => {
          la(this, t3);
        })), this.g.attachProtoListener("left_hand_landmarks", (t3, e3) => {
          Dc(t3, this.h.leftHandLandmarks), la(this, e3);
        }), this.g.attachEmptyPacketListener("left_hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoListener("left_hand_world_landmarks", (t3, e3) => {
          var n3 = this.h.leftHandWorldLandmarks;
          t3 = bs(t3), n3.push(zo(t3)), la(this, e3);
        }), this.g.attachEmptyPacketListener("left_hand_world_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoListener("right_hand_landmarks", (t3, e3) => {
          Dc(t3, this.h.rightHandLandmarks), la(this, e3);
        }), this.g.attachEmptyPacketListener("right_hand_landmarks", (t3) => {
          la(this, t3);
        }), this.g.attachProtoListener("right_hand_world_landmarks", (t3, e3) => {
          var n3 = this.h.rightHandWorldLandmarks;
          t3 = bs(t3), n3.push(zo(t3)), la(this, e3);
        }), this.g.attachEmptyPacketListener("right_hand_world_landmarks", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Bc.prototype.detectForVideo = Bc.prototype.G, Bc.prototype.detect = Bc.prototype.F, Bc.prototype.setOptions = Bc.prototype.o, Bc.createFromModelPath = function(t2, e2) {
      return hc(Bc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Bc.createFromModelBuffer = function(t2, e2) {
      return hc(Bc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Bc.createFromOptions = function(t2, e2) {
      return hc(Bc, t2, e2);
    }, Bc.HAND_CONNECTIONS = Lc, Bc.POSE_CONNECTIONS = Cc, Bc.FACE_LANDMARKS_LIPS = mc, Bc.FACE_LANDMARKS_LEFT_EYE = yc, Bc.FACE_LANDMARKS_LEFT_EYEBROW = _c, Bc.FACE_LANDMARKS_LEFT_IRIS = vc, Bc.FACE_LANDMARKS_RIGHT_EYE = Ec, Bc.FACE_LANDMARKS_RIGHT_EYEBROW = wc, Bc.FACE_LANDMARKS_RIGHT_IRIS = Tc, Bc.FACE_LANDMARKS_FACE_OVAL = Ac, Bc.FACE_LANDMARKS_CONTOURS = bc, Bc.FACE_LANDMARKS_TESSELATION = kc;
    var Gc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "input_image", "norm_rect", true), this.j = { classifications: [] }, Tn(t2 = this.h = new wo(), 0, 1, e2 = new Hs());
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return Tn(this.h, 0, 2, Go(t2, _n(this.h, Us, 2))), this.l(t2);
      }
      sa(t2, e2) {
        return this.j = { classifications: [] }, lc(this, t2, e2), this.j;
      }
      ta(t2, e2, n2) {
        return this.j = { classifications: [] }, fc(this, t2, n2, e2), this.j;
      }
      m() {
        var t2 = new fs();
        us(t2, "input_image"), us(t2, "norm_rect"), ls(t2, "classifications");
        const e2 = new ts();
        Lr(e2, To, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"), rs(n2, "IMAGE:input_image"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "CLASSIFICATIONS:classifications"), n2.o(e2), hs(t2, n2), this.g.attachProtoListener("classifications", (t3, e3) => {
          this.j = Xo(Fs(t3)), la(this, e3);
        }), this.g.attachEmptyPacketListener("classifications", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Gc.prototype.classifyForVideo = Gc.prototype.ta, Gc.prototype.classify = Gc.prototype.sa, Gc.prototype.setOptions = Gc.prototype.o, Gc.createFromModelPath = function(t2, e2) {
      return hc(Gc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Gc.createFromModelBuffer = function(t2, e2) {
      return hc(Gc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Gc.createFromOptions = function(t2, e2) {
      return hc(Gc, t2, e2);
    };
    var jc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", true), this.h = new Ao(), this.embeddings = { embeddings: [] }, Tn(t2 = this.h, 0, 1, e2 = new Hs());
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        var e2 = this.h, n2 = _n(this.h, Bs, 2);
        return n2 = n2 ? n2.clone() : new Bs(), void 0 !== t2.l2Normalize ? Qe(n2, 1, Zt(t2.l2Normalize)) : "l2Normalize" in t2 && Qe(n2, 1), void 0 !== t2.quantize ? Qe(n2, 2, Zt(t2.quantize)) : "quantize" in t2 && Qe(n2, 2), Tn(e2, 0, 2, n2), this.l(t2);
      }
      za(t2, e2) {
        return lc(this, t2, e2), this.embeddings;
      }
      Aa(t2, e2, n2) {
        return fc(this, t2, n2, e2), this.embeddings;
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect"), ls(t2, "embeddings_out");
        const e2 = new ts();
        Lr(e2, bo, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "EMBEDDINGS:embeddings_out"), n2.o(e2), hs(t2, n2), this.g.attachProtoListener("embeddings_out", (t3, e3) => {
          t3 = Ns(t3), this.embeddings = function(t4) {
            return { embeddings: En(t4, Os, 1).map((t5) => {
              const e4 = { headIndex: xn(t5, 3) ?? 0 ?? -1, headName: fe(Je(t5, 4)) ?? "" ?? "" };
              var n3 = t5.v;
              return void 0 !== yn(n3, 0 | n3[tt], Ps, fn(t5, 1)) ? (t5 = nn(t5 = _n(t5, Ps, fn(t5, 1), void 0), 1, Jt, en()), e4.floatEmbedding = t5.slice()) : (n3 = new Uint8Array(0), e4.quantizedEmbedding = _n(t5, Ms, fn(t5, 2), void 0)?.na()?.h() ?? n3), e4;
            }), timestampMs: jo(Je(t4, 2, void 0, void 0, he) ?? qe) };
          }(t3), la(this, e3);
        }), this.g.attachEmptyPacketListener("embeddings_out", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    jc.cosineSimilarity = function(t2, e2) {
      if (t2.floatEmbedding && e2.floatEmbedding) t2 = Yo(t2.floatEmbedding, e2.floatEmbedding);
      else {
        if (!t2.quantizedEmbedding || !e2.quantizedEmbedding) throw Error("Cannot compute cosine similarity between quantized and float embeddings.");
        t2 = Yo(Ko(t2.quantizedEmbedding), Ko(e2.quantizedEmbedding));
      }
      return t2;
    }, jc.prototype.embedForVideo = jc.prototype.Aa, jc.prototype.embed = jc.prototype.za, jc.prototype.setOptions = jc.prototype.o, jc.createFromModelPath = function(t2, e2) {
      return hc(jc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, jc.createFromModelBuffer = function(t2, e2) {
      return hc(jc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, jc.createFromOptions = function(t2, e2) {
      return hc(jc, t2, e2);
    };
    var Vc = class {
      constructor(t2, e2, n2) {
        this.confidenceMasks = t2, this.categoryMask = e2, this.qualityScores = n2;
      }
      close() {
        this.confidenceMasks?.forEach((t2) => {
          t2.close();
        }), this.categoryMask?.close();
      }
    };
    function Xc(t2) {
      const e2 = function(t3) {
        return En(t3, ss, 1);
      }(t2.ca()).filter((t3) => (fe(Je(t3, 1)) ?? "").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));
      if (t2.u = [], e2.length > 1) throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");
      1 === e2.length && (_n(e2[0], ts, 7)?.j()?.g() ?? /* @__PURE__ */ new Map()).forEach((e3, n2) => {
        t2.u[Number(n2)] = fe(Je(e3, 1)) ?? "";
      });
    }
    function Hc(t2) {
      t2.categoryMask = void 0, t2.confidenceMasks = void 0, t2.qualityScores = void 0;
    }
    function Wc(t2) {
      try {
        const e2 = new Vc(t2.confidenceMasks, t2.categoryMask, t2.qualityScores);
        if (!t2.j) return e2;
        t2.j(e2);
      } finally {
        pa(t2);
      }
    }
    Vc.prototype.close = Vc.prototype.close;
    var zc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", false), this.u = [], this.outputCategoryMask = false, this.outputConfidenceMasks = true, this.h = new Ro(), this.A = new ko(), Tn(this.h, 0, 3, this.A), Tn(t2 = this.h, 0, 1, e2 = new Hs());
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return void 0 !== t2.displayNamesLocale ? Qe(this.h, 2, le(t2.displayNamesLocale)) : "displayNamesLocale" in t2 && Qe(this.h, 2), "outputCategoryMask" in t2 && (this.outputCategoryMask = t2.outputCategoryMask ?? false), "outputConfidenceMasks" in t2 && (this.outputConfidenceMasks = t2.outputConfidenceMasks ?? true), super.l(t2);
      }
      L() {
        Xc(this);
      }
      segment(t2, e2, n2) {
        const r2 = "function" != typeof e2 ? e2 : {};
        return this.j = "function" == typeof e2 ? e2 : n2, Hc(this), lc(this, t2, r2), Wc(this);
      }
      La(t2, e2, n2, r2) {
        const i2 = "function" != typeof n2 ? n2 : {};
        return this.j = "function" == typeof n2 ? n2 : r2, Hc(this), fc(this, t2, i2, e2), Wc(this);
      }
      Da() {
        return this.u;
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect");
        const e2 = new ts();
        Lr(e2, Io, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), n2.o(e2), hs(t2, n2), fa(this, t2), this.outputConfidenceMasks && (ls(t2, "confidence_masks"), is(n2, "CONFIDENCE_MASKS:confidence_masks"), da(this, "confidence_masks"), this.g.aa("confidence_masks", (t3, e3) => {
          this.confidenceMasks = t3.map((t4) => dc(this, t4, true, !this.j)), la(this, e3);
        }), this.g.attachEmptyPacketListener("confidence_masks", (t3) => {
          this.confidenceMasks = [], la(this, t3);
        })), this.outputCategoryMask && (ls(t2, "category_mask"), is(n2, "CATEGORY_MASK:category_mask"), da(this, "category_mask"), this.g.Z("category_mask", (t3, e3) => {
          this.categoryMask = dc(this, t3, false, !this.j), la(this, e3);
        }), this.g.attachEmptyPacketListener("category_mask", (t3) => {
          this.categoryMask = void 0, la(this, t3);
        })), ls(t2, "quality_scores"), is(n2, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", (t3, e3) => {
          this.qualityScores = t3, la(this, e3);
        }), this.g.attachEmptyPacketListener("quality_scores", (t3) => {
          this.categoryMask = void 0, la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    zc.prototype.getLabels = zc.prototype.Da, zc.prototype.segmentForVideo = zc.prototype.La, zc.prototype.segment = zc.prototype.segment, zc.prototype.setOptions = zc.prototype.o, zc.createFromModelPath = function(t2, e2) {
      return hc(zc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, zc.createFromModelBuffer = function(t2, e2) {
      return hc(zc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, zc.createFromOptions = function(t2, e2) {
      return hc(zc, t2, e2);
    };
    var Kc = class {
      constructor(t2, e2, n2) {
        this.confidenceMasks = t2, this.categoryMask = e2, this.qualityScores = n2;
      }
      close() {
        this.confidenceMasks?.forEach((t2) => {
          t2.close();
        }), this.categoryMask?.close();
      }
    };
    Kc.prototype.close = Kc.prototype.close;
    var Yc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect_in", false), this.outputCategoryMask = false, this.outputConfidenceMasks = true, this.h = new Ro(), this.u = new ko(), Tn(this.h, 0, 3, this.u), Tn(t2 = this.h, 0, 1, e2 = new Hs());
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return "outputCategoryMask" in t2 && (this.outputCategoryMask = t2.outputCategoryMask ?? false), "outputConfidenceMasks" in t2 && (this.outputConfidenceMasks = t2.outputConfidenceMasks ?? true), super.l(t2);
      }
      segment(t2, e2, n2, r2) {
        const i2 = "function" != typeof n2 ? n2 : {};
        if (this.j = "function" == typeof n2 ? n2 : r2, this.qualityScores = this.categoryMask = this.confidenceMasks = void 0, n2 = this.C + 1, r2 = new Oo(), e2.keypoint && e2.scribble) throw Error("Cannot provide both keypoint and scribble.");
        if (e2.keypoint) {
          var s2 = new Fo();
          un(s2, 3, Zt(true), false), un(s2, 1, $t(e2.keypoint.x), 0), un(s2, 2, $t(e2.keypoint.y), 0), An(r2, 1, Co, s2);
        } else {
          if (!e2.scribble) throw Error("Must provide either a keypoint or a scribble.");
          {
            const t3 = new Mo();
            for (s2 of e2.scribble) un(e2 = new Fo(), 3, Zt(true), false), un(e2, 1, $t(s2.x), 0), un(e2, 2, $t(s2.y), 0), kn(t3, 1, Fo, e2);
            An(r2, 2, Co, t3);
          }
        }
        this.g.addProtoToStream(r2.g(), "mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest", "roi_in", n2), lc(this, t2, i2);
        t: {
          try {
            const t3 = new Kc(this.confidenceMasks, this.categoryMask, this.qualityScores);
            if (!this.j) {
              var o2 = t3;
              break t;
            }
            this.j(t3);
          } finally {
            pa(this);
          }
          o2 = void 0;
        }
        return o2;
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "roi_in"), us(t2, "norm_rect_in");
        const e2 = new ts();
        Lr(e2, Io, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"), rs(n2, "IMAGE:image_in"), rs(n2, "ROI:roi_in"), rs(n2, "NORM_RECT:norm_rect_in"), n2.o(e2), hs(t2, n2), fa(this, t2), this.outputConfidenceMasks && (ls(t2, "confidence_masks"), is(n2, "CONFIDENCE_MASKS:confidence_masks"), da(this, "confidence_masks"), this.g.aa("confidence_masks", (t3, e3) => {
          this.confidenceMasks = t3.map((t4) => dc(this, t4, true, !this.j)), la(this, e3);
        }), this.g.attachEmptyPacketListener("confidence_masks", (t3) => {
          this.confidenceMasks = [], la(this, t3);
        })), this.outputCategoryMask && (ls(t2, "category_mask"), is(n2, "CATEGORY_MASK:category_mask"), da(this, "category_mask"), this.g.Z("category_mask", (t3, e3) => {
          this.categoryMask = dc(this, t3, false, !this.j), la(this, e3);
        }), this.g.attachEmptyPacketListener("category_mask", (t3) => {
          this.categoryMask = void 0, la(this, t3);
        })), ls(t2, "quality_scores"), is(n2, "QUALITY_SCORES:quality_scores"), this.g.attachFloatVectorListener("quality_scores", (t3, e3) => {
          this.qualityScores = t3, la(this, e3);
        }), this.g.attachEmptyPacketListener("quality_scores", (t3) => {
          this.categoryMask = void 0, la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Yc.prototype.segment = Yc.prototype.segment, Yc.prototype.setOptions = Yc.prototype.o, Yc.createFromModelPath = function(t2, e2) {
      return hc(Yc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Yc.createFromModelBuffer = function(t2, e2) {
      return hc(Yc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Yc.createFromOptions = function(t2, e2) {
      return hc(Yc, t2, e2);
    };
    var qc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "input_frame_gpu", "norm_rect", false), this.j = { detections: [] }, Tn(t2 = this.h = new No(), 0, 1, e2 = new Hs());
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return void 0 !== t2.displayNamesLocale ? Qe(this.h, 2, le(t2.displayNamesLocale)) : "displayNamesLocale" in t2 && Qe(this.h, 2), void 0 !== t2.maxResults ? Ln(this.h, 3, t2.maxResults) : "maxResults" in t2 && Qe(this.h, 3), void 0 !== t2.scoreThreshold ? Rn(this.h, 4, t2.scoreThreshold) : "scoreThreshold" in t2 && Qe(this.h, 4), void 0 !== t2.categoryAllowlist ? Fn(this.h, 5, t2.categoryAllowlist) : "categoryAllowlist" in t2 && Qe(this.h, 5), void 0 !== t2.categoryDenylist ? Fn(this.h, 6, t2.categoryDenylist) : "categoryDenylist" in t2 && Qe(this.h, 6), this.l(t2);
      }
      F(t2, e2) {
        return this.j = { detections: [] }, lc(this, t2, e2), this.j;
      }
      G(t2, e2, n2) {
        return this.j = { detections: [] }, fc(this, t2, n2, e2), this.j;
      }
      m() {
        var t2 = new fs();
        us(t2, "input_frame_gpu"), us(t2, "norm_rect"), ls(t2, "detections");
        const e2 = new ts();
        Lr(e2, Uo, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.ObjectDetectorGraph"), rs(n2, "IMAGE:input_frame_gpu"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "DETECTIONS:detections"), n2.o(e2), hs(t2, n2), this.g.attachProtoVectorListener("detections", (t3, e3) => {
          for (const e4 of t3) t3 = Ts(e4), this.j.detections.push(Ho(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("detections", (t3) => {
          la(this, t3);
        }), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    qc.prototype.detectForVideo = qc.prototype.G, qc.prototype.detect = qc.prototype.F, qc.prototype.setOptions = qc.prototype.o, qc.createFromModelPath = async function(t2, e2) {
      return hc(qc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, qc.createFromModelBuffer = function(t2, e2) {
      return hc(qc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, qc.createFromOptions = function(t2, e2) {
      return hc(qc, t2, e2);
    };
    var $c = class {
      constructor(t2, e2, n2) {
        this.landmarks = t2, this.worldLandmarks = e2, this.segmentationMasks = n2;
      }
      close() {
        this.segmentationMasks?.forEach((t2) => {
          t2.close();
        });
      }
    };
    function Jc(t2) {
      t2.landmarks = [], t2.worldLandmarks = [], t2.segmentationMasks = void 0;
    }
    function Zc(t2) {
      try {
        const e2 = new $c(t2.landmarks, t2.worldLandmarks, t2.segmentationMasks);
        if (!t2.u) return e2;
        t2.u(e2);
      } finally {
        pa(t2);
      }
    }
    $c.prototype.close = $c.prototype.close;
    var Qc = class extends pc {
      constructor(t2, e2) {
        super(new cc(t2, e2), "image_in", "norm_rect", false), this.landmarks = [], this.worldLandmarks = [], this.outputSegmentationMasks = false, Tn(t2 = this.h = new Do(), 0, 1, e2 = new Hs()), this.A = new yo(), Tn(this.h, 0, 3, this.A), this.j = new mo(), Tn(this.h, 0, 2, this.j), Ln(this.j, 4, 1), Rn(this.j, 2, 0.5), Rn(this.A, 2, 0.5), Rn(this.h, 4, 0.5);
      }
      get baseOptions() {
        return _n(this.h, Hs, 1);
      }
      set baseOptions(t2) {
        Tn(this.h, 0, 1, t2);
      }
      o(t2) {
        return "numPoses" in t2 && Ln(this.j, 4, t2.numPoses ?? 1), "minPoseDetectionConfidence" in t2 && Rn(this.j, 2, t2.minPoseDetectionConfidence ?? 0.5), "minTrackingConfidence" in t2 && Rn(this.h, 4, t2.minTrackingConfidence ?? 0.5), "minPosePresenceConfidence" in t2 && Rn(this.A, 2, t2.minPosePresenceConfidence ?? 0.5), "outputSegmentationMasks" in t2 && (this.outputSegmentationMasks = t2.outputSegmentationMasks ?? false), this.l(t2);
      }
      F(t2, e2, n2) {
        const r2 = "function" != typeof e2 ? e2 : {};
        return this.u = "function" == typeof e2 ? e2 : n2, Jc(this), lc(this, t2, r2), Zc(this);
      }
      G(t2, e2, n2, r2) {
        const i2 = "function" != typeof n2 ? n2 : {};
        return this.u = "function" == typeof n2 ? n2 : r2, Jc(this), fc(this, t2, i2, e2), Zc(this);
      }
      m() {
        var t2 = new fs();
        us(t2, "image_in"), us(t2, "norm_rect"), ls(t2, "normalized_landmarks"), ls(t2, "world_landmarks"), ls(t2, "segmentation_masks");
        const e2 = new ts();
        Lr(e2, Bo, this.h);
        const n2 = new ss();
        In(n2, 2, "mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"), rs(n2, "IMAGE:image_in"), rs(n2, "NORM_RECT:norm_rect"), is(n2, "NORM_LANDMARKS:normalized_landmarks"), is(n2, "WORLD_LANDMARKS:world_landmarks"), n2.o(e2), hs(t2, n2), fa(this, t2), this.g.attachProtoVectorListener("normalized_landmarks", (t3, e3) => {
          this.landmarks = [];
          for (const e4 of t3) t3 = xs(e4), this.landmarks.push(Wo(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("normalized_landmarks", (t3) => {
          this.landmarks = [], la(this, t3);
        }), this.g.attachProtoVectorListener("world_landmarks", (t3, e3) => {
          this.worldLandmarks = [];
          for (const e4 of t3) t3 = bs(e4), this.worldLandmarks.push(zo(t3));
          la(this, e3);
        }), this.g.attachEmptyPacketListener("world_landmarks", (t3) => {
          this.worldLandmarks = [], la(this, t3);
        }), this.outputSegmentationMasks && (is(n2, "SEGMENTATION_MASK:segmentation_masks"), da(this, "segmentation_masks"), this.g.aa("segmentation_masks", (t3, e3) => {
          this.segmentationMasks = t3.map((t4) => dc(this, t4, true, !this.u)), la(this, e3);
        }), this.g.attachEmptyPacketListener("segmentation_masks", (t3) => {
          this.segmentationMasks = [], la(this, t3);
        })), t2 = t2.g(), this.setGraph(new Uint8Array(t2), true);
      }
    };
    Qc.prototype.detectForVideo = Qc.prototype.G, Qc.prototype.detect = Qc.prototype.F, Qc.prototype.setOptions = Qc.prototype.o, Qc.createFromModelPath = function(t2, e2) {
      return hc(Qc, t2, { baseOptions: { modelAssetPath: e2 } });
    }, Qc.createFromModelBuffer = function(t2, e2) {
      return hc(Qc, t2, { baseOptions: { modelAssetBuffer: e2 } });
    }, Qc.createFromOptions = function(t2, e2) {
      return hc(Qc, t2, e2);
    }, Qc.POSE_CONNECTIONS = Cc, exports2.DrawingUtils = Ya, exports2.FaceDetector = gc, exports2.FaceLandmarker = Sc, exports2.FilesetResolver = Qo, exports2.GestureRecognizer = Pc, exports2.HandLandmarker = Oc, exports2.HolisticLandmarker = Bc, exports2.ImageClassifier = Gc, exports2.ImageEmbedder = jc, exports2.ImageSegmenter = zc, exports2.ImageSegmenterResult = Vc, exports2.InteractiveSegmenter = Yc, exports2.InteractiveSegmenterResult = Kc, exports2.MPImage = rc, exports2.MPMask = Ua, exports2.ObjectDetector = qc, exports2.PoseLandmarker = Qc, exports2.TaskRunner = ga, exports2.VisionTaskRunner = pc;
  }
});

// src/main.js
var main_exports = {};
__export(main_exports, {
  default: () => HandVersePlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian3 = require("obsidian");

// src/view.js
var import_obsidian = require("obsidian");

// src/graph.js
var MODES = ["centralized", "decentralized", "distributed"];
var MODE_META = {
  centralized: {
    label: "\u4E2D\u67A2",
    en: "CENTRALIZED",
    desc: "\u4E00\u4E2A\u5FF5\u5934\u4EAE\u8D77\uFF0C\u6240\u6709\u5FF5\u5934\u88AB\u5B83\u7275\u52A8\u3002"
  },
  decentralized: {
    label: "\u7FA4\u843D",
    en: "DECENTRALIZED",
    desc: "\u60F3\u6CD5\u805A\u6210\u661F\u56E2\uFF0C\u5404\u81EA\u6709\u5F15\u529B\u4E2D\u5FC3\u3002"
  },
  distributed: {
    label: "\u661F\u4E91",
    en: "DISTRIBUTED",
    desc: "\u6CA1\u6709\u4E2D\u5FC3\uFF0C\u53EA\u6709\u5F7C\u6B64\u4E4B\u95F4\u7684\u7EBF\u3002"
  }
};
var SEED_FOLDER = "\u624B\u5B87\u5B99";
var MAX_TAGS = 5;
var MAX_TAGS_SCAN = 24;
var MAX_LINKS_PER_NOTE = 140;
var DEFAULT_MAX_NODES = 160;
var EXCERPT_TARGET = 82;
var EXCERPT_MAX = 90;
var EXCERPT_MIN = 60;
var GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
var TAU = Math.PI * 2;
var READ_BATCH = 32;
var MAX_RADIUS = 252;
function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}
function comparePath(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function hash32(input) {
  const str = String(input);
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function rand01(key) {
  let x = hash32(key);
  x ^= x >>> 16;
  x = Math.imul(x, 2146121005);
  x ^= x >>> 15;
  x = Math.imul(x, 2221713035);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
function normalizeVaultPath(input) {
  return String(input || "").replace(/\\/g, "/").trim();
}
function baseName(path, stripExtension = false) {
  const normalized = normalizeVaultPath(path);
  const slash = normalized.lastIndexOf("/");
  let name = slash >= 0 ? normalized.slice(slash + 1) : normalized;
  if (stripExtension) name = name.replace(/\.md$/i, "");
  return name;
}
function normKey(input) {
  return String(input || "").replace(/[\u00a0\u3000]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
}
function isSeedPath(path) {
  const normalized = normalizeVaultPath(path).toLowerCase();
  const folder = SEED_FOLDER.toLowerCase();
  return normalized === folder || normalized.startsWith(`${folder}/`);
}
function splitFrontmatter(raw) {
  const text = String(raw || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!text.startsWith("---\n")) return { data: {}, body: text };
  let from = 3;
  while (from < text.length) {
    const index = text.indexOf("\n---", from);
    if (index < 0) break;
    const lineEnd = text.indexOf("\n", index + 1);
    const line = text.slice(index + 1, lineEnd === -1 ? text.length : lineEnd);
    if (/^---[ \t]*$/.test(line)) {
      const yaml = text.slice(4, index);
      const body = lineEnd === -1 ? "" : text.slice(lineEnd + 1);
      return { data: parseYaml(yaml), body };
    }
    from = index + 4;
  }
  return { data: {}, body: text };
}
function parseYaml(source) {
  const data = {};
  const lines = String(source || "").split("\n");
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    i += 1;
    if (!line.trim() || /^\s*#/.test(line)) continue;
    const match = /^([^\s:#][^:]*?)\s*:\s*(.*)$/.exec(line);
    if (!match) continue;
    const key = match[1].trim();
    const rest = match[2].trim();
    if (!rest) {
      const items = [];
      while (i < lines.length) {
        const next = lines[i];
        if (!next.trim()) {
          i += 1;
          continue;
        }
        if (!/^[ \t]/.test(next)) break;
        const item = /^[ \t]*-[ \t]*(.*)$/.exec(next);
        if (item) items.push(stripQuotes(item[1].trim()));
        i += 1;
      }
      data[key] = items;
    } else {
      data[key] = parseScalarOrArray(rest);
    }
  }
  return data;
}
function parseScalarOrArray(text) {
  if (text.startsWith("[") && text.endsWith("]")) {
    return splitInlineArray(text.slice(1, -1)).map(stripQuotes);
  }
  return stripQuotes(text);
}
function splitInlineArray(inner) {
  const out = [];
  let current = "";
  let quote = "";
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (quote) {
      if (ch === quote) quote = "";
      else current += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ",") {
      out.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) out.push(current.trim());
  return out;
}
function stripQuotes(text) {
  let value = String(text == null ? "" : text).trim();
  if (value.length >= 2) {
    const first = value[0];
    const last = value[value.length - 1];
    if (first === '"' && last === '"' || first === "'" && last === "'") {
      value = value.slice(1, -1).trim();
    }
  }
  return value;
}
function scalarOf(value) {
  if (Array.isArray(value)) return scalarOf(value[0]);
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}
function parseCreated(value) {
  const text = scalarOf(value);
  if (!text) return 0;
  const stamp = Date.parse(text);
  return Number.isFinite(stamp) ? stamp : 0;
}
function parseSpace(value) {
  let list = value;
  if (typeof list === "string") {
    const text = list.trim();
    if (!text) return null;
    list = text.startsWith("[") && text.endsWith("]") ? splitInlineArray(text.slice(1, -1)) : text.split(/[\s,，]+/);
  }
  if (!Array.isArray(list) || list.length < 3) return null;
  const out = [];
  for (let i = 0; i < 3; i += 1) {
    const num2 = Number(String(list[i]).trim());
    if (!Number.isFinite(num2)) return null;
    out.push(num2);
  }
  return out;
}
function validSpace(space) {
  return Array.isArray(space) && space.length >= 3 && Number.isFinite(space[0]) && Number.isFinite(space[1]) && Number.isFinite(space[2]);
}
function normalizeTags(value) {
  const out = [];
  const push = (raw) => {
    if (typeof raw !== "string") return;
    let tag = raw.trim().replace(/^#+/, "").trim();
    tag = tag.replace(/[,，;；]+$/, "").trim();
    if (!tag) return;
    if (out.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return;
    out.push(tag);
  };
  if (Array.isArray(value)) {
    value.forEach(push);
  } else if (typeof value === "string") {
    const pieces = value.split(/[,，;；]+/);
    for (const piece of pieces) {
      const trimmed = piece.trim();
      if (!trimmed) continue;
      if (/\s/.test(trimmed)) trimmed.split(/\s+/).forEach(push);
      else push(trimmed);
    }
  }
  return out;
}
function stripCode(raw) {
  const lines = String(raw || "").split("\n");
  const out = [];
  let fence = "";
  for (const line of lines) {
    const match = /^[ \t]*(`{3,}|~{3,})/.exec(line);
    if (fence) {
      if (match && match[1][0] === fence[0] && match[1].length >= fence.length) fence = "";
      out.push(" ");
      continue;
    }
    if (match) {
      fence = match[1];
      out.push(" ");
      continue;
    }
    out.push(line.replace(/`[^`]*`/g, " "));
  }
  return out.join("\n");
}
var WIKILINK_RE = /(!?)\[\[([^\[\]\n]+?)\]\]/g;
function extractLinks(scanText) {
  const links = [];
  const lines = scanText.split("\n");
  for (const line of lines) {
    WIKILINK_RE.lastIndex = 0;
    let match;
    while (match = WIKILINK_RE.exec(line)) {
      if (match[1] === "!") continue;
      const inner = match[2];
      let target = inner;
      let alias = "";
      const pipe = inner.indexOf("|");
      if (pipe >= 0) {
        target = inner.slice(0, pipe);
        alias = inner.slice(pipe + 1);
      }
      const hash = target.indexOf("#");
      if (hash >= 0) target = target.slice(0, hash);
      target = target.trim();
      if (!target) continue;
      const rest = line.slice(match.index + match[0].length);
      const next = rest.indexOf("[[");
      const after = next >= 0 ? rest.slice(0, next) : rest;
      links.push({ target, alias: alias.trim(), after });
      if (links.length >= MAX_LINKS_PER_NOTE) return links;
    }
  }
  return links;
}
var INLINE_TAG_RE = /(^|[\s(（\[【<《"'“”，。、；：！？,.;:!?])#([\p{L}\p{N}_\-\/]+)/gu;
function extractInlineTags(scanText, limit = MAX_TAGS_SCAN) {
  const tags = [];
  const seen = /* @__PURE__ */ new Set();
  INLINE_TAG_RE.lastIndex = 0;
  let match;
  while (match = INLINE_TAG_RE.exec(scanText)) {
    const tag = match[2].replace(/\/+$/, "");
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= limit) break;
  }
  return tags;
}
function cleanRelation(raw) {
  let text = String(raw || "");
  const nextLink = text.indexOf("[[");
  if (nextLink >= 0) text = text.slice(0, nextLink);
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  text = text.replace(/`+/g, "");
  text = text.replace(/^[\s\-–—:：,，。.;；、|·•]+/, "");
  text = text.replace(/[\s\-–—:：,，。.;；、|·•]+$/, "");
  text = text.replace(/\s+/g, " ").trim();
  if (/^[\s\-–—:：,，。.;；、|·•]*$/.test(text)) return "";
  const chars = Array.from(text);
  return chars.length > 24 ? chars.slice(0, 24).join("").trim() : text;
}
function relationWeight(relation) {
  if (!relation || relation === ".") return 0;
  return relation.startsWith("\u5171\u4EAB #") ? 1 : 2;
}
function sharedTag(sourceTags, targetTags) {
  if (!sourceTags.length || !targetTags.length) return "";
  const target = new Set(targetTags.map((tag) => tag.toLowerCase()));
  for (const tag of sourceTags) {
    if (target.has(tag.toLowerCase())) return tag;
  }
  return "";
}
function relationFor(after, sourceTags, targetTags) {
  const text = cleanRelation(after);
  if (text) return text;
  const tag = sharedTag(sourceTags, targetTags);
  return tag ? `\u5171\u4EAB #${tag}` : ".";
}
function buildExcerpt(body) {
  let text = String(body || "").replace(/\r\n?/g, "\n");
  if (!text.trim()) return "";
  text = text.replace(/```[\s\S]*?```/g, " ");
  text = text.replace(/~~~[\s\S]*?~~~/g, " ");
  text = text.replace(/<!--[\s\S]*?-->/g, " ");
  text = text.replace(/^\s*#{1,6}[ \t]+.*$/gm, " ");
  text = text.replace(/^\s*([-*+][ \t]+|>[ \t]?|\d+[.)][ \t]+)/gm, " ");
  text = text.replace(/^\s*([-*_])(?:\s*\1){2,}\s*$/gm, " ");
  text = text.replace(/!\[\[[^\]]*\]\]/g, " ");
  text = text.replace(/\[\[([^\[\]]+?)\]\]/g, (match, inner) => {
    const pipe = inner.indexOf("|");
    if (pipe >= 0) return inner.slice(pipe + 1).trim();
    const hash = inner.indexOf("#");
    return (hash >= 0 ? inner.slice(0, hash) : inner).trim();
  });
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, " ");
  text = text.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  text = text.replace(/`+([^`]*)`+/g, "$1");
  text = text.replace(/[*_~]+/g, "");
  text = text.replace(/<\/?[A-Za-z][^>]*>/g, " ");
  text = text.replace(/\|/g, " ");
  text = text.replace(/\[\^[^\]]*\]/g, " ");
  text = text.replace(/\[[ xX]\]/g, " ");
  text = text.replace(/[ \t]*\n[ \t]*/g, " ");
  text = text.replace(/\s+/g, " ").trim();
  text = text.replace(/^[\s\-–—:：;；,，.。、·|]+/, "");
  text = text.replace(/[\s\-–—:：;；,，.。、·|]+$/, "");
  const chars = Array.from(text);
  if (chars.length <= EXCERPT_MAX) return text;
  let cut = 0;
  for (let i = EXCERPT_MAX - 2; i >= EXCERPT_MIN; i -= 1) {
    if (/[。！？!?；;…]/.test(chars[i - 1])) {
      cut = i;
      break;
    }
  }
  if (!cut) {
    for (let i = EXCERPT_MAX - 2; i >= EXCERPT_MIN; i -= 1) {
      if (/[，,、.]/.test(chars[i - 1])) {
        cut = i;
        break;
      }
    }
  }
  if (!cut) cut = EXCERPT_TARGET;
  const head = chars.slice(0, cut).join("").replace(/[\s\-–—:：;；,，.。、·|]+$/, "");
  return head ? `${head}\u2026` : `${chars.slice(0, EXCERPT_TARGET).join("")}\u2026`;
}
function buildLinkIndex(records) {
  const byPath = /* @__PURE__ */ new Map();
  const byNoExt = /* @__PURE__ */ new Map();
  const byBase = /* @__PURE__ */ new Map();
  for (const record of records) {
    const key = normKey(record.path);
    byPath.set(key, record.path);
    const noExt = key.replace(/\.md$/, "");
    byNoExt.set(noExt, record.path);
    const base = noExt.slice(noExt.lastIndexOf("/") + 1);
    if (!base) continue;
    const list = byBase.get(base);
    if (list) list.push(record.path);
    else byBase.set(base, [record.path]);
  }
  return { byPath, byNoExt, byBase };
}
function dirOf(path) {
  const normalized = normalizeVaultPath(path);
  const slash = normalized.lastIndexOf("/");
  return slash >= 0 ? normalized.slice(0, slash) : "";
}
function pickClosest(candidates, sourcePath) {
  const sourceDir = dirOf(sourcePath);
  const sorted = candidates.slice().sort((a, b) => {
    const sameA = dirOf(a) === sourceDir ? 0 : 1;
    const sameB = dirOf(b) === sourceDir ? 0 : 1;
    if (sameA !== sameB) return sameA - sameB;
    if (a.length !== b.length) return a.length - b.length;
    return comparePath(a, b);
  });
  return sorted[0] || null;
}
function matchByIndex(target, sourcePath, index) {
  const key = normKey(target).replace(/^\.\//, "").replace(/^\/+/, "");
  if (!key) return null;
  if (index.byPath.has(key)) return index.byPath.get(key);
  const noExt = key.replace(/\.md$/, "");
  if (index.byNoExt.has(noExt)) return index.byNoExt.get(noExt);
  const base = noExt.slice(noExt.lastIndexOf("/") + 1);
  const candidates = index.byBase.get(base);
  if (!candidates || !candidates.length) return null;
  if (candidates.length === 1) return candidates[0];
  const suffix = `/${noExt}.md`;
  const suffixHits = candidates.filter((path) => normKey(path).endsWith(suffix));
  if (suffixHits.length === 1) return suffixHits[0];
  if (suffixHits.length > 1) return pickClosest(suffixHits, sourcePath);
  return pickClosest(candidates, sourcePath);
}
function resolveLink(app, target, sourcePath, index) {
  const clean = String(target || "").replace(/[\u00a0\u3000]/g, " ").trim();
  if (!clean) return null;
  const metadata = app && app.metadataCache;
  if (metadata && typeof metadata.getFirstLinkpathDest === "function") {
    const attempts = [clean];
    if (/\.md$/i.test(clean)) attempts.push(clean.replace(/\.md$/i, ""));
    for (const attempt of attempts) {
      try {
        const file = metadata.getFirstLinkpathDest(attempt, sourcePath);
        if (file && typeof file.path === "string") {
          const known = index.byPath.get(normKey(normalizeVaultPath(file.path)));
          if (known) return known;
        }
      } catch (error) {
      }
    }
  }
  return matchByIndex(clean, sourcePath, index);
}
async function readRecord(vault, file) {
  const path = normalizeVaultPath(file && file.path);
  let raw = "";
  try {
    if (typeof vault.cachedRead === "function") raw = await vault.cachedRead(file);
    else if (typeof vault.read === "function") raw = await vault.read(file);
  } catch (error) {
    raw = "";
  }
  if (typeof raw !== "string") raw = "";
  const parsed = splitFrontmatter(raw);
  const data = parsed.data || {};
  const body = parsed.body || "";
  const scan = stripCode(body);
  const fileStem = baseName(path, true);
  let title = scalarOf(data.title) || fileStem || path;
  if (title.length > 120) title = `${Array.from(title).slice(0, 120).join("")}\u2026`;
  let category = scalarOf(data.category).replace(/^#+/, "").trim();
  if (!category) {
    const slash = path.indexOf("/");
    category = slash > 0 ? path.slice(0, slash) : "\u672A\u5206\u7C7B";
  }
  if (!category) category = "\u672A\u5206\u7C7B";
  if (category.length > 24) category = Array.from(category).slice(0, 24).join("");
  const tags = normalizeTags(data.tags);
  for (const tag of extractInlineTags(scan)) {
    if (tags.length >= MAX_TAGS) break;
    if (tags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) continue;
    tags.push(tag);
  }
  const stat = file && file.stat ? file.stat : null;
  const mtime = stat && Number.isFinite(stat.mtime) ? stat.mtime : 0;
  const created = parseCreated(data.created);
  return {
    path,
    title: title.trim() || path,
    category,
    tags: tags.slice(0, MAX_TAGS),
    space: parseSpace(data.space),
    excerpt: buildExcerpt(body),
    links: extractLinks(scan),
    created: created || mtime,
    mtime
  };
}
function emptyGraph() {
  return { nodes: [], links: [], totalNotes: 0, truncated: false };
}
async function buildGraph(app, options = {}) {
  const vault = app && app.vault;
  if (!vault || typeof vault.getMarkdownFiles !== "function") return emptyGraph();
  const opts = options && typeof options === "object" ? options : {};
  const requested = opts.maxNodes == null || opts.maxNodes === "" ? NaN : Number(opts.maxNodes);
  const limit = Number.isFinite(requested) && requested >= 0 ? Math.floor(requested) : DEFAULT_MAX_NODES;
  let files = [];
  try {
    files = vault.getMarkdownFiles() || [];
  } catch (error) {
    files = [];
  }
  files = files.filter((file) => file && typeof file.path === "string" && /\.md$/i.test(file.path));
  files.sort((a, b) => comparePath(normalizeVaultPath(a.path), normalizeVaultPath(b.path)));
  const totalNotes = files.length;
  if (!totalNotes) return emptyGraph();
  const records = [];
  for (let i = 0; i < files.length; i += READ_BATCH) {
    const batch = files.slice(i, i + READ_BATCH);
    const chunk = await Promise.all(batch.map((file) => readRecord(vault, file)));
    for (const record of chunk) records.push(record);
  }
  const index = buildLinkIndex(records);
  const byPath = new Map(records.map((record) => [record.path, record]));
  const edgeMap = /* @__PURE__ */ new Map();
  const directedSeen = /* @__PURE__ */ new Set();
  const incomingCount = new Map(records.map((record) => [record.path, 0]));
  const outgoingCount = new Map(records.map((record) => [record.path, 0]));
  for (const record of records) {
    for (const link of record.links) {
      const targetPath = resolveLink(app, link.target, record.path, index);
      if (!targetPath || targetPath === record.path) continue;
      const targetRecord = byPath.get(targetPath);
      if (!targetRecord) continue;
      const directedKey = `${record.path}\0${targetPath}`;
      const firstSighting = !directedSeen.has(directedKey);
      if (firstSighting) {
        directedSeen.add(directedKey);
        outgoingCount.set(record.path, (outgoingCount.get(record.path) || 0) + 1);
        incomingCount.set(targetPath, (incomingCount.get(targetPath) || 0) + 1);
      }
      const source = record.path < targetPath ? record.path : targetPath;
      const target = record.path < targetPath ? targetPath : record.path;
      const edgeKey = `${source}\0${target}`;
      let edge = edgeMap.get(edgeKey);
      if (!edge) {
        edge = { source, target, count: 0, relation: "." };
        edgeMap.set(edgeKey, edge);
      }
      if (firstSighting) edge.count += 1;
      const relation = relationFor(link.after, record.tags, targetRecord.tags);
      if (relationWeight(relation) > relationWeight(edge.relation)) edge.relation = relation;
    }
  }
  const globalDegree = new Map(records.map((record) => [record.path, 0]));
  for (const edge of edgeMap.values()) {
    globalDegree.set(edge.source, (globalDegree.get(edge.source) || 0) + 1);
    globalDegree.set(edge.target, (globalDegree.get(edge.target) || 0) + 1);
  }
  const ranked = (a, b) => {
    const da = globalDegree.get(a.path) || 0;
    const db = globalDegree.get(b.path) || 0;
    if (db !== da) return db - da;
    if (b.created !== a.created) return b.created - a.created;
    return comparePath(a.path, b.path);
  };
  const seedRecords = [];
  const otherRecords = [];
  for (const record of records) {
    if (isSeedPath(record.path)) seedRecords.push(record);
    else otherRecords.push(record);
  }
  seedRecords.sort(ranked);
  otherRecords.sort(ranked);
  let selected;
  if (limit <= 0) {
    selected = [];
  } else if (seedRecords.length >= limit) {
    selected = seedRecords.slice(0, limit);
  } else {
    selected = seedRecords.concat(otherRecords.slice(0, limit - seedRecords.length));
  }
  const keep = new Set(selected.map((record) => record.path));
  const visibleDegree = new Map(selected.map((record) => [record.path, 0]));
  const links = [];
  for (const edge of edgeMap.values()) {
    if (!keep.has(edge.source) || !keep.has(edge.target)) continue;
    links.push({ ...edge, label: edge.relation });
    visibleDegree.set(edge.source, (visibleDegree.get(edge.source) || 0) + 1);
    visibleDegree.set(edge.target, (visibleDegree.get(edge.target) || 0) + 1);
  }
  links.sort((a, b) => comparePath(a.source, b.source) || comparePath(a.target, b.target));
  const nodes = selected.map((record) => ({
    id: record.path,
    path: record.path,
    title: record.title,
    category: record.category,
    tags: record.tags.slice(0, MAX_TAGS),
    excerpt: record.excerpt,
    mtime: record.mtime,
    inCount: incomingCount.get(record.path) || 0,
    outCount: outgoingCount.get(record.path) || 0,
    isOrphan: (globalDegree.get(record.path) || 0) === 0,
    degree: visibleDegree.get(record.path) || 0,
    space: validSpace(record.space) ? record.space.slice(0, 3) : null
  }));
  return {
    nodes,
    links,
    totalNotes,
    truncated: nodes.length < totalNotes
  };
}
function nodeIdOf(value) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && typeof value.id === "string") return value.id;
  return null;
}
function normalizeEdges(links, ids) {
  const out = [];
  if (!Array.isArray(links)) return out;
  const seen = /* @__PURE__ */ new Set();
  for (const link of links) {
    if (!link) continue;
    const a = nodeIdOf(link.source);
    const b = nodeIdOf(link.target);
    if (!a || !b || a === b) continue;
    if (!ids.has(a) || !ids.has(b)) continue;
    const key = a < b ? `${a}\0${b}` : `${b}\0${a}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push([a, b]);
  }
  return out;
}
function fitRadius(map, maxRadius) {
  let farthest = 0;
  for (const point of map.values()) {
    const radius = Math.hypot(point[0], point[1], point[2]);
    if (Number.isFinite(radius) && radius > farthest) farthest = radius;
  }
  if (!Number.isFinite(farthest) || farthest <= maxRadius || farthest <= 0) return;
  const scale = maxRadius / farthest;
  for (const point of map.values()) {
    point[0] *= scale;
    point[1] *= scale;
    point[2] *= scale;
  }
}
function round2(value) {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round(value * 100) / 100;
  return Object.is(rounded, -0) ? 0 : rounded;
}
function toPositionObject(nodes, map) {
  const result = {};
  for (const node of nodes) {
    const point = map.get(node.id) || [0, 0, 0];
    result[node.id] = {
      x: round2(point[0]),
      y: round2(point[1]),
      z: round2(point[2])
    };
  }
  return result;
}
function layoutCentralized(nodes) {
  const map = /* @__PURE__ */ new Map();
  const ordered = nodes.slice().sort((a, b) => {
    const da = Number(a.degree) || 0;
    const db = Number(b.degree) || 0;
    if (db !== da) return db - da;
    return comparePath(String(a.id), String(b.id));
  });
  const hub = ordered[0];
  if (!hub) return map;
  map.set(hub.id, [0, 0, 0]);
  const rest = ordered.slice(1);
  if (!rest.length) return map;
  const total = rest.length;
  for (let i = 0; i < total; i += 1) {
    const node = rest[i];
    const y = 1 - 2 * ((i + 0.5) / total);
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * GOLDEN_ANGLE + 0.35;
    const radius = 138 + 92 * rand01(`${node.id}|cr`);
    map.set(node.id, [
      Math.cos(theta) * ring * radius,
      y * radius * 1.08,
      Math.sin(theta) * ring * radius
    ]);
  }
  return map;
}
function orbitRadiusFor(count) {
  return clamp(36 + Math.sqrt(Math.max(0, count - 1)) * 12, 36, 76);
}
function layoutDecentralized(nodes) {
  const map = /* @__PURE__ */ new Map();
  const groups = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    const category = node.category || "\u672A\u5206\u7C7B";
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(node);
  }
  const categories = Array.from(groups.keys()).sort((a, b) => {
    const delta = groups.get(b).length - groups.get(a).length;
    return delta !== 0 ? delta : comparePath(String(a), String(b));
  });
  const slots = Math.min(8, categories.length);
  const slotCategories = categories.slice(0, slots);
  const categorySlot = /* @__PURE__ */ new Map();
  slotCategories.forEach((category, i) => categorySlot.set(category, i));
  for (let i = slots; i < categories.length; i += 1) {
    categorySlot.set(categories[i], i % slots);
  }
  const buckets = slotCategories.map(() => []);
  for (const node of nodes) {
    const category = node.category || "\u672A\u5206\u7C7B";
    const slot = categorySlot.get(category);
    buckets[slot === void 0 ? 0 : slot].push(node);
  }
  for (let i = 0; i < slotCategories.length; i += 1) {
    const bucket = buckets[i].slice().sort((a, b) => comparePath(String(a.id), String(b.id)));
    const count = bucket.length;
    if (!count) continue;
    let cx;
    let cy;
    let cz;
    if (slotCategories.length === 1) {
      const theta = GOLDEN_ANGLE + 0.5;
      cx = Math.cos(theta) * 168;
      cy = 0;
      cz = Math.sin(theta) * 168;
    } else {
      const v = 1 - 2 * ((i + 0.5) / slotCategories.length);
      const ring = Math.sqrt(Math.max(0, 1 - v * v));
      const theta = i * GOLDEN_ANGLE + 0.65;
      cx = Math.cos(theta) * ring * 170;
      cy = v * 112;
      cz = Math.sin(theta) * ring * 170;
    }
    const orbit = orbitRadiusFor(count);
    const phase = rand01(`cluster|${slotCategories[i]}`) * TAU;
    for (let j = 0; j < count; j += 1) {
      const node = bucket[j];
      const y = count === 1 ? 0 : 1 - 2 * ((j + 0.5) / count);
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = phase + j * GOLDEN_ANGLE;
      const radius = orbit * (0.62 + 0.38 * rand01(`${node.id}|dr`));
      map.set(node.id, [
        cx + ring * Math.cos(theta) * radius,
        cy + y * radius * 0.85,
        cz + ring * Math.sin(theta) * radius
      ]);
    }
  }
  return map;
}
function layoutDistributed(nodes, edges) {
  const map = /* @__PURE__ */ new Map();
  const ordered = nodes.slice().sort((a, b) => comparePath(String(a.id), String(b.id)));
  const anchored = [];
  for (const node of ordered) {
    if (validSpace(node.space)) anchored.push(node);
  }
  let transform = null;
  if (anchored.length) {
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (const node of anchored) {
      const space = node.space;
      cx += space[0];
      cy += space[1];
      cz += space[2];
    }
    cx /= anchored.length;
    cy /= anchored.length;
    cz /= anchored.length;
    let farthest = 0;
    for (const node of anchored) {
      const space = node.space;
      farthest = Math.max(
        farthest,
        Math.hypot(space[0] - cx, space[1] - cy, space[2] - cz)
      );
    }
    if (Number.isFinite(farthest) && farthest > 1e-4) {
      transform = { center: [cx, cy, cz], scale: 196 / farthest };
    }
  }
  const free = [];
  for (const node of ordered) {
    if (transform && validSpace(node.space)) {
      const space = node.space;
      const center = transform.center;
      map.set(node.id, [
        (space[0] - center[0]) * transform.scale,
        (space[1] - center[1]) * transform.scale,
        (space[2] - center[2]) * transform.scale
      ]);
    } else {
      free.push(node);
    }
  }
  for (let i = 0; i < free.length; i += 1) {
    const node = free[i];
    const v = free.length === 1 ? 0.35 : 1 - 2 * ((i + 0.5) / free.length);
    const ring = Math.sqrt(Math.max(0, 1 - v * v));
    const theta = i * GOLDEN_ANGLE + 0.95;
    const radius = 172 + rand01(`${node.id}|sp`) * 34;
    map.set(node.id, [
      ring * Math.cos(theta) * radius,
      v * radius * 0.88,
      ring * Math.sin(theta) * radius
    ]);
  }
  const initial = /* @__PURE__ */ new Map();
  for (const [id, point] of map) initial.set(id, [point[0], point[1], point[2]]);
  const relaxed = /* @__PURE__ */ new Map();
  for (const [id, point] of initial) relaxed.set(id, [point[0], point[1], point[2]]);
  const anchorIds = new Set(anchored.map((node) => node.id));
  const ITERATIONS = 12;
  const REST_LENGTH = 95;
  const STIFFNESS = 0.02;
  for (let iter = 0; iter < ITERATIONS; iter += 1) {
    const force = /* @__PURE__ */ new Map();
    for (const node of ordered) force.set(node.id, [0, 0, 0]);
    for (const [a, b] of edges) {
      const pa = relaxed.get(a);
      const pb = relaxed.get(b);
      if (!pa || !pb) continue;
      let dx = pb[0] - pa[0];
      let dy = pb[1] - pa[1];
      let dz = pb[2] - pa[2];
      let distance2 = Math.hypot(dx, dy, dz);
      if (distance2 < 1e-4) {
        dx = (rand01(`${a}|>${b}`) - 0.5) * 0.5 + 0.5;
        dy = (rand01(`${b}|<${a}`) - 0.5) * 0.5;
        dz = (rand01(`${a}|^${b}`) - 0.5) * 0.5;
        distance2 = Math.hypot(dx, dy, dz) || 1;
      }
      const pull = (distance2 - REST_LENGTH) / distance2 * STIFFNESS;
      const fa = force.get(a);
      const fb = force.get(b);
      fa[0] += dx * pull;
      fa[1] += dy * pull;
      fa[2] += dz * pull;
      fb[0] -= dx * pull;
      fb[1] -= dy * pull;
      fb[2] -= dz * pull;
    }
    for (const node of ordered) {
      const point = relaxed.get(node.id);
      const applied = force.get(node.id);
      const mobility = anchorIds.has(node.id) ? 0.3 : 0.55;
      point[0] += (applied[0] - point[0] * 22e-4) * mobility;
      point[1] += (applied[1] - point[1] * 22e-4) * mobility;
      point[2] += (applied[2] - point[2] * 22e-4) * mobility;
    }
  }
  for (const node of ordered) {
    const before = initial.get(node.id);
    const after = relaxed.get(node.id);
    if (!before || !after) continue;
    const weight = anchorIds.has(node.id) ? 0.34 : 0.55;
    map.set(node.id, [
      before[0] + (after[0] - before[0]) * weight,
      before[1] + (after[1] - before[1]) * weight,
      before[2] + (after[2] - before[2]) * weight
    ]);
  }
  return map;
}
function computeLayout(nodes, links, mode) {
  const list = Array.isArray(nodes) ? nodes.filter((node) => node && typeof node.id === "string" && node.id) : [];
  if (!list.length) return {};
  const ids = new Set(list.map((node) => node.id));
  const normalizedMode = typeof mode === "string" ? mode.toLowerCase() : "";
  const chosen = MODES.includes(normalizedMode) ? normalizedMode : "centralized";
  const edges = normalizeEdges(links, ids);
  let map;
  if (chosen === "decentralized") map = layoutDecentralized(list);
  else if (chosen === "distributed") map = layoutDistributed(list, edges);
  else map = layoutCentralized(list);
  fitRadius(map, MAX_RADIUS);
  return toPositionObject(list, map);
}

// src/tracker.js
var import_vision_bundle = __toESM(require_vision_bundle());
var CDN_WASM_BASE = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm";
var CDN_MODEL_PATH = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
var GESTURES = Object.freeze(["point", "pinch", "open", "peace", "hand"]);
var PINCH_ENTER = 0.34;
var PINCH_RELEASE = 0.48;
var WRIST = 0;
var MIDDLE_MCP = 9;
var THUMB_TIP = 4;
var INDEX_TIP = 8;
var FINGERS = Object.freeze([
  { name: "index", mcp: 5, pip: 6, tip: 8 },
  { name: "middle", mcp: 9, pip: 10, tip: 12 },
  { name: "ring", mcp: 13, pip: 14, tip: 16 },
  { name: "pinky", mcp: 17, pip: 18, tip: 20 }
]);
var TARGET_FPS_GPU = 30;
var TARGET_FPS_CPU = 24;
var DEFAULT_STAGE_TIMEOUT = 2e4;
var SMOOTH_ALPHA = 0.62;
var GESTURE_STABLE_FRAMES = 3;
function nowMs() {
  try {
    if (typeof performance !== "undefined" && performance && typeof performance.now === "function") {
      return performance.now();
    }
  } catch (err) {
  }
  return Date.now();
}
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function clamp01(v) {
  if (!(v > 0)) return 0;
  if (v > 1) return 1;
  return v;
}
function normalizeBase(value) {
  if (value === null || value === void 0) return "";
  let text = "";
  try {
    text = typeof value === "string" ? value : String(value);
  } catch (err) {
    return "";
  }
  text = text.trim();
  if (!text) return "";
  return text.replace(/\/+$/, "");
}
function toUint8Array(value) {
  if (!value) return null;
  if (typeof Uint8Array !== "undefined" && value instanceof Uint8Array) return value;
  try {
    if (typeof ArrayBuffer !== "undefined") {
      if (value instanceof ArrayBuffer) return new Uint8Array(value);
      if (ArrayBuffer.isView && ArrayBuffer.isView(value)) {
        return new Uint8Array(value.buffer, value.byteOffset || 0, value.byteLength);
      }
    }
  } catch (err) {
    return null;
  }
  return null;
}
function requestFrame(cb) {
  try {
    if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      return window.requestAnimationFrame(cb);
    }
  } catch (err) {
  }
  return setTimeout(() => cb(nowMs()), 16);
}
function cancelFrame(id) {
  if (!id) return;
  try {
    if (typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function") {
      window.cancelAnimationFrame(id);
      return;
    }
  } catch (err) {
  }
  try {
    clearTimeout(id);
  } catch (err) {
  }
}
function stopStream(stream) {
  if (!stream || typeof stream.getTracks !== "function") return;
  try {
    const tracks = stream.getTracks();
    for (let i = 0; i < tracks.length; i++) {
      try {
        tracks[i].stop();
      } catch (err) {
      }
    }
  } catch (err) {
  }
}
function distance(a, b, aspect) {
  if (!a || !b) return 0;
  const ax = aspect && aspect > 0 ? aspect : 1;
  const dx = (a.x - b.x) * ax;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}
function angleAt(a, b, c, aspect) {
  if (!a || !b || !c) return 0;
  const ax = aspect && aspect > 0 ? aspect : 1;
  const v1x = (a.x - b.x) * ax;
  const v1y = a.y - b.y;
  const v2x = (c.x - b.x) * ax;
  const v2y = c.y - b.y;
  const n1 = Math.sqrt(v1x * v1x + v1y * v1y);
  const n2 = Math.sqrt(v2x * v2x + v2y * v2y);
  if (!(n1 > 1e-9) || !(n2 > 1e-9)) return 0;
  let cos = (v1x * v2x + v1y * v2y) / (n1 * n2);
  if (cos > 1) cos = 1;
  if (cos < -1) cos = -1;
  return Math.acos(cos) * 180 / Math.PI;
}
function withTimeout(promise, ms, label) {
  let timedOut = false;
  let timer = 0;
  const limit = new Promise((resolve, reject) => {
    timer = setTimeout(() => {
      timedOut = true;
      reject(new Error(`${label}\u8D85\u65F6\uFF08${Math.round(ms / 1e3)} \u79D2\u6CA1\u6709\u54CD\u5E94\uFF09`));
    }, ms);
  });
  promise.then(
    (value) => {
      if (timedOut && value && typeof value.close === "function") {
        try {
          value.close();
        } catch (err) {
        }
      }
    },
    () => {
    }
  );
  return Promise.race([promise, limit]).finally(() => {
    try {
      clearTimeout(timer);
    } catch (err) {
    }
  });
}
function describeCameraError(err) {
  const name = err && err.name || "";
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
    case "SecurityError":
      return {
        code: "permission-denied",
        message: "\u6444\u50CF\u5934\u6743\u9650\u88AB\u62D2\u7EDD\u4E86\u3002\u8BF7\u5230\u7CFB\u7EDF\u300C\u8BBE\u7F6E \u2192 \u9690\u79C1 \u2192 \u76F8\u673A\u300D\u91CC\u5141\u8BB8 Obsidian\uFF0C\u7136\u540E\u91CD\u65B0\u70B9\u5F00\u6444\u50CF\u5934\u3002"
      };
    case "NotFoundError":
    case "DevicesNotFoundError":
      return {
        code: "no-camera",
        message: "\u672A\u68C0\u6D4B\u5230\u53EF\u7528\u6444\u50CF\u5934\u3002\u53EF\u4EE5\u7528\u9F20\u6807\u548C\u952E\u76D8\u64CD\u4F5C\u661F\u56FE\uFF0C\u63A5\u597D\u6444\u50CF\u5934\u540E\u518D\u8BD5\u3002"
      };
    case "NotReadableError":
    case "TrackStartError":
      return {
        code: "camera-busy",
        message: "\u6444\u50CF\u5934\u88AB\u522B\u7684\u7A0B\u5E8F\u5360\u7528\u4E86\uFF08\u4F1A\u8BAE\u8F6F\u4EF6\u3001\u76F8\u673A\u5E94\u7528\u7B49\uFF09\u3002\u5173\u6389\u90A3\u4E2A\u7A0B\u5E8F\uFF0C\u518D\u70B9\u4E00\u6B21\u6444\u50CF\u5934\u3002"
      };
    case "OverconstrainedError":
    case "ConstraintNotSatisfiedError":
      return {
        code: "constraint",
        message: "\u8FD9\u4E2A\u6444\u50CF\u5934\u4E0D\u652F\u6301\u672C\u6B21\u8BF7\u6C42\u7684\u5206\u8FA8\u7387\u6216\u5E27\u7387\u3002\u5DF2\u5C1D\u8BD5\u7528\u9ED8\u8BA4\u53C2\u6570\u91CD\u5F00\u3002"
      };
    case "NotSupportedError":
      return {
        code: "unsupported",
        message: "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u6444\u50CF\u5934\u91C7\u96C6\u3002\u8BF7\u4F7F\u7528\u684C\u9762\u7248 Obsidian\uFF0C\u5E76\u786E\u8BA4\u7CFB\u7EDF\u91CC\u6709\u53EF\u7528\u6444\u50CF\u5934\u3002"
      };
    case "AbortError":
      return { code: "aborted", message: "\u6444\u50CF\u5934\u542F\u52A8\u88AB\u6253\u65AD\u4E86\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u3002" };
    case "TypeError":
      return {
        code: "bad-constraints",
        message: "\u6444\u50CF\u5934\u53C2\u6570\u4E0D\u88AB\u63A5\u53D7\uFF08\u53EF\u80FD\u662F\u8BBE\u5907 ID \u5DF2\u5931\u6548\uFF09\u3002\u8BF7\u7528\u300C\u5207\u6362\u955C\u5934\u300D\u91CD\u65B0\u9009\u4E00\u4E2A\u3002"
      };
    default: {
      const raw = String(err && err.message || err || "").trim();
      return {
        code: "camera-failed",
        message: `\u6444\u50CF\u5934\u6CA1\u80FD\u542F\u52A8${name ? `\uFF08${name}\uFF09` : ""}\u3002\u8BF7\u68C0\u67E5\u8BBE\u5907\u8FDE\u63A5\u4E0E\u7CFB\u7EDF\u6743\u9650\u540E\u91CD\u8BD5\u3002${raw && raw.length < 80 ? ` \u7EC6\u8282\uFF1A${raw}` : ""}`
      };
    }
  }
}
function describeModelError(err) {
  const raw = String(err && err.message || err || "\u672A\u77E5\u9519\u8BEF").trim();
  if (/超时/.test(raw)) return raw;
  if (/Failed to fetch model/i.test(raw)) return "\u6A21\u578B\u6587\u4EF6\u8BFB\u4E0D\u5230\uFF08MediaPipe fetch model \u5931\u8D25\uFF09";
  if (/Failed to fetch|NetworkError|Load failed/i.test(raw))
    return "\u8D44\u6E90\u8BFB\u4E0D\u5230\uFF08wasm \u76EE\u5F55 URL \u6216\u6A21\u578B URL \u4E0D\u53EF\u8BBF\u95EE\uFF09";
  if (/ModuleFactory not set|wasm|WebAssembly/i.test(raw)) return "wasm \u63A8\u7406\u5F15\u64CE\u6CA1\u6709\u52A0\u8F7D\u6210\u529F";
  if (/WebGL|GPU/i.test(raw)) return "\u8FD9\u53F0\u673A\u5668\u7684 GPU / WebGL \u4E0D\u53EF\u7528";
  if (/Aborted|abort/i.test(raw)) return "\u52A0\u8F7D\u88AB\u4E2D\u65AD";
  return raw.length > 140 ? `${raw.slice(0, 140)}\u2026` : raw;
}
var MODEL_FAIL_MESSAGE = "\u624B\u90E8\u6A21\u578B\u6CA1\u80FD\u52A0\u8F7D\uFF1A\u672C\u5730\u8D44\u6E90\u4E0D\u53EF\u7528\uFF0C\u5728\u7EBF\u515C\u5E95\u4E5F\u6CA1\u6210\u529F\u3002\u8BF7\u786E\u8BA4 assets/mediapipe/wasm \u4E0E assets/models/hand_landmarker.task \u90FD\u5728\u63D2\u4EF6\u76EE\u5F55\u91CC\uFF0C\u7136\u540E\u91CD\u8BD5\u3002\u6444\u50CF\u5934\u955C\u50CF\u4ECD\u53EF\u5355\u72EC\u5F00\u542F\u3002";
var HandTracker = class {
  constructor(options = {}) {
    const opts = options && typeof options === "object" ? options : {};
    this.video = opts.video || null;
    this.wasmBase = normalizeBase(opts.wasmBase);
    this.modelPath = opts.modelPath ? normalizeBase(opts.modelPath) : "";
    this.cdnWasmBase = opts.cdnWasmBase === void 0 ? CDN_WASM_BASE : normalizeBase(opts.cdnWasmBase);
    this.cdnModelPath = opts.cdnModelPath === void 0 ? CDN_MODEL_PATH : opts.cdnModelPath ? normalizeBase(opts.cdnModelPath) : "";
    this.onStatus = typeof opts.onStatus === "function" ? opts.onStatus : null;
    this.onFrame = typeof opts.onFrame === "function" ? opts.onFrame : null;
    this.readModelBytes = typeof opts.readModelBytes === "function" ? opts.readModelBytes : null;
    this.stageTimeoutMs = Number(opts.stageTimeoutMs) > 0 ? Number(opts.stageTimeoutMs) : DEFAULT_STAGE_TIMEOUT;
    this._landmarker = null;
    this._initPromise = null;
    this._modelFailed = false;
    this._modelStage = "";
    this._modelLabel = "";
    this._modelDelegate = "";
    this._modelLocal = false;
    this._localBytes = null;
    this._stream = null;
    this._deviceId = "";
    this._starting = false;
    this._cameraLive = false;
    this._onTrackEnded = () => this._handleTrackEnded();
    this._raf = 0;
    this._boundTick = null;
    this._running = false;
    this._interval = 1e3 / TARGET_FPS_GPU;
    this._lastDetectAt = 0;
    this._lastVideoTime = -1;
    this._lastTs = 0;
    this._detectErrors = 0;
    this._frameTimes = [];
    this._lastFrame = null;
    this._pinched = false;
    this._pinchStrength = 0;
    this._gesture = "hand";
    this._gestureCand = "hand";
    this._gestureCount = 0;
    this._framesWithHand = 0;
    this._smooth = null;
    this._point = { x: 0.5, y: 0.5 };
    this._lastActiveAt = 0;
    this._generation = 0;
    this._disposed = false;
    this._readyForGen = 0;
    this._readyDegraded = false;
    this._lastStatusKey = "";
    this._status = null;
  }
  /* ---------------------------- 对外只读 ---------------------------- */
  get running() {
    return this._running;
  }
  get modelReady() {
    return !!this._landmarker;
  }
  /** 最近一次 onStatus 内容（调试 / view 首屏对齐用）。 */
  get status() {
    return this._status;
  }
  /* ---------------------------- 状态上报 ---------------------------- */
  _emitStatus(phase, message, detail) {
    const payload = {
      phase,
      message: String(message || ""),
      detail: detail && typeof detail === "object" ? detail : {}
    };
    const key = `${payload.phase}|${payload.message}`;
    if (key === this._lastStatusKey) return;
    this._lastStatusKey = key;
    this._status = payload;
    const fn = this.onStatus;
    if (typeof fn !== "function") return;
    try {
      fn(payload);
    } catch (err) {
    }
  }
  _emitFrame(frame) {
    this._lastFrame = frame;
    const fn = this.onFrame;
    if (typeof fn !== "function") return;
    try {
      fn(frame);
    } catch (err) {
    }
  }
  _emitIdleFrame() {
    this._emitFrame({
      active: false,
      pointerActive: false,
      nx: this._point.x,
      ny: this._point.y,
      pinch: false,
      pinchStrength: 0,
      gesture: "hand",
      handedness: "",
      landmarks: [],
      hands: [],
      fist: false,
      fistHand: null,
      fps: 0,
      at: Date.now()
    });
  }
  /* ---------------------------- 模型加载 ---------------------------- */
  _stages() {
    const stages = [];
    const localWasm = this.wasmBase;
    const localModel = this.modelPath || this._localBytes;
    if (localWasm && localModel) {
      stages.push({
        id: "local-gpu",
        label: "\u672C\u5730 GPU",
        local: true,
        delegate: "GPU",
        wasmBase: localWasm,
        bytes: this._localBytes,
        modelPath: this.modelPath,
        loadingMessage: "\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u624B\u90E8\u6A21\u578B\uFF08GPU\uFF09\u2026"
      });
      stages.push({
        id: "local-cpu",
        label: "\u672C\u5730 CPU",
        local: true,
        delegate: "CPU",
        wasmBase: localWasm,
        bytes: this._localBytes,
        modelPath: this.modelPath,
        loadingMessage: "\u672C\u5730 GPU \u4E0D\u53EF\u7528\uFF0C\u6539\u7528 CPU \u52A0\u8F7D\u2026"
      });
    }
    if (this.cdnWasmBase && this.cdnModelPath) {
      stages.push({
        id: "cdn-gpu",
        label: "\u5728\u7EBF GPU",
        local: false,
        delegate: "GPU",
        wasmBase: this.cdnWasmBase,
        bytes: null,
        modelPath: this.cdnModelPath,
        loadingMessage: "\u672C\u5730\u8D44\u6E90\u4E0D\u53EF\u7528\uFF0C\u6B63\u5728\u5C1D\u8BD5\u5728\u7EBF\u52A0\u8F7D\u63A8\u7406\u5E93\u2026"
      });
      stages.push({
        id: "cdn-cpu",
        label: "\u5728\u7EBF CPU",
        local: false,
        delegate: "CPU",
        wasmBase: this.cdnWasmBase,
        bytes: null,
        modelPath: this.cdnModelPath,
        loadingMessage: "\u6700\u540E\u518D\u8BD5\u4E00\u6B21\u5728\u7EBF CPU \u63A8\u7406\u2026"
      });
    }
    return stages;
  }
  async _buildLandmarker(stage) {
    let vision = null;
    try {
      vision = await import_vision_bundle.FilesetResolver.forVisionTasks(stage.wasmBase);
    } catch (err) {
      throw new Error(`wasm \u76EE\u5F55\u4E0D\u53EF\u7528\uFF1A${describeModelError(err)}`);
    }
    if (!vision) throw new Error("wasm \u76EE\u5F55\u4E0D\u53EF\u7528\uFF1AFilesetResolver \u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C");
    const baseOptions = { delegate: stage.delegate };
    if (stage.bytes) {
      baseOptions.modelAssetBuffer = stage.bytes;
    } else if (stage.modelPath) {
      baseOptions.modelAssetPath = stage.modelPath;
    } else {
      throw new Error("\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u8DEF\u5F84");
    }
    const landmarker = await import_vision_bundle.HandLandmarker.createFromOptions(vision, {
      baseOptions,
      runningMode: "VIDEO",
      numHands: 1,
      minHandDetectionConfidence: 0.5,
      minHandPresenceConfidence: 0.5,
      minTrackingConfidence: 0.5
    });
    if (!landmarker) throw new Error("HandLandmarker \u6CA1\u6709\u521B\u5EFA\u6210\u529F");
    return landmarker;
  }
  /**
   * 加载手部模型。本地 GPU → 本地 CPU → 在线 GPU → 在线 CPU。
   * 成功结果缓存；失败返回 null 并通过 onStatus 报告（不 throw、不卡死）。
   * @returns {Promise<any|null>}
   */
  async initModel() {
    if (this._disposed) return null;
    if (this._landmarker) return this._landmarker;
    if (this._initPromise) return this._initPromise;
    const promise = this._createModel();
    this._initPromise = promise;
    try {
      return await promise;
    } finally {
      if (this._initPromise === promise) this._initPromise = null;
    }
  }
  async _createModel() {
    if (this.readModelBytes && !this._localBytes && this.wasmBase && this.modelPath) {
      try {
        const bytes = toUint8Array(await this.readModelBytes());
        if (bytes && bytes.byteLength > 0) this._localBytes = bytes;
      } catch (err) {
        this._localBytes = null;
      }
    }
    const stages = this._stages();
    if (!stages.length) {
      this._modelFailed = true;
      this._emitStatus("error", MODEL_FAIL_MESSAGE, {
        kind: "model",
        errors: [{ stage: "none", message: "\u6CA1\u6709\u672C\u5730\u8D44\u6E90\uFF0C\u4E5F\u6CA1\u6709\u5F00\u542F\u5728\u7EBF\u515C\u5E95" }]
      });
      this._maybeReady();
      return null;
    }
    const startedAt = nowMs();
    const errors = [];
    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];
      if (this._disposed) return null;
      this._emitStatus("model-loading", stage.loadingMessage, {
        kind: "model",
        stage: stage.id,
        label: stage.label,
        delegate: stage.delegate,
        local: stage.local,
        attempt: i + 1,
        total: stages.length
      });
      try {
        const landmarker = await withTimeout(
          this._buildLandmarker(stage),
          this.stageTimeoutMs,
          `\u300C${stage.label}\u300D\u52A0\u8F7D`
        );
        if (this._disposed) {
          try {
            landmarker.close();
          } catch (err) {
          }
          return null;
        }
        if (this._landmarker) {
          try {
            landmarker.close();
          } catch (err) {
          }
          return this._landmarker;
        }
        this._landmarker = landmarker;
        this._modelFailed = false;
        this._modelStage = stage.id;
        this._modelLabel = stage.label;
        this._modelDelegate = stage.delegate;
        this._modelLocal = stage.local;
        this._interval = 1e3 / (stage.delegate === "GPU" ? TARGET_FPS_GPU : TARGET_FPS_CPU);
        this._detectErrors = 0;
        this._emitStatus("model-ready", `\u624B\u90E8\u6A21\u578B\u5DF2\u5C31\u7EEA \xB7 ${stage.label}`, {
          kind: "model",
          stage: stage.id,
          label: stage.label,
          delegate: stage.delegate,
          local: stage.local,
          elapsedMs: Math.round(nowMs() - startedAt)
        });
        this._maybeReady();
        return landmarker;
      } catch (err) {
        errors.push({ stage: stage.id, message: describeModelError(err) });
      }
    }
    this._modelFailed = true;
    this._landmarker = null;
    this._emitStatus("error", MODEL_FAIL_MESSAGE, {
      kind: "model",
      errors,
      hint: "\u672C\u5730\u5931\u8D25\u65F6\u4F1A\u628A stderr \u8BB0\u5728 errors \u91CC\uFF1B\u82E5\u53EA\u60F3\u79BB\u7EBF\u53EF\u7528\uFF0C\u628A cdnWasmBase \u4F20\u7A7A\u5B57\u7B26\u4E32\u5373\u53EF\u3002"
    });
    this._maybeReady();
    return null;
  }
  /* ---------------------------- 摄像头 ---------------------------- */
  /**
   * 先连接摄像头，再准备手部模型。没有视频输入时无需加载模型。
   * @param {string} deviceId
   * @param {{requireModel?: boolean}} options
   * @returns {Promise<boolean>}
   */
  async startCamera(deviceId = "", { requireModel = false } = {}) {
    if (this._disposed) return false;
    const want = deviceId === null || deviceId === void 0 ? "" : String(deviceId);
    if (this._running && this._deviceId === want) return true;
    const token = ++this._generation;
    this._deviceId = want;
    this._starting = true;
    this._readyForGen = 0;
    this._readyDegraded = false;
    this._emitStatus("camera-loading", want ? "\u6B63\u5728\u6253\u5F00\u9009\u5B9A\u7684\u6444\u50CF\u5934\u2026" : "\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026", {
      kind: "camera",
      deviceId: want
    });
    try {
      const stream = await this._requestStream(want, token);
      if (token !== this._generation) {
        stopStream(stream);
        return false;
      }
      await this._attachStream(stream, token);
      if (token !== this._generation || this._disposed) return false;
      if (requireModel && !this._landmarker) {
        const model = await this.initModel();
        if (token !== this._generation || this._disposed) return false;
        if (!model) {
          this._releaseStream();
          return false;
        }
      } else if (!this._landmarker && !this._modelFailed) {
        void this.initModel();
      }
      const track = stream.getVideoTracks?.()[0];
      if (track?.readyState === "ended") {
        const err = new Error("\u6444\u50CF\u5934\u8FDE\u63A5\u5DF2\u4E2D\u65AD\u3002");
        err.name = "NotReadableError";
        throw err;
      }
      this._cameraLive = true;
      this._running = true;
      this._lastVideoTime = -1;
      this._lastDetectAt = 0;
      this._detectErrors = 0;
      this._resetHandState();
      this._startLoop();
      if (this._landmarker || this._modelFailed) {
        this._maybeReady();
      } else {
        this._emitStatus("camera-loading", "\u6444\u50CF\u5934\u5DF2\u6253\u5F00\uFF0C\u6B63\u5728\u51C6\u5907\u624B\u90E8\u8FFD\u8E2A\u2026", {
          kind: "camera",
          stage: "model-pending"
        });
      }
      return true;
    } catch (err) {
      if (token !== this._generation) return false;
      this._stopLoop();
      this._releaseStream();
      this._running = false;
      this._cameraLive = false;
      this._readyForGen = 0;
      const info = describeCameraError(err);
      this._emitStatus("error", info.message, {
        kind: "camera",
        code: info.code,
        name: err && err.name || "",
        error: String(err && err.message || err || "")
      });
      return false;
    } finally {
      if (token === this._generation) this._starting = false;
    }
  }
  _mediaDevices() {
    try {
      if (typeof navigator !== "undefined" && navigator && navigator.mediaDevices) {
        return navigator.mediaDevices;
      }
    } catch (err) {
    }
    return null;
  }
  async _requestStream(deviceId, token) {
    const md = this._mediaDevices();
    if (!md || typeof md.getUserMedia !== "function") {
      const err = new Error("mediaDevices is unavailable");
      err.name = "NotSupportedError";
      throw err;
    }
    const quality = {
      width: { ideal: 1280 },
      height: { ideal: 720 },
      frameRate: { ideal: 30, max: 30 }
    };
    const preferred = deviceId ? { audio: false, video: Object.assign({}, quality, { deviceId: { exact: deviceId } }) } : { audio: false, video: Object.assign({}, quality, { facingMode: "user" }) };
    try {
      return await md.getUserMedia(preferred);
    } catch (err) {
      const name = err && err.name || "";
      const canRetry = !!deviceId && (name === "OverconstrainedError" || name === "ConstraintNotSatisfiedError" || name === "NotFoundError" || name === "DevicesNotFoundError");
      if (!canRetry) throw err;
      if (token === this._generation) {
        this._emitStatus("camera-loading", "\u9009\u5B9A\u7684\u955C\u5934\u4E0D\u53EF\u7528\uFF0C\u6539\u7528\u9ED8\u8BA4\u6444\u50CF\u5934\u2026", {
          kind: "camera",
          fallback: true,
          deviceId
        });
      }
      return await md.getUserMedia({
        audio: false,
        video: Object.assign({}, quality, { facingMode: "user" })
      });
    }
  }
  async _attachStream(stream, token) {
    const video = this.video;
    if (!video) throw new Error("\u6CA1\u6709\u53EF\u7528\u7684 video \u5143\u7D20\uFF0C\u65E0\u6CD5\u663E\u793A\u6444\u50CF\u5934\u753B\u9762");
    this._stream = stream;
    const track = stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
    if (track && typeof track.addEventListener === "function") {
      try {
        track.addEventListener("ended", this._onTrackEnded);
      } catch (err) {
      }
    }
    video.srcObject = stream;
    try {
      video.muted = true;
    } catch (err) {
    }
    try {
      video.playsInline = true;
    } catch (err) {
    }
    try {
      await video.play();
    } catch (err) {
      if (!err || err.name !== "AbortError") throw err;
    }
    await this._waitForVideo(video, token);
  }
  async _waitForVideo(video, token) {
    const startedAt = nowMs();
    while (token === this._generation && !this._disposed) {
      if (video.videoWidth > 0 && video.readyState >= 2) return;
      if (nowMs() - startedAt > 2500) break;
      await delay(40);
    }
    if (token !== this._generation || this._disposed) return;
    if (video.videoWidth > 0 && video.readyState >= 2) return;
    const err = new Error("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\uFF0C\u4F46\u4E00\u76F4\u6CA1\u6709\u753B\u9762");
    err.name = "NotReadableError";
    throw err;
  }
  _handleTrackEnded() {
    if (this._disposed) return;
    if (!this._cameraLive) return;
    this._stopLoop();
    this._running = false;
    this._cameraLive = false;
    this._readyForGen = 0;
    this._releaseStream();
    this._resetHandState();
    this._emitIdleFrame();
    this._emitStatus("error", "\u6444\u50CF\u5934\u8FDE\u63A5\u65AD\u5F00\u4E86\uFF08\u53EF\u80FD\u88AB\u62D4\u6389\u6216\u88AB\u7CFB\u7EDF\u6536\u56DE\uFF09\u3002\u70B9\u4E00\u6B21\u6444\u50CF\u5934\u6309\u94AE\u5373\u53EF\u91CD\u8FDE\u3002", {
      kind: "camera",
      code: "track-ended"
    });
  }
  /**
   * 关闭摄像头，保留已加载的模型。
   * @returns {boolean} 之前是否处于开启状态
   */
  stopCamera() {
    const wasLive = this._running || this._cameraLive || !!this._stream;
    this._hardStop(true);
    if (!this._disposed && wasLive) {
      this._emitStatus("stopped", "\u6444\u50CF\u5934\u5DF2\u5173\u95ED \xB7 \u624B\u90E8\u6A21\u578B\u4ECD\u7559\u5728\u5185\u5B58\u91CC", {
        kind: "camera",
        modelReady: !!this._landmarker
      });
    }
    return wasLive;
  }
  /**
   * 切换镜头：先安静地停掉当前流，再用新的 deviceId 启动。
   * @param {string} deviceId
   * @returns {Promise<boolean>}
   */
  async switchCamera(deviceId = "") {
    if (this._disposed) return false;
    const next = deviceId === null || deviceId === void 0 ? "" : String(deviceId);
    const wasLive = this._running || this._cameraLive || !!this._stream || this._starting;
    this._deviceId = next;
    if (!wasLive) return this.startCamera(next);
    this._hardStop(false);
    return this.startCamera(next);
  }
  /** 列出视频输入设备。没权限时 label 可能是空的，用序号兜底。 */
  async listCameras() {
    const md = this._mediaDevices();
    if (!md || typeof md.enumerateDevices !== "function") return [];
    let devices = null;
    try {
      devices = await md.enumerateDevices();
    } catch (err) {
      return [];
    }
    if (!devices || typeof devices.length !== "number") return [];
    const out = [];
    for (let i = 0; i < devices.length; i++) {
      const device = devices[i];
      if (!device || device.kind !== "videoinput") continue;
      out.push({
        id: device.deviceId || "",
        label: device.label || `\u6444\u50CF\u5934 ${out.length + 1}`,
        groupId: device.groupId || ""
      });
    }
    return out;
  }
  /* ---------------------------- 循环控制 ---------------------------- */
  _startLoop() {
    this._stopLoop();
    if (this._disposed) return;
    if (!this._boundTick) this._boundTick = () => this._tick();
    this._raf = requestFrame(this._boundTick);
  }
  _stopLoop() {
    if (this._raf) {
      cancelFrame(this._raf);
      this._raf = 0;
    }
  }
  _tick() {
    this._raf = 0;
    if (this._disposed || !this._running) return;
    this._raf = requestFrame(this._boundTick);
    const now = nowMs();
    try {
      this._detect(now);
    } catch (err) {
      this._noteDetectError(err);
    }
  }
  _detect(now) {
    const video = this.video;
    const landmarker = this._landmarker;
    if (!video || !landmarker || !this._cameraLive) return;
    if (video.readyState < 2 || !video.videoWidth) return;
    if (now - this._lastDetectAt < this._interval) return;
    if (video.currentTime === this._lastVideoTime) return;
    this._lastVideoTime = video.currentTime;
    this._lastDetectAt = now;
    const timestamp = this._nextTimestamp();
    let result = null;
    try {
      result = landmarker.detectForVideo(video, timestamp);
      this._detectErrors = 0;
    } catch (err) {
      this._noteDetectError(err);
      return;
    }
    this._handleResult(video, result);
  }
  _noteDetectError(err) {
    this._detectErrors += 1;
    if (this._detectErrors < 3) return;
    this._stopLoop();
    this._running = false;
    this._emitIdleFrame();
    this._emitStatus(
      "error",
      "\u624B\u90E8\u8FFD\u8E2A\u8FDE\u7EED\u51FA\u9519\uFF0C\u5DF2\u7ECF\u6682\u505C\uFF08\u955C\u50CF\u753B\u9762\u4ECD\u5728\uFF09\u3002\u70B9\u4E00\u6B21\u6444\u50CF\u5934\u6309\u94AE\u91CD\u5F00\u5373\u53EF\u6062\u590D\u3002",
      {
        kind: "tracking",
        error: String(err && err.message || err || "")
      }
    );
  }
  _nextTimestamp() {
    let ts = Math.round(nowMs());
    if (ts <= this._lastTs) ts = this._lastTs + 1;
    this._lastTs = ts;
    return ts;
  }
  /* ---------------------------- 结果处理 ---------------------------- */
  _handleResult(video, result) {
    const hands = result && result.landmarks || [];
    const aspect = video && video.videoHeight > 0 ? video.videoWidth / video.videoHeight : 16 / 9;
    if (!hands.length) {
      this._resetHandState();
      this._emitIdleFrame();
      return;
    }
    const handednessLists = result && (result.handednesses || result.handedness) || [];
    const features = [];
    for (let i = 0; i < hands.length; i++) {
      const hand = this._handFeatures(hands[i], aspect);
      if (!hand) continue;
      const list = handednessLists[i];
      const category = list && list[0] ? list[0] : null;
      hand.handedness = category && category.categoryName ? category.categoryName : "";
      features.push(hand);
    }
    if (!features.length) {
      this._resetHandState();
      this._emitIdleFrame();
      return;
    }
    const primary = features.find((hand) => hand.point) || features.find((hand) => !hand.fist && hand.index) || features.find((hand) => !hand.fist) || features[0];
    const pointerActive = !primary.fist;
    let pinched = false;
    let pinchStrength = 0;
    if (pointerActive) {
      if (this._pinched) {
        if (primary.pinchRatio > PINCH_RELEASE) this._pinched = false;
      } else if (primary.pinchRatio < PINCH_ENTER) {
        this._pinched = true;
      }
      const span = PINCH_RELEASE - PINCH_ENTER;
      const raw = clamp01((PINCH_RELEASE - primary.pinchRatio) / span);
      const target = this._pinched ? Math.max(raw, 0.62) : raw;
      const k = target > this._pinchStrength ? 0.55 : 0.2;
      this._pinchStrength += (target - this._pinchStrength) * k;
      this._pinchStrength = clamp01(this._pinchStrength);
      pinched = this._pinched;
      pinchStrength = this._pinchStrength;
    } else {
      this._pinched = false;
      this._pinchStrength = 0;
    }
    let candidate = "hand";
    if (pinched) candidate = "pinch";
    else if (primary.fist) candidate = "fist";
    else if (primary.open) candidate = "open";
    else if (primary.index && primary.middle) candidate = "peace";
    else if (primary.index && !primary.middle) candidate = "point";
    const gesture = this._stabilizeGesture(candidate);
    const now = nowMs();
    if (pointerActive) {
      const gap = now - this._lastActiveAt;
      if (!this._smooth || gap > 260) {
        this._smooth = { x: primary.nx, y: primary.ny };
      } else {
        this._smooth.x += (primary.nx - this._smooth.x) * SMOOTH_ALPHA;
        this._smooth.y += (primary.ny - this._smooth.y) * SMOOTH_ALPHA;
      }
      this._point.x = clamp01(this._smooth.x);
      this._point.y = clamp01(this._smooth.y);
      this._lastActiveAt = now;
    } else {
      this._smooth = null;
      this._point.x = primary.nx;
      this._point.y = primary.ny;
    }
    this._framesWithHand += 1;
    const fistHand = features.find((hand) => hand !== primary && hand.fist) || (primary.fist ? primary : null);
    const handsOut = features.map((hand) => ({
      landmarks: hand.landmarks,
      handedness: hand.handedness,
      gesture: hand === primary ? gesture : this._secondaryGesture(hand),
      nx: hand.nx,
      ny: hand.ny,
      fist: hand.fist,
      primary: hand === primary,
      pinch: hand === primary ? pinched : false
    }));
    const fps = this._measureFps(now);
    this._emitFrame({
      active: true,
      pointerActive,
      nx: this._point.x,
      ny: this._point.y,
      pinch: pinched,
      pinchStrength,
      gesture,
      handedness: primary.handedness,
      landmarks: primary.landmarks,
      hands: handsOut,
      fist: !!fistHand,
      fistHand: fistHand ? { handedness: fistHand.handedness, landmarks: fistHand.landmarks, nx: fistHand.nx, ny: fistHand.ny } : null,
      fps,
      at: Date.now()
    });
  }
  _measureFps(now) {
    const times = this._frameTimes;
    times.push(now);
    if (times.length > 31) times.shift();
    if (times.length < 2) return 0;
    const span = times[times.length - 1] - times[0];
    if (!(span > 0)) return 0;
    return Math.round((times.length - 1) * 1e3 / span);
  }
  _handFeatures(landmarks, aspect) {
    if (!landmarks || landmarks.length < 21) return null;
    const palmRaw = distance(landmarks[WRIST], landmarks[MIDDLE_MCP], 1);
    const palmAsp = distance(landmarks[WRIST], landmarks[MIDDLE_MCP], aspect);
    if (!(palmRaw > 1e-6) || !(palmAsp > 1e-6)) return null;
    const pinchRatio = distance(landmarks[THUMB_TIP], landmarks[INDEX_TIP], 1) / palmRaw;
    const extended = [];
    for (let i = 0; i < FINGERS.length; i++) {
      extended.push(this._isExtended(landmarks, FINGERS[i], palmAsp, aspect));
    }
    const [index, middle, ring, pinky] = extended;
    const tip = landmarks[INDEX_TIP];
    return {
      landmarks,
      pinchRatio,
      index,
      middle,
      ring,
      pinky,
      fist: !index && !middle && !ring && !pinky,
      open: index && middle && ring && pinky,
      point: index && !middle,
      // Raw camera x. The view applies the user's left/right preference once,
      // and the mirror uses the same preference, so cursor and mirror agree.
      nx: clamp01(tip.x),
      ny: clamp01(tip.y)
    };
  }
  _secondaryGesture(hand) {
    if (hand.fist) return "fist";
    if (hand.open) return "open";
    if (hand.index && hand.middle) return "peace";
    if (hand.index && !hand.middle) return "point";
    return "hand";
  }
  /**
   * 一根手指是否伸直：指尖离手腕比 PIP 更远，且 PIP 处接近 180°。
   * 两项都过才判定伸直，避免手指朝向镜头时误判。
   */
  _isExtended(landmarks, finger, palmAsp, aspect) {
    const wrist = landmarks[WRIST];
    const tipD = distance(wrist, landmarks[finger.tip], aspect);
    const pipD = distance(wrist, landmarks[finger.pip], aspect);
    if (!(tipD > 0) || !(pipD > 0)) return false;
    const tipRatio = tipD / palmAsp;
    const pipRatio = pipD / palmAsp;
    if (!(tipRatio > pipRatio * 1.06)) return false;
    if (!(tipRatio > 1.25)) return false;
    const angle = angleAt(
      landmarks[finger.mcp],
      landmarks[finger.pip],
      landmarks[finger.tip],
      aspect
    );
    return angle > 135;
  }
  _stabilizeGesture(candidate) {
    if (this._framesWithHand === 0) {
      this._gesture = candidate;
      this._gestureCand = candidate;
      this._gestureCount = 0;
      return this._gesture;
    }
    if (candidate === this._gesture) {
      this._gestureCand = candidate;
      this._gestureCount = 0;
      return this._gesture;
    }
    if (candidate === this._gestureCand) this._gestureCount += 1;
    else {
      this._gestureCand = candidate;
      this._gestureCount = 1;
    }
    const need = candidate === "pinch" ? 1 : GESTURE_STABLE_FRAMES;
    if (this._gestureCount >= need) {
      this._gesture = candidate;
      this._gestureCount = 0;
    }
    return this._gesture;
  }
  _resetHandState() {
    this._pinched = false;
    this._pinchStrength = 0;
    this._gesture = "hand";
    this._gestureCand = "hand";
    this._gestureCount = 0;
    this._framesWithHand = 0;
    this._smooth = null;
    this._lastActiveAt = 0;
    this._frameTimes = [];
  }
  /* ---------------------------- 就绪状态 ---------------------------- */
  _maybeReady() {
    if (this._disposed || !this._cameraLive) return;
    const degraded = !this._landmarker;
    if (degraded && !this._modelFailed) return;
    const token = this._generation;
    if (this._readyForGen === token && this._readyDegraded === degraded) return;
    this._readyForGen = token;
    this._readyDegraded = degraded;
    if (degraded) {
      this._emitStatus("ready", "\u6444\u50CF\u5934\u5DF2\u5C31\u7EEA \xB7 \u624B\u90E8\u6A21\u578B\u4E0D\u53EF\u7528\uFF0C\u955C\u50CF\u4ECD\u53EF\u67E5\u770B", {
        kind: "ready",
        degraded: true,
        local: false,
        modelReady: false
      });
      return;
    }
    this._emitStatus("ready", `\u6444\u50CF\u5934\u4E0E\u624B\u90E8\u8FFD\u8E2A\u5DF2\u5C31\u7EEA \xB7 ${this._modelLabel}`, {
      kind: "ready",
      degraded: false,
      stage: this._modelStage,
      label: this._modelLabel,
      delegate: this._modelDelegate,
      local: this._modelLocal,
      targetFps: Math.round(1e3 / this._interval)
    });
  }
  /* ---------------------------- 清理 ---------------------------- */
  _releaseStream() {
    const stream = this._stream;
    this._stream = null;
    if (stream && typeof stream.getTracks === "function") {
      try {
        const tracks = stream.getTracks();
        for (let i = 0; i < tracks.length; i++) {
          const track = tracks[i];
          if (track && typeof track.removeEventListener === "function") {
            try {
              track.removeEventListener("ended", this._onTrackEnded);
            } catch (err) {
            }
          }
          try {
            track.stop();
          } catch (err) {
          }
        }
      } catch (err) {
      }
    }
    const video = this.video;
    if (!video) return;
    try {
      video.pause();
    } catch (err) {
    }
    try {
      if (video.srcObject) video.srcObject = null;
    } catch (err) {
    }
  }
  _hardStop(emitIdle) {
    this._generation += 1;
    this._stopLoop();
    this._releaseStream();
    this._running = false;
    this._cameraLive = false;
    this._starting = false;
    this._readyForGen = 0;
    this._readyDegraded = false;
    this._lastVideoTime = -1;
    this._lastDetectAt = 0;
    this._detectErrors = 0;
    this._resetHandState();
    if (emitIdle) this._emitIdleFrame();
  }
  /**
   * 彻底释放：停流、停循环、关 landmarker。调用后该实例不再可用。
   * @returns {Promise<void>}
   */
  async dispose() {
    if (this._disposed) return;
    this._hardStop(false);
    this._disposed = true;
    this._generation += 1;
    const landmarker = this._landmarker;
    this._landmarker = null;
    this._modelFailed = false;
    this._localBytes = null;
    this._initPromise = null;
    this._lastStatusKey = "";
    this._lastFrame = null;
    if (landmarker && typeof landmarker.close === "function") {
      try {
        landmarker.close();
      } catch (err) {
      }
    }
  }
};

// src/renderer.js
var TAU2 = Math.PI * 2;
var HALF_PI = Math.PI / 2;
var CAM_DIST = 1150;
var DEPTH_CENTER = CAM_DIST - 320;
var DEPTH_SPAN = 640;
var DEFAULT_ZOOM = 1.5;
var ZOOM_MIN = 0.55;
var ZOOM_MAX = 2.8;
var CREAM = "";
var MINT = "";
var STAR_WARM = "";
var STAR_COOL = "";
var STROKE_LINK = "";
var STROKE_LABEL = "";
var STROKE_LABEL_HUB = "";
var STROKE_MINT = "";
var STROKE_AMBER = "";
var STROKE_CREAM = "";
var LINK_LEVELS = [0.055, 0.085, 0.12, 0.16];
var FONT_LABEL = '12px "Cascadia Code", "SFMono-Regular", Consolas, "Microsoft YaHei", monospace';
var FONT_CAT = '10px "Cascadia Code", "SFMono-Regular", Consolas, "Microsoft YaHei", monospace';
var FONT_EDGE = '9px "Cascadia Code", "SFMono-Regular", Consolas, "Microsoft YaHei", monospace';
var CATEGORY_COLORS = {};
var FALLBACK_COLORS = [];
var HAND_BONES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [0, 17]
];
var HAND_TIPS = [4, 8, 12, 16, 20];
function clamp2(v, a, b) {
  return v < a ? a : v > b ? b : v;
}
function num(v, fallback) {
  return typeof v === "number" && isFinite(v) ? v : fallback;
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function wrapPi(a) {
  return a - TAU2 * Math.round(a / TAU2);
}
function nowMs2() {
  if (typeof performance !== "undefined" && performance && typeof performance.now === "function") {
    return performance.now();
  }
  return Date.now();
}
function hashString(str) {
  let h = 2166136261;
  const s = String(str == null ? "" : str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function hexToRgb(hex) {
  let h = String(hex || "").trim();
  const rgb = /^rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/i.exec(h);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  if (!h.startsWith("#") && typeof document !== "undefined") {
    try {
      const c = document.createElement("canvas").getContext("2d");
      c.fillStyle = h;
      h = c.fillStyle;
    } catch (_) {
    }
  }
  if (h.charAt(0) === "#") h = h.slice(1);
  if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
  const n = parseInt(h, 16);
  if (!isFinite(n)) return [157, 255, 203];
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function rgba(hex, alpha) {
  const c = hexToRgb(hex);
  return "rgba(" + c[0] + ", " + c[1] + ", " + c[2] + ", " + alpha + ")";
}
function categoryColor(category) {
  const key = category == null ? "" : String(category);
  if (CATEGORY_COLORS[key]) return CATEGORY_COLORS[key];
  for (const k in CATEGORY_COLORS) {
    if (Object.prototype.hasOwnProperty.call(CATEGORY_COLORS, k) && k.toLowerCase() === key.toLowerCase()) {
      return CATEGORY_COLORS[k];
    }
  }
  return FALLBACK_COLORS[hashString(key) % FALLBACK_COLORS.length];
}
function nodeIdOf2(value) {
  if (value == null) return null;
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "object") {
    if (value.id != null) return String(value.id);
    if (value.path != null) return String(value.path);
  }
  return null;
}
function byDegree(a, b) {
  const d = b.deg - a.deg;
  if (d) return d;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}
function byDepth(a, b) {
  return b.pz - a.pz;
}
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var HandField = class {
  constructor(sceneCanvas, mirrorCanvas, options = {}) {
    const opts = options || {};
    this.scene = sceneCanvas || null;
    this.mirror = mirrorCanvas || null;
    this.ctx = this.scene && typeof this.scene.getContext === "function" ? this.scene.getContext("2d") : null;
    this.mctx = this.mirror && typeof this.mirror.getContext === "function" ? this.mirror.getContext("2d", { alpha: false }) : null;
    this.options = {
      autoRotate: opts.autoRotate !== false,
      idleDelay: num(opts.idleDelay, 5e3),
      transition: num(opts.transition, 1400),
      maxLabels: num(opts.maxLabels, 30),
      mirrorFlip: opts.mirrorFlip !== false,
      float: opts.float !== false,
      motion: clamp2(num(opts.motion, 0.55), 0, 1),
      reducedMotion: opts.reducedMotion === true
    };
    this._bornAt = nowMs2();
    this._yawHome = -0.6;
    this._pitchHome = 0.32;
    this.yaw = this._yawHome;
    this.pitch = this._pitchHome;
    this._zoom = DEFAULT_ZOOM;
    this._zoomShown = DEFAULT_ZOOM;
    this._focalBase = 900;
    this._focal = 900;
    this._autoK = 0;
    this._lastInput = this._bornAt;
    this._camAnim = null;
    this._w = 0;
    this._h = 0;
    this._cx = 0;
    this._cy = 0;
    this._dpr = 1;
    this._bgGrad = null;
    this._bloomGrad = null;
    this._stars = null;
    this._starSprite = null;
    this._spriteCache = /* @__PURE__ */ Object.create(null);
    this._rects = [];
    this._rectN = 0;
    this._lx = 0;
    this._ly = 0;
    this._graph = null;
    this._nodes = [];
    this._itemsById = /* @__PURE__ */ Object.create(null);
    this._links = [];
    this._cats = [];
    this._labelOrder = [];
    this._maxDegree = 0;
    this._trans = null;
    this._ghosts = [];
    this._mode = "decentralized";
    this._modeT0 = this._bornAt - 1e4;
    this._hoverId = null;
    this._hoverItem = null;
    this._wheel = null;
    this._wheelRects = [];
    this._hand = {
      has: false,
      pointerActive: false,
      fist: false,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      pinch: 0,
      progress: 0,
      gesture: "",
      lms: null,
      hands: []
    };
    this._handSeen = false;
    this._cursorA = 0;
    this._pinchA = 0;
    this._trail = [];
    for (let i = 0; i < 24; i++) this._trail.push({ x: 0, y: 0 });
    this._trailHead = 0;
    this._trailLen = 0;
    this._video = null;
    this._mw = 0;
    this._mh = 0;
    this._mdpr = 1;
    this._mirrorFx = null;
    this._mirrorDrawn = false;
    this._wasReady = false;
    this._cover = { dx: 0, dy: 0, dw: 0, dh: 0 };
    this._lmX = new Float32Array(21);
    this._lmY = new Float32Array(21);
    this._scanPattern = null;
    this._noisePattern = null;
    this._scanTile = null;
    this._noiseTile = null;
    this._running = false;
    this._raf = 0;
    this._prevNow = 0;
    this._destroyed = false;
    this._hidden = false;
    this._floatK = this.options.float ? 1 : 0;
    this._motion = this.options.motion;
    this._reduced = this.options.reducedMotion;
    this._mql = null;
    this._onMql = null;
    if (!this._reduced && typeof window !== "undefined" && typeof window.matchMedia === "function") {
      try {
        this._mql = window.matchMedia("(prefers-reduced-motion: reduce)");
        this._reduced = !!this._mql.matches;
        this._onMql = (ev) => {
          this._reduced = !!(ev && ev.matches);
        };
        if (this._mql.addEventListener) this._mql.addEventListener("change", this._onMql);
        else if (this._mql.addListener) this._mql.addListener(this._onMql);
      } catch (err) {
        this._mql = null;
      }
    }
    if (this._reduced) {
      this._floatK = 0;
      this._autoK = 0;
    }
    this._frame = this._frame.bind(this);
    this._onResize = this._onResize.bind(this);
    this._onVisibility = this._onVisibility.bind(this);
    this._ro = null;
    if (typeof ResizeObserver !== "undefined") {
      try {
        this._ro = new ResizeObserver(this._onResize);
        if (this.scene) this._ro.observe(this.scene);
        if (this.mirror) this._ro.observe(this.mirror);
      } catch (err) {
        this._ro = null;
      }
    }
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("resize", this._onResize, { passive: true });
    }
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", this._onVisibility);
    }
  }
  /* ================================================================ video */
  setVideo(video) {
    if (this._destroyed) return;
    this._video = video || null;
    this._mirrorDrawn = false;
    this._wasReady = false;
    const v = this._video;
    if (v && typeof v.play === "function" && v.paused) {
      try {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {
        });
      } catch (err) {
      }
    }
  }
  /* ================================================================ graph */
  setGraph(graph, positions, options) {
    if (this._destroyed) return;
    const opt = options || {};
    const animate = opt.animate !== false && !this._reduced;
    const g = graph || {};
    const nodes = Array.isArray(g.nodes) ? g.nodes : [];
    const rawLinks = Array.isArray(g.links) ? g.links : [];
    const pos = positions && typeof positions === "object" ? positions : {};
    const now = nowMs2();
    const dur = clamp2(this.options.transition, 1200, 1600);
    const prevMap = this._itemsById;
    let maxDeg = 0;
    for (let i = 0; i < nodes.length; i++) {
      const d = nodes[i] ? Math.max(0, num(nodes[i].degree, 0)) : 0;
      if (d > maxDeg) maxDeg = d;
    }
    this._maxDegree = maxDeg;
    const map = /* @__PURE__ */ Object.create(null);
    const items = [];
    const count = nodes.length;
    for (let i = 0; i < count; i++) {
      const node = nodes[i];
      if (!node || typeof node !== "object") continue;
      const id = nodeIdOf2(node);
      if (!id || map[id]) continue;
      let tx = NaN;
      let ty = NaN;
      let tz = NaN;
      const pp = pos[id];
      if (pp && typeof pp === "object") {
        tx = num(pp.x, NaN);
        ty = num(pp.y, NaN);
        tz = num(pp.z, NaN);
      }
      if (!isFinite(tx) && Array.isArray(node.space) && node.space.length >= 3) {
        tx = num(node.space[0], NaN);
        ty = num(node.space[1], NaN);
        tz = num(node.space[2], NaN);
      }
      if (!isFinite(tx) || !isFinite(ty) || !isFinite(tz)) {
        const y = count > 1 ? 1 - i / (count - 1) * 2 : 0;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const th = i * 2.399963229728653;
        tx = Math.cos(th) * r * 210;
        ty = y * 210;
        tz = Math.sin(th) * r * 210;
      }
      const prev = prevMap[id];
      const deg = Math.max(0, num(node.degree, 0));
      const cat = node.category != null ? String(node.category) : "";
      const color = node.isOrphan || node.inCount === 0 && node.outCount === 0 ? STROKE_LINK : categoryColor(cat);
      let title = node.title != null ? String(node.title) : "";
      if (!title) title = node.basename != null ? String(node.basename) : id;
      const label = title.length > 20 ? title.slice(0, 19) + "\u2026" : title;
      let fx;
      let fy;
      let fz;
      if (prev) {
        fx = prev.pos.x;
        fy = prev.pos.y;
        fz = prev.pos.z;
      } else {
        const h = hashString(id);
        fx = tx * 0.22 + ((h & 255) / 255 - 0.5) * 90;
        fy = ty * 0.22 + ((h >> 8 & 255) / 255 - 0.5) * 90;
        fz = tz * 0.22 + ((h >> 16 & 255) / 255 - 0.5) * 90;
      }
      const phaseHash = hashString(id);
      const item = {
        id,
        node,
        title,
        label,
        cat,
        color,
        deg,
        sprite: this._spriteFor(color),
        degSize: Math.min(2.1, Math.log2(Math.max(0, num(node.inCount, deg)) + 1) * 0.55),
        hub: deg > 0 && deg === maxDeg,
        from: { x: fx, y: fy, z: fz },
        to: { x: tx, y: ty, z: tz },
        pos: {
          x: animate ? fx : tx,
          y: animate ? fy : ty,
          z: animate ? fz : tz
        },
        appear: animate ? prev ? 1 : 0 : 1,
        isNew: !prev,
        phase: phaseHash % 1e3 / 1e3 * TAU2,
        ax: 1.6 + hashString(id + ":x") % 100 / 100 * 2.4,
        ay: 1.2 + hashString(id + ":y") % 100 / 100 * 2,
        az: 0.8 + hashString(id + ":z") % 100 / 100 * 1.8,
        labelW: 0,
        px: 0,
        py: 0,
        pz: 0,
        ps: 0,
        k: 1,
        alpha: 0,
        depthT: 1,
        r: 1.2,
        visible: false
      };
      map[id] = item;
      items.push(item);
    }
    const links = [];
    for (let i = 0; i < rawLinks.length; i++) {
      const raw = rawLinks[i];
      if (!raw || typeof raw !== "object") continue;
      const srcRaw = raw.source != null ? raw.source : raw.a != null ? raw.a : raw.from;
      const dstRaw = raw.target != null ? raw.target : raw.b != null ? raw.b : raw.to;
      const sid = nodeIdOf2(srcRaw);
      const tid = nodeIdOf2(dstRaw);
      if (!sid || !tid) continue;
      const a = map[sid];
      const b = map[tid];
      if (!a || !b || a === b) continue;
      let lbl = raw.label != null ? raw.label : raw.relation != null ? raw.relation : raw.text;
      lbl = lbl == null ? "" : String(lbl).trim();
      if (lbl.length > 24) lbl = lbl.slice(0, 23) + "\u2026";
      links.push({
        a,
        b,
        label: lbl,
        count: Math.max(1, num(raw.count, 1)),
        lvl: -1,
        hot: false,
        lw: 0
      });
    }
    const catMap = /* @__PURE__ */ Object.create(null);
    const cats = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it.cat) continue;
      let c = catMap[it.cat];
      if (!c) {
        c = {
          name: it.cat,
          color: it.color,
          x: 0,
          y: 0,
          z: 0,
          n: 0,
          label: "[ " + it.cat + " ]",
          labelW: 0
        };
        catMap[it.cat] = c;
        cats.push(c);
      }
      c.x += it.to.x;
      c.y += it.to.y;
      c.z += it.to.z;
      c.n++;
    }
    for (let i = 0; i < cats.length; i++) {
      const c = cats[i];
      if (c.n > 0) {
        c.x /= c.n;
        c.y /= c.n;
        c.z /= c.n;
      }
    }
    const labelOrder = items.slice();
    labelOrder.sort(byDegree);
    const ghosts = [];
    if (animate) {
      for (const oldId in prevMap) {
        if (map[oldId]) continue;
        const it = prevMap[oldId];
        ghosts.push({
          x: it.pos.x,
          y: it.pos.y,
          z: it.pos.z,
          r: it.r > 0.2 ? it.r : 1.4,
          sprite: it.sprite,
          t0: now
        });
      }
    }
    this._graph = g;
    this._itemsById = map;
    this._nodes = items;
    this._links = links;
    this._cats = cats;
    this._labelOrder = labelOrder;
    this._ghosts = ghosts;
    this._trans = animate ? { t0: now, dur } : null;
    this._hoverItem = this._hoverId ? map[this._hoverId] || null : null;
    this._lastInput = now;
    if (!animate) {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.pos.x = it.to.x;
        it.pos.y = it.to.y;
        it.pos.z = it.to.z;
        it.appear = 1;
      }
    }
  }
  /* ================================================================= mode */
  setMotion(value) {
    if (this._destroyed) return;
    this.options.motion = clamp2(num(value, this.options.motion), 0, 1);
    this._motion = this.options.motion;
  }
  getWorldPositions() {
    if (this._destroyed) return {};
    const out = {};
    for (const item of this._nodes) {
      out[item.id] = { x: item.pos.x, y: item.pos.y, z: item.pos.z };
    }
    return out;
  }
  setMode(mode) {
    if (this._destroyed) return;
    const m = mode == null ? "decentralized" : String(mode);
    if (m === this._mode) return;
    this._mode = m;
    this._modeT0 = nowMs2();
    this._lastInput = this._modeT0;
  }
  /* ================================================================ hover */
  setHover(nodeId) {
    if (this._destroyed) return;
    const id = nodeIdOf2(nodeId);
    if (id === this._hoverId) return;
    this._hoverId = id;
    this._hoverItem = id ? this._itemsById[id] || null : null;
    this._lastInput = nowMs2();
  }
  setTheme(theme = {}) {
    const palette = theme || {};
    CREAM = palette.text || CREAM;
    MINT = palette.accent || MINT;
    STAR_WARM = palette.text || STAR_WARM;
    STAR_COOL = palette.muted || STAR_COOL;
    STROKE_LINK = palette.muted || STROKE_LINK;
    STROKE_LABEL = palette.text || STROKE_LABEL;
    STROKE_LABEL_HUB = palette.text || STROKE_LABEL_HUB;
    STROKE_MINT = palette.accent || STROKE_MINT;
    STROKE_AMBER = palette.warn || STROKE_AMBER;
    STROKE_CREAM = palette.text || STROKE_CREAM;
    CATEGORY_COLORS = {
      \u5E8F\u7AE0: palette.orange || MINT,
      \u8BA4\u77E5: palette.green || MINT,
      \u8BED\u8A00: palette.pink || MINT,
      \u521B\u9020: palette.purple || MINT,
      \u65F6\u95F4: palette.blue || MINT,
      \u8EAB\u4F53: palette.yellow || MINT,
      \u77E5\u8BC6: palette.cyan || MINT,
      \u751F\u6D3B: palette.orange || MINT
    };
    FALLBACK_COLORS = Object.values(CATEGORY_COLORS);
    this._theme = { bg: palette.background, secondary: palette.secondary, accent: MINT, text: CREAM, muted: palette.muted, warn: palette.warn };
    this._bgGrad = null;
    this._bloomGrad = null;
    this._spriteCache = /* @__PURE__ */ Object.create(null);
    this._starSprite = null;
  }
  /* ================================================================= hand */
  setHand(hand) {
    if (this._destroyed) return;
    const h = this._hand;
    if (!hand || hand.active === false) {
      h.has = false;
      h.lms = null;
      h.hands = [];
      h.pointerActive = false;
      h.fist = false;
      h.pinch = 0;
      h.progress = 0;
      h.gesture = "";
      return;
    }
    h.has = true;
    h.pointerActive = hand.pointerActive !== false;
    h.fist = !!hand.fist;
    let x = h.tx;
    let y = h.ty;
    if (typeof hand.x === "number" && isFinite(hand.x)) x = hand.x;
    else if (typeof hand.nx === "number" && isFinite(hand.nx)) x = hand.nx * this._w;
    if (typeof hand.y === "number" && isFinite(hand.y)) y = hand.y;
    else if (typeof hand.ny === "number" && isFinite(hand.ny)) y = hand.ny * this._h;
    h.tx = x;
    h.ty = y;
    h.pinch = hand.pinch ? 1 : 0;
    h.progress = typeof hand.progress === "number" && isFinite(hand.progress) ? clamp2(hand.progress, 0, 1) : typeof hand.pinchStrength === "number" && isFinite(hand.pinchStrength) ? clamp2(hand.pinchStrength, 0, 1) : h.pinch;
    h.gesture = hand.gesture ? String(hand.gesture) : "";
    h.lms = hand.landmarks || null;
    if (Array.isArray(hand.hands) && hand.hands.length) {
      h.hands = hand.hands;
    } else if (hand.landmarks && hand.landmarks.length) {
      h.hands = [{
        landmarks: hand.landmarks,
        primary: true,
        fist: !!hand.fist,
        pinch: !!hand.pinch,
        handedness: hand.handedness || ""
      }];
    } else {
      h.hands = [];
    }
  }
  /* =============================================================== picking */
  /* x / y are scene-canvas CSS pixels. Returns a node id or null. */
  pick(x, y, slack) {
    if (this._destroyed) return null;
    if (typeof x !== "number" || typeof y !== "number") return null;
    const items = this._nodes;
    let bestId = null;
    let bestScore = Infinity;
    const extra = num(slack, 0);
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (!it.visible) continue;
      const dx = x - it.px;
      const dy = y - it.py;
      const d2 = dx * dx + dy * dy;
      const radius = Math.max(16, it.r + 10) + extra;
      if (d2 > radius * radius) continue;
      const score = Math.sqrt(d2) + it.depthT * 90;
      if (score < bestScore) {
        bestScore = score;
        bestId = it.id;
      }
    }
    return bestId;
  }
  getProjected(nodeId) {
    if (this._destroyed) return null;
    const id = nodeIdOf2(nodeId);
    if (!id) return null;
    const it = this._itemsById[id];
    if (!it || !it.visible || it.alpha <= 0.01) return null;
    return { x: it.px, y: it.py, scale: it.k, alpha: it.alpha };
  }
  /* ================================================================ camera */
  orbitBy(dx, dy) {
    if (this._destroyed) return;
    const ox = num(dx, 0);
    const oy = num(dy, 0);
    this._camAnim = null;
    this.yaw = wrapPi(this.yaw + ox * 6e-3);
    this.pitch = clamp2(this.pitch + oy * 5e-3, -1.05, 1.05);
    this._lastInput = nowMs2();
  }
  /* delta: raw wheel deltaY (or a small ± fractional step). Positive zooms out. */
  getZoom() {
    return this._zoom;
  }
  zoomBy(delta) {
    if (this._destroyed) return;
    const d = num(delta, 0);
    if (!d) return;
    const k = Math.abs(d) <= 3 ? 0.34 : 14e-4;
    this._camAnim = null;
    this._zoom = clamp2(this._zoom * Math.exp(-d * k), ZOOM_MIN, ZOOM_MAX);
    this._lastInput = nowMs2();
  }
  resetCamera() {
    if (this._destroyed) return;
    const t0 = nowMs2();
    this._camAnim = {
      t0,
      dur: this._reduced ? 1 : 680,
      yaw0: this.yaw,
      dyaw: wrapPi(this._yawHome - this.yaw),
      pitch0: this.pitch,
      zoom0: this._zoom,
      zoomHome: DEFAULT_ZOOM
    };
    this._lastInput = t0;
  }
  /* ================================================================ sizing */
  resize() {
    if (this._destroyed) return;
    this._sizeScene();
    this._sizeMirror();
  }
  _sizeScene() {
    const c = this.scene;
    if (!c) return;
    const w = Math.round(c.clientWidth || 0);
    const h = Math.round(c.clientHeight || 0);
    const rawDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const dpr = Math.min(2, Math.max(1, rawDpr));
    if (w === this._w && h === this._h && dpr === this._dpr && this._bgGrad) return;
    if (w < 2 || h < 2) {
      this._w = 0;
      this._h = 0;
      return;
    }
    this._w = w;
    this._h = h;
    this._dpr = dpr;
    this._cx = w * 0.5;
    this._cy = h * 0.5;
    c.width = Math.max(1, Math.round(w * dpr));
    c.height = Math.max(1, Math.round(h * dpr));
    const fit = Math.min(w, h * 1.18);
    this._focalBase = Math.max(420, fit * 1.45);
    this._focal = this._focalBase * this._zoomShown;
    if (!this._stars) this._buildStars();
    this._buildBackground();
  }
  _sizeMirror() {
    const m = this.mirror;
    if (!m) return;
    const w = Math.round(m.clientWidth || 0);
    const h = Math.round(m.clientHeight || 0);
    const rawDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const dpr = Math.min(2, Math.max(1, rawDpr));
    if (w === this._mw && h === this._mh && dpr === this._mdpr) return;
    if (w < 2 || h < 2) {
      this._mw = 0;
      this._mh = 0;
      return;
    }
    this._mw = w;
    this._mh = h;
    this._mdpr = dpr;
    m.width = Math.max(1, Math.round(w * dpr));
    m.height = Math.max(1, Math.round(h * dpr));
    this._mirrorFx = null;
    this._mirrorDrawn = false;
  }
  /* ================================================================ public loop */
  start() {
    if (this._destroyed || this._running) return;
    this._running = true;
    this._prevNow = 0;
    this._lastInput = nowMs2();
    this._sizeScene();
    this._sizeMirror();
    if (!this._stars) this._buildStars();
    if (typeof requestAnimationFrame === "function") this._raf = requestAnimationFrame(this._frame);
  }
  stop() {
    this._running = false;
    if (this._raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._prevNow = 0;
  }
  destroy() {
    if (this._destroyed) return;
    this._destroyed = true;
    this.stop();
    if (this._ro) {
      try {
        this._ro.disconnect();
      } catch (err) {
      }
      this._ro = null;
    }
    if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
      window.removeEventListener("resize", this._onResize);
    }
    if (typeof document !== "undefined" && typeof document.removeEventListener === "function") {
      document.removeEventListener("visibilitychange", this._onVisibility);
    }
    if (this._mql && this._onMql) {
      try {
        if (this._mql.removeEventListener) this._mql.removeEventListener("change", this._onMql);
        else if (this._mql.removeListener) this._mql.removeListener(this._onMql);
      } catch (err) {
      }
    }
    this._mql = null;
    this._onMql = null;
    this._nodes = [];
    this._links = [];
    this._cats = [];
    this._labelOrder = [];
    this._itemsById = /* @__PURE__ */ Object.create(null);
    this._ghosts = [];
    this._graph = null;
    this._hoverId = null;
    this._hoverItem = null;
    this._video = null;
    this._hand.has = false;
    this._hand.lms = null;
    this._trailLen = 0;
    this._trailHead = 0;
    this._spriteCache = /* @__PURE__ */ Object.create(null);
    this._starSprite = null;
    this._stars = null;
    this._bgGrad = null;
    this._bloomGrad = null;
    this._mirrorFx = null;
    this._scanPattern = null;
    this._noisePattern = null;
    this._scanTile = null;
    this._noiseTile = null;
    this._rects = [];
    this._rectN = 0;
    this._trans = null;
    this._camAnim = null;
  }
  /* ================================================================ events */
  _onResize() {
    this.resize();
  }
  _onVisibility() {
    this._hidden = typeof document !== "undefined" ? !!document.hidden : false;
    this._prevNow = 0;
  }
  /* ================================================================ loop */
  _frame(now) {
    if (!this._running || this._destroyed) return;
    if (typeof requestAnimationFrame === "function") this._raf = requestAnimationFrame(this._frame);
    if (this._hidden) {
      this._prevNow = now;
      return;
    }
    let dt = this._prevNow ? (now - this._prevNow) / 1e3 : 0.016;
    if (!(dt > 0)) dt = 0.016;
    if (dt > 0.05) dt = 0.05;
    this._prevNow = now;
    this._sizeScene();
    this._sizeMirror();
    this._updateCamera(now, dt);
    this._updateLayout(now);
    if (this._w >= 2 && this._h >= 2) this._renderScene(now, dt);
    if (this.mctx && this._mw >= 2 && this._mh >= 2) this._drawMirror(now, dt);
  }
  _updateCamera(now, dt) {
    if (this._camAnim) {
      const ca = this._camAnim;
      const t = ca.dur <= 0 ? 1 : (now - ca.t0) / ca.dur;
      if (t >= 1) {
        this.yaw = this._yawHome;
        this.pitch = this._pitchHome;
        this._zoom = DEFAULT_ZOOM;
        this._camAnim = null;
      } else {
        const e = easeInOutCubic(t < 0 ? 0 : t);
        this.yaw = ca.yaw0 + ca.dyaw * e;
        this.pitch = lerp(ca.pitch0, this._pitchHome, e);
        this._zoom = lerp(ca.zoom0, ca.zoomHome || DEFAULT_ZOOM, e);
      }
      this._zoomShown = this._zoom;
    } else {
      const idle = now - this._lastInput;
      const want = this.options.autoRotate && !this._reduced && idle > this.options.idleDelay ? 1 : 0;
      this._autoK += (want - this._autoK) * Math.min(1, dt * 1.4);
      if (this._autoK > 2e-3) this.yaw += 0.052 * this._autoK * dt;
      if (this.yaw > Math.PI * 4 || this.yaw < -Math.PI * 4) this.yaw = wrapPi(this.yaw);
      this._zoomShown += (this._zoom - this._zoomShown) * Math.min(1, dt * 12);
    }
    const fkTarget = this._reduced || !this.options.float ? 0 : 1;
    this._floatK += (fkTarget - this._floatK) * Math.min(1, dt * 2.5);
    this._focal = this._focalBase * this._zoomShown;
  }
  _updateLayout(now) {
    const tr = this._trans;
    if (!tr) return;
    const items = this._nodes;
    const t = (now - tr.t0) / tr.dur;
    if (t >= 1) {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.pos.x = it.to.x;
        it.pos.y = it.to.y;
        it.pos.z = it.to.z;
        it.appear = 1;
      }
      this._trans = null;
      return;
    }
    const e = easeInOutCubic(t < 0 ? 0 : t);
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      it.pos.x = it.from.x + (it.to.x - it.from.x) * e;
      it.pos.y = it.from.y + (it.to.y - it.from.y) * e;
      it.pos.z = it.from.z + (it.to.z - it.from.z) * e;
      if (it.isNew) it.appear = Math.min(1, e * 1.35);
    }
  }
  /* ============================================================== backdrop */
  _buildStars() {
    const rand = mulberry32(2654435769);
    const stars = [];
    for (let i = 0; i < 140; i++) {
      stars.push({
        nx: rand(),
        ny: rand(),
        depth: 0.25 + rand() * 0.75,
        size: rand() < 0.12 ? 1.6 : 1,
        alpha: 0.05 + rand() * 0.3,
        phase: rand() * TAU2,
        speed: 4e-4 + rand() * 11e-4,
        warm: rand() < 0.7,
        bright: rand() < 0.09
      });
    }
    this._stars = stars;
  }
  _buildBackground() {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this._w;
    const h = this._h;
    const g = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    const bg = this._theme?.bg || "transparent";
    const secondary = this._theme?.secondary || bg;
    g.addColorStop(0, secondary);
    g.addColorStop(0.38, bg);
    g.addColorStop(0.72, bg);
    g.addColorStop(1, bg);
    this._bgGrad = g;
    const b = ctx.createRadialGradient(w * 0.78, h * 0.16, 0, w * 0.78, h * 0.16, Math.max(w, h) * 0.55);
    b.addColorStop(0, this._theme?.accent || MINT);
    b.addColorStop(0.32, bg);
    b.addColorStop(1, bg);
    this._bloomGrad = b;
  }
  _spriteFor(color) {
    if (typeof document === "undefined") return null;
    const cached = this._spriteCache[color];
    if (cached) return cached;
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const c = canvas.getContext("2d");
    if (!c) return null;
    const grad = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, rgba(color, 0.9));
    grad.addColorStop(0.18, rgba(color, 0.42));
    grad.addColorStop(0.45, rgba(color, 0.14));
    grad.addColorStop(1, rgba(color, 0));
    c.fillStyle = grad;
    c.fillRect(0, 0, size, size);
    this._spriteCache[color] = canvas;
    return canvas;
  }
  /* ============================================================== rendering */
  _renderScene(now, dt) {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this._w;
    const h = this._h;
    ctx.setTransform(this._dpr, 0, 0, this._dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (!this._bgGrad) this._buildBackground();
    if (this._bgGrad) {
      ctx.fillStyle = this._bgGrad;
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = this._theme?.bg || "transparent";
      ctx.fillRect(0, 0, w, h);
    }
    if (this._bloomGrad) {
      ctx.globalAlpha = 0.06;
      ctx.fillStyle = this._bloomGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    }
    this._rectN = 0;
    this._drawStars(now);
    this._project(now);
    this._drawLinks();
    this._drawGhosts(now);
    this._drawCategoryLabels(now);
    this._drawNodes();
    this._drawHoverRing(now);
    this._drawNodeLabels();
    this._drawEdgeLabels();
    this._drawActionWheel(now);
    this._drawCursor(now, dt);
  }
  /* ========================================================== action wheel */
  setActionWheel(wheel) {
    this._wheel = wheel || null;
    if (!wheel) this._wheelRects = [];
  }
  pickActionWheel(x, y) {
    const rects = this._wheelRects || [];
    for (let i = 0; i < rects.length; i++) {
      const r = rects[i];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.id;
    }
    return null;
  }
  _drawActionWheel(now) {
    const ctx = this.ctx;
    const wheel = this._wheel;
    if (!ctx || !wheel) {
      this._wheelRects = [];
      return;
    }
    const items = Array.isArray(wheel.items) ? wheel.items : [];
    if (!items.length) {
      this._wheelRects = [];
      return;
    }
    const w = this._w;
    const h = this._h;
    const panelW = 184;
    const headerH = 30;
    const rowH = 34;
    const gap = 3;
    const pad3 = 8;
    const panelH = headerH + items.length * (rowH + gap) + pad3;
    const ax = clamp2(num(wheel.anchor?.x, w / 2), 20, w - 20);
    const ay = clamp2(num(wheel.anchor?.y, h / 2), 20, h - 20);
    let left = ax + 28;
    if (left + panelW > w - 12) left = ax - panelW - 28;
    left = clamp2(left, 12, Math.max(12, w - panelW - 12));
    let top = ay + 18;
    if (top + panelH > h - 12) top = ay - panelH - 18;
    top = clamp2(top, 12, Math.max(12, h - panelH - 12));
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = STROKE_MINT;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 5]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(left + (left > ax ? 0 : panelW), top + 10);
    ctx.stroke();
    ctx.setLineDash([]);
    const bg = ctx.createLinearGradient(left, top, left + panelW, top + panelH);
    bg.addColorStop(0, this._theme?.secondary || this._theme?.bg || "transparent");
    bg.addColorStop(1, this._theme?.bg || "transparent");
    ctx.shadowColor = this._theme?.bg || "transparent";
    ctx.shadowBlur = 28;
    ctx.fillStyle = bg;
    ctx.strokeStyle = STROKE_LINK;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(left, top, panelW, panelH, 5);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = STROKE_LABEL;
    ctx.font = '9px "Cascadia Code", Consolas, monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("NOTE ACTIONS", left + 12, top + 15);
    ctx.textAlign = "right";
    ctx.fillStyle = STROKE_LABEL;
    ctx.fillText("ESC", left + panelW - 12, top + 15);
    ctx.textAlign = "left";
    this._wheelRects = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const iy = top + headerH + i * (rowH + gap);
      const hovered = wheel.hoverId === item.id;
      const progress = hovered ? clamp2(num(wheel.progress, 0), 0, 1) : 0;
      if (hovered) {
        ctx.fillStyle = STROKE_MINT;
        ctx.beginPath();
        ctx.roundRect(left + pad3, iy, panelW - pad3 * 2, rowH, 3);
        ctx.fill();
      }
      ctx.fillStyle = hovered ? STROKE_LABEL_HUB : STROKE_LABEL;
      ctx.font = '12px "Cascadia Code", "Microsoft YaHei", Consolas, monospace';
      ctx.fillText(item.label, left + 20, iy + rowH / 2 + 0.5);
      ctx.fillStyle = STROKE_LABEL;
      ctx.font = '9px "Cascadia Code", Consolas, monospace';
      ctx.textAlign = "right";
      ctx.fillText(String(i + 1), left + panelW - 16, iy + rowH / 2 + 0.5);
      ctx.textAlign = "left";
      if (progress > 0.01) {
        ctx.fillStyle = STROKE_AMBER;
        ctx.beginPath();
        ctx.roundRect(left + pad3, iy + rowH - 2, (panelW - pad3 * 2) * progress, 2, 1);
        ctx.fill();
      }
      this._wheelRects.push({
        id: item.id,
        x: left + pad3,
        y: iy,
        w: panelW - pad3 * 2,
        h: rowH
      });
    }
    ctx.strokeStyle = STROKE_MINT;
    ctx.globalAlpha = 0.8;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(ax, ay, 7, 0, TAU2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ax, ay, 1.8, 0, TAU2);
    ctx.fillStyle = STROKE_CREAM;
    ctx.fill();
    ctx.restore();
  }
  _drawStars(now) {
    const stars = this._stars;
    if (!stars) return;
    const ctx = this.ctx;
    const w = this._w;
    const h = this._h;
    const yaw = this.yaw;
    const pitch = this.pitch;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      const depth = st.depth;
      const sx = st.nx * w + Math.sin(yaw * 0.85 + st.phase) * 26 * depth;
      const sy = st.ny * h + Math.cos(pitch * 0.85 + st.phase * 0.7) * 16 * depth;
      const tw = this._reduced ? 0.8 : 0.55 + 0.45 * Math.sin(now * st.speed + st.phase);
      const a = st.alpha * tw * (0.55 + 0.45 * depth);
      if (a <= 4e-3) continue;
      if (st.bright) {
        if (!this._starSprite) this._starSprite = this._spriteFor(this._theme?.text || STROKE_LABEL);
        if (this._starSprite) {
          const hr = 4.5 + st.size * 3;
          ctx.globalAlpha = a * 0.5;
          ctx.drawImage(this._starSprite, sx - hr, sy - hr, hr * 2, hr * 2);
        }
      }
      ctx.globalAlpha = a;
      ctx.fillStyle = st.warm ? STAR_WARM : STAR_COOL;
      ctx.fillRect(sx, sy, st.size, st.size);
    }
    ctx.restore();
  }
  _project(now) {
    const items = this._nodes;
    const n = items.length;
    if (!n) return;
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);
    const ox = this._cx;
    const oy = this._cy;
    const focal = this._focal;
    const floatK = this._floatK;
    const motion = this._motion;
    const w = this._w;
    const h = this._h;
    const t = now;
    for (let i = 0; i < n; i++) {
      const it = items[i];
      const p = it.pos;
      let wx = p.x;
      let wy = p.y;
      let wz = p.z;
      if (floatK > 0.01 && motion > 1e-3) {
        const amp = motion * 4.2;
        wx += Math.sin(t * 42e-5 + it.phase) * it.ax * floatK * amp;
        wy += Math.cos(t * 36e-5 + it.phase * 1.7) * it.ay * floatK * amp;
        wz += Math.sin(t * 31e-5 + it.phase * 2.3) * it.az * floatK * motion * 3.2;
      }
      const x1 = wx * cy - wz * sy;
      const z1 = wx * sy + wz * cy;
      const y1 = wy * cp - z1 * sp;
      const z2 = wy * sp + z1 * cp;
      const cz = CAM_DIST - z2;
      if (cz < 120) {
        it.visible = false;
        it.alpha = 0;
        it.pz = cz;
        continue;
      }
      const s = focal / cz;
      const px = ox + x1 * s;
      const py = oy - y1 * s;
      let d = (cz - DEPTH_CENTER) / DEPTH_SPAN;
      d = d < 0 ? 0 : d > 1 ? 1 : d;
      let a = (0.2 + 0.8 * Math.pow(1 - d, 1.2)) * it.appear;
      if (a > 1) a = 1;
      it.px = px;
      it.py = py;
      it.pz = cz;
      it.ps = s;
      it.k = CAM_DIST / cz;
      it.depthT = d;
      it.alpha = a;
      it.r = (1.15 + it.degSize) * it.k * (0.55 + 0.45 * it.appear) * (it.hub ? 1.12 : 1);
      it.visible = a > 0.02 && px > -80 && px < w + 80 && py > -80 && py < h + 80;
    }
    items.sort(byDepth);
  }
  _drawLinks() {
    const ctx = this.ctx;
    const links = this._links;
    const n = links.length;
    if (!n) return;
    const hover = this._hoverItem;
    const w = this._w;
    const h = this._h;
    ctx.save();
    ctx.strokeStyle = STROKE_LINK;
    ctx.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const l = links[i];
      const a = l.a;
      const b = l.b;
      if (a.alpha < 0.035 || b.alpha < 0.035) {
        l.lvl = -1;
        l.hot = false;
        continue;
      }
      l.hot = hover ? a === hover || b === hover : false;
      if (l.hot) {
        l.lvl = -1;
        continue;
      }
      const la = 0.03 + 0.11 * (a.alpha < b.alpha ? a.alpha : b.alpha);
      l.lvl = la < 0.055 ? 0 : la < 0.08 ? 1 : la < 0.105 ? 2 : 3;
    }
    ctx.lineWidth = 0.7;
    for (let lv = 0; lv < 4; lv++) {
      let any = false;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const l = links[i];
        if (l.lvl !== lv) continue;
        const a = l.a;
        const b = l.b;
        if (a.px < -120 || a.px > w + 120 || a.py < -120 || a.py > h + 120) {
          if (b.px < -120 || b.px > w + 120 || b.py < -120 || b.py > h + 120) continue;
        }
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        any = true;
      }
      if (any) {
        ctx.globalAlpha = LINK_LEVELS[lv];
        ctx.stroke();
      }
    }
    let hot = false;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const l = links[i];
      if (!l.hot) continue;
      ctx.moveTo(l.a.px, l.a.py);
      ctx.lineTo(l.b.px, l.b.py);
      hot = true;
    }
    if (hot) {
      ctx.strokeStyle = STROKE_MINT;
      ctx.globalAlpha = 0.07;
      ctx.lineWidth = 3.4;
      ctx.stroke();
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 0.9;
      ctx.shadowColor = STROKE_MINT;
      ctx.shadowBlur = 7;
      ctx.stroke();
    }
    ctx.restore();
  }
  _drawGhosts(now) {
    const ghosts = this._ghosts;
    if (!ghosts.length) return;
    const ctx = this.ctx;
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);
    const ox = this._cx;
    const oy = this._cy;
    const focal = this._focal;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = CREAM;
    let keep = 0;
    for (let i = 0; i < ghosts.length; i++) {
      const gh = ghosts[i];
      const t = (now - gh.t0) / 720;
      if (t >= 1) continue;
      ghosts[keep++] = gh;
      const x1 = gh.x * cy - gh.z * sy;
      const z1 = gh.x * sy + gh.z * cy;
      const y1 = gh.y * cp - z1 * sp;
      const z2 = gh.y * sp + z1 * cp;
      const cz = CAM_DIST - z2;
      if (cz < 150) continue;
      const s = focal / cz;
      const px = ox + x1 * s;
      const py = oy - y1 * s;
      const a = 1 - t;
      if (gh.sprite) {
        const hr = gh.r * 6 + 5;
        ctx.globalAlpha = a * 0.22;
        ctx.drawImage(gh.sprite, px - hr, py - hr, hr * 2, hr * 2);
      }
      ctx.globalAlpha = a * 0.5;
      ctx.beginPath();
      ctx.arc(px, py, gh.r * (0.6 + 0.4 * t), 0, TAU2);
      ctx.fill();
    }
    ghosts.length = keep;
    ctx.restore();
  }
  _drawCategoryLabels(now) {
    if (this._mode !== "decentralized") return;
    const cats = this._cats;
    if (!cats.length) return;
    const ctx = this.ctx;
    const w = this._w;
    const h = this._h;
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);
    const ox = this._cx;
    const oy = this._cy;
    const focal = this._focal;
    const fade = this._reduced ? 1 : clamp2((now - this._modeT0) / 450, 0, 1);
    ctx.save();
    ctx.font = FONT_CAT;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = "0.6px";
    ctx.fillStyle = STROKE_MINT;
    for (let i = 0; i < cats.length; i++) {
      const c = cats[i];
      if (c.n < 2) continue;
      const x1 = c.x * cy - c.z * sy;
      const z1 = c.x * sy + c.z * cy;
      const y1 = c.y * cp - z1 * sp;
      const z2 = c.y * sp + z1 * cp;
      const cz = CAM_DIST - z2;
      if (cz < 150) continue;
      const s = focal / cz;
      const px = ox + x1 * s;
      const py = oy - y1 * s;
      if (px < -60 || px > w + 60 || py < -40 || py > h + 40) continue;
      let d = (cz - DEPTH_CENTER) / DEPTH_SPAN;
      d = d < 0 ? 0 : d > 1 ? 1 : d;
      const a = 0.2 + 0.8 * Math.pow(1 - d, 1.2);
      if (!c.labelW) c.labelW = ctx.measureText(c.label).width;
      const lw = c.labelW + 6;
      const lh = 14;
      let lx = px - lw * 0.5;
      let ly = py - 7;
      if (lx < 4) lx = 4;
      if (lx + lw > w - 4) lx = w - 4 - lw;
      if (this._rectHit(lx, ly, lw, lh, 3)) {
        ly = py + 9;
        if (this._rectHit(lx, ly, lw, lh, 3)) continue;
      }
      this._rectAdd(lx, ly, lw, lh);
      ctx.globalAlpha = fade * clamp2(0.22 + 0.5 * a, 0, 0.72);
      ctx.fillText(c.label, px, py);
    }
    ctx.restore();
  }
  _drawNodes() {
    const items = this._nodes;
    const n = items.length;
    if (!n) return;
    const ctx = this.ctx;
    const hover = this._hoverItem;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < n; i++) {
      const it = items[i];
      if (!it.visible || !it.sprite) continue;
      const hr = it.r * 6.2 + 5;
      const a = it.alpha * (it.hub ? 0.34 : 0.22);
      if (a < 8e-3) continue;
      ctx.globalAlpha = a;
      ctx.drawImage(it.sprite, it.px - hr, it.py - hr, hr * 2, hr * 2);
    }
    ctx.restore();
    ctx.save();
    ctx.fillStyle = CREAM;
    for (let i = 0; i < n; i++) {
      const it = items[i];
      if (!it.visible) continue;
      let a = it.alpha * (it.hub ? 1 : 0.92);
      if (a > 1) a = 1;
      if (a < 0.02) continue;
      const r = it === hover ? it.r * 1.22 + 0.35 : it.r;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(it.px, it.py, r, 0, TAU2);
      ctx.fill();
    }
    ctx.restore();
  }
  _drawHoverRing(now) {
    const it = this._hoverItem;
    if (!it || !it.visible) return;
    const ctx = this.ctx;
    const pulse = 0.5 + 0.5 * Math.sin(now * 32e-4);
    ctx.save();
    ctx.strokeStyle = STROKE_MINT;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(it.px, it.py, it.r + 4.5, 0, TAU2);
    ctx.stroke();
    ctx.globalAlpha = 0.14 + 0.12 * pulse;
    ctx.beginPath();
    ctx.arc(it.px, it.py, it.r + 8.5 + pulse * 2, 0, TAU2);
    ctx.stroke();
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    const rr = it.r + 7;
    const inner = rr - 2.2;
    for (let k = 0; k < 4; k++) {
      const ang = k * HALF_PI + Math.PI * 0.25;
      const c0 = Math.cos(ang);
      const s0 = Math.sin(ang);
      ctx.moveTo(it.px + c0 * inner, it.py + s0 * inner);
      ctx.lineTo(it.px + c0 * rr, it.py + s0 * rr);
    }
    ctx.stroke();
    ctx.restore();
  }
  _measureLabel(ctx, it) {
    if (it.labelW > 0) return;
    it.labelW = ctx.measureText(it.label).width;
    if (!(it.labelW > 0)) it.labelW = 24;
  }
  /* Tries right / below / left; with force it always returns a position. */
  _labelPos(it, w, h, force) {
    const gap = it.r + 6;
    const pad3 = 2;
    let x = it.px + gap;
    if (x + w > this._w - 8) x = it.px - gap - w;
    if (x < 4) x = 4;
    const y0 = it.py - 6.5;
    if (force) {
      this._lx = x;
      this._ly = y0;
      return true;
    }
    if (!this._rectHit(x, y0, w, h, pad3)) {
      this._lx = x;
      this._ly = y0;
      return true;
    }
    const y1 = it.py + 5;
    if (!this._rectHit(x, y1, w, h, pad3)) {
      this._lx = x;
      this._ly = y1;
      return true;
    }
    let x2 = it.px - gap - w;
    if (x2 < 4) x2 = 4;
    if (!this._rectHit(x2, y1, w, h, pad3)) {
      this._lx = x2;
      this._ly = y1;
      return true;
    }
    return false;
  }
  _rectHit(x, y, w, h, pad3) {
    const n = this._rectN;
    const p = pad3 || 0;
    for (let i = 0; i < n; i++) {
      const r = this._rects[i];
      if (x < r.x + r.w + p && x + w + p > r.x && y < r.y + r.h + p && y + h + p > r.y) return true;
    }
    return false;
  }
  _rectAdd(x, y, w, h) {
    let r = this._rects[this._rectN];
    if (!r) {
      r = { x: 0, y: 0, w: 0, h: 0 };
      this._rects[this._rectN] = r;
    }
    r.x = x;
    r.y = y;
    r.w = w;
    r.h = h;
    this._rectN++;
  }
  _drawNodeLabels() {
    const ctx = this.ctx;
    const items = this._nodes;
    const n = items.length;
    if (!n) return;
    const hover = this._hoverItem;
    ctx.save();
    ctx.font = FONT_LABEL;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.letterSpacing = "0px";
    let hx = 0;
    let hy = 0;
    let hasHover = false;
    if (hover && hover.visible) {
      this._measureLabel(ctx, hover);
      if (this._labelPos(hover, hover.labelW, 13, true)) {
        hx = this._lx;
        hy = this._ly;
        hasHover = true;
        this._rectAdd(hx, hy, hover.labelW, 13);
      }
    }
    const limit = n <= 26 ? n : Math.max(12, Math.min(40, this.options.maxLabels | 0));
    let used = 0;
    const order = this._labelOrder;
    for (let i = 0; i < order.length; i++) {
      if (used >= limit) break;
      const it = order[i];
      if (it === hover || !it.visible) continue;
      if (it.alpha < 0.3) continue;
      this._measureLabel(ctx, it);
      if (!this._labelPos(it, it.labelW, 13, false)) continue;
      this._rectAdd(this._lx, this._ly, it.labelW, 13);
      used++;
      let a = it.alpha * (it.hub ? 1.05 : 0.92);
      if (a > 0.98) a = 0.98;
      ctx.globalAlpha = a;
      ctx.fillStyle = it.hub ? STROKE_LABEL_HUB : STROKE_LABEL;
      ctx.fillText(it.label, this._lx, this._ly + 10);
    }
    if (hasHover) {
      ctx.globalAlpha = 0.98;
      ctx.fillStyle = STROKE_MINT;
      ctx.fillText(hover.label, hx, hy + 10);
    }
    ctx.restore();
  }
  _drawEdgeLabels() {
    if (this._mode !== "distributed") return;
    const hover = this._hoverItem;
    if (!hover) return;
    const links = this._links;
    const ctx = this.ctx;
    const w = this._w;
    const h = this._h;
    ctx.save();
    ctx.font = FONT_EDGE;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = "0.4px";
    ctx.fillStyle = STROKE_MINT;
    ctx.shadowColor = this._theme?.bg || "transparent";
    ctx.shadowBlur = 4;
    for (let i = 0; i < links.length; i++) {
      const l = links[i];
      if (!l.label) continue;
      const a = l.a;
      const b = l.b;
      if (a !== hover && b !== hover) continue;
      if (a.alpha < 0.1 || b.alpha < 0.1) continue;
      const mx = (a.px + b.px) * 0.5;
      const my = (a.py + b.py) * 0.5 - 4;
      if (mx < 24 || mx > w - 24 || my < 14 || my > h - 14) continue;
      if (!l.lw) l.lw = ctx.measureText(l.label).width;
      ctx.globalAlpha = 0.42 + 0.3 * Math.min(a.alpha, b.alpha);
      ctx.fillText(l.label, mx, my);
    }
    ctx.restore();
  }
  /* ============================================================== hand cursor */
  _drawCursor(now, dt) {
    const hand = this._hand;
    const ctx = this.ctx;
    const showCursor = !!(hand.has && hand.pointerActive);
    const target = showCursor ? 1 : 0;
    const kA = 1 - Math.exp(-dt * 9);
    this._cursorA += (target - this._cursorA) * kA;
    if (this._cursorA < 5e-3 && !showCursor) {
      this._trailLen = 0;
      return;
    }
    if (showCursor) {
      if (!this._handSeen) {
        hand.x = hand.tx;
        hand.y = hand.ty;
        this._handSeen = true;
        this._trailLen = 0;
        this._trailHead = 0;
      }
      const dx = hand.tx - hand.x;
      const dy = hand.ty - hand.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 320) {
        hand.x = hand.tx;
        hand.y = hand.ty;
        this._trailLen = 0;
      } else {
        const k = 1 - Math.exp(-dt * 16);
        hand.x += dx * k;
        hand.y += dy * k;
      }
    } else {
      this._handSeen = false;
    }
    let pr = 0;
    if (showCursor) {
      pr = hand.progress;
      if (hand.pinch) pr = Math.max(pr, 0.8);
      if (hand.gesture === "pinch") pr = Math.max(pr, 0.6);
    }
    this._pinchA += (pr - this._pinchA) * (1 - Math.exp(-dt * 12));
    const cap = this._trail.length;
    if (showCursor) {
      const slot = this._trail[this._trailHead];
      slot.x = hand.x;
      slot.y = hand.y;
      this._trailHead = (this._trailHead + 1) % cap;
      if (this._trailLen < cap) this._trailLen++;
    }
    const cx = hand.x;
    const cy = hand.y;
    const base = this._cursorA;
    const pinch = clamp2(this._pinchA, 0, 1);
    ctx.save();
    ctx.lineCap = "round";
    const len = this._trailLen;
    if (len > 1) {
      ctx.strokeStyle = STROKE_MINT;
      for (let i = 1; i < len; i++) {
        const i0 = (this._trailHead - len + i - 1 + cap * 2) % cap;
        const i1 = (this._trailHead - len + i + cap * 2) % cap;
        const p0 = this._trail[i0];
        const p1 = this._trail[i1];
        const f = i / len;
        const a = f * f * 0.22 * base;
        if (a < 4e-3) continue;
        ctx.globalAlpha = a;
        ctx.lineWidth = 0.4 + f * 0.9;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
    }
    const magnet = showCursor ? this._hoverItem : null;
    if (magnet && magnet.visible) {
      const mx = magnet.px - cx;
      const my = magnet.py - cy;
      const dist = Math.sqrt(mx * mx + my * my);
      if (dist > 16) {
        ctx.strokeStyle = STROKE_MINT;
        ctx.globalAlpha = base * 0.16;
        ctx.lineWidth = 0.7;
        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(magnet.px, magnet.py);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    ctx.strokeStyle = STROKE_CREAM;
    ctx.globalAlpha = base * (0.22 + 0.3 * pinch);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 9.5 + pinch * 1.5, 0, TAU2);
    ctx.stroke();
    const tickA = (1 - pinch) * base * 0.34;
    if (tickA > 0.01) {
      ctx.strokeStyle = STROKE_MINT;
      ctx.globalAlpha = tickA;
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const ang = k * HALF_PI;
        const c0 = Math.cos(ang);
        const s0 = Math.sin(ang);
        ctx.moveTo(cx + c0 * 6, cy + s0 * 6);
        ctx.lineTo(cx + c0 * 8.6, cy + s0 * 8.6);
      }
      ctx.stroke();
    }
    if (pinch > 0.02) {
      ctx.strokeStyle = STROKE_MINT;
      ctx.globalAlpha = base * 0.85;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 13.5, -HALF_PI, -HALF_PI + TAU2 * pinch);
      ctx.stroke();
    }
    if (pinch > 0.1) {
      ctx.globalAlpha = base * 0.2 * pinch;
      ctx.fillStyle = STROKE_MINT;
      ctx.beginPath();
      ctx.arc(cx, cy, 6 + pinch * 5, 0, TAU2);
      ctx.fill();
    }
    ctx.globalAlpha = base * 0.95;
    ctx.fillStyle = pinch > 0.35 ? STROKE_MINT : STROKE_CREAM;
    ctx.beginPath();
    ctx.arc(cx, cy, 2.1 + pinch * 1.5, 0, TAU2);
    ctx.fill();
    ctx.restore();
  }
  /* ================================================================== mirror */
  _ensurePatterns(ctx) {
    if (!this._scanPattern && typeof document !== "undefined") {
      const tile = document.createElement("canvas");
      tile.width = 1;
      tile.height = 3;
      const tc = tile.getContext("2d");
      if (tc) {
        tc.fillStyle = this._theme?.bg || "transparent";
        tc.fillRect(0, 2, 1, 1);
        this._scanTile = tile;
        this._scanPattern = ctx.createPattern(tile, "repeat");
      }
    }
    if (!this._noisePattern && typeof document !== "undefined") {
      const tile = document.createElement("canvas");
      tile.width = 96;
      tile.height = 96;
      const tc = tile.getContext("2d");
      if (tc) {
        const img = tc.createImageData(96, 96);
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = 180 + (Math.random() * 75 | 0);
          d[i] = v;
          d[i + 1] = 255;
          d[i + 2] = 228;
          d[i + 3] = Math.random() < 0.55 ? 0 : Math.random() * 34 | 0;
        }
        tc.putImageData(img, 0, 0);
        this._noiseTile = tile;
        this._noisePattern = ctx.createPattern(tile, "repeat");
      }
    }
  }
  _buildMirrorFx() {
    const ctx = this.mctx;
    const w = this._mw;
    const h = this._mh;
    if (!ctx || w < 2 || h < 2) return;
    const fx = {
      w,
      h,
      base: this._theme?.bg || "transparent",
      teal: null,
      darken: this._theme?.bg || "transparent",
      vignette: null,
      glow: null
    };
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.44, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    glow.addColorStop(0, this._theme?.accent || "transparent");
    glow.addColorStop(0.65, this._theme?.secondary || "transparent");
    glow.addColorStop(1, "transparent");
    fx.glow = glow;
    const teal = ctx.createLinearGradient(0, 0, w * 0.9, h);
    teal.addColorStop(0, this._theme?.accent || "transparent");
    teal.addColorStop(0.5, this._theme?.secondary || "transparent");
    teal.addColorStop(1, this._theme?.bg || "transparent");
    fx.teal = teal;
    const vig = ctx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      Math.min(w, h) * 0.22,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.74
    );
    vig.addColorStop(0, "transparent");
    vig.addColorStop(0.62, this._theme?.bg || "transparent");
    vig.addColorStop(1, this._theme?.bg || "transparent");
    fx.vignette = vig;
    this._mirrorFx = fx;
    this._ensurePatterns(ctx);
    this._mirrorDrawn = false;
  }
  _drawMirror(now, dt) {
    const ctx = this.mctx;
    if (!ctx) return;
    const mw = this._mw;
    const mh = this._mh;
    if (mw < 2 || mh < 2) return;
    ctx.setTransform(this._mdpr, 0, 0, this._mdpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (!this._mirrorFx || this._mirrorFx.w !== mw || this._mirrorFx.h !== mh) this._buildMirrorFx();
    const fx = this._mirrorFx;
    if (!fx) return;
    const video = this._video;
    const ready = !!(video && video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0);
    if (!ready) {
      if (this._wasReady) {
        this._wasReady = false;
        this._mirrorDrawn = false;
      }
      if (this._mirrorDrawn) return;
      ctx.fillStyle = fx.base;
      ctx.fillRect(0, 0, mw, mh);
      if (fx.glow) {
        ctx.fillStyle = fx.glow;
        ctx.fillRect(0, 0, mw, mh);
      }
      if (this._scanPattern) {
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = this._scanPattern;
        ctx.fillRect(0, 0, mw, mh);
        ctx.globalAlpha = 1;
      }
      if (fx.vignette) {
        ctx.fillStyle = fx.vignette;
        ctx.fillRect(0, 0, mw, mh);
      }
      this._mirrorDrawn = true;
      return;
    }
    this._wasReady = true;
    const cover = this._cover;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const sc = Math.max(mw / vw, mh / vh);
    cover.dw = vw * sc;
    cover.dh = vh * sc;
    cover.dx = (mw - cover.dw) * 0.5;
    cover.dy = (mh - cover.dh) * 0.5;
    ctx.fillStyle = fx.base;
    ctx.fillRect(0, 0, mw, mh);
    ctx.save();
    if (this.options.mirrorFlip) {
      ctx.translate(mw, 0);
      ctx.scale(-1, 1);
    }
    try {
      ctx.filter = "saturate(0.85) contrast(1.06) brightness(0.94)";
      ctx.drawImage(video, cover.dx, cover.dy, cover.dw, cover.dh);
    } catch (err) {
    }
    ctx.filter = "none";
    ctx.restore();
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = fx.teal;
    ctx.fillRect(0, 0, mw, mh);
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = fx.darken;
    ctx.fillRect(0, 0, mw, mh);
    if (fx.vignette) {
      ctx.fillStyle = fx.vignette;
      ctx.fillRect(0, 0, mw, mh);
    }
    if (this._scanPattern) {
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = this._scanPattern;
      ctx.fillRect(0, 0, mw, mh);
      ctx.globalAlpha = 1;
    }
    if (this._noisePattern) {
      ctx.save();
      ctx.globalCompositeOperation = "overlay";
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = this._noisePattern;
      const ox = now * 0.06 % 96 | 0;
      const oy = now * 0.09 % 96 | 0;
      ctx.translate(ox, oy);
      ctx.fillRect(-96, -96, mw + 192, mh + 192);
      ctx.restore();
    }
    const sweepY = now * 0.035 % (mh + 36) - 18;
    ctx.globalAlpha = 0.05;
    ctx.strokeStyle = STROKE_MINT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, sweepY);
    ctx.lineTo(mw, sweepY);
    ctx.stroke();
    ctx.globalAlpha = 1;
    this._drawSkeleton(ctx, mw, mh);
    this._mirrorDrawn = true;
  }
  _drawSkeleton(ctx, mw, mh) {
    const fallback = this._hand.lms ? [{
      landmarks: this._hand.lms,
      primary: true,
      fist: this._hand.fist,
      pinch: this._hand.pinch
    }] : [];
    const hands = Array.isArray(this._hand.hands) && this._hand.hands.length ? this._hand.hands : fallback;
    if (!hands.length) return;
    const cover = this._cover;
    if (cover.dw <= 0 || cover.dh <= 0) return;
    const ordered = hands.slice().sort((a, b) => (a.primary ? 1 : 0) - (b.primary ? 1 : 0));
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let hIdx = 0; hIdx < ordered.length; hIdx++) {
      const entry = ordered[hIdx] || {};
      const lms = entry.landmarks;
      if (!lms || !lms.length) continue;
      const color = entry.fist ? STROKE_AMBER : STROKE_MINT;
      const flat = typeof lms[0] === "number";
      for (let i = 0; i < 21; i++) {
        let lx = NaN;
        let ly = NaN;
        if (flat) {
          lx = lms[i * 3];
          ly = lms[i * 3 + 1];
        } else {
          const p = lms[i];
          if (p && typeof p.x === "number" && typeof p.y === "number") {
            lx = p.x;
            ly = p.y;
          }
        }
        if (typeof lx !== "number" || lx !== lx || typeof ly !== "number" || ly !== ly) {
          this._lmX[i] = NaN;
          this._lmY[i] = NaN;
          continue;
        }
        const px = cover.dx + lx * cover.dw;
        const py = cover.dy + ly * cover.dh;
        this._lmX[i] = this.options.mirrorFlip ? mw - px : px;
        this._lmY[i] = py;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = entry.fist ? 1.15 : 1;
      ctx.globalAlpha = entry.fist ? 0.68 : 0.5;
      ctx.beginPath();
      for (let i = 0; i < HAND_BONES.length; i++) {
        const pair = HAND_BONES[i];
        const x0 = this._lmX[pair[0]];
        const y0 = this._lmY[pair[0]];
        const x1 = this._lmX[pair[1]];
        const y1 = this._lmY[pair[1]];
        if (x0 !== x0 || x1 !== x1 || y0 !== y0 || y1 !== y1) continue;
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
      }
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.globalAlpha = entry.fist ? 0.86 : 0.72;
      ctx.beginPath();
      for (let i = 0; i < 21; i++) {
        const x = this._lmX[i];
        const y = this._lmY[i];
        if (x !== x || y !== y) continue;
        let r = 1.35;
        if (i === 0) r = 2.1;
        else if (HAND_TIPS.indexOf(i) !== -1) r = 1.9;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, TAU2);
      }
      ctx.fill();
      if (entry.fist && entry.primary !== false) {
        const cx = this._lmX[9];
        const cy = this._lmY[9];
        if (cx === cx && cy === cy) {
          ctx.strokeStyle = STROKE_AMBER;
          ctx.globalAlpha = 0.55;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, 22, 0, TAU2);
          ctx.stroke();
        }
      }
      if (entry.primary !== false) {
        const tx = this._lmX[4];
        const ty = this._lmY[4];
        const ix = this._lmX[8];
        const iy = this._lmY[8];
        if (tx === tx && ix === ix && ty === ty && iy === iy) {
          const active = !!entry.pinch || this._pinchA > 0.3;
          ctx.strokeStyle = active ? STROKE_CREAM : STROKE_MINT;
          ctx.globalAlpha = active ? 0.92 : 0.32;
          ctx.lineWidth = active ? 1.8 : 0.9;
          if (active) {
            ctx.shadowColor = STROKE_MINT;
            ctx.shadowBlur = 9;
          }
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(ix, iy);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.shadowColor = "transparent";
        }
      }
    }
    ctx.restore();
  }
};

// src/seed.js
var SEED_FOLDER2 = "\u624B\u5B87\u5B99";
var SEED_DATE = "2026-02-18";
var NOTE_DEFS = [
  {
    title: "\u624B\u5B87\u5B99",
    category: "\u5E8F\u7AE0",
    tags: ["\u661F\u56FE", "\u5165\u53E3", "\u65B9\u4F4D"],
    space: [12, 46, -14],
    opener: "\u8FD9\u4E0D\u662F\u6587\u4EF6\u5939\uFF0C\u662F\u4E00\u5F20\u53EF\u4EE5\u8D70\u8FDB\u53BB\u7684\u661F\u56FE\u3002",
    paragraphs: [
      "\u6BCF\u4E00\u5219\u7B14\u8BB0\u90FD\u6709\u8D28\u91CF\u3002\u8D28\u91CF\u4E0D\u5199\u5728\u5B57\u6570\u91CC\uFF0C\u5199\u5728\u6709\u591A\u5C11\u522B\u7684\u7B14\u8BB0\u613F\u610F\u62C9\u4F4F\u5B83\u3002\u5B64\u96F6\u96F6\u7684\u4E00\u6761\u4E5F\u53EF\u4EE5\u5B58\u5728\uFF0C\u53EA\u662F\u5B83\u4E0D\u53D1\u5149\uFF0C\u4E45\u4E86\u5C31\u6162\u6162\u6C89\u5230\u89C6\u91CE\u4E4B\u5916\u3002",
      "\u4F4D\u7F6E\u4E5F\u662F\u771F\u7684\u3002\u540C\u4E00\u6279\u60F3\u6CD5\u6392\u6210\u6811\u3001\u56F4\u6210\u7FA4\u843D\u3001\u6563\u6210\u6CA1\u6709\u4E2D\u5FC3\u7684\u661F\u4E91\uFF0C\u4E09\u79CD\u5F62\u72B6\u90FD\u4E0D\u662F\u9519\u89C9\uFF0C\u53EA\u662F\u95EE\u4E86\u4E0D\u540C\u7684\u95EE\u9898\uFF1A\u8C01\u5728\u7275\u52A8\u8C01\uFF0C\u8C01\u4E0E\u8C01\u540C\u7C7B\uFF0C\u8FD8\u6709\u6CA1\u6709\u522B\u5904\u53EF\u53BB\u3002\u5F62\u72B6\u4E00\u6362\uFF0C\u4F60\u4F1A\u770B\u89C1\u4E0D\u4E00\u6837\u7684\u4E1C\u897F\uFF0C\u800C\u60F3\u6CD5\u672C\u8EAB\u6CA1\u6709\u53D8\u3002",
      "\u5165\u53E3\u662F\u4E00\u53EA\u624B\u3002\u6307\u8FC7\u53BB\uFF0C\u661F\u56FE\u8DDF\u7740\u8F6C\uFF1B\u634F\u4F4F\u4E00\u9897\uFF0C\u5C31\u77E5\u9053\u5B83\u53EB\u4EC0\u4E48\u3002\u624B\u662F\u6700\u65E9\u7684\u5C3A\uFF0C\u4E5F\u662F\u6700\u540E\u4ECD\u7136\u613F\u610F\u4F38\u51FA\u53BB\u7684\u4E1C\u897F\u3002\u7528\u8EAB\u4F53\u8BFB\u4E00\u5F20\u56FE\uFF0C\u6BD4\u7528\u773C\u775B\u8BFB\u6162\uFF0C\u53EF\u5B83\u8BB0\u5F97\u4F4F\u3002"
    ],
    links: [
      ["01 \u6CE8\u610F\u529B\u7684\u5F15\u529B", "\u8C01\u88AB\u6CE8\u89C6\uFF0C\u8C01\u5C31\u6709\u4E86\u8D28\u91CF\u3002"],
      ["02 \u8BB0\u5FC6\u7684\u6697\u7269\u8D28", "\u770B\u4E0D\u89C1\u7684\u90A3\u534A\u5728\u6491\u4F4F\u5F62\u72B6\u3002"],
      ["03 \u8BED\u8A00\u7684\u661F\u56FE", "\u547D\u540D\u628A\u6563\u70B9\u8FDE\u6210\u53EF\u8BA4\u7684\u661F\u5EA7\u3002"],
      ["04 \u9690\u55BB\u662F\u6377\u5F84", "\u4E00\u6761\u4E0D\u5FC5\u89E3\u91CA\u5C31\u80FD\u5230\u7684\u8FD1\u8DEF\u3002"],
      ["05 \u521B\u9020\u7684\u661F\u4E91", "\u65B0\u4E1C\u897F\u5148\u5728\u5C18\u57C3\u91CC\u805A\u62E2\u3002"],
      ["06 \u7559\u767D\u4E5F\u662F\u5185\u5BB9", "\u7A7A\u767D\u5904\u4E5F\u6709\u5750\u6807\uFF0C\u53EA\u662F\u4E0D\u8BF4\u8BDD\u3002"],
      ["07 \u65F6\u95F4\u662F\u6F6E\u6C50", "\u4EAE\u5EA6\u968F\u6F6E\u4F4D\u6DA8\u843D\uFF0C\u4E0D\u4EE5\u949F\u8868\u4E3A\u51C6\u3002"],
      ["08 \u68A6\u7684\u5F15\u529B\u6CE2", "\u591C\u91CC\u4F20\u6765\u8FDC\u5904\u7684\u5F62\u53D8\u3002"],
      ["09 \u81EA\u6211\u7684\u955C\u50CF", "\u661F\u56FE\u4E5F\u7167\u89C1\u7AD9\u5728\u5B83\u9762\u524D\u7684\u4EBA\u3002"],
      ["10 \u8EAB\u4F53\u7684\u7A7A\u95F4\u611F", "\u624B\uFF0C\u662F\u6700\u65E9\u7684\u90A3\u628A\u5C3A\u3002"],
      ["11 \u5DE5\u5177\u5373\u5668\u5B98", "\u624B\u4F38\u51FA\u53BB\uFF0C\u624D\u591F\u5F97\u7740\u66F4\u8FDC\u7684\u661F\u3002"],
      ["12 \u77E5\u8BC6\u7684\u8FB9\u754C", "\u754C\u5916\u4ECD\u662F\u540C\u4E00\u7247\u5929\u3002"],
      ["13 \u7761\u524D\u7684\u5FAE\u5149", "\u5408\u4E0A\u661F\u56FE\u524D\u6700\u540E\u4E00\u70B9\u4EAE\u3002"]
    ]
  },
  {
    title: "\u6CE8\u610F\u529B\u7684\u5F15\u529B",
    category: "\u8BA4\u77E5",
    tags: ["\u6CE8\u610F\u529B", "\u5F15\u529B", "\u9009\u62E9"],
    space: [-46, 32, 26],
    opener: "\u4F60\u4EE5\u4E3A\u81EA\u5DF1\u5728\u770B\uFF0C\u5176\u5B9E\u662F\u5B83\u628A\u4F60\u62C9\u8FC7\u53BB\u3002",
    paragraphs: [
      "\u6CE8\u610F\u529B\u4E0D\u50CF\u706F\uFF0C\u706F\u53EA\u8D1F\u8D23\u7167\u4EAE\uFF1B\u5B83\u66F4\u50CF\u8D28\u91CF\uFF0C\u653E\u5728\u54EA\u91CC\uFF0C\u54EA\u91CC\u7684\u7A7A\u95F4\u5C31\u5F2F\u3002\u4F60\u53CD\u590D\u770B\u7684\u90A3\u4EF6\u4E8B\uFF0C\u4F1A\u6162\u6162\u628A\u522B\u7684\u5FF5\u5934\u62FD\u5411\u81EA\u5DF1\uFF0C\u76F4\u5230\u5B83\u4EEC\u90FD\u7ED5\u7740\u5B83\u8F6C\u3002\u8F6C\u5F97\u4E45\u4E86\uFF0C\u5B83\u5C31\u6210\u4E86\u4F60\u5224\u65AD\u4E8B\u60C5\u7684\u9ED8\u8BA4\u89D2\u5EA6\uFF0C\u800C\u4F60\u5E76\u4E0D\u89C9\u5F97\u90A3\u662F\u81EA\u5DF1\u9009\u7684\u3002",
      "\u5206\u5FC3\u4E5F\u4E0D\u662F\u6CE8\u610F\u529B\u6D88\u5931\u4E86\u3002\u662F\u5F15\u529B\u4E2D\u5FC3\u6362\u5F97\u592A\u5FEB\uFF0C\u661F\u661F\u6765\u4E0D\u53CA\u6210\u5F62\u3002\u4E00\u5929\u91CC\u6700\u7D2F\u7684\u65F6\u5019\uFF0C\u5F80\u5F80\u4E0D\u662F\u505A\u4E86\u5F88\u591A\u4E8B\uFF0C\u800C\u662F\u88AB\u62C9\u5411\u592A\u591A\u65B9\u5411\u3002\u5206\u5FC3\u4E4B\u540E\u90A3\u79CD\u7A7A\uFF0C\u4E0D\u662F\u6CA1\u505A\u4E8B\uFF0C\u662F\u6CA1\u9760\u8FD1\u4EFB\u4F55\u4E1C\u897F\u3002",
      "\u7167\u770B\u6CE8\u610F\u529B\uFF0C\u4E5F\u5C31\u4E0D\u662F\u5206\u914D\u65F6\u95F4\uFF0C\u800C\u662F\u51B3\u5B9A\u8BA9\u4EC0\u4E48\u4E1C\u897F\u53D8\u91CD\u3002\u53D8\u91CD\u7684\u90A3\u4EF6\u4E8B\uFF0C\u4F1A\u6084\u6084\u6539\u5199\u4F60\u63A5\u4E0B\u6765\u7684\u51E0\u5E74\uFF0C\u4E5F\u6539\u5199\u4F60\u8BB0\u5F97\u7684\u90A3\u4E2A\u81EA\u5DF1\u3002"
    ],
    links: [
      ["09 \u81EA\u6211\u7684\u955C\u50CF", "\u4F60\u53CD\u590D\u770B\u7684\u4E1C\u897F\u4F1A\u53D8\u6210\u4F60\u3002"],
      ["06 \u7559\u767D\u4E5F\u662F\u5185\u5BB9", "\u4E0D\u770B\u7684\u5730\u65B9\u51B3\u5B9A\u6784\u56FE\u7684\u8FB9\u754C\u3002"],
      ["00 \u624B\u5B87\u5B99", "\u661F\u56FE\u8981\u6709\u4EBA\u770B\u624D\u4EAE\u8D77\u6765\u3002"]
    ]
  },
  {
    title: "\u8BB0\u5FC6\u7684\u6697\u7269\u8D28",
    category: "\u8BA4\u77E5",
    tags: ["\u8BB0\u5FC6", "\u9057\u5FD8", "\u6F5C\u610F\u8BC6"],
    space: [-88, -74, 42],
    opener: "\u8BB0\u5F97\u7684\u662F\u661F\uFF0C\u5FD8\u4E86\u7684\u662F\u8D28\u91CF\u3002",
    paragraphs: [
      "\u80FD\u8BF4\u51FA\u53E3\u7684\u8BB0\u5FC6\u50CF\u88F8\u9732\u7684\u6052\u661F\uFF0C\u4EAE\uFF0C\u4F46\u5C11\u3002\u66F4\u591A\u7684\u662F\u8BF4\u4E0D\u6E05\u7684\uFF1A\u67D0\u79CD\u6C14\u5473\u8BA9\u4F60\u505C\u4F4F\uFF0C\u67D0\u7C7B\u4EBA\u8BA9\u4F60\u7ACB\u523B\u9000\u540E\u4E00\u6B65\u3002\u5B83\u4EEC\u6CA1\u6709\u540D\u5B57\uFF0C\u5374\u5728\u5F2F\u4F60\u7684\u8F68\u9053\uFF0C\u8BA9\u4F60\u5728\u540C\u4E00\u4E2A\u5730\u65B9\u53CD\u590D\u5931\u624B\uFF0C\u8FD8\u4EE5\u4E3A\u53EA\u662F\u8FD0\u6C14\u4E0D\u597D\u3002",
      "\u9057\u5FD8\u4E8E\u662F\u5F88\u5C11\u662F\u5220\u9664\u3002\u66F4\u50CF\u642C\u8FC1\uFF0C\u4ECE\u53EF\u89C1\u7684\u5730\u65B9\u642C\u5230\u770B\u4E0D\u89C1\u7684\u5730\u65B9\uFF0C\u8D28\u91CF\u4E00\u5206\u4E0D\u5C11\u3002\u4F60\u4EE5\u4E3A\u8FC7\u53BB\u4E86\u7684\u4E8B\uFF0C\u6B63\u5728\u6697\u5904\u63A8\u7740\u4F60\u8D70\u3002\u642C\u5F97\u591A\u4E86\uFF0C\u4EBA\u8EAB\u4E0A\u4F1A\u7559\u4E0B\u4E00\u79CD\u81EA\u5DF1\u90FD\u89E3\u91CA\u4E0D\u4E86\u7684\u503E\u5411\u3002",
      "\u5199\u4E0B\u6765\u4E5F\u4E0D\u662F\u4E3A\u4E86\u8BB0\u4F4F\u3002\u662F\u7ED9\u6697\u7269\u8D28\u4E00\u4E2A\u80FD\u6D4B\u91CF\u7684\u5750\u6807\uFF0C\u8BA9\u5B83\u5076\u5C14\u663E\u4E00\u6B21\u5F62\u3002\u663E\u5F62\u7684\u90A3\u4E00\u4E0B\uFF0C\u901A\u5E38\u5C31\u662F\u4EBA\u677E\u52A8\u7684\u90A3\u4E00\u4E0B\uFF1A\u4F60\u7EC8\u4E8E\u8BF4\u5F97\u51FA\uFF0C\u54E6\uFF0C\u539F\u6765\u662F\u8FD9\u4EF6\u4E8B\u3002"
    ],
    links: [
      ["07 \u65F6\u95F4\u662F\u6F6E\u6C50", "\u6F6E\u6C34\u9000\u53BB\u624D\u9732\u51FA\u65E7\u7269\u3002"],
      ["09 \u81EA\u6211\u7684\u955C\u50CF", "\u81EA\u6211\u662F\u8BB0\u5FC6\u6298\u51FA\u6765\u7684\u4E00\u9053\u900F\u955C\u3002"],
      ["00 \u624B\u5B87\u5B99", "\u8D28\u91CF\u591A\u534A\u85CF\u5728\u770B\u4E0D\u89C1\u7684\u90A3\u4FA7\u3002"]
    ]
  },
  {
    title: "\u8BED\u8A00\u7684\u661F\u56FE",
    category: "\u8BED\u8A00",
    tags: ["\u8BED\u8A00", "\u547D\u540D", "\u5206\u8FA8\u7387"],
    space: [132, 26, 52],
    opener: "\u8BCD\u662F\u5750\u6807\u3002\u6CA1\u6709\u5750\u6807\u7684\u5730\u65B9\uFF0C\u53EA\u80FD\u9760\u611F\u89C9\u8D70\u8FC7\u53BB\u3002",
    paragraphs: [
      "\u53E4\u4EBA\u770B\u540C\u4E00\u7247\u591C\u7A7A\uFF0C\u5148\u753B\u51FA\u6765\u7684\u662F\u51E0\u53EA\u52A8\u7269\u3002\u8FDE\u7EBF\u4E0D\u5728\u5929\u4E0A\uFF0C\u5728\u8BED\u8A00\u91CC\u3002\u547D\u540D\u505A\u7684\u662F\u540C\u4E00\u4EF6\u4E8B\uFF1A\u628A\u6563\u843D\u7684\u70B9\u6536\u62E2\u6210\u4E00\u4E2A\u80FD\u6307\u8BA4\u7684\u5F62\u72B6\uFF0C\u8BA9\u4EBA\u53EF\u4EE5\u6307\u7740\u5B83\u8BF4\uFF0C\u6211\u4EEC\u5728\u90A3\u513F\u3002\u540D\u5B57\u4E00\u7ED9\uFF0C\u90A3\u56E2\u6A21\u7CCA\u7684\u4E1C\u897F\u5C31\u4ECE\u80CC\u666F\u91CC\u7AD9\u4E86\u51FA\u6765\u3002",
      "\u8FD9\u4E5F\u610F\u5473\u7740\u5206\u8FA8\u7387\u3002\u4E00\u4E2A\u53EA\u6709\u201C\u96BE\u8FC7\u201D\u7684\u4EBA\uFF0C\u548C\u4E00\u4E2A\u5206\u5F97\u6E05\u5931\u843D\u3001\u59D4\u5C48\u4E0E\u5026\u6020\u7684\u4EBA\uFF0C\u6D3B\u5728\u4E24\u7247\u4E0D\u540C\u7684\u5929\u7A7A\u4E0B\u3002\u524D\u8005\u53EA\u80FD\u5FCD\uFF0C\u540E\u8005\u53EF\u4EE5\u6311\u3002\u80FD\u5206\u8FA8\uFF0C\u624D\u6709\u5904\u7406\u7684\u4F59\u5730\uFF1B\u5206\u4E0D\u51FA\u6765\u7684\u65F6\u5019\uFF0C\u4EBA\u53EA\u80FD\u6574\u5757\u5730\u96BE\u53D7\u3002",
      "\u6269\u5145\u8BCD\u6C47\u7684\u7528\u5904\u4E0D\u5728\u6F02\u4EAE\uFF0C\u5728\u4E8E\u770B\u5F97\u66F4\u7EC6\u3002\u8BCD\u591A\u4E86\uFF0C\u5929\u4E0A\u624D\u4F1A\u591A\u51FA\u661F\u3002\u4F60\u7F3A\u7684\u90A3\u4E2A\u8BCD\uFF0C\u5F80\u5F80\u5C31\u662F\u4F60\u4E00\u76F4\u8BF4\u4E0D\u6E05\u7684\u90A3\u4EF6\u4E8B\u3002"
    ],
    links: [
      ["04 \u9690\u55BB\u662F\u6377\u5F84", "\u661F\u5EA7\u4E4B\u95F4\u9700\u8981\u8DC3\u8FC1\u7684\u822A\u7EBF\u3002"],
      ["02 \u8BB0\u5FC6\u7684\u6697\u7269\u8D28", "\u547D\u540D\u8BA9\u6697\u7684\u90A3\u534A\u663E\u5F71\u3002"],
      ["12 \u77E5\u8BC6\u7684\u8FB9\u754C", "\u8BCD\u753B\u5230\u54EA\u91CC\uFF0C\u77E5\u5C31\u6B62\u5728\u54EA\u91CC\u3002"]
    ]
  },
  {
    title: "\u9690\u55BB\u662F\u6377\u5F84",
    category: "\u8BED\u8A00",
    tags: ["\u9690\u55BB", "\u7C7B\u6BD4", "\u6377\u5F84"],
    space: [92, -58, 84],
    opener: "\u9690\u55BB\u4E0D\u662F\u4FEE\u8F9E\uFF0C\u662F\u6284\u8FD1\u8DEF\u3002",
    paragraphs: [
      "\u4ECE\u201C\u65F6\u95F4\u662F\u91D1\u94B1\u201D\u5230\u201C\u65F6\u95F4\u662F\u6F6E\u6C50\u201D\uFF0C\u4E2D\u95F4\u6CA1\u6709\u63A8\u7406\uFF0C\u53EA\u6709\u4E00\u8DC3\u3002\u903B\u8F91\u8981\u7ED5\u5F88\u8FDC\u624D\u80FD\u5230\u7684\u5730\u65B9\uFF0C\u4E00\u4E2A\u6BD4\u55BB\u4E00\u6B65\u5C31\u5230\u4E86\u3002\u4EBA\u5BF9\u4E16\u754C\u7684\u7406\u89E3\uFF0C\u5927\u534A\u662F\u8FD9\u6837\u8DF3\u8FC7\u53BB\u7684\uFF0C\u8DF3\u5F97\u591A\u4E86\uFF0C\u5C31\u4EE5\u4E3A\u81EA\u5DF1\u662F\u4E00\u8DEF\u8D70\u8FC7\u6765\u7684\u3002",
      "\u4EE3\u4EF7\u662F\u5931\u771F\u3002\u6240\u6709\u6BD4\u55BB\u90FD\u5728\u67D0\u5904\u4E0D\u51C6\uFF0C\u51C6\u7684\u5730\u65B9\u6070\u597D\u662F\u4F60\u6B64\u523B\u9700\u8981\u7684\u90A3\u90E8\u5206\u3002\u597D\u6BD4\u55BB\u4ECE\u4E0D\u5047\u88C5\u5B8C\u6574\uFF0C\u5B83\u53EA\u662F\u6070\u597D\u591F\u7528\u3002\u4E00\u4E2A\u6BD4\u55BB\u7528\u4E45\u4E86\u4F1A\u53D8\u786C\uFF0C\u6210\u4E3A\u5927\u5BB6\u4E0D\u518D\u8FFD\u95EE\u7684\u8BF4\u6CD5\uFF0C\u90A3\u65F6\u5B83\u5DF2\u7ECF\u4E0D\u518D\u7167\u4EAE\u4EC0\u4E48\u3002",
      "\u5371\u9669\u5728\u4E8E\u8D70\u719F\u4E86\u3002\u8FD1\u8DEF\u8D70\u6210\u552F\u4E00\u7684\u8DEF\uFF0C\u4EBA\u5C31\u5FD8\u4E86\u5730\u56FE\u53EA\u662F\u5730\u56FE\u3002\u597D\u7684\u9690\u55BB\u4F1A\u81EA\u5DF1\u63D0\u9192\u4F60\uFF1A\u6211\u53EA\u662F\u501F\u4F60\u4E00\u6BB5\u3002\u501F\u4E45\u4E86\u8981\u8FD8\uFF0C\u8FD8\u4E86\u624D\u770B\u5F97\u89C1\u522B\u5904\u3002"
    ],
    links: [
      ["05 \u521B\u9020\u7684\u661F\u4E91", "\u65E7\u4E1C\u897F\u7684\u9519\u4F4D\u5904\u5192\u51FA\u65B0\u661F\u3002"],
      ["03 \u8BED\u8A00\u7684\u661F\u56FE", "\u8FD1\u8DEF\u8D70\u591A\u4E86\uFF0C\u5C31\u6210\u4E86\u661F\u5EA7\u672C\u8EAB\u3002"],
      ["12 \u77E5\u8BC6\u7684\u8FB9\u754C", "\u6BD4\u55BB\u80FD\u8D8A\u8FC7\u8FB9\u754C\uFF0C\u4F46\u4F1A\u5931\u771F\u3002"]
    ]
  },
  {
    title: "\u521B\u9020\u7684\u661F\u4E91",
    category: "\u521B\u9020",
    tags: ["\u521B\u9020", "\u79EF\u7D2F", "\u7B49\u5F85"],
    space: [150, 104, -30],
    opener: "\u661F\u4E91\u4E0D\u5236\u9020\u661F\u661F\u3002\u5B83\u53EA\u662F\u8BA9\u5C18\u57C3\u6709\u5730\u65B9\u5F85\u7740\uFF0C\u5F85\u5F97\u591F\u4E45\u3002",
    paragraphs: [
      "\u521B\u9020\u5E38\u88AB\u5199\u6210\u7075\u611F\u964D\u4E34\uFF0C\u5176\u5B9E\u66F4\u50CF\u5F15\u529B\u574D\u7F29\uFF1A\u4E00\u4E9B\u4E0D\u76F8\u5E72\u7684\u788E\u7247\u88AB\u653E\u8FDB\u540C\u4E00\u4E2A\u7A7A\u95F4\uFF0C\u5F7C\u6B64\u9760\u8FD1\uFF0C\u67D0\u4E00\u5929\u5FFD\u7136\u6709\u4E86\u4E2D\u5FC3\u3002\u4E2D\u5FC3\u4E0D\u662F\u60F3\u51FA\u6765\u7684\uFF0C\u662F\u6512\u51FA\u6765\u7684\u3002\u6CA1\u6709\u90A3\u6BB5\u51B7\u7684\u3001\u6162\u7684\u3001\u770B\u8D77\u6765\u6BEB\u65E0\u8FDB\u5C55\u7684\u65F6\u95F4\uFF0C\u788E\u7247\u6C38\u8FDC\u53EA\u662F\u788E\u7247\u3002",
      "\u771F\u6B63\u6709\u7528\u7684\uFF0C\u4ECE\u6765\u4E0D\u662F\u66F4\u591A\u70B9\u5B50\uFF0C\u800C\u662F\u66F4\u5408\u9002\u7684\u5B58\u653E\u65B9\u5F0F\u3002\u628A\u4E24\u4E2A\u4E0D\u719F\u7684\u60F3\u6CD5\u5E76\u6392\u653E\u7740\uFF0C\u522B\u6025\u7740\u89E3\u91CA\u5B83\u4EEC\u7684\u5173\u7CFB\uFF0C\u8BA9\u5B83\u4EEC\u81EA\u5DF1\u51B3\u5B9A\u8981\u4E0D\u8981\u5F15\u529B\u3002\u6025\u7740\u89E3\u91CA\uFF0C\u901A\u5E38\u662F\u5728\u7528\u65E7\u7684\u6846\u67B6\u628A\u5B83\u4EEC\u90FD\u78E8\u5E73\u3002",
      "\u8FD8\u6709\uFF0C\u522B\u4E00\u76F4\u6405\u52A8\u3002\u661F\u4E91\u9700\u8981\u7684\u662F\u4E00\u6BB5\u5B89\u9759\u7684\u3001\u51B7\u7684\u3001\u6CA1\u6709\u4EBA\u52A8\u5B83\u7684\u65F6\u95F4\u3002\u4EC0\u4E48\u90FD\u4E0D\u505A\u7684\u90A3\u51E0\u5929\uFF0C\u5F80\u5F80\u6BD4\u8D76\u5DE5\u7684\u51E0\u5929\u66F4\u6709\u7528\u3002"
    ],
    links: [
      ["06 \u7559\u767D\u4E5F\u662F\u5185\u5BB9", "\u661F\u4E91\u7684\u4F53\u79EF\u5927\u534A\u662F\u7A7A\u7684\u3002"],
      ["04 \u9690\u55BB\u662F\u6377\u5F84", "\u65B0\u7684\u4E1C\u897F\u603B\u662F\u501F\u65E7\u7684\u5F62\u72B6\u51FA\u751F\u3002"],
      ["11 \u5DE5\u5177\u5373\u5668\u5B98", "\u5148\u6709\u4F1A\u505A\u7684\u624B\uFF0C\u624D\u6709\u660E\u767D\u7684\u8111\u5B50\u3002"]
    ]
  },
  {
    title: "\u7559\u767D\u4E5F\u662F\u5185\u5BB9",
    category: "\u521B\u9020",
    tags: ["\u7559\u767D", "\u547C\u5438", "\u4FE1\u4EFB"],
    space: [196, 62, 58],
    opener: "\u7A7A\u767D\u4E0D\u662F\u6CA1\u6709\u4E1C\u897F\uFF0C\u662F\u6CA1\u88AB\u586B\u6EE1\u7684\u5730\u65B9\uFF0C\u7528\u6765\u653E\u4F60\u7684\u4F4D\u7F6E\u3002",
    paragraphs: [
      "\u4E2D\u56FD\u753B\u6700\u8D35\u7684\u4E00\u7B14\u5E38\u5E38\u662F\u6CA1\u753B\u7684\u3002\u7EB8\u7684\u7A7A\u8BA9\u5C71\u6709\u4E86\u8FDC\uFF0C\u8BA9\u4EBA\u6709\u4E86\u53EF\u4EE5\u7AD9\u7684\u5730\u65B9\u3002\u5168\u753B\u6EE1\uFF0C\u773C\u775B\u5C31\u65E0\u5904\u843D\u811A\u3002\u4E00\u5F20\u753B\u91CC\uFF0C\u6700\u96BE\u7684\u5F80\u5F80\u4E0D\u662F\u753B\u4EC0\u4E48\uFF0C\u662F\u5FCD\u4F4F\u4E0D\u753B\u3002",
      "\u8BED\u8A00\u4E5F\u4E00\u6837\u3002\u8BDD\u8BF4\u5F97\u592A\u6EE1\uFF0C\u542C\u7684\u4EBA\u53EA\u80FD\u70B9\u5934\uFF1B\u7559\u4E00\u9053\u7F1D\uFF0C\u4ED6\u624D\u9700\u8981\u81EA\u5DF1\u8D70\u8FC7\u53BB\u3002\u8D70\u8FC7\u6765\u7684\u4E1C\u897F\u624D\u7559\u5F97\u4F4F\uFF0C\u70B9\u5934\u7684\u4E1C\u897F\u7B2C\u4E8C\u5929\u5C31\u5FD8\u4E86\u3002\u8BDD\u8BF4\u5C3D\u7684\u5730\u65B9\uFF0C\u5173\u7CFB\u4E5F\u5C31\u505C\u5728\u90A3\u513F\u4E86\u3002",
      "\u7559\u767D\u662F\u4E00\u79CD\u4FE1\u4EFB\uFF1A\u76F8\u4FE1\u5BF9\u65B9\u4F1A\u8865\u4E0A\uFF0C\u800C\u4E14\u8865\u5F97\u6BD4\u4F60\u8BF4\u51FA\u6765\u7684\u597D\u3002\u7559\u767D\u4ECE\u6765\u4E0D\u662F\u7701\u4E8B\uFF0C\u800C\u662F\u628A\u81EA\u5DF1\u5F80\u540E\u653E\u4E00\u70B9\uFF0C\u817E\u51FA\u5730\u65B9\u7ED9\u522B\u4EBA\u3002\u8FD9\u4EFD\u4FE1\u4EFB\u591A\u534A\u4F1A\u5151\u73B0\uFF0C\u4EBA\u4E00\u65E6\u88AB\u4FE1\u4EFB\uFF0C\u5F80\u5F80\u8865\u5F97\u66F4\u8BA4\u771F\u3002"
    ],
    links: [
      ["07 \u65F6\u95F4\u662F\u6F6E\u6C50", "\u505C\u987F\u4E5F\u5360\u7740\u65F6\u95F4\uFF0C\u800C\u4E14\u66F4\u91CD\u3002"],
      ["05 \u521B\u9020\u7684\u661F\u4E91", "\u672A\u51DD\u6210\u7684\u5730\u65B9\u624D\u7559\u5F97\u4F4F\u60F3\u8C61\u3002"],
      ["03 \u8BED\u8A00\u7684\u661F\u56FE", "\u6CA1\u8BF4\u51FA\u53E3\u7684\u534A\u53E5\u66F4\u6709\u529B\u3002"]
    ]
  },
  {
    title: "\u65F6\u95F4\u662F\u6F6E\u6C50",
    category: "\u65F6\u95F4",
    tags: ["\u65F6\u95F4", "\u6F6E\u6C50", "\u8282\u594F"],
    space: [-72, -132, 66],
    opener: "\u949F\u8868\u662F\u76F4\u7EBF\uFF0C\u6D3B\u7740\u662F\u6F6E\u6C50\u3002",
    paragraphs: [
      "\u540C\u4E00\u5C0F\u65F6\uFF0C\u5728\u7B49\u4E00\u4E2A\u4EBA\u548C\u5728\u5199\u4E00\u6BB5\u8BDD\u91CC\uFF0C\u957F\u5EA6\u5B8C\u5168\u4E0D\u540C\u3002\u65F6\u95F4\u4E0D\u662F\u5747\u5300\u7684\u4ECB\u8D28\uFF0C\u5B83\u968F\u6CE8\u610F\u529B\u3001\u671F\u5F85\u4E0E\u6050\u60E7\u6539\u53D8\u5BC6\u5EA6\u3002\u96BE\u71AC\u7684\u65E5\u5B50\u4F1A\u88AB\u62C9\u957F\uFF0C\u987A\u5229\u7684\u65E5\u5B50\u4F1A\u7F29\u6210\u4E00\u56E2\u3002\u8BB0\u5FC6\u91CC\u90A3\u51E0\u5E74\u7684\u539A\u8584\uFF0C\u4E5F\u7531\u6B64\u4E0D\u540C\u3002",
      "\u6F6E\u6C50\u6709\u4E2A\u597D\u5904\uFF1A\u9000\u4E0B\u53BB\uFF0C\u8FD8\u4F1A\u56DE\u6765\u3002\u65E7\u4E8B\u6BCF\u9694\u51E0\u5E74\u91CD\u65B0\u6F2B\u4E0A\u6765\u4E00\u6B21\uFF0C\u4F4D\u7F6E\u4E00\u6837\uFF0C\u6C34\u4E0D\u4E00\u6837\u3002\u4E0A\u4E00\u6B21\u4F60\u53EA\u662F\u88AB\u6DF9\uFF0C\u8FD9\u4E00\u6B21\u4F60\u77E5\u9053\u8BE5\u7AD9\u5728\u54EA\u91CC\u3002",
      "\u6240\u4EE5\u4E0E\u5176\u7BA1\u7406\u65F6\u95F4\uFF0C\u4E0D\u5982\u5B66\u4F1A\u770B\u6F6E\u3002\u6DA8\u7684\u65F6\u5019\u505A\u4E8B\uFF0C\u9000\u7684\u65F6\u5019\u6536\u62FE\uFF0C\u522B\u5728\u4F4E\u6F6E\u91CC\u8D23\u602A\u81EA\u5DF1\u3002\u4F4E\u6F6E\u4E0D\u662F\u5931\u8D25\uFF0C\u662F\u8FD9\u4E00\u6BB5\u65F6\u95F4\u7684\u7269\u7406\u72B6\u6001\u3002\u8BA4\u6E05\u8FD9\u4E00\u70B9\uFF0C\u5F88\u591A\u81EA\u8D23\u5C31\u6CA1\u6709\u5FC5\u8981\u4E86\u3002"
    ],
    links: [
      ["02 \u8BB0\u5FC6\u7684\u6697\u7269\u8D28", "\u9000\u6F6E\u65F6\u65E7\u7269\u4F1A\u91CD\u65B0\u9732\u51FA\u6765\u3002"],
      ["08 \u68A6\u7684\u5F15\u529B\u6CE2", "\u591C\u91CC\u6F6E\u4F4D\u6700\u9AD8\uFF0C\u8239\u5BB9\u6613\u8D70\u951A\u3002"],
      ["10 \u8EAB\u4F53\u7684\u7A7A\u95F4\u611F", "\u8EAB\u4F53\u662F\u552F\u4E00\u4E0D\u9700\u8981\u4E0A\u5F26\u7684\u949F\u3002"]
    ]
  },
  {
    title: "\u68A6\u7684\u5F15\u529B\u6CE2",
    category: "\u65F6\u95F4",
    tags: ["\u68A6", "\u591C", "\u5F62\u53D8"],
    space: [-128, -68, -104],
    opener: "\u68A6\u91CC\u6CA1\u6709\u903B\u8F91\uFF0C\u4F46\u6709\u8D28\u91CF\u3002\u4F60\u9192\u6765\u8BB0\u5F97\u7684\u4E0D\u662F\u60C5\u8282\uFF0C\u662F\u88AB\u4EC0\u4E48\u538B\u8FC7\u3002",
    paragraphs: [
      "\u5F15\u529B\u6CE2\u662F\u4E24\u5757\u5F88\u91CD\u7684\u4E1C\u897F\u76F8\u649E\uFF0C\u8FDC\u5904\u7684\u6C34\u9762\u8DDF\u7740\u8F7B\u8F7B\u4E00\u98A4\u3002\u68A6\u6709\u70B9\u50CF\u8FD9\u6837\uFF1A\u767D\u5929\u4E0D\u80AF\u78B0\u7684\u4E24\u4E2A\u5FF5\u5934\uFF0C\u5728\u591C\u91CC\u649E\u4E0A\uFF0C\u4F60\u53EA\u6536\u5230\u4E00\u5708\u6D9F\u6F2A\u3002\u6D9F\u6F2A\u5F88\u8F7B\uFF0C\u53EF\u5B83\u6765\u81EA\u5F88\u8FDC\u7684\u5730\u65B9\u3002",
      "\u89E3\u68A6\u4E8E\u662F\u4E0D\u5FC5\u9010\u6761\u7FFB\u8BD1\u3002\u95EE\u5B83\u662F\u4EC0\u4E48\u611F\u89C9\uFF0C\u6BD4\u95EE\u5B83\u662F\u4EC0\u4E48\u610F\u601D\u66F4\u63A5\u8FD1\u3002\u610F\u4E49\u4E0A\u7684\u7B54\u6848\u5F88\u5BB9\u6613\u7F16\uFF0C\u611F\u89C9\u4E0D\u5BB9\u6613\u3002\u68A6\u4E0D\u63D0\u4F9B\u7ED3\u8BBA\uFF0C\u5B83\u53EA\u662F\u628A\u90A3\u4E2A\u5F62\u72B6\u6446\u5230\u4F60\u9762\u524D\uFF0C\u8BA9\u4F60\u5728\u6CA1\u6CD5\u8EB2\u7684\u65F6\u5019\u770B\u4E00\u773C\u3002",
      "\u90A3\u79CD\u611F\u89C9\u901A\u5E38\u6709\u5F62\u72B6\u3002\u800C\u5F62\u72B6\uFF0C\u5F80\u5F80\u5C31\u662F\u4F60\u767D\u5929\u7ED5\u5F00\u7684\u90A3\u4EF6\u4E8B\u3002\u7ED5\u5F00\u662F\u56E0\u4E3A\u5B83\u592A\u5927\uFF0C\u4E0D\u662F\u56E0\u4E3A\u5B83\u4E0D\u91CD\u8981\u3002\u7ED5\u5F00\u4E5F\u4E0D\u7B49\u4E8E\u7ED5\u8FC7\uFF0C\u5B83\u53EA\u662F\u6362\u4E86\u4E2A\u65B9\u5411\u56DE\u6765\u3002"
    ],
    links: [
      ["07 \u65F6\u95F4\u662F\u6F6E\u6C50", "\u68A6\u91CC\u65F6\u95F4\u88AB\u62C9\u957F\u53C8\u88AB\u538B\u6241\u3002"],
      ["09 \u81EA\u6211\u7684\u955C\u50CF", "\u68A6\u628A\u81EA\u6211\u6298\u4E86\u4E00\u9053\u5F2F\u3002"],
      ["02 \u8BB0\u5FC6\u7684\u6697\u7269\u8D28", "\u6D9F\u6F2A\u4ECE\u770B\u4E0D\u89C1\u7684\u8D28\u91CF\u90A3\u91CC\u6765\u3002"]
    ]
  },
  {
    title: "\u81EA\u6211\u7684\u955C\u50CF",
    category: "\u8BA4\u77E5",
    tags: ["\u81EA\u6211", "\u955C\u5B50", "\u53CD\u8EAB"],
    space: [34, -108, -116],
    opener: "\u955C\u5B50\u4ECE\u4E0D\u544A\u8BC9\u4F60\u771F\u76F8\uFF0C\u53EA\u544A\u8BC9\u4F60\u4E00\u4E2A\u5DE6\u53F3\u98A0\u5012\u7684\u4F60\u3002",
    paragraphs: [
      "\u81EA\u6211\u4E0D\u662F\u4E00\u4EF6\u80FD\u62FF\u5728\u624B\u91CC\u7684\u4E1C\u897F\uFF0C\u5B83\u53EA\u5728\u4EA4\u754C\u5904\u51FA\u73B0\uFF1A\u5728\u4F60\u8BF4\u51FA\u201C\u6211\u4E0D\u559C\u6B22\u8FD9\u4E2A\u201D\u7684\u4E00\u77AC\u95F4\uFF0C\u5728\u522B\u4EBA\u590D\u8FF0\u4F60\u8BDD\u7684\u65F6\u5019\u3002\u5B83\u4E0D\u662F\u540D\u8BCD\uFF0C\u662F\u52A8\u8BCD\uFF0C\u53EA\u5728\u4F60\u78B0\u5230\u4EC0\u4E48\u7684\u65F6\u5019\u624D\u663E\u5F71\u3002\u72EC\u5904\u4E45\u4E86\uFF0C\u4EBA\u4F1A\u4EE5\u4E3A\u81EA\u5DF1\u662F\u5B8C\u6574\u7684\uFF0C\u4E00\u51FA\u95E8\u5C31\u9732\u9985\u3002",
      "\u8BA4\u8BC6\u81EA\u5DF1\uFF0C\u4E8E\u662F\u603B\u5E26\u7740\u504F\u5DEE\u3002\u50CF\u7167\u955C\u5B50\u7CFB\u9886\u5E26\uFF0C\u4F60\u4EE5\u4E3A\u5728\u5DE6\u8FB9\uFF0C\u624B\u5374\u4F38\u5411\u53F3\u8FB9\u3002\u8981\u6821\u6B63\uFF0C\u53EA\u80FD\u501F\u7B2C\u4E8C\u4E2A\u9762\uFF1A\u4E00\u4E2A\u80AF\u8BF4\u5B9E\u8BDD\u7684\u4EBA\uFF0C\u4E00\u4EF6\u505A\u51FA\u6765\u624D\u770B\u5F97\u89C1\u7ED3\u679C\u7684\u4E8B\u3002",
      "\u522B\u4EBA\u8EAB\u4E0A\u6700\u523A\u773C\u7684\u90A3\u5904\uFF0C\u5E38\u5E38\u5C31\u662F\u4F60\u81EA\u5DF1\u7684\u5F62\u72B6\u3002\u4F60\u6C14\u4ED6\u4EC0\u4E48\uFF0C\u591A\u534A\u662F\u4F60\u8EAB\u4E0A\u4E5F\u6709\u3001\u53C8\u4E0D\u80AF\u627F\u8BA4\u7684\u90A3\u4E00\u70B9\u3002\u627F\u8BA4\u4E86\uFF0C\u90A3\u5904\u523A\u5C31\u8F6F\u4E0B\u6765\uFF0C\u53D8\u6210\u4E00\u6761\u53EF\u4EE5\u5546\u91CF\u7684\u8FB9\u754C\u3002"
    ],
    links: [
      ["10 \u8EAB\u4F53\u7684\u7A7A\u95F4\u611F", "\u955C\u5B50\u91CC\u5148\u6709\u8EAB\u4F53\uFF0C\u624D\u6709\u4E2A\u6211\u3002"],
      ["13 \u7761\u524D\u7684\u5FAE\u5149", "\u591C\u91CC\u81EA\u6211\u8BF4\u8BDD\u6700\u5C0F\u58F0\u3002"],
      ["03 \u8BED\u8A00\u7684\u661F\u56FE", "\u80FD\u53EB\u51FA\u540D\u5B57\u7684\u60C5\u7EEA\u624D\u5C5E\u4E8E\u6211\u3002"]
    ]
  },
  {
    title: "\u8EAB\u4F53\u7684\u7A7A\u95F4\u611F",
    category: "\u8EAB\u4F53",
    tags: ["\u8EAB\u4F53", "\u7A7A\u95F4", "\u5C3A\u5EA6"],
    space: [-186, -46, 34],
    opener: "\u5728\u6CA1\u6709\u5C3A\u5B50\u4E4B\u524D\uFF0C\u7A7A\u95F4\u662F\u7528\u8EAB\u4F53\u91CF\u7684\uFF1A\u4E00\u62C3\u3001\u4E00\u6B65\u3001\u4E00\u58F0\u558A\u80FD\u5230\u7684\u5730\u65B9\u3002",
    paragraphs: [
      "\u623F\u95F4\u591A\u5927\uFF0C\u4E0D\u770B\u9762\u79EF\uFF0C\u770B\u4F60\u80FD\u5728\u54EA\u91CC\u8EBA\u4E0B\u3001\u5728\u54EA\u91CC\u8F6C\u8EAB\u3001\u4ECE\u54EA\u91CC\u770B\u89C1\u95E8\u3002\u8EAB\u4F53\u5148\u8BB0\u4F4F\u5730\u56FE\uFF0C\u8111\u5B50\u540E\u8865\u5750\u6807\u3002\u642C\u8FDB\u4E00\u95F4\u65B0\u623F\uFF0C\u6700\u5148\u786E\u5B9A\u4F4D\u7F6E\u7684\u5E38\u5E38\u662F\u5E8A\u3002",
      "\u8FD9\u4E5F\u662F\u4E45\u5750\u8BA9\u4EBA\u604D\u60DA\u7684\u539F\u56E0\uFF1A\u8EAB\u4F53\u4E0D\u52A8\uFF0C\u7A7A\u95F4\u5C31\u4E0D\u518D\u4ECE\u5B83\u8EAB\u4E0A\u957F\u51FA\u6765\uFF0C\u53EA\u5269\u5C4F\u5E55\u4E0A\u90A3\u7247\u5E73\u7684\u3002\u5E73\u7684\u770B\u4E45\u4E86\uFF0C\u4EBA\u4F1A\u4EE5\u4E3A\u81EA\u5DF1\u4E5F\u6CA1\u6709\u539A\u5EA6\u3002\u8EAB\u4F53\u4E00\u505C\uFF0C\u5C3A\u5EA6\u5C31\u4EA4\u4E86\u51FA\u53BB\uFF0C\u4EA4\u7ED9\u522B\u4EBA\u753B\u7684\u56FE\u3002\u4EBA\u9700\u8981\u4E0D\u65F6\u6362\u4E00\u4E2A\u7A7A\u95F4\uFF0C\u8BA9\u8EAB\u4F53\u91CD\u65B0\u6709\u673A\u4F1A\u8BF4\u8BDD\u3002",
      "\u7AD9\u8D77\u6765\u8D70\u4E24\u6B65\uFF0C\u4E16\u754C\u4F1A\u91CD\u65B0\u6709\u539A\u5EA6\uFF0C\u4EBA\u5728\u91CC\u9762\u4E5F\u624D\u6709\u4F4D\u7F6E\u3002\u8D70\u5ECA\u7684\u957F\u5EA6\u3001\u53F0\u9636\u7684\u9AD8\u5EA6\uFF0C\u90FD\u8981\u9760\u811A\u91CD\u65B0\u786E\u8BA4\u4E00\u904D\u3002\u8FD9\u4E9B\u4E8B\u4E0D\u7528\u8BB0\uFF0C\u811A\u81EA\u5DF1\u77E5\u9053\u3002"
    ],
    links: [
      ["11 \u5DE5\u5177\u5373\u5668\u5B98", "\u624B\u4F38\u51FA\u53BB\uFF0C\u7A7A\u95F4\u624D\u88AB\u91CF\u51FA\u6765\u3002"],
      ["13 \u7761\u524D\u7684\u5FAE\u5149", "\u8EBA\u4E0B\u65F6\u91CD\u65B0\u4E08\u91CF\u5E8A\u548C\u5929\u82B1\u677F\u3002"],
      ["07 \u65F6\u95F4\u662F\u6F6E\u6C50", "\u547C\u5438\u662F\u6700\u77ED\u7684\u4E00\u6B21\u6DA8\u843D\u3002"]
    ]
  },
  {
    title: "\u5DE5\u5177\u5373\u5668\u5B98",
    category: "\u8EAB\u4F53",
    tags: ["\u5DE5\u5177", "\u5668\u5B98", "\u5EF6\u4F38"],
    space: [-140, 12, 108],
    opener: "\u76F2\u4EBA\u7684\u624B\u6756\u4E0D\u662F\u5DE5\u5177\uFF0C\u662F\u4ED6\u4F38\u51FA\u53BB\u7684\u4E00\u622A\u8EAB\u4F53\u3002",
    paragraphs: [
      "\u4EBA\u5BF9\u5DE5\u5177\u7684\u4F7F\u7528\uFF0C\u5F88\u5FEB\u5C31\u6C89\u5230\u610F\u8BC6\u4E0B\u9762\u3002\u5199\u5B57\u4E45\u4E86\uFF0C\u7B14\u5C16\u7684\u963B\u529B\u50CF\u6307\u5C16\u7684\u89E6\u89C9\uFF1B\u952E\u76D8\u719F\u4E86\uFF0C\u5FF5\u5934\u76F4\u63A5\u843D\u5728\u5C4F\u5E55\u4E0A\uFF0C\u4E2D\u95F4\u90A3\u5C42\u6D88\u5931\u4E86\u3002\u6D88\u5931\u4E0D\u662F\u574F\u4E8B\uFF0C\u5B83\u8BF4\u660E\u5DE5\u5177\u5DF2\u7ECF\u63A5\u4E0A\u4E86\u795E\u7ECF\u3002\u5230\u4E86\u90A3\u4E00\u6B65\uFF0C\u4EBA\u5BF9\u5DE5\u5177\u7684\u8BC4\u4EF7\u53EA\u5269\u987A\u624B\u4E0E\u4E0D\u987A\u624B\u3002",
      "\u6B63\u56E0\u5982\u6B64\uFF0C\u5DE5\u5177\u4ECE\u6765\u4E0D\u662F\u900F\u660E\u7684\u3002\u5B83\u653E\u5927\u67D0\u4E9B\u611F\u5B98\uFF0C\u4E5F\u8BA9\u53E6\u4E00\u4E9B\u9000\u5230\u80CC\u666F\u91CC\uFF0C\u4E45\u4E86\u4F60\u5206\u4E0D\u6E05\u54EA\u4E2A\u662F\u5148\u5929\u7684\u3002\u4E00\u4E2A\u4EBA\u7528\u60EF\u4E86\u4EC0\u4E48\uFF0C\u5C31\u4F1A\u4E0D\u81EA\u89C9\u5730\u6309\u5B83\u7684\u5F62\u72B6\u601D\u8003\u3002",
      "\u9009\u5DE5\u5177\uFF0C\u5176\u5B9E\u662F\u5728\u9009\u5F80\u540E\u8981\u957F\u51FA\u54EA\u4E9B\u5668\u5B98\u3002\u6362\u4E00\u4EF6\u5DE5\u5177\uFF0C\u77ED\u65F6\u95F4\u91CC\u4F1A\u89C9\u5F97\u7B28\uFF0C\u90A3\u662F\u65B0\u5668\u5B98\u8FD8\u6CA1\u957F\u597D\u7684\u75D2\u3002\u75D2\u8FC7\u4E4B\u540E\uFF0C\u624B\u5C31\u591A\u4E86\u4E00\u79CD\u65B0\u7684\u53EF\u80FD\u3002"
    ],
    links: [
      ["05 \u521B\u9020\u7684\u661F\u4E91", "\u5DE5\u5177\u51B3\u5B9A\u661F\u4E91\u80FD\u88AB\u770B\u89C1\u7684\u6CE2\u6BB5\u3002"],
      ["12 \u77E5\u8BC6\u7684\u8FB9\u754C", "\u671B\u8FDC\u955C\u628A\u8FB9\u754C\u5F80\u5916\u63A8\u4E86\u4E00\u5BF8\u3002"],
      ["10 \u8EAB\u4F53\u7684\u7A7A\u95F4\u611F", "\u5668\u5B98\u603B\u8981\u56DE\u5230\u8EAB\u4F53\u91CC\u627E\u4F4D\u7F6E\u3002"]
    ]
  },
  {
    title: "\u77E5\u8BC6\u7684\u8FB9\u754C",
    category: "\u77E5\u8BC6",
    tags: ["\u77E5\u8BC6", "\u8FB9\u754C", "\u672A\u77E5"],
    space: [-26, 204, -60],
    opener: "\u77E5\u8BC6\u4E0D\u662F\u4E00\u5EA7\u5C9B\u3002\u8FB9\u754C\u4E0D\u662F\u5899\uFF0C\u662F\u6D77\u5CB8\u7EBF\uFF1A\u77E5\u9053\u5F97\u8D8A\u591A\uFF0C\u80FD\u78B0\u5230\u6C34\u7684\u5730\u65B9\u8D8A\u957F\u3002",
    paragraphs: [
      "\u4E2D\u5FC3\u662F\u5B89\u5168\u7684\uFF0C\u4E5F\u662F\u91CD\u590D\u7684\u3002\u8D8A\u5F80\u91CC\u8D70\uFF0C\u8D8A\u53EA\u662F\u628A\u5DF2\u7ECF\u77E5\u9053\u7684\u4E8B\u518D\u8BF4\u4E00\u904D\uFF1B\u771F\u6B63\u957F\u51FA\u4E1C\u897F\u7684\u5730\u65B9\uFF0C\u603B\u5728\u201C\u8FD9\u91CC\u6211\u8FD8\u8BF4\u4E0D\u6E05\u201D\u7684\u90A3\u4E00\u5708\u3002\u8BF4\u4E0D\u6E05\u4E0D\u662F\u7F3A\u9677\uFF0C\u662F\u8FD8\u5728\u957F\u3002",
      "\u65E0\u77E5\u4E5F\u5C31\u4E0D\u7B97\u5931\u8D25\uFF0C\u5B83\u662F\u5DE5\u4F5C\u9762\u3002\u4E00\u4E2A\u4EBA\u5F00\u59CB\u89C9\u5F97\u201C\u6211\u5927\u6982\u77E5\u9053\u201D\u7684\u65F6\u5019\uFF0C\u901A\u5E38\u662F\u4ED6\u505C\u6B62\u63A5\u89E6\u8FB9\u754C\u7684\u65F6\u5019\u3002\u4ECE\u90A3\u4E00\u523B\u8D77\uFF0C\u4ED6\u8BB2\u5F97\u8D8A\u591A\uFF0C\u5B66\u5230\u7684\u8D8A\u5C11\u3002\u8BF4\u5F97\u6F02\u4EAE\u603B\u662F\u5BB9\u6613\u7684\uFF0C\u8BF4\u5F97\u51FA\u81EA\u5DF1\u4E0D\u61C2\u4EC0\u4E48\u624D\u96BE\u3002",
      "\u4FDD\u6301\u4E00\u70B9\u8BF4\u4E0D\u6E05\u7684\u5730\u65B9\uFF0C\u6BD4\u4FDD\u6301\u7ED3\u8BBA\u66F4\u8D39\u52B2\uFF0C\u4E5F\u66F4\u503C\u5F97\u3002\u7ED3\u8BBA\u4F1A\u66FF\u4F60\u51B3\u5B9A\u770B\u4EC0\u4E48\uFF0C\u95EE\u9898\u4E0D\u4F1A\u3002\u95EE\u9898\u53EA\u4F1A\u628A\u4F60\u5E26\u5230\u4E0B\u4E00\u4E2A\u8FD8\u6CA1\u753B\u597D\u7684\u5730\u65B9\uFF0C\u90A3\u91CC\u6CA1\u6709\u5B89\u5168\u611F\uFF0C\u4E5F\u6CA1\u6709\u539F\u5730\u3002"
    ],
    links: [
      ["01 \u6CE8\u610F\u529B\u7684\u5F15\u529B", "\u8FB9\u754C\u662F\u6CE8\u610F\u529B\u505C\u4E0B\u6765\u7684\u5730\u65B9\u3002"],
      ["03 \u8BED\u8A00\u7684\u661F\u56FE", "\u8BF4\u4E0D\u6E05\u7684\u90A3\u5708\u5C31\u5728\u754C\u5916\u3002"],
      ["11 \u5DE5\u5177\u5373\u5668\u5B98", "\u6BCF\u4EF6\u65B0\u5DE5\u5177\u90FD\u5212\u4E00\u6761\u65B0\u5CB8\u7EBF\u3002"]
    ]
  },
  {
    title: "\u7761\u524D\u7684\u5FAE\u5149",
    category: "\u751F\u6D3B",
    tags: ["\u7761\u524D", "\u5FAE\u5149", "\u6536\u5C3E"],
    space: [66, -164, -56],
    opener: "\u7761\u524D\u90A3\u5341\u5206\u949F\uFF0C\u662F\u4E00\u5929\u91CC\u552F\u4E00\u6CA1\u4EBA\u6765\u8BA4\u9886\u7684\u5730\u65B9\u3002",
    paragraphs: [
      "\u767D\u5929\u7684\u5FF5\u5934\u90FD\u5E26\u7740\u4EFB\u52A1\u3002\u5230\u8FD9\u65F6\u5019\u5B83\u4EEC\u677E\u5F00\u4E86\uFF0C\u5F00\u59CB\u81EA\u5DF1\u6392\u961F\uFF1A\u4E00\u4E9B\u5F88\u4E45\u6CA1\u60F3\u8D77\u7684\u4E8B\uFF0C\u5FFD\u7136\u56DE\u6765\u5750\u4E00\u4F1A\u513F\u3002\u4E0D\u8BF7\u81EA\u6765\uFF0C\u5374\u4E5F\u4E0D\u5435\u95F9\u3002\u767D\u5929\u5B83\u4EEC\u6CA1\u8D44\u683C\u6392\u961F\uFF0C\u53EA\u80FD\u88AB\u538B\u7740\u3002",
      "\u8FD9\u65F6\u5019\u4E0D\u9002\u5408\u89E3\u51B3\u4EC0\u4E48\u3002\u9002\u5408\u8BA9\u5B83\u4EEC\u8FC7\u4E00\u904D\uFF0C\u50CF\u7761\u524D\u6E05\u70B9\u53E3\u888B\u91CC\u7684\u4E1C\u897F\u3002\u4E0D\u5FC5\u8BC4\u5224\uFF0C\u4E5F\u4E0D\u5FC5\u8BB0\u4E0B\uFF0C\u8BA9\u5B83\u4EEC\u77E5\u9053\u81EA\u5DF1\u88AB\u770B\u89C1\u8FC7\u5C31\u591F\u4E86\u3002\u6E05\u70B9\u5B8C\u4E86\uFF0C\u53E3\u888B\u8FD8\u662F\u90A3\u4E9B\u4E1C\u897F\uFF0C\u4EBA\u5374\u8F7B\u4E86\u3002",
      "\u6240\u4EE5\u5149\u8981\u5C0F\u3002\u5927\u706F\u4E00\u4EAE\uFF0C\u4E16\u754C\u53C8\u5F00\u59CB\u5411\u4F60\u8981\u4E1C\u897F\u4E86\u3002\u7559\u4E00\u76CF\u5C0F\u7684\uFF0C\u53EA\u591F\u7167\u89C1\u81EA\u5DF1\uFF0C\u4E0D\u591F\u7167\u89C1\u660E\u5929\u7684\u6E05\u5355\u3002\u8FD9\u4E00\u5C0F\u6BB5\u65F6\u95F4\u91CC\uFF0C\u4EBA\u4E0D\u6B20\u4EFB\u4F55\u4EBA\u4EC0\u4E48\u3002\u706F\u4E00\u5173\uFF0C\u5269\u4E0B\u7684\u90FD\u5F52\u660E\u5929\u3002"
    ],
    links: [
      ["08 \u68A6\u7684\u5F15\u529B\u6CE2", "\u5FAE\u5149\u662F\u5165\u68A6\u7684\u6E21\u53E3\u3002"],
      ["06 \u7559\u767D\u4E5F\u662F\u5185\u5BB9", "\u4E00\u5929\u6700\u540E\u7A7A\u51FA\u6765\u7684\u90A3\u5757\u5730\u65B9\u3002"],
      ["09 \u81EA\u6211\u7684\u955C\u50CF", "\u7184\u706F\u524D\u770B\u89C1\u7684\u81EA\u5DF1\u6700\u8BDA\u5B9E\u3002"]
    ]
  }
];
function toFrontmatter(def) {
  return [
    "---",
    `title: ${def.title}`,
    `category: ${def.category}`,
    `tags: [${def.tags.join(", ")}]`,
    `space: [${def.space.join(", ")}]`,
    `created: ${SEED_DATE}`,
    "---"
  ].join("\n");
}
function toContent(def) {
  const body = [`# ${def.title}`, "", `> ${def.opener}`, ""];
  for (const paragraph of def.paragraphs) body.push(paragraph, "");
  body.push("## \u4E0E\u8FD9\u4E9B\u60F3\u6CD5\u76F8\u8FDE", "");
  for (const [target, relation] of def.links) {
    body.push(`- [[${target}]] \u2014 ${relation}`);
  }
  body.push("");
  return `${toFrontmatter(def)}

${body.join("\n")}`;
}
var pad2 = (n) => n < 10 ? `0${n}` : String(n);
var SEED_NOTES = NOTE_DEFS.map((def, index) => {
  const name = `${pad2(index)} ${def.title}`;
  return {
    path: `${SEED_FOLDER2}/${name}.md`,
    name,
    title: def.title,
    category: def.category,
    tags: def.tags.slice(),
    space: def.space.slice(),
    content: toContent(def)
  };
});
var inflight = null;
function warn(message, error) {
  if (typeof console !== "undefined" && typeof console.warn === "function") {
    console.warn(`[handverse] ${message}`, error);
  }
}
function toVaultPath(input) {
  return String(input || "").replace(/\\/g, "/").split("/").map((segment) => segment.trim()).filter((segment) => segment && segment !== "." && segment !== "..").join("/");
}
async function pathExists(vault, path) {
  try {
    if (vault.getAbstractFileByPath(path)) return true;
  } catch (error) {
  }
  const adapter = vault.adapter;
  if (adapter && typeof adapter.exists === "function") {
    try {
      return !!await adapter.exists(path);
    } catch (error) {
      return false;
    }
  }
  return false;
}
async function ensureFolder(vault, folderPath) {
  const segments = folderPath.split("/").filter(Boolean);
  let cursor = "";
  for (const segment of segments) {
    cursor = cursor ? `${cursor}/${segment}` : segment;
    if (await pathExists(vault, cursor)) continue;
    try {
      await vault.createFolder(cursor);
    } catch (error) {
      if (await pathExists(vault, cursor)) continue;
      warn(`\u65E0\u6CD5\u521B\u5EFA\u6587\u4EF6\u5939 ${cursor}`, error);
      return false;
    }
  }
  return true;
}
async function createMissingNotes(vault) {
  const created = [];
  for (const note of SEED_NOTES) {
    try {
      if (await pathExists(vault, note.path)) continue;
      await vault.create(note.path, note.content);
      created.push(note.path);
    } catch (error) {
      if (await pathExists(vault, note.path)) continue;
      warn(`\u65E0\u6CD5\u5199\u5165\u793A\u4F8B\u7B14\u8BB0 ${note.path}`, error);
    }
  }
  return created;
}
async function seedNow(vault) {
  const folderPath = toVaultPath(SEED_FOLDER2);
  if (!folderPath) return [];
  if (!await ensureFolder(vault, folderPath)) return [];
  return createMissingNotes(vault);
}
async function ensureSeedNotes(app) {
  const vault = app && app.vault;
  if (!vault || typeof vault.create !== "function") return [];
  if (inflight) return inflight;
  const run = seedNow(vault).catch((error) => {
    warn("\u793A\u4F8B\u7B14\u8BB0\u521D\u59CB\u5316\u5931\u8D25", error);
    return [];
  });
  inflight = run;
  try {
    return await run;
  } finally {
    if (inflight === run) inflight = null;
  }
}

// src/view.js
var VIEW_TYPE = "handverse-view";
var MODE_ICONS = {
  centralized: `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="14" cy="14" r="2.6"/><path d="M14 11.4V4M14 16.6v7.4M11.4 14H4M16.6 14H24M12.2 12.2 6.3 6.3M15.8 15.8l5.9 5.9M15.8 12.2l5.9-5.9M12.2 15.8l-5.9 5.9"/><circle cx="5" cy="5" r="1.1"/><circle cx="23" cy="5" r="1.1"/><circle cx="5" cy="23" r="1.1"/><circle cx="23" cy="23" r="1.1"/></svg>`,
  decentralized: `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="9" cy="10" r="2.2"/><circle cx="19.5" cy="8.5" r="1.6"/><circle cx="18" cy="19.5" r="2.2"/><circle cx="8" cy="20" r="1.4"/><path d="M11.1 10.4l6.7-1.4M9.7 12l6.4 6M9.4 18.2l.7-6.1M18 17.4l1-6.6"/></svg>`,
  distributed: `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="5" cy="9" r="1.2"/><circle cx="14" cy="5" r="1.4"/><circle cx="23" cy="10" r="1.1"/><circle cx="8" cy="21" r="1.5"/><circle cx="18" cy="17" r="1.2"/><circle cx="24" cy="22" r="1.3"/><circle cx="14" cy="13" r="1.1"/><path d="M6 9.8l6.7-3.8M15.2 5.7l6.7 3.6M22.6 11l-3.7 5M18 18.2l-8.7 1.9M7.5 20.3l5.8-6.4M15.1 13.9l-1-7M15 14.2l7.7 7M14.2 12.2l-5.5-2.7"/></svg>`
};
var clamp3 = (n, min, max) => Math.max(min, Math.min(max, n));
var DEFAULT_DWELL_MS = 1500;
var DWELL_GRACE_MS = 300;
var POINTER_SLOP = 8;
var UNDO_WINDOW_MS = 6e4;
var HandVerseView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.mode = plugin.settings.mode || "decentralized";
    this.graph = { nodes: [], links: [], totalNotes: 0, truncated: false };
    this.positions = {};
    this.lastLayoutMode = "";
    this.renderer = null;
    this.tracker = null;
    this.cameraOn = false;
    this.cameraStarting = false;
    this.hoverId = null;
    this.pointerInside = false;
    this.pointerDrag = null;
    this.press = null;
    this.handPinchPrev = false;
    this.handPress = null;
    this.handDrag = null;
    this.handSmooth = null;
    this.lastHandAt = 0;
    this.lastGraphAt = 0;
    this.rebuildTimer = null;
    this.rebuildQueued = false;
    this.loadingGraph = false;
    this.loadToken = 0;
    this.destroyed = false;
    this.helpOpen = false;
    this.hintTimer = null;
    this.cameraDevices = [];
    this.cameraCycleIndex = 0;
    this.lastCameraStatus = null;
    this.handActive = false;
    this.pointerActive = false;
    this.flipX = !!plugin.settings.flipX;
    this.dwellMs = clamp3(Number(plugin.settings.dwellMs) || DEFAULT_DWELL_MS, 600, 3e3);
    this.applyMagnetSetting(plugin.settings.magnet);
    this.hoverInput = "";
    this.peacePrev = false;
    this.openHistory = [];
    this.wheelOpen = false;
    this.wheelNode = null;
    this.wheelAnchor = { x: 0, y: 0 };
    this.wheelHoverId = null;
    this.wheelHoverStartedAt = 0;
    this.wheelOpenedAt = 0;
    this.wheelProgress = 0;
    this.wheelMouseHover = null;
    this.globalHandEnabled = !!plugin.settings.globalHand;
    this.globalOverlay = null;
    this.globalCtx = null;
    this.globalVisible = false;
    this.globalCursor = { has: false, x: 0, y: 0, tx: 0, ty: 0, progress: 0, label: "" };
    this.globalDwellTarget = null;
    this.globalDwellAt = 0;
    this.globalLastAction = 0;
    this.globalPeacePrev = false;
    this.globalPinchPrev = false;
    this.globalWheelOpen = false;
    this.globalWheelAnchor = { x: 0, y: 0 };
    this.globalWheelItems = [];
    this.globalWheelRects = [];
    this.globalWheelHoverId = null;
    this.globalWheelHoverAt = 0;
    this.globalWheelProgress = 0;
    this.globalWheelOpenedAt = 0;
    this.globalFistStartedAt = 0;
    this.globalFistTriggered = false;
    this.globalPinchActive = false;
    this.globalPinchStartX = 0;
    this.globalPinchStartY = 0;
    this.globalPinchLastY = 0;
    this.globalPinchStartedAt = 0;
    this.globalPinchScrolled = false;
    this.globalPinchScroller = null;
    this.dwellNodeId = null;
    this.dwellStartedAt = 0;
    this.dwellOpened = false;
    this.dwellProgress = 0;
    this.dwellMissingAt = 0;
    this.mouseHoverNode = null;
    this.lastMouseNode = null;
    this.lastMouseNodeAt = 0;
    this.mouseDwellNodeId = null;
    this.mouseDwellStartedAt = 0;
    this.mouseDwellTimer = null;
    this.globalClickNode = null;
    this.pointerStart = null;
    this.searchQuery = "";
    this.searchFilter = "all";
    this.selectedNodeId = null;
    this.pathStartId = null;
    this.pathNodeIds = [];
    this.savedViews = Array.isArray(plugin.settings.savedViews) ? plugin.settings.savedViews : [];
    this.activeSavedViewId = plugin.settings.lastActiveViewId || "";
    this.pinnedNodeIds = Array.isArray(plugin.settings.pinnedNodeIds) ? plugin.settings.pinnedNodeIds : [];
    this.layoutBackup = null;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "\u624B\u5B87\u5B99";
  }
  getIcon() {
    return "hand";
  }
  syncTheme() {
    if (!this.renderer || !this.rootEl) return;
    const style = getComputedStyle(document.body);
    const read = (name, fallback) => style.getPropertyValue(name).trim() || fallback;
    this.renderer.setTheme({
      background: read("--background-primary"),
      secondary: read("--background-secondary"),
      text: read("--text-normal"),
      muted: read("--text-muted"),
      accent: read("--interactive-accent"),
      red: read("--color-red"),
      orange: read("--color-orange"),
      yellow: read("--color-yellow"),
      green: read("--color-green"),
      blue: read("--color-blue"),
      purple: read("--color-purple"),
      pink: read("--color-pink"),
      cyan: read("--color-cyan"),
      warn: read("--color-orange")
    });
  }
  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass("hv-leaf");
    this.buildUI();
    this.renderer = new HandField(this.sceneCanvas, this.mirrorCanvas, {
      mirrorFlip: this.flipX,
      motion: Number(this.plugin.settings.motion) || 0.55
    });
    this.syncTheme();
    this.themeObserver = new MutationObserver(() => this.syncTheme());
    this.themeObserver.observe(document.body, { attributes: true, attributeFilter: ["class", "data-theme"] });
    this.renderer.setMode(this.mode);
    this.renderer.setVideo(this.videoEl);
    this.bindInteractions();
    try {
      this.setupTracker();
    } catch (e) {
      console.error("Handverse tracker init", e);
      this.setCameraOverlay("error", "\u6444\u50CF\u5934\u6A21\u5757\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002");
      this.setStatus("error", "\u6A21\u5757\u9519\u8BEF");
    }
    await this.prepareVault();
    await this.rebuildGraph({ initial: true });
    if (this.plugin.settings.lastActiveViewId) await this.restoreSavedView(this.plugin.settings.lastActiveViewId);
    this.renderer.resize();
    this.renderer.start();
    this.hintTimer = window.setTimeout(() => this.hideGestureHint(), 14e3);
    this.applyGlobalHandSetting(this.globalHandEnabled);
    if (this.plugin.settings.autoStartCamera) {
      window.setTimeout(() => {
        if (!this.destroyed && !this.cameraOn) this.startCamera();
      }, 500);
    }
  }
  async onClose() {
    this.destroyed = true;
    this.themeObserver?.disconnect();
    clearTimeout(this.rebuildTimer);
    clearTimeout(this.hintTimer);
    clearTimeout(this.zoomHudTimer);
    this.clearMouseDwell();
    this.closeActionWheel();
    this.destroyGlobalOverlay();
    this.loadToken++;
    try {
      this.renderer?.destroy();
    } catch (e) {
      console.error("Handverse renderer", e);
    }
    try {
      await this.tracker?.dispose();
    } catch (e) {
      console.error("Handverse tracker", e);
    }
    this.renderer = null;
    this.tracker = null;
    this.contentEl.removeClass("hv-leaf");
  }
  /* ---------------------------------------------------------------- UI --- */
  buildUI() {
    const root = this.contentEl.createDiv({ cls: "hv-root" });
    root.dataset.mode = this.mode;
    root.dataset.camera = "off";
    this.rootEl = root;
    const topbar = root.createEl("header", { cls: "hv-topbar" });
    const brand = topbar.createDiv({ cls: "hv-brand" });
    brand.createSpan({ cls: "hv-brand-mark" });
    brand.createSpan({ cls: "hv-brand-name", text: "HANDVERSE" });
    brand.createSpan({ cls: "hv-brand-sep", text: "/" });
    brand.createSpan({ cls: "hv-brand-sub", text: "\u624B\u5B87\u5B99" });
    const actions = topbar.createDiv({ cls: "hv-top-actions" });
    this.statusChip = actions.createDiv({ cls: "hv-status-chip" });
    this.statusChip.dataset.state = "idle";
    this.statusDot = this.statusChip.createSpan({ cls: "hv-status-dot" });
    this.statusText = this.statusChip.createSpan({ cls: "hv-status-text", text: "\u672C\u5730" });
    this.refreshBtn = this.iconButton(actions, "refresh-cw", "\u91CD\u65B0\u626B\u63CF\u7B14\u8BB0", "refresh");
    this.cameraBtn = this.iconButton(actions, "camera", "\u5F00\u542F / \u5173\u95ED\u6444\u50CF\u5934", "camera");
    this.iconButton(actions, "circle-help", "\u64CD\u4F5C\u6307\u5357", "help");
    this.toolsButton = this.iconButton(actions, "panel-right", "\u5C55\u5F00\u56FE\u8C31\u5DE5\u5177", "tools");
    this.toolsButton.addClass("hv-tools-toggle");
    const stage = root.createEl("main", { cls: "hv-stage" });
    this.stageEl = stage;
    this.sceneCanvas = stage.createEl("canvas", { cls: "hv-scene" });
    this.sceneCanvas.setAttribute("aria-label", "\u4E09\u7EF4\u7B14\u8BB0\u661F\u56FE");
    stage.createDiv({ cls: "hv-vignette" });
    stage.createDiv({ cls: "hv-grain" });
    const corners = stage.createDiv({ cls: "hv-stage-corners" });
    for (let i = 0; i < 4; i++) corners.createEl("i");
    const caption = stage.createDiv({ cls: "hv-stage-caption" });
    caption.createSpan({ cls: "hv-stage-caption-en", text: "THE SHAPE OF THOUGHT" });
    caption.createSpan({ cls: "hv-stage-caption-zh", text: "\u98DF\u6307\u6307\u5411 \xB7 \u505C\u4F4F 1.5 \u79D2\u6253\u5F00" });
    this.loadingEl = stage.createDiv({ cls: "hv-loading" });
    this.loadingEl.dataset.visible = "true";
    this.loadingEl.createSpan({ cls: "hv-spinner" });
    this.loadingText = this.loadingEl.createSpan({ cls: "hv-loading-text", text: "\u6B63\u5728\u8BFB\u53D6\u7B14\u8BB0\u7684\u5F15\u529B\u2026" });
    this.emptyEl = stage.createDiv({ cls: "hv-empty" });
    this.emptyEl.dataset.visible = "false";
    this.emptyEl.createSpan({ cls: "hv-empty-kicker", text: "NO NOTES YET" });
    this.emptyEl.createEl("p", { text: "\u8FD9\u7247\u5B87\u5B99\u8FD8\u6CA1\u6709\u661F\u3002" });
    const seedBtn = this.emptyEl.createEl("button", { cls: "hv-primary-btn", text: "\u79CD\u4E0B 14 \u9897\u793A\u4F8B\u7B14\u8BB0" });
    seedBtn.dataset.action = "seed";
    this.tooltipEl = stage.createDiv({ cls: "hv-tooltip" });
    this.tooltipEl.dataset.visible = "false";
    this.tipKicker = this.tooltipEl.createSpan({ cls: "hv-tip-kicker", text: "NOTE \xB7 0 LINKS" });
    this.tipTitle = this.tooltipEl.createSpan({ cls: "hv-tip-title", text: "" });
    this.tipTags = this.tooltipEl.createSpan({ cls: "hv-tip-tags", text: "" });
    this.tipAction = this.tooltipEl.createSpan({ cls: "hv-tip-action", text: "\u70B9\u51FB \xB7 \u6253\u5F00" });
    const zoom = stage.createDiv({ cls: "hv-zoom" });
    this.zoomButton(zoom, "+", "\u653E\u5927", "zoom-in");
    this.zoomButton(zoom, "\u2212", "\u7F29\u5C0F", "zoom-out");
    this.zoomButton(zoom, "\u25CE", "\u56DE\u5230\u4E2D\u5FC3", "recenter");
    this.zoomPill = stage.createDiv({ cls: "hv-zoom-pill" });
    this.zoomPill.dataset.visible = "false";
    const bottom = stage.createDiv({ cls: "hv-bottom-status" });
    const nodeStat = bottom.createSpan({ cls: "hv-bottom-item" });
    this.nodeCountEl = nodeStat.createEl("b", { cls: "hv-node-count", text: "0" });
    nodeStat.appendText(" \u7B14\u8BB0");
    bottom.createSpan({ cls: "hv-bottom-divider" });
    const edgeStat = bottom.createSpan({ cls: "hv-bottom-item" });
    this.edgeCountEl = edgeStat.createEl("b", { cls: "hv-edge-count", text: "0" });
    edgeStat.appendText(" \u8FDE\u63A5");
    bottom.createSpan({ cls: "hv-bottom-divider" });
    this.bottomModeEl = bottom.createSpan({ cls: "hv-bottom-item hv-bottom-mode", text: "" });
    bottom.createSpan({ cls: "hv-bottom-divider" });
    bottom.createSpan({ cls: "hv-bottom-item hv-bottom-hint", text: "\u98DF\u6307\u6307\u5411 \xB7 \u505C\u4F4F 1.5 \u79D2\u6253\u5F00" });
    this.gestureHint = stage.createDiv({ cls: "hv-gesture-hint" });
    this.gestureHint.dataset.visible = "true";
    this.gestureHint.createSpan({ cls: "hv-gesture-finger" });
    this.gestureHint.createSpan({ text: "\u98DF\u6307\u6307\u5411\u7B14\u8BB0 \xB7 \u505C\u4F4F 1.5 \u79D2\u6253\u5F00" });
    const hintClose = this.gestureHint.createEl("button", { cls: "hv-hint-close", text: "\xD7" });
    hintClose.dataset.action = "dismiss-hint";
    hintClose.setAttribute("aria-label", "\u5173\u95ED");
    this.videoEl = stage.createEl("video", { cls: "hv-camera-source" });
    this.videoEl.playsInline = true;
    this.videoEl.muted = true;
    this.videoEl.autoplay = true;
    this.videoEl.setAttribute("playsinline", "");
    this.videoEl.setAttribute("muted", "");
    this.buildRail(root);
    this.buildHelp(root);
    this.updateCompactLayout();
    this.setToolsOpen(false);
    this.updateModeUI();
    this.refreshDwellCopy();
  }
  updateCompactLayout() {
    const width = this.rootEl.clientWidth;
    this.rootEl.dataset.compact = String(width > 0 && width < 700);
  }
  setToolsOpen(open) {
    this.rootEl.dataset.toolsOpen = String(open);
    const label = open ? "\u6536\u8D77\u56FE\u8C31\u5DE5\u5177" : "\u5C55\u5F00\u56FE\u8C31\u5DE5\u5177";
    this.toolsButton.setAttribute("aria-expanded", String(open));
    this.toolsButton.setAttribute("aria-label", label);
    this.toolsButton.title = label;
  }
  buildNodeMenu(stage) {
    this.nodeMenuEl = stage.createDiv({ cls: "hv-node-menu" });
    this.nodeMenuEl.dataset.visible = "false";
    const head = this.nodeMenuEl.createDiv({ cls: "hv-menu-head" });
    head.createSpan({ cls: "hv-menu-kicker", text: "NOTE ACTIONS" });
    this.nodeMenuTitle = head.createSpan({ cls: "hv-menu-title", text: "" });
    const list = this.nodeMenuEl.createDiv({ cls: "hv-menu-list" });
    this.menuButtons = /* @__PURE__ */ new Map();
    const actions = [
      ["open", "\u6253\u5F00\u7B14\u8BB0", "file-text"],
      ["copy", "\u590D\u5236 Wiki \u94FE\u63A5", "link"],
      ["reveal", "\u5728\u6587\u4EF6\u5217\u8868\u4E2D\u663E\u793A", "folder-open"]
    ];
    for (const [action, label, iconName] of actions) {
      const btn = list.createEl("button", { cls: "hv-menu-item" });
      btn.dataset.menuAction = action;
      const icon = btn.createSpan({ cls: "hv-menu-icon" });
      (0, import_obsidian.setIcon)(icon, iconName);
      btn.createSpan({ cls: "hv-menu-label", text: label });
      btn.createSpan({ cls: "hv-menu-progress" });
      this.menuButtons.set(action, btn);
    }
    this.nodeMenuOpen = false;
    this.menuNode = null;
    this.menuHoverAction = null;
    this.menuHoverStartedAt = 0;
    this.menuOpenedAt = 0;
    this.menuCooldownUntil = 0;
  }
  buildRail(root) {
    const rail = root.createEl("aside", { cls: "hv-rail" });
    const head = rail.createDiv({ cls: "hv-rail-head" });
    head.createSpan({ cls: "hv-kicker", text: "TOPOLOGIES OF THOUGHT" });
    const title = head.createEl("h1", { cls: "hv-title" });
    title.createSpan({ text: "\u601D\u60F3" });
    title.createSpan({ text: "\u62D3\u6251" });
    head.createEl("p", { cls: "hv-lede", html: "\u7B14\u8BB0\u4E0D\u662F\u6E05\u5355\u3002<br>\u5B83\u4EEC\u6709\u5F62\u72B6\uFF0C\u4E5F\u4F1A\u56DE\u5E94\u4F60\u7684\u624B\u3002" });
    const search = rail.createDiv({ cls: "hv-search-block" });
    const searchLabel = search.createEl("label", { cls: "hv-search-label", text: "\u641C\u7D22\u5E76\u5B9A\u4F4D\u7B14\u8BB0" });
    this.searchInput = search.createEl("input", { cls: "hv-search-input", type: "search", placeholder: "\u8F93\u5165\u6807\u9898\u6216\u8DEF\u5F84\u2026" });
    this.searchInput.setAttribute("aria-label", "\u641C\u7D22\u7B14\u8BB0\u6807\u9898\u6216\u8DEF\u5F84");
    this.searchInput.oninput = () => {
      this.searchQuery = this.searchInput.value.trim().toLowerCase();
      this.applyGraphFilter();
      this.renderSearchResults();
    };
    this.searchInput.onkeydown = (evt) => {
      if (evt.key === "Enter") {
        evt.preventDefault();
        this.openSearchResult();
      }
    };
    searchLabel.htmlFor = this.searchInput.id || "hv-search-input";
    this.searchInput.id = "hv-search-input";
    this.filterSelect = search.createEl("select", { cls: "hv-search-filter" });
    this.filterSelect.setAttribute("aria-label", "\u7B5B\u9009\u7B14\u8BB0");
    this.filterSelect.onchange = () => {
      this.searchFilter = this.filterSelect.value;
      this.applyGraphFilter();
      this.renderSearchResults();
    };
    this.searchResultsEl = search.createDiv({ cls: "hv-search-results" });
    const searchActions = search.createDiv({ cls: "hv-search-actions" });
    searchActions.createEl("button", { text: "\u6E05\u9664\u7B5B\u9009" }).onclick = () => {
      this.searchQuery = "";
      this.searchFilter = "all";
      this.searchInput.value = "";
      this.filterSelect.value = "all";
      this.selectedNodeId = null;
      this.pathNodeIds = [];
      this.applyGraphFilter();
      this.renderSearchResults();
      this.hideNodeDetails();
    };
    searchActions.createEl("button", { text: "\u91CD\u7F6E\u5E03\u5C40" }).onclick = () => this.resetLayout();
    const saved = rail.createDiv({ cls: "hv-saved-views" });
    const savedHead = saved.createDiv({ cls: "hv-saved-head" });
    savedHead.createSpan({ text: "\u4FDD\u5B58\u7684\u89C6\u56FE" });
    const saveName = savedHead.createEl("input", { type: "text", placeholder: "\u89C6\u56FE\u540D\u79F0" });
    this.savedNameInput = saveName;
    savedHead.createEl("button", { text: "\u4FDD\u5B58\u5F53\u524D" }).onclick = () => this.saveNamedView();
    this.savedViewsEl = saved.createDiv({ cls: "hv-saved-list" });
    this.renderSavedViews();
    this.pinnedNodesEl = rail.createDiv({ cls: "hv-pinned-nodes" });
    this.renderPinnedNodes();
    this.nodeDetailsEl = this.stageEl.createDiv({ cls: "hv-node-details" });
    this.nodeDetailsEl.dataset.visible = "false";
    const modeList = rail.createDiv({ cls: "hv-mode-list" });
    modeList.setAttribute("role", "group");
    modeList.setAttribute("aria-label", "\u62D3\u6251\u6A21\u5F0F");
    this.modeButtons = /* @__PURE__ */ new Map();
    for (const mode of MODES) {
      const meta = MODE_META[mode];
      const btn = modeList.createEl("button", { cls: "hv-mode" });
      btn.dataset.mode = mode;
      btn.setAttribute("aria-pressed", String(mode === this.mode));
      const icon = btn.createSpan({ cls: "hv-mode-icon" });
      icon.innerHTML = MODE_ICONS[mode] || MODE_ICONS.decentralized;
      const copy = btn.createDiv({ cls: "hv-mode-copy" });
      const titleRow = copy.createSpan({ cls: "hv-mode-title" });
      titleRow.appendText(meta.label + " ");
      titleRow.createEl("em", { text: meta.en });
      copy.createSpan({ cls: "hv-mode-desc", text: meta.desc });
      this.modeButtons.set(mode, btn);
    }
    rail.createDiv({ cls: "hv-rule" });
    const mirrorBlock = rail.createDiv({ cls: "hv-mirror-block" });
    const mirrorHead = mirrorBlock.createDiv({ cls: "hv-mirror-head" });
    mirrorHead.createSpan({ cls: "hv-mirror-label", text: "MIRROR" });
    mirrorHead.createSpan({ cls: "hv-mirror-sub", text: "\u672C\u5730\u955C\u50CF" });
    const mirror = mirrorBlock.createDiv({ cls: "hv-mirror" });
    this.mirrorCanvas = mirror.createEl("canvas", { cls: "hv-mirror-canvas" });
    mirror.createDiv({ cls: "hv-mirror-glare" });
    mirror.createDiv({ cls: "hv-mirror-scan" });
    const mTop = mirror.createDiv({ cls: "hv-mirror-top" });
    const live = mTop.createSpan({ cls: "hv-live" });
    live.createEl("i");
    live.appendText(" LIVE");
    this.camRes = mTop.createSpan({ cls: "hv-cam-res", text: "LOCAL" });
    const mBottom = mirror.createDiv({ cls: "hv-mirror-bottom" });
    this.gestureLabel = mBottom.createSpan({ cls: "hv-gesture-label", text: "\u7B49\u5F85\u624B\u52BF" });
    this.fpsLabel = mBottom.createSpan({ cls: "hv-fps-label", text: "-- FPS" });
    for (const c of ["tl", "tr", "bl", "br"]) mirror.createSpan({ cls: `hv-corner hv-corner-${c}` });
    this.camOverlay = mirror.createDiv({ cls: "hv-cam-overlay" });
    this.camOverlay.dataset.state = "loading";
    this.camGlyph = this.camOverlay.createSpan({ cls: "hv-cam-glyph" });
    this.camText = this.camOverlay.createSpan({ cls: "hv-cam-text", text: "\u6B63\u5728\u70B9\u4EAE\u955C\u5B50\u2026" });
    this.camButton = this.camOverlay.createEl("button", { cls: "hv-cam-btn", text: "\u5F00\u542F\u955C\u50CF" });
    this.camButton.dataset.action = "camera";
    const mirrorFoot = mirrorBlock.createDiv({ cls: "hv-mirror-foot" });
    mirrorFoot.createSpan({ text: "\u753B\u9762\u53EA\u7559\u5728\u8FD9\u53F0\u7535\u8111" });
    this.camCycleBtn = mirrorFoot.createEl("button", { cls: "hv-cam-cycle", text: "\u5207\u6362\u955C\u5934" });
    this.camCycleBtn.dataset.action = "cycle-camera";
    this.camCycleBtn.addClass("is-hidden");
    rail.createDiv({ cls: "hv-rule" });
    const guide = rail.createDiv({ cls: "hv-guide" });
    this.guideRow(guide, "\u98DF\u6307", "\u79FB\u52A8\u5149\u6807");
    this.guideRow(guide, "\u505C\u4F4F 1.5 \u79D2", "\u6253\u5F00\u6240\u6307\u7B14\u8BB0");
    this.guideRow(guide, "\u9F20\u6807", "\u60AC\u505C 1.5 \u79D2\u6216\u5DE6\u952E");
    this.guideRow(guide, "\u4E24\u6307 / \u53F3\u952E", "\u6253\u5F00\u52A8\u4F5C\u6761");
    this.guideRow(guide, "\u634F\u5408", "\u5DE6\u53F3\u65CB\u8F6C / \u4E0A\u4E0B\u7F29\u653E");
    const foot = rail.createDiv({ cls: "hv-rail-foot" });
    foot.createSpan({ cls: "hv-dot" });
    foot.createSpan({ cls: "hv-foot-text", text: "HAND TRACKING \xB7 LOCAL ONLY" });
  }
  buildHelp(root) {
    this.helpModal = root.createDiv({ cls: "hv-help-modal" });
    this.helpModal.dataset.visible = "false";
    const card = this.helpModal.createDiv({ cls: "hv-help-card" });
    const close = card.createEl("button", { cls: "hv-help-close", text: "\xD7" });
    close.dataset.action = "help-close";
    close.setAttribute("aria-label", "\u5173\u95ED");
    card.createSpan({ cls: "hv-kicker", text: "A SMALL GUIDE" });
    card.createEl("h2", { text: "\u7528\u8EAB\u4F53\uFF0C\u8BFB\u4E00\u5F20\u661F\u56FE" });
    card.createEl("p", {
      text: "\u8FD9\u91CC\u7684\u6BCF\u4E00\u9897\u661F\uFF0C\u90FD\u662F\u4F60\u5E93\u91CC\u7684\u4E00\u7BC7\u7B14\u8BB0\uFF1B\u7EBF\uFF0C\u662F\u5B83\u4EEC\u4E4B\u95F4\u5DF2\u7ECF\u5B58\u5728\u7684\u94FE\u63A5\u3002\u4E09\u79CD\u62D3\u6251\u4E0D\u662F\u88C5\u9970\uFF0C\u662F\u540C\u4E00\u6279\u60F3\u6CD5\u7684\u4E09\u79CD\u7EC4\u7EC7\u65B9\u5F0F\u3002"
    });
    const grid = card.createDiv({ cls: "hv-help-grid" });
    this.helpGesture(grid, "\u261D", "\u98DF\u6307", "\u50CF\u7528\u6FC0\u5149\u7B14\u4E00\u6837\u79FB\u52A8\u5149\u6807\u3002\u6307\u5411\u4E00\u9897\u7B14\u8BB0\uFF0C\u5B83\u7684\u6807\u7B7E\u4F1A\u4EAE\u8D77\u6765\u3002");
    this.helpGesture(grid, "\u25CE", "\u505C\u4F4F 1.5 \u79D2", "\u98DF\u6307\u505C\u5728\u540C\u4E00\u9897\u7B14\u8BB0\u4E0A\u4E0D\u8981\u79FB\u5F00\uFF0C\u5149\u6807\u4E0A\u7684\u5706\u73AF\u8D70\u5B8C\uFF0C\u7B14\u8BB0\u5C31\u4F1A\u6253\u5F00\u3002");
    this.helpGesture(grid, "\u25C9", "\u634F\u5408", "\u5DE6\u53F3\u62D6\u52A8\u65CB\u8F6C\u661F\u56FE\uFF1B\u4E0A\u4E0B\u62D6\u52A8\u8FDE\u7EED\u7F29\u653E\uFF0C\u53F3\u4E0B\u89D2\u4F1A\u663E\u793A\u5F53\u524D\u767E\u5206\u6BD4\u3002");
    this.helpGesture(grid, "\u270B", "\u5F20\u5F00\u624B\u638C", "\u4E0D\u77E5\u9053\u624B\u8BE5\u653E\u54EA\u65F6\uFF0C\u5F20\u5F00\u624B\u638C\u3002\u661F\u56FE\u4F1A\u81EA\u5DF1\u6162\u6162\u8F6C\u3002");
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u9F20\u6807\uFF1A\u60AC\u505C\u7B14\u8BB0 1.5 \u79D2\u4F1A\u81EA\u52A8\u6253\u5F00\uFF1B\u60AC\u505C\u540E 1.5 \u79D2\u5185\uFF0C\u5728\u661F\u56FE\u4EFB\u610F\u4F4D\u7F6E\u6309\u5DE6\u952E\u4E5F\u80FD\u6253\u5F00\u3002\u53F3\u952E\u6253\u5F00\u7B14\u8BB0\u83DC\u5355\u3002"
    });
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u624B\u52BF\u53F3\u952E\uFF1A\u98DF\u6307\u548C\u4E2D\u6307\u540C\u65F6\u4F38\u51FA\uFF08\u270C\uFF09\uFF0C\u4F1A\u6253\u5F00\u5F53\u524D\u6307\u5411\u7B14\u8BB0\u7684\u83DC\u5355\u3002"
    });
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u52A8\u4F5C\u6761\u6253\u5F00\u540E\uFF0C\u7528\u98DF\u6307\u70B9\u4F4F\u67D0\u4E00\u9879\u7EA6 0.8 \u79D2\u5373\u53EF\u9009\u62E9\uFF1B\u9F20\u6807\u53EF\u4EE5\u76F4\u63A5\u70B9\u3002\u52A8\u4F5C\u6761\u7D27\u8D34\u624B\u52BF\u4E0B\u65B9\u5C55\u5F00\uFF0C\u4E0D\u518D\u51FA\u73B0\u5728\u624B\u6307\u4E0A\u65B9\u3002"
    });
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u5168\u5C40\u624B\u52BF\u5F00\u542F\u540E\uFF1A\u270A \u63E1\u62F3 0.9 \u79D2\u5173\u95ED\u5F53\u524D\u7B14\u8BB0\uFF1B\u634F\u5408\u4E0A\u4E0B\u62D6\u52A8\u6EDA\u52A8\u7B14\u8BB0\uFF1B\u270C \u6253\u5F00\u52A8\u4F5C\u6761\u3002"
    });
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u6253\u5F00\u7B14\u8BB0\u540E 60 \u79D2\u5185\u6309 Ctrl+Z\uFF08macOS \u4E3A Cmd+Z\uFF09\u53EF\u64A4\u9500\u6253\u5F00\uFF1B\u5982\u679C\u5DF2\u7ECF\u6539\u52A8\u8FC7\u7B14\u8BB0\uFF0CCtrl+Z \u4ECD\u4EA4\u7ED9 Obsidian \u539F\u751F\u64A4\u9500\u3002"
    });
    card.createEl("p", {
      cls: "hv-help-note",
      text: "\u6240\u6709\u8BC6\u522B\u90FD\u5728\u672C\u673A\u5B8C\u6210\u3002\u955C\u50CF\u753B\u9762\u4E0D\u4F1A\u88AB\u4FDD\u5B58\u3001\u5F55\u5236\u6216\u4E0A\u4F20\uFF1B\u5173\u95ED\u6444\u50CF\u5934\u540E\uFF0C\u6570\u636E\u6D41\u7ACB\u5373\u505C\u6B62\u3002"
    });
    const go = card.createEl("button", { cls: "hv-primary-btn", text: "\u5F00\u59CB" });
    go.dataset.action = "help-close";
  }
  iconButton(parent, icon, label, action) {
    const btn = parent.createEl("button", { cls: "hv-icon-btn" });
    btn.dataset.action = action;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    (0, import_obsidian.setIcon)(btn, icon);
    return btn;
  }
  zoomButton(parent, text, label, action) {
    const btn = parent.createEl("button", { cls: "hv-zoom-btn", text });
    btn.dataset.action = action;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    return btn;
  }
  guideRow(parent, key, text) {
    const row = parent.createDiv({ cls: "hv-guide-row" });
    row.createSpan({ cls: "hv-key", text: key });
    row.createSpan({ text });
  }
  helpGesture(parent, glyph, title, text) {
    const item = parent.createDiv({ cls: "hv-help-gesture" });
    item.createSpan({ cls: "hv-help-icon", text: glyph });
    item.createEl("b", { text: title });
    item.createSpan({ text });
  }
  bindInteractions() {
    this.registerDomEvent(this.rootEl, "click", (evt) => {
      const menuAction = evt.target.closest("[data-menu-action]");
      if (menuAction) {
        evt.preventDefault();
        evt.stopPropagation();
        this.activateMenuAction(menuAction.dataset.menuAction);
        return;
      }
      if (this.nodeMenuOpen && !evt.target.closest(".hv-node-menu")) this.closeNodeMenu();
      if (this.wheelOpen && !evt.target.closest(".hv-scene")) this.closeActionWheel();
      const modeBtn = evt.target.closest(".hv-mode[data-mode]");
      if (modeBtn) {
        this.applyMode(modeBtn.dataset.mode);
        return;
      }
      const actionEl = evt.target.closest("[data-action]");
      if (!actionEl) return;
      this.handleAction(actionEl.dataset.action, evt);
    });
    const canvas = this.sceneCanvas;
    this.registerDomEvent(canvas, "pointerdown", (evt) => {
      if (evt.button !== 0) return;
      if (this.wheelOpen) {
        const p2 = this.stagePoint(evt);
        const item = this.renderer.pickActionWheel(p2.x, p2.y);
        if (item) this.activateWheelAction(item);
        else this.closeActionWheel();
        return;
      }
      if (this.nodeMenuOpen) {
        this.closeNodeMenu();
        return;
      }
      this.mouseHoldUntil = performance.now() + 3e3;
      this.clearMouseDwell();
      this.hoverInput = "mouse";
      const p = this.stagePoint(evt);
      const node = this.pickMagnetic(p.x, p.y, "mouse");
      const recent = performance.now() - this.lastMouseNodeAt < this.dwellMs ? this.lastMouseNode : null;
      this.globalClickNode = node || recent;
      this.pointerStart = { x: p.x, y: p.y };
      if (node) {
        this.press = { node, x: p.x, y: p.y, moved: false };
        this.setHoverNode(node, p);
      } else {
        this.pointerDrag = { x: p.x, y: p.y };
      }
      canvas.setPointerCapture(evt.pointerId);
      canvas.addClass("is-dragging");
      this.renderer.pokeIdle?.();
    });
    this.registerDomEvent(canvas, "pointermove", (evt) => {
      const p = this.stagePoint(evt);
      this.pointerInside = true;
      this.hoverInput = "mouse";
      this.mouseHoldUntil = performance.now() + 2200;
      if (this.wheelOpen) {
        const item = this.renderer.pickActionWheel(p.x, p.y);
        this.wheelMouseHover = item;
        canvas.style.cursor = item ? "pointer" : "default";
        if (this.renderer._wheel) {
          this.renderer.setActionWheel({ ...this.renderer._wheel, hoverId: item, progress: 0 });
        }
        return;
      }
      const moved = this.pointerStart ? Math.hypot(p.x - this.pointerStart.x, p.y - this.pointerStart.y) : 0;
      if (moved > POINTER_SLOP) this.globalClickNode = null;
      if (this.press) {
        if (moved > POINTER_SLOP) this.press.moved = true;
      }
      if (this.pointerDrag && evt.buttons) {
        const dx = p.x - this.pointerDrag.x;
        const dy = p.y - this.pointerDrag.y;
        this.pointerDrag = { x: p.x, y: p.y };
        this.renderer.orbitBy(dx, dy);
        this.renderer.pokeIdle?.();
        this.hideTooltip();
        return;
      }
      const node = this.pickMagnetic(p.x, p.y, "mouse");
      this.mouseHoverNode = node;
      if (node) {
        this.lastMouseNode = node;
        this.lastMouseNodeAt = performance.now();
      }
      if (!this.press && !this.pointerDrag) {
        this.setHoverNode(node, p);
        if (node) this.startMouseDwell(node);
        else this.clearMouseDwell();
      }
    });
    const endPointer = (evt) => {
      const p = this.stagePoint(evt);
      const moved = this.pointerStart ? Math.hypot(p.x - this.pointerStart.x, p.y - this.pointerStart.y) > POINTER_SLOP : true;
      const target = this.globalClickNode;
      this.clearMouseDwell();
      this.press = null;
      this.pointerDrag = null;
      this.pointerStart = null;
      this.globalClickNode = null;
      canvas.removeClass("is-dragging");
      if (canvas.hasPointerCapture?.(evt.pointerId)) canvas.releasePointerCapture(evt.pointerId);
      if (!moved && target) {
        this.openNode(target);
        return;
      }
      if (!this.handActive) this.setHoverNode(this.pickMagnetic(p.x, p.y, "mouse"), p);
    };
    this.registerDomEvent(canvas, "pointerup", endPointer);
    this.registerDomEvent(canvas, "pointercancel", () => {
      this.clearMouseDwell();
      this.press = null;
      this.pointerDrag = null;
      this.pointerStart = null;
      this.globalClickNode = null;
      canvas.removeClass("is-dragging");
    });
    this.registerDomEvent(canvas, "pointerleave", () => {
      this.pointerInside = false;
      this.mouseHoverNode = null;
      this.clearMouseDwell();
      if (!this.handActive && !this.pointerDrag) this.setHoverNode(null);
    });
    this.registerDomEvent(canvas, "wheel", (evt) => {
      evt.preventDefault();
      this.renderer.zoomBy(evt.deltaY);
      this.renderer.pokeIdle?.();
    }, { passive: false });
    this.registerDomEvent(canvas, "contextmenu", (evt) => {
      evt.preventDefault();
      this.hoverInput = "mouse";
      const p = this.stagePoint(evt);
      const target = this.pickMagnetic(p.x, p.y, "mouse") || (performance.now() - this.lastMouseNodeAt < this.dwellMs ? this.lastMouseNode : null);
      if (!target) return;
      this.clearMouseDwell();
      this.resetDwell();
      this.setHoverNode(target, p);
      this.openActionWheel(target, p);
    });
    this.resizeObserver = new ResizeObserver(() => {
      this.updateCompactLayout();
      this.renderer?.resize();
    });
    this.resizeObserver.observe(this.rootEl);
    this.resizeObserver.observe(this.stageEl);
    this.register(() => this.resizeObserver.disconnect());
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => {
      if (this.app.workspace.activeLeaf !== this.leaf) {
        this.closeActionWheel();
        this.closeGlobalWheel();
      }
      this.updateGlobalOverlayVisibility();
    }));
    this.registerDomEvent(document, "keydown", (evt) => {
      const isActive = this.app.workspace.activeLeaf?.view === this;
      const editing = ["INPUT", "TEXTAREA", "SELECT"].includes(evt.target?.tagName);
      if (isActive && !editing && evt.key === "/") {
        evt.preventDefault();
        this.focusSearch();
        return;
      }
      if (isActive && evt.key === "Escape" && evt.target === this.searchInput) {
        evt.preventDefault();
        this.searchInput.blur();
        return;
      }
      if (evt.key === "Escape" && this.globalWheelOpen) {
        evt.preventDefault();
        evt.stopPropagation();
        this.closeGlobalWheel();
        this.drawGlobalCursor();
      }
    }, { capture: true });
    this.registerDomEvent(document, "visibilitychange", () => {
      if (!this.renderer) return;
      if (document.hidden) this.renderer.stop();
      else this.renderer.start();
    });
    this.registerDomEvent(document, "keydown", (evt) => this.handleUndoShortcut(evt), {
      capture: true
    });
    this.registerDomEvent(document, "keydown", (evt) => {
      if (this.app.workspace.activeLeaf !== this.leaf) return;
      if (evt.ctrlKey || evt.metaKey || evt.altKey) return;
      const target = evt.target;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      const mode = { "1": "centralized", "2": "decentralized", "3": "distributed" }[evt.key];
      if (mode) {
        evt.preventDefault();
        this.applyMode(mode);
        return;
      }
      if (evt.key === "r" || evt.key === "R") {
        evt.preventDefault();
        this.renderer.resetCamera();
      } else if (evt.key === "c" || evt.key === "C") {
        evt.preventDefault();
        this.toggleCamera();
      } else if (evt.key === "h" || evt.key === "H" || evt.key === "?") {
        evt.preventDefault();
        this.toggleHelp();
      } else if (evt.key === "Escape") {
        if (this.wheelOpen) {
          evt.preventDefault();
          this.closeActionWheel();
        } else if (this.nodeMenuOpen) {
          evt.preventDefault();
          this.closeNodeMenu();
        } else if (this.helpOpen) {
          evt.preventDefault();
          this.toggleHelp(false);
        } else if (this.rootEl.dataset.compact === "true" && this.rootEl.dataset.toolsOpen === "true") {
          evt.preventDefault();
          this.setToolsOpen(false);
          this.toolsButton.focus();
        }
      }
    });
    const schedule = () => this.scheduleRebuild();
    this.registerEvent(this.app.vault.on("create", schedule));
    this.registerEvent(this.app.vault.on("modify", schedule));
    this.registerEvent(this.app.vault.on("delete", schedule));
    this.registerEvent(this.app.vault.on("rename", schedule));
  }
  stagePoint(evt) {
    const rect = this.sceneCanvas.getBoundingClientRect();
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  }
  pickNode(x, y, slack = 0) {
    const id = this.renderer?.pick?.(x, y, slack);
    if (!id) return null;
    return this.graph.nodes.find((n) => n.id === id) || null;
  }
  pickMagnetic(x, y, source = "mouse") {
    if (this.hoverInput === source && this.hoverId) {
      const current = this.graph.nodes.find((n) => n.id === this.hoverId);
      const projected = this.renderer?.getProjected?.(this.hoverId);
      if (current && projected) {
        const distance2 = Math.hypot(x - projected.x, y - projected.y);
        if (distance2 < this.magnetLockRadius) return current;
      }
    }
    return this.pickNode(x, y, this.magnetRadius);
  }
  openActionWheel(node, position) {
    if (!node || !this.renderer) return;
    this.closeNodeMenu();
    this.wheelOpen = true;
    this.wheelNode = node;
    const wantedX = Number.isFinite(position?.x) ? position.x : this.sceneCanvas.clientWidth / 2;
    const wantedY = Number.isFinite(position?.y) ? position.y : this.sceneCanvas.clientHeight / 2;
    this.wheelAnchor = {
      x: clamp3(wantedX, 24, this.sceneCanvas.clientWidth - 24),
      y: clamp3(wantedY, 24, this.sceneCanvas.clientHeight - 24)
    };
    this.wheelHoverId = null;
    this.wheelHoverStartedAt = 0;
    this.wheelProgress = 0;
    this.wheelOpenedAt = performance.now();
    this.wheelMouseHover = null;
    this.clearMouseDwell();
    this.resetDwell();
    this.hideTooltip();
    this.renderer.setActionWheel({
      anchor: this.wheelAnchor,
      title: node.title,
      items: [
        { id: "open", label: "\u6253\u5F00\u7B14\u8BB0" },
        { id: "copy", label: "\u590D\u5236 Wiki \u94FE\u63A5" },
        { id: "reveal", label: "\u5728\u6587\u4EF6\u5217\u8868\u4E2D\u663E\u793A" }
      ],
      hoverId: null,
      progress: 0
    });
    this.setHoverNode(node, this.wheelAnchor);
  }
  closeActionWheel() {
    this.wheelOpen = false;
    this.wheelNode = null;
    this.wheelHoverId = null;
    this.wheelMouseHover = null;
    this.wheelProgress = 0;
    if (this.renderer) this.renderer.setActionWheel(null);
    if (this.sceneCanvas) this.sceneCanvas.style.cursor = "";
  }
  activateWheelAction(id) {
    const node = this.wheelNode;
    this.closeActionWheel();
    if (!node) return;
    if (id === "open") {
      this.openNode(node);
    } else if (id === "copy") {
      navigator.clipboard.writeText(`[[${node.title}]]`).then(() => new import_obsidian.Notice(`\u5DF2\u590D\u5236\uFF1A[[${node.title}]]`)).catch(() => new import_obsidian.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650\u3002"));
    } else if (id === "reveal") {
      const file = this.app.vault.getAbstractFileByPath(node.path);
      if (!file) {
        new import_obsidian.Notice("\u627E\u4E0D\u5230\u8FD9\u7BC7\u7B14\u8BB0\u3002");
        return;
      }
      const explorer = this.app.workspace.getLeavesOfType("file-explorer")[0]?.view;
      try {
        if (explorer && typeof explorer.revealInFolder === "function") {
          explorer.revealInFolder(file);
        } else {
          new import_obsidian.Notice("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u5217\u8868\u3002");
        }
      } catch (e) {
        new import_obsidian.Notice("\u65E0\u6CD5\u5728\u6587\u4EF6\u5217\u8868\u4E2D\u5B9A\u4F4D\u8FD9\u7BC7\u7B14\u8BB0\u3002");
      }
    }
  }
  handleWheelHand(frame, x, y, now, pointerActive) {
    if (!pointerActive) {
      this.renderer.setHand({ ...frame, x, y, progress: 0, pinching: false, pointerActive: false, fist: false });
      return;
    }
    const item = this.renderer.pickActionWheel(x, y);
    if (!item) {
      this.wheelHoverId = null;
      this.wheelHoverStartedAt = 0;
      this.wheelProgress = 0;
      this.renderer.setActionWheel({
        ...this.renderer._wheel,
        hoverId: null,
        progress: 0
      });
      this.renderer.setHand({ ...frame, x, y, progress: 0, pinching: false, pointerActive: true, fist: false });
      this.gestureLabel?.setText("\u52A8\u4F5C\u6761 \xB7 \u6307\u5411\u4E00\u9879");
      this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
      return;
    }
    if (this.wheelHoverId !== item) {
      this.wheelHoverId = item;
      this.wheelHoverStartedAt = now;
      this.wheelProgress = 0;
    } else {
      this.wheelProgress = clamp3((now - this.wheelHoverStartedAt) / 800, 0, 1);
    }
    this.renderer.setActionWheel({
      ...this.renderer._wheel,
      hoverId: item,
      progress: this.wheelProgress
    });
    this.renderer.setHand({
      ...frame,
      x,
      y,
      progress: this.wheelProgress,
      pinching: false,
      pointerActive: true,
      fist: false
    });
    const label = this.renderer?._wheel?.items?.find((i) => i.id === item)?.label || item;
    this.gestureLabel?.setText(`\u52A8\u4F5C\u6761 \xB7 ${label}`);
    this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
    if (this.wheelProgress >= 1) this.activateWheelAction(item);
  }
  openNodeMenu(node, position) {
    if (!node || !this.nodeMenuEl) return;
    this.clearMouseDwell();
    this.resetDwell();
    this.menuNode = node;
    this.nodeMenuOpen = true;
    this.menuHoverAction = null;
    this.menuHoverStartedAt = 0;
    this.menuOpenedAt = performance.now();
    this.menuCooldownUntil = 0;
    this.nodeMenuTitle.setText(node.title);
    for (const [action, btn] of this.menuButtons) {
      btn.classList.remove("is-hover", "is-finishing");
      btn.style.setProperty("--hv-menu-progress", "0%");
    }
    const rect = this.sceneCanvas.getBoundingClientRect();
    const stageRect = this.stageEl.getBoundingClientRect();
    const left = clamp3((position?.x ?? rect.left) - stageRect.left + 14, 12, stageRect.width - 224);
    const top = clamp3((position?.y ?? rect.top) - stageRect.top - 12, 84, stageRect.height - 180);
    this.nodeMenuEl.style.left = `${left}px`;
    this.nodeMenuEl.style.top = `${top}px`;
    this.nodeMenuEl.dataset.visible = "true";
    this.hideTooltip();
  }
  closeNodeMenu() {
    if (!this.nodeMenuEl) return;
    this.nodeMenuOpen = false;
    this.menuNode = null;
    this.menuHoverAction = null;
    this.menuHoverStartedAt = 0;
    this.menuCooldownUntil = performance.now() + 500;
    this.nodeMenuEl.dataset.visible = "false";
    if (this.menuButtons) {
      for (const btn of this.menuButtons.values()) {
        btn.classList.remove("is-hover", "is-finishing");
        btn.style.setProperty("--hv-menu-progress", "0%");
      }
    }
  }
  activateMenuAction(action) {
    const node = this.menuNode;
    if (!node) {
      this.closeNodeMenu();
      return;
    }
    if (action === "open") {
      this.closeNodeMenu();
      this.openNode(node);
      return;
    }
    if (action === "copy") {
      this.closeNodeMenu();
      navigator.clipboard.writeText(`[[${node.title}]]`).then(() => new import_obsidian.Notice(`\u5DF2\u590D\u5236\uFF1A[[${node.title}]]`)).catch(() => new import_obsidian.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650\u3002"));
      return;
    }
    if (action === "reveal") {
      this.closeNodeMenu();
      const file = this.app.vault.getAbstractFileByPath(node.path);
      if (!file) {
        new import_obsidian.Notice("\u627E\u4E0D\u5230\u8FD9\u7BC7\u7B14\u8BB0\u3002");
        return;
      }
      const explorer = this.app.workspace.getLeavesOfType("file-explorer")[0]?.view;
      try {
        if (explorer && typeof explorer.revealInFolder === "function") {
          explorer.revealInFolder(file);
        } else {
          new import_obsidian.Notice("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u6587\u4EF6\u5217\u8868\u3002");
        }
      } catch (e) {
        new import_obsidian.Notice("\u65E0\u6CD5\u5728\u6587\u4EF6\u5217\u8868\u4E2D\u5B9A\u4F4D\u8FD9\u7BC7\u7B14\u8BB0\u3002");
      }
    }
  }
  handleMenuHand(frame, x, y, now, pointerActive) {
    if (!pointerActive) {
      this.renderer.setHand({ ...frame, x, y, progress: 0, pinching: false, pointerActive: false, fist: false });
      return;
    }
    const stageRect = this.stageEl.getBoundingClientRect();
    const pageX = stageRect.left + x;
    const pageY = stageRect.top + y;
    let hit = null;
    for (const [action, btn] of this.menuButtons || []) {
      const r = btn.getBoundingClientRect();
      if (pageX >= r.left && pageX <= r.right && pageY >= r.top && pageY <= r.bottom) {
        hit = { action, btn };
        break;
      }
    }
    if (this.menuOpenedAt && now - this.menuOpenedAt < 280) {
      hit = null;
    }
    if (!hit) {
      this.menuHoverAction = null;
      this.menuHoverStartedAt = 0;
      for (const [, btn] of this.menuButtons || []) {
        btn.classList.remove("is-hover", "is-finishing");
        btn.style.setProperty("--hv-menu-progress", "0%");
      }
      this.renderer.setHand({ ...frame, x, y, progress: 0, pinching: false, pointerActive: true, fist: false });
      this.gestureLabel?.setText("\u83DC\u5355 \xB7 \u6307\u5411\u4E00\u4E2A\u9009\u9879");
      this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
      return;
    }
    if (this.menuHoverAction !== hit.action) {
      this.menuHoverAction = hit.action;
      this.menuHoverStartedAt = now;
      for (const [action, btn] of this.menuButtons) {
        btn.classList.toggle("is-hover", action === hit.action);
        btn.style.setProperty("--hv-menu-progress", "0%");
      }
    }
    const progress = clamp3((now - this.menuHoverStartedAt) / 900, 0, 1);
    hit.btn.style.setProperty("--hv-menu-progress", `${(progress * 100).toFixed(1)}%`);
    hit.btn.classList.toggle("is-finishing", progress > 0.15);
    this.renderer.setHand({ ...frame, x, y, progress, pinching: false, pointerActive: true, fist: false });
    this.gestureLabel?.setText(`\u83DC\u5355 \xB7 ${hit.btn.querySelector(".hv-menu-label")?.textContent || hit.action}`);
    this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
    if (progress >= 1) {
      this.activateMenuAction(hit.action);
    }
  }
  startMouseDwell(node) {
    if (!node || this.destroyed) return;
    if (this.mouseDwellNodeId === node.id && this.mouseDwellTimer) return;
    this.clearMouseDwell();
    this.mouseDwellNodeId = node.id;
    this.mouseDwellStartedAt = performance.now();
    this.mouseDwellTimer = window.setTimeout(() => {
      this.mouseDwellTimer = null;
      if (this.destroyed) return;
      if (this.mouseHoverNode && this.mouseHoverNode.id === node.id && !this.press && !this.pointerDrag && this.app.workspace.activeLeaf === this.leaf) {
        this.openNode(node);
      }
    }, this.dwellMs);
    this.updateTipAction();
  }
  clearMouseDwell() {
    if (this.mouseDwellTimer) window.clearTimeout(this.mouseDwellTimer);
    this.mouseDwellTimer = null;
    this.mouseDwellNodeId = null;
    this.mouseDwellStartedAt = 0;
  }
  /* ------------------------------------------------------------- data --- */
  async prepareVault() {
    if (!this.plugin.settings.autoSeed) return;
    const files = this.app.vault.getMarkdownFiles();
    if (files.length > 0) return;
    try {
      const created = await ensureSeedNotes(this.app);
      if (created.length) new import_obsidian.Notice(`\u624B\u5B87\u5B99\uFF1A\u79CD\u4E0B ${created.length} \u9897\u7B14\u8BB0\u661F`);
    } catch (e) {
      console.error("Handverse seed", e);
    }
  }
  async rebuildGraph({ initial = false } = {}) {
    if (this.loadingGraph) {
      this.rebuildQueued = true;
      return;
    }
    this.loadingGraph = true;
    const token = ++this.loadToken;
    if (!initial) this.loadingEl.dataset.visible = "true";
    this.loadingText?.setText(initial ? "\u6B63\u5728\u8BFB\u53D6\u7B14\u8BB0\u7684\u5F15\u529B\u2026" : "\u6B63\u5728\u91CD\u6392\u661F\u56FE\u2026");
    try {
      const graph = await buildGraph(this.app, { maxNodes: this.plugin.settings.maxNodes });
      if (token !== this.loadToken || this.destroyed) return;
      const previous = !initial && this.lastLayoutMode === this.mode ? this.renderer?.getWorldPositions?.() : null;
      const nextPositions = computeLayout(graph.nodes, graph.links, this.mode);
      if (previous) {
        for (const node of graph.nodes) {
          const old = previous[node.id];
          if (old && Number.isFinite(old.x) && Number.isFinite(old.y) && Number.isFinite(old.z)) {
            nextPositions[node.id] = { x: old.x, y: old.y, z: old.z };
          }
        }
      }
      this.graph = graph;
      this.positions = nextPositions;
      this.lastLayoutMode = this.mode;
      this.renderer.setGraph(graph, this.positions, { animate: !initial });
      this.renderer.setMode(this.mode);
      this.nodeCountEl?.setText(String(graph.nodes.length));
      this.edgeCountEl?.setText(String(graph.links.length));
      this.emptyEl.dataset.visible = graph.nodes.length === 0 ? "true" : "false";
      this.lastGraphAt = Date.now();
      this.loadingEl.dataset.visible = "false";
      this.updateModeUI();
      this.refreshFilterOptions();
      this.renderSearchResults();
      this.applyGraphFilter();
    } catch (e) {
      console.error("Handverse graph", e);
      this.loadingEl.dataset.visible = "false";
      new import_obsidian.Notice("\u624B\u5B87\u5B99\uFF1A\u8BFB\u53D6\u7B14\u8BB0\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002");
    } finally {
      this.loadingGraph = false;
      if (token === this.loadToken) this.loadingEl.dataset.visible = "false";
      if (this.rebuildQueued) {
        this.rebuildQueued = false;
        this.scheduleRebuild(300);
      }
    }
  }
  scheduleRebuild(delay2 = 1400) {
    clearTimeout(this.rebuildTimer);
    this.rebuildTimer = window.setTimeout(() => this.rebuildGraph(), delay2);
  }
  async applyMode(mode, { save = true } = {}) {
    if (!MODE_META[mode]) return;
    this.closeActionWheel();
    const changed = mode !== this.mode;
    this.mode = mode;
    this.rootEl.dataset.mode = mode;
    this.updateModeUI();
    if (this.graph.nodes.length) {
      this.positions = computeLayout(this.graph.nodes, this.graph.links, mode);
      this.lastLayoutMode = mode;
      this.renderer.setGraph(this.graph, this.positions, { animate: changed });
      this.renderer.setMode(mode);
    }
    if (save) {
      this.plugin.settings.mode = mode;
      await this.plugin.saveSettings();
    }
  }
  updateModeUI() {
    if (!this.rootEl) return;
    this.rootEl.dataset.mode = this.mode;
    for (const [mode, btn] of this.modeButtons || []) {
      const active = mode === this.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    }
    const meta = MODE_META[this.mode];
    if (this.bottomModeEl) this.bottomModeEl.setText(`${meta.label} / ${meta.en}`);
  }
  graphFilterNodes() {
    let nodes = this.graph.nodes.slice();
    if (this.searchQuery) nodes = nodes.filter((n) => `${n.title} ${n.path}`.toLowerCase().includes(this.searchQuery));
    const filter = this.searchFilter || "all";
    if (filter === "orphan") nodes = nodes.filter((n) => n.isOrphan);
    else if (filter === "recent") nodes = nodes.slice().sort((a, b) => (b.mtime || 0) - (a.mtime || 0)).slice(0, 30);
    else if (filter.startsWith("tag:")) nodes = nodes.filter((n) => (n.tags || []).includes(filter.slice(4)));
    else if (filter.startsWith("folder:")) nodes = nodes.filter((n) => n.path.startsWith(filter.slice(7)));
    if (this.pathNodeIds.length) {
      const keep = new Set(this.pathNodeIds);
      nodes = nodes.filter((n) => keep.has(n.id));
    } else {
      const seen = new Set(nodes.map((n) => n.id));
      this.pinnedNodeIds.map((id) => this.graph.nodes.find((n) => n.id === id)).filter((n) => n && !seen.has(n.id)).forEach((n) => nodes.push(n));
    }
    return nodes;
  }
  refreshFilterOptions() {
    if (!this.filterSelect) return;
    const values = [["all", "\u5168\u90E8\u7B14\u8BB0"], ["orphan", "\u5B64\u7ACB\u7B14\u8BB0"], ["recent", "\u6700\u8FD1\u4FEE\u6539 \xB7 30 \u7BC7"]];
    const tags = [...new Set(this.graph.nodes.flatMap((n) => n.tags || []))].sort();
    const folders = [...new Set(this.graph.nodes.map((n) => n.path.includes("/") ? n.path.slice(0, n.path.lastIndexOf("/")) : "\uFF08\u6839\u76EE\u5F55\uFF09"))].sort();
    tags.forEach((tag) => values.push([`tag:${tag}`, `\u6807\u7B7E \xB7 #${tag}`]));
    folders.forEach((folder) => values.push([`folder:${folder === "\uFF08\u6839\u76EE\u5F55\uFF09" ? "" : `${folder}/`}`, `\u6587\u4EF6\u5939 \xB7 ${folder}`]));
    const keep = values.some(([value]) => value === this.searchFilter) ? this.searchFilter : "all";
    this.filterSelect.empty();
    values.forEach(([value, label]) => this.filterSelect.createEl("option", { value, text: label }));
    this.searchFilter = keep;
    this.filterSelect.value = keep;
  }
  applyGraphFilter() {
    if (!this.graph?.nodes || !this.renderer) return;
    const nodes = this.graphFilterNodes();
    const ids = new Set(nodes.map((n) => n.id));
    const links = this.graph.links.filter((edge) => ids.has(edge.source) && ids.has(edge.target));
    const degree = new Map(nodes.map((n) => [n.id, 0]));
    links.forEach((edge) => {
      degree.set(edge.source, degree.get(edge.source) + 1);
      degree.set(edge.target, degree.get(edge.target) + 1);
    });
    const adjusted = nodes.map((n) => ({ ...n, degree: degree.get(n.id) || 0 }));
    this.renderer.setGraph({ ...this.graph, nodes: adjusted, links }, this.positions, { animate: false });
    this.renderer.setMode(this.mode);
    if (this.selectedNodeId && ids.has(this.selectedNodeId)) this.renderer.setHover(this.selectedNodeId);
    else this.renderer.setHover(null);
    if (this.nodeCountEl) this.nodeCountEl.setText(String(nodes.length));
    if (this.edgeCountEl) this.edgeCountEl.setText(String(links.length));
  }
  renderSearchResults() {
    if (!this.searchResultsEl) return;
    this.searchResultsEl.empty();
    const nodes = this.graphFilterNodes().slice(0, 8);
    if (!nodes.length && (this.searchQuery || this.searchFilter !== "all")) this.searchResultsEl.createDiv({ cls: "hv-search-empty", text: "\u6CA1\u6709\u5339\u914D\u7684\u7B14\u8BB0\u3002\u6E05\u9664\u7B5B\u9009\u53EF\u6062\u590D\u5B8C\u6574\u661F\u56FE\u3002" });
    nodes.forEach((node) => {
      const row = this.searchResultsEl.createDiv({ cls: "hv-search-result" });
      const pick = row.createEl("button", { cls: "hv-search-pick", text: node.title });
      pick.title = node.path;
      pick.onclick = () => {
        this.selectedNodeId = node.id;
        if (this.rootEl.dataset.compact === "true") this.setToolsOpen(false);
        this.showNodeDetails(node);
        this.applyGraphFilter();
      };
      row.createEl("button", { cls: "hv-search-open", text: "\u6253\u5F00" }).onclick = () => this.openNode(node);
    });
  }
  openSearchResult() {
    const node = this.graphFilterNodes()[0];
    if (!node) {
      new import_obsidian.Notice("\u6CA1\u6709\u627E\u5230\u5339\u914D\u7B14\u8BB0");
      return;
    }
    this.selectedNodeId = node.id;
    this.showNodeDetails(node);
    this.applyGraphFilter();
    this.openNode(node);
  }
  focusSearch() {
    if (this.rootEl.dataset.compact === "true") this.setToolsOpen(true);
    this.searchInput?.focus();
  }
  showNodeDetails(node) {
    if (!this.nodeDetailsEl || !node) return;
    this.nodeDetailsEl.empty();
    this.nodeDetailsEl.dataset.visible = "true";
    const detailHead = this.nodeDetailsEl.createDiv({ cls: "hv-detail-head" });
    detailHead.createDiv({ cls: "hv-detail-kicker", text: "\u7B14\u8BB0\u8BE6\u60C5" });
    detailHead.createEl("button", { text: "\xD7", attr: { "aria-label": "\u5173\u95ED\u7B14\u8BB0\u8BE6\u60C5" } }).onclick = () => this.hideNodeDetails();
    this.nodeDetailsEl.createEl("h3", { text: node.title });
    this.nodeDetailsEl.createDiv({ cls: "hv-detail-path", text: node.path });
    this.nodeDetailsEl.createDiv({ cls: "hv-detail-excerpt", text: node.excerpt || "\u8FD9\u7BC7\u7B14\u8BB0\u6682\u65E0\u53EF\u663E\u793A\u7684\u6B63\u6587\u6458\u8981\u3002" });
    this.nodeDetailsEl.createDiv({ cls: "hv-detail-stats", text: `\u6807\u7B7E\uFF1A${(node.tags || []).map((x) => `#${x}`).join(" ") || "\u65E0"}\u3000\xB7\u3000\u5165\u94FE ${node.inCount || 0}\u3000\xB7\u3000\u51FA\u94FE ${node.outCount || 0}\u3000\xB7\u3000\u5173\u8054 ${node.degree || 0}` });
    const related = this.graph.links.filter((edge) => edge.source === node.id || edge.target === node.id).map((edge) => this.graph.nodes.find((other) => other.id === (edge.source === node.id ? edge.target : edge.source))).filter(Boolean).slice(0, 8);
    if (related.length) {
      const relatedEl = this.nodeDetailsEl.createDiv({ cls: "hv-related-notes" });
      relatedEl.createDiv({ cls: "hv-detail-kicker", text: "\u76F8\u5173\u7B14\u8BB0" });
      related.forEach((other) => relatedEl.createEl("button", { text: other.title }).onclick = () => {
        this.selectedNodeId = other.id;
        this.showNodeDetails(other);
        this.applyGraphFilter();
      });
    }
    const actions = this.nodeDetailsEl.createDiv({ cls: "hv-detail-actions" });
    actions.createEl("button", { text: "\u6253\u5F00\u7B14\u8BB0" }).onclick = () => this.openNode(node);
    const pinned = this.pinnedNodeIds.includes(node.id);
    actions.createEl("button", { text: pinned ? "\u53D6\u6D88\u56FA\u5B9A" : "\u56FA\u5B9A\u5230\u89C6\u56FE" }).onclick = async () => {
      this.pinnedNodeIds = pinned ? this.pinnedNodeIds.filter((id) => id !== node.id) : [...this.pinnedNodeIds, node.id];
      this.plugin.settings.pinnedNodeIds = this.pinnedNodeIds;
      await this.plugin.saveSettings();
      this.showNodeDetails(node);
      this.renderPinnedNodes();
      this.renderSavedViews();
    };
    actions.createEl("button", { text: this.pathStartId ? "\u9009\u4E3A\u7EC8\u70B9" : "\u9009\u4E3A\u8DEF\u5F84\u8D77\u70B9" }).onclick = () => this.choosePathNode(node);
    if (this.pathNodeIds.length) {
      const path = this.nodeDetailsEl.createDiv({ cls: "hv-path-steps" });
      path.createDiv({ text: `\u6700\u77ED\u8DEF\u5F84 \xB7 ${this.pathNodeIds.length} \u7BC7` });
      this.pathNodeIds.forEach((id, index) => {
        const step = this.graph.nodes.find((n) => n.id === id);
        if (!step) return;
        path.createEl("button", { text: `${index + 1}. ${step.title}` }).onclick = () => {
          this.selectedNodeId = id;
          this.showNodeDetails(step);
          this.openNode(step);
        };
      });
      path.createEl("button", { text: "\u6E05\u9664\u8DEF\u5F84" }).onclick = () => {
        this.pathNodeIds = [];
        this.pathStartId = null;
        this.hideNodeDetails();
        this.applyGraphFilter();
      };
    }
  }
  hideNodeDetails() {
    if (this.nodeDetailsEl) {
      this.nodeDetailsEl.empty();
      this.nodeDetailsEl.dataset.visible = "false";
    }
  }
  choosePathNode(node) {
    if (!this.pathStartId) {
      this.pathStartId = node.id;
      this.selectedNodeId = node.id;
      new import_obsidian.Notice("\u8D77\u70B9\u5DF2\u9009\uFF1B\u518D\u9009\u4E00\u7BC7\u7B14\u8BB0\u4F5C\u4E3A\u7EC8\u70B9\u3002");
      this.showNodeDetails(node);
      return;
    }
    const path = this.shortestPath(this.pathStartId, node.id);
    this.pathStartId = null;
    if (!path.length) {
      new import_obsidian.Notice("\u8FD9\u4E24\u7BC7\u7B14\u8BB0\u4E4B\u95F4\u6CA1\u6709\u53EF\u89C1\u94FE\u63A5\u8DEF\u5F84\u3002");
      return;
    }
    this.searchQuery = "";
    this.searchFilter = "all";
    if (this.searchInput) this.searchInput.value = "";
    if (this.filterSelect) this.filterSelect.value = "all";
    this.pathNodeIds = path;
    this.selectedNodeId = node.id;
    this.applyGraphFilter();
    this.showNodeDetails(node);
  }
  shortestPath(start, goal) {
    if (start === goal) return [start];
    const adj = new Map(this.graph.nodes.map((n) => [n.id, []]));
    this.graph.links.forEach((e) => {
      adj.get(e.source)?.push(e.target);
      adj.get(e.target)?.push(e.source);
    });
    const queue = [start];
    const prev = /* @__PURE__ */ new Map([[start, null]]);
    while (queue.length) {
      const id = queue.shift();
      for (const next of adj.get(id) || []) {
        if (prev.has(next)) continue;
        prev.set(next, id);
        if (next === goal) {
          const out = [goal];
          let at = goal;
          while (prev.get(at)) {
            at = prev.get(at);
            out.unshift(at);
          }
          return out;
        }
        queue.push(next);
      }
    }
    return [];
  }
  async saveNamedView() {
    const name = this.savedNameInput?.value.trim();
    if (!name) {
      new import_obsidian.Notice("\u5148\u8F93\u5165\u89C6\u56FE\u540D\u79F0");
      return;
    }
    const positions = { ...this.positions, ...this.renderer?.getWorldPositions?.() || {} };
    const snapshot = { id: `${Date.now()}`, name, mode: this.mode, query: this.searchQuery, filter: this.searchFilter, zoom: this.renderer?.getZoom?.() || 1.5, positions, pinnedNodeIds: this.pinnedNodeIds.slice(), savedAt: Date.now() };
    this.savedViews = [...this.savedViews.filter((v) => v.name !== name), snapshot];
    this.plugin.settings.savedViews = this.savedViews;
    this.activeSavedViewId = snapshot.id;
    this.plugin.settings.lastActiveViewId = snapshot.id;
    await this.plugin.saveSettings();
    this.savedNameInput.value = "";
    this.renderSavedViews();
    new import_obsidian.Notice(`\u5DF2\u4FDD\u5B58\u89C6\u56FE\u300C${name}\u300D`);
  }
  renderSavedViews() {
    if (!this.savedViewsEl) return;
    this.savedViewsEl.empty();
    if (!this.savedViews.length) this.savedViewsEl.createDiv({ cls: "hv-search-empty", text: "\u4FDD\u5B58\u540E\u53EF\u6062\u590D\u62D3\u6251\u3001\u7B5B\u9009\u3001\u7F29\u653E\u4E0E\u8282\u70B9\u4F4D\u7F6E\u3002" });
    this.savedViews.forEach((view) => {
      const row = this.savedViewsEl.createDiv({ cls: "hv-saved-item" });
      const open = row.createEl("button", { cls: "hv-saved-open", text: `${view.name}${view.pinnedNodeIds?.length ? ` \xB7 \u56FA\u5B9A ${view.pinnedNodeIds.length}` : ""}` });
      open.toggleClass("is-active", view.id === this.activeSavedViewId);
      open.onclick = () => this.restoreSavedView(view.id);
      row.createEl("button", { cls: "hv-saved-delete", text: "\xD7", attr: { "aria-label": `\u5220\u9664\u89C6\u56FE ${view.name}` } }).onclick = async () => {
        this.savedViews = this.savedViews.filter((v) => v.id !== view.id);
        this.plugin.settings.savedViews = this.savedViews;
        if (this.plugin.settings.lastActiveViewId === view.id) this.plugin.settings.lastActiveViewId = this.savedViews.at(-1)?.id || "";
        this.activeSavedViewId = this.plugin.settings.lastActiveViewId;
        await this.plugin.saveSettings();
        this.renderSavedViews();
      };
    });
  }
  renderPinnedNodes() {
    if (!this.pinnedNodesEl) return;
    this.pinnedNodesEl.empty();
    const nodes = this.pinnedNodeIds.map((id) => this.graph.nodes.find((n) => n.id === id)).filter(Boolean);
    if (!nodes.length) return;
    this.pinnedNodesEl.createDiv({ cls: "hv-detail-kicker", text: "\u56FA\u5B9A\u7B14\u8BB0" });
    nodes.forEach((node) => {
      this.pinnedNodesEl.createEl("button", { cls: "hv-pinned-item", text: node.title }).onclick = () => {
        this.searchQuery = "";
        this.searchFilter = "all";
        this.pathNodeIds = [];
        this.searchInput.value = "";
        this.filterSelect.value = "all";
        this.selectedNodeId = node.id;
        this.showNodeDetails(node);
        this.applyGraphFilter();
      };
    });
  }
  async restoreSavedView(id) {
    const view = this.savedViews.find((v) => v.id === id);
    if (!view) return;
    await this.applyMode(view.mode || this.mode, { save: false });
    this.searchQuery = view.query || "";
    this.searchFilter = view.filter || "all";
    this.searchInput.value = this.searchQuery;
    this.pinnedNodeIds = (view.pinnedNodeIds || []).filter((path) => this.graph.nodes.some((n) => n.id === path));
    this.plugin.settings.pinnedNodeIds = this.pinnedNodeIds;
    this.positions = { ...this.positions, ...view.positions || {} };
    if (this.filterSelect) this.refreshFilterOptions();
    this.filterSelect.value = this.searchFilter;
    const current = this.renderer?.getZoom?.() || 1.5;
    const target = Number(view.zoom) || 1.5;
    this.renderer?.zoomBy?.(-Math.log(target / current) / 14e-4);
    this.applyGraphFilter();
    this.renderSearchResults();
    this.renderPinnedNodes();
    new import_obsidian.Notice(`\u5DF2\u6062\u590D\u89C6\u56FE\u300C${view.name}\u300D`);
    this.activeSavedViewId = id;
    this.plugin.settings.lastActiveViewId = id;
    await this.plugin.saveSettings();
    this.renderSavedViews();
  }
  async resetLayout() {
    this.layoutBackup = { mode: this.mode, positions: this.renderer?.getWorldPositions?.() || this.positions, savedAt: Date.now() };
    const next = computeLayout(this.graph.nodes, this.graph.links, this.mode);
    this.positions = next;
    this.pathNodeIds = [];
    this.selectedNodeId = null;
    this.applyGraphFilter();
    new import_obsidian.Notice("\u5E03\u5C40\u5DF2\u91CD\u7F6E\uFF1B\u5F53\u524D\u4F1A\u8BDD\u4FDD\u7559\u4E86\u91CD\u7F6E\u524D\u5750\u6807\uFF0C\u53EF\u7ACB\u5373\u64A4\u9500\u3002");
    const undo = this.rootEl.createEl("button", { cls: "hv-layout-undo", text: "\u64A4\u9500\u5E03\u5C40\u91CD\u7F6E" });
    undo.onclick = () => {
      if (!this.layoutBackup) return;
      this.positions = this.layoutBackup.positions;
      this.applyGraphFilter();
      this.layoutBackup = null;
      undo.remove();
      new import_obsidian.Notice("\u5DF2\u6062\u590D\u91CD\u7F6E\u524D\u5E03\u5C40");
    };
    window.setTimeout(() => undo.remove(), 1e4);
  }
  /* ------------------------------------------------------------ hover --- */
  updateTipAction() {
    if (!this.tipAction) return;
    if (this.dwellNodeId) {
      const elapsed = (performance.now() - this.dwellStartedAt) / 1e3;
      const left = Math.max(0, this.dwellMs / 1e3 - elapsed);
      this.tipAction.setText(`\u505C\u4F4F ${left.toFixed(1)}s \xB7 \u6253\u5F00`);
      return;
    }
    if (this.mouseDwellNodeId) {
      this.tipAction.setText(`\u60AC\u505C ${this.dwellSeconds()} \u79D2 \xB7 \u5DE6\u952E\u6253\u5F00`);
      return;
    }
    if (this.lastMouseNode && performance.now() - this.lastMouseNodeAt < this.dwellMs) {
      this.tipAction.setText("\u5DE6\u952E\u4EFB\u610F\u5904 \xB7 \u6253\u5F00");
      return;
    }
    this.tipAction.setText(
      this.handActive ? `\u505C\u4F4F ${this.dwellSeconds()} \u79D2 \xB7 \u6253\u5F00` : "\u70B9\u51FB \xB7 \u6253\u5F00"
    );
  }
  setHoverNode(node, anchor = null) {
    const id = node?.id || null;
    this.updateTipAction();
    if (id === this.hoverId) {
      if (node && anchor) this.placeTooltip(node, anchor);
      return;
    }
    this.hoverId = id;
    this.renderer.setHover(id);
    if (!node) {
      this.hideTooltip();
      return;
    }
    this.tooltipEl.dataset.visible = "true";
    this.tipKicker.setText(`NOTE \xB7 ${node.degree} LINK${node.degree === 1 ? "" : "S"}`);
    this.tipTitle.setText(node.title);
    this.tipTags.setText((node.tags || []).slice(0, 3).map((t) => `#${t}`).join("  "));
    this.updateTipAction();
    this.placeTooltip(node, anchor || this.renderer.getProjected(id));
  }
  placeTooltip(node, anchor) {
    if (!anchor || !this.tooltipEl) return;
    const sw = this.stageEl.clientWidth;
    const sh = this.stageEl.clientHeight;
    this.tooltipEl.dataset.visible = "true";
    const tw = this.tooltipEl.offsetWidth || 210;
    const th = this.tooltipEl.offsetHeight || 92;
    let left = anchor.x + 24;
    let top = anchor.y - th - 14;
    if (left + tw > sw - 14) left = anchor.x - tw - 24;
    left = clamp3(left, 14, sw - tw - 14);
    top = clamp3(top, 66, sh - th - 14);
    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }
  hideTooltip() {
    if (this.tooltipEl) this.tooltipEl.dataset.visible = "false";
  }
  openNode(node) {
    const file = this.app.vault.getAbstractFileByPath(node.path);
    if (!file) {
      new import_obsidian.Notice("\u8FD9\u9897\u661F\u5DF2\u7ECF\u4E0D\u5728\u4E86\u3002");
      return;
    }
    this.closeNodeMenu();
    this.closeActionWheel();
    this.clearMouseDwell();
    this.resetDwell();
    this.setHoverNode(null);
    this.handPress = null;
    const leaf = this.app.workspace.getLeaf("tab");
    const sourceLeaf = this.leaf;
    const fileMtime = Number(file.stat?.mtime) || 0;
    leaf.openFile(file);
    this.openHistory.push({
      file,
      path: file.path,
      fileMtime,
      leaf,
      sourceLeaf,
      at: Date.now()
    });
    if (this.openHistory.length > 12) this.openHistory.shift();
  }
  handleUndoShortcut(evt) {
    if (!(evt.ctrlKey || evt.metaKey) || evt.shiftKey || evt.altKey) return;
    if (String(evt.key || "").toLowerCase() !== "z") return;
    const last = this.openHistory[this.openHistory.length - 1];
    if (!last) return;
    if (Date.now() - last.at > UNDO_WINDOW_MS) {
      this.openHistory = [];
      return;
    }
    const active = this.app.workspace.activeLeaf;
    if (!active || active !== last.leaf) return;
    const activeFile = active.view && active.view.file;
    if (activeFile && activeFile.path !== last.path) return;
    const mtime = Number(last.file?.stat?.mtime) || 0;
    if (mtime && last.fileMtime && mtime !== last.fileMtime) {
      this.openHistory.pop();
      return;
    }
    evt.preventDefault();
    evt.stopPropagation();
    evt.stopImmediatePropagation();
    this.openHistory.pop();
    const source = last.sourceLeaf && last.sourceLeaf.view ? last.sourceLeaf : this.leaf;
    try {
      last.leaf.detach();
    } catch (e) {
    }
    try {
      const target = source && source.view ? source : this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
      if (target) this.app.workspace.setActiveLeaf(target, { focus: true });
    } catch (e) {
    }
    new import_obsidian.Notice("\u5DF2\u64A4\u9500\u6253\u5F00\uFF0C\u56DE\u5230\u624B\u5B87\u5B99");
  }
  /* ------------------------------------------------------------- hand --- */
  setupTracker() {
    const base = this.getAssetBase();
    const cdn = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm";
    this.tracker = new HandTracker({
      video: this.videoEl,
      wasmBase: `${base}/assets/mediapipe/wasm`,
      modelPath: `${base}/assets/models/hand_landmarker.task`,
      cdnWasmBase: cdn,
      cdnModelPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
      readModelBytes: () => this.readLocalModelBytes(),
      onStatus: (s) => this.handleTrackerStatus(s),
      onFrame: (f) => this.handleHandFrame(f)
    });
  }
  applyFlipSetting(value) {
    this.flipX = !!value;
    if (this.renderer) this.renderer.options.mirrorFlip = this.flipX;
    this.handSmooth = null;
  }
  applyMotionSetting(value) {
    if (this.renderer) this.renderer.setMotion(value);
  }
  applyMagnetSetting(value) {
    const raw = Number(value);
    const strength = clamp3(Number.isFinite(raw) ? raw : 0.5, 0, 1);
    this.magnetStrength = strength;
    this.magnetRadius = Math.round(strength * 76);
    this.magnetLockRadius = Math.round(strength * 148);
  }
  dwellSeconds() {
    return (this.dwellMs / 1e3).toFixed(1).replace(/\.0$/, "");
  }
  applyDwellSetting(value) {
    const ms = Number(value);
    this.dwellMs = clamp3(Number.isFinite(ms) ? ms : DEFAULT_DWELL_MS, 600, 3e3);
    this.clearMouseDwell();
    this.resetDwell();
    this.refreshDwellCopy();
  }
  isMainWindow() {
    try {
      return this.containerEl?.ownerDocument === document && this.app.workspace.containerEl.ownerDocument === document;
    } catch (e) {
      return false;
    }
  }
  applyGlobalHandSetting(value) {
    this.globalHandEnabled = !!value;
    if (this.globalHandEnabled) this.ensureGlobalOverlay();
    else this.destroyGlobalOverlay();
    this.updateGlobalOverlayVisibility();
  }
  ensureGlobalOverlay() {
    if (!this.globalHandEnabled || !this.isMainWindow() || this.globalOverlay) return;
    const canvas = document.createElement("canvas");
    canvas.className = "hv-global-hand";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    this.globalOverlay = canvas;
    this.globalCtx = canvas.getContext("2d");
    this.globalCursor = { has: false, x: 0, y: 0, tx: 0, ty: 0, progress: 0, label: "" };
    if (!this._globalResizeHandler) {
      this._globalResizeHandler = () => this.resizeGlobalOverlay();
      window.addEventListener("resize", this._globalResizeHandler, { passive: true });
    }
    this.resizeGlobalOverlay();
  }
  destroyGlobalOverlay() {
    if (this._globalResizeHandler) {
      window.removeEventListener("resize", this._globalResizeHandler);
      this._globalResizeHandler = null;
    }
    if (this.globalOverlay) {
      try {
        this.globalOverlay.remove();
      } catch (e) {
      }
    }
    this.globalOverlay = null;
    this.globalCtx = null;
    this.globalVisible = false;
    this.globalCursor.has = false;
    this.globalDwellTarget = null;
    this.closeGlobalWheel();
  }
  resizeGlobalOverlay() {
    if (!this.globalOverlay) return;
    const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.globalOverlay.width = Math.max(1, Math.round(w * dpr));
    this.globalOverlay.height = Math.max(1, Math.round(h * dpr));
    this.globalOverlay.style.width = `${w}px`;
    this.globalOverlay.style.height = `${h}px`;
    if (this.globalCtx) this.globalCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  updateGlobalOverlayVisibility() {
    const show = !!this.globalHandEnabled && this.isMainWindow() && this.cameraOn && this.app.workspace.activeLeaf !== this.leaf && document.hasFocus();
    this.globalVisible = show;
    if (!show) this.clearGlobalOverlay();
  }
  clearGlobalOverlay() {
    this.globalCursor.has = false;
    this.globalCursor.progress = 0;
    this.globalCursor.label = "";
    this.globalDwellTarget = null;
    this.globalPeacePrev = false;
    this.globalPinchPrev = false;
    this.closeGlobalWheel();
    this.globalFistStartedAt = 0;
    this.globalFistTriggered = false;
    this.globalPinchActive = false;
    this.globalPinchScroller = null;
    if (this.globalCtx && this.globalOverlay) {
      this.globalCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  globalActionable(el) {
    if (!el) return null;
    const selector = 'a, button, [role="button"], .clickable-icon, .nav-file-title, .nav-folder-title, .tree-item-self, .workspace-tab-header, .menu-item, .suggestion-item, .internal-link, .tag, .modal-close-button, .view-header-breadcrumb';
    const target = el.closest(selector);
    if (!target) return null;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return null;
    return target;
  }
  globalLabel(el) {
    const text = el?.getAttribute?.("aria-label") || el?.getAttribute?.("data-tooltip") || el?.getAttribute?.("title") || el?.innerText || "\u754C\u9762\u5143\u7D20";
    return String(text).replace(/\s+/g, " ").trim().slice(0, 22);
  }
  simulateGlobalClick(x, y) {
    const el = document.elementFromPoint(x, y);
    const target = this.globalActionable(el) || el;
    if (!target || typeof target.dispatchEvent !== "function") return;
    if (target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const rect = target.getBoundingClientRect();
    const cx = rect.width ? rect.left + rect.width / 2 : x;
    const cy = rect.height ? rect.top + rect.height / 2 : y;
    const base = {
      bubbles: true,
      cancelable: true,
      composed: true,
      clientX: cx,
      clientY: cy,
      button: 0,
      view: window
    };
    try {
      if (typeof PointerEvent === "function") {
        target.dispatchEvent(new PointerEvent("pointerdown", { ...base, buttons: 1, pointerId: 1, pointerType: "mouse" }));
      }
      target.dispatchEvent(new MouseEvent("mousedown", { ...base, buttons: 1 }));
      if (typeof PointerEvent === "function") {
        target.dispatchEvent(new PointerEvent("pointerup", { ...base, buttons: 0, pointerId: 1, pointerType: "mouse" }));
      }
      target.dispatchEvent(new MouseEvent("mouseup", { ...base, buttons: 0 }));
      target.dispatchEvent(new MouseEvent("click", { ...base, buttons: 0 }));
    } catch (e) {
      try {
        target.click();
      } catch (err) {
      }
    }
  }
  dispatchGlobalContextMenu(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el || typeof el.dispatchEvent !== "function") return;
    el.dispatchEvent(new MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      composed: true,
      clientX: x,
      clientY: y,
      button: 2,
      buttons: 2,
      view: window
    }));
  }
  activeMarkdownLeaf() {
    const leaf = this.app.workspace.activeLeaf;
    if (!leaf || leaf === this.leaf) return null;
    return leaf.view?.getViewType?.() === "markdown" ? leaf : null;
  }
  activeScroller(x, y) {
    const leaf = this.activeMarkdownLeaf();
    if (leaf) {
      const inNote = leaf.view.containerEl.querySelector(".cm-scroller, .markdown-preview-view, .markdown-reading-view");
      if (inNote) return inNote;
    }
    const el = document.elementFromPoint(x, y);
    return el?.closest?.(".cm-scroller, .markdown-preview-view, .markdown-reading-view, .markdown-source-view") || null;
  }
  closeActiveNote() {
    const leaf = this.activeMarkdownLeaf();
    if (!leaf) {
      new import_obsidian.Notice("\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u7B14\u8BB0\u53EF\u5173\u95ED\u3002");
      return false;
    }
    try {
      leaf.detach();
    } catch (e) {
      return false;
    }
    try {
      const target = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0] || this.leaf;
      if (target) this.app.workspace.setActiveLeaf(target, { focus: true });
    } catch (e) {
    }
    return true;
  }
  openGlobalWheel() {
    const leaf = this.activeMarkdownLeaf();
    if (!leaf) {
      new import_obsidian.Notice("\u5F53\u524D\u6CA1\u6709\u6253\u5F00\u7684\u7B14\u8BB0\u3002");
      return;
    }
    this.globalWheelOpen = true;
    this.globalWheelAnchor = { x: this.globalCursor.x, y: this.globalCursor.y };
    this.globalWheelItems = [
      { id: "close", label: "\u5173\u95ED\u5F53\u524D\u7B14\u8BB0" },
      { id: "copy", label: "\u590D\u5236\u5F53\u524D\u7B14\u8BB0\u94FE\u63A5" },
      { id: "graph", label: "\u56DE\u5230\u624B\u5B87\u5B99" }
    ];
    this.globalWheelHoverId = null;
    this.globalWheelHoverAt = 0;
    this.globalWheelProgress = 0;
    this.globalWheelOpenedAt = performance.now();
    this.globalDwellTarget = null;
    this.globalWheelRects = [];
  }
  closeGlobalWheel() {
    this.globalWheelOpen = false;
    this.globalWheelAnchor = { x: 0, y: 0 };
    this.globalWheelItems = [];
    this.globalWheelRects = [];
    this.globalWheelHoverId = null;
    this.globalWheelProgress = 0;
    this.globalWheelOpenedAt = 0;
  }
  activateGlobalWheel(id) {
    const leaf = this.activeMarkdownLeaf();
    this.closeGlobalWheel();
    if (id === "close") {
      this.closeActiveNote();
      return;
    }
    if (id === "copy") {
      const file = leaf?.view?.file;
      if (!file) {
        new import_obsidian.Notice("\u5F53\u524D\u6CA1\u6709\u53EF\u590D\u5236\u7684\u7B14\u8BB0\u3002");
        return;
      }
      navigator.clipboard.writeText(`[[${file.basename}]]`).then(() => new import_obsidian.Notice(`\u5DF2\u590D\u5236\uFF1A[[${file.basename}]]`)).catch(() => new import_obsidian.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u526A\u8D34\u677F\u6743\u9650\u3002"));
      return;
    }
    if (id === "graph") {
      try {
        this.app.workspace.setActiveLeaf(this.leaf, { focus: true });
      } catch (e) {
      }
    }
  }
  globalWheelPick(x, y) {
    for (const r of this.globalWheelRects || []) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.id;
    }
    return null;
  }
  drawGlobalWheel(ctx) {
    if (!this.globalWheelOpen) {
      this.globalWheelRects = [];
      return;
    }
    const c = this.globalCursor;
    const anchor = this.globalWheelAnchor;
    const items = this.globalWheelItems || [];
    if (!items.length) return;
    const panelW = 218;
    const rowH = 36;
    const headerH = 30;
    const pad3 = 9;
    const gap = 3;
    const panelH = headerH + items.length * (rowH + gap) + pad3;
    let left = anchor.x + 24;
    if (left + panelW > window.innerWidth - 10) left = anchor.x - panelW - 24;
    left = clamp3(left, 10, window.innerWidth - panelW - 10);
    let top = anchor.y + 22;
    if (top + panelH > window.innerHeight - 10) top = anchor.y - panelH - 22;
    top = clamp3(top, 10, window.innerHeight - panelH - 10);
    ctx.save();
    const palette = this.renderer?._theme || {};
    ctx.shadowColor = palette.bg || "transparent";
    ctx.shadowBlur = 30;
    const bg = ctx.createLinearGradient(left, top, left + panelW, top + panelH);
    bg.addColorStop(0, palette.secondary || "transparent");
    bg.addColorStop(1, palette.bg || "transparent");
    ctx.fillStyle = bg;
    ctx.strokeStyle = palette.muted || palette.text;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(left, top, panelW, panelH, 5);
    ctx.fill();
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = palette.text || "transparent";
    ctx.font = '9px "Cascadia Code", Consolas, monospace';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("GLOBAL ACTIONS", left + 13, top + 15);
    ctx.textAlign = "right";
    ctx.fillStyle = palette.muted || palette.text;
    ctx.fillText("ESC", left + panelW - 12, top + 15);
    ctx.textAlign = "left";
    this.globalWheelRects = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const iy = top + headerH + i * (rowH + gap);
      const hovered = this.globalWheelHoverId === item.id;
      if (hovered) {
        ctx.fillStyle = palette.accent || palette.text;
        ctx.beginPath();
        ctx.roundRect(left + pad3, iy, panelW - pad3 * 2, rowH, 3);
        ctx.fill();
      }
      ctx.fillStyle = hovered ? palette.text : palette.muted || palette.text;
      ctx.font = '12px "Cascadia Code", "Microsoft YaHei", Consolas, monospace';
      ctx.fillText(item.label, left + 20, iy + rowH / 2 + 0.5);
      ctx.fillStyle = palette.muted || palette.text;
      ctx.font = '9px "Cascadia Code", Consolas, monospace';
      ctx.textAlign = "right";
      ctx.fillText(String(i + 1), left + panelW - 16, iy + rowH / 2 + 0.5);
      ctx.textAlign = "left";
      if (hovered && this.globalWheelProgress > 0.01) {
        ctx.fillStyle = palette.warn || palette.accent;
        ctx.beginPath();
        ctx.roundRect(left + pad3, iy + rowH - 2, (panelW - pad3 * 2) * this.globalWheelProgress, 2, 1);
        ctx.fill();
      }
      this.globalWheelRects.push({ id: item.id, x: left + pad3, y: iy, w: panelW - pad3 * 2, h: rowH });
    }
    ctx.restore();
  }
  handleGlobalHandFrame(frame) {
    if (!frame || !this.globalHandEnabled || !this.globalOverlay) return;
    const visible = this.cameraOn && this.isMainWindow() && this.app.workspace.activeLeaf !== this.leaf && document.hasFocus();
    this.globalVisible = visible;
    const hasPointer = frame.pointerActive !== false;
    const closedFist = !!frame.fist;
    if (!visible || frame.active === false || !hasPointer && !closedFist) {
      this.clearGlobalOverlay();
      return;
    }
    const flip = !!this.plugin.settings.flipX;
    const nx = flip ? 1 - frame.nx : frame.nx;
    const tx = clamp3((nx - 0.5) * 1.12 + 0.5, 0, 1) * window.innerWidth;
    const ty = clamp3((frame.ny - 0.5) * 1.12 + 0.5, 0, 1) * window.innerHeight;
    const c = this.globalCursor;
    if (!c.has) {
      c.x = tx;
      c.y = ty;
      c.has = true;
    }
    c.tx = tx;
    c.ty = ty;
    const now = performance.now();
    const peace = hasPointer && frame.gesture === "peace";
    if (this.globalWheelOpen) {
      this.globalPeacePrev = peace;
      if (hasPointer) this.handleGlobalWheel(tx, ty, now);
      this.drawGlobalCursor();
      return;
    }
    if (peace && !this.globalPeacePrev) {
      this.openGlobalWheel();
      this.globalPeacePrev = true;
      if (this.globalWheelOpen) {
        this.drawGlobalCursor();
        return;
      }
    }
    this.globalPeacePrev = peace;
    if (frame.fist) {
      if (!this.globalFistStartedAt) this.globalFistStartedAt = now;
      const fistProgress = clamp3((now - this.globalFistStartedAt) / 900, 0, 1);
      c.progress = fistProgress;
      c.label = "\u63E1\u62F3 \xB7 \u5173\u95ED\u5F53\u524D\u7B14\u8BB0";
      if (fistProgress >= 1 && !this.globalFistTriggered) {
        this.globalFistTriggered = true;
        this.globalLastAction = now;
        this.closeActiveNote();
      }
      this.drawGlobalCursor();
      return;
    }
    this.globalFistStartedAt = 0;
    this.globalFistTriggered = false;
    if (hasPointer && frame.pinch) {
      if (!this.globalPinchActive) {
        this.globalPinchActive = true;
        this.globalPinchStartX = tx;
        this.globalPinchStartY = ty;
        this.globalPinchLastY = ty;
        this.globalPinchStartedAt = now;
        this.globalPinchScrolled = false;
        this.globalPinchScroller = this.activeScroller(tx, ty);
        this.globalDwellTarget = null;
      }
      const dy = ty - this.globalPinchLastY;
      this.globalPinchLastY = ty;
      if (Math.abs(ty - this.globalPinchStartY) > 10) this.globalPinchScrolled = true;
      if (this.globalPinchScrolled && this.globalPinchScroller) {
        this.globalPinchScroller.scrollTop -= dy * 1.6;
      }
      c.progress = 0;
      c.label = this.globalPinchScrolled ? "\u634F\u5408 \xB7 \u4E0A\u4E0B\u6EDA\u52A8" : "\u634F\u5408 \xB7 \u4E0A\u4E0B\u62D6\u52A8\u6216\u8F7B\u70B9";
      this.drawGlobalCursor();
      return;
    }
    if (this.globalPinchActive) {
      const wasScrolled = this.globalPinchScrolled;
      const duration = now - this.globalPinchStartedAt;
      this.globalPinchActive = false;
      this.globalPinchScroller = null;
      this.globalPinchScrolled = false;
      if (!wasScrolled && duration < 450 && now - this.globalLastAction > 450) {
        this.simulateGlobalClick(tx, ty);
        this.globalLastAction = now;
      }
      c.progress = 0;
      c.label = "";
      this.drawGlobalCursor();
      return;
    }
    if (!hasPointer) {
      c.progress = 0;
      c.label = "";
      this.drawGlobalCursor();
      return;
    }
    const raw = document.elementFromPoint(tx, ty);
    const target = this.globalActionable(raw);
    if (target) {
      if (this.globalDwellTarget !== target) {
        this.globalDwellTarget = target;
        this.globalDwellAt = now;
        c.progress = 0;
      } else {
        const elapsed = now - this.globalDwellAt;
        c.progress = clamp3(elapsed / this.dwellMs, 0, 1);
        if (c.progress >= 1 && now - this.globalLastAction > 750) {
          this.simulateGlobalClick(tx, ty);
          this.globalLastAction = now;
          this.globalDwellTarget = null;
          c.progress = 0;
        }
      }
      c.label = this.globalLabel(target);
    } else {
      this.globalDwellTarget = null;
      c.progress = 0;
      c.label = "";
    }
    this.drawGlobalCursor();
  }
  handleGlobalWheel(x, y, now) {
    const c = this.globalCursor;
    const item = this.globalWheelPick(x, y);
    if (now - this.globalWheelOpenedAt < 240) {
      c.label = "";
      c.progress = 0;
      return;
    }
    if (!item) {
      this.globalWheelHoverId = null;
      this.globalWheelProgress = 0;
      c.progress = 0;
      c.label = "\u52A8\u4F5C\u6761 \xB7 \u6307\u5411\u4E00\u9879";
      return;
    }
    if (this.globalWheelHoverId !== item) {
      this.globalWheelHoverId = item;
      this.globalWheelHoverAt = now;
      this.globalWheelProgress = 0;
    } else {
      this.globalWheelProgress = clamp3((now - this.globalWheelHoverAt) / 800, 0, 1);
    }
    c.progress = 0;
    c.label = "";
    if (this.globalWheelProgress >= 1) this.activateGlobalWheel(item);
  }
  drawGlobalCursor() {
    const ctx = this.globalCtx;
    const canvas = this.globalOverlay;
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const c = this.globalCursor;
    if (!this.globalVisible || !c.has) return;
    const k = 0.42;
    c.x += (c.tx - c.x) * k;
    c.y += (c.ty - c.y) * k;
    const x = c.x;
    const y = c.y;
    const progress = clamp3(c.progress, 0, 1);
    const palette = this.renderer?._theme || {};
    this.drawGlobalWheel(ctx);
    ctx.save();
    ctx.lineCap = "round";
    ctx.shadowColor = palette.accent || "transparent";
    ctx.shadowBlur = 12;
    ctx.strokeStyle = palette.accent || palette.text;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.stroke();
    if (progress > 0.01) {
      ctx.strokeStyle = palette.warn || palette.accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 19, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.stroke();
    }
    ctx.fillStyle = palette.text || "currentColor";
    ctx.beginPath();
    ctx.arc(x, y, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    if (c.label) {
      ctx.font = '11px "Cascadia Code", Consolas, monospace';
      const text = c.label;
      const w = Math.min(230, ctx.measureText(text).width + 18);
      const left = clamp3(x + 24, 12, window.innerWidth - w - 12);
      const top = clamp3(y - 34, 12, window.innerHeight - 36);
      ctx.fillStyle = palette.bg || "transparent";
      ctx.strokeStyle = palette.accent || palette.text;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(left, top, w, 25, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = palette.text || "transparent";
      ctx.fillText(text, left + 9, top + 17);
    }
    ctx.restore();
  }
  showZoomHUD() {
    if (!this.zoomPill || !this.renderer) return;
    const zoom = Number(this.renderer.getZoom?.() || 1.5);
    const pct = Math.round(zoom / 1.5 * 100);
    this.zoomPill.setText(`\u7F29\u653E ${pct}%`);
    this.zoomPill.dataset.visible = "true";
    clearTimeout(this.zoomHudTimer);
    this.zoomHudTimer = null;
  }
  hideZoomHUDSoon() {
    if (!this.zoomPill) return;
    clearTimeout(this.zoomHudTimer);
    this.zoomHudTimer = setTimeout(() => {
      if (this.zoomPill) this.zoomPill.dataset.visible = "false";
    }, 900);
  }
  refreshDwellCopy() {
    if (!this.rootEl) return;
    const sec = this.dwellSeconds();
    const caption = this.rootEl.querySelector(".hv-stage-caption-zh");
    const instruction = this.cameraOn ? `\u98DF\u6307\u6307\u5411 \xB7 \u505C\u4F4F ${sec} \u79D2\u6253\u5F00` : "\u9F20\u6807\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u5355\u51FB\u6253\u5F00";
    if (caption) caption.setText(instruction);
    const bottom = this.rootEl.querySelector(".hv-bottom-hint");
    if (bottom) bottom.setText(instruction);
    const hint = this.rootEl.querySelector(".hv-gesture-hint > span:nth-child(2)");
    if (hint) hint.setText(instruction);
    for (const row of this.rootEl.querySelectorAll(".hv-guide-row")) {
      if (row.innerText.includes("\u505C\u4F4F")) row.querySelector(".hv-key")?.setText(`\u505C\u4F4F ${sec} \u79D2`);
      if (row.innerText.includes("\u9F20\u6807")) row.querySelector("span:last-child")?.setText(`\u60AC\u505C ${sec} \u79D2\u6216\u5DE6\u952E`);
    }
    for (const item of this.rootEl.querySelectorAll(".hv-help-gesture")) {
      const title = item.querySelector("b");
      if (title && title.innerText.includes("\u505C\u4F4F")) {
        title.setText(`\u505C\u4F4F ${sec} \u79D2`);
        item.querySelector("span:last-child")?.setText(
          `\u98DF\u6307\u505C\u5728\u540C\u4E00\u9897\u7B14\u8BB0\u4E0A\u4E0D\u8981\u79FB\u5F00\uFF0C\u5149\u6807\u4E0A\u7684\u5706\u73AF\u8D70\u5B8C\uFF0C\u7B14\u8BB0\u5C31\u4F1A\u6253\u5F00\u3002`
        );
      }
    }
    const notes = this.rootEl.querySelectorAll(".hv-help-note");
    for (const note of notes) {
      if (note.innerText.startsWith("\u9F20\u6807\uFF1A")) {
        note.setText(`\u9F20\u6807\uFF1A\u60AC\u505C\u7B14\u8BB0 ${sec} \u79D2\u4F1A\u81EA\u52A8\u6253\u5F00\uFF1B\u60AC\u505C\u540E ${sec} \u79D2\u5185\uFF0C\u5728\u661F\u56FE\u4EFB\u610F\u4F4D\u7F6E\u6309\u5DE6\u952E\u4E5F\u80FD\u6253\u5F00\u3002\u53F3\u952E\u6253\u5F00\u7B14\u8BB0\u83DC\u5355\u3002`);
      }
    }
    this.updateTipAction();
  }
  async readLocalModelBytes() {
    const rel = `${this.app.vault.configDir}/plugins/${this.plugin.manifest.id}/assets/models/hand_landmarker.task`;
    try {
      const adapter = this.app.vault.adapter;
      if (typeof adapter.readBinary === "function") return await adapter.readBinary(rel);
    } catch (e) {
      console.warn("Handverse: local model buffer unavailable, falling back to fetch", e);
    }
    return null;
  }
  getAssetBase() {
    const rel = `${this.app.vault.configDir}/plugins/${this.plugin.manifest.id}`;
    const adapter = this.app.vault.adapter;
    try {
      if (typeof adapter.getResourcePath === "function") {
        const p = adapter.getResourcePath(rel);
        return String(p).split("?")[0].replace(/\/+$/, "");
      }
    } catch (e) {
      console.warn("Handverse: getResourcePath failed", e);
    }
    let basePath = "";
    try {
      basePath = adapter.getBasePath ? adapter.getBasePath() : adapter.basePath || "";
    } catch (e) {
    }
    if (!basePath) return "./" + rel;
    return "app://local/" + encodeURI(basePath.replace(/\\/g, "/") + "/" + rel).replace(/#/g, "%23");
  }
  async startCamera() {
    if (!this.tracker || this.cameraStarting || this.cameraOn) return;
    this.cameraStarting = true;
    this.rootEl.dataset.camera = "loading";
    this.setCameraOverlay("loading", "\u6B63\u5728\u70B9\u4EAE\u955C\u5B50\u2026");
    this.setStatus("loading", "\u8FDE\u63A5\u4E2D");
    try {
      const ok = await this.tracker.startCamera(this.plugin.settings.cameraDeviceId || "", {
        requireModel: true
      });
      if (this.destroyed) return;
      if (!ok) {
        this.cameraOn = false;
        this.rootEl.dataset.camera = "error";
        this.cameraBtn.classList.remove("is-on");
        const msg = this.lastCameraStatus?.phase === "error" ? this.lastCameraStatus.message : "\u6444\u50CF\u5934\u542F\u52A8\u5931\u8D25\u3002\u53EF\u4EE5\u7EE7\u7EED\u7528\u9F20\u6807\u548C\u952E\u76D8\u3002";
        this.setCameraOverlay("error", msg);
        this.setStatus("idle", "\u9F20\u6807\u6A21\u5F0F");
        new import_obsidian.Notice(msg);
        return;
      }
      this.cameraOn = true;
      this.rootEl.dataset.camera = "ready";
      this.cameraBtn.classList.add("is-on");
      this.setCameraOverlay("ready", "");
      this.setStatus("ready", "\u955C\u50CF\u5DF2\u8FDE");
      this.pinActiveCamera();
      this.updateCameraCount();
      this.updateGlobalOverlayVisibility();
    } catch (e) {
      if (this.destroyed) return;
      console.error("Handverse camera", e);
      this.cameraOn = false;
      this.rootEl.dataset.camera = "error";
      this.cameraBtn.classList.remove("is-on");
      const msg = e?.message || "\u65E0\u6CD5\u6253\u5F00\u6444\u50CF\u5934\u3002";
      this.setCameraOverlay("error", msg);
      this.setStatus("idle", "\u9F20\u6807\u6A21\u5F0F");
      new import_obsidian.Notice(msg);
    } finally {
      this.cameraStarting = false;
    }
  }
  async stopCamera() {
    try {
      this.tracker?.stopCamera();
    } catch (e) {
      console.error(e);
    }
    this.cameraOn = false;
    this.handActive = false;
    this.pointerActive = false;
    this.handSmooth = null;
    this.handPress = null;
    this.handDrag = null;
    this.handPinchPrev = false;
    this.peacePrev = false;
    this.closeNodeMenu();
    this.closeActionWheel();
    this.resetDwell();
    this.renderer?.setHand(null);
    if (this.rootEl) this.rootEl.dataset.camera = "off";
    this.cameraBtn?.classList.remove("is-on");
    this.setCameraOverlay("off", "\u6444\u50CF\u5934\u5DF2\u5173\u95ED");
    this.setStatus("idle", "\u672C\u5730");
    if (!this.pointerInside) this.setHoverNode(null);
    this.gestureLabel?.setText("\u7B49\u5F85\u624B\u52BF");
    this.fpsLabel?.setText("-- FPS");
    this.updateGlobalOverlayVisibility();
  }
  pinActiveCamera() {
    try {
      const track = this.videoEl?.srcObject?.getVideoTracks?.()[0];
      const id = track?.getSettings?.().deviceId;
      if (!id) return;
      if (this.plugin.settings.cameraDeviceId !== id) {
        this.plugin.settings.cameraDeviceId = id;
        this.plugin.saveSettings();
      }
      if (this.camRes) this.camRes.setText("CAM 1");
    } catch (e) {
    }
  }
  toggleCamera() {
    if (this.cameraStarting) return;
    if (this.cameraOn) this.stopCamera();
    else this.startCamera();
  }
  handleTrackerStatus(s) {
    if (!s || this.destroyed) return;
    this.lastCameraStatus = s;
    if (s.phase === "model-loading") {
      this.setStatus("loading", "\u52A0\u8F7D\u6A21\u578B");
      this.setCameraOverlay("loading", s.message || "\u6B63\u5728\u52A0\u8F7D\u672C\u5730\u624B\u90E8\u6A21\u578B\u2026");
    } else if (s.phase === "model-ready") {
      this.setStatus(this.cameraOn ? "ready" : "idle", "\u6A21\u578B\u5C31\u7EEA");
    } else if (s.phase === "camera-loading") {
      this.setStatus("loading", "\u6253\u5F00\u955C\u5934");
      this.setCameraOverlay("loading", s.message || "\u6B63\u5728\u8BF7\u6C42\u6444\u50CF\u5934\u2026");
    } else if (s.phase === "ready") {
      this.cameraOn = true;
      this.rootEl.dataset.camera = "ready";
      this.cameraBtn.classList.add("is-on");
      this.setCameraOverlay("ready", "");
      this.setStatus("ready", "\u955C\u50CF\u5DF2\u8FDE");
      this.updateCameraCount();
    } else if (s.phase === "stopped") {
      this.cameraOn = false;
      this.rootEl.dataset.camera = "off";
      this.cameraBtn.classList.remove("is-on");
      this.setCameraOverlay("off", "\u6444\u50CF\u5934\u5DF2\u5173\u95ED");
      this.setStatus("idle", "\u672C\u5730");
    } else if (s.phase === "error") {
      this.cameraOn = false;
      this.rootEl.dataset.camera = "error";
      this.cameraBtn.classList.remove("is-on");
      this.setCameraOverlay("error", s.message || "\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\u3002");
      this.setStatus("idle", "\u9F20\u6807\u6A21\u5F0F");
      if (!this.cameraStarting) {
        new import_obsidian.Notice(s.message || "\u624B\u5B87\u5B99\uFF1A\u6444\u50CF\u5934\u8FDE\u63A5\u5931\u8D25\u3002");
      }
    }
  }
  handleHandFrame(frame) {
    if (!frame || this.destroyed) return;
    if (this.app.workspace.activeLeaf !== this.leaf) {
      this.resetDwell();
      this.clearMouseDwell();
      this.handleGlobalHandFrame(frame);
      return;
    }
    if (this.globalVisible) {
      this.globalVisible = false;
      this.clearGlobalOverlay();
    }
    if (!frame.active) {
      if (this.handActive) {
        this.handActive = false;
        this.pointerActive = false;
        this.handSmooth = null;
        this.handPress = null;
        this.handDrag = null;
        this.handPinchPrev = false;
        this.peacePrev = false;
        this.resetDwell();
        this.renderer.setHand(null);
        this.gestureLabel?.setText("\u7B49\u5F85\u624B\u52BF");
        this.fpsLabel?.setText("-- FPS");
        if (!this.pointerInside) this.setHoverNode(null);
      }
      return;
    }
    this.hideGestureHint();
    const flip = !!this.plugin.settings.flipX;
    if (flip !== this.flipX) this.applyFlipSetting(flip);
    const w = this.sceneCanvas.clientWidth;
    const h = this.sceneCanvas.clientHeight;
    if (!w || !h) return;
    const pointerActive = frame.pointerActive !== false;
    const screenNx = flip ? 1 - frame.nx : frame.nx;
    const rawX = clamp3((screenNx - 0.5) * 1.24 + 0.5, 0, 1) * w;
    const rawY = clamp3((frame.ny - 0.5) * 1.2 + 0.5, 0, 1) * h;
    const now = performance.now();
    const dt = Math.min(90, now - (this.lastHandAt || now)) || 33;
    this.lastHandAt = now;
    if (pointerActive) {
      if (!this.handSmooth) this.handSmooth = { x: rawX, y: rawY };
      else {
        const k = 1 - Math.exp(-dt / 52);
        this.handSmooth.x += (rawX - this.handSmooth.x) * k;
        this.handSmooth.y += (rawY - this.handSmooth.y) * k;
      }
    } else {
      this.handSmooth = null;
    }
    const x = this.handSmooth?.x ?? w * 0.5;
    const y = this.handSmooth?.y ?? h * 0.5;
    this.handActive = true;
    this.pointerActive = pointerActive;
    if (this.wheelOpen) {
      this.peacePrev = pointerActive && frame.gesture === "peace";
      this.handleWheelHand(frame, x, y, now, pointerActive);
      return;
    }
    if (this.nodeMenuOpen) {
      this.peacePrev = pointerActive && frame.gesture === "peace";
      this.handleMenuHand(frame, x, y, now, pointerActive);
      return;
    }
    const pinching = pointerActive && !!frame.pinch;
    const peaceNow = pointerActive && !pinching && frame.gesture === "peace";
    const peaceWas = this.peacePrev;
    if (peaceNow) {
      this.peacePrev = true;
      this.resetDwell();
    } else {
      this.peacePrev = false;
    }
    if (!pointerActive) {
      this.resetDwell();
      if (!this.pointerInside) this.setHoverNode(null);
      this.handDrag = null;
      this.handPinchPrev = false;
      this.renderer.setHand({ ...frame, x, y, progress: 0, pinching: false, pointerActive: false, fist: false });
      this.gestureLabel?.setText("\u624B\u52BF");
      this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
      return;
    }
    this.hoverInput = "hand";
    let hoverNode = this.pickMagnetic(x, y, "hand");
    if (peaceNow && !peaceWas && hoverNode) {
      this.clearMouseDwell();
      this.resetDwell();
      this.hideTooltip();
      this.openActionWheel(hoverNode, { x, y });
    }
    if (pinching && !this.handPinchPrev) {
      this.handDrag = { x, y };
      this.hideGestureHint();
      this.showZoomHUD();
    }
    if (pinching && this.handDrag) {
      const dx = x - this.handDrag.x;
      const dy = y - this.handDrag.y;
      this.handDrag = { x, y };
      if (Math.abs(dx) > 0.4) this.renderer.orbitBy(dx * 1.05, 0);
      if (Math.abs(dy) > 0.4) this.renderer.zoomBy(dy * 6e-3);
      this.showZoomHUD();
      this.renderer.pokeIdle?.();
    }
    if (!pinching) {
      if (this.handDrag) this.hideZoomHUDSoon();
      this.handDrag = null;
    }
    let progress = 0;
    if (pinching || peaceNow) {
      this.resetDwell();
    } else if (hoverNode) {
      if (this.dwellNodeId !== hoverNode.id) {
        this.dwellNodeId = hoverNode.id;
        this.dwellStartedAt = now;
        this.dwellOpened = false;
      }
      this.dwellMissingAt = 0;
      const elapsed = now - this.dwellStartedAt;
      progress = clamp3(elapsed / this.dwellMs, 0, 1);
      if (!this.dwellOpened && elapsed >= this.dwellMs) {
        this.dwellOpened = true;
        this.openNode(hoverNode);
      }
    } else if (this.dwellNodeId) {
      if (!this.dwellMissingAt) this.dwellMissingAt = now;
      if (now - this.dwellMissingAt > DWELL_GRACE_MS) {
        this.resetDwell();
      } else {
        progress = this.dwellProgress;
      }
    } else {
      this.resetDwell();
    }
    this.dwellProgress = progress;
    this.handPinchPrev = pinching;
    this.renderer.setHand({ ...frame, x, y, progress, pinching, pointerActive: true, fist: false });
    if (performance.now() >= (this.mouseHoldUntil || 0) || pinching || this.handDrag || this.dwellNodeId) {
      this.setHoverNode(hoverNode, { x, y });
    }
    this.updateTipAction();
    this.gestureLabel?.setText(this.gestureText(frame, hoverNode, progress));
    this.fpsLabel?.setText(`${Math.round(frame.fps || 0)} FPS`);
  }
  resetDwell() {
    this.dwellNodeId = null;
    this.dwellStartedAt = 0;
    this.dwellOpened = false;
    this.dwellProgress = 0;
    this.dwellMissingAt = 0;
  }
  gestureText(frame, hoverNode, progress) {
    if (!this.pointerActive) return "\u7B49\u5F85\u624B\u52BF";
    if (frame.gesture === "peace") return hoverNode ? "\u4E24\u6307 \xB7 \u6253\u5F00\u52A8\u4F5C\u6761" : "\u4E24\u6307 \xB7 \u5148\u6307\u5411\u7B14\u8BB0";
    if (frame.gesture === "pinch" || this.handDrag) return this.handDrag ? "\u634F\u5408 \xB7 \u65CB\u8F6C\u661F\u56FE" : "\u634F\u5408";
    if (frame.gesture === "open") return "\u624B\u638C \xB7 \u661F\u56FE\u81EA\u8F6C";
    if (hoverNode) {
      if (progress > 0) {
        const left = Math.max(0, this.dwellMs / 1e3 - progress * (this.dwellMs / 1e3));
        return `\u6307\u5411 \xB7 ${hoverNode.title.slice(0, 8)} \xB7 ${left.toFixed(1)}s`;
      }
      return `\u6307\u5411 \xB7 ${hoverNode.title.slice(0, 10)}`;
    }
    return frame.handedness ? `${frame.handedness === "Left" ? "\u5DE6" : "\u53F3"}\u624B \xB7 \u79FB\u52A8` : "\u624B\u52BF \xB7 \u79FB\u52A8";
  }
  async updateCameraCount() {
    try {
      const devices = await this.tracker?.listCameras?.();
      this.cameraDevices = (devices || []).filter((d) => d && (!d.kind || d.kind === "videoinput"));
      const many = this.cameraDevices.length > 1;
      this.camCycleBtn?.classList.toggle("is-hidden", !many);
      if (this.camRes && this.cameraDevices.length) this.camRes.setText(`CAM ${this.cameraDevices.length}`);
    } catch (e) {
    }
  }
  async cycleCamera() {
    if (!this.cameraOn) {
      new import_obsidian.Notice("\u5148\u5F00\u542F\u955C\u50CF\uFF0C\u518D\u5207\u6362\u955C\u5934\u3002");
      return;
    }
    await this.updateCameraCount();
    if (this.cameraDevices.length < 2) {
      new import_obsidian.Notice("\u53EA\u627E\u5230\u4E00\u4E2A\u6444\u50CF\u5934\u3002");
      return;
    }
    const current = this.plugin.settings.cameraDeviceId;
    const idOf = (d) => d.deviceId || d.id || "";
    let idx = this.cameraDevices.findIndex((d) => idOf(d) === current);
    idx = (idx + 1) % this.cameraDevices.length;
    const dev = this.cameraDevices[idx];
    this.setCameraOverlay("loading", "\u6B63\u5728\u5207\u6362\u955C\u5934\u2026");
    try {
      const ok = await this.tracker.switchCamera(idOf(dev));
      if (!ok || this.destroyed) return;
      this.cameraOn = true;
      this.setCameraOverlay("ready", "");
      this.pinActiveCamera();
      if (this.camRes) this.camRes.setText(`CAM ${idx + 1}/${this.cameraDevices.length}`);
      new import_obsidian.Notice(`\u5DF2\u5207\u6362\u5230\uFF1A${dev.label || `\u955C\u5934 ${idx + 1}`}`);
    } catch (e) {
      if (this.destroyed) return;
      this.cameraOn = false;
      this.setCameraOverlay("error", e?.message || "\u5207\u6362\u955C\u5934\u5931\u8D25\u3002");
      this.setStatus("idle", "\u9F20\u6807\u6A21\u5F0F");
    }
  }
  setCameraOverlay(state, text) {
    if (!this.camOverlay) return;
    this.camOverlay.dataset.state = state;
    if (this.camText) this.camText.setText(text || "");
    if (this.camButton) {
      this.camButton.classList.toggle("is-hidden", state === "loading" || state === "ready");
      this.camButton.setText(state === "error" ? "\u91CD\u8BD5" : "\u5F00\u542F\u955C\u50CF");
    }
    this.gestureLabel?.setText(state === "ready" ? "\u7B49\u5F85\u624B\u52BF" : "\u9F20\u6807\u64CD\u4F5C\u53EF\u7528");
    this.refreshDwellCopy();
  }
  setStatus(state, text) {
    if (!this.statusChip) return;
    this.statusChip.dataset.state = state;
    this.statusText.setText(text);
  }
  hideGestureHint() {
    if (this.gestureHint) this.gestureHint.dataset.visible = "false";
  }
  /* ------------------------------------------------------------ misc --- */
  handleAction(action, evt) {
    switch (action) {
      case "refresh":
        this.rebuildGraph();
        new import_obsidian.Notice("\u624B\u5B87\u5B99\uFF1A\u91CD\u65B0\u8BFB\u53D6\u7B14\u8BB0\u3002");
        break;
      case "seed":
        this.seedNotes();
        break;
      case "camera":
        this.toggleCamera();
        break;
      case "tools":
        this.setToolsOpen(this.rootEl.dataset.toolsOpen !== "true");
        break;
      case "cycle-camera":
        this.cycleCamera();
        break;
      case "zoom-in":
        this.renderer.zoomBy(-220);
        this.showZoomHUD();
        this.hideZoomHUDSoon();
        break;
      case "zoom-out":
        this.renderer.zoomBy(220);
        this.showZoomHUD();
        this.hideZoomHUDSoon();
        break;
      case "recenter":
        this.renderer.resetCamera();
        this.showZoomHUD();
        this.hideZoomHUDSoon();
        break;
      case "help":
        this.toggleHelp();
        break;
      case "help-close":
        this.toggleHelp(false);
        break;
      case "dismiss-hint":
        this.hideGestureHint();
        break;
      default:
        break;
    }
    if (evt?.target?.blur) evt.target.blur();
  }
  async seedNotes() {
    try {
      const created = await ensureSeedNotes(this.app);
      if (created.length) new import_obsidian.Notice(`\u624B\u5B87\u5B99\uFF1A\u79CD\u4E0B ${created.length} \u9897\u7B14\u8BB0\u661F`);
      else new import_obsidian.Notice("\u793A\u4F8B\u7B14\u8BB0\u5DF2\u7ECF\u5728\u5E93\u91CC\u4E86\u3002");
      await this.rebuildGraph();
    } catch (e) {
      console.error(e);
      new import_obsidian.Notice("\u624B\u5B87\u5B99\uFF1A\u793A\u4F8B\u7B14\u8BB0\u521B\u5EFA\u5931\u8D25\u3002");
    }
  }
  toggleHelp(force) {
    this.helpOpen = typeof force === "boolean" ? force : !this.helpOpen;
    if (this.helpModal) this.helpModal.dataset.visible = String(this.helpOpen);
  }
  showLoading(text) {
    if (!this.loadingEl) return;
    this.loadingEl.dataset.visible = "true";
    this.loadingText?.setText(text);
  }
};

// src/settings.js
var import_obsidian2 = require("obsidian");
var DEFAULT_SETTINGS = {
  mode: "decentralized",
  autoStartCamera: true,
  autoSeed: true,
  seeded: false,
  hasOpened: false,
  maxNodes: 160,
  cameraDeviceId: "",
  flipX: false,
  dwellMs: 1500,
  globalHand: false,
  motion: 0.55,
  magnet: 0.5,
  savedViews: [],
  pinnedNodeIds: [],
  lastActiveViewId: ""
};
var HandVerseSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.addClass("sl-settings-handverse");
    containerEl.createEl("h2", { text: "Handverse \u624B\u5B87\u5B99" });
    containerEl.createEl("p", {
      text: "\u628A\u4F60\u7684\u7B14\u8BB0\u5E93\u53D8\u6210\u4E00\u5F20\u4E09\u7EF4\u661F\u56FE\uFF0C\u7528\u6444\u50CF\u5934\u91CC\u7684\u624B\u53BB\u8F6C\u52A8\u5B83\u3002\u6240\u6709\u624B\u90E8\u8BC6\u522B\u90FD\u5728\u672C\u673A\u5B8C\u6210\u3002"
    });
    new import_obsidian2.Setting(containerEl).setName("\u601D\u60F3\u62D3\u6251").setDesc("\u540C\u4E00\u6279\u7B14\u8BB0\u7684\u4E09\u79CD\u7EC4\u7EC7\u65B9\u5F0F\u3002\u4E5F\u53EF\u4EE5\u5728\u89C6\u56FE\u91CC\u6309 1 / 2 / 3 \u5207\u6362\u3002").addDropdown((drop) => {
      for (const mode of MODES) drop.addOption(mode, `${MODE_META[mode].label} \xB7 ${MODE_META[mode].en}`);
      drop.setValue(this.plugin.settings.mode);
      drop.onChange(async (value) => {
        this.plugin.settings.mode = value;
        await this.plugin.saveSettings();
        this.plugin.applyModeToViews(value);
      });
    });
    new import_obsidian2.Setting(containerEl).setName("\u505C\u7559\u6253\u5F00\u65F6\u95F4").setDesc("\u6307\u5C16\u6216\u9F20\u6807\u505C\u5728\u540C\u4E00\u9897\u7B14\u8BB0\u4E0A\u591A\u4E45\u540E\u6253\u5F00\u3002600\u20133000 \u6BEB\u79D2\uFF1B\u9ED8\u8BA4 1500 \u6BEB\u79D2\u3002").addSlider((slider) => slider.setLimits(600, 3e3, 100).setValue(Number(this.plugin.settings.dwellMs) || 1500).setDynamicTooltip().onChange(async (value) => {
      this.plugin.settings.dwellMs = value;
      await this.plugin.saveSettings();
      this.plugin.applyDwellToViews(value);
    }));
    new import_obsidian2.Setting(containerEl).setName("\u78C1\u5438\u5F3A\u5EA6").setDesc("0 \u4E3A\u5B8C\u5168\u5173\u95ED\u78C1\u5438\uFF0C100 \u4E3A\u5F3A\u78C1\u5438\u3002\u5F71\u54CD\u9F20\u6807\u548C\u624B\u52BF\u9760\u8FD1\u7B14\u8BB0\u65F6\u7684\u5438\u9644\u8303\u56F4\u4E0E\u9501\u5B9A\u8303\u56F4\u3002").addSlider((slider) => slider.setLimits(0, 100, 5).setValue(Number.isFinite(Number(this.plugin.settings.magnet)) ? Math.round(Number(this.plugin.settings.magnet) * 100) : 50).setDynamicTooltip().onChange(async (value) => {
      this.plugin.settings.magnet = value / 100;
      await this.plugin.saveSettings();
      this.plugin.applyMagnetToViews(value / 100);
    }));
    new import_obsidian2.Setting(containerEl).setName("\u661F\u7FA4\u6D3B\u6027").setDesc("0 \u4E3A\u5B8C\u5168\u51BB\u7ED3\uFF0C100 \u4E3A\u660E\u663E\u6F02\u6D6E\u3002\u8282\u70B9\u4F1A\u5728\u951A\u70B9\u9644\u8FD1\u505A\u7F13\u6162\u7684\u4E09\u7EF4\u547C\u5438\u8FD0\u52A8\u3002").addSlider((slider) => slider.setLimits(0, 100, 5).setValue(Number.isFinite(Number(this.plugin.settings.motion)) ? Math.round(Number(this.plugin.settings.motion) * 100) : 55).setDynamicTooltip().onChange(async (value) => {
      this.plugin.settings.motion = value / 100;
      await this.plugin.saveSettings();
      this.plugin.applyMotionToViews(value / 100);
    }));
    new import_obsidian2.Setting(containerEl).setName("\u5168\u5C40\u624B\u52BF\uFF08\u4EC5\u4E3B\u7A97\u53E3\uFF09").setDesc("\u5F00\u542F\u540E\uFF0C\u5207\u5230\u5176\u4ED6\u7B14\u8BB0\u65F6\u624B\u52BF\u4ECD\u7136\u6709\u6548\uFF1A\u60AC\u505C\u53EF\u70B9\u51FB\u754C\u9762\u5143\u7D20\uFF0C\u270C \u6253\u5F00\u52A8\u4F5C\u6761\uFF0C\u270A \u63E1\u62F3\u5173\u95ED\u5F53\u524D\u7B14\u8BB0\uFF0C\u634F\u5408\u4E0A\u4E0B\u62D6\u52A8\u6EDA\u52A8\u7B14\u8BB0\u3002\u53EA\u4F5C\u7528\u4E8E Obsidian \u4E3B\u7A97\u53E3\uFF0C\u5F39\u51FA\u7A97\u53E3/\u5176\u4ED6\u5C4F\u5E55\u65E0\u6548\u3002").addToggle((toggle) => toggle.setValue(Boolean(this.plugin.settings.globalHand)).onChange(async (value) => {
      this.plugin.settings.globalHand = value;
      await this.plugin.saveSettings();
      this.plugin.applyGlobalHandToViews(value);
    }));
    new import_obsidian2.Setting(containerEl).setName("\u5DE6\u53F3\u65B9\u5411\u53CD\u8F6C").setDesc("\u5982\u679C\u624B\u5F80\u5DE6\u79FB\u52A8\u3001\u5149\u6807\u5374\u5F80\u53F3\uFF0C\u6253\u5F00\u8FD9\u4E2A\u5F00\u5173\u3002\u955C\u50CF\u65B9\u5411\u4F1A\u4E00\u8D77\u6821\u6B63\uFF0C\u5149\u6807\u548C\u955C\u5B50\u91CC\u59CB\u7EC8\u4E00\u81F4\u3002").addToggle((toggle) => toggle.setValue(Boolean(this.plugin.settings.flipX)).onChange(async (value) => {
      this.plugin.settings.flipX = value;
      await this.plugin.saveSettings();
      this.plugin.applyFlipToViews(value);
    }));
    new import_obsidian2.Setting(containerEl).setName("\u6253\u5F00\u89C6\u56FE\u65F6\u81EA\u52A8\u5F00\u542F\u6444\u50CF\u5934").setDesc("\u5173\u95ED\u540E\uFF0C\u89C6\u56FE\u6253\u5F00\u65F6\u53EA\u663E\u793A\u661F\u56FE\uFF1B\u955C\u50CF\u9762\u677F\u91CC\u4ECD\u53EF\u624B\u52A8\u5F00\u542F\u3002").addToggle((toggle) => toggle.setValue(this.plugin.settings.autoStartCamera).onChange(async (value) => {
      this.plugin.settings.autoStartCamera = value;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(containerEl).setName("\u7A7A\u5E93\u9996\u6B21\u4F7F\u7528\u65F6\u79CD\u4E0B\u793A\u4F8B\u7B14\u8BB0").setDesc("\u4EC5\u5F53\u5E93\u91CC\u8FD8\u6CA1\u6709 Markdown \u7B14\u8BB0\u65F6\uFF0C\u521B\u5EFA 14 \u7BC7\u76F8\u4E92\u94FE\u63A5\u7684\u77ED\u7B14\u8BB0\u300C\u624B\u5B87\u5B99\u300D\u3002\u7EDD\u4E0D\u8986\u76D6\u5DF2\u6709\u6587\u4EF6\u3002").addToggle((toggle) => toggle.setValue(this.plugin.settings.autoSeed).onChange(async (value) => {
      this.plugin.settings.autoSeed = value;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(containerEl).setName("\u6700\u591A\u5C55\u793A\u7B14\u8BB0\u6570").setDesc("\u8F83\u5927\u7684\u5E93\u53EA\u53D6\u8FDE\u63A5\u6700\u591A\u548C\u6700\u8FD1\u7684\u7B14\u8BB0\uFF0C\u907F\u514D\u661F\u56FE\u8FC7\u5BC6\u3002").addSlider((slider) => slider.setLimits(30, 300, 10).setValue(this.plugin.settings.maxNodes).setDynamicTooltip().onChange(async (value) => {
      this.plugin.settings.maxNodes = value;
      await this.plugin.saveSettings();
    }));
    new import_obsidian2.Setting(containerEl).setName("\u8865\u9F50\u793A\u4F8B\u7B14\u8BB0").setDesc("\u53EA\u521B\u5EFA\u7F3A\u5931\u7684\u793A\u4F8B\u6587\u4EF6\uFF0C\u4E0D\u4FEE\u6539\u4F60\u5DF2\u7ECF\u5199\u8FC7\u7684\u5185\u5BB9\u3002").addButton((btn) => btn.setButtonText("\u79CD\u4E0B / \u8865\u9F50").onClick(async () => {
      const created = await this.plugin.seedNotes(false);
      new import_obsidian2.Notice(created.length ? `\u5DF2\u521B\u5EFA ${created.length} \u7BC7\u793A\u4F8B\u7B14\u8BB0\u3002` : "\u793A\u4F8B\u7B14\u8BB0\u5DF2\u7ECF\u9F50\u5168\u3002");
    }));
    new import_obsidian2.Setting(containerEl).setName("\u538B\u529B\u6D4B\u8BD5").setDesc("\u751F\u6210 96 \u7BC7\u4E92\u76F8\u8FDE\u63A5\u7684\u6D4B\u8BD5\u7B14\u8BB0\uFF0C\u89C2\u5BDF\u5927\u56FE\u5E03\u5C40\u4E0E\u6027\u80FD\uFF1B\u53EA\u5199\u5165\u300C\u538B\u529B\u6D4B\u8BD5/\u300D\u6587\u4EF6\u5939\u3002").addButton((btn) => btn.setButtonText("\u751F\u6210 96 \u7BC7").onClick(async () => {
      const created = await this.plugin.generateStressNotes(96);
      new import_obsidian2.Notice(created.length ? `\u5DF2\u751F\u6210 ${created.length} \u7BC7\u538B\u529B\u6D4B\u8BD5\u7B14\u8BB0\u3002` : "\u538B\u529B\u6D4B\u8BD5\u7B14\u8BB0\u5DF2\u7ECF\u5B58\u5728\u3002");
    })).addButton((btn) => btn.setButtonText("\u6E05\u7406").setWarning().onClick(async () => {
      const deleted = await this.plugin.clearStressNotes();
      new import_obsidian2.Notice(deleted.length ? `\u5DF2\u6E05\u7406\u538B\u529B\u6D4B\u8BD5\u7B14\u8BB0\u3002` : "\u6CA1\u6709\u53EF\u6E05\u7406\u7684\u5185\u5BB9\u3002");
    }));
    new import_obsidian2.Setting(containerEl).setName("\u6253\u5F00\u624B\u5B87\u5B99").setDesc("\u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00\u4E09\u7EF4\u661F\u56FE\u3002").addButton((btn) => btn.setButtonText("\u6253\u5F00").setCta().onClick(() => this.plugin.openView()));
    containerEl.createEl("p", {
      cls: "setting-item-description",
      text: "\u9690\u79C1\uFF1A\u6444\u50CF\u5934\u6D41\u53EA\u5728\u5F53\u524D\u89C6\u56FE\u5185\u5904\u7406\uFF1B\u955C\u50CF\u548C\u624B\u52BF\u9AA8\u67B6\u7531\u672C\u673A Canvas \u7ED8\u5236\u3002\u63D2\u4EF6\u4E0D\u5F55\u5236\u3001\u4E0D\u4FDD\u5B58\u3001\u4E0D\u53D1\u9001\u753B\u9762\u3002"
    });
  }
};

// src/stress.js
var STRESS_FOLDER = "\u538B\u529B\u6D4B\u8BD5";
var STRESS_PREFIX = "\u538B\u529B\u7B14\u8BB0";
var STRESS_TAG = "\u538B\u529B\u6D4B\u8BD5";
var CATEGORIES = ["\u8BA4\u77E5", "\u8BED\u8A00", "\u521B\u9020", "\u65F6\u95F4", "\u8EAB\u4F53", "\u77E5\u8BC6", "\u751F\u6D3B", "\u5E8F\u7AE0"];
function pad(n, width = 3) {
  return String(n).padStart(width, "0");
}
function coords(i, total) {
  const y = 1 - 2 * ((i + 0.5) / total);
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = i * Math.PI * (3 - Math.sqrt(5)) + 0.4;
  const radius = 145 + 85 * (i * 37 % 17 / 16);
  return [
    Math.round(Math.cos(theta) * ring * radius),
    Math.round(y * radius * 0.95),
    Math.round(Math.sin(theta) * ring * radius)
  ];
}
function noteContent(i, total) {
  const n = pad(i + 1);
  const prev = pad((i - 1 + total) % total + 1);
  const next = pad((i + 1) % total + 1);
  const category = CATEGORIES[i % CATEGORIES.length];
  const [x, y, z] = coords(i, total);
  const title = `${STRESS_PREFIX} ${n}`;
  return [
    "---",
    `title: ${title}`,
    `category: ${category}`,
    `tags: [${STRESS_TAG}, ${category}, \u81EA\u52A8\u751F\u6210]`,
    `space: [${x}, ${y}, ${z}]`,
    "stress: true",
    "created: 2026-02-18",
    "---",
    "",
    `# ${title}`,
    "",
    `\u8FD9\u662F\u538B\u529B\u6D4B\u8BD5\u661F\u7FA4\u4E2D\u7684\u7B2C ${i + 1} \u9897\u3002\u5B83\u7684\u4F4D\u7F6E\u3001\u5206\u7C7B\u548C\u8FDE\u63A5\u90FD\u662F\u81EA\u52A8\u751F\u6210\u7684\uFF0C\u7528\u6765\u89C2\u5BDF\u5927\u56FE\u4E0B\u7684\u5E03\u5C40\u3001\u6807\u7B7E\u5BC6\u5EA6\u548C\u624B\u90E8\u8FFD\u8E2A\u5E27\u7387\u3002`,
    "",
    "\u5B83\u6CA1\u6709\u9700\u8981\u8BA4\u771F\u9605\u8BFB\u7684\u5185\u5BB9\uFF0C\u53EA\u6709\u7528\u4E8E\u6D4B\u8BD5\u7684\u91CD\u91CF\u3002",
    "",
    "## \u538B\u529B\u8FDE\u63A5",
    "",
    `- [[00 \u624B\u5B87\u5B99]] \u2014 \u56DE\u5230\u4E2D\u5FC3\u661F\u3002`,
    `- [[${STRESS_PREFIX} ${prev}]] \u2014 \u5DE6\u90BB\u3002`,
    `- [[${STRESS_PREFIX} ${next}]] \u2014 \u53F3\u90BB\u3002`,
    ""
  ].join("\n");
}
async function generateStressNotes(app, count = 96) {
  if (!app?.vault) return [];
  const total = Math.max(1, Math.min(240, Math.floor(count) || 96));
  const folderPath = STRESS_FOLDER;
  let folder = app.vault.getAbstractFileByPath(folderPath);
  if (!folder) {
    try {
      folder = await app.vault.createFolder(folderPath);
    } catch (e) {
      folder = app.vault.getAbstractFileByPath(folderPath);
    }
  }
  if (!folder) return [];
  const created = [];
  for (let i = 0; i < total; i += 1) {
    const path = `${folderPath}/${STRESS_PREFIX} ${pad(i + 1)}.md`;
    if (app.vault.getAbstractFileByPath(path)) continue;
    try {
      await app.vault.create(path, noteContent(i, total));
      created.push(path);
    } catch (e) {
      if (!app.vault.getAbstractFileByPath(path)) console.warn("Handverse stress note", e);
    }
  }
  return created;
}
async function removeStressNotes(app) {
  if (!app?.vault) return [];
  const folder = app.vault.getAbstractFileByPath(STRESS_FOLDER);
  if (!folder) return [];
  const deleted = [];
  const children = folder.children ? folder.children.slice() : [];
  for (const child of children) {
    try {
      await app.vault.delete(child, true);
      deleted.push(child.path || child.name);
    } catch (e) {
      console.warn("Handverse stress cleanup", e);
    }
  }
  try {
    await app.vault.delete(folder, true);
  } catch (e) {
  }
  return deleted;
}

// src/main.js
var HandVersePlugin = class extends import_obsidian3.Plugin {
  async onload() {
    await this.loadSettings();
    this.registerView(VIEW_TYPE, (leaf) => new HandVerseView(leaf, this));
    this.addRibbonIcon("hand", "\u6253\u5F00 Handverse \u624B\u5B87\u5B99", () => this.openView());
    this.addCommand({
      id: "open-handverse",
      name: "\u6253\u5F00\u624B\u5B87\u5B99",
      callback: () => this.openView()
    });
    this.addCommand({
      id: "search-handverse-notes",
      name: "\u641C\u7D22\u624B\u5B87\u5B99\u7B14\u8BB0",
      callback: async () => {
        await this.openView();
        window.setTimeout(() => this.findView()?.focusSearch(), 0);
      }
    });
    this.addCommand({
      id: "seed-handverse-notes",
      name: "\u79CD\u4E0B / \u8865\u9F50\u793A\u4F8B\u7B14\u8BB0",
      callback: async () => {
        const created = await this.seedNotes(false);
        new import_obsidian3.Notice(created.length ? `\u624B\u5B87\u5B99\uFF1A\u79CD\u4E0B ${created.length} \u9897\u7B14\u8BB0\u661F` : "\u624B\u5B87\u5B99\uFF1A\u793A\u4F8B\u7B14\u8BB0\u5DF2\u7ECF\u9F50\u5168\u3002");
      }
    });
    this.addCommand({
      id: "cycle-handverse-topology",
      name: "\u5207\u6362\u601D\u60F3\u62D3\u6251",
      callback: () => this.cycleTopology()
    });
    this.addCommand({
      id: "toggle-handverse-camera",
      name: "\u5F00 / \u5173\u955C\u50CF\u6444\u50CF\u5934",
      callback: () => this.findView()?.toggleCamera()
    });
    this.addCommand({
      id: "generate-stress-notes",
      name: "\u538B\u529B\u6D4B\u8BD5\uFF1A\u751F\u6210 96 \u7BC7\u7B14\u8BB0",
      callback: () => this.generateStressNotes()
    });
    this.addCommand({
      id: "clear-stress-notes",
      name: "\u538B\u529B\u6D4B\u8BD5\uFF1A\u6E05\u7406\u751F\u6210\u7684\u7B14\u8BB0",
      callback: () => this.clearStressNotes()
    });
    this.addSettingTab(new HandVerseSettingTab(this.app, this));
    this.app.workspace.onLayoutReady(() => this.onLayoutReady());
  }
  async onLayoutReady() {
    if (this.settings.autoSeed && !this.settings.seeded) {
      if (this.app.vault.getMarkdownFiles().length === 0) {
        try {
          const created = await ensureSeedNotes(this.app);
          if (created.length) new import_obsidian3.Notice(`\u624B\u5B87\u5B99\uFF1A\u4E3A\u4F60\u79CD\u4E0B ${created.length} \u9897\u7B14\u8BB0\u661F\u3002`);
        } catch (e) {
          console.error("Handverse seed", e);
        }
      }
      this.settings.seeded = true;
      await this.saveSettings();
    }
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (!existing.length && !this.settings.hasOpened) {
      this.settings.hasOpened = true;
      await this.saveSettings();
      window.setTimeout(() => this.openView(), 700);
    }
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
  findView() {
    const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    return leaf?.view instanceof HandVerseView ? leaf.view : null;
  }
  async openView() {
    let leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = this.app.workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
  }
  async generateStressNotes(count = 96) {
    const created = await generateStressNotes(this.app, count);
    new import_obsidian3.Notice(created.length ? `\u538B\u529B\u6D4B\u8BD5\uFF1A\u79CD\u4E0B ${created.length} \u7BC7\u7B14\u8BB0` : "\u538B\u529B\u6D4B\u8BD5\u7B14\u8BB0\u5DF2\u7ECF\u5B58\u5728\u3002");
    const view = this.findView();
    if (view) view.scheduleRebuild(300);
    return created;
  }
  async clearStressNotes() {
    const deleted = await removeStressNotes(this.app);
    new import_obsidian3.Notice(deleted.length ? `\u538B\u529B\u6D4B\u8BD5\uFF1A\u6E05\u7406\u4E86 ${deleted.length} \u4E2A\u6587\u4EF6` : "\u6CA1\u6709\u538B\u529B\u6D4B\u8BD5\u7B14\u8BB0\u9700\u8981\u6E05\u7406\u3002");
    const view = this.findView();
    if (view) view.scheduleRebuild(300);
    return deleted;
  }
  async seedNotes(showNotice = true) {
    try {
      const created = await ensureSeedNotes(this.app);
      if (showNotice && created.length) new import_obsidian3.Notice(`\u624B\u5B87\u5B99\uFF1A\u79CD\u4E0B ${created.length} \u9897\u7B14\u8BB0\u661F`);
      return created;
    } catch (e) {
      console.error("Handverse seed", e);
      if (showNotice) new import_obsidian3.Notice("\u624B\u5B87\u5B99\uFF1A\u793A\u4F8B\u7B14\u8BB0\u521B\u5EFA\u5931\u8D25\uFF0C\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\u3002");
      return [];
    }
  }
  applyModeToViews(mode) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyMode(mode, { save: false });
    }
  }
  applyFlipToViews(value) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyFlipSetting(value);
    }
  }
  applyDwellToViews(value) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyDwellSetting(value);
    }
  }
  applyGlobalHandToViews(value) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyGlobalHandSetting(value);
    }
  }
  applyMotionToViews(value) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyMotionSetting(value);
    }
  }
  applyMagnetToViews(value) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof HandVerseView) leaf.view.applyMagnetSetting(value);
    }
  }
  async cycleTopology() {
    const modes = ["centralized", "decentralized", "distributed"];
    const idx = modes.indexOf(this.settings.mode);
    this.settings.mode = modes[(idx + 1) % modes.length];
    await this.saveSettings();
    this.applyModeToViews(this.settings.mode);
    const view = this.findView();
    if (!view) await this.openView();
  }
  onunload() {
  }
};
