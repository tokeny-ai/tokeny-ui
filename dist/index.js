var ps = Object.defineProperty;
var hs = (t, n, s) => n in t ? ps(t, n, { enumerable: !0, configurable: !0, writable: !0, value: s }) : t[n] = s;
var Sr = (t, n, s) => hs(t, typeof n != "symbol" ? n + "" : n, s);
import { jsx as e, jsxs as r, Fragment as oe } from "react/jsx-runtime";
import { createContext as Br, useContext as qt, useState as D, useEffect as V, forwardRef as Yt, useRef as G, useLayoutEffect as ft, useId as fe, useMemo as be, Fragment as xs, useCallback as Ee, Component as gs } from "react";
import { LoaderCircle as Pe, X as de, Check as ke, Copy as ur, GripVertical as Nn, GripHorizontal as vs, EyeOff as fr, Eye as Vt, Minus as _r, Plus as We, ChevronDown as Je, Search as yt, Pipette as ys, Star as Tr, ChevronsLeft as zn, ChevronLeft as Or, ChevronRight as et, ChevronsRight as jn, CalendarDays as An, ArrowRight as Cn, Clock as br, Columns3 as ws, RotateCcw as zt, ArrowUp as Sn, ArrowDown as ks, Download as Dr, RefreshCw as mr, Minimize2 as En, Maximize2 as Tn, Filter as tn, ChevronUp as Rr, ArrowUpDown as Ns, Pencil as Dn, MoreHorizontal as Pr, UploadCloud as zs, Trash2 as Wt, File as In, AlertCircle as Fr, TriangleAlert as js, CheckCircle2 as Zt, Info as lr, FolderOpen as Mn, Folder as $n, ZoomOut as As, ZoomIn as Cs, RotateCw as Ss, Sparkles as Le, ShieldAlert as Es, AlertTriangle as Ur, XCircle as Hr, PanelLeftOpen as Ts, PanelLeftClose as Ds, Menu as rn, Grid2x2 as Is, Zap as Gt, ArrowLeft as Ms, LogIn as Ir, Settings as $s, Crown as Ls, ExternalLink as or, LogOut as Bs, Eraser as Ln, Settings2 as _s, PictureInPicture2 as Os, PanelRight as Rs, MessageSquare as Ps, GitPullRequestArrow as Fs, KeyRound as Bn, ShieldCheck as Us, Brain as Hs, Wrench as Ks, ThumbsUp as Ws, ThumbsDown as Gs, Square as qs, WandSparkles as nn, ImagePlus as Ys, SlidersHorizontal as Vs, Dices as Zs, AlertOctagon as Xs, Keyboard as Qs, Lock as _n, Unlock as Js, Link2 as ea, UserPlus as On, Bell as ta, CheckCheck as ra, Inbox as na, User as sn, Users as an, ChevronsUpDown as sa, Sun as aa, Moon as ia } from "lucide-react";
import { createPortal as pr } from "react-dom";
function Rn(t) {
  var n, s, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var i = t.length;
    for (n = 0; n < i; n++) t[n] && (s = Rn(t[n])) && (a && (a += " "), a += s);
  } else for (s in t) t[s] && (a && (a += " "), a += s);
  return a;
}
function la() {
  for (var t, n, s = 0, a = "", i = arguments.length; s < i; s++) (t = arguments[s]) && (n = Rn(t)) && (a && (a += " "), a += n);
  return a;
}
const Kr = "-", oa = (t) => {
  const n = ca(t), {
    conflictingClassGroups: s,
    conflictingClassGroupModifiers: a
  } = t;
  return {
    getClassGroupId: (d) => {
      const u = d.split(Kr);
      return u[0] === "" && u.length !== 1 && u.shift(), Pn(u, n) || da(d);
    },
    getConflictingClassGroupIds: (d, u) => {
      const m = s[d] || [];
      return u && a[d] ? [...m, ...a[d]] : m;
    }
  };
}, Pn = (t, n) => {
  var d;
  if (t.length === 0)
    return n.classGroupId;
  const s = t[0], a = n.nextPart.get(s), i = a ? Pn(t.slice(1), a) : void 0;
  if (i)
    return i;
  if (n.validators.length === 0)
    return;
  const f = t.join(Kr);
  return (d = n.validators.find(({
    validator: u
  }) => u(f))) == null ? void 0 : d.classGroupId;
}, ln = /^\[(.+)\]$/, da = (t) => {
  if (ln.test(t)) {
    const n = ln.exec(t)[1], s = n == null ? void 0 : n.substring(0, n.indexOf(":"));
    if (s)
      return "arbitrary.." + s;
  }
}, ca = (t) => {
  const {
    theme: n,
    prefix: s
  } = t, a = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return fa(Object.entries(t.classGroups), s).forEach(([f, d]) => {
    Mr(d, a, f, n);
  }), a;
}, Mr = (t, n, s, a) => {
  t.forEach((i) => {
    if (typeof i == "string") {
      const f = i === "" ? n : on(n, i);
      f.classGroupId = s;
      return;
    }
    if (typeof i == "function") {
      if (ua(i)) {
        Mr(i(a), n, s, a);
        return;
      }
      n.validators.push({
        validator: i,
        classGroupId: s
      });
      return;
    }
    Object.entries(i).forEach(([f, d]) => {
      Mr(d, on(n, f), s, a);
    });
  });
}, on = (t, n) => {
  let s = t;
  return n.split(Kr).forEach((a) => {
    s.nextPart.has(a) || s.nextPart.set(a, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), s = s.nextPart.get(a);
  }), s;
}, ua = (t) => t.isThemeGetter, fa = (t, n) => n ? t.map(([s, a]) => {
  const i = a.map((f) => typeof f == "string" ? n + f : typeof f == "object" ? Object.fromEntries(Object.entries(f).map(([d, u]) => [n + d, u])) : f);
  return [s, i];
}) : t, ba = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let n = 0, s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  const i = (f, d) => {
    s.set(f, d), n++, n > t && (n = 0, a = s, s = /* @__PURE__ */ new Map());
  };
  return {
    get(f) {
      let d = s.get(f);
      if (d !== void 0)
        return d;
      if ((d = a.get(f)) !== void 0)
        return i(f, d), d;
    },
    set(f, d) {
      s.has(f) ? s.set(f, d) : i(f, d);
    }
  };
}, Fn = "!", ma = (t) => {
  const {
    separator: n,
    experimentalParseClassName: s
  } = t, a = n.length === 1, i = n[0], f = n.length, d = (u) => {
    const m = [];
    let l = 0, p = 0, o;
    for (let g = 0; g < u.length; g++) {
      let c = u[g];
      if (l === 0) {
        if (c === i && (a || u.slice(g, g + f) === n)) {
          m.push(u.slice(p, g)), p = g + f;
          continue;
        }
        if (c === "/") {
          o = g;
          continue;
        }
      }
      c === "[" ? l++ : c === "]" && l--;
    }
    const v = m.length === 0 ? u : u.substring(p), y = v.startsWith(Fn), b = y ? v.substring(1) : v, h = o && o > p ? o - p : void 0;
    return {
      modifiers: m,
      hasImportantModifier: y,
      baseClassName: b,
      maybePostfixModifierPosition: h
    };
  };
  return s ? (u) => s({
    className: u,
    parseClassName: d
  }) : d;
}, pa = (t) => {
  if (t.length <= 1)
    return t;
  const n = [];
  let s = [];
  return t.forEach((a) => {
    a[0] === "[" ? (n.push(...s.sort(), a), s = []) : s.push(a);
  }), n.push(...s.sort()), n;
}, ha = (t) => ({
  cache: ba(t.cacheSize),
  parseClassName: ma(t),
  ...oa(t)
}), xa = /\s+/, ga = (t, n) => {
  const {
    parseClassName: s,
    getClassGroupId: a,
    getConflictingClassGroupIds: i
  } = n, f = [], d = t.trim().split(xa);
  let u = "";
  for (let m = d.length - 1; m >= 0; m -= 1) {
    const l = d[m], {
      modifiers: p,
      hasImportantModifier: o,
      baseClassName: v,
      maybePostfixModifierPosition: y
    } = s(l);
    let b = !!y, h = a(b ? v.substring(0, y) : v);
    if (!h) {
      if (!b) {
        u = l + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (h = a(v), !h) {
        u = l + (u.length > 0 ? " " + u : u);
        continue;
      }
      b = !1;
    }
    const g = pa(p).join(":"), c = o ? g + Fn : g, w = c + h;
    if (f.includes(w))
      continue;
    f.push(w);
    const N = i(h, b);
    for (let k = 0; k < N.length; ++k) {
      const A = N[k];
      f.push(c + A);
    }
    u = l + (u.length > 0 ? " " + u : u);
  }
  return u;
};
function va() {
  let t = 0, n, s, a = "";
  for (; t < arguments.length; )
    (n = arguments[t++]) && (s = Un(n)) && (a && (a += " "), a += s);
  return a;
}
const Un = (t) => {
  if (typeof t == "string")
    return t;
  let n, s = "";
  for (let a = 0; a < t.length; a++)
    t[a] && (n = Un(t[a])) && (s && (s += " "), s += n);
  return s;
};
function ya(t, ...n) {
  let s, a, i, f = d;
  function d(m) {
    const l = n.reduce((p, o) => o(p), t());
    return s = ha(l), a = s.cache.get, i = s.cache.set, f = u, u(m);
  }
  function u(m) {
    const l = a(m);
    if (l)
      return l;
    const p = ga(m, s);
    return i(m, p), p;
  }
  return function() {
    return f(va.apply(null, arguments));
  };
}
const ge = (t) => {
  const n = (s) => s[t] || [];
  return n.isThemeGetter = !0, n;
}, Hn = /^\[(?:([a-z-]+):)?(.+)\]$/i, wa = /^\d+\/\d+$/, ka = /* @__PURE__ */ new Set(["px", "full", "screen"]), Na = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, za = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, ja = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Aa = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Ca = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, dt = (t) => $t(t) || ka.has(t) || wa.test(t), ht = (t) => _t(t, "length", La), $t = (t) => !!t && !Number.isNaN(Number(t)), Er = (t) => _t(t, "number", $t), Ut = (t) => !!t && Number.isInteger(Number(t)), Sa = (t) => t.endsWith("%") && $t(t.slice(0, -1)), se = (t) => Hn.test(t), xt = (t) => Na.test(t), Ea = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Ta = (t) => _t(t, Ea, Kn), Da = (t) => _t(t, "position", Kn), Ia = /* @__PURE__ */ new Set(["image", "url"]), Ma = (t) => _t(t, Ia, _a), $a = (t) => _t(t, "", Ba), Ht = () => !0, _t = (t, n, s) => {
  const a = Hn.exec(t);
  return a ? a[1] ? typeof n == "string" ? a[1] === n : n.has(a[1]) : s(a[2]) : !1;
}, La = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  za.test(t) && !ja.test(t)
), Kn = () => !1, Ba = (t) => Aa.test(t), _a = (t) => Ca.test(t), Oa = () => {
  const t = ge("colors"), n = ge("spacing"), s = ge("blur"), a = ge("brightness"), i = ge("borderColor"), f = ge("borderRadius"), d = ge("borderSpacing"), u = ge("borderWidth"), m = ge("contrast"), l = ge("grayscale"), p = ge("hueRotate"), o = ge("invert"), v = ge("gap"), y = ge("gradientColorStops"), b = ge("gradientColorStopPositions"), h = ge("inset"), g = ge("margin"), c = ge("opacity"), w = ge("padding"), N = ge("saturate"), k = ge("scale"), A = ge("sepia"), L = ge("skew"), j = ge("space"), T = ge("translate"), O = () => ["auto", "contain", "none"], S = () => ["auto", "hidden", "clip", "visible", "scroll"], I = () => ["auto", se, n], C = () => [se, n], $ = () => ["", dt, ht], R = () => ["auto", $t, se], E = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], M = () => ["solid", "dashed", "dotted", "double", "none"], z = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], _ = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], H = () => ["", "0", se], q = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], U = () => [$t, se];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [Ht],
      spacing: [dt, ht],
      blur: ["none", "", xt, se],
      brightness: U(),
      borderColor: [t],
      borderRadius: ["none", "", "full", xt, se],
      borderSpacing: C(),
      borderWidth: $(),
      contrast: U(),
      grayscale: H(),
      hueRotate: U(),
      invert: H(),
      gap: C(),
      gradientColorStops: [t],
      gradientColorStopPositions: [Sa, ht],
      inset: I(),
      margin: I(),
      opacity: U(),
      padding: C(),
      saturate: U(),
      scale: U(),
      sepia: H(),
      skew: U(),
      space: C(),
      translate: C()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", se]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [xt]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": q()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": q()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...E(), se]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: S()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": S()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": S()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: O()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": O()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": O()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [h]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [h]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [h]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [h]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [h]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [h]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [h]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [h]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [h]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", Ut, se]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: I()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", se]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: H()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: H()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", Ut, se]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [Ht]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Ut, se]
        }, se]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": R()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": R()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [Ht]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Ut, se]
        }, se]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": R()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": R()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", se]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", se]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [v]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [v]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [v]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ..._()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ..._(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [..._(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [w]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [w]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [w]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [w]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [w]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [w]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [w]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [w]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [w]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [g]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [g]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [g]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [g]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [g]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [g]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [g]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [g]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [g]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [j]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [j]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", se, n]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [se, n, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [se, n, "none", "full", "min", "max", "fit", "prose", {
          screen: [xt]
        }, xt]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [se, n, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [se, n, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [se, n, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [se, n, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", xt, ht]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Er]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Ht]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", se]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", $t, Er]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", dt, se]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", se]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", se]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [t]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [c]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [t]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [c]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...M(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", dt, ht]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", dt, se]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [t]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: C()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", se]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", se]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [c]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...E(), Da]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", Ta]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Ma]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [t]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [b]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [b]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [b]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [y]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [y]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [y]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [f]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [f]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [f]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [f]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [f]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [f]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [f]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [f]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [f]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [f]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [f]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [f]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [f]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [f]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [f]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [u]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [u]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [u]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [u]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [u]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [u]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [u]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [u]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [u]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [c]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...M(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [u]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [u]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [c]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: M()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [i]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [i]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [i]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [i]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [i]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [i]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [i]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [i]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [i]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [i]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...M()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [dt, se]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [dt, ht]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [t]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: $()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [t]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [c]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [dt, ht]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [t]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", xt, $a]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [Ht]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [c]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...z(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": z()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [s]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [a]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [m]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", xt, se]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [l]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [p]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [o]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [N]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [A]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [s]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [a]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [m]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [l]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [p]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [o]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [c]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [N]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [A]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [d]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [d]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [d]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", se]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: U()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", se]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: U()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", se]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [k]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [k]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [k]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [Ut, se]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [T]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [T]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [L]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [L]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", se]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", t]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", se]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [t]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": C()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": C()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": C()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": C()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": C()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": C()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": C()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": C()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": C()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": C()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": C()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": C()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": C()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": C()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": C()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": C()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": C()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": C()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", se]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [t, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [dt, ht, Er]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [t, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, Ra = /* @__PURE__ */ ya(Oa);
function x(...t) {
  return Ra(la(t));
}
const Pa = {
  indigo: {
    label: "电弧靛蓝",
    brand: "79 70 229",
    brandHover: "67 56 202",
    brandDeep: "55 48 163",
    brandSoft: "238 242 255",
    brandBorder: "199 210 254",
    brandText: "67 56 202",
    dark: {
      brand: "99 102 241",
      brandHover: "120 126 248",
      brandDeep: "79 70 229",
      brandSoft: "36 43 92",
      brandBorder: "76 88 172",
      brandText: "165 180 252"
    }
  },
  amber: {
    label: "熔金琥珀",
    brand: "217 119 6",
    brandHover: "180 83 9",
    brandDeep: "146 64 14",
    brandSoft: "255 251 235",
    brandBorder: "253 230 138",
    brandText: "180 83 9",
    dark: {
      brand: "217 119 6",
      brandHover: "245 158 11",
      brandDeep: "180 83 9",
      brandSoft: "66 42 16",
      brandBorder: "146 92 28",
      brandText: "252 211 77"
    }
  },
  teal: {
    label: "棱镜翡翠",
    brand: "13 148 136",
    brandHover: "15 118 110",
    brandDeep: "17 94 89",
    brandSoft: "240 253 250",
    brandBorder: "153 246 228",
    brandText: "15 118 110",
    dark: {
      brand: "13 148 136",
      brandHover: "20 184 166",
      brandDeep: "15 118 110",
      brandSoft: "17 56 56",
      brandBorder: "36 122 118",
      brandText: "94 234 212"
    }
  },
  violet: {
    label: "量子紫晶",
    brand: "124 58 237",
    brandHover: "109 40 217",
    brandDeep: "91 33 182",
    brandSoft: "245 243 255",
    brandBorder: "221 214 254",
    brandText: "109 40 217",
    dark: {
      brand: "139 92 246",
      brandHover: "157 120 250",
      brandDeep: "124 58 237",
      brandSoft: "48 34 92",
      brandBorder: "98 72 178",
      brandText: "196 181 253"
    }
  },
  rose: {
    label: "绯红激光",
    brand: "225 29 72",
    brandHover: "190 18 60",
    brandDeep: "159 18 57",
    brandSoft: "255 241 242",
    brandBorder: "254 205 211",
    brandText: "190 18 60",
    dark: {
      brand: "225 29 72",
      brandHover: "244 63 94",
      brandDeep: "190 18 60",
      brandSoft: "74 24 42",
      brandBorder: "156 52 84",
      brandText: "253 164 175"
    }
  }
}, _l = {
  sm: "h-8 text-xs",
  md: "h-9 text-[13px]",
  lg: "h-[42px] text-sm"
}, $r = Br({
  theme: "light",
  resolvedTheme: "light",
  size: "md"
});
function ce() {
  return qt($r);
}
function Fa() {
  return typeof window > "u" || !window.matchMedia ? !1 : window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function Ol({
  theme: t,
  size: n,
  brandPreset: s,
  brandTokens: a,
  viewportOverride: i,
  syncDocument: f = !1,
  className: d,
  style: u,
  children: m,
  ...l
}) {
  const p = qt($r), o = t ?? p.theme, v = n ?? p.size, y = s ?? p.brandPreset, b = i ?? p.viewportOverride, [h, g] = D(Fa);
  V(() => {
    if (o !== "system" || typeof window > "u" || !window.matchMedia) return;
    const j = window.matchMedia("(prefers-color-scheme: dark)");
    g(j.matches);
    const T = (O) => g(O.matches);
    return j.addEventListener("change", T), () => j.removeEventListener("change", T);
  }, [o]);
  const c = o === "system" ? h ? "dark" : "light" : o, w = y ? Pa[y] : void 0, N = c === "dark" ? (w == null ? void 0 : w.dark) ?? w : w, k = c === "dark" ? (a == null ? void 0 : a.dark) ?? a : a, A = {
    brand: (k == null ? void 0 : k.brand) ?? (N == null ? void 0 : N.brand),
    brandHover: (k == null ? void 0 : k.brandHover) ?? (N == null ? void 0 : N.brandHover),
    brandDeep: (k == null ? void 0 : k.brandDeep) ?? (N == null ? void 0 : N.brandDeep),
    brandSoft: (k == null ? void 0 : k.brandSoft) ?? (N == null ? void 0 : N.brandSoft),
    brandBorder: (k == null ? void 0 : k.brandBorder) ?? (N == null ? void 0 : N.brandBorder),
    brandText: (k == null ? void 0 : k.brandText) ?? (N == null ? void 0 : N.brandText)
  };
  V(() => {
    if (!f) return;
    const j = document.documentElement;
    j.classList.toggle("dark", c === "dark"), j.dataset.theme = o, j.style.colorScheme = o === "system" ? "light dark" : c;
    const T = [
      ["--tkui-brand", A.brand],
      ["--tkui-brand-hover", A.brandHover],
      ["--tkui-brand-deep", A.brandDeep],
      ["--tkui-brand-soft", A.brandSoft],
      ["--tkui-brand-border", A.brandBorder],
      ["--tkui-brand-text", A.brandText]
    ];
    for (const [O, S] of T)
      S ? j.style.setProperty(O, S) : j.style.removeProperty(O);
  }, [
    A.brand,
    A.brandBorder,
    A.brandDeep,
    A.brandHover,
    A.brandSoft,
    A.brandText,
    c,
    f,
    o
  ]);
  const L = {
    ...u,
    ...A.brand ? { "--tkui-brand": A.brand } : {},
    ...A.brandHover ? { "--tkui-brand-hover": A.brandHover } : {},
    ...A.brandDeep ? { "--tkui-brand-deep": A.brandDeep } : {},
    ...A.brandSoft ? { "--tkui-brand-soft": A.brandSoft } : {},
    ...A.brandBorder ? { "--tkui-brand-border": A.brandBorder } : {},
    ...A.brandText ? { "--tkui-brand-text": A.brandText } : {}
  };
  return /* @__PURE__ */ e($r.Provider, { value: { theme: o, resolvedTheme: c, size: v, brandPreset: y, viewportOverride: b }, children: /* @__PURE__ */ e(
    "div",
    {
      "data-theme": o,
      className: x(
        c === "dark" && "dark",
        "bg-canvas text-fg antialiased transition-colors duration-200",
        d
      ),
      style: L,
      ...l,
      children: m
    }
  ) });
}
const Wn = {
  primary: "border border-transparent bg-brand text-brand-foreground hover:bg-brand-hover active:bg-brand-deep active:scale-[0.985]",
  secondary: "border border-line-strong bg-surface text-fg hover:border-fg-dim hover:bg-subtle active:bg-muted/70 active:scale-[0.985] dark:bg-subtle dark:hover:bg-muted",
  outline: "border border-brand/45 bg-transparent text-brand-text hover:bg-brand-soft/75 dark:border-brand-border dark:hover:bg-brand-soft/60 active:scale-[0.985]",
  soft: "border border-brand-border/80 bg-brand-soft text-brand-text hover:bg-brand/15 dark:border-brand-border/85 dark:bg-brand-soft/90 dark:hover:bg-brand-soft active:scale-[0.985]",
  ghost: "border border-transparent text-fg-secondary hover:bg-muted/90 hover:text-fg active:scale-[0.985]",
  danger: "border border-transparent bg-red-600 text-white hover:bg-red-700 active:bg-red-800 active:scale-[0.985]",
  link: "h-auto border-transparent px-0 text-brand-text hover:text-brand-hover hover:underline underline-offset-4"
}, Ua = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9 px-3.5 text-[13px] gap-2",
  lg: "h-[42px] px-5 text-sm gap-2"
}, Gn = {
  default: { sm: "rounded-lg", md: "rounded-[9px]", lg: "rounded-[11px]" },
  pill: { sm: "rounded-full", md: "rounded-full", lg: "rounded-full" },
  square: { sm: "rounded-[4px]", md: "rounded-[5px]", lg: "rounded-[6px]" }
}, X = Yt(function({
  variant: n = "secondary",
  size: s,
  shape: a = "default",
  loading: i = !1,
  loadingText: f,
  block: d = !1,
  leadingIcon: u,
  trailingIcon: m,
  disabled: l,
  type: p = "button",
  className: o,
  children: v,
  ...y
}, b) {
  const h = ce(), g = s ?? h.size;
  return /* @__PURE__ */ r(
    "button",
    {
      ref: b,
      type: p,
      disabled: l || i,
      "aria-busy": i || void 0,
      className: x(
        "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.01em] transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-1 focus-visible:ring-offset-canvas",
        "disabled:pointer-events-none disabled:opacity-45",
        Ua[g],
        Gn[a][g],
        Wn[n],
        d && "w-full",
        o
      ),
      ...y,
      children: [
        i ? /* @__PURE__ */ e(Pe, { "aria-hidden": "true", className: "animate-spin shrink-0", size: g === "sm" ? 13 : 15 }) : u && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: u }),
        i && f ? f : v,
        !i && m && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: m })
      ]
    }
  );
}), Ha = {
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-[42px] w-[42px]"
}, Ve = Yt(function({
  label: n,
  variant: s = "ghost",
  size: a,
  shape: i = "default",
  loading: f = !1,
  disabled: d,
  type: u = "button",
  className: m,
  children: l,
  ...p
}, o) {
  const v = ce(), y = a ?? v.size;
  return /* @__PURE__ */ e(
    "button",
    {
      ref: o,
      type: u,
      disabled: d || f,
      "aria-busy": f || void 0,
      "aria-label": n,
      title: n,
      className: x(
        "inline-flex shrink-0 select-none items-center justify-center p-0 transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
        "disabled:pointer-events-none disabled:opacity-45",
        Ha[y],
        Gn[i][y],
        Wn[s],
        m
      ),
      ...p,
      children: f ? /* @__PURE__ */ e(Pe, { "aria-hidden": "true", className: "animate-spin", size: y === "sm" ? 13 : 15 }) : l
    }
  );
}), Ka = {
  sm: "[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg",
  md: "[&>*:first-child]:rounded-l-[9px] [&>*:first-child_button]:rounded-l-[9px]",
  lg: "[&>*:first-child]:rounded-l-[11px] [&>*:first-child_button]:rounded-l-[11px]"
}, Wa = {
  sm: "[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg",
  md: "[&>*:last-child]:rounded-r-[9px] [&>*:last-child_button]:rounded-r-[9px]",
  lg: "[&>*:last-child]:rounded-r-[11px] [&>*:last-child_button]:rounded-r-[11px]"
};
function Rl({
  attached: t = !0,
  size: n,
  className: s,
  children: a,
  ...i
}) {
  const f = ce(), d = n ?? f.size;
  return /* @__PURE__ */ e(
    "div",
    {
      role: "group",
      className: x(
        "inline-flex items-center",
        t ? x(
          "[&>*]:rounded-none [&>*_button]:rounded-none",
          "[&>*:not(:first-child)]:-ml-px",
          "[&>*:hover]:relative [&>*:hover]:z-10 [&>*:focus-within]:relative [&>*:focus-within]:z-10",
          Ka[d],
          Wa[d]
        ) : "gap-2",
        s
      ),
      ...i,
      children: a
    }
  );
}
const Ga = {
  neutral: "border-line bg-muted/90 text-fg-secondary",
  brand: "border-brand-border bg-brand-soft text-brand-text dark:border-brand/35 dark:bg-brand/15",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
  warning: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
  info: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300"
}, Lr = {
  neutral: "border-transparent bg-fg text-surface",
  brand: "border-transparent bg-brand text-brand-foreground",
  success: "border-transparent bg-emerald-600 text-white",
  warning: "border-transparent bg-amber-500 text-slate-950",
  danger: "border-transparent bg-red-600 text-white",
  info: "border-transparent bg-sky-600 text-white"
}, qa = {
  neutral: "border-line-strong bg-transparent text-fg-secondary",
  brand: "border-brand/60 bg-transparent text-brand",
  success: "border-emerald-500/60 bg-transparent text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500/60 bg-transparent text-amber-700 dark:text-amber-300",
  danger: "border-red-500/60 bg-transparent text-red-600 dark:text-red-400",
  info: "border-sky-500/60 bg-transparent text-sky-600 dark:text-sky-400"
}, Ya = {
  neutral: "border-line/70 bg-surface/75 text-fg-secondary backdrop-blur-md",
  brand: "border-brand/30 bg-brand/10 text-brand backdrop-blur-md",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 backdrop-blur-md",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 backdrop-blur-md",
  danger: "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 backdrop-blur-md",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 backdrop-blur-md"
}, qn = {
  sm: "h-5 px-2 text-[11px] gap-1",
  md: "h-6 px-2.5 text-xs gap-1.5",
  lg: "h-7 px-3 text-[13px] gap-1.5"
};
function ut({
  tone: t = "neutral",
  variant: n = "soft",
  size: s,
  dot: a = !1,
  pulse: i = !1,
  icon: f,
  closable: d = !1,
  onClose: u,
  className: m,
  children: l,
  ...p
}) {
  const o = ce(), v = s ?? o.size, y = n === "solid" ? Lr[t] : n === "outline" ? qa[t] : n === "glass" ? Ya[t] : Ga[t];
  return /* @__PURE__ */ r(
    "span",
    {
      className: x(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-semibold leading-none tracking-[-0.01em] tabular-nums transition-colors",
        qn[v],
        y,
        m
      ),
      ...p,
      children: [
        (a || i) && /* @__PURE__ */ r("span", { className: "relative inline-flex h-1.5 w-1.5 shrink-0", children: [
          i && /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-65" }),
          /* @__PURE__ */ e("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-current" })
        ] }),
        f && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: f }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: l }),
        d && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: (b) => {
              b.stopPropagation(), u == null || u();
            },
            "aria-label": "移除标签",
            className: "-mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full opacity-70 transition hover:bg-black/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current dark:hover:bg-white/15",
            children: /* @__PURE__ */ e(de, { size: 10 })
          }
        )
      ]
    }
  );
}
function Pl({ className: t, ...n }) {
  return /* @__PURE__ */ e(ut, { className: x("rounded-md", t), ...n });
}
function Fl({
  checked: t,
  onChange: n,
  size: s,
  showCheckIcon: a = !1,
  className: i,
  children: f,
  ...d
}) {
  const u = ce(), m = s ?? u.size;
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      "aria-pressed": t,
      onClick: () => n == null ? void 0 : n(!t),
      className: x(
        "inline-flex shrink-0 select-none items-center whitespace-nowrap rounded-lg border font-semibold leading-none transition-all duration-150 active:scale-[0.97]",
        qn[m],
        t ? "border-brand/50 bg-brand text-brand-foreground" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg",
        i
      ),
      ...d,
      children: [
        t && a && /* @__PURE__ */ e(ke, { size: 11, strokeWidth: 2.6 }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: f })
      ]
    }
  );
}
function Ul({
  count: t = 0,
  maxCount: n = 99,
  dot: s = !1,
  showZero: a = !1,
  tone: i = "danger",
  children: f,
  className: d
}) {
  const u = s || t > 0 || a, m = t > n ? `${n}+` : String(t);
  return f ? /* @__PURE__ */ r("span", { className: x("relative inline-flex shrink-0", d), children: [
    f,
    u && /* @__PURE__ */ e(
      "span",
      {
        className: x(
          "pointer-events-none absolute -right-1.5 -top-1.5 inline-flex items-center justify-center rounded-full font-bold tabular-nums ring-2 ring-surface",
          s ? "h-2.5 w-2.5" : "h-[18px] min-w-[18px] px-1 text-[10px] leading-none",
          Lr[i]
        ),
        children: !s && m
      }
    )
  ] }) : u ? /* @__PURE__ */ e(
    "span",
    {
      className: x(
        "inline-flex items-center justify-center rounded-full font-bold tabular-nums",
        s ? "h-2 w-2" : "h-[18px] min-w-[18px] px-1 text-[10px]",
        Lr[i],
        d
      ),
      children: !s && m
    }
  ) : null;
}
function Ce(t) {
  const n = "nativeEvent" in t && t.nativeEvent ? t.nativeEvent : t;
  return !!(n.isComposing || n.keyCode === 229 || t.keyCode === 229);
}
function hr() {
  return typeof HTMLElement < "u" && Object.hasOwn(HTMLElement.prototype, "popover");
}
let Kt;
function Va() {
  if (Kt !== void 0) return Kt;
  if (!hr() || typeof document > "u") return !1;
  try {
    const t = document.createElement("div");
    t.popover = "hint", Kt = t.popover === "hint";
  } catch {
    Kt = !1;
  }
  return Kt;
}
function Za() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("position-area", "block-end") && CSS.supports("anchor-name", "--a");
}
function Xa() {
  return typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype;
}
function Qa() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content");
}
let sr;
function Ja() {
  var n, s;
  if (sr !== void 0) return sr;
  if (typeof window > "u" || typeof document > "u" || !((s = (n = window.CSS) == null ? void 0 : n.supports) != null && s.call(n, "transition-behavior", "allow-discrete")) || !document.body)
    return !1;
  const t = document.createElement("div");
  return t.style.cssText = "transition: display 1s allow-discrete !important; display: block;", document.body.appendChild(t), getComputedStyle(t).display, t.style.display = "none", sr = getComputedStyle(t).display === "block", t.remove(), sr;
}
function ei() {
  var t, n;
  return typeof window < "u" && !!((n = (t = window.CSS) == null ? void 0 : t.supports) != null && n.call(t, "overlay", "auto")) && Ja();
}
function Xt({
  open: t,
  onClose: n,
  closeOnBackdrop: s = !0,
  closeOnEsc: a = !0,
  fullViewport: i = !1
}) {
  const f = G(null), [d, u] = D(t), m = G(n);
  m.current = n;
  const l = G(t);
  l.current = t;
  const p = !i && s ? "any" : a ? "closerequest" : "none";
  return V(() => {
    t && u(!0);
  }, [t]), ft(() => {
    const o = f.current;
    if (!d || !o) return;
    let v = !1;
    const y = () => {
      !v && !l.current && u(!1);
    };
    if (t) {
      if (o.removeAttribute("data-closing"), !o.open)
        if (typeof o.showModal == "function")
          try {
            o.showModal();
          } catch {
            o.setAttribute("open", "");
          }
        else
          o.setAttribute("open", "");
    } else o.open ? (async () => {
      if (ei()) {
        typeof o.close == "function" ? o.close() : o.removeAttribute("open");
        const h = typeof o.getAnimations == "function" ? o.getAnimations({ subtree: !1 }) : [];
        h.length > 0 && await Promise.race([
          Promise.allSettled(h.map((g) => g.finished)),
          new Promise((g) => window.setTimeout(g, 240))
        ]), y();
      } else {
        o.setAttribute("data-closing", "");
        const h = typeof o.getAnimations == "function" ? o.getAnimations({ subtree: !0 }) : [];
        if (h.length > 0 && await Promise.race([
          Promise.allSettled(h.map((g) => g.finished)),
          new Promise((g) => window.setTimeout(g, 240))
        ]), v || l.current) return;
        o.removeAttribute("data-closing"), typeof o.close == "function" ? o.close() : o.removeAttribute("open"), y();
      }
    })() : y();
    return () => {
      v = !0;
    };
  }, [d, t]), V(() => {
    const o = f.current;
    if (!d || !o) return;
    const v = (N) => {
      N.preventDefault(), a && m.current();
    }, y = () => {
      l.current && m.current();
    };
    o.addEventListener("cancel", v), o.addEventListener("close", y);
    let b = !1;
    const h = (N) => {
      const k = o.getBoundingClientRect();
      return N.clientX < k.left || N.clientX > k.right || N.clientY < k.top || N.clientY > k.bottom;
    }, g = (N) => {
      b = N.target === o && h(N);
    }, c = (N) => {
      b && N.target === o && h(N) ? (b = !1, m.current()) : b = !1;
    }, w = !i && s && !Xa();
    return w && (o.addEventListener("pointerdown", g), o.addEventListener("pointerup", c)), () => {
      o.removeEventListener("cancel", v), o.removeEventListener("close", y), w && (o.removeEventListener("pointerdown", g), o.removeEventListener("pointerup", c));
    };
  }, [s, a, i, d]), { dialogRef: f, mounted: d, closedbyAttr: p };
}
function lt(t, n, s, a = {}) {
  if (!n) return !1;
  const { orientation: i = "vertical", loop: f = !0, onSelectFocused: d } = a, u = i !== "horizontal" && t.key === "ArrowUp" || i !== "vertical" && t.key === "ArrowLeft", m = i !== "horizontal" && t.key === "ArrowDown" || i !== "vertical" && t.key === "ArrowRight", l = t.key === "Home", p = t.key === "End";
  if (!u && !m && !l && !p) return !1;
  const o = Array.from(n.querySelectorAll(s)).filter(
    (h) => !h.hasAttribute("disabled") && h.getAttribute("aria-disabled") !== "true" && h.offsetParent !== null
  );
  if (o.length === 0) return !1;
  const v = o.indexOf(document.activeElement);
  let y = 0;
  l ? y = 0 : p ? y = o.length - 1 : v === -1 ? y = m ? 0 : o.length - 1 : m ? y = f ? (v + 1) % o.length : Math.min(o.length - 1, v + 1) : y = f ? (v - 1 + o.length) % o.length : Math.max(0, v - 1), t.preventDefault();
  const b = o[y];
  return b.focus(), d == null || d(b), !0;
}
async function xr(t) {
  var a, i;
  if (!t) return !1;
  try {
    if (typeof navigator < "u" && ((a = navigator.clipboard) != null && a.writeText))
      return await navigator.clipboard.writeText(t), !0;
  } catch {
  }
  if (typeof document > "u" || !document.body) return !1;
  const n = document.activeElement, s = document.createElement("textarea");
  s.value = t, s.setAttribute("readonly", ""), s.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;", document.body.append(s), s.select();
  try {
    return document.execCommand("copy");
  } catch {
    return !1;
  } finally {
    s.remove(), (i = n == null ? void 0 : n.focus) == null || i.call(n, { preventScroll: !0 });
  }
}
let dn = "";
function vt(t, n = "normal") {
  if (typeof document > "u" || !t) return;
  const s = document;
  if (typeof s.ariaNotify == "function")
    try {
      s.ariaNotify(t, { priority: n });
      return;
    } catch {
    }
  let a = document.getElementById("tkui-sr-live-region");
  a || (a = document.createElement("div"), a.id = "tkui-sr-live-region", a.setAttribute("role", "status"), a.setAttribute("aria-live", "polite"), a.setAttribute("aria-atomic", "true"), a.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;", document.body.appendChild(a));
  let i = t;
  i === dn && (i += " "), dn = i, a.textContent = "", window.requestAnimationFrame(() => {
    a && (a.textContent = i);
  });
}
function ti(t) {
  const n = t.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(n)) return !1;
  const s = parseInt(n.slice(0, 2), 16) / 255, a = parseInt(n.slice(2, 4), 16) / 255, i = parseInt(n.slice(4, 6), 16) / 255, f = (u) => u <= 0.03928 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4;
  return 0.2126 * f(s) + 0.7152 * f(a) + 0.0722 * f(i) > 0.45;
}
function Hl({
  orientation: t = "horizontal",
  dashed: n = !1,
  gradient: s = !1,
  label: a,
  labelAlign: i = "center",
  className: f,
  ...d
}) {
  return t === "vertical" ? /* @__PURE__ */ e(
    "div",
    {
      role: "separator",
      "aria-orientation": "vertical",
      className: x(
        "mx-1 inline-block h-4 self-center border-l",
        n ? "border-dashed border-line-strong" : "border-line",
        f
      ),
      ...d
    }
  ) : a ? /* @__PURE__ */ r(
    "div",
    {
      role: "separator",
      "aria-orientation": "horizontal",
      className: x("my-3 flex w-full items-center gap-3", f),
      ...d,
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            className: x(
              "h-px border-t",
              n ? "border-dashed border-line-strong" : "border-line",
              i === "left" ? "w-6 shrink-0" : "flex-1"
            )
          }
        ),
        /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-semibold text-fg-muted", children: a }),
        /* @__PURE__ */ e(
          "span",
          {
            className: x(
              "h-px border-t",
              n ? "border-dashed border-line-strong" : "border-line",
              i === "right" ? "w-6 shrink-0" : "flex-1"
            )
          }
        )
      ]
    }
  ) : /* @__PURE__ */ e(
    "div",
    {
      role: "separator",
      "aria-orientation": "horizontal",
      className: x(
        "my-3 w-full",
        s ? "h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" : x("border-t", n ? "border-dashed border-line-strong" : "border-line"),
        f
      ),
      ...d
    }
  );
}
function Kl({
  direction: t = "horizontal",
  defaultRatio: n = 42,
  minRatio: s = 18,
  maxRatio: a = 82,
  primary: i,
  secondary: f,
  onRatioChange: d,
  className: u
}) {
  const m = G(null), [l, p] = D(n), [o, v] = D(!1);
  V(() => {
    if (!o) return;
    const b = (g) => {
      var k;
      const c = (k = m.current) == null ? void 0 : k.getBoundingClientRect();
      if (!c) return;
      const w = t === "horizontal" ? (g.clientX - c.left) / c.width * 100 : (g.clientY - c.top) / c.height * 100, N = Math.min(a, Math.max(s, Math.round(w * 10) / 10));
      p(N), d == null || d(N);
    }, h = () => v(!1);
    return document.addEventListener("mousemove", b), document.addEventListener("mouseup", h), document.body.style.userSelect = "none", document.body.style.cursor = t === "horizontal" ? "col-resize" : "row-resize", () => {
      document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", h), document.body.style.userSelect = "", document.body.style.cursor = "";
    };
  }, [t, o, a, s, d]);
  const y = t === "horizontal";
  return /* @__PURE__ */ r(
    "div",
    {
      ref: m,
      className: x(
        "tk-surface relative flex overflow-hidden rounded-2xl",
        y ? "flex-row" : "flex-col",
        u
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            style: y ? { width: `${l}%` } : { height: `${l}%` },
            className: "min-h-0 min-w-0 shrink-0 overflow-auto tk-scrollbar",
            children: i
          }
        ),
        /* @__PURE__ */ r(
          "div",
          {
            role: "separator",
            tabIndex: 0,
            "aria-orientation": y ? "vertical" : "horizontal",
            "aria-valuenow": Math.round(l),
            "aria-valuemin": s,
            "aria-valuemax": a,
            title: "拖拽调节面板比例，双击重置",
            onMouseDown: () => v(!0),
            onDoubleClick: () => {
              p(n), d == null || d(n);
            },
            onKeyDown: (b) => {
              const h = b.shiftKey ? 10 : 2;
              if (y && b.key === "ArrowLeft" || !y && b.key === "ArrowUp") {
                b.preventDefault();
                const g = Math.max(s, l - h);
                p(g), d == null || d(g);
              } else if (y && b.key === "ArrowRight" || !y && b.key === "ArrowDown") {
                b.preventDefault();
                const g = Math.min(a, l + h);
                p(g), d == null || d(g);
              }
            },
            className: x(
              "group relative z-10 flex shrink-0 select-none items-center justify-center bg-subtle transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              y ? "w-2 cursor-col-resize border-x border-line hover:bg-brand/10" : "h-2 cursor-row-resize border-y border-line hover:bg-brand/10",
              o && "bg-brand/15"
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: x(
                    "inline-flex items-center justify-center text-fg-dim transition group-hover:text-brand",
                    o && "text-brand"
                  ),
                  children: y ? /* @__PURE__ */ e(Nn, { size: 12 }) : /* @__PURE__ */ e(vs, { size: 12 })
                }
              ),
              o && /* @__PURE__ */ r("span", { className: "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-foreground shadow-tk-brand", children: [
                Math.round(l),
                "%"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "min-h-0 min-w-0 flex-1 overflow-auto tk-scrollbar", children: f })
      ]
    }
  );
}
function ri({
  children: t,
  className: n
}) {
  return /* @__PURE__ */ e(
    "kbd",
    {
      className: x(
        "inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-b-2 border-line-strong bg-surface px-1.5 font-mono text-[11px] font-semibold text-fg-secondary dark:bg-subtle",
        n
      ),
      children: t
    }
  );
}
function Wl({
  text: t,
  displayText: n,
  mono: s = !0,
  className: a
}) {
  const [i, f] = D("idle"), d = G(null);
  V(() => () => {
    d.current !== null && window.clearTimeout(d.current);
  }, []);
  const u = async () => {
    const m = await xr(t);
    f(m ? "copied" : "failed"), vt(m ? "已复制到剪贴板" : "复制失败，请手动复制"), d.current !== null && window.clearTimeout(d.current), d.current = window.setTimeout(() => f("idle"), 1800);
  };
  return /* @__PURE__ */ r(
    "span",
    {
      className: x(
        "inline-flex max-w-full items-center gap-1.5 rounded-lg border border-line bg-subtle px-2.5 py-1 text-xs text-fg",
        s && "font-mono",
        a
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "truncate", children: n ?? t }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => void u(),
            "aria-label": i === "copied" ? "已复制" : i === "failed" ? "复制失败" : "复制内容",
            title: i === "copied" ? "已复制" : i === "failed" ? "复制失败" : "复制内容",
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            children: i === "copied" ? /* @__PURE__ */ e(ke, { size: 12, "aria-hidden": "true", className: "text-emerald-500" }) : i === "failed" ? /* @__PURE__ */ e(de, { size: 12, "aria-hidden": "true", className: "text-red-500" }) : /* @__PURE__ */ e(ur, { size: 12, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
function Gl({
  code: t,
  language: n = "tsx",
  filename: s,
  showLineNumbers: a = !0,
  highlightLines: i = [],
  className: f
}) {
  const [d, u] = D("idle"), m = G(null), l = t.replace(/\n$/, "").split(`
`);
  V(() => () => {
    m.current !== null && window.clearTimeout(m.current);
  }, []);
  const p = async () => {
    const o = await xr(t);
    u(o ? "copied" : "failed"), vt(o ? "已复制代码" : "复制失败，请手动复制"), m.current !== null && window.clearTimeout(m.current), m.current = window.setTimeout(() => u("idle"), 1800);
  };
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "overflow-hidden rounded-xl border border-line bg-slate-950 text-slate-100",
        f
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3.5 py-2", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ r("span", { "aria-hidden": "true", className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-red-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500/75" })
            ] }),
            /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[11px] font-semibold text-slate-300", children: s ?? n })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => void p(),
              className: "inline-flex min-h-[24px] items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              children: [
                d === "copied" ? /* @__PURE__ */ e(ke, { size: 11, "aria-hidden": "true", className: "text-emerald-400" }) : d === "failed" ? /* @__PURE__ */ e(de, { size: 11, "aria-hidden": "true", className: "text-red-400" }) : /* @__PURE__ */ e(ur, { size: 11, "aria-hidden": "true" }),
                /* @__PURE__ */ e("span", { children: d === "copied" ? "已复制" : d === "failed" ? "复制失败" : "复制" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "pre",
          {
            tabIndex: 0,
            role: "region",
            "aria-label": s ? `代码：${s}` : `${n} 代码块`,
            className: "tk-scrollbar m-0 overflow-x-auto py-3 font-mono text-[12px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/70",
            children: /* @__PURE__ */ e("code", { children: l.map((o, v) => {
              const y = v + 1, b = i.includes(y);
              return /* @__PURE__ */ r(
                "div",
                {
                  className: x(
                    "flex px-4",
                    b && "bg-brand/15 border-l-2 border-brand pl-[14px]"
                  ),
                  children: [
                    a && /* @__PURE__ */ e("span", { className: "mr-4 inline-block w-7 shrink-0 select-none text-right text-slate-600 tabular-nums", children: y }),
                    /* @__PURE__ */ e("span", { className: "whitespace-pre text-slate-200", children: o || " " })
                  ]
                },
                y
              );
            }) })
          }
        )
      ]
    }
  );
}
function bt({
  label: t,
  htmlFor: n,
  required: s = !1,
  hint: a,
  error: i,
  messageId: f,
  className: d,
  children: u
}) {
  const m = i ?? a;
  return /* @__PURE__ */ r("div", { className: x("flex min-w-0 flex-col self-start", d), children: [
    t != null && /* @__PURE__ */ r(
      "label",
      {
        htmlFor: n,
        className: "mb-1.5 flex min-h-[18px] items-center gap-1 text-xs font-semibold text-fg-secondary",
        children: [
          /* @__PURE__ */ e("span", { children: t }),
          s && /* @__PURE__ */ e("span", { className: "text-red-500", "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    u,
    m && /* @__PURE__ */ e(
      "p",
      {
        id: f,
        className: x(
          "mt-1.5 text-[11.5px] leading-4",
          i ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: m
      }
    )
  ] });
}
const ni = {
  sm: "h-8 px-2.5 text-xs gap-1.5 rounded-lg",
  md: "h-9 px-3 text-[13px] gap-2 rounded-[9px]",
  lg: "h-[42px] px-3.5 text-sm gap-2 rounded-[11px]"
}, si = {
  default: "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
  error: "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18 dark:border-red-500/70",
  warning: "border-amber-400 focus-within:border-amber-500 focus-within:ring-[3px] focus-within:ring-amber-500/18 dark:border-amber-500/70",
  success: "border-emerald-400 focus-within:border-emerald-500 focus-within:ring-[3px] focus-within:ring-emerald-500/18 dark:border-emerald-500/70"
}, ql = Yt(function({
  id: n,
  label: s,
  required: a,
  size: i,
  hint: f,
  error: d,
  status: u,
  leadingIcon: m,
  trailingIcon: l,
  addonBefore: p,
  addonAfter: o,
  clearable: v = !1,
  passwordToggle: y = !1,
  showCount: b = !1,
  onClear: h,
  disabled: g,
  type: c = "text",
  value: w,
  defaultValue: N,
  maxLength: k,
  onChange: A,
  className: L,
  wrapperClassName: j,
  ...T
}, O) {
  const S = ce(), I = i ?? S.size, C = fe(), $ = n ?? C, R = `${$}-msg`, [E, M] = D(String(N ?? "")), [z, _] = D(!1), H = w !== void 0, q = H ? String(w ?? "") : E, U = d ? "error" : u ?? "default", Y = v && !g && q.length > 0, Q = c === "password" || y, ie = Q ? z ? "text" : "password" : c, le = /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "flex w-full min-w-0 items-center border bg-surface shadow-tk-inset transition-all duration-150 dark:bg-canvas/70",
        ni[I],
        si[U],
        p && "rounded-l-none border-l-0",
        o && "rounded-r-none border-r-0",
        g && "cursor-not-allowed bg-muted/65 opacity-60",
        L
      ),
      children: [
        m && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: m }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: O,
            id: $,
            type: ie,
            disabled: g,
            maxLength: k,
            value: H ? w : E,
            "aria-invalid": !!d,
            "aria-describedby": d || f ? R : void 0,
            onChange: (Fe) => {
              H || M(Fe.target.value), A == null || A(Fe);
            },
            className: "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
            ...T
          }
        ),
        b && /* @__PURE__ */ r(
          "span",
          {
            className: x(
              "shrink-0 font-mono text-[11px] tabular-nums",
              k && q.length >= k ? "text-red-500" : "text-fg-dim"
            ),
            children: [
              q.length,
              k ? `/${k}` : ""
            ]
          }
        ),
        Y && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空输入",
            onClick: () => {
              H || M(""), h == null || h();
            },
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
            children: /* @__PURE__ */ e(de, { size: 12 })
          }
        ),
        Q && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: g,
            "aria-label": z ? "隐藏密码" : "显示密码",
            "aria-pressed": z,
            onClick: () => _((Fe) => !Fe),
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
            children: z ? /* @__PURE__ */ e(fr, { size: 13 }) : /* @__PURE__ */ e(Vt, { size: 13 })
          }
        ),
        l && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: l })
      ]
    }
  ), P = !!(p || o), Z = I === "sm" ? "h-8 text-xs px-2.5" : I === "lg" ? "h-[42px] text-sm px-3.5" : "h-9 text-[13px] px-3", he = I === "sm" ? "rounded-l-lg" : I === "lg" ? "rounded-l-[11px]" : "rounded-l-[9px]", ze = I === "sm" ? "rounded-r-lg" : I === "lg" ? "rounded-r-[11px]" : "rounded-r-[9px]";
  return /* @__PURE__ */ e(
    bt,
    {
      label: s,
      htmlFor: $,
      required: a,
      hint: f,
      error: d,
      messageId: R,
      className: j,
      children: P ? /* @__PURE__ */ r("div", { className: "flex w-full min-w-0 items-stretch", children: [
        p && /* @__PURE__ */ e(
          "span",
          {
            className: x(
              "inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted",
              he,
              Z
            ),
            children: p
          }
        ),
        le,
        o && /* @__PURE__ */ e(
          "span",
          {
            className: x(
              "inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted",
              ze,
              Z
            ),
            children: o
          }
        )
      ] }) : le
    }
  );
}), ai = {
  sm: "px-2.5 py-2 text-xs rounded-lg",
  md: "px-3 py-2.5 text-[13px] rounded-[9px]",
  lg: "px-3.5 py-3 text-sm rounded-[11px]"
}, Yl = Yt(function({
  id: n,
  label: s,
  required: a,
  size: i,
  hint: f,
  error: d,
  disabled: u,
  autoSize: m = !1,
  showCount: l = !1,
  clearable: p = !1,
  onClear: o,
  value: v,
  defaultValue: y,
  maxLength: b,
  onChange: h,
  rows: g = 3,
  style: c,
  className: w,
  wrapperClassName: N,
  ...k
}, A) {
  const L = ce(), j = i ?? L.size, T = fe(), O = n ?? T, S = `${O}-msg`, I = G(null), [C, $] = D(String(y ?? "")), R = v !== void 0, E = R ? String(v ?? "") : C, M = !!m && Qa(), z = typeof m == "object" ? m.minRows : void 0, _ = typeof m == "object" ? m.maxRows : void 0;
  V(() => {
    if (!m || !I.current || M) return;
    const U = I.current;
    U.style.height = "auto";
    const Q = _ ? _ * 20 + 22 : 1 / 0;
    U.style.height = `${Math.min(U.scrollHeight, Q)}px`;
  }, [m, _, M, E]);
  const H = (U) => {
    I.current = U, typeof A == "function" ? A(U) : A && (A.current = U);
  }, q = M ? {
    minBlockSize: z ? `calc(${z}lh + 18px)` : void 0,
    maxBlockSize: _ ? `calc(${_}lh + 18px)` : void 0
  } : void 0;
  return /* @__PURE__ */ e(
    bt,
    {
      label: s,
      htmlFor: O,
      required: a,
      hint: f,
      error: d,
      messageId: S,
      className: N,
      children: /* @__PURE__ */ r("div", { className: "relative w-full", children: [
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: H,
            id: O,
            rows: z ?? g,
            disabled: u,
            maxLength: b,
            value: R ? v : C,
            "aria-invalid": !!d,
            "aria-describedby": d || f ? S : void 0,
            onChange: (U) => {
              R || $(U.target.value), h == null || h(U);
            },
            style: { ...q, ...c },
            className: x(
              "tk-scrollbar w-full resize-y border bg-surface text-fg shadow-tk-inset outline-none transition-all duration-150 placeholder:text-fg-dim dark:bg-canvas/70",
              !(m && z) && "min-h-[82px]",
              m && "tk-field-autosize",
              ai[j],
              d ? "border-red-400 focus:border-red-500 focus:ring-[3px] focus:ring-red-500/18" : "border-line-strong focus:border-brand focus:ring-[3px] focus:ring-brand/15",
              l && "pb-7",
              u && "cursor-not-allowed bg-muted/65 opacity-60",
              w
            ),
            ...k
          }
        ),
        p && !u && E.length > 0 && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空内容",
            onClick: () => {
              R || $(""), o == null || o();
            },
            className: "absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-subtle text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
            children: /* @__PURE__ */ e(de, { size: 12 })
          }
        ),
        l && /* @__PURE__ */ r(
          "span",
          {
            className: x(
              "pointer-events-none absolute bottom-2 right-2.5 font-mono text-[11px] tabular-nums",
              b && E.length >= b ? "text-red-500" : "text-fg-dim"
            ),
            children: [
              E.length,
              b ? `/${b}` : ""
            ]
          }
        )
      ] })
    }
  );
}), ii = {
  sm: { box: "h-8 rounded-lg text-xs", btn: "w-7", input: "text-xs" },
  md: { box: "h-9 rounded-[9px] text-[13px]", btn: "w-8", input: "text-[13px]" },
  lg: { box: "h-[42px] rounded-[11px] text-sm", btn: "w-9", input: "text-sm" }
};
function Vl({
  label: t,
  value: n,
  defaultValue: s = 0,
  min: a = -1 / 0,
  max: i = 1 / 0,
  step: f = 1,
  precision: d,
  size: u,
  disabled: m = !1,
  hint: l,
  error: p,
  prefix: o,
  suffix: v,
  onChange: y,
  className: b
}) {
  const h = ce(), g = u ?? h.size, c = fe(), [w, N] = D(s), k = n ?? w, A = (j) => {
    const T = Math.min(i, Math.max(a, j)), O = d !== void 0 ? Number(T.toFixed(d)) : T;
    n === void 0 && N(O), y == null || y(O);
  }, L = ii[g];
  return /* @__PURE__ */ e(bt, { label: t, htmlFor: c, hint: l, error: p, className: b, children: /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "inline-flex w-full items-center overflow-hidden border bg-surface shadow-tk-inset transition-all duration-150 dark:bg-canvas/70",
        L.box,
        p ? "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18" : "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
        m && "opacity-60"
      ),
      children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m || k <= a,
            onClick: () => A(k - f),
            "aria-label": "减少",
            className: x(
              "inline-flex h-full shrink-0 items-center justify-center border-r border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              L.btn
            ),
            children: /* @__PURE__ */ e(_r, { size: 13 })
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 items-center justify-center gap-1 px-2", children: [
          o && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-medium text-fg-muted", children: o }),
          /* @__PURE__ */ e(
            "input",
            {
              id: c,
              type: "number",
              disabled: m,
              value: d !== void 0 ? k.toFixed(d) : k,
              min: Number.isFinite(a) ? a : void 0,
              max: Number.isFinite(i) ? i : void 0,
              step: f,
              onKeyDown: (j) => {
                j.key === "ArrowUp" ? (j.preventDefault(), A(k + f)) : j.key === "ArrowDown" && (j.preventDefault(), A(k - f));
              },
              onChange: (j) => {
                const T = Number(j.target.value);
                Number.isNaN(T) || A(T);
              },
              className: x(
                "w-full min-w-0 border-0 bg-transparent text-center font-mono font-semibold tabular-nums text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                L.input
              )
            }
          ),
          v && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs text-fg-muted", children: v })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m || k >= i,
            onClick: () => A(k + f),
            "aria-label": "增加",
            className: x(
              "inline-flex h-full shrink-0 items-center justify-center border-l border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              L.btn
            ),
            children: /* @__PURE__ */ e(We, { size: 13 })
          }
        )
      ]
    }
  ) });
}
function li({
  open: t,
  triggerRef: n,
  floatingRef: s,
  onClose: a,
  placement: i = "bottom",
  align: f = "start",
  matchWidth: d = !1,
  offset: u = 6,
  estimatedHeight: m = 280,
  minWidth: l
}) {
  const [p, o] = D({
    top: 0,
    left: 0,
    maxHeight: 320,
    placement: i,
    ready: !1
  });
  ft(() => {
    if (!t) {
      o((h) => h.ready ? { ...h, ready: !1 } : h);
      return;
    }
    const y = () => {
      const h = n.current;
      if (!h) return;
      const g = h.getBoundingClientRect(), c = s.current, w = window.innerWidth, N = window.innerHeight, k = 10, A = (c == null ? void 0 : c.offsetHeight) || m, L = d ? Math.max(g.width, l ?? 0) : void 0, j = (c == null ? void 0 : c.offsetWidth) || L || l || 240;
      if (i === "left" || i === "right") {
        const E = w - g.right - u - k, M = g.left - u - k;
        let z = i;
        i === "right" && E < j && M > E ? z = "left" : i === "left" && M < j && E > M && (z = "right");
        const _ = z === "right" ? g.right + u : g.left - u - j, H = Math.max(k, Math.min(_, w - j - k));
        let q = g.top + (g.height - A) / 2;
        f === "start" ? q = g.top : f === "end" && (q = g.bottom - A), q = Math.max(k, Math.min(q, N - A - k)), o({
          top: q,
          left: H,
          width: L,
          maxHeight: Math.min(N - k * 2, 420),
          placement: z,
          ready: !0
        });
        return;
      }
      const T = N - g.bottom - u - k, O = g.top - u - k;
      let S = i;
      i === "bottom" && T < Math.min(A, 220) && O > T ? S = "top" : i === "top" && O < Math.min(A, 220) && T > O && (S = "bottom");
      const I = Math.max(140, S === "bottom" ? T : O);
      let C = g.left;
      f === "end" ? C = g.right - j : f === "center" && (C = g.left + (g.width - j) / 2), C = Math.max(k, Math.min(C, w - j - k));
      const $ = Math.min(A, I), R = S === "bottom" ? Math.min(g.bottom + u, N - k - 40) : Math.max(k, g.top - u - $);
      o({
        top: R,
        left: C,
        width: L,
        maxHeight: Math.min(I, 420),
        placement: S,
        ready: !0
      });
    };
    y();
    const b = requestAnimationFrame(y);
    return window.addEventListener("resize", y), window.addEventListener("scroll", y, !0), () => {
      cancelAnimationFrame(b), window.removeEventListener("resize", y), window.removeEventListener("scroll", y, !0);
    };
  }, [f, m, s, d, l, u, t, i, n]);
  const v = G(a);
  return v.current = a, V(() => {
    if (!t || !v.current) return;
    const y = (h) => {
      var c, w, N;
      const g = h.target;
      (c = n.current) != null && c.contains(g) || (w = s.current) != null && w.contains(g) || (N = v.current) == null || N.call(v);
    }, b = (h) => {
      var g;
      h.key === "Escape" && (h.stopPropagation(), (g = v.current) == null || g.call(v));
    };
    return document.addEventListener("pointerdown", y), document.addEventListener("keydown", b), () => {
      document.removeEventListener("pointerdown", y), document.removeEventListener("keydown", b);
    };
  }, [s, t, n]), p;
}
function gr(t) {
  if (typeof document > "u")
    return { isDark: !1, themeStyle: {} };
  const n = t ?? document.documentElement, s = n.closest("[data-theme], .dark") ?? document.documentElement, a = s.classList.contains("dark") || s.getAttribute("data-theme") === "dark" || document.documentElement.classList.contains("dark"), i = getComputedStyle(n), f = ["--tkui-brand", "--tkui-brand-hover", "--tkui-brand-deep", "--tkui-brand-soft", "--tkui-brand-border"], d = {};
  for (const u of f) {
    const m = i.getPropertyValue(u).trim();
    m && (d[u] = m);
  }
  return { isDark: a, themeStyle: d };
}
function Te({
  open: t,
  onClose: n,
  triggerRef: s,
  floatingRef: a,
  placement: i = "bottom",
  align: f = "start",
  offset: d = 6,
  matchWidth: u = !1,
  minWidth: m,
  estimatedHeight: l = 260,
  popoverMode: p = "auto",
  preferJsPositioning: o = !1,
  className: v,
  style: y,
  children: b,
  ...h
}) {
  const c = `--tk-a-${fe().replace(/[^a-zA-Z0-9_-]/g, "")}`, w = G(null), N = a ?? w, k = G(n);
  k.current = n;
  const A = G(0), L = hr(), j = L && !o && Za(), T = p === "hint" ? Va() ? "hint" : "manual" : p, O = G(() => {
    var M;
    return (M = k.current) == null ? void 0 : M.call(k);
  }).current, S = li({
    open: t && !j,
    triggerRef: s,
    floatingRef: N,
    onClose: L && T === "auto" ? void 0 : O,
    placement: i,
    align: f,
    matchWidth: u,
    offset: d,
    minWidth: m,
    estimatedHeight: l
  });
  V(() => {
    if (!L || T !== "auto") return;
    const M = (z) => {
      var H;
      if (A.current === 0) return;
      const _ = performance.now() - A.current;
      if (A.current = 0, _ < 400) {
        const q = z.target;
        q && ((H = s.current) != null && H.contains(q)) && (z.stopPropagation(), z.preventDefault());
      }
    };
    return document.addEventListener("click", M, !0), () => document.removeEventListener("click", M, !0);
  }, [L, T, s]), ft(() => {
    if (!t || !j) return;
    const M = s.current;
    if (!M) return;
    const z = M.style.getPropertyValue("anchor-name");
    return M.style.setProperty("anchor-name", c), () => {
      z ? M.style.setProperty("anchor-name", z) : M.style.removeProperty("anchor-name");
    };
  }, [c, j, t, s]), ft(() => {
    var q, U;
    if (!t || !L) return;
    const M = N.current;
    if (!M) return;
    const z = s.current ?? void 0;
    try {
      if (!M.matches(":popover-open"))
        try {
          (q = M.showPopover) == null || q.call(M, z ? { source: z } : void 0);
        } catch {
          (U = M.showPopover) == null || U.call(M);
        }
    } catch {
    }
    const _ = (Y) => {
      var ie;
      Y.newState === "closed" && ((ie = k.current) == null || ie.call(k));
    }, H = (Y) => {
      var ie;
      if (T !== "auto") return;
      const Q = Y.target;
      Q && ((ie = s.current) != null && ie.contains(Q)) && (A.current = performance.now());
    };
    return M.addEventListener("toggle", _), T === "auto" && document.addEventListener("pointerdown", H, !0), () => {
      var Y;
      M.removeEventListener("toggle", _), T === "auto" && document.removeEventListener("pointerdown", H, !0);
      try {
        M.matches(":popover-open") && ((Y = M.hidePopover) == null || Y.call(M));
      } catch {
      }
    };
  }, [L, T, t, N, s]), V(() => {
    if (!t || !L || !j || T === "auto") return;
    const M = (_) => {
      var q, U, Y;
      const H = _.target;
      H && ((q = s.current) != null && q.contains(H) || (U = N.current) != null && U.contains(H) || (Y = k.current) == null || Y.call(k));
    }, z = (_) => {
      var H;
      _.key === "Escape" && (_.stopPropagation(), (H = k.current) == null || H.call(k));
    };
    return document.addEventListener("pointerdown", M), document.addEventListener("keydown", z), () => {
      document.removeEventListener("pointerdown", M), document.removeEventListener("keydown", z);
    };
  }, [j, L, T, t, N, s]);
  const I = u ? j ? { minWidth: m ? `max(${m}px, anchor-size(width))` : "anchor-size(width)" } : { width: S.width } : m ? { minWidth: m } : {};
  if (!t || typeof document > "u") return null;
  const C = j ? i : S.placement, $ = j ? 360 : S.maxHeight, R = typeof b == "function" ? b({
    placement: C,
    maxHeight: $,
    anchorMode: j ? "css" : "js"
  }) : b;
  if (L) {
    const M = j ? {
      ...I,
      ...y,
      positionAnchor: c,
      "--tk-anchor-offset": `${d}px`
    } : {
      ...I,
      ...y,
      position: "fixed",
      inset: "auto",
      margin: 0,
      top: S.top,
      left: S.left,
      visibility: S.ready ? "visible" : "hidden"
    };
    return /* @__PURE__ */ e(
      "div",
      {
        ref: N,
        popover: T,
        "data-anchor-mode": j ? "css" : "js",
        "data-anchor-pos": `${i}-${f}`,
        "data-placement": C,
        style: M,
        className: x("tk-popover", v),
        ...h,
        children: R
      }
    );
  }
  const E = gr(s.current);
  return pr(
    /* @__PURE__ */ e(
      "div",
      {
        ref: N,
        "data-theme": E.isDark ? "dark" : "light",
        "data-placement": S.placement,
        style: {
          ...E.themeStyle,
          ...I,
          ...y,
          position: "fixed",
          top: S.top,
          left: S.left,
          zIndex: 9999,
          visibility: S.ready ? "visible" : "hidden"
        },
        className: x(E.isDark && "dark", v),
        ...h,
        children: R
      }
    ),
    document.body
  );
}
const oi = {
  xs: "min-h-[26px] px-2 text-[11px] rounded-md",
  sm: "min-h-8 px-2.5 text-xs rounded-lg",
  md: "min-h-9 px-3 text-[13px] rounded-[9px]",
  lg: "min-h-[42px] px-3.5 text-sm rounded-[11px]"
}, di = {
  default: "border bg-surface shadow-tk-inset",
  ghost: "border border-transparent bg-transparent shadow-none hover:bg-subtle",
  pill: "border bg-surface rounded-full shadow-tk-inset"
}, Bt = Yt(function({
  id: n,
  label: s,
  required: a,
  hint: i,
  error: f,
  options: d = [],
  groups: u = [],
  value: m,
  defaultValue: l = null,
  onValueChange: p,
  multiple: o = !1,
  values: v,
  defaultValues: y = [],
  onValuesChange: b,
  maxTagCount: h = 3,
  placeholder: g = "请选择",
  searchable: c = !1,
  clearable: w = !1,
  creatable: N = !1,
  onCreateOption: k,
  loading: A = !1,
  menuTitle: L,
  footer: j,
  disabled: T = !1,
  size: O,
  variant: S = "default",
  leadingIcon: I,
  align: C = "start",
  minMenuWidth: $ = 180,
  emptyText: R = "暂无匹配项",
  name: E,
  title: M,
  "aria-label": z,
  "data-testid": _,
  className: H,
  wrapperClassName: q
}, U) {
  const Y = ce(), Q = O ?? Y.size, ie = fe(), le = n ?? `tk-select-${ie}`, P = `${le}-msg`, Z = `${le}-list`, he = G(null), ze = G(null), Fe = G(null), tt = G(null), Ge = G({}), [we, qe] = D(!1), [me, Ie] = D(l), [Ne, Be] = D(y), [Me, jt] = D([]), [Ue, _e] = D(""), [Se, ve] = D(-1), rt = m === void 0 ? me : m, Oe = v === void 0 ? Ne : v, nt = be(
    () => [...d, ...Me],
    [Me, d]
  ), W = be(
    () => [...nt, ...u.flatMap((K) => K.options)],
    [nt, u]
  ), pe = be(
    () => W.find((K) => K.value === rt),
    [W, rt]
  ), je = be(
    () => Oe.map((K) => W.find((ne) => ne.value === K)).filter((K) => !!K),
    [W, Oe]
  ), st = Ue.trim().toLowerCase(), Ze = (K) => !st || `${String(K.label ?? "")} ${String(K.description ?? "")}`.toLowerCase().includes(st), At = be(() => nt.filter(Ze), [nt, st]), Ot = be(
    () => u.map((K) => ({ ...K, options: K.options.filter(Ze) })).filter((K) => K.options.length > 0),
    [u, st]
  ), at = be(
    () => [...At, ...Ot.flatMap((K) => K.options)],
    [Ot, At]
  ), Ct = N && Ue.trim().length > 0 && !W.some((K) => String(K.label).toLowerCase() === st), Ae = () => {
    qe(!1), _e(""), ve(-1);
  };
  V(() => {
    if (we && (c || N)) {
      const K = window.setTimeout(() => {
        var ne;
        return (ne = tt.current) == null ? void 0 : ne.focus();
      }, 16);
      return () => window.clearTimeout(K);
    }
  }, [N, we, c]), V(() => {
    var K;
    !we || Se < 0 || (K = Ge.current[Se]) == null || K.scrollIntoView({ block: "nearest" });
  }, [Se, we]);
  const St = (K, ne) => {
    m === void 0 && Ie(K), p == null || p(K, ne), Ae();
  }, $e = (K) => {
    const ue = Oe.includes(K.value) ? Oe.filter((Re) => Re !== K.value) : [...Oe, K.value];
    v === void 0 && Be(ue);
    const Ye = ue.map((Re) => W.find((ot) => ot.value === Re) ?? /* @__PURE__ */ ((ot) => ot)(K)).filter(Boolean);
    b == null || b(ue, Ye);
  }, mt = (K) => {
    K.disabled || (o ? $e(K) : St(K.value, K));
  }, Et = () => {
    const K = Ue.trim();
    if (!K) return;
    const ne = { value: K, label: K };
    if (jt((ue) => [...ue, ne]), k == null || k(K), o) {
      const ue = [...Oe, ne.value];
      v === void 0 && Be(ue), b == null || b(ue, [...je, ne]), _e("");
    } else
      St(ne.value, ne);
  }, Rt = (K) => {
    var ne;
    if (!T && !Ce(K)) {
      if (!we && (K.key === "ArrowDown" || K.key === "Enter" || K.key === " ")) {
        K.preventDefault(), qe(!0), ve(0);
        return;
      }
      if (we)
        if (K.key === "ArrowDown")
          K.preventDefault(), ve((ue) => Math.min(at.length - 1, ue + 1));
        else if (K.key === "ArrowUp")
          K.preventDefault(), ve((ue) => Math.max(0, ue - 1));
        else if (K.key === "Home")
          K.preventDefault(), ve(0);
        else if (K.key === "End")
          K.preventDefault(), ve(Math.max(0, at.length - 1));
        else if (K.key === "Enter") {
          if (K.preventDefault(), Ct && at.length === 0) {
            Et();
            return;
          }
          const ue = at[Se];
          ue && !ue.disabled && mt(ue);
        } else K.key === "Escape" && (K.preventDefault(), Ae(), (ne = ze.current) == null || ne.focus());
    }
  }, Tt = o ? je.length > 0 : !!pe, er = w && !T && Tt, Dt = (K) => {
    ze.current = K, typeof U == "function" ? U(K) : U && (U.current = K);
  }, Xe = (K, ne) => {
    const ue = o ? Oe.includes(K.value) : K.value === rt, Ye = ne === Se;
    return /* @__PURE__ */ r(
      "button",
      {
        id: `${Z}-opt-${ne}`,
        ref: (Re) => {
          Ge.current[ne] = Re;
        },
        type: "button",
        role: "option",
        "aria-selected": ue,
        disabled: K.disabled,
        onMouseEnter: () => ve(ne),
        onClick: () => mt(K),
        className: x(
          "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]",
          K.disabled && "cursor-not-allowed opacity-45",
          ue ? "bg-brand-soft font-semibold text-brand-text dark:bg-brand/20" : Ye ? "bg-subtle text-fg" : "text-fg-secondary hover:bg-subtle hover:text-fg"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex min-w-0 items-center gap-2", children: [
            o && /* @__PURE__ */ e(
              "span",
              {
                className: x(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                  ue ? "border-brand bg-brand text-brand-foreground" : "border-line-strong bg-surface"
                ),
                children: ue && /* @__PURE__ */ e(ke, { size: 11, strokeWidth: 2.8, className: "animate-tk-check-pop" })
              }
            ),
            K.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-fg-muted", children: K.icon }),
            /* @__PURE__ */ r("span", { className: "min-w-0", children: [
              /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 leading-snug", children: [
                /* @__PURE__ */ e("span", { className: "truncate", children: K.label }),
                K.badges && K.badges.length > 0 && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: K.badges.map((Re) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded border border-brand-border/70 bg-brand-soft px-1 py-px text-[9.5px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
                    children: Re
                  },
                  Re
                )) })
              ] }),
              K.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] font-normal text-fg-muted", children: K.description })
            ] })
          ] }),
          !o && ue && /* @__PURE__ */ e(ke, { size: 14, className: "shrink-0 text-brand animate-tk-check-pop" })
        ]
      },
      K.value
    );
  };
  let it = 0;
  return /* @__PURE__ */ r(
    bt,
    {
      label: s,
      htmlFor: le,
      required: a,
      hint: i,
      error: f,
      messageId: P,
      className: q,
      children: [
        E && /* @__PURE__ */ e(
          "input",
          {
            type: "hidden",
            name: E,
            value: o ? Oe.join(",") : rt ?? ""
          }
        ),
        /* @__PURE__ */ r(
          "div",
          {
            ref: he,
            className: x(
              "flex w-full min-w-0 items-center justify-between gap-1.5 py-0.5 text-left transition-colors duration-150",
              oi[Q],
              di[S],
              f ? "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18" : we ? "border-brand ring-[3px] ring-brand/15" : S === "ghost" ? "focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15" : "border-line-strong hover:border-fg-dim focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
              T && "cursor-not-allowed bg-muted/65 opacity-60",
              H
            ),
            children: [
              /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
                o && je.length > 0 && /* @__PURE__ */ r(oe, { children: [
                  je.slice(0, h).map((K) => /* @__PURE__ */ r(
                    "span",
                    {
                      className: "inline-flex max-w-[140px] items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-1.5 py-0.5 text-[11px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
                      children: [
                        /* @__PURE__ */ e("span", { className: "truncate", children: K.label }),
                        !T && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": `移除 ${String(K.label)}`,
                            onClick: (ne) => {
                              ne.stopPropagation(), $e(K);
                            },
                            className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded hover:bg-brand/20",
                            children: /* @__PURE__ */ e(de, { size: 10 })
                          }
                        )
                      ]
                    },
                    K.value
                  )),
                  je.length > h && /* @__PURE__ */ r("span", { className: "inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-fg-muted", children: [
                    "+",
                    je.length - h
                  ] })
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    ref: Dt,
                    id: le,
                    type: "button",
                    role: "combobox",
                    "aria-expanded": we,
                    "aria-controls": we ? Z : void 0,
                    "aria-activedescendant": we && Se >= 0 && at[Se] ? `${Z}-opt-${Se}` : void 0,
                    "aria-invalid": !!f,
                    "aria-describedby": f || i ? P : void 0,
                    "aria-label": z,
                    "data-testid": _,
                    title: M,
                    disabled: T,
                    onClick: () => qe((K) => !K),
                    onKeyDown: Rt,
                    className: x(
                      "flex min-w-[28px] flex-1 items-center gap-1.5 truncate bg-transparent text-left focus-visible:outline-none",
                      o && je.length > 0 ? "min-h-[20px]" : "w-full",
                      !o && (pe ? "text-fg" : "text-fg-dim"),
                      o && je.length === 0 && "text-fg-dim"
                    ),
                    children: o ? je.length === 0 ? /* @__PURE__ */ e("span", { className: "truncate", children: g }) : /* @__PURE__ */ e("span", { className: "sr-only", children: "展开选项列表" }) : /* @__PURE__ */ r(oe, { children: [
                      (I ?? (pe == null ? void 0 : pe.icon)) && /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "inline-flex shrink-0 items-center text-fg-muted", children: I ?? (pe == null ? void 0 : pe.icon) }),
                      /* @__PURE__ */ e("span", { className: "truncate", children: (pe == null ? void 0 : pe.label) ?? g })
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
                A && /* @__PURE__ */ e(Pe, { size: 13, className: "animate-spin text-fg-muted" }),
                er && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": "清空选择",
                    onClick: (K) => {
                      K.stopPropagation(), o ? (v === void 0 && Be([]), b == null || b([], [])) : St(null, void 0);
                    },
                    className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(de, { size: 12 })
                  }
                ),
                /* @__PURE__ */ e(
                  Je,
                  {
                    size: 14,
                    "aria-hidden": "true",
                    onClick: () => !T && qe((K) => !K),
                    className: x(
                      "cursor-pointer text-fg-muted transition-transform duration-200 ease-out",
                      we && "rotate-180 text-brand"
                    )
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          Te,
          {
            open: we,
            onClose: Ae,
            triggerRef: he,
            floatingRef: Fe,
            placement: "bottom",
            align: C,
            matchWidth: !0,
            minWidth: $,
            estimatedHeight: 280,
            popoverMode: "auto",
            id: Z,
            role: "listbox",
            "aria-multiselectable": o || void 0,
            onKeyDown: Rt,
            className: "overflow-hidden rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            children: ({ maxHeight: K }) => /* @__PURE__ */ r(oe, { children: [
              L && /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-0.5 text-[10.5px] font-semibold text-fg-muted", children: L }),
              (c || N) && /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-subtle px-2.5 py-1.5", children: [
                /* @__PURE__ */ e(yt, { size: 13, "aria-hidden": "true", className: "shrink-0 text-fg-muted" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: tt,
                    "aria-label": "搜索选项",
                    "aria-controls": Z,
                    "aria-activedescendant": we && Se >= 0 && at[Se] ? `${Z}-opt-${Se}` : void 0,
                    value: Ue,
                    onChange: (ne) => {
                      _e(ne.target.value), ve(0);
                    },
                    placeholder: N ? "搜索或输入新选项后回车..." : "搜索选项...",
                    className: "w-full min-w-0 border-0 bg-transparent text-xs text-fg outline-none placeholder:text-fg-dim"
                  }
                ),
                Ue && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => _e(""),
                    "aria-label": "清空搜索",
                    className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(de, { size: 12 })
                  }
                )
              ] }),
              /* @__PURE__ */ e(
                "div",
                {
                  className: "tk-scrollbar tk-menu-stagger overflow-y-auto overscroll-contain",
                  style: { maxHeight: Math.min(K - 16, 260) },
                  children: A ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center gap-2 py-6 text-xs text-fg-muted", children: [
                    /* @__PURE__ */ e(Pe, { size: 14, className: "animate-spin text-brand" }),
                    "加载选项中..."
                  ] }) : at.length === 0 && !Ct ? /* @__PURE__ */ e("div", { className: "py-6 text-center text-xs text-fg-muted", children: R }) : /* @__PURE__ */ r(oe, { children: [
                    At.map((ne) => {
                      const ue = it++;
                      return Xe(ne, ue);
                    }),
                    Ot.map((ne, ue) => /* @__PURE__ */ r(
                      "div",
                      {
                        className: x(
                          ue > 0 || At.length > 0 ? "mt-1.5 border-t border-line pt-1.5" : ""
                        ),
                        children: [
                          /* @__PURE__ */ e("div", { className: "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fg-dim", children: ne.label }),
                          ne.options.map((Ye) => {
                            const Re = it++;
                            return Xe(Ye, Re);
                          })
                        ]
                      },
                      ue
                    )),
                    Ct && /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: Et,
                        className: "mt-1 flex w-full items-center gap-2 rounded-lg border border-dashed border-brand/40 bg-brand-soft/60 px-2.5 py-2 text-left text-xs font-semibold text-brand-text hover:bg-brand-soft dark:bg-brand/15",
                        children: [
                          /* @__PURE__ */ e(We, { size: 13 }),
                          /* @__PURE__ */ r("span", { children: [
                            "创建并选中 “",
                            Ue.trim(),
                            "”"
                          ] })
                        ]
                      }
                    )
                  ] })
                }
              ),
              j && /* @__PURE__ */ e("div", { className: "mt-1.5 border-t border-line pt-1.5", children: typeof j == "function" ? j(Ae) : j })
            ] })
          }
        )
      ]
    }
  );
}), ci = {
  sm: { track: "h-5 min-w-[36px]", thumb: "h-3.5 w-3.5", translate: "translate-x-4" },
  md: { track: "h-6 min-w-[44px]", thumb: "h-[18px] w-[18px]", translate: "translate-x-5" },
  lg: { track: "h-7 min-w-[52px]", thumb: "h-[22px] w-[22px]", translate: "translate-x-6" }
};
function Zl({
  checked: t,
  defaultChecked: n = !1,
  onChange: s,
  label: a,
  description: i,
  checkedChildren: f,
  uncheckedChildren: d,
  loading: u = !1,
  size: m,
  disabled: l = !1,
  ariaLabel: p,
  testId: o,
  className: v
}) {
  const y = ce(), b = m ?? y.size, h = fe(), [g, c] = D(n), w = t ?? g, N = ci[b], k = l || u, A = () => {
    if (k) return;
    const j = !w;
    t === void 0 && c(j), s == null || s(j);
  }, L = !!(f || d);
  return /* @__PURE__ */ r("div", { className: x("inline-flex items-start gap-2.5", k && "opacity-55", v), children: [
    /* @__PURE__ */ r(
      "button",
      {
        id: h,
        type: "button",
        role: "switch",
        "aria-checked": w,
        "aria-label": p,
        "data-testid": o,
        disabled: k,
        onClick: A,
        className: x(
          "relative inline-flex shrink-0 items-center rounded-full p-[3px] transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          k ? "cursor-not-allowed" : "cursor-pointer",
          w ? "bg-brand" : "bg-line-strong dark:bg-muted",
          N.track,
          L && (b === "sm" ? "min-w-[48px]" : b === "lg" ? "min-w-[66px]" : "min-w-[56px]")
        ),
        children: [
          L && /* @__PURE__ */ e(
            "span",
            {
              className: x(
                "pointer-events-none select-none px-1.5 text-[10px] font-bold tracking-tight transition-all",
                w ? "mr-auto pl-1.5 pr-5 text-white" : "ml-auto pl-5 pr-1.5 text-fg-secondary"
              ),
              children: w ? f : d
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              className: x(
                "pointer-events-none inline-flex items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                L && "absolute left-[3px]",
                N.thumb,
                w ? L ? b === "sm" ? "translate-x-[28px]" : b === "lg" ? "translate-x-[38px]" : "translate-x-[32px]" : N.translate : "translate-x-0"
              ),
              children: u && /* @__PURE__ */ e(
                Pe,
                {
                  size: b === "sm" ? 9 : b === "lg" ? 13 : 11,
                  className: "animate-spin text-brand"
                }
              )
            }
          )
        ]
      }
    ),
    (a || i) && /* @__PURE__ */ r(
      "label",
      {
        htmlFor: h,
        className: x("select-none", k ? "cursor-not-allowed" : "cursor-pointer"),
        children: [
          a && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: a }),
          i && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: i })
        ]
      }
    )
  ] });
}
const ui = {
  sm: { box: "h-4 w-4 rounded-[4px]", icon: 11 },
  md: { box: "h-[18px] w-[18px] rounded-[5px]", icon: 12 },
  lg: { box: "h-5 w-5 rounded-[6px]", icon: 14 }
};
function Nt({
  checked: t,
  defaultChecked: n = !1,
  indeterminate: s = !1,
  onChange: a,
  label: i,
  description: f,
  size: d,
  disabled: u = !1,
  className: m,
  ariaLabel: l,
  testId: p
}) {
  const o = ce(), v = d ?? o.size, y = fe(), [b, h] = D(n), g = t ?? b, c = g || s, w = ui[v], N = () => {
    if (u) return;
    const k = !g;
    t === void 0 && h(k), a == null || a(k);
  };
  return /* @__PURE__ */ r(
    "label",
    {
      htmlFor: y,
      className: x(
        "inline-flex select-none items-start gap-2",
        u ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        m
      ),
      children: [
        /* @__PURE__ */ r("span", { className: "relative mt-[1px] inline-flex shrink-0 items-center justify-center", children: [
          /* @__PURE__ */ e(
            "input",
            {
              id: y,
              type: "checkbox",
              "aria-label": l,
              "data-testid": p,
              checked: g,
              disabled: u,
              onChange: N,
              ref: (k) => {
                k && (k.indeterminate = s);
              },
              className: "peer sr-only"
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: x(
                "inline-flex shrink-0 items-center justify-center border transition-all duration-150",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-brand/35",
                c ? "border-brand bg-brand text-brand-foreground" : "border-line-strong bg-surface hover:border-brand/70",
                w.box
              ),
              children: s ? /* @__PURE__ */ e(_r, { size: w.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : g ? /* @__PURE__ */ e(ke, { size: w.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : null
            }
          )
        ] }),
        (i || f) && /* @__PURE__ */ r("span", { children: [
          i && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: i }),
          f && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: f })
        ] })
      ]
    }
  );
}
function Xl({
  options: t,
  value: n,
  defaultValue: s = [],
  onChange: a,
  orientation: i = "vertical",
  showSelectAll: f = !1,
  selectAllLabel: d = "全选",
  size: u,
  className: m
}) {
  const l = ce(), p = u ?? l.size, [o, v] = D(s), y = n ?? o, b = t.filter((w) => !w.disabled).map((w) => w.value), h = b.length > 0 && b.every((w) => y.includes(w)), g = b.some((w) => y.includes(w)) && !h, c = (w) => {
    n === void 0 && v(w), a == null || a(w);
  };
  return /* @__PURE__ */ r("div", { className: x("space-y-2.5", m), children: [
    f && /* @__PURE__ */ e("div", { className: "border-b border-line pb-2", children: /* @__PURE__ */ e(
      Nt,
      {
        size: p,
        checked: h,
        indeterminate: g,
        label: /* @__PURE__ */ e("span", { className: "font-semibold", children: d }),
        onChange: (w) => c(w ? b : [])
      }
    ) }),
    /* @__PURE__ */ e(
      "div",
      {
        role: "group",
        className: x(
          "flex gap-3",
          i === "horizontal" ? "flex-row flex-wrap items-center" : "flex-col"
        ),
        children: t.map((w) => /* @__PURE__ */ e(
          Nt,
          {
            size: u,
            checked: y.includes(w.value),
            disabled: w.disabled,
            label: w.label,
            description: w.description,
            onChange: (N) => {
              const k = N ? [...y, w.value] : y.filter((A) => A !== w.value);
              c(k);
            }
          },
          w.value
        ))
      }
    )
  ] });
}
function Ql({
  options: t,
  value: n,
  defaultValue: s,
  onChange: a,
  orientation: i = "vertical",
  variant: f = "default",
  size: d,
  className: u
}) {
  var c, w;
  const m = ce(), l = d ?? m.size, p = G(null), [o, v] = D(s ?? ((c = t[0]) == null ? void 0 : c.value) ?? ""), y = n ?? o, b = (w = t.find((N) => !N.disabled)) == null ? void 0 : w.value, h = t.some((N) => N.value === y && !N.disabled), g = (N) => {
    n === void 0 && v(N), a == null || a(N);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      role: "radiogroup",
      onKeyDown: (N) => {
        p.current && lt(N, p.current, 'button[role="radio"]:not(:disabled)', {
          orientation: "both",
          onSelectFocused: (k) => {
            const A = k.dataset.radioValue;
            A !== void 0 && g(A);
          }
        });
      },
      className: x(
        "flex gap-2.5",
        i === "horizontal" ? "flex-row flex-wrap" : "flex-col",
        u
      ),
      children: t.map((N) => {
        const k = y === N.value, A = !N.disabled && (k || !h && N.value === b);
        return /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": k,
            tabIndex: A ? 0 : -1,
            "data-radio-value": N.value,
            disabled: N.disabled,
            onClick: () => g(N.value),
            className: x(
              "flex items-start gap-2.5 rounded-lg text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              N.disabled && "cursor-not-allowed opacity-50",
              f === "cards" && x(
                "rounded-xl border",
                l === "sm" ? "px-3 py-2" : l === "lg" ? "px-4 py-3" : "px-3.5 py-2.5",
                k ? "border-brand bg-brand-soft/65 shadow-[0_0_0_1px_rgb(var(--tkui-brand)/0.25)] dark:bg-brand/15" : "border-line bg-surface hover:border-line-strong hover:bg-subtle"
              )
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: x(
                    "mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full border transition-all",
                    l === "sm" ? "h-4 w-4" : l === "lg" ? "h-5 w-5" : "h-[18px] w-[18px]",
                    k ? "border-brand bg-brand/10" : "border-line-strong bg-surface"
                  ),
                  children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: x(
                        "rounded-full bg-brand transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                        l === "sm" ? "h-1.5 w-1.5" : l === "lg" ? "h-2.5 w-2.5" : "h-2 w-2",
                        k ? "scale-100" : "scale-0"
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ r("span", { className: "min-w-0", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: x(
                      "block font-medium leading-tight text-fg",
                      l === "sm" ? "text-xs" : l === "lg" ? "text-sm" : "text-[13px]"
                    ),
                    children: N.label
                  }
                ),
                N.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: N.description })
              ] })
            ]
          },
          N.value
        );
      })
    }
  );
}
function cn({
  label: t,
  value: n,
  defaultValue: s = 50,
  range: a = !1,
  rangeValue: i,
  defaultRangeValue: f = [20, 75],
  onRangeChange: d,
  min: u = 0,
  max: m = 100,
  step: l = 1,
  unit: p = "",
  marks: o,
  disabled: v = !1,
  onChange: y,
  className: b
}) {
  const h = fe(), [g, c] = D(s), [w, N] = D(f), [k, A] = D(null), L = n ?? g, [j, T] = i ?? w, O = (E) => Math.min(100, Math.max(0, (E - u) / (m - u || 1) * 100)), S = O(L), I = O(j), C = O(T), $ = (E) => {
    const M = E[0] <= E[1] ? E : [E[1], E[0]];
    i === void 0 && N(M), d == null || d(M);
  }, R = (E) => {
    try {
      return E.matches(":focus-visible");
    } catch {
      return !0;
    }
  };
  return /* @__PURE__ */ r("div", { className: x("w-full", v && "opacity-55", b), children: [
    t !== void 0 && /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between gap-2 text-xs", children: [
      a ? /* @__PURE__ */ e("span", { id: h, className: "font-semibold text-fg-secondary", children: t }) : /* @__PURE__ */ e("label", { htmlFor: h, className: "font-semibold text-fg-secondary", children: t }),
      /* @__PURE__ */ e("span", { className: "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-fg", children: a ? `${j}${p} – ${T}${p}` : `${L}${p}` })
    ] }),
    /* @__PURE__ */ r("div", { className: "relative flex h-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ e(
        "div",
        {
          className: "h-full rounded-full bg-brand",
          style: a ? { marginLeft: `${I}%`, width: `${Math.max(0, C - I)}%` } : { width: `${S}%` }
        }
      ) }),
      a ? /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: u,
            max: m,
            step: l,
            disabled: v,
            value: j,
            "aria-label": "区间起点",
            "aria-labelledby": t !== void 0 ? h : void 0,
            "aria-valuetext": p ? `${j}${p}` : void 0,
            onFocus: (E) => A(R(E.currentTarget) ? "start" : null),
            onBlur: () => A((E) => E === "start" ? null : E),
            onChange: (E) => $([Math.min(Number(E.target.value), T), T]),
            className: "tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: u,
            max: m,
            step: l,
            disabled: v,
            value: T,
            "aria-label": "区间终点",
            "aria-labelledby": t !== void 0 ? h : void 0,
            "aria-valuetext": p ? `${T}${p}` : void 0,
            onFocus: (E) => A(R(E.currentTarget) ? "end" : null),
            onBlur: () => A((E) => E === "end" ? null : E),
            onChange: (E) => $([j, Math.max(Number(E.target.value), j)]),
            className: "tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        [
          { p: I, key: "start" },
          { p: C, key: "end" }
        ].map(({ p: E, key: M }) => /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: x(
              "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-shadow",
              k === M && "ring-4 ring-brand/25"
            ),
            style: { left: `${E}%` }
          },
          M
        ))
      ] }) : /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            id: h,
            type: "range",
            min: u,
            max: m,
            step: l,
            disabled: v,
            value: L,
            "aria-valuetext": p ? `${L}${p}` : void 0,
            onChange: (E) => {
              const M = Number(E.target.value);
              n === void 0 && c(M), y == null || y(M);
            },
            className: "peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-[transform,box-shadow] peer-focus-visible:scale-110 peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25",
            style: { left: `${S}%` }
          }
        )
      ] })
    ] }),
    o && o.length > 0 && /* @__PURE__ */ e("div", { className: "relative mt-1 h-4", children: o.map((E) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        disabled: v,
        onClick: () => {
          a || (n === void 0 && c(E.value), y == null || y(E.value));
        },
        style: { left: `${O(E.value)}%` },
        className: "absolute -translate-x-1/2 rounded px-1 text-[10.5px] font-medium tabular-nums text-fg-muted hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        children: E.label
      },
      E.value
    )) })
  ] });
}
const fi = [
  "#4F46E5",
  "#7C3AED",
  "#2563EB",
  "#0EA5E9",
  "#0D9488",
  "#10B981",
  "#84CC16",
  "#EAB308",
  "#F59E0B",
  "#F97316",
  "#EF4444",
  "#E11D48",
  "#EC4899",
  "#0F172A",
  "#475569",
  "#94A3B8",
  "#CBD5E1",
  "#FFFFFF"
], bi = {
  sm: "h-8 px-2.5 text-xs rounded-lg",
  md: "h-9 px-3 text-[13px] rounded-[9px]",
  lg: "h-[42px] px-3.5 text-sm rounded-[11px]"
};
function Jl({
  label: t,
  value: n,
  defaultValue: s = "#4F46E5",
  onChange: a,
  swatches: i = fi,
  showInput: f = !0,
  size: d,
  disabled: u = !1,
  hint: m,
  error: l,
  className: p
}) {
  const o = ce(), v = d ?? o.size, y = fe(), [b, h] = D(s), g = (n ?? b).toUpperCase(), [c, w] = D(g), [N, k] = D(!1), A = G(null);
  V(() => {
    w(g);
  }, [g]);
  const L = (j) => {
    const T = j.startsWith("#") ? j.toUpperCase() : `#${j.toUpperCase()}`;
    if (!/^#[0-9A-F]{6}$/.test(T)) {
      w(g);
      return;
    }
    n === void 0 && h(T), w(T), a == null || a(T);
  };
  return /* @__PURE__ */ r(bt, { label: t, htmlFor: y, hint: m, error: l, className: p, children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: A,
        id: y,
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": N,
        disabled: u,
        onClick: () => k((j) => !j),
        className: x(
          "inline-flex w-full min-w-[144px] items-center justify-between gap-2.5 border bg-surface shadow-tk-inset transition-all",
          bi[v],
          N ? "border-brand ring-[3px] ring-brand/15" : l ? "border-red-400" : "border-line-strong hover:border-fg-dim",
          u && "cursor-not-allowed opacity-55"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "tk-color-swatch h-4 w-4 shrink-0 rounded-[5px] border border-black/15 shadow-inner dark:border-white/20",
                style: { backgroundColor: g }
              }
            ),
            /* @__PURE__ */ e("span", { className: "font-mono font-semibold tabular-nums text-fg", children: g })
          ] }),
          /* @__PURE__ */ e(ys, { size: 13, className: "text-fg-muted" })
        ]
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: N,
        onClose: () => k(!1),
        triggerRef: A,
        popoverMode: "auto",
        minWidth: 248,
        estimatedHeight: 240,
        children: ({ placement: j }) => /* @__PURE__ */ r(
          "div",
          {
            className: x(
              "w-[264px] rounded-2xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
              j === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: "精选色板" }),
                /* @__PURE__ */ r("label", { className: "inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-subtle px-2 py-0.5 text-[11px] font-semibold text-fg-secondary hover:border-brand/50 hover:text-brand", children: [
                  /* @__PURE__ */ e("span", { children: "自定义取色" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      type: "color",
                      value: g,
                      onChange: (T) => L(T.target.value),
                      className: "h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-6 gap-2", children: i.map((T) => {
                const O = T.toUpperCase(), S = O === g;
                return /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": `选择颜色 ${O}`,
                    "aria-pressed": S,
                    onClick: () => L(O),
                    style: { backgroundColor: O },
                    className: x(
                      "tk-color-swatch relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/15",
                      S && "ring-2 ring-brand ring-offset-2 ring-offset-elevated"
                    ),
                    children: S && /* @__PURE__ */ e(
                      ke,
                      {
                        size: 13,
                        strokeWidth: 3,
                        className: ti(O) ? "text-slate-900" : "text-white"
                      }
                    )
                  },
                  O
                );
              }) }),
              f && /* @__PURE__ */ r("div", { className: "mt-3 flex items-center gap-2 border-t border-line pt-3", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "tk-color-swatch h-7 w-7 shrink-0 rounded-lg border border-black/15 dark:border-white/15",
                    style: { backgroundColor: g }
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    "aria-label": "十六进制色值",
                    value: c,
                    onChange: (T) => w(T.target.value),
                    onBlur: () => L(c),
                    onKeyDown: (T) => {
                      !Ce(T) && T.key === "Enter" && L(c);
                    },
                    placeholder: "#4F46E5",
                    className: "h-7 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-2 font-mono text-xs font-semibold uppercase text-fg outline-none focus:border-brand"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function eo({
  label: t,
  value: n,
  defaultValue: s = [],
  onChange: a,
  placeholder: i = "输入标签后按回车添加...",
  maxTags: f,
  allowDuplicates: d = !1,
  disabled: u = !1,
  size: m,
  hint: l,
  error: p,
  className: o
}) {
  const v = ce(), y = m ?? v.size, b = fe(), [h, g] = D(s), [c, w] = D(""), N = n ?? h, k = (j) => {
    n === void 0 && g(j), a == null || a(j);
  }, A = (j) => {
    const T = j.trim();
    if (T) {
      if (!d && N.includes(T)) {
        w("");
        return;
      }
      f && N.length >= f || (k([...N, T]), w(""));
    }
  }, L = (j) => {
    k(N.filter((T, O) => O !== j));
  };
  return /* @__PURE__ */ e(bt, { label: t, htmlFor: b, hint: l, error: p, className: o, children: /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "flex w-full flex-wrap items-center gap-1.5 border bg-surface shadow-tk-inset transition-all",
        y === "sm" ? "min-h-8 rounded-lg px-2 py-1" : y === "lg" ? "min-h-[42px] rounded-[11px] px-3 py-2" : "min-h-9 rounded-[9px] px-2.5 py-1.5",
        p ? "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18" : "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
        u && "cursor-not-allowed bg-muted/65 opacity-60"
      ),
      children: [
        N.map((j, T) => /* @__PURE__ */ r(
          "span",
          {
            className: "inline-flex items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-2 py-0.5 text-xs font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
            children: [
              /* @__PURE__ */ e("span", { children: j }),
              !u && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": `移除 ${j}`,
                  onClick: () => L(T),
                  className: "inline-flex h-4 w-4 items-center justify-center rounded hover:bg-brand/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand",
                  children: /* @__PURE__ */ e(de, { size: 10 })
                }
              )
            ]
          },
          `${j}-${T}`
        )),
        /* @__PURE__ */ e(
          "input",
          {
            id: b,
            disabled: u || f !== void 0 && N.length >= f,
            value: c,
            onChange: (j) => w(j.target.value),
            onKeyDown: (j) => {
              Ce(j) || (j.key === "Enter" || j.key === "," ? (j.preventDefault(), A(c)) : j.key === "Backspace" && !c && N.length > 0 && L(N.length - 1));
            },
            onBlur: () => c.trim() && A(c),
            placeholder: N.length === 0 ? i : "",
            className: x(
              "min-w-[110px] flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim",
              y === "sm" ? "text-xs" : y === "lg" ? "text-sm" : "text-[13px]"
            )
          }
        )
      ]
    }
  ) });
}
function to({
  value: t,
  defaultValue: n = 0,
  count: s = 5,
  allowHalf: a = !1,
  readonly: i = !1,
  size: f,
  tooltips: d,
  onChange: u,
  className: m
}) {
  const l = ce(), p = f ?? l.size, [o, v] = D(n), [y, b] = D(null), g = y ?? (t ?? o), c = p === "sm" ? 16 : p === "lg" ? 24 : 20, w = (k) => {
    i || (t === void 0 && v(k), u == null || u(k));
  }, N = d && g > 0 ? d[Math.min(d.length - 1, Math.ceil(g) - 1)] : void 0;
  return /* @__PURE__ */ r("div", { className: x("inline-flex items-center gap-2", m), children: [
    /* @__PURE__ */ e(
      "div",
      {
        role: "radiogroup",
        "aria-label": "评分",
        onMouseLeave: () => b(null),
        className: "inline-flex items-center gap-1",
        children: Array.from({ length: s }, (k, A) => {
          const L = A + 1, j = A + 0.5, T = g >= L, O = !T && a && g >= j;
          return /* @__PURE__ */ r("span", { className: "relative inline-flex", children: [
            a && !i && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `${j} 星`,
                onMouseEnter: () => b(j),
                onClick: () => w(j),
                className: "absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                disabled: i,
                "aria-label": `${L} 星`,
                onMouseEnter: () => !i && b(L),
                onClick: () => w(L),
                className: x(
                  "relative inline-flex items-center justify-center transition-transform",
                  !i && "cursor-pointer hover:scale-110"
                ),
                children: [
                  /* @__PURE__ */ e(
                    Tr,
                    {
                      size: c,
                      className: x(
                        "transition-colors",
                        T ? "fill-amber-400 text-amber-400" : "fill-transparent text-line-strong dark:text-slate-600"
                      )
                    }
                  ),
                  O && /* @__PURE__ */ e("span", { className: "pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden", children: /* @__PURE__ */ e(Tr, { size: c, className: "fill-amber-400 text-amber-400" }) })
                ]
              }
            )
          ] }, A);
        })
      }
    ),
    N && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: N })
  ] });
}
function ro({
  length: t = 6,
  value: n,
  defaultValue: s = "",
  onChange: a,
  onComplete: i,
  masked: f = !1,
  error: d = !1,
  disabled: u = !1,
  size: m,
  className: l
}) {
  const p = ce(), o = m ?? p.size, [v, y] = D(s.slice(0, t)), [b, h] = D(!1), [g, c] = D(0), w = G(null), N = (n ?? v).slice(0, t), k = G(a), A = G(i);
  k.current = a, A.current = i;
  const L = (S) => {
    var C, $;
    const I = S.replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    n === void 0 && y(I), (C = k.current) == null || C.call(k, I), I.length === t && (($ = A.current) == null || $.call(A, I));
  };
  V(() => {
    var C;
    if (u || typeof window > "u" || !("OTPCredential" in window) || !((C = navigator.credentials) != null && C.get))
      return;
    const S = new AbortController(), I = {
      otp: { transport: ["sms"] },
      signal: S.signal
    };
    return navigator.credentials.get(I).then(($) => {
      const R = $;
      R != null && R.code && L(R.code);
    }).catch(() => {
    }), () => S.abort();
  }, [u, t]);
  const j = () => {
    var I;
    const S = ((I = w.current) == null ? void 0 : I.selectionStart) ?? N.length;
    c(Math.min(Math.max(0, S), t - 1));
  }, T = (S) => {
    S.preventDefault();
    const I = S.clipboardData.getData("text").replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    I && (L(I), c(Math.min(t - 1, I.length)));
  }, O = b ? Math.min(g, Math.min(N.length, t - 1)) : -1;
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "relative inline-flex items-center gap-2",
        d && "animate-tk-shake",
        l
      ),
      children: [
        /* @__PURE__ */ e(
          "input",
          {
            ref: w,
            type: f ? "password" : "text",
            inputMode: "numeric",
            autoComplete: "one-time-code",
            pattern: "[0-9a-zA-Z]*",
            maxLength: t,
            disabled: u,
            value: N,
            "aria-label": `请输入 ${t} 位验证码`,
            "aria-invalid": d || void 0,
            onFocus: () => {
              h(!0), j();
            },
            onBlur: () => h(!1),
            onSelect: j,
            onKeyUp: j,
            onChange: (S) => {
              L(S.target.value), c(Math.min(t - 1, S.target.value.replace(/[^a-zA-Z0-9]/g, "").length));
            },
            onPaste: T,
            className: "absolute inset-0 z-10 h-full w-full cursor-text opacity-0 disabled:cursor-not-allowed"
          }
        ),
        Array.from({ length: t }, (S, I) => {
          const C = N[I] ?? "", $ = I === O;
          return /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: x(
                "inline-flex items-center justify-center border bg-surface font-mono font-bold tabular-nums text-fg shadow-tk-inset transition-all",
                o === "sm" ? "h-9 w-8 rounded-lg text-sm" : o === "lg" ? "h-12 w-11 rounded-xl text-lg" : "h-11 w-10 rounded-[10px] text-base",
                d ? $ ? "border-red-500 ring-[3px] ring-red-500/20" : "border-red-400" : $ ? "border-brand ring-[3px] ring-brand/15" : "border-line-strong",
                u && "opacity-55"
              ),
              children: C ? f ? "•" : C : $ ? /* @__PURE__ */ e("span", { className: "h-4 w-[1.5px] animate-pulse bg-brand" }) : null
            },
            I
          );
        })
      ]
    }
  );
}
const Qe = (t) => String(t).padStart(2, "0");
function gt(t) {
  return `${t.getFullYear()}-${Qe(t.getMonth() + 1)}-${Qe(t.getDate())}`;
}
function Ke(t) {
  return t ? t.replace(/-/g, "/") : "";
}
function dr(t) {
  const n = t.trim().replace(/[./]/g, "-"), s = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(n);
  if (!s) return null;
  const a = Number(s[1]), i = Number(s[2]), f = Number(s[3]);
  if (a < 1900 || a > 2200 || i < 1 || i > 12 || f < 1 || f > 31) return null;
  const d = new Date(a, i - 1, f);
  return d.getFullYear() !== a || d.getMonth() !== i - 1 || d.getDate() !== f ? null : `${a}-${Qe(i)}-${Qe(f)}`;
}
function un(t) {
  if (t) {
    const n = dr(t);
    if (n) {
      const [s, a, i] = n.split("-").map(Number);
      return new Date(s, a - 1, i);
    }
  }
  return /* @__PURE__ */ new Date();
}
const mi = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], pi = {
  neutral: "text-fg-muted",
  brand: "text-brand",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  danger: "text-red-500 dark:text-red-400",
  info: "text-sky-600 dark:text-sky-400"
};
function Yn({
  value: t,
  rangeStart: n,
  rangeEnd: s,
  hoverDate: a,
  onHoverDate: i,
  onSelect: f,
  monthCursor: d,
  onMonthCursorChange: u,
  minDate: m,
  maxDate: l,
  disabledDate: p,
  dateMeta: o,
  weekStartsOn: v = 1,
  className: y
}) {
  const [b, h] = D(() => un(t ?? n)), [g, c] = D("days"), [w, N] = D(null), k = d ?? b, A = (M) => {
    d || h(M), u == null || u(M);
  };
  V(() => {
    const M = t ?? n;
    M && !d && h(un(M));
  }, [d, n, t]);
  const L = k.getFullYear(), j = k.getMonth(), T = Math.floor(L / 10) * 10 - 1, O = be(() => gt(/* @__PURE__ */ new Date()), []), S = a !== void 0 ? a : w, [I, C] = be(() => n && s ? n <= s ? [n, s] : [s, n] : n && S ? n <= S ? [n, S] : [S, n] : [n ?? null, s ?? null], [S, s, n]), $ = v === 1 ? ["一", "二", "三", "四", "五", "六", "日"] : ["日", "一", "二", "三", "四", "五", "六"], R = be(() => {
    const M = new Date(L, j, 1).getDay(), z = v === 1 ? (M + 6) % 7 : M, _ = new Date(L, j + 1, 0).getDate(), H = new Date(L, j, 0).getDate(), q = Math.ceil((z + _) / 7) * 7;
    return Array.from({ length: q }, (U, Y) => {
      const Q = Y - z + 1;
      if (Q <= 0) {
        const le = new Date(L, j - 1, H + Q);
        return { iso: gt(le), day: le.getDate(), outside: !0 };
      }
      if (Q > _) {
        const le = new Date(L, j + 1, Q - _);
        return { iso: gt(le), day: le.getDate(), outside: !0 };
      }
      const ie = new Date(L, j, Q);
      return { iso: gt(ie), day: Q, outside: !1 };
    });
  }, [j, v, L]), E = (M) => !!(m && M < m || l && M > l || p != null && p(M));
  return /* @__PURE__ */ r("div", { className: x("w-[280px] select-none", y), children: [
    /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center justify-between gap-1", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": g === "years" ? "前十年" : "上一年",
            onClick: () => A(new Date(L - (g === "years" ? 10 : 1), j, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(zn, { size: 14 })
          }
        ),
        g === "days" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "上个月",
            onClick: () => A(new Date(L, j - 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(Or, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => c((M) => M === "years" ? "days" : "years"),
            className: x(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              g === "years" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: g === "years" ? `${T + 1} – ${T + 10}` : `${L}年`
          }
        ),
        g !== "years" && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => c((M) => M === "months" ? "days" : "months"),
            className: x(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              g === "months" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: [
              j + 1,
              "月"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-0.5", children: [
        g === "days" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "下个月",
            onClick: () => A(new Date(L, j + 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(et, { size: 14 })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": g === "years" ? "后十年" : "下一年",
            onClick: () => A(new Date(L + (g === "years" ? 10 : 1), j, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(jn, { size: 14 })
          }
        )
      ] })
    ] }),
    g === "years" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: Array.from({ length: 12 }, (M, z) => {
      const _ = T + z;
      return /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => {
            A(new Date(_, j, 1)), c("months");
          },
          className: x(
            "h-9 rounded-lg text-xs font-semibold tabular-nums transition",
            _ === L ? "bg-brand text-brand-foreground shadow-tk-xs" : z === 0 || z === 11 ? "text-fg-dim hover:bg-muted hover:text-fg" : "text-fg-secondary hover:bg-muted hover:text-fg"
          ),
          children: [
            _,
            "年"
          ]
        },
        _
      );
    }) }, `years-${T}`),
    g === "months" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: mi.map((M, z) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: () => {
          A(new Date(L, z, 1)), c("days");
        },
        className: x(
          "h-9 rounded-lg text-xs font-semibold transition",
          z === j ? "bg-brand text-brand-foreground shadow-tk-xs" : "text-fg-secondary hover:bg-muted hover:text-fg"
        ),
        children: M
      },
      M
    )) }, `months-${L}`),
    g === "days" && /* @__PURE__ */ r(oe, { children: [
      /* @__PURE__ */ e("div", { className: "mb-1 grid grid-cols-7 text-center", children: $.map((M) => /* @__PURE__ */ e("span", { className: "py-1 text-[11px] font-semibold text-fg-dim", children: M }, M)) }),
      /* @__PURE__ */ e(
        "div",
        {
          role: "grid",
          className: "grid grid-cols-7 gap-y-0.5 animate-tk-panel-zoom",
          onMouseLeave: () => {
            N(null), i == null || i(null);
          },
          children: R.map(({ iso: M, day: z, outside: _ }) => {
            const H = E(M), q = t === M, U = I === M, Y = C === M, Q = q || U || Y, ie = !!(I && C && M > I && M < C), le = M === O, P = o == null ? void 0 : o(M);
            return /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "gridcell",
                "aria-label": M,
                "aria-selected": Q,
                disabled: H,
                title: P == null ? void 0 : P.tooltip,
                onMouseEnter: () => {
                  H || (N(M), i == null || i(M));
                },
                onClick: () => !H && f(M),
                className: x(
                  "relative flex h-9 w-full flex-col items-center justify-center text-xs font-medium tabular-nums transition-all duration-150 active:scale-90",
                  ie && "bg-brand-soft/75 text-brand-text dark:bg-brand/20",
                  U && C && I !== C && "rounded-l-lg",
                  Y && I && I !== C && "rounded-r-lg",
                  !ie && !U && !Y && "rounded-lg",
                  Q ? "bg-brand text-brand-foreground font-semibold shadow-tk-xs hover:bg-brand-hover rounded-lg z-10" : _ ? "text-fg-dim/60 hover:bg-muted/70" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  le && !Q && "ring-1 ring-inset ring-brand/60 font-semibold text-brand",
                  H && "pointer-events-none opacity-30 line-through"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "leading-none", children: z }),
                  (P == null ? void 0 : P.badge) && /* @__PURE__ */ e(
                    "span",
                    {
                      className: x(
                        "mt-0.5 text-[9px] font-bold leading-none",
                        Q ? "text-brand-foreground/85" : pi[P.tone ?? "neutral"]
                      ),
                      children: P.badge
                    }
                  )
                ]
              },
              M
            );
          })
        },
        `days-${L}-${j}`
      )
    ] })
  ] });
}
const Wr = {
  sm: "h-8 px-2.5 text-xs gap-1.5 rounded-lg shadow-tk-inset",
  md: "h-9 px-3 text-[13px] gap-2 rounded-[9px] shadow-tk-inset",
  lg: "h-[42px] px-3.5 text-sm gap-2 rounded-[11px] shadow-tk-inset"
};
function no({
  label: t,
  value: n,
  defaultValue: s = null,
  onChange: a,
  placeholder: i = "YYYY/MM/DD",
  size: f,
  clearable: d = !0,
  disabled: u = !1,
  hint: m,
  error: l,
  minDate: p,
  maxDate: o,
  disabledDate: v,
  dateMeta: y,
  weekStartsOn: b = 1,
  ariaLabel: h,
  className: g
}) {
  const c = ce(), w = f ?? c.size, k = `tk-date-${fe()}`, [A, L] = D(s), j = n === void 0 ? A : n, [T, O] = D(() => Ke(j)), [S, I] = D(!1), C = G(null);
  V(() => {
    O(Ke(j));
  }, [j]);
  const $ = (E) => {
    n === void 0 && L(E), a == null || a(E), O(Ke(E));
  }, R = () => {
    if (!T.trim()) {
      $(null);
      return;
    }
    const E = dr(T);
    E && !(p && E < p) && !(o && E > o) && !(v != null && v(E)) ? $(E) : O(Ke(j));
  };
  return /* @__PURE__ */ r(bt, { label: t, htmlFor: k, hint: m, error: l, className: g, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: C,
        className: x(
          "flex w-full min-w-[132px] items-center border bg-surface text-fg transition-all duration-150",
          S ? "border-brand ring-2 ring-brand/20" : l ? "border-red-400 dark:border-red-500/70" : "border-line-strong hover:border-fg-dim",
          u && "cursor-not-allowed bg-subtle opacity-55",
          Wr[w]
        ),
        children: [
          /* @__PURE__ */ e(An, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: k,
              type: "text",
              "aria-label": h,
              disabled: u,
              value: T,
              placeholder: i,
              onFocus: () => !u && I(!0),
              onClick: () => !u && I(!0),
              onChange: (E) => O(E.target.value),
              onBlur: R,
              onKeyDown: (E) => {
                Ce(E) || E.key === "Enter" && (E.preventDefault(), R(), I(!1));
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums text-inherit outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          d && j && !u && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除日期",
              onClick: (E) => {
                E.stopPropagation(), $(null);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(de, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "展开日历",
              "aria-expanded": S,
              disabled: u,
              onClick: () => !u && I((E) => !E),
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(Je, { size: 14, className: x("transition-transform duration-200", S && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: S,
        onClose: () => I(!1),
        triggerRef: C,
        popoverMode: "manual",
        estimatedHeight: 350,
        minWidth: 304,
        children: ({ placement: E }) => /* @__PURE__ */ r(
          "div",
          {
            className: x(
              "rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md",
              E === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ e(
                Yn,
                {
                  value: j,
                  onSelect: (M) => {
                    $(M), I(!1);
                  },
                  minDate: p,
                  maxDate: o,
                  disabledDate: v,
                  dateMeta: y,
                  weekStartsOn: b
                }
              ),
              /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2.5", children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      $(gt(/* @__PURE__ */ new Date())), I(!1);
                    },
                    className: "rounded-md px-2 py-1 text-xs font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                    children: "今天"
                  }
                ),
                j && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      $(null), I(!1);
                    },
                    className: "rounded-md px-2 py-1 text-xs font-medium text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: "清除"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function hi() {
  const t = /* @__PURE__ */ new Date(), n = gt(t), s = (f) => {
    const d = new Date(t);
    return d.setDate(d.getDate() + f), gt(d);
  }, a = `${t.getFullYear()}-${Qe(t.getMonth() + 1)}-01`, i = gt(new Date(t.getFullYear(), t.getMonth() + 1, 0));
  return [
    { label: "今天", value: [n, n] },
    { label: "近 7 天", value: [s(-6), n] },
    { label: "近 30 天", value: [s(-29), n] },
    { label: "本月", value: [a, i] }
  ];
}
function so({
  label: t,
  value: n,
  defaultValue: s = [null, null],
  onChange: a,
  startPlaceholder: i = "开始日期",
  endPlaceholder: f = "结束日期",
  size: d,
  clearable: u = !0,
  disabled: m = !1,
  hint: l,
  error: p,
  minDate: o,
  maxDate: v,
  disabledDate: y,
  dateMeta: b,
  presets: h,
  weekStartsOn: g = 1,
  className: c
}) {
  const w = ce(), N = d ?? w.size, A = `tk-range-start-${fe()}`, [L, j] = D(s), T = n ?? L, [O, S] = D(() => Ke(T[0])), [I, C] = D(() => Ke(T[1])), [$, R] = D(null), [E, M] = D(null), [z, _] = D(!1), H = G(null), q = be(() => h ?? hi(), [h]);
  V(() => {
    S(Ke(T[0])), C(Ke(T[1]));
  }, [T]);
  const U = () => {
    R(null), M(null), _(!1);
  }, Y = (P) => {
    n === void 0 && j(P), a == null || a(P), S(Ke(P[0])), C(Ke(P[1]));
  }, Q = () => {
    const P = O.trim() ? dr(O) : null, Z = I.trim() ? dr(I) : null;
    if (O.trim() && !P) {
      S(Ke(T[0]));
      return;
    }
    if (I.trim() && !Z) {
      C(Ke(T[1]));
      return;
    }
    Y(P && Z ? P <= Z ? [P, Z] : [Z, P] : [P, Z]);
  }, ie = (P) => {
    if (!$) {
      R(P);
      return;
    }
    const Z = $ <= P ? [$, P] : [P, $];
    R(null), M(null), Y(Z), _(!1);
  }, le = !!(T[0] || T[1]);
  return /* @__PURE__ */ r(bt, { label: t, htmlFor: A, hint: l, error: p, className: c, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: H,
        className: x(
          "flex w-full min-w-[260px] items-center border bg-surface text-fg transition-all duration-150",
          z ? "border-brand ring-2 ring-brand/20" : p ? "border-red-400 dark:border-red-500/70" : "border-line-strong hover:border-fg-dim",
          m && "cursor-not-allowed bg-subtle opacity-55",
          Wr[N]
        ),
        children: [
          /* @__PURE__ */ e(An, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: A,
              type: "text",
              disabled: m,
              value: O,
              placeholder: i,
              onFocus: () => !m && _(!0),
              onClick: () => !m && _(!0),
              onChange: (P) => S(P.target.value),
              onBlur: Q,
              onKeyDown: (P) => {
                !Ce(P) && P.key === "Enter" && Q();
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ e(Cn, { size: 12, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              "aria-label": "结束日期",
              disabled: m,
              value: I,
              placeholder: f,
              onFocus: () => !m && _(!0),
              onClick: () => !m && _(!0),
              onChange: (P) => C(P.target.value),
              onBlur: Q,
              onKeyDown: (P) => {
                !Ce(P) && P.key === "Enter" && Q();
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          u && le && !m && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除日期范围",
              onClick: (P) => {
                P.stopPropagation(), R(null), Y([null, null]);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(de, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "展开日期范围日历",
              "aria-expanded": z,
              disabled: m,
              onClick: () => !m && _((P) => !P),
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(Je, { size: 14, className: x("transition-transform duration-200", z && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: z,
        onClose: U,
        triggerRef: H,
        popoverMode: "manual",
        estimatedHeight: 360,
        minWidth: 410,
        children: ({ placement: P }) => /* @__PURE__ */ r(
          "div",
          {
            className: x(
              "flex flex-col overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md sm:flex-row",
              P === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              q.length > 0 && /* @__PURE__ */ r("div", { className: "flex flex-row gap-1 border-b border-line bg-subtle p-2 sm:w-28 sm:flex-col sm:border-b-0 sm:border-r", children: [
                /* @__PURE__ */ e("span", { className: "hidden px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim sm:block", children: "快捷区间" }),
                q.map((Z) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      R(null), Y(Z.value), _(!1);
                    },
                    className: "rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-fg-secondary transition hover:bg-muted hover:text-fg",
                    children: Z.label
                  },
                  Z.label
                ))
              ] }),
              /* @__PURE__ */ r("div", { className: "p-3", children: [
                /* @__PURE__ */ e(
                  Yn,
                  {
                    rangeStart: $ ?? T[0],
                    rangeEnd: $ ? null : T[1],
                    hoverDate: $ ? E : null,
                    onHoverDate: M,
                    onSelect: ie,
                    minDate: o,
                    maxDate: v,
                    disabledDate: y,
                    dateMeta: b,
                    weekStartsOn: g
                  }
                ),
                /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[11px] text-fg-muted", children: [
                  /* @__PURE__ */ e("span", { children: $ ? `已选开始：${Ke($)}，请选择结束日期` : "点选或直接输入起止日期" }),
                  le && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        R(null), Y([null, null]);
                      },
                      className: "font-semibold text-brand hover:underline",
                      children: "重置"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function ao({
  label: t,
  value: n,
  defaultValue: s = null,
  onChange: a,
  minuteStep: i = 5,
  size: f,
  clearable: d = !0,
  disabled: u = !1,
  hint: m,
  error: l,
  placeholder: p = "HH:mm",
  className: o
}) {
  const v = ce(), y = f ?? v.size, h = `tk-time-${fe()}`, [g, c] = D(s), w = n === void 0 ? g : n, [N, k] = D(w ?? ""), [A, L] = D(!1), j = G(null), T = G(null), O = G(null);
  V(() => {
    k(w ?? "");
  }, [w]), V(() => {
    if (!A) return;
    const M = window.requestAnimationFrame(() => {
      var z, _, H, q;
      (_ = (z = T.current) == null ? void 0 : z.querySelector('[data-selected="true"]')) == null || _.scrollIntoView({ block: "center" }), (q = (H = O.current) == null ? void 0 : H.querySelector('[data-selected="true"]')) == null || q.scrollIntoView({ block: "center" });
    });
    return () => window.cancelAnimationFrame(M);
  }, [A]);
  const [S, I] = (w ?? "09:00").split(":"), C = be(() => Array.from({ length: 24 }, (M, z) => Qe(z)), []), $ = be(
    () => Array.from({ length: Math.ceil(60 / i) }, (M, z) => Qe(z * i)).filter((M) => Number(M) < 60),
    [i]
  ), R = (M) => {
    n === void 0 && c(M), a == null || a(M), k(M ?? "");
  }, E = () => {
    const M = N.trim();
    if (!M) {
      R(null);
      return;
    }
    const z = /^(\d{1,2}):(\d{1,2})$/.exec(M);
    if (z) {
      const _ = Number(z[1]), H = Number(z[2]);
      if (_ >= 0 && _ <= 23 && H >= 0 && H <= 59) {
        R(`${Qe(_)}:${Qe(H)}`);
        return;
      }
    }
    k(w ?? "");
  };
  return /* @__PURE__ */ r(bt, { label: t, htmlFor: h, hint: m, error: l, className: o, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: j,
        className: x(
          "flex w-full min-w-[140px] items-center border bg-surface text-fg transition-all duration-150",
          A ? "border-brand ring-2 ring-brand/20" : l ? "border-red-400" : "border-line-strong hover:border-fg-dim",
          u && "cursor-not-allowed bg-subtle opacity-55",
          Wr[y]
        ),
        children: [
          /* @__PURE__ */ e(br, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: h,
              type: "text",
              disabled: u,
              value: N,
              placeholder: p,
              onFocus: () => !u && L(!0),
              onClick: () => !u && L(!0),
              onChange: (M) => k(M.target.value),
              onBlur: E,
              onKeyDown: (M) => {
                !Ce(M) && M.key === "Enter" && (E(), L(!1));
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          d && w && !u && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除时间",
              onClick: (M) => {
                M.stopPropagation(), R(null);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(de, { size: 13 })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: A,
        onClose: () => L(!1),
        triggerRef: j,
        popoverMode: "manual",
        estimatedHeight: 280,
        minWidth: 240,
        children: ({ placement: M }) => /* @__PURE__ */ r(
          "div",
          {
            className: x(
              "w-[244px] overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md",
              M === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ r("div", { className: "grid grid-cols-2 divide-x divide-line border-b border-line bg-subtle/75 text-center text-[11px] font-bold tracking-wider text-fg-dim", children: [
                /* @__PURE__ */ e("div", { className: "py-1.5", children: "时 (H)" }),
                /* @__PURE__ */ e("div", { className: "py-1.5", children: "分 (M)" })
              ] }),
              /* @__PURE__ */ r("div", { className: "grid grid-cols-2 divide-x divide-line", children: [
                /* @__PURE__ */ e("div", { ref: T, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: C.map((z) => {
                  const _ = z === S && !!w;
                  return /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "data-selected": _ || void 0,
                      onClick: () => R(`${z}:${I ?? "00"}`),
                      className: x(
                        "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                        _ ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                      ),
                      children: z
                    },
                    z
                  );
                }) }),
                /* @__PURE__ */ e("div", { ref: O, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: $.map((z) => {
                  const _ = z === I && !!w;
                  return /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "data-selected": _ || void 0,
                      onClick: () => {
                        R(`${S ?? "09"}:${z}`), L(!1);
                      },
                      className: x(
                        "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                        _ ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                      ),
                      children: z
                    },
                    z
                  );
                }) })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between border-t border-line bg-subtle/40 px-3 py-2", children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      const z = /* @__PURE__ */ new Date();
                      R(`${Qe(z.getHours())}:${Qe(z.getMinutes())}`), L(!1);
                    },
                    className: "text-xs font-semibold text-brand hover:underline",
                    children: "此刻"
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => L(!1),
                    className: "rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground hover:bg-brand-hover",
                    children: "确定"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const fn = {
  medium: 600,
  expanded: 840
};
function xi(t, n) {
  const s = (n == null ? void 0 : n.medium) ?? fn.medium, a = (n == null ? void 0 : n.expanded) ?? fn.expanded;
  return t < s ? "compact" : t < a ? "medium" : "expanded";
}
function Vn(t, n, s) {
  const a = n ?? xi(t, s);
  return {
    width: t,
    widthClass: a,
    isCompact: a === "compact",
    isMedium: a === "medium",
    isExpanded: a === "expanded"
  };
}
function vr(t) {
  const { viewportOverride: n } = ce(), [s, a] = D(
    () => typeof window < "u" ? window.innerWidth : 1280
  );
  return V(() => {
    if (typeof window > "u") return;
    let i = 0;
    const f = () => {
      cancelAnimationFrame(i), i = requestAnimationFrame(() => a(window.innerWidth));
    };
    return a(window.innerWidth), window.addEventListener("resize", f, { passive: !0 }), () => {
      cancelAnimationFrame(i), window.removeEventListener("resize", f);
    };
  }, []), Vn(s, n, t);
}
function gi(t, n = !0, s) {
  const { viewportOverride: a } = ce(), [i, f] = D(
    () => typeof window < "u" && n ? window.innerWidth : 1280
  );
  return V(() => {
    const d = t.current;
    if (!d || typeof ResizeObserver > "u") return;
    (() => {
      const l = Math.round(d.getBoundingClientRect().width);
      l > 0 && f(l);
    })();
    const m = new ResizeObserver((l) => {
      for (const p of l) {
        const o = Math.round(p.contentRect.width);
        o > 0 && f(o);
      }
    });
    return m.observe(d), () => m.disconnect();
  }, [t]), Vn(i, a, s);
}
const vi = {
  sm: {
    item: "h-7 min-w-[28px] px-2 text-xs rounded-lg",
    btn: "h-7 px-2.5 text-xs rounded-lg",
    input: "h-7 w-12 text-xs rounded-lg",
    text: "text-xs"
  },
  md: {
    item: "h-[34px] min-w-[34px] px-2.5 text-[13px] rounded-[9px]",
    btn: "h-[34px] px-3 text-[13px] rounded-[9px]",
    input: "h-[34px] w-14 text-[13px] rounded-[9px]",
    text: "text-[13px]"
  },
  lg: {
    item: "h-10 min-w-[40px] px-3 text-sm rounded-[11px]",
    btn: "h-10 px-4 text-sm rounded-[11px]",
    input: "h-10 w-16 text-sm rounded-[11px]",
    text: "text-sm"
  }
}, yi = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between"
};
function wi({
  page: t,
  pageCount: n,
  onPageChange: s,
  variant: a = "pages",
  size: i,
  showTotal: f = !1,
  total: d,
  totalRender: u,
  pageSize: m,
  pageSizeOptions: l,
  onPageSizeChange: p,
  showQuickJumper: o = !1,
  showFirstLast: v = !1,
  disabled: y = !1,
  align: b = "between",
  className: h
}) {
  const g = Math.max(1, n), c = Math.min(Math.max(1, t), g), [w, N] = D(String(c)), k = G(c), [A, L] = D("up"), j = G({}), [T, O] = D({
    left: 0,
    width: 0,
    ready: !1
  });
  V(() => {
    N(String(c)), c !== k.current && (L(c > k.current ? "up" : "down"), k.current = c);
  }, [c]);
  const S = [c - 1, c, c + 1].filter((U) => U > 1 && U < g), I = g <= 7 ? Array.from({ length: g }, (U, Y) => Y + 1) : [
    1,
    ...c > 3 ? ["left"] : [],
    ...S,
    ...c < g - 2 ? ["right"] : [],
    g
  ], C = () => {
    if (y) return;
    const U = Number.parseInt(w, 10);
    if (Number.isNaN(U)) {
      N(String(c));
      return;
    }
    const Y = Math.min(g, Math.max(1, U));
    N(String(Y)), Y !== c && s(Y);
  }, $ = ce(), { isCompact: R } = vr(), E = R && (a === "pages" || a === "pills") ? "simple" : a, M = i ?? $.size, z = vi[M], _ = E === "pills", H = d && m ? Math.min(d, (c - 1) * m + 1) : 0, q = d && m ? Math.min(d, c * m) : 0;
  return ft(() => {
    if (E === "simple" || E === "compact") return;
    const U = j.current[c];
    if (!U) {
      O((Y) => Y.ready ? { ...Y, ready: !1 } : Y);
      return;
    }
    O({ left: U.offsetLeft, width: U.offsetWidth, ready: !0 });
  }, [c, g, M, E]), /* @__PURE__ */ r(
    "nav",
    {
      "aria-label": "分页导航",
      className: x(
        "flex flex-wrap items-center gap-3",
        yi[b],
        y && "pointer-events-none opacity-55",
        h
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          f && d !== void 0 && /* @__PURE__ */ e("span", { className: x("mr-1.5 font-medium tabular-nums text-fg-muted", z.text), children: u ? u(d, [H, q]) : /* @__PURE__ */ r(oe, { children: [
            "共 ",
            /* @__PURE__ */ e("strong", { className: "font-mono font-semibold text-fg", children: d }),
            " 条"
          ] }) }),
          v && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: y || c <= 1,
              onClick: () => s(1),
              "aria-label": "第一页",
              className: x(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                z.item,
                _ && "rounded-full"
              ),
              children: /* @__PURE__ */ e(zn, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: y || c <= 1,
              onClick: () => s(c - 1),
              "aria-label": "上一页",
              className: x(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                E === "compact" ? z.item : z.btn,
                _ && "rounded-full"
              ),
              children: [
                /* @__PURE__ */ e(Or, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" }),
                E !== "compact" && /* @__PURE__ */ e("span", { children: "上一页" })
              ]
            }
          ),
          E === "simple" || E === "compact" ? /* @__PURE__ */ r(
            "span",
            {
              className: x(
                "inline-flex items-center gap-1.5 overflow-hidden px-2 font-mono font-semibold tabular-nums text-fg-secondary",
                z.text
              ),
              children: [
                /* @__PURE__ */ e(
                  "strong",
                  {
                    className: x(
                      "inline-block text-fg",
                      A === "up" ? "animate-tk-num-up" : "animate-tk-num-down"
                    ),
                    children: c
                  },
                  c
                ),
                /* @__PURE__ */ e("span", { className: "text-fg-dim", children: "/" }),
                /* @__PURE__ */ e("span", { children: g })
              ]
            }
          ) : /* @__PURE__ */ r("div", { className: "relative flex items-center gap-1", children: [
            T.ready && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                style: { transform: `translateX(${T.left}px)`, width: T.width },
                className: x(
                  "pointer-events-none absolute inset-y-0 left-0 bg-brand shadow-tk-brand transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.35,0.64,1)]",
                  _ ? "rounded-full" : M === "sm" ? "rounded-lg" : M === "lg" ? "rounded-[11px]" : "rounded-[9px]"
                )
              }
            ),
            I.map(
              (U) => typeof U == "number" ? /* @__PURE__ */ e(
                "button",
                {
                  ref: (Y) => {
                    j.current[U] = Y;
                  },
                  type: "button",
                  disabled: y,
                  "aria-current": U === c ? "page" : void 0,
                  onClick: () => s(U),
                  className: x(
                    "relative z-10 inline-flex items-center justify-center border font-mono font-semibold tabular-nums transition-colors duration-150 active:scale-95",
                    z.item,
                    _ && "rounded-full",
                    U === c ? T.ready ? "border-transparent bg-transparent text-brand-foreground" : "border-brand bg-brand text-brand-foreground shadow-tk-brand" : "border-transparent bg-transparent text-fg-secondary hover:border-line hover:bg-subtle/80 hover:text-fg"
                  ),
                  children: U
                },
                U
              ) : /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  disabled: y,
                  onClick: () => s(
                    U === "left" ? Math.max(1, c - 5) : Math.min(g, c + 5)
                  ),
                  title: U === "left" ? "向前 5 页" : "向后 5 页",
                  className: x(
                    "relative z-10 inline-flex items-center justify-center text-fg-dim transition-all duration-150 hover:scale-110 hover:text-brand",
                    z.item
                  ),
                  children: "···"
                },
                U
              )
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: y || c >= g,
              onClick: () => s(c + 1),
              "aria-label": "下一页",
              className: x(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                E === "compact" ? z.item : z.btn,
                _ && "rounded-full"
              ),
              children: [
                E !== "compact" && /* @__PURE__ */ e("span", { children: "下一页" }),
                /* @__PURE__ */ e(et, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
              ]
            }
          ),
          v && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: y || c >= g,
              onClick: () => s(g),
              "aria-label": "最后一页",
              className: x(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                z.item,
                _ && "rounded-full"
              ),
              children: /* @__PURE__ */ e(jn, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
            }
          )
        ] }),
        !R && (o || l && l.length > 0 && p) && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2.5", children: [
          l && l.length > 0 && p && /* @__PURE__ */ r("label", { className: x("inline-flex items-center gap-1.5 text-fg-muted", z.text), children: [
            /* @__PURE__ */ e("span", { children: "每页" }),
            /* @__PURE__ */ e(
              "select",
              {
                disabled: y,
                value: m ?? l[0],
                onChange: (U) => p(Number(U.target.value)),
                className: x(
                  "border border-line-strong bg-surface px-2 font-mono font-medium text-fg outline-none transition focus:border-brand",
                  z.btn
                ),
                children: l.map((U) => /* @__PURE__ */ r("option", { value: U, children: [
                  U,
                  " 条"
                ] }, U))
              }
            )
          ] }),
          o && /* @__PURE__ */ r("div", { className: x("inline-flex items-center gap-1.5 text-fg-muted", z.text), children: [
            /* @__PURE__ */ e("span", { children: "跳至" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                disabled: y,
                min: 1,
                max: g,
                value: w,
                "aria-label": "跳转到页码",
                onChange: (U) => N(U.target.value),
                onKeyDown: (U) => {
                  Ce(U) || U.key === "Enter" && C();
                },
                className: x(
                  "border border-line-strong bg-surface px-1.5 text-center font-mono font-semibold tabular-nums text-fg outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  z.input
                )
              }
            ),
            /* @__PURE__ */ e("span", { children: "页" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: y,
                onClick: C,
                className: x(
                  "inline-flex items-center justify-center border border-line bg-subtle font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-soft dark:hover:bg-brand/15",
                  z.btn
                ),
                children: "确定"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const ki = new Intl.Collator("zh-CN", { numeric: !0, sensitivity: "base" }), Ni = {
  compact: { th: "h-9 py-1.5 px-3", td: "py-2 px-3" },
  default: { th: "h-10 py-2 px-3.5", td: "py-3 px-3.5" },
  comfortable: { th: "h-11 py-2.5 px-4", td: "py-4 px-4" }
}, zi = {
  sm: "h-8 rounded-lg text-xs",
  md: "h-9 rounded-[9px] text-[13px]",
  lg: "h-[42px] rounded-[11px] text-sm"
};
function ji(t, n) {
  const s = n.trim();
  if (!s) return t;
  const i = t.toLowerCase().indexOf(s.toLowerCase());
  return i === -1 ? t : /* @__PURE__ */ r(oe, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: "rounded bg-brand/15 px-0.5 font-semibold text-brand-text dark:bg-brand/30", children: t.slice(i, i + s.length) }),
    t.slice(i + s.length)
  ] });
}
function bn(t) {
  const n = String(t ?? "");
  return /[",\r\n]/.test(n) ? `"${n.replace(/"/g, '""')}"` : n;
}
function io({
  columns: t,
  data: n,
  rowKey: s,
  size: a,
  loading: i = !1,
  searchable: f = !0,
  searchPlaceholder: d = "搜索当前表格...",
  highlightSearch: u = !0,
  columnSettings: m = !1,
  densitySwitch: l = !1,
  density: p,
  onDensityChange: o,
  resizable: v = !1,
  exportable: y = !1,
  onExport: b,
  fullscreenable: h = !1,
  onRefresh: g,
  showIndex: c = !1,
  indexHeader: w = "#",
  striped: N = !1,
  bordered: k = !1,
  stickyHeader: A = !1,
  toolbar: L,
  batchActions: j,
  empty: T,
  rowSelection: O,
  pagination: S,
  actions: I,
  actionsHeader: C = "操作",
  actionsWidth: $ = 156,
  stickyActions: R = !1,
  expandable: E,
  summary: M,
  onCellEdit: z,
  onRowClick: _,
  onRowDoubleClick: H,
  rowClassName: q,
  className: U
}) {
  const Y = ce(), Q = a ?? Y.size, [ie, le] = D(""), [P, Z] = D(null), [he, ze] = D("asc"), [Fe, tt] = D("default"), [Ge, we] = D(
    () => t.filter((B) => B.defaultHidden).map((B) => B.key)
  ), [qe, me] = D(() => t.map((B) => B.key)), [Ie, Ne] = D({}), [Be, Me] = D(null), [jt, Ue] = D(
    () => (E == null ? void 0 : E.defaultExpandedRowKeys) ?? []
  ), [_e, Se] = D({}), [ve, rt] = D(null), Oe = G({}), nt = G(null), W = G(null), [pe, je] = D([]), [st, Ze] = D(1), [At, Ot] = D((S == null ? void 0 : S.pageSize) ?? 10), [at, Ct] = D(!1), [Ae, St] = D(!1), [$e, mt] = D(null);
  V(() => {
    me((B) => {
      const F = B.filter((te) => t.some((ee) => ee.key === te)), J = t.map((te) => te.key).filter((te) => !F.includes(te));
      return J.length === 0 && F.length === B.length ? B : [...F, ...J];
    });
  }, [t]), V(() => {
    if (!Ae) return;
    const B = (F) => {
      F.key === "Escape" && St(!1);
    };
    return window.addEventListener("keydown", B), () => window.removeEventListener("keydown", B);
  }, [Ae]);
  const Et = G(null), Rt = G(null);
  nt.current = ve ? Oe.current[ve] ?? null : null;
  const Tt = p ?? Fe, er = (B) => {
    p === void 0 && tt(B), o == null || o(B);
  }, Dt = be(() => {
    const B = new Map(t.map((F) => [F.key, F]));
    return qe.map((F) => B.get(F)).filter((F) => !!F);
  }, [qe, t]), Xe = be(
    () => Dt.filter((B) => !Ge.includes(B.key)),
    [Dt, Ge]
  ), it = !!O, ne = (typeof O == "object" ? O.selectedRowKeys : void 0) ?? pe, ue = (B, F) => (s == null ? void 0 : s(B, F)) ?? B.id ?? F, Ye = (B, F) => F.accessor ? F.accessor(B) : B[F.key], Re = be(() => {
    var F;
    const B = [];
    for (const [J, te] of Object.entries(_e)) {
      if (!te || te.length === 0) continue;
      const ee = t.find((ae) => ae.key === J);
      if (ee)
        for (const ae of te) {
          const ye = (F = ee.filters) == null ? void 0 : F.find((xe) => xe.value === ae);
          B.push({
            colKey: J,
            colLabel: ee.header,
            value: ae,
            valueLabel: (ye == null ? void 0 : ye.label) ?? ae
          });
        }
    }
    return B;
  }, [_e, t]), ot = be(() => {
    const B = ie.trim().toLowerCase();
    let F = n.map((ee, ae) => ({ row: ee, index: ae }));
    B && (F = F.filter(
      ({ row: ee }) => t.filter((ae) => ae.searchable !== !1).some((ae) => String(Ye(ee, ae) ?? "").toLowerCase().includes(B))
    ));
    const J = Object.entries(_e).filter(([, ee]) => ee && ee.length > 0);
    if (J.length > 0 && (F = F.filter(
      ({ row: ee }) => J.every(([ae, ye]) => {
        const xe = t.find((re) => re.key === ae);
        return !xe || ye.length === 0 ? !0 : ye.some(
          (re) => xe.onFilter ? xe.onFilter(re, ee) : String(Ye(ee, xe) ?? "") === re
        );
      })
    )), !P) return F;
    const te = t.find((ee) => ee.key === P);
    return te ? F.toSorted((ee, ae) => {
      const ye = Ye(ee.row, te), xe = Ye(ae.row, te), re = typeof ye == "number" && typeof xe == "number" ? ye - xe : ki.compare(String(ye ?? ""), String(xe ?? ""));
      return he === "asc" ? re : -re;
    }) : F;
  }, [_e, t, n, ie, he, P]), wt = (S == null ? void 0 : S.pageSize) ?? At, Yr = S != null && S.serverSide ? S.total ?? n.length : ot.length, Vr = Math.max(1, Math.ceil(Yr / wt)), tr = Math.min((S == null ? void 0 : S.page) ?? st, Vr), Pt = S ? S.serverSide ? ot : ot.slice((tr - 1) * wt, tr * wt) : ot, Ft = Pt.map(({ row: B, index: F }) => ue(B, F)), kr = it && Ft.length > 0 && Ft.every((B) => ne.includes(B)), ls = it && !kr && Ft.some((B) => ne.includes(B)), os = be(
    () => n.filter((B, F) => ne.includes(ue(B, F))),
    [n, ne]
  ), rr = (B) => {
    var F;
    typeof O == "object" ? (O.selectedRowKeys === void 0 && je(B), (F = O.onChange) == null || F.call(O, B, n.filter((J, te) => B.includes(ue(J, te))))) : je(B);
  }, ds = (B) => {
    if (!B.sortable) return;
    const F = typeof B.header == "string" || typeof B.header == "number" ? String(B.header) : B.key;
    P !== B.key ? (Z(B.key), ze("asc"), vt(`已按 ${F} 升序排列`)) : he === "asc" ? (ze("desc"), vt(`已按 ${F} 降序排列`)) : (Z(null), vt(`已取消 ${F} 排序`));
  }, Zr = (B, F) => {
    Se((J) => {
      const te = J[B] ?? [], ee = te.includes(F) ? te.filter((ae) => ae !== F) : [...te, F];
      return { ...J, [B]: ee };
    }), Ze(1);
  }, Xr = (B, F) => {
    me((J) => {
      const te = J.indexOf(B), ee = te + F;
      if (te === -1 || ee < 0 || ee >= J.length) return J;
      const ae = [...J];
      return [ae[te], ae[ee]] = [ae[ee], ae[te]], ae;
    });
  }, cs = () => {
    we(t.filter((B) => B.defaultHidden).map((B) => B.key)), me(t.map((B) => B.key)), Ne({});
  }, us = (B, F) => {
    F.preventDefault(), F.stopPropagation();
    const J = F.currentTarget.closest("th"), te = F.clientX, ee = J ? J.getBoundingClientRect().width : 160;
    Me(B);
    const ae = (xe) => {
      const re = Math.max(88, Math.round(ee + (xe.clientX - te)));
      Ne((Ar) => ({ ...Ar, [B]: re }));
    }, ye = () => {
      Me(null), window.removeEventListener("mousemove", ae), window.removeEventListener("mouseup", ye);
    };
    window.addEventListener("mousemove", ae), window.addEventListener("mouseup", ye);
  }, fs = () => {
    const B = ot.map((xe) => xe.row);
    if (b) {
      b(B, Xe);
      return;
    }
    const te = `\uFEFF${[
      Xe.map(
        (xe) => bn(typeof xe.header == "string" || typeof xe.header == "number" ? xe.header : xe.key)
      ).join(","),
      ...B.map(
        (xe) => Xe.map((re) => bn(Ye(xe, re))).join(",")
      )
    ].join(`\r
`)}`, ee = new Blob([te], { type: "text/csv;charset=utf-8;" }), ae = URL.createObjectURL(ee), ye = document.createElement("a");
    ye.href = ae, ye.download = typeof y == "object" && y.filename ? y.filename : "tokeny-table-export.csv", document.body.appendChild(ye), ye.click(), document.body.removeChild(ye), URL.revokeObjectURL(ae);
  }, Nr = () => {
    $e && (z == null || z($e.row, $e.colKey, $e.value, $e.index), mt(null));
  }, De = Ni[Tt], It = zi[Q], pt = ve ? t.find((B) => B.key === ve) : void 0, zr = Xe.length + (it ? 1 : 0) + (E ? 1 : 0) + (c ? 1 : 0) + (I ? 1 : 0), bs = (B) => {
    Ue((F) => F.includes(B) ? F.filter((J) => J !== B) : [...F, B]);
  }, ms = f || L || l || m || y || h || g, jr = Ae ? gr(Et.current) : { isDark: !1, themeStyle: {} }, Qr = /* @__PURE__ */ r(
    "div",
    {
      ref: Ae ? void 0 : Et,
      "data-theme": Ae ? jr.isDark ? "dark" : "light" : void 0,
      style: Ae ? jr.themeStyle : void 0,
      className: x(
        "flex min-w-0 flex-col gap-3",
        Ae && x(jr.isDark && "dark", "fixed inset-0 z-[9990] bg-canvas p-5 text-fg shadow-tk-lg"),
        U
      ),
      children: [
        ms && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            f && /* @__PURE__ */ r(
              "div",
              {
                className: x(
                  "flex w-full min-w-[210px] max-w-xs items-center gap-2 border border-line-strong bg-surface px-3 shadow-tk-inset transition focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15 sm:w-64",
                  It
                ),
                children: [
                  /* @__PURE__ */ e(yt, { size: 14, className: "shrink-0 text-fg-dim" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      value: ie,
                      onChange: (B) => {
                        le(B.target.value), Ze(1);
                      },
                      placeholder: d,
                      className: "h-full w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
                    }
                  ),
                  ie && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": "清空搜索",
                      onClick: () => le(""),
                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                      children: /* @__PURE__ */ e(de, { size: 12 })
                    }
                  )
                ]
              }
            ),
            it && ne.length > 0 && /* @__PURE__ */ r(
              "div",
              {
                className: x(
                  "inline-flex items-center gap-2 border border-brand-border bg-brand-soft/65 px-2.5 font-medium text-brand-text dark:border-brand/35 dark:bg-brand/15",
                  It
                ),
                children: [
                  /* @__PURE__ */ r("span", { className: "font-mono font-semibold tabular-nums", children: [
                    "已选 ",
                    ne.length,
                    " 项"
                  ] }),
                  j == null ? void 0 : j(os, () => rr([])),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => rr([]),
                      className: "ml-0.5 text-xs opacity-75 hover:underline hover:opacity-100",
                      children: "取消"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2", children: [
            l && /* @__PURE__ */ e(
              "div",
              {
                ref: W,
                role: "tablist",
                "aria-label": "表格密度",
                onKeyDown: (B) => {
                  W.current && lt(B, W.current, 'button[role="tab"]:not(:disabled)', {
                    orientation: "horizontal",
                    onSelectFocused: (F) => {
                      const J = F.dataset.density;
                      J && er(J);
                    }
                  });
                },
                className: x(
                  "inline-flex items-center border border-line bg-muted/85 p-[3px] shadow-tk-inset",
                  Q === "sm" ? "h-8 rounded-lg" : Q === "lg" ? "h-[42px] rounded-xl" : "h-9 rounded-[10px]"
                ),
                children: [
                  ["compact", "紧凑"],
                  ["default", "标准"],
                  ["comfortable", "舒适"]
                ].map(([B, F]) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": Tt === B,
                    tabIndex: Tt === B ? 0 : -1,
                    "data-density": B,
                    onClick: () => er(B),
                    className: x(
                      "inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      Q === "sm" ? "h-6 rounded-[6px] px-2 text-xs" : Q === "lg" ? "h-[34px] rounded-[9px] px-3 text-sm" : "h-7 rounded-[7px] px-2.5 text-xs",
                      Tt === B ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"
                    ),
                    children: F
                  },
                  B
                ))
              }
            ),
            m && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ r(
                "button",
                {
                  ref: Rt,
                  type: "button",
                  "aria-haspopup": "dialog",
                  "aria-expanded": at,
                  onClick: () => Ct((B) => !B),
                  className: x(
                    "inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg",
                    It
                  ),
                  children: [
                    /* @__PURE__ */ e(ws, { size: 14 }),
                    /* @__PURE__ */ e("span", { children: "列设置" })
                  ]
                }
              ),
              /* @__PURE__ */ e(
                Te,
                {
                  open: at,
                  onClose: () => Ct(!1),
                  triggerRef: Rt,
                  popoverMode: "auto",
                  align: "end",
                  minWidth: 224,
                  estimatedHeight: 280,
                  children: ({ placement: B }) => /* @__PURE__ */ r(
                    "div",
                    {
                      className: x(
                        "w-60 rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                        B === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
                      ),
                      children: [
                        /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center justify-between px-2 py-1", children: [
                          /* @__PURE__ */ e("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: "列显示与排序" }),
                          /* @__PURE__ */ r(
                            "button",
                            {
                              type: "button",
                              onClick: cs,
                              className: "inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline",
                              children: [
                                /* @__PURE__ */ e(zt, { size: 11 }),
                                "重置"
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e("div", { className: "max-h-64 space-y-0.5 overflow-y-auto tk-scrollbar", children: Dt.map((F, J) => {
                          const te = !Ge.includes(F.key);
                          return /* @__PURE__ */ r(
                            "div",
                            {
                              className: "flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-muted",
                              children: [
                                /* @__PURE__ */ e(
                                  Nt,
                                  {
                                    size: "sm",
                                    checked: te,
                                    label: F.header,
                                    onChange: (ee) => {
                                      !ee && Xe.length <= 1 || we(
                                        (ae) => ee ? ae.filter((ye) => ye !== F.key) : [...ae, F.key]
                                      );
                                    }
                                  }
                                ),
                                /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-0.5", children: [
                                  /* @__PURE__ */ e(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: J === 0,
                                      "aria-label": `上移 ${String(F.header)}`,
                                      onClick: () => Xr(F.key, -1),
                                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                      children: /* @__PURE__ */ e(Sn, { size: 11 })
                                    }
                                  ),
                                  /* @__PURE__ */ e(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: J === Dt.length - 1,
                                      "aria-label": `下移 ${String(F.header)}`,
                                      onClick: () => Xr(F.key, 1),
                                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                      children: /* @__PURE__ */ e(ks, { size: 11 })
                                    }
                                  )
                                ] })
                              ]
                            },
                            F.key
                          );
                        }) })
                      ]
                    }
                  )
                }
              )
            ] }),
            y && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: fs,
                className: x(
                  "inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg",
                  It
                ),
                children: [
                  /* @__PURE__ */ e(Dr, { size: 14 }),
                  /* @__PURE__ */ e("span", { children: "导出 CSV" })
                ]
              }
            ),
            g && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "刷新表格",
                title: "刷新数据",
                onClick: g,
                className: x(
                  "inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg",
                  It
                ),
                children: /* @__PURE__ */ e(mr, { size: 14, className: x(i && "animate-spin text-brand") })
              }
            ),
            h && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": Ae ? "退出全屏" : "全屏查看表格",
                title: Ae ? "退出全屏 (Esc)" : "全屏查看",
                onClick: () => St((B) => !B),
                className: x(
                  "inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary transition hover:border-fg-dim hover:bg-subtle hover:text-fg",
                  It
                ),
                children: Ae ? /* @__PURE__ */ e(En, { size: 14 }) : /* @__PURE__ */ e(Tn, { size: 14 })
              }
            ),
            L
          ] })
        ] }),
        Re.length > 0 && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2 rounded-xl border border-line bg-subtle/60 px-3 py-2 text-xs animate-tk-fade-in", children: [
          /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-semibold text-fg-muted", children: [
            /* @__PURE__ */ e(tn, { size: 12, className: "text-brand" }),
            "已筛选："
          ] }),
          Re.map((B) => /* @__PURE__ */ r(
            "span",
            {
              className: "inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
              children: [
                /* @__PURE__ */ r("span", { className: "opacity-75", children: [
                  B.colLabel,
                  ":"
                ] }),
                /* @__PURE__ */ e("span", { children: B.valueLabel }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": `移除筛选 ${B.valueLabel}`,
                    onClick: () => Zr(B.colKey, B.value),
                    className: "ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full hover:bg-brand/20",
                    children: /* @__PURE__ */ e(de, { size: 10 })
                  }
                )
              ]
            },
            `${B.colKey}-${B.value}`
          )),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                Se({}), Ze(1);
              },
              className: "ml-auto text-[11px] font-semibold text-fg-muted transition hover:text-brand",
              children: "清空全部筛选"
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            tabIndex: 0,
            role: "region",
            "aria-label": "数据表格",
            className: x(
              "w-full overflow-x-auto rounded-xl border border-line bg-surface outline-none focus-visible:ring-2 focus-visible:ring-brand/25 tk-scrollbar",
              Ae ? "min-h-0 flex-1 overflow-y-auto" : A && "max-h-[480px] overflow-y-auto",
              Be && "select-none"
            ),
            children: /* @__PURE__ */ r("table", { className: "w-full min-w-[680px] border-collapse text-left text-[13px]", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ r(
                "tr",
                {
                  className: x(
                    "border-b border-line bg-subtle text-xs font-semibold text-fg-muted",
                    (A || Ae) && "sticky top-0 z-20"
                  ),
                  children: [
                    E && /* @__PURE__ */ e("th", { scope: "col", className: x("w-10 text-center", De.th, k && "border-r border-line"), children: /* @__PURE__ */ e("span", { className: "sr-only", children: "展开" }) }),
                    it && /* @__PURE__ */ e("th", { scope: "col", className: x("w-11 text-center", De.th, k && "border-r border-line"), children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                      Nt,
                      {
                        size: "sm",
                        ariaLabel: "全选当前页",
                        checked: kr,
                        indeterminate: ls,
                        onChange: () => rr(
                          kr ? ne.filter((B) => !Ft.includes(B)) : [.../* @__PURE__ */ new Set([...ne, ...Ft])]
                        )
                      }
                    ) }) }),
                    c && /* @__PURE__ */ e(
                      "th",
                      {
                        scope: "col",
                        className: x(
                          "w-12 text-center font-mono text-[11px] text-fg-dim",
                          De.th,
                          k && "border-r border-line"
                        ),
                        children: w
                      }
                    ),
                    Xe.map((B) => {
                      const F = _e[B.key] ?? [], J = Ie[B.key] ?? B.width, te = B.sortable && P === B.key ? he === "asc" ? "ascending" : "descending" : void 0;
                      return /* @__PURE__ */ r(
                        "th",
                        {
                          scope: "col",
                          "aria-sort": te,
                          style: { width: J, minWidth: B.minWidth ?? (v ? 88 : void 0) },
                          className: x(
                            "group/th relative whitespace-nowrap font-semibold",
                            De.th,
                            B.align === "center" && "text-center",
                            B.align === "right" && "text-right",
                            B.fixed === "left" && "sticky left-0 z-20 bg-subtle shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            B.fixed === "right" && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            k && "border-r border-line last:border-r-0",
                            B.headerClassName
                          ),
                          children: [
                            /* @__PURE__ */ r(
                              "div",
                              {
                                className: x(
                                  "inline-flex items-center gap-1.5",
                                  B.align === "right" && "justify-end",
                                  B.align === "center" && "justify-center"
                                ),
                                children: [
                                  B.sortable ? /* @__PURE__ */ r(
                                    "button",
                                    {
                                      type: "button",
                                      "aria-description": "点击切换排序",
                                      onClick: () => ds(B),
                                      className: x(
                                        "inline-flex items-center gap-1.5 rounded font-semibold transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                                        P === B.key && "text-brand"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e("span", { children: B.header }),
                                        P === B.key ? he === "asc" ? /* @__PURE__ */ e(Rr, { size: 13, "aria-hidden": "true" }) : /* @__PURE__ */ e(Je, { size: 13, "aria-hidden": "true" }) : /* @__PURE__ */ e(Ns, { size: 12, "aria-hidden": "true", className: "opacity-55" })
                                      ]
                                    }
                                  ) : /* @__PURE__ */ e("span", { children: B.header }),
                                  B.filters && B.filters.length > 0 && /* @__PURE__ */ r(
                                    "button",
                                    {
                                      ref: (ee) => {
                                        Oe.current[B.key] = ee;
                                      },
                                      type: "button",
                                      "aria-label": `筛选 ${String(B.header)}`,
                                      "aria-haspopup": "dialog",
                                      "aria-expanded": ve === B.key,
                                      onClick: () => rt((ee) => ee === B.key ? null : B.key),
                                      className: x(
                                        "inline-flex h-6 min-w-[24px] items-center justify-center gap-0.5 rounded px-1 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                                        F.length > 0 ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-dim hover:text-fg"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e(tn, { size: 11 }),
                                        F.length > 0 && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold", children: F.length })
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            v && /* @__PURE__ */ e(
                              "span",
                              {
                                role: "separator",
                                "aria-orientation": "vertical",
                                title: "拖拽调整列宽，双击恢复默认",
                                onMouseDown: (ee) => us(B.key, ee),
                                onDoubleClick: () => Ne((ee) => {
                                  const ae = { ...ee };
                                  return delete ae[B.key], ae;
                                }),
                                className: x(
                                  "absolute right-0 top-1.5 bottom-1.5 w-1.5 cursor-col-resize rounded-full transition-colors",
                                  Be === B.key ? "bg-brand" : "bg-transparent group-hover/th:bg-line-strong hover:!bg-brand"
                                )
                              }
                            )
                          ]
                        },
                        B.key
                      );
                    }),
                    I && /* @__PURE__ */ e(
                      "th",
                      {
                        scope: "col",
                        style: { width: $, minWidth: $ },
                        className: x(
                          "whitespace-nowrap text-right font-semibold",
                          De.th,
                          R && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                          k && "border-l border-line"
                        ),
                        children: C
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: i ? Array.from({ length: Math.min(wt, 5) }, (B, F) => /* @__PURE__ */ r("tr", { children: [
                E && /* @__PURE__ */ e("td", { className: De.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                it && /* @__PURE__ */ e("td", { className: De.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                c && /* @__PURE__ */ e("td", { className: De.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-3.5 w-5 animate-pulse rounded bg-muted" }) }),
                Xe.map((J) => /* @__PURE__ */ e("td", { className: De.td, children: /* @__PURE__ */ e("div", { className: "h-3.5 w-3/4 animate-pulse rounded bg-muted" }) }, J.key)),
                I && /* @__PURE__ */ e("td", { className: De.td, children: /* @__PURE__ */ e("div", { className: "ml-auto h-3.5 w-20 animate-pulse rounded bg-muted" }) })
              ] }, `skeleton-${F}`)) : Pt.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: zr, className: "py-14 text-center text-sm text-fg-muted", children: T ?? (ie || Re.length > 0 ? "没有匹配当前筛选条件的数据" : "暂无数据") }) }) : Pt.map(({ row: B, index: F }, J) => {
                const te = ue(B, F), ee = ne.includes(te), ae = jt.includes(te), ye = ee ? "bg-brand-soft/45 dark:bg-brand/10" : N && J % 2 === 1 ? "bg-subtle/60 hover:bg-muted/60" : "hover:bg-subtle", xe = ee ? "bg-surface" : N && J % 2 === 1 ? "bg-subtle" : "bg-surface";
                return /* @__PURE__ */ r(xs, { children: [
                  /* @__PURE__ */ r(
                    "tr",
                    {
                      onClick: () => _ == null ? void 0 : _(B),
                      onDoubleClick: () => H == null ? void 0 : H(B),
                      className: x(
                        "group/row transition-colors",
                        _ && "cursor-pointer",
                        ye,
                        q == null ? void 0 : q(B, F)
                      ),
                      children: [
                        E && /* @__PURE__ */ e(
                          "td",
                          {
                            className: x("w-10 text-center", De.td, k && "border-r border-line"),
                            onClick: (re) => re.stopPropagation(),
                            children: /* @__PURE__ */ e(
                              "button",
                              {
                                type: "button",
                                "aria-expanded": ae,
                                "aria-label": ae ? "收起行详情" : "展开行详情",
                                onClick: () => bs(te),
                                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                                children: /* @__PURE__ */ e(
                                  et,
                                  {
                                    size: 14,
                                    className: x("transition-transform duration-150", ae && "rotate-90 text-brand")
                                  }
                                )
                              }
                            )
                          }
                        ),
                        it && /* @__PURE__ */ e(
                          "td",
                          {
                            className: x("w-11 text-center", De.td, k && "border-r border-line"),
                            onClick: (re) => re.stopPropagation(),
                            children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                              Nt,
                              {
                                size: "sm",
                                ariaLabel: `选择第 ${J + 1} 行`,
                                checked: ee,
                                onChange: () => rr(
                                  ee ? ne.filter((re) => re !== te) : [...ne, te]
                                )
                              }
                            ) })
                          }
                        ),
                        c && /* @__PURE__ */ e(
                          "td",
                          {
                            className: x(
                              "w-12 text-center font-mono text-xs tabular-nums text-fg-dim",
                              De.td,
                              k && "border-r border-line"
                            ),
                            children: (tr - 1) * wt + J + 1
                          }
                        ),
                        Xe.map((re) => {
                          var Jr;
                          const Ar = ($e == null ? void 0 : $e.rowKey) === te && ($e == null ? void 0 : $e.colKey) === re.key, kt = (Jr = re.marker) == null ? void 0 : Jr.call(re, B, F), nr = String(Ye(B, re) ?? ""), Cr = re.render ? re.render(B, F) : kt ? null : u && ie ? ji(nr, ie) : nr;
                          return /* @__PURE__ */ e(
                            "td",
                            {
                              onDoubleClick: (He) => {
                                !re.editable || !z || (He.stopPropagation(), mt({
                                  rowKey: te,
                                  colKey: re.key,
                                  value: nr,
                                  row: B,
                                  index: F
                                }));
                              },
                              className: x(
                                "group/cell text-fg",
                                De.td,
                                re.align === "center" && "text-center",
                                re.align === "right" && "text-right",
                                re.ellipsis && "max-w-[240px] truncate",
                                re.fixed === "left" && x("sticky left-0 z-10 shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]", xe),
                                re.fixed === "right" && x("sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]", xe),
                                k && "border-r border-line last:border-r-0",
                                typeof re.cellClassName == "function" ? re.cellClassName(B, F) : re.cellClassName
                              ),
                              children: Ar ? /* @__PURE__ */ r(
                                "div",
                                {
                                  className: "flex items-center gap-1",
                                  onClick: (He) => He.stopPropagation(),
                                  children: [
                                    /* @__PURE__ */ e(
                                      "input",
                                      {
                                        autoFocus: !0,
                                        value: $e.value,
                                        onChange: (He) => mt(
                                          (en) => en ? { ...en, value: He.target.value } : null
                                        ),
                                        onKeyDown: (He) => {
                                          Ce(He) || (He.key === "Enter" ? Nr() : He.key === "Escape" && mt(null));
                                        },
                                        onBlur: Nr,
                                        className: "h-7 min-w-[96px] flex-1 rounded-md border border-brand bg-surface px-2 text-xs text-fg outline-none ring-2 ring-brand/15"
                                      }
                                    ),
                                    /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": "保存单元格",
                                        onMouseDown: (He) => He.preventDefault(),
                                        onClick: Nr,
                                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground",
                                        children: /* @__PURE__ */ e(ke, { size: 12 })
                                      }
                                    )
                                  ]
                                }
                              ) : /* @__PURE__ */ r(
                                "div",
                                {
                                  className: x(
                                    "flex items-center gap-2",
                                    re.align === "right" && "justify-end",
                                    re.align === "center" && "justify-center"
                                  ),
                                  children: [
                                    kt && /* @__PURE__ */ e(
                                      ut,
                                      {
                                        size: "sm",
                                        tone: kt.tone ?? "neutral",
                                        variant: kt.variant ?? "soft",
                                        dot: kt.dot,
                                        icon: kt.icon,
                                        children: kt.label
                                      }
                                    ),
                                    Cr != null && /* @__PURE__ */ e("span", { className: x(re.ellipsis && "truncate"), children: Cr }),
                                    re.editable && z && /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": `编辑 ${String(re.header)}`,
                                        onClick: (He) => {
                                          He.stopPropagation(), mt({
                                            rowKey: te,
                                            colKey: re.key,
                                            value: nr,
                                            row: B,
                                            index: F
                                          });
                                        },
                                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-dim opacity-0 transition hover:bg-muted hover:text-brand focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover/cell:opacity-100",
                                        children: /* @__PURE__ */ e(Dn, { size: 11 })
                                      }
                                    )
                                  ]
                                }
                              )
                            },
                            re.key
                          );
                        }),
                        I && /* @__PURE__ */ e(
                          "td",
                          {
                            style: { width: $, minWidth: $ },
                            onClick: (re) => re.stopPropagation(),
                            className: x(
                              "whitespace-nowrap text-right",
                              De.td,
                              R && x(
                                "sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                                xe
                              ),
                              k && "border-l border-line"
                            ),
                            children: /* @__PURE__ */ e("div", { className: "inline-flex items-center justify-end gap-2", children: I(B, F) })
                          }
                        )
                      ]
                    }
                  ),
                  E && ae && /* @__PURE__ */ e("tr", { className: "bg-subtle/40", children: /* @__PURE__ */ e("td", { colSpan: zr, className: "px-6 py-3.5 text-xs text-fg-secondary", children: /* @__PURE__ */ e("div", { className: "animate-tk-row-expand", children: E.expandedRowRender(B, F) }) }) })
                ] }, te);
              }) }),
              M && Pt.length > 0 && /* @__PURE__ */ e("tfoot", { children: /* @__PURE__ */ e("tr", { className: "border-t-2 border-line bg-subtle/70 text-xs font-semibold text-fg", children: /* @__PURE__ */ e("td", { colSpan: zr, className: De.td, children: M(Pt.map((B) => B.row)) }) }) })
            ] })
          }
        ),
        /* @__PURE__ */ e(
          Te,
          {
            open: !!(ve && (pt != null && pt.filters)),
            onClose: () => rt(null),
            triggerRef: nt,
            popoverMode: "auto",
            align: "start",
            minWidth: 184,
            estimatedHeight: 220,
            children: ({ placement: B }) => {
              var F;
              return ve && (pt != null && pt.filters) ? /* @__PURE__ */ r(
                "div",
                {
                  className: x(
                    "min-w-[184px] rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                    B === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
                  ),
                  children: [
                    /* @__PURE__ */ r("div", { className: "mb-1 flex items-center justify-between px-2 py-1", children: [
                      /* @__PURE__ */ r("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: [
                        "按 ",
                        pt.header,
                        " 筛选"
                      ] }),
                      (((F = _e[ve]) == null ? void 0 : F.length) ?? 0) > 0 && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => Se((J) => ({ ...J, [ve]: [] })),
                          className: "text-[11px] font-semibold text-brand hover:underline",
                          children: "重置"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e("div", { className: "space-y-0.5 tk-menu-stagger", children: pt.filters.map((J) => {
                      const te = (_e[ve] ?? []).includes(J.value);
                      return /* @__PURE__ */ e(
                        "div",
                        {
                          className: "flex items-center rounded-lg px-2 py-1.5 hover:bg-muted",
                          children: /* @__PURE__ */ e(
                            Nt,
                            {
                              size: "sm",
                              checked: te,
                              label: J.label,
                              onChange: () => Zr(ve, J.value)
                            }
                          )
                        },
                        J.value
                      );
                    }) })
                  ]
                }
              ) : null;
            }
          },
          ve ?? "closed"
        ),
        S && /* @__PURE__ */ e(
          wi,
          {
            page: tr,
            pageCount: Vr,
            variant: S.variant ?? "pages",
            size: S.size ?? "sm",
            showTotal: S.showTotal,
            total: Yr,
            pageSize: wt,
            pageSizeOptions: S.pageSizeOptions,
            showQuickJumper: S.showQuickJumper,
            onPageChange: (B) => {
              var F;
              S.page === void 0 && Ze(B), (F = S.onChange) == null || F.call(S, B, wt);
            },
            onPageSizeChange: (B) => {
              var F;
              S.pageSize === void 0 && Ot(B), S.page === void 0 && Ze(1), (F = S.onChange) == null || F.call(S, 1, B);
            }
          }
        )
      ]
    }
  );
  return Ae && typeof document < "u" ? /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("div", { ref: Et, className: "hidden" }),
    pr(Qr, document.body)
  ] }) : Qr;
}
const Ai = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-9 px-3.5 text-[13px]",
  lg: "h-[42px] px-4 text-sm"
}, Ci = {
  sm: "h-6 px-2.5 text-xs",
  md: "h-7 px-3 text-[13px]",
  lg: "h-[34px] px-4 text-sm"
}, Si = {
  sm: "h-8 rounded-lg p-[3px]",
  md: "h-9 rounded-[10px] p-[3px]",
  lg: "h-[42px] rounded-xl p-[3px]"
};
function lo({
  items: t,
  value: n,
  defaultValue: s,
  onValueChange: a,
  variant: i = "line",
  size: f,
  extra: d,
  addable: u = !1,
  onAdd: m,
  onClose: l,
  className: p
}) {
  var E, M;
  const o = ce(), v = f ?? o.size, y = fe(), [b, h] = D(s ?? ((E = t[0]) == null ? void 0 : E.value) ?? ""), g = n ?? b, c = G(
    Math.max(0, t.findIndex((z) => {
      var _;
      return z.value === (n ?? s ?? ((_ = t[0]) == null ? void 0 : _.value));
    }))
  ), [w, N] = D("right"), k = G(null), A = G({}), [L, j] = D({
    left: 0,
    width: 0,
    ready: !1
  }), T = () => {
    const z = A.current[g];
    z && j({ left: z.offsetLeft, width: z.offsetWidth, ready: !0 });
  };
  ft(() => {
    T();
    const z = k.current, _ = A.current[g];
    z && _ && z.scrollWidth > z.clientWidth && _.scrollIntoView({ block: "nearest", inline: "nearest" });
    const H = t.findIndex((q) => q.value === g);
    H !== -1 && H !== c.current && (N(H > c.current ? "right" : "left"), c.current = H);
  }, [g, t, i, v]), V(() => (window.addEventListener("resize", T), () => window.removeEventListener("resize", T)), [g]);
  const O = (z) => {
    n === void 0 && h(z), a == null || a(z);
  }, S = (z) => `${y}-tab-${z}`, I = (z) => `${y}-panel-${z}`, C = (M = t.find((z) => !z.disabled)) == null ? void 0 : M.value, $ = t.some((z) => z.value === g && !z.disabled), R = t.find((z) => z.value === g);
  return /* @__PURE__ */ r("div", { className: x("w-full", p), children: [
    /* @__PURE__ */ r(
      "div",
      {
        className: x(
          "flex items-center justify-between gap-3",
          (i === "line" || i === "card") && "border-b border-line"
        ),
        children: [
          /* @__PURE__ */ r(
            "div",
            {
              ref: k,
              role: "tablist",
              onKeyDown: (z) => {
                k.current && lt(z, k.current, 'button[role="tab"]:not(:disabled)', {
                  orientation: "horizontal",
                  onSelectFocused: (_) => {
                    const H = _.dataset.tabValue;
                    H !== void 0 && O(H);
                  }
                });
              },
              className: x(
                "relative inline-flex max-w-full items-center overflow-x-auto overflow-y-hidden tk-scrollbar-none tk-scroll-fade-x",
                i === "line" && "gap-1",
                i === "pills" && x("gap-0.5 border border-line bg-muted/90", Si[v]),
                i === "card" && "gap-1 -mb-px"
              ),
              children: [
                L.ready && i !== "card" && /* @__PURE__ */ e(
                  "span",
                  {
                    "aria-hidden": "true",
                    style: { transform: `translateX(${L.left}px)`, width: L.width },
                    className: x(
                      "pointer-events-none absolute left-0 transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      i === "line" ? "tk-tab-indicator bottom-0 h-[2px] rounded-full bg-brand" : x(
                        "tk-seg-thumb bottom-[3px] top-[3px] bg-surface",
                        v === "sm" ? "rounded-[6px]" : v === "lg" ? "rounded-[9px]" : "rounded-[7px]"
                      )
                    )
                  }
                ),
                t.map((z) => {
                  const _ = z.value === g, H = !z.disabled && (_ || !$ && z.value === C), q = typeof z.badge == "string" || typeof z.badge == "number", U = x(
                    "relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35",
                    "disabled:cursor-not-allowed disabled:opacity-45",
                    i === "pills" ? Ci[v] : Ai[v],
                    i === "pills" && (v === "sm" ? "rounded-[6px]" : v === "lg" ? "rounded-[9px]" : "rounded-[7px]"),
                    i === "card" && x(
                      "rounded-t-lg border border-b-0",
                      _ ? "border-line bg-surface text-brand" : "border-transparent bg-subtle/70 text-fg-muted hover:text-fg"
                    ),
                    i !== "card" && (_ ? i === "line" ? "text-brand" : "text-fg" : "text-fg-muted hover:text-fg")
                  ), Y = /* @__PURE__ */ r(oe, { children: [
                    z.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: z.icon }),
                    /* @__PURE__ */ e("span", { children: z.label }),
                    z.badge !== void 0 && (q ? /* @__PURE__ */ e(
                      "span",
                      {
                        className: x(
                          "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold leading-none tabular-nums",
                          _ ? "bg-brand/15 text-brand-text dark:bg-brand/25" : "bg-muted text-fg-muted"
                        ),
                        children: z.badge
                      }
                    ) : /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: z.badge }))
                  ] });
                  return z.closable && l ? /* @__PURE__ */ r(
                    "div",
                    {
                      ref: (Q) => {
                        A.current[z.value] = Q;
                      },
                      className: x(U, "pr-1.5"),
                      children: [
                        /* @__PURE__ */ e(
                          "button",
                          {
                            id: S(z.value),
                            type: "button",
                            role: "tab",
                            "aria-selected": _,
                            "aria-controls": z.content !== void 0 ? I(z.value) : void 0,
                            tabIndex: H ? 0 : -1,
                            "data-tab-value": z.value,
                            disabled: z.disabled,
                            onClick: () => O(z.value),
                            className: "inline-flex h-full items-center gap-1.5 outline-none focus-visible:underline",
                            children: Y
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": `关闭 ${typeof z.label == "string" ? z.label : "页签"}`,
                            onClick: () => l(z.value),
                            className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                            children: /* @__PURE__ */ e(de, { size: 11 })
                          }
                        )
                      ]
                    },
                    z.value
                  ) : /* @__PURE__ */ e(
                    "button",
                    {
                      id: S(z.value),
                      ref: (Q) => {
                        A.current[z.value] = Q;
                      },
                      type: "button",
                      role: "tab",
                      "aria-selected": _,
                      "aria-controls": z.content !== void 0 ? I(z.value) : void 0,
                      tabIndex: H ? 0 : -1,
                      "data-tab-value": z.value,
                      disabled: z.disabled,
                      onClick: () => O(z.value),
                      className: x(U, "active:scale-[0.97]"),
                      children: Y
                    },
                    z.value
                  );
                }),
                u && m && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: m,
                    "aria-label": "新增页签",
                    className: "ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-fg-muted transition hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    children: /* @__PURE__ */ e(We, { size: 13 })
                  }
                )
              ]
            }
          ),
          d && /* @__PURE__ */ e("div", { className: "shrink-0 pb-1", children: d })
        ]
      }
    ),
    (R == null ? void 0 : R.content) !== void 0 && /* @__PURE__ */ e(
      "div",
      {
        id: I(R.value),
        role: "tabpanel",
        "aria-labelledby": S(R.value),
        tabIndex: 0,
        className: x(
          "pt-4 outline-none focus-visible:ring-2 focus-visible:ring-brand/25",
          w === "right" ? "animate-tk-tab-panel-right" : "animate-tk-tab-panel-left"
        ),
        children: R.content
      },
      R.value
    )
  ] });
}
const Ei = {
  sm: "h-8 rounded-lg p-[3px]",
  md: "h-9 rounded-[10px] p-[3px]",
  lg: "h-[42px] rounded-xl p-[3px]"
}, Ti = {
  sm: "h-6 px-2.5 text-xs rounded-[6px]",
  md: "h-7 px-3 text-[13px] rounded-[7px]",
  lg: "h-[34px] px-4 text-sm rounded-[9px]"
};
function oo({
  options: t,
  value: n,
  defaultValue: s,
  onValueChange: a,
  size: i,
  block: f = !1,
  ariaLabel: d,
  className: u
}) {
  var A, L;
  const m = ce(), l = i ?? m.size, [p, o] = D(s ?? ((A = t[0]) == null ? void 0 : A.value) ?? ""), v = n ?? p, y = G(null), b = G({}), [h, g] = D({
    left: 0,
    width: 0,
    ready: !1
  }), c = () => {
    const j = b.current[v];
    !j || j.offsetWidth === 0 || g(
      (T) => T.ready && T.left === j.offsetLeft && T.width === j.offsetWidth ? T : { left: j.offsetLeft, width: j.offsetWidth, ready: !0 }
    );
  };
  ft(() => {
    c();
  }, [v, t.length, l, f]), V(() => {
    c(), window.addEventListener("resize", c);
    let j = null;
    if (typeof ResizeObserver < "u") {
      j = new ResizeObserver(c), y.current && j.observe(y.current);
      const T = b.current[v];
      T && j.observe(T);
    }
    return () => {
      window.removeEventListener("resize", c), j == null || j.disconnect();
    };
  }, [v, t.length, l, f]);
  const w = (j) => {
    n === void 0 && o(j), a == null || a(j);
  }, N = (L = t.find((j) => !j.disabled)) == null ? void 0 : L.value, k = t.some((j) => j.value === v && !j.disabled);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: y,
      role: "radiogroup",
      "aria-label": d,
      onKeyDown: (j) => {
        y.current && lt(j, y.current, 'button[role="radio"]:not(:disabled)', {
          orientation: "horizontal",
          onSelectFocused: (T) => {
            const O = T.dataset.segValue;
            O !== void 0 && w(O);
          }
        });
      },
      className: x(
        "relative inline-flex items-center overflow-hidden border border-line bg-muted/90",
        Ei[l],
        f && "flex w-full",
        u
      ),
      children: [
        h.ready && /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            style: { transform: `translateX(${h.left - 3}px)`, width: h.width },
            className: x(
              "tk-seg-thumb pointer-events-none absolute bottom-[3px] left-[3px] top-[3px] bg-surface transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
              l === "sm" ? "rounded-[6px]" : l === "lg" ? "rounded-[9px]" : "rounded-[7px]"
            )
          }
        ),
        t.map((j) => {
          const T = j.value === v, O = !j.disabled && (T || !k && j.value === N), S = !!j.icon && !j.label && j.badge === void 0;
          return /* @__PURE__ */ r(
            "button",
            {
              ref: (I) => {
                b.current[j.value] = I;
              },
              type: "button",
              role: "radio",
              "aria-checked": T,
              tabIndex: O ? 0 : -1,
              "data-seg-value": j.value,
              "aria-label": j.ariaLabel,
              title: j.title,
              "data-testid": j.testId,
              disabled: j.disabled,
              onClick: () => w(j.value),
              className: x(
                "relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                Ti[l],
                S && "!px-2",
                f && "flex-1",
                T ? "text-fg" : "text-fg-muted hover:text-fg",
                j.disabled && "cursor-not-allowed opacity-45"
              ),
              children: [
                j.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: j.icon }),
                j.label !== void 0 && j.label !== null && /* @__PURE__ */ e("span", { children: j.label }),
                j.badge !== void 0 && j.badge !== null && /* @__PURE__ */ e(
                  "span",
                  {
                    className: x(
                      "inline-flex min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums leading-4",
                      T ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "bg-line/80 text-fg-muted"
                    ),
                    children: j.badge
                  }
                )
              ]
            },
            j.value
          );
        })
      ]
    }
  );
}
function co({
  items: t,
  separator: n,
  maxItems: s,
  size: a,
  className: i
}) {
  const f = ce(), d = a ?? f.size, [u, m] = D(!1), p = !u && s !== void 0 && s >= 3 && t.length > s ? [
    { item: t[0], key: "0" },
    { ellipsis: !0, key: "ellipsis" },
    ...t.slice(-(s - 1)).map((o, v) => ({ item: o, key: `tail-${v}` }))
  ] : t.map((o, v) => ({ item: o, key: String(v) }));
  return /* @__PURE__ */ e(
    "nav",
    {
      "aria-label": "面包屑导航",
      className: x(
        d === "sm" ? "text-xs" : d === "lg" ? "text-sm" : "text-[13px]",
        i
      ),
      children: /* @__PURE__ */ e("ol", { className: "flex flex-wrap items-center gap-1.5", children: p.map((o, v) => {
        const y = v === p.length - 1;
        return /* @__PURE__ */ r("li", { className: "inline-flex items-center gap-1.5", children: [
          v > 0 && /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "text-fg-dim", children: n ?? /* @__PURE__ */ e(et, { size: 13 }) }),
          o.ellipsis ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => m(!0),
              "aria-label": "展开全部路径",
              title: "展开全部路径",
              className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: /* @__PURE__ */ e(Pr, { size: 13 })
            }
          ) : o.item ? y ? /* @__PURE__ */ r(
            "span",
            {
              "aria-current": "page",
              className: "inline-flex items-center gap-1 font-semibold text-fg",
              children: [
                o.item.icon,
                o.item.label
              ]
            }
          ) : o.item.href ? /* @__PURE__ */ r(
            "a",
            {
              href: o.item.href,
              onClick: o.item.onClick,
              className: "inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                o.item.icon,
                o.item.label
              ]
            }
          ) : /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: o.item.onClick,
              className: "inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                o.item.icon,
                o.item.label
              ]
            }
          ) : null
        ] }, o.key);
      }) })
    }
  );
}
function uo({
  items: t,
  current: n,
  size: s,
  orientation: a = "horizontal",
  onStepClick: i,
  className: f
}) {
  const d = ce(), u = s ?? d.size, m = u === "sm" ? "h-6 w-6 text-[11px]" : u === "lg" ? "h-9 w-9 text-sm" : "h-7 w-7 text-xs";
  return a === "vertical" ? /* @__PURE__ */ e("ol", { className: x("flex flex-col", f), children: t.map((l, p) => {
    const o = l.status ?? (p < n ? "finish" : p === n ? "process" : "wait"), v = p === t.length - 1;
    return /* @__PURE__ */ r("li", { className: "flex gap-3", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: x(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              m,
              o === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              o === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              o === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              o === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: o === "finish" ? /* @__PURE__ */ e(
              ke,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `v-check-${p}`
            ) : o === "error" ? /* @__PURE__ */ e(
              de,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `v-err-${p}`
            ) : p + 1
          }
        ),
        !v && /* @__PURE__ */ e("div", { className: "relative my-1.5 min-h-[24px] w-[2px] flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: x(
              "absolute inset-0 origin-top rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              o === "finish" ? "scale-y-100" : "scale-y-0"
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ r("div", { className: x("min-w-0 flex-1", !v && "pb-5"), children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "font-semibold",
              u === "sm" ? "text-xs leading-6" : u === "lg" ? "text-sm leading-9" : "text-[13px] leading-7",
              o === "process" ? "text-fg" : o === "error" ? "text-red-600 dark:text-red-400" : o === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: l.title
          }
        ),
        l.description && /* @__PURE__ */ e("p", { className: "text-xs leading-relaxed text-fg-muted", children: l.description })
      ] })
    ] }, p);
  }) }) : /* @__PURE__ */ e("ol", { className: x("flex w-full items-start gap-2", f), children: t.map((l, p) => {
    const o = l.status ?? (p < n ? "finish" : p === n ? "process" : "wait"), v = p === t.length - 1;
    return /* @__PURE__ */ e("li", { className: x("flex items-start", v ? "shrink-0" : "min-w-0 flex-1"), children: /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: x(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              m,
              o === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              o === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              o === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              o === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: o === "finish" ? /* @__PURE__ */ e(
              ke,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `h-check-${p}`
            ) : o === "error" ? /* @__PURE__ */ e(
              de,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `h-err-${p}`
            ) : p + 1
          }
        ),
        /* @__PURE__ */ e(
          "span",
          {
            className: x(
              "whitespace-nowrap font-semibold leading-none transition-colors duration-200",
              u === "sm" ? "text-xs" : u === "lg" ? "text-sm" : "text-[13px]",
              o === "process" ? "text-fg" : o === "error" ? "text-red-600 dark:text-red-400" : o === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: l.title
          }
        ),
        !v && /* @__PURE__ */ e("div", { className: "relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: x(
              "absolute inset-0 origin-left rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              o === "finish" ? "scale-x-100" : "scale-x-0"
            )
          }
        ) })
      ] }),
      l.description && /* @__PURE__ */ e(
        "p",
        {
          className: x(
            "mt-1.5 pr-3 text-xs leading-relaxed text-fg-muted",
            u === "sm" ? "pl-[34px]" : u === "lg" ? "pl-[46px]" : "pl-[38px]"
          ),
          children: l.description
        }
      )
    ] }) }, p);
  }) });
}
function Di({
  className: t,
  interactive: n = !1,
  variant: s = "default",
  loading: a = !1,
  children: i,
  ...f
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: x(
        "rounded-xl text-fg transition-colors duration-150",
        s === "default" && "tk-surface",
        s === "elevated" && "border border-line bg-elevated",
        s === "glass" && "border border-line/70 bg-surface/75 backdrop-blur-md",
        s === "bordered" && "border-2 border-line-strong bg-surface",
        n && "cursor-pointer hover:border-brand/50 hover:bg-subtle/40",
        t
      ),
      ...f,
      children: a ? /* @__PURE__ */ r("div", { className: "space-y-3 p-5", children: [
        /* @__PURE__ */ e(Lt, { className: "h-4 w-1/3" }),
        /* @__PURE__ */ e(Lt, { className: "h-3 w-full" }),
        /* @__PURE__ */ e(Lt, { className: "h-3 w-4/5" })
      ] }) : i
    }
  );
}
function Ii({ className: t, ...n }) {
  return /* @__PURE__ */ e("div", { className: x("flex items-start justify-between gap-3 p-5 pb-3", t), ...n });
}
function Mi({ className: t, ...n }) {
  return /* @__PURE__ */ e("h3", { className: x("tk-heading-balance text-sm font-bold text-fg", t), ...n });
}
function $i({ className: t, ...n }) {
  return /* @__PURE__ */ e("p", { className: x("mt-1 text-xs text-fg-muted", t), ...n });
}
function Li({ className: t, ...n }) {
  return /* @__PURE__ */ e("div", { className: x("p-5 pt-0", t), ...n });
}
function Bi({ className: t, ...n }) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: x("flex items-center justify-end gap-2 border-t border-line px-5 py-3.5", t),
      ...n
    }
  );
}
function fo({
  items: t,
  defaultActiveKeys: n = [],
  accordion: s = !1,
  className: a
}) {
  const i = fe(), [f, d] = D(
    () => s ? n.slice(0, 1) : n
  ), u = (m, l) => {
    d((p) => l ? s ? [m] : p.includes(m) ? p : [...p, m] : p.filter((o) => o !== m));
  };
  return /* @__PURE__ */ e("div", { className: x("divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface", a), children: t.map((m) => {
    const l = f.includes(m.key);
    return /* @__PURE__ */ r(
      "details",
      {
        name: s ? i : void 0,
        open: l,
        onToggle: (p) => u(m.key, p.currentTarget.open),
        className: "tk-collapse-item",
        children: [
          /* @__PURE__ */ r("summary", { className: "flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-semibold text-fg transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e(
                et,
                {
                  size: 15,
                  "aria-hidden": "true",
                  className: "tk-collapse-chevron shrink-0 text-fg-muted transition-transform duration-200"
                }
              ),
              /* @__PURE__ */ e("span", { children: m.title })
            ] }),
            m.extra && /* @__PURE__ */ e("span", { className: "shrink-0", onClick: (p) => p.stopPropagation(), children: m.extra })
          ] }),
          /* @__PURE__ */ e("div", { className: "border-t border-line/60 px-4 py-3 pl-9 text-xs leading-relaxed text-fg-secondary", children: m.content })
        ]
      },
      m.key
    );
  }) });
}
function bo({
  data: t,
  checkable: n = !1,
  searchable: s = !1,
  searchPlaceholder: a = "搜索目录节点...",
  defaultExpandedKeys: i = [],
  selectedKey: f,
  onSelect: d,
  checkedKeys: u,
  onCheck: m,
  className: l
}) {
  const [p, o] = D(i), [v, y] = D(f), [b, h] = D(u ?? []), [g, c] = D(""), w = g.trim().toLowerCase(), N = (S) => {
    if (!w) return S;
    const I = [];
    for (const C of S) {
      const $ = C.children ? N(C.children) : [];
      (String(C.title ?? "").toLowerCase().includes(w) || $.length > 0) && I.push({ ...C, children: $.length > 0 ? $ : C.children });
    }
    return I;
  }, k = N(t), A = f ?? v, L = u ?? b, j = (S) => o((I) => I.includes(S) ? I.filter((C) => C !== S) : [...I, S]), T = (S) => {
    const I = L.includes(S) ? L.filter((C) => C !== S) : [...L, S];
    u === void 0 && h(I), m == null || m(I);
  }, O = (S, I = 0) => /* @__PURE__ */ e(
    "ul",
    {
      role: I === 0 ? "tree" : "group",
      className: x(I > 0 && "ml-3.5 border-l border-line pl-2.5", "space-y-0.5"),
      children: S.map((C) => {
        var M;
        const $ = !!((M = C.children) != null && M.length), R = !!w || p.includes(C.key), E = A === C.key;
        return /* @__PURE__ */ r("li", { children: [
          /* @__PURE__ */ r(
            "div",
            {
              role: "treeitem",
              tabIndex: 0,
              "aria-selected": E,
              "aria-expanded": $ ? R : void 0,
              onClick: () => {
                f === void 0 && y(C.key), d == null || d(C);
              },
              onKeyDown: (z) => {
                z.key === "Enter" || z.key === " " ? (z.preventDefault(), f === void 0 && y(C.key), d == null || d(C)) : ($ && z.key === "ArrowRight" && !R || $ && z.key === "ArrowLeft" && R) && (z.preventDefault(), j(C.key));
              },
              className: x(
                "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                E ? "bg-brand-soft/75 font-semibold text-brand-text dark:bg-brand/20" : "text-fg-secondary hover:bg-muted hover:text-fg"
              ),
              children: [
                $ ? /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": R ? "收起" : "展开",
                    onClick: (z) => {
                      z.stopPropagation(), j(C.key);
                    },
                    className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-black/5 hover:text-fg dark:hover:bg-white/10",
                    children: /* @__PURE__ */ e(
                      et,
                      {
                        size: 13,
                        className: x("transition-transform duration-150", R && "rotate-90")
                      }
                    )
                  }
                ) : /* @__PURE__ */ e("span", { className: "inline-block h-5 w-5 shrink-0" }),
                n && /* @__PURE__ */ e("span", { onClick: (z) => z.stopPropagation(), className: "inline-flex items-center", children: /* @__PURE__ */ e(
                  Nt,
                  {
                    size: "sm",
                    checked: L.includes(C.key),
                    onChange: () => T(C.key)
                  }
                ) }),
                /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 text-fg-muted", children: C.icon ?? ($ ? R ? /* @__PURE__ */ e(Mn, { size: 15 }) : /* @__PURE__ */ e($n, { size: 15 }) : /* @__PURE__ */ e(In, { size: 14 })) }),
                /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: C.title }),
                C.extra && /* @__PURE__ */ e(
                  "span",
                  {
                    onClick: (z) => z.stopPropagation(),
                    className: "ml-auto inline-flex shrink-0 items-center opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100",
                    children: C.extra
                  }
                )
              ]
            }
          ),
          $ && R && O(C.children, I + 1)
        ] }, C.key);
      })
    }
  );
  return /* @__PURE__ */ r("div", { className: x("select-none space-y-2", l), children: [
    s && /* @__PURE__ */ r("div", { className: "flex h-8 items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 text-xs shadow-tk-inset focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15", children: [
      /* @__PURE__ */ e(yt, { size: 13, className: "shrink-0 text-fg-muted" }),
      /* @__PURE__ */ e(
        "input",
        {
          value: g,
          onChange: (S) => c(S.target.value),
          placeholder: a,
          className: "w-full min-w-0 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
        }
      ),
      g && /* @__PURE__ */ e("button", { type: "button", onClick: () => c(""), "aria-label": "清空过滤", className: "text-fg-muted hover:text-fg", children: /* @__PURE__ */ e(de, { size: 12 }) })
    ] }),
    k.length === 0 ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-xs text-fg-muted", children: "无匹配目录节点" }) : O(k)
  ] });
}
function mo({
  multiple: t = !1,
  accept: n,
  maxSizeMB: s,
  maxCount: a,
  disabled: i = !1,
  listType: f = "text",
  hint: d = "支持拖拽或点击选择文件",
  onChange: u,
  onError: m,
  className: l
}) {
  const p = G(null), [o, v] = D([]), [y, b] = D(!1), [h, g] = D(null), c = G(o);
  c.current = o, V(() => () => {
    c.current.forEach((A) => {
      A.isBlobUrl && A.previewUrl && URL.revokeObjectURL(A.previewUrl);
    });
  }, []);
  const w = (A) => {
    if (i || !A || A.length === 0) return;
    g(null);
    const j = Array.from(A).filter((O) => {
      if (s && O.size > s * 1024 * 1024) {
        const S = `${O.name} 超过最大限制 ${s}MB`;
        return g(S), m == null || m(S), !1;
      }
      return !0;
    });
    if (j.length === 0) return;
    const T = j.map((O) => {
      const S = O.type.startsWith("image/");
      return {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: O.name,
        size: O.size,
        previewUrl: S ? URL.createObjectURL(O) : void 0,
        isBlobUrl: S
      };
    });
    v((O) => {
      if (!t) {
        O.forEach((C) => C.isBlobUrl && C.previewUrl && URL.revokeObjectURL(C.previewUrl));
        const I = T.slice(0, 1);
        return u == null || u(I), I;
      }
      let S = [...O, ...T];
      if (a && S.length > a) {
        const I = `最多上传 ${a} 个文件`;
        g(I), m == null || m(I), S = S.slice(0, a);
      }
      return u == null || u(S), S;
    });
  }, N = (A) => {
    v((L) => {
      const j = L.find((O) => O.uid === A);
      j != null && j.isBlobUrl && j.previewUrl && URL.revokeObjectURL(j.previewUrl);
      const T = L.filter((O) => O.uid !== A);
      return u == null || u(T), T;
    });
  }, k = (A) => A < 1024 ? `${A} B` : A < 1024 * 1024 ? `${(A / 1024).toFixed(1)} KB` : `${(A / 1024 / 1024).toFixed(1)} MB`;
  return /* @__PURE__ */ r("div", { className: x("flex flex-col gap-3", l), children: [
    /* @__PURE__ */ r(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => {
          var A;
          return !i && ((A = p.current) == null ? void 0 : A.click());
        },
        onKeyDown: (A) => {
          var L;
          i || (A.key === "Enter" || A.key === " ") && (A.preventDefault(), (L = p.current) == null || L.click());
        },
        onDragOver: (A) => {
          i || (A.preventDefault(), b(!0));
        },
        onDragLeave: () => b(!1),
        onDrop: (A) => {
          i || (A.preventDefault(), b(!1), w(A.dataTransfer.files));
        },
        className: x(
          "flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-5 text-center transition-all",
          i ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          y ? "border-brand bg-brand-soft/60 dark:bg-brand/15" : "border-line-strong bg-subtle/60 hover:border-brand/70 hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand shadow-tk-xs", children: /* @__PURE__ */ e(zs, { size: 19 }) }),
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: "点击或拖拽文件到此区域上传" }),
          /* @__PURE__ */ e("div", { className: "text-xs text-fg-muted", children: d }),
          (s || a) && /* @__PURE__ */ r("div", { className: "font-mono text-[11px] text-fg-dim", children: [
            s ? `单文件 ≤ ${s}MB` : "",
            s && a ? " · " : "",
            a ? `最多 ${a} 个` : ""
          ] }),
          /* @__PURE__ */ e(
            "input",
            {
              ref: p,
              type: "file",
              hidden: !0,
              disabled: i,
              multiple: t,
              accept: n,
              onChange: (A) => {
                w(A.target.files), A.target.value = "";
              }
            }
          )
        ]
      }
    ),
    h && /* @__PURE__ */ e("p", { className: "text-xs font-medium text-red-600 dark:text-red-400", children: h }),
    o.length > 0 && /* @__PURE__ */ e("div", { className: x(f === "picture" ? "grid grid-cols-3 gap-2.5 sm:grid-cols-4" : "space-y-1.5"), children: o.map(
      (A) => f === "picture" && A.previewUrl ? /* @__PURE__ */ r(
        "div",
        {
          className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
          children: [
            /* @__PURE__ */ e("img", { src: A.previewUrl, alt: A.name, className: "h-full w-full object-cover" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${A.name}`,
                onClick: () => N(A.uid),
                className: "absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/65 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100",
                children: /* @__PURE__ */ e(Wt, { size: 12 })
              }
            )
          ]
        },
        A.uid
      ) : /* @__PURE__ */ r(
        "div",
        {
          className: "flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs",
          children: [
            /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e(In, { size: 14, className: "shrink-0 text-fg-muted" }),
              /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg", children: A.name }),
              /* @__PURE__ */ e("span", { className: "shrink-0 tabular-nums text-fg-dim", children: k(A.size) })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${A.name}`,
                onClick: () => N(A.uid),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400",
                children: /* @__PURE__ */ e(Wt, { size: 13 })
              }
            )
          ]
        },
        A.uid
      )
    ) })
  ] });
}
const Zn = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm"
};
function Qt({
  name: t,
  src: n,
  size: s,
  status: a,
  className: i
}) {
  const f = ce(), d = s ?? f.size;
  return /* @__PURE__ */ r(
    "span",
    {
      className: x(
        "relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-surface bg-brand font-bold text-brand-foreground select-none",
        Zn[d],
        i
      ),
      children: [
        n ? /* @__PURE__ */ e("img", { src: n, alt: t, className: "h-full w-full rounded-full object-cover" }) : /* @__PURE__ */ e("span", { children: t.slice(0, 1).toUpperCase() }),
        a && /* @__PURE__ */ e(
          "span",
          {
            "aria-label": a,
            className: x(
              "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface",
              a === "online" ? "bg-emerald-500" : a === "busy" ? "bg-amber-500" : "bg-slate-400"
            )
          }
        )
      ]
    }
  );
}
function po({
  people: t,
  max: n = 4,
  size: s
}) {
  const a = ce(), i = s ?? a.size, f = t.slice(0, n), d = t.length - f.length;
  return /* @__PURE__ */ r("div", { className: "flex items-center -space-x-2", children: [
    f.map((u) => /* @__PURE__ */ e(Qt, { name: u.name, src: u.src, size: i }, u.name)),
    d > 0 && /* @__PURE__ */ r(
      "span",
      {
        className: x(
          "inline-flex items-center justify-center rounded-full border-2 border-surface bg-muted font-bold text-fg-secondary",
          Zn[i]
        ),
        children: [
          "+",
          d
        ]
      }
    )
  ] });
}
function _i({
  label: t,
  value: n,
  prefix: s,
  suffix: a,
  delta: i,
  deltaTone: f = "success",
  icon: d,
  sparkline: u,
  className: m
}) {
  const l = (() => {
    if (!u || u.length < 2) return null;
    const o = 88, v = 32, y = Math.min(...u), h = Math.max(...u) - y || 1, c = u.map((N, k) => {
      const A = k / (u.length - 1) * o, L = v - 4 - (N - y) / h * (v - 8);
      return [A, L];
    }).map(([N, k], A) => `${A === 0 ? "M" : "L"}${N.toFixed(1)},${k.toFixed(1)}`).join(" "), w = `${c} L${o},${v} L0,${v} Z`;
    return { line: c, area: w, w: o, h: v };
  })(), p = f === "danger" ? "text-red-500" : f === "neutral" ? "text-fg-muted" : "text-brand";
  return /* @__PURE__ */ r("div", { className: x("tk-surface rounded-xl p-4 transition-colors", m), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-xs font-semibold text-fg-muted", children: [
      /* @__PURE__ */ e("span", { children: t }),
      d && /* @__PURE__ */ e("span", { className: "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft/80 text-brand dark:bg-brand/15", children: d })
    ] }),
    /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ r("div", { className: "flex items-baseline gap-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-fg", children: [
        s && /* @__PURE__ */ e("span", { className: "text-sm font-semibold text-fg-muted", children: s }),
        /* @__PURE__ */ e("span", { children: n }),
        a && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: a })
      ] }),
      l && /* @__PURE__ */ r(
        "svg",
        {
          width: l.w,
          height: l.h,
          viewBox: `0 0 ${l.w} ${l.h}`,
          className: x("shrink-0 overflow-visible", p),
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e("path", { d: l.area, fill: "currentColor", fillOpacity: 0.12 }),
            /* @__PURE__ */ e("path", { d: l.line, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" })
          ]
        }
      )
    ] }),
    i && /* @__PURE__ */ e(
      "div",
      {
        className: x(
          "mt-1.5 text-xs font-semibold",
          f === "success" ? "text-emerald-600 dark:text-emerald-400" : f === "danger" ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: i
      }
    )
  ] });
}
const Oi = {
  brand: "rgb(var(--tkui-brand))",
  success: "rgb(16 185 129)",
  warning: "rgb(245 158 11)",
  danger: "rgb(239 68 68)"
};
function Xn({
  value: t,
  label: n,
  tone: s = "brand",
  size: a,
  variant: i = "line",
  striped: f = !1,
  indeterminate: d = !1,
  ariaLabel: u,
  className: m
}) {
  const l = ce(), p = a ?? l.size, o = fe(), v = Math.min(100, Math.max(0, t)), y = Oi[s];
  if (i === "circle") {
    const h = p === "sm" ? 56 : p === "lg" ? 96 : 74, g = p === "sm" ? 5 : p === "lg" ? 7 : 6;
    return /* @__PURE__ */ r("div", { className: x("inline-flex flex-col items-center gap-1.5", m), children: [
      /* @__PURE__ */ r(
        "div",
        {
          className: "relative inline-flex items-center justify-center",
          style: { width: h, height: h },
          children: [
            /* @__PURE__ */ e(
              "progress",
              {
                value: d ? void 0 : v,
                max: 100,
                "aria-labelledby": n !== void 0 ? o : void 0,
                "aria-label": n === void 0 ? u ?? "进度" : void 0,
                className: "tk-progress-ring h-full w-full",
                style: {
                  "--tk-progress-val": d ? 25 : v,
                  "--tk-ring-thickness": `${g}px`,
                  "--tk-ring-fill": y
                }
              }
            ),
            !d && /* @__PURE__ */ r(
              "span",
              {
                "aria-hidden": "true",
                className: "pointer-events-none absolute font-mono text-xs font-bold tabular-nums text-fg",
                children: [
                  v,
                  "%"
                ]
              }
            )
          ]
        }
      ),
      n !== void 0 && /* @__PURE__ */ e("span", { id: o, className: "text-xs font-medium text-fg-muted", children: n })
    ] });
  }
  const b = p === "sm" ? "h-1.5" : p === "lg" ? "h-3" : "h-2";
  return /* @__PURE__ */ r("div", { className: x("flex flex-col gap-1.5", m), children: [
    n !== void 0 && /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ e("span", { id: o, className: "font-medium text-fg-secondary", children: n }),
      !d && /* @__PURE__ */ r("span", { "aria-hidden": "true", className: "font-mono font-semibold tabular-nums text-fg-muted", children: [
        v,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e(
      "progress",
      {
        value: d ? void 0 : v,
        max: 100,
        "aria-labelledby": n !== void 0 ? o : void 0,
        "aria-label": n === void 0 ? u ?? "进度" : void 0,
        style: { "--tk-prog-fill": y },
        className: x(
          "tk-progress-bar block w-full",
          b,
          f && "tk-progress-bar-striped"
        )
      }
    )
  ] });
}
function Lt({
  className: t
}) {
  return /* @__PURE__ */ e("div", { className: x("tk-skeleton-shimmer animate-tk-shimmer rounded-lg", t) });
}
function ho({
  icon: t,
  title: n,
  description: s,
  action: a,
  className: i
}) {
  return /* @__PURE__ */ r("div", { className: x("flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-subtle/40 px-6 py-10 text-center", i), children: [
    t && /* @__PURE__ */ e("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-fg-muted", children: t }),
    /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: n }),
    s && /* @__PURE__ */ e("p", { className: "mt-1 max-w-sm text-xs leading-relaxed text-fg-muted", children: s }),
    a && /* @__PURE__ */ e("div", { className: "mt-4", children: a })
  ] });
}
const Ri = {
  neutral: {
    box: "border-line bg-subtle text-fg",
    icon: /* @__PURE__ */ e(lr, { size: 16, className: "text-fg-muted" })
  },
  brand: {
    box: "border-brand-border bg-brand-soft/60 text-brand-text dark:border-brand/35 dark:bg-brand/15",
    icon: /* @__PURE__ */ e(lr, { size: 16, className: "text-brand-text" })
  },
  info: {
    box: "border-sky-200 bg-sky-50/80 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200",
    icon: /* @__PURE__ */ e(lr, { size: 16, className: "text-sky-600 dark:text-sky-400" })
  },
  success: {
    box: "border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200",
    icon: /* @__PURE__ */ e(Zt, { size: 16, className: "text-emerald-600 dark:text-emerald-400" })
  },
  warning: {
    box: "border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200",
    icon: /* @__PURE__ */ e(js, { size: 16, className: "text-amber-600 dark:text-amber-400" })
  },
  danger: {
    box: "border-red-200 bg-red-50/80 text-red-900 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200",
    icon: /* @__PURE__ */ e(Fr, { size: 16, className: "text-red-600 dark:text-red-400" })
  }
};
function Pi({
  tone: t = "info",
  title: n,
  description: s,
  action: a,
  closable: i = !1,
  onClose: f,
  banner: d = !1,
  className: u
}) {
  const [m, l] = D(!1);
  if (m) return null;
  const p = Ri[t];
  return /* @__PURE__ */ r(
    "div",
    {
      role: "alert",
      className: x(
        "flex items-start gap-3 border px-4 py-3",
        d ? "rounded-none border-x-0" : "rounded-xl",
        p.box,
        u
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "mt-0.5 shrink-0", children: p.icon }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold leading-snug", children: n }),
          s && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs leading-relaxed opacity-85", children: s })
        ] }),
        a && /* @__PURE__ */ e("div", { className: "shrink-0", children: a }),
        i && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "关闭提示",
            onClick: () => {
              l(!0), f == null || f();
            },
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10",
            children: /* @__PURE__ */ e(de, { size: 14 })
          }
        )
      ]
    }
  );
}
function Fi({
  title: t,
  extra: n,
  items: s,
  columns: a = 2,
  bordered: i = !0,
  className: f
}) {
  return /* @__PURE__ */ r("div", { className: x("tk-container w-full", f), children: [
    (t || n) && /* @__PURE__ */ r("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
      t && /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: t }),
      n
    ] }),
    /* @__PURE__ */ e(
      "dl",
      {
        "data-cols": a,
        className: x(
          "tk-desc-grid grid",
          a === 1 && "grid-cols-1",
          i ? "overflow-hidden rounded-xl border border-line bg-surface" : "gap-x-6 gap-y-4"
        ),
        children: s.map((d) => i ? /* @__PURE__ */ r(
          "div",
          {
            "data-span": d.span && d.span > 1 ? d.span : void 0,
            className: "flex border-b border-r border-line last:border-b-0",
            children: [
              /* @__PURE__ */ e("dt", { className: "w-[120px] shrink-0 bg-subtle/80 px-3.5 py-2.5 text-xs font-semibold text-fg-muted", children: d.label }),
              /* @__PURE__ */ e("dd", { className: "min-w-0 flex-1 px-3.5 py-2.5 text-[13px] font-medium text-fg", children: d.value })
            ]
          },
          d.key
        ) : /* @__PURE__ */ r(
          "div",
          {
            "data-span": d.span && d.span > 1 ? d.span : void 0,
            className: "min-w-0",
            children: [
              /* @__PURE__ */ e("dt", { className: "text-xs font-medium text-fg-muted", children: d.label }),
              /* @__PURE__ */ e("dd", { className: "mt-1 text-[13px] font-semibold text-fg", children: d.value })
            ]
          },
          d.key
        ))
      }
    )
  ] });
}
const Ui = {
  neutral: "border-line-strong bg-surface text-fg-muted",
  brand: "border-brand bg-brand-soft text-brand dark:bg-brand/20",
  success: "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400",
  danger: "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
  info: "border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400"
};
function Hi({
  items: t,
  className: n
}) {
  return /* @__PURE__ */ e("ol", { className: x("relative flex flex-col", n), children: t.map((s, a) => {
    const i = a === t.length - 1, f = s.tone ?? "brand";
    return /* @__PURE__ */ r("li", { className: "flex gap-3.5", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: x(
              "relative mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              Ui[f]
            ),
            children: [
              s.active && /* @__PURE__ */ e("span", { className: "absolute inset-0 animate-ping rounded-full bg-brand/35" }),
              s.icon ?? /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-current" })
            ]
          }
        ),
        !i && /* @__PURE__ */ e("span", { className: "my-1 w-[2px] flex-1 min-h-[24px] rounded-full bg-line" })
      ] }),
      /* @__PURE__ */ r("div", { className: x("min-w-0 flex-1", !i && "pb-5"), children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: s.title }),
          s.time && /* @__PURE__ */ e("time", { className: "font-mono text-[11px] tabular-nums text-fg-dim", children: s.time })
        ] }),
        s.description && /* @__PURE__ */ e("p", { className: "mt-1 text-xs leading-relaxed text-fg-muted", children: s.description }),
        s.extra && /* @__PURE__ */ e("div", { className: "mt-2", children: s.extra })
      ] })
    ] }, s.id);
  }) });
}
const Ki = {
  success: {
    ring: "bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
    icon: /* @__PURE__ */ e(Zt, { size: 28 })
  },
  error: {
    ring: "bg-red-500/12 text-red-600 ring-red-500/20 dark:text-red-400",
    icon: /* @__PURE__ */ e(Hr, { size: 28 })
  },
  warning: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(Ur, { size: 28 })
  },
  info: {
    ring: "bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400",
    icon: /* @__PURE__ */ e(lr, { size: 28 })
  },
  403: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(Es, { size: 28 })
  },
  404: {
    ring: "bg-muted text-fg-muted ring-line",
    icon: /* @__PURE__ */ e("span", { className: "font-mono text-lg font-extrabold", children: "404" })
  },
  credits: {
    ring: "bg-brand/12 text-brand ring-brand/25",
    icon: /* @__PURE__ */ e(Le, { size: 28 })
  }
};
function Wi({
  status: t = "success",
  title: n,
  subtitle: s,
  icon: a,
  extra: i,
  children: f,
  className: d
}) {
  const u = Ki[t];
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "tk-surface flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center",
        d
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-8",
              u.ring
            ),
            children: a ?? u.icon
          }
        ),
        /* @__PURE__ */ e("h3", { className: "tk-heading-balance text-base font-bold tracking-tight text-fg", children: n }),
        s && /* @__PURE__ */ e("p", { className: "mt-1.5 max-w-md text-xs leading-relaxed text-fg-muted", children: s }),
        i && /* @__PURE__ */ e("div", { className: "mt-5 flex flex-wrap items-center justify-center gap-2.5", children: i }),
        f && /* @__PURE__ */ e("div", { className: "mt-6 w-full max-w-lg rounded-xl border border-line bg-subtle/70 p-4 text-left text-xs text-fg-secondary", children: f })
      ]
    }
  );
}
const Gi = {
  brand: "bg-brand text-brand-foreground",
  info: "bg-sky-600 text-white",
  warning: "bg-amber-500 text-slate-950",
  danger: "bg-red-600 text-white",
  success: "bg-emerald-600 text-white"
};
function xo({
  tone: t = "brand",
  icon: n,
  children: s,
  action: a,
  closable: i = !0,
  onClose: f,
  className: d
}) {
  const [u, m] = D(!1);
  return u ? null : /* @__PURE__ */ r(
    "div",
    {
      role: "status",
      className: x(
        "flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium",
        Gi[t],
        d
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
          n && /* @__PURE__ */ e("span", { className: "shrink-0 opacity-90", children: n }),
          /* @__PURE__ */ e("span", { className: "truncate", children: s })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2", children: [
          a,
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭公告",
              onClick: () => {
                m(!0), f == null || f();
              },
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md opacity-85 transition hover:bg-black/15 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75",
              children: /* @__PURE__ */ e(de, { size: 13 })
            }
          )
        ] })
      ]
    }
  );
}
function go({
  open: t,
  onClose: n,
  images: s,
  initialIndex: a = 0
}) {
  const [i, f] = D(a), [d, u] = D(1), [m, l] = D(0), [p, o] = D(!1), v = t && s.length > 0, { dialogRef: y, mounted: b } = Xt({
    open: v,
    onClose: n,
    closeOnBackdrop: !1,
    closeOnEsc: !0,
    fullViewport: !0
  });
  if (V(() => {
    v && (f(a), u(1), l(0), o(!1));
  }, [a, v]), V(() => {
    if (!v || s.length <= 1) return;
    const g = (c) => {
      c.key === "ArrowLeft" ? (f((w) => (w - 1 + s.length) % s.length), u(1), l(0)) : c.key === "ArrowRight" && (f((w) => (w + 1) % s.length), u(1), l(0));
    };
    return document.addEventListener("keydown", g), () => document.removeEventListener("keydown", g);
  }, [s.length, v]), !b || s.length === 0) return null;
  const h = s[i] ?? s[0];
  return /* @__PURE__ */ r(
    "dialog",
    {
      ref: y,
      "aria-label": h.alt ?? "图片预览",
      "data-dialog-variant": "lightbox",
      onClick: (g) => {
        g.target === g.currentTarget && n();
      },
      className: "tk-dialog items-center justify-center bg-slate-950/85 p-6 backdrop-blur-md",
      children: [
        /* @__PURE__ */ r("div", { className: "fixed right-5 top-5 z-20 flex items-center gap-2", children: [
          /* @__PURE__ */ r("span", { className: "rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white/90", children: [
            i + 1,
            " / ",
            s.length
          ] }),
          /* @__PURE__ */ e(
            Ve,
            {
              label: "关闭预览",
              variant: "secondary",
              size: "sm",
              autoFocus: !0,
              onClick: n,
              className: "border-white/15 bg-white/10 text-white hover:bg-white/20",
              children: /* @__PURE__ */ e(de, { size: 15 })
            }
          )
        ] }),
        s.length > 1 && /* @__PURE__ */ r(oe, { children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "上一张",
              onClick: () => {
                f((g) => (g - 1 + s.length) % s.length), u(1), l(0);
              },
              className: "fixed left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(Or, { size: 20 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "下一张",
              onClick: () => {
                f((g) => (g + 1) % s.length), u(1), l(0);
              },
              className: "fixed right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(et, { size: 20 })
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "flex items-center justify-center",
              p ? "h-[76dvh] w-[84vw]" : "max-h-[78dvh] max-w-[88vw]"
            ),
            children: /* @__PURE__ */ e(
              "img",
              {
                src: h.src,
                alt: h.alt ?? "图片预览",
                onLoad: (g) => {
                  const c = g.currentTarget;
                  (c.clientWidth === 0 || c.clientHeight === 0) && o(!0);
                },
                style: { transform: `scale(${d}) rotate(${m}deg)` },
                className: x(
                  "rounded-xl object-contain transition-transform duration-200",
                  p ? "h-full w-full" : "max-h-[76dvh] max-w-[84vw] shadow-2xl"
                )
              },
              h.src
            )
          }
        ),
        h.caption && /* @__PURE__ */ e("div", { className: "mt-3 text-xs font-medium text-white/80", children: h.caption }),
        /* @__PURE__ */ r("div", { className: "fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-900/90 px-3 py-1.5 text-white shadow-xl backdrop-blur", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "缩小",
              onClick: () => u((g) => Math.max(0.5, Number((g - 0.25).toFixed(2)))),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(As, { size: 15 })
            }
          ),
          /* @__PURE__ */ r("span", { className: "w-12 text-center font-mono text-xs tabular-nums", children: [
            Math.round(d * 100),
            "%"
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "放大",
              onClick: () => u((g) => Math.min(3, Number((g + 0.25).toFixed(2)))),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(Cs, { size: 15 })
            }
          ),
          /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-white/20" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "旋转 90 度",
              onClick: () => l((g) => g + 90),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(Ss, { size: 15 })
            }
          )
        ] })
      ]
    }
  );
}
const qi = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-[1060px]"
};
function yr({
  open: t,
  onOpenChange: n,
  title: s,
  description: a,
  headerExtra: i,
  hideHeader: f = !1,
  size: d = "md",
  tone: u = "default",
  closeOnBackdrop: m = !0,
  closeOnEsc: l = !0,
  mobileSheet: p = !0,
  footer: o,
  children: v,
  className: y,
  bodyClassName: b,
  testId: h
}) {
  const g = fe(), c = fe(), { isCompact: w } = vr(), N = p && w, { dialogRef: k, mounted: A, closedbyAttr: L } = Xt({
    open: t,
    onClose: () => n(!1),
    closeOnBackdrop: m,
    closeOnEsc: l
  });
  return A ? /* @__PURE__ */ r(
    "dialog",
    {
      ref: k,
      closedby: L,
      "aria-labelledby": !f && s ? g : void 0,
      "aria-describedby": !f && a ? c : void 0,
      "aria-label": f || !s ? "对话框" : void 0,
      "data-testid": h,
      "data-dialog-variant": N ? "sheet" : "modal",
      "data-presentation": N ? "sheet" : "dialog",
      className: x(
        "tk-dialog overflow-hidden border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        N ? "w-full rounded-t-[22px] rounded-b-none border-b-0" : x("w-[calc(100vw-2rem)] rounded-2xl", qi[d]),
        y
      ),
      children: [
        N && /* @__PURE__ */ e("div", { className: "flex shrink-0 justify-center pt-2.5 pb-1", children: /* @__PURE__ */ e("span", { className: "h-1 w-9 rounded-full bg-line-strong" }) }),
        !f && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-start gap-3", children: [
            u !== "default" && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                className: x(
                  "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  u === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                ),
                children: /* @__PURE__ */ e(Ur, { size: 16 })
              }
            ),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("h2", { id: g, className: "tk-heading-balance text-base font-bold text-fg", children: s }),
              a && /* @__PURE__ */ e("p", { id: c, className: "mt-1 text-xs text-fg-muted", children: a })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2", children: [
            i,
            /* @__PURE__ */ e(Ve, { label: "关闭对话框", size: "sm", onClick: () => n(!1), children: /* @__PURE__ */ e(de, { size: 16 }) })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "min-h-0 flex-1 max-h-[78dvh] overflow-y-auto px-5 py-5 tk-scrollbar tk-scrollbar-stable",
              b
            ),
            children: v
          }
        ),
        o && /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5",
              N && "pb-[max(0.85rem,env(safe-area-inset-bottom))]"
            ),
            children: o
          }
        )
      ]
    }
  ) : null;
}
function vo({
  open: t = !0,
  title: n,
  message: s,
  confirmLabel: a = "确认",
  cancelLabel: i = "取消",
  danger: f = !1,
  onConfirm: d,
  onClose: u,
  testId: m
}) {
  const [l, p] = D(!1);
  return /* @__PURE__ */ e(
    yr,
    {
      open: t,
      onOpenChange: (v) => !v && !l && u(),
      closeOnBackdrop: !l,
      closeOnEsc: !l,
      title: n,
      size: "sm",
      tone: f ? "danger" : "default",
      testId: m,
      footer: /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(
          X,
          {
            variant: "secondary",
            size: "sm",
            autoFocus: f,
            disabled: l,
            onClick: u,
            children: i
          }
        ),
        /* @__PURE__ */ e(
          X,
          {
            variant: f ? "danger" : "primary",
            size: "sm",
            autoFocus: !f,
            loading: l,
            onClick: async () => {
              if (!l) {
                p(!0);
                try {
                  await d(), u();
                } catch {
                } finally {
                  p(!1);
                }
              }
            },
            children: a
          }
        )
      ] }),
      children: /* @__PURE__ */ e("div", { className: "text-[13px] leading-relaxed text-fg-secondary", children: s })
    }
  );
}
function yo({
  open: t = !0,
  title: n,
  label: s,
  initialValue: a = "",
  placeholder: i,
  confirmLabel: f = "确认",
  cancelLabel: d = "取消",
  maxLength: u = 60,
  onSubmit: m,
  onClose: l,
  testId: p
}) {
  const o = fe(), [v, y] = D(a), [b, h] = D(!1), g = G(null);
  V(() => {
    t && (y(a), window.setTimeout(() => {
      var w, N;
      (w = g.current) == null || w.focus(), (N = g.current) == null || N.select();
    }, 20));
  }, [a, t]);
  const c = async (w) => {
    w.preventDefault();
    const N = v.trim();
    if (!(!N || b)) {
      h(!0);
      try {
        await m(N), l();
      } catch {
      } finally {
        h(!1);
      }
    }
  };
  return /* @__PURE__ */ e(
    yr,
    {
      open: t,
      onOpenChange: (w) => !w && !b && l(),
      closeOnBackdrop: !b,
      closeOnEsc: !b,
      title: n,
      size: "sm",
      testId: p,
      footer: /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(X, { variant: "secondary", size: "sm", disabled: b, onClick: l, children: d }),
        /* @__PURE__ */ e(
          X,
          {
            variant: "primary",
            size: "sm",
            loading: b,
            disabled: !v.trim(),
            onClick: (w) => void c(w),
            children: f
          }
        )
      ] }),
      children: /* @__PURE__ */ r("form", { onSubmit: c, className: "space-y-2", children: [
        /* @__PURE__ */ e("label", { htmlFor: o, className: "block text-xs font-semibold text-fg-secondary", children: s }),
        /* @__PURE__ */ e(
          "input",
          {
            id: o,
            ref: g,
            type: "text",
            autoFocus: !0,
            value: v,
            maxLength: u,
            placeholder: i,
            onChange: (w) => y(w.target.value),
            className: "h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-[13px] text-fg shadow-tk-inset transition-colors placeholder:text-fg-dim focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
          }
        )
      ] })
    }
  );
}
const Yi = {
  sm: "w-[min(20rem,calc(100vw-24px))]",
  md: "w-[min(28rem,calc(100vw-24px))]",
  lg: "w-[min(36rem,calc(100vw-24px))]"
}, Vi = {
  sm: "w-[min(272px,84%)]",
  md: "w-[min(24rem,88%)]",
  lg: "w-[min(32rem,92%)]"
}, Zi = {
  left: "-translate-x-full",
  right: "translate-x-full",
  top: "-translate-y-full",
  bottom: "translate-y-full"
};
function Qn({
  open: t,
  onClose: n,
  onOpenChange: s,
  title: a,
  description: i,
  extra: f,
  side: d = "right",
  size: u = "md",
  maskClosable: m = !0,
  contained: l = !1,
  footer: p,
  bodyClassName: o,
  testId: v,
  children: y
}) {
  const b = fe(), h = fe(), g = G(null), c = G(null), [w, N] = D(l && t), k = G(w);
  k.current = w;
  const [A, L] = D(!1), j = Ee(() => {
    n == null || n(), s == null || s(!1);
  }, [n, s]), { dialogRef: T, mounted: O, closedbyAttr: S } = Xt({
    open: !l && t,
    onClose: j,
    closeOnBackdrop: m,
    closeOnEsc: !0
  });
  V(() => {
    var M;
    if (!l) {
      N(!1), L(!1);
      return;
    }
    if (t) {
      c.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, N(!0);
      let z = 0;
      const _ = requestAnimationFrame(() => {
        z = requestAnimationFrame(() => {
          L(!0);
          const H = g.current;
          H && !H.contains(document.activeElement) && H.focus({ preventScroll: !0 });
        });
      });
      return () => {
        cancelAnimationFrame(_), cancelAnimationFrame(z);
      };
    }
    if (!k.current) return;
    L(!1);
    const R = typeof window < "u" && ((M = window.matchMedia) == null ? void 0 : M.call(window, "(prefers-reduced-motion: reduce)").matches), E = window.setTimeout(() => {
      N(!1);
      const z = c.current;
      c.current = null, z && z.isConnected && z.focus({ preventScroll: !0 });
    }, R ? 0 : 200);
    return () => window.clearTimeout(E);
  }, [l, t]), V(() => {
    if (!l || !t) return;
    const R = (E) => {
      if (!(E.defaultPrevented || E.key !== "Escape")) {
        try {
          if (document.querySelector(":popover-open")) return;
        } catch {
        }
        E.stopPropagation(), j();
      }
    };
    return window.addEventListener("keydown", R), () => window.removeEventListener("keydown", R);
  }, [l, t, j]);
  const I = d === "top" || d === "bottom", C = u === "sm" ? "max-h-[36dvh]" : u === "lg" ? "max-h-[76dvh]" : "max-h-[54dvh]", $ = /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ r("header", { className: "flex shrink-0 items-start justify-between gap-3 border-b border-line px-5 py-4", children: [
      /* @__PURE__ */ r("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h2", { id: b, className: "tk-heading-balance text-base font-bold text-fg", children: a }),
        i && /* @__PURE__ */ e("p", { id: h, className: "mt-0.5 text-xs text-fg-muted", children: i })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        f,
        /* @__PURE__ */ e(Ve, { label: "关闭抽屉", size: "sm", onClick: j, children: /* @__PURE__ */ e(de, { size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: x("min-h-0 flex-1 overflow-y-auto px-5 py-5 tk-scrollbar tk-scrollbar-stable", o), children: y }),
    p && /* @__PURE__ */ e("footer", { className: "flex shrink-0 items-center justify-end gap-2 border-t border-line px-5 py-3.5 pb-[max(0.85rem,env(safe-area-inset-bottom))]", children: p })
  ] });
  return l ? w ? /* @__PURE__ */ r(
    "div",
    {
      "data-testid": v,
      "data-drawer-contained": "true",
      "data-dialog-variant": `drawer-${d}`,
      className: x(
        "absolute inset-0 z-40 flex overflow-hidden",
        d === "right" && "justify-end",
        d === "left" && "justify-start",
        d === "top" && "items-start",
        d === "bottom" && "items-end"
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            "aria-hidden": "true",
            onClick: () => m && j(),
            className: x(
              "absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none",
              A ? "opacity-100" : "opacity-0"
            )
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: g,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": b,
            "aria-describedby": i ? h : void 0,
            tabIndex: -1,
            className: x(
              "relative z-10 flex flex-col overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg outline-none transition-transform duration-200 ease-out motion-reduce:transition-none",
              I ? x("w-full", C) : x("h-full", Vi[u]),
              d === "right" && "border-l",
              d === "left" && "border-r",
              d === "top" && "border-b",
              d === "bottom" && "border-t",
              A ? "translate-x-0 translate-y-0" : Zi[d]
            ),
            children: $
          }
        )
      ]
    }
  ) : null : O ? /* @__PURE__ */ e(
    "dialog",
    {
      ref: T,
      closedby: S,
      "aria-labelledby": b,
      "aria-describedby": i ? h : void 0,
      "data-testid": v,
      "data-dialog-variant": `drawer-${d}`,
      className: x(
        "tk-dialog overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        I ? x("w-full", C) : x("h-[100dvh]", Yi[u]),
        d === "right" && "border-l",
        d === "left" && "border-r",
        d === "top" && "border-b",
        d === "bottom" && "border-t"
      ),
      children: $
    }
  ) : null;
}
const Xi = {
  bottom: "-top-[5px] left-1/2 -translate-x-1/2 border-l border-t",
  top: "-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r",
  right: "-left-[5px] top-1/2 -translate-y-1/2 border-b border-l",
  left: "-right-[5px] top-1/2 -translate-y-1/2 border-r border-t"
};
function wo({
  trigger: t,
  title: n,
  content: s,
  placement: a = "bottom",
  align: i = "center",
  showArrow: f = !0,
  className: d
}) {
  const [u, m] = D(!1), l = G(null), p = G(null);
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("span", { ref: l, className: "inline-flex", onClick: () => m((o) => !o), children: t }),
    /* @__PURE__ */ e(
      Te,
      {
        open: u,
        onClose: () => m(!1),
        triggerRef: l,
        floatingRef: p,
        placement: a,
        align: i,
        offset: f ? 10 : 6,
        minWidth: 240,
        estimatedHeight: 160,
        popoverMode: "auto",
        preferJsPositioning: f,
        className: x(
          "w-72 rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
          d
        ),
        children: ({ placement: o }) => /* @__PURE__ */ r(oe, { children: [
          f && /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: x(
                "pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-line bg-elevated",
                Xi[o]
              )
            }
          ),
          n && /* @__PURE__ */ e("div", { className: "mb-1.5 text-[13px] font-bold text-fg", children: n }),
          /* @__PURE__ */ e("div", { className: "text-xs leading-relaxed text-fg-secondary", children: s })
        ] })
      }
    )
  ] });
}
function Qi({
  trigger: t,
  items: n,
  align: s = "end"
}) {
  const [a, i] = D(!1), f = G(!1), d = G(null), u = G(null);
  V(() => {
    !a || !f.current || (f.current = !1, window.requestAnimationFrame(() => {
      var p;
      const l = (p = u.current) == null ? void 0 : p.querySelector(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)'
      );
      l == null || l.focus();
    }));
  }, [a]);
  const m = Ee((l = !1) => {
    i(!1), l && window.requestAnimationFrame(() => {
      var o;
      const p = ((o = d.current) == null ? void 0 : o.querySelector("button, [tabindex]")) ?? d.current;
      p == null || p.focus();
    });
  }, []);
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: d,
        className: "inline-flex",
        onClick: () => i((l) => !l),
        onKeyDown: (l) => {
          l.key === "ArrowDown" && (l.preventDefault(), f.current = !0, i(!0));
        },
        children: t
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: a,
        onClose: () => i(!1),
        triggerRef: d,
        floatingRef: u,
        placement: "bottom",
        align: s,
        minWidth: 210,
        estimatedHeight: 200,
        popoverMode: "auto",
        role: "menu",
        onKeyDown: (l) => {
          if (l.key === "Escape") {
            l.preventDefault(), l.stopPropagation(), m(!0);
            return;
          }
          if (l.key === "Tab") {
            i(!1);
            return;
          }
          lt(
            l,
            u.current,
            '[role="menuitem"], [role="menuitemcheckbox"]',
            { orientation: "vertical", loop: !0 }
          );
        },
        className: "min-w-[210px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md tk-menu-stagger",
        children: n.map((l) => {
          const p = l.checked !== void 0;
          return /* @__PURE__ */ r("div", { children: [
            l.dividerBefore && /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: p ? "menuitemcheckbox" : "menuitem",
                "aria-checked": p ? !!l.checked : void 0,
                "data-testid": l.testId,
                disabled: l.disabled,
                onClick: () => {
                  var o;
                  l.disabled || ((o = l.onSelect) == null || o.call(l), m(!1));
                },
                className: x(
                  "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors duration-150 active:scale-[0.985] focus-visible:bg-muted focus-visible:outline-none",
                  l.danger ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  l.disabled && "cursor-not-allowed opacity-45"
                ),
                children: [
                  p ? /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-brand", children: l.checked && /* @__PURE__ */ e(ke, { size: 13, strokeWidth: 2.5, className: "animate-tk-check-pop" }) }) : l.icon && /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "inline-flex shrink-0 opacity-80 transition-transform duration-150 group-hover:scale-105",
                      children: l.icon
                    }
                  ),
                  /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ e("span", { className: "block font-medium leading-tight", children: l.label }),
                    l.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-[11px] text-fg-muted", children: l.description })
                  ] }),
                  l.shortcut && /* @__PURE__ */ e(
                    "kbd",
                    {
                      "aria-hidden": "true",
                      className: "rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted",
                      children: l.shortcut
                    }
                  )
                ]
              }
            )
          ] }, l.id);
        })
      }
    )
  ] });
}
function ko({
  label: t,
  shortcut: n,
  placement: s = "top",
  children: a
}) {
  const i = fe(), [f, d] = D(!1), u = G(null), m = G(null), l = G(null), p = () => {
    u.current !== null && (window.clearTimeout(u.current), u.current = null);
  }, o = () => {
    p(), d(!0);
  }, v = () => {
    p(), u.current = window.setTimeout(() => {
      d(!1);
    }, 100);
  };
  return V(() => () => p(), []), V(() => {
    if (!f) return;
    const y = (b) => {
      b.key === "Escape" && (p(), d(!1));
    };
    return document.addEventListener("keydown", y), () => document.removeEventListener("keydown", y);
  }, [f]), /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: m,
        "aria-describedby": f ? i : void 0,
        className: "inline-flex",
        onMouseEnter: o,
        onMouseLeave: v,
        onFocus: o,
        onBlur: v,
        children: a
      }
    ),
    /* @__PURE__ */ r(
      Te,
      {
        open: f,
        onClose: () => d(!1),
        triggerRef: m,
        floatingRef: l,
        placement: s,
        align: "center",
        offset: 8,
        estimatedHeight: 32,
        popoverMode: "hint",
        id: i,
        role: "tooltip",
        onMouseEnter: p,
        onMouseLeave: v,
        className: "inline-flex max-w-xs items-center gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-tk-sm dark:bg-slate-100 dark:text-slate-900",
        children: [
          /* @__PURE__ */ e("span", { children: t }),
          n && /* @__PURE__ */ e(
            "kbd",
            {
              "aria-hidden": "true",
              className: "rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] text-white/90 dark:bg-slate-900/15 dark:text-slate-900",
              children: n
            }
          )
        ]
      }
    )
  ] });
}
function No({
  title: t,
  description: n,
  confirmText: s = "确认",
  cancelText: a = "取消",
  tone: i = "danger",
  onConfirm: f,
  onCancel: d,
  placement: u = "bottom",
  align: m = "end",
  children: l
}) {
  const p = fe(), o = fe(), [v, y] = D(!1), b = G(null), h = G(null);
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("span", { ref: b, className: "inline-flex", onClick: () => y((g) => !g), children: l }),
    /* @__PURE__ */ r(
      Te,
      {
        open: v,
        onClose: () => y(!1),
        triggerRef: b,
        floatingRef: h,
        placement: u,
        align: m,
        minWidth: 260,
        estimatedHeight: 130,
        popoverMode: "auto",
        role: "alertdialog",
        "aria-labelledby": p,
        "aria-describedby": n ? o : void 0,
        className: "w-[280px] rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                className: x(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                  i === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : i === "warning" ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-brand-soft text-brand"
                ),
                children: /* @__PURE__ */ e(Ur, { size: 13 })
              }
            ),
            /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e("div", { id: p, className: "text-[13px] font-semibold text-fg", children: t }),
              n && /* @__PURE__ */ e("p", { id: o, className: "mt-1 text-xs leading-relaxed text-fg-muted", children: n })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "mt-3 flex items-center justify-end gap-2", children: [
            /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => {
                  d == null || d(), y(!1);
                },
                children: a
              }
            ),
            /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: i === "danger" ? "danger" : "primary",
                onClick: () => {
                  f == null || f(), y(!1);
                },
                children: s
              }
            )
          ] })
        ]
      }
    )
  ] });
}
const Jn = Br(null);
function zo() {
  const t = qt(Jn);
  if (!t) throw new Error("useToast must be used within ToastProvider");
  return t;
}
const Ji = {
  neutral: "bg-slate-400",
  brand: "bg-brand",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500"
};
function el({
  items: t,
  onDismiss: n,
  onPause: s,
  onResume: a,
  suppressLiveRegion: i = !1,
  className: f
}) {
  const d = G(null), u = G(0), m = hr();
  if (ft(() => {
    var y, b, h;
    if (!m || !d.current) return;
    const o = d.current, v = t.length > u.current;
    u.current = t.length;
    try {
      t.length > 0 ? (v && o.matches(":popover-open") && ((y = o.hidePopover) == null || y.call(o)), o.matches(":popover-open") || (b = o.showPopover) == null || b.call(o)) : o.matches(":popover-open") && ((h = o.hidePopover) == null || h.call(o));
    } catch {
    }
  }, [m, t.length]), typeof document > "u") return null;
  const l = t.map((o) => /* @__PURE__ */ r(
    "div",
    {
      onMouseEnter: () => s == null ? void 0 : s(o.id),
      onMouseLeave: () => a == null ? void 0 : a(o.id),
      onFocus: () => s == null ? void 0 : s(o.id),
      onBlur: () => a == null ? void 0 : a(o.id),
      className: "pointer-events-auto flex items-start gap-2.5 rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-toast-in",
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: x("mt-1.5 h-2 w-2 shrink-0 rounded-full", Ji[o.tone ?? "brand"])
          }
        ),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: o.title }),
          o.description && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs text-fg-muted", children: o.description }),
          o.action && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                var v;
                (v = o.action) == null || v.onClick(), n(o.id);
              },
              className: "mt-1.5 inline-flex items-center rounded-md bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground transition hover:bg-brand-hover",
              children: o.action.label
            }
          )
        ] }),
        /* @__PURE__ */ e(Ve, { label: "关闭通知", size: "sm", onClick: () => n(o.id), children: /* @__PURE__ */ e(de, { size: 13 }) })
      ]
    },
    o.id
  ));
  if (m)
    return /* @__PURE__ */ e(
      "div",
      {
        ref: d,
        popover: "manual",
        role: "region",
        "aria-label": "通知",
        "aria-live": i ? void 0 : "polite",
        className: x(
          "tk-toast-region pointer-events-none flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2",
          f
        ),
        children: l
      }
    );
  const p = gr(null);
  return pr(
    /* @__PURE__ */ e(
      "div",
      {
        role: "region",
        "aria-label": "通知",
        "aria-live": i ? void 0 : "polite",
        "data-theme": p.isDark ? "dark" : "light",
        style: p.themeStyle,
        className: x(
          p.isDark && "dark",
          "pointer-events-none fixed right-4 top-14 z-[9999] flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2",
          f
        ),
        children: l
      }
    ),
    document.body
  );
}
function jo({ children: t }) {
  const [n, s] = D([]), a = G(
    /* @__PURE__ */ new Map()
  ), i = Ee((l) => {
    const p = a.current.get(l);
    p != null && p.timer && window.clearTimeout(p.timer), a.current.delete(l), s((o) => o.filter((v) => v.id !== l));
  }, []), f = Ee(
    (l, p) => {
      const o = window.setTimeout(() => i(l), p);
      a.current.set(l, { timer: o, remaining: p, startedAt: Date.now() });
    },
    [i]
  ), d = Ee((l) => {
    const p = a.current.get(l);
    if (!p || p.timer === null) return;
    window.clearTimeout(p.timer);
    const o = Date.now() - p.startedAt;
    p.timer = null, p.remaining = Math.max(400, p.remaining - o);
  }, []), u = Ee(
    (l) => {
      const p = a.current.get(l);
      !p || p.timer !== null || f(l, p.remaining);
    },
    [f]
  );
  V(() => {
    const l = a.current;
    return () => {
      for (const p of l.values())
        p.timer && window.clearTimeout(p.timer);
      l.clear();
    };
  }, []);
  const m = Ee(
    (l) => {
      const p = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      s((y) => [...y, { ...l, id: p }]);
      const o = [
        l.title,
        l.description,
        l.action ? "可用操作" : ""
      ].filter(Boolean).join("，");
      vt(o, l.tone === "danger" ? "high" : "normal");
      const v = l.duration ?? 3800;
      v > 0 && f(p, v);
    },
    [f]
  );
  return /* @__PURE__ */ r(Jn.Provider, { value: { push: m, dismiss: i }, children: [
    t,
    /* @__PURE__ */ e(
      el,
      {
        items: n,
        onDismiss: i,
        onPause: d,
        onResume: u,
        suppressLiveRegion: !0,
        className: "top-4"
      }
    )
  ] });
}
function Ao({
  open: t,
  onClose: n,
  items: s,
  placeholder: a = "搜索组件、命令或页面..."
}) {
  const i = fe(), [f, d] = D(""), [u, m] = D(0), l = G(null), p = G({}), { dialogRef: o, mounted: v, closedbyAttr: y } = Xt({
    open: t,
    onClose: n,
    closeOnBackdrop: !0,
    closeOnEsc: !0
  });
  V(() => {
    if (!t) {
      d(""), m(0);
      return;
    }
    const c = window.requestAnimationFrame(() => {
      var w;
      return (w = l.current) == null ? void 0 : w.focus();
    });
    return () => window.cancelAnimationFrame(c);
  }, [t]);
  const b = f.trim().toLowerCase(), h = b ? s.filter(
    (c) => `${c.label} ${c.description ?? ""} ${c.group ?? ""}`.toLowerCase().includes(b)
  ) : s;
  if (V(() => {
    m(0);
  }, [f]), V(() => {
    var c;
    !t || h.length === 0 || (c = p.current[u]) == null || c.scrollIntoView({ block: "nearest" });
  }, [u, h.length, t]), !v) return null;
  const g = h[u] ? `${i}-opt-${u}` : void 0;
  return /* @__PURE__ */ r(
    "dialog",
    {
      ref: o,
      closedby: y,
      "aria-label": "命令面板",
      "data-dialog-variant": "palette",
      className: "tk-dialog w-[calc(100vw-2rem)] max-w-xl overflow-hidden rounded-2xl border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
      children: [
        /* @__PURE__ */ r("div", { className: "flex h-12 items-center gap-2.5 border-b border-line px-4", children: [
          /* @__PURE__ */ e(yt, { size: 16, "aria-hidden": "true", className: "shrink-0 text-fg-dim" }),
          /* @__PURE__ */ e(
            "input",
            {
              ref: l,
              type: "search",
              role: "combobox",
              "aria-expanded": t,
              "aria-controls": i,
              "aria-autocomplete": "list",
              "aria-activedescendant": g,
              autoFocus: !0,
              value: f,
              "aria-label": "搜索命令",
              onChange: (c) => d(c.target.value),
              onKeyDown: (c) => {
                var w;
                if (!Ce(c)) {
                  if (c.key === "ArrowDown" && h.length > 0)
                    c.preventDefault(), m((N) => (N + 1) % h.length);
                  else if (c.key === "ArrowUp" && h.length > 0)
                    c.preventDefault(), m((N) => (N - 1 + h.length) % h.length);
                  else if (c.key === "Home" && h.length > 0)
                    c.preventDefault(), m(0);
                  else if (c.key === "End" && h.length > 0)
                    c.preventDefault(), m(h.length - 1);
                  else if (c.key === "Enter" && h.length > 0) {
                    c.preventDefault();
                    const N = h[u] ?? h[0];
                    (w = N == null ? void 0 : N.onSelect) == null || w.call(N), n();
                  }
                }
              },
              placeholder: a,
              className: "h-full w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ e("kbd", { className: "rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted", children: "ESC" })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            id: i,
            role: "listbox",
            "aria-label": "命令列表",
            className: "max-h-[360px] overflow-y-auto p-2 tk-scrollbar tk-scrollbar-stable",
            children: h.length === 0 ? /* @__PURE__ */ e("div", { className: "py-10 text-center text-xs text-fg-muted", children: "没有找到匹配项" }) : h.map((c, w) => /* @__PURE__ */ r(
              "button",
              {
                id: `${i}-opt-${w}`,
                ref: (N) => {
                  p.current[w] = N;
                },
                type: "button",
                role: "option",
                "aria-selected": w === u,
                onMouseEnter: () => m(w),
                onClick: () => {
                  var N;
                  (N = c.onSelect) == null || N.call(c), n();
                },
                className: x(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                  w === u ? "bg-muted text-fg" : "hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-fg-muted",
                      children: c.icon ?? /* @__PURE__ */ e(et, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ e("span", { className: "block truncate text-[13px] font-semibold text-fg", children: c.label }),
                    c.description && /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: c.description })
                  ] }),
                  c.group && /* @__PURE__ */ e("span", { className: "rounded-md bg-subtle px-2 py-0.5 text-[10px] font-medium text-fg-dim", children: c.group })
                ]
              },
              c.id
            ))
          }
        )
      ]
    }
  );
}
const es = {
  brand: "bg-brand text-brand-foreground",
  danger: "bg-red-600 text-white dark:bg-red-500",
  warning: "bg-amber-500 text-slate-950",
  success: "bg-emerald-600 text-white dark:bg-emerald-500",
  info: "bg-sky-600 text-white dark:bg-sky-500",
  neutral: "bg-muted text-fg"
};
function tl(t, n) {
  switch (t) {
    case "danger":
      return "bg-red-500/15 text-red-600 dark:bg-red-500/20 dark:text-red-300";
    case "warning":
      return "bg-amber-500/15 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300";
    case "success":
      return "bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300";
    case "info":
      return "bg-sky-500/15 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300";
    default:
      return n ? "bg-brand text-brand-foreground" : "bg-muted text-fg-muted";
  }
}
function wr(t, n = !1) {
  return t == null || t === !1 || t === "" ? null : typeof t == "number" ? n && t === 0 ? null : t > 99 ? "99+" : String(t) : t;
}
function ts(t) {
  const n = wr(t, !0);
  return typeof n == "string" || typeof n == "number" ? `（${n}）` : "";
}
function rs(t) {
  const n = [], s = /* @__PURE__ */ new Map();
  for (const a of t)
    if (a.group) {
      let i = s.get(a.group);
      i || (i = { group: a.group, items: [] }, s.set(a.group, i), n.push(i)), i.items.push(a);
    } else {
      const i = n[n.length - 1];
      i && !i.group ? i.items.push(a) : n.push({ items: [a] });
    }
  return n;
}
function rl({
  items: t,
  activeId: n,
  onChange: s,
  maxVisible: a = 5,
  onOverflowClick: i,
  overflowLabel: f = "更多",
  className: d
}) {
  const u = Math.max(2, a), m = t.filter((y) => y.showInBottomBar !== !1), l = !!i && m.length > u, p = l ? m.slice(0, u - 1) : m.slice(0, u), o = new Set(p.map((y) => y.id)), v = l && t.some((y) => !y.onClick && y.id === n && !o.has(y.id));
  return /* @__PURE__ */ r(
    "nav",
    {
      "aria-label": "底部主导航",
      "data-testid": "bottom-nav-bar",
      className: x(
        "flex shrink-0 items-center justify-around border-t border-line bg-surface/95 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-md",
        d
      ),
      children: [
        p.map((y) => {
          const b = !y.onClick && y.id === n, h = wr(y.badge, !0);
          return /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: y.disabled,
              "data-testid": y.testId,
              "aria-label": `${y.label}${ts(y.badge)}`,
              "aria-current": b ? "page" : void 0,
              onClick: () => {
                y.onClick ? y.onClick() : s(y.id);
              },
              className: x(
                "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                y.disabled && "cursor-not-allowed opacity-40"
              ),
              children: [
                /* @__PURE__ */ r(
                  "span",
                  {
                    className: x(
                      "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                      b ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-subtle group-hover:text-fg"
                    ),
                    children: [
                      y.icon,
                      h !== null && /* @__PURE__ */ e(
                        "span",
                        {
                          "aria-hidden": "true",
                          className: x(
                            "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums",
                            es[y.badgeTone ?? "brand"]
                          ),
                          children: h
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: x(
                      "max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors",
                      b ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                    ),
                    children: y.shortLabel ?? y.label
                  }
                )
              ]
            },
            y.id
          );
        }),
        l && i && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            "data-testid": "bottom-nav-more",
            "aria-label": f,
            "aria-haspopup": "dialog",
            onClick: i,
            className: "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: x(
                    "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                    v ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-subtle group-hover:text-fg"
                  ),
                  children: /* @__PURE__ */ e(Pr, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ e(
                "span",
                {
                  className: x(
                    "max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors",
                    v ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                  ),
                  children: f
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function mn({
  items: t,
  activeId: n,
  onChange: s,
  header: a,
  fab: i,
  footer: f,
  className: d
}) {
  const u = be(
    () => t.filter((l) => l.showInRail !== !1),
    [t]
  ), m = be(() => rs(u), [u]);
  return /* @__PURE__ */ r(
    "aside",
    {
      "aria-label": "导航轨",
      "data-testid": "navigation-rail",
      className: x(
        "flex w-[76px] shrink-0 flex-col items-center border-r border-line bg-surface pb-2.5",
        d
      ),
      children: [
        a && /* @__PURE__ */ e(
          "div",
          {
            "data-testid": "navigation-rail-header",
            className: "flex h-14 w-full shrink-0 items-center justify-center border-b border-line",
            children: a
          }
        ),
        i && /* @__PURE__ */ e("div", { className: "mt-3 mb-2.5 flex justify-center px-1.5", children: i }),
        /* @__PURE__ */ e("nav", { className: "flex w-full flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5 tk-scrollbar", children: m.map((l, p) => /* @__PURE__ */ r("div", { className: "flex w-full flex-col items-center gap-1", children: [
          p > 0 && /* @__PURE__ */ e("div", { className: "my-1 h-px w-8 shrink-0 bg-line", "aria-hidden": "true" }),
          l.items.map((o) => {
            const v = !o.onClick && o.id === n, y = wr(o.badge, !0);
            return /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                disabled: o.disabled,
                title: o.label,
                "data-testid": o.testId,
                "aria-label": `${o.label}${ts(o.badge)}`,
                "aria-current": v ? "page" : void 0,
                onClick: () => {
                  o.onClick ? o.onClick() : s(o.id);
                },
                className: x(
                  "group flex w-full flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  o.disabled && "cursor-not-allowed opacity-40"
                ),
                children: [
                  /* @__PURE__ */ r(
                    "span",
                    {
                      className: x(
                        "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                        v ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-muted group-hover:text-fg"
                      ),
                      children: [
                        o.icon,
                        y !== null && /* @__PURE__ */ e(
                          "span",
                          {
                            "aria-hidden": "true",
                            className: x(
                              "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums",
                              es[o.badgeTone ?? "brand"]
                            ),
                            children: y
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: x(
                        "max-w-full truncate px-0.5 text-[10.5px] leading-tight",
                        v ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                      ),
                      children: o.shortLabel ?? o.label
                    }
                  )
                ]
              },
              o.id
            );
          })
        ] }, l.group ?? `seg-${p}`)) }),
        f && /* @__PURE__ */ e(
          "div",
          {
            "data-testid": "navigation-rail-footer",
            className: "mt-2 flex w-full shrink-0 flex-col items-center border-t border-line px-1.5 pt-2",
            children: f
          }
        )
      ]
    }
  );
}
const nl = {
  auto: "max-h-[88dvh]",
  half: "h-[56dvh] max-h-[88dvh]",
  full: "h-[88dvh] max-h-[92dvh]"
}, sl = 'button, a, input, select, textarea, [role="button"]';
function al({
  open: t,
  onOpenChange: n,
  title: s,
  description: a,
  headerExtra: i,
  footer: f,
  children: d,
  height: u = "auto",
  dismissible: m = !0,
  bodyClassName: l,
  className: p,
  testId: o
}) {
  const v = fe(), y = fe(), [b, h] = D(0), [g, c] = D(!1), w = G(null), { dialogRef: N, mounted: k, closedbyAttr: A } = Xt({
    open: t,
    onClose: () => n(!1),
    closeOnBackdrop: m,
    closeOnEsc: m
  });
  if (!k) return null;
  const L = (S) => {
    if (!m || S.button !== 0 && S.pointerType === "mouse") return;
    const I = S.target;
    if (!(I != null && I.closest(sl))) {
      w.current = {
        startY: S.clientY,
        lastY: S.clientY,
        lastTime: performance.now(),
        velocity: 0
      }, c(!0);
      try {
        S.currentTarget.setPointerCapture(S.pointerId);
      } catch {
      }
    }
  }, j = (S) => {
    const I = w.current;
    if (!I) return;
    const C = performance.now(), $ = Math.max(1, C - I.lastTime);
    I.velocity = (S.clientY - I.lastY) / $, I.lastY = S.clientY, I.lastTime = C, h(Math.max(0, S.clientY - I.startY));
  }, T = (S) => {
    var M;
    const I = w.current;
    if (!I) return;
    const C = S ? Math.max(0, S.clientY - I.startY) : Math.max(0, I.lastY - I.startY), $ = ((M = N.current) == null ? void 0 : M.getBoundingClientRect().height) ?? 320, R = Math.max(88, Math.min(180, $ * 0.28)), E = C > R || C > 40 && I.velocity > 0.5;
    w.current = null, c(!1), h(0), E && n(!1);
  }, O = !!(s || a || i);
  return /* @__PURE__ */ r(
    "dialog",
    {
      ref: N,
      closedby: A,
      "aria-labelledby": s ? v : void 0,
      "aria-describedby": a ? y : void 0,
      "aria-label": s ? void 0 : "底部面板",
      "data-testid": o,
      "data-dialog-variant": "sheet",
      "data-sheet-height": u,
      style: g ? { transform: `translateY(${b}px)`, transition: "none" } : b > 0 ? { transform: `translateY(${b}px)` } : void 0,
      className: x(
        "tk-dialog w-full max-w-2xl overflow-hidden rounded-t-[22px] border-x border-t border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        nl[u],
        p
      ),
      children: [
        /* @__PURE__ */ r(
          "div",
          {
            onPointerDown: L,
            onPointerMove: j,
            onPointerUp: (S) => T(S),
            onPointerCancel: () => T(),
            className: x(
              "shrink-0 select-none",
              m && "cursor-grab touch-none active:cursor-grabbing"
            ),
            children: [
              m && /* @__PURE__ */ e("div", { className: "flex flex-col items-center pt-2.5 pb-1", children: /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "h-1 w-9 rounded-full bg-line-strong" }) }),
              O && /* @__PURE__ */ r(
                "div",
                {
                  className: x(
                    "flex items-start justify-between gap-3 border-b border-line px-4 pb-3",
                    m ? "pt-1" : "pt-4"
                  ),
                  children: [
                    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                      s && /* @__PURE__ */ e("h2", { id: v, className: "tk-heading-balance text-[15px] font-bold text-fg", children: s }),
                      a && /* @__PURE__ */ e("p", { id: y, className: "mt-0.5 text-xs text-fg-muted", children: a })
                    ] }),
                    /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                      i,
                      m && /* @__PURE__ */ e(Ve, { label: "关闭", size: "sm", onClick: () => n(!1), children: /* @__PURE__ */ e(de, { size: 16 }) })
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            className: x(
              "min-h-0 flex-1 overflow-y-auto px-4 py-4 tk-scrollbar tk-scrollbar-stable",
              !f && "pb-[max(1rem,env(safe-area-inset-bottom))]",
              l
            ),
            children: d
          }
        ),
        f && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center justify-end gap-2 border-t border-line px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]", children: f })
      ]
    }
  );
}
function Co({
  open: t,
  onOpenChange: n,
  title: s,
  description: a,
  headerExtra: i,
  size: f = "md",
  tone: d = "default",
  presentation: u = "auto",
  height: m = "auto",
  dismissible: l = !0,
  footer: p,
  children: o,
  bodyClassName: v,
  className: y,
  testId: b
}) {
  const { isCompact: h } = vr();
  return u === "sheet" || u === "auto" && h ? /* @__PURE__ */ e(
    al,
    {
      open: t,
      onOpenChange: n,
      title: s,
      description: a,
      headerExtra: i,
      height: m,
      dismissible: l,
      footer: p,
      bodyClassName: v,
      className: y,
      testId: b,
      children: o
    }
  ) : /* @__PURE__ */ e(
    yr,
    {
      open: t,
      onOpenChange: n,
      title: s,
      description: a,
      headerExtra: i,
      size: f,
      tone: d,
      mobileSheet: !1,
      closeOnBackdrop: l,
      closeOnEsc: l,
      footer: p,
      bodyClassName: v,
      className: y,
      testId: b,
      children: o
    }
  );
}
function il({
  brand: t,
  compactBrand: n,
  items: s,
  activeId: a,
  onChange: i,
  createLabel: f = "新建",
  onCreate: d,
  createLoading: u = !1,
  createDisabled: m = !1,
  createSlot: l,
  compactCreatePlacement: p = "fab",
  breakpoints: o,
  collapsible: v = !1,
  collapsed: y,
  defaultCollapsed: b = !1,
  onCollapsedChange: h,
  drawerOpen: g,
  onDrawerOpenChange: c,
  drawerScope: w = "container",
  topbarLeft: N,
  topbarRight: k,
  sidebarExtra: A,
  sidebarFooter: L,
  railFooter: j,
  forceWidthClass: T,
  children: O,
  className: S
}) {
  const I = G(null), C = gi(I, !0, o), $ = T ?? C.widthClass, [R, E] = D(!1), M = g ?? R, z = (me) => {
    g === void 0 && E(me), c == null || c(me);
  }, [_, H] = D(b), q = y ?? _, U = (me) => {
    y === void 0 && H(me), h == null || h(me);
  }, Y = $ === "expanded" && q, Q = {
    widthClass: $,
    collapsed: Y,
    closeDrawer: () => z(!1)
  }, ie = (me) => typeof me == "function" ? me(Q) : me, le = (me) => {
    i(me), z(!1);
  }, P = (me) => {
    me.disabled || (me.onClick ? me.onClick() : i(me.id), z(!1));
  }, Z = be(() => rs(s), [s]), he = u || m, ze = l ? ie(l) : d ? /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      title: f,
      "aria-label": f,
      disabled: he,
      onClick: d,
      className: "inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary",
      children: u ? /* @__PURE__ */ e(Pe, { size: 17, className: "animate-spin" }) : /* @__PURE__ */ e(We, { size: 18 })
    }
  ) : void 0, Fe = ie(A), tt = ie(L), Ge = /* @__PURE__ */ r("div", { className: "flex h-full flex-col", children: [
    (l || d) && /* @__PURE__ */ e("div", { className: "p-3", children: l ? ie(l) : /* @__PURE__ */ e(
      X,
      {
        variant: "primary",
        size: "sm",
        block: !0,
        loading: u,
        disabled: m,
        leadingIcon: /* @__PURE__ */ e(We, { size: 14 }),
        onClick: () => {
          z(!1), d == null || d();
        },
        children: f
      }
    ) }),
    /* @__PURE__ */ r("nav", { className: "flex-1 overflow-y-auto px-2.5 pb-3 tk-scrollbar", "aria-label": "主导航", children: [
      Z.map((me, Ie) => /* @__PURE__ */ r("div", { className: x(Ie > 0 && "mt-3"), children: [
        me.group && /* @__PURE__ */ e("div", { className: "mb-1 px-2.5 text-[11px] font-semibold tracking-wide text-fg-dim", children: me.group }),
        /* @__PURE__ */ e("div", { className: "space-y-0.5", children: me.items.map((Ne) => {
          const Be = !Ne.onClick && Ne.id === a, Me = wr(Ne.badge, !1);
          return /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: Ne.disabled,
              "data-testid": Ne.testId,
              "aria-current": Be ? "page" : void 0,
              onClick: () => P(Ne),
              className: x(
                "flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                Be ? "bg-brand-soft/80 font-semibold text-brand-text dark:bg-brand/20" : "text-fg-secondary hover:bg-muted hover:text-fg",
                Ne.disabled && "cursor-not-allowed opacity-45"
              ),
              children: [
                /* @__PURE__ */ r("span", { className: "flex min-w-0 items-center gap-2.5", children: [
                  /* @__PURE__ */ e("span", { className: "shrink-0 opacity-85", children: Ne.icon }),
                  /* @__PURE__ */ e("span", { className: "truncate", children: Ne.label })
                ] }),
                Me !== null && /* @__PURE__ */ e(
                  "span",
                  {
                    className: x(
                      "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none tabular-nums",
                      tl(Ne.badgeTone, Be)
                    ),
                    children: Me
                  }
                )
              ]
            },
            Ne.id
          );
        }) })
      ] }, me.group ?? `seg-${Ie}`)),
      Fe && /* @__PURE__ */ e("div", { className: "mt-3 border-t border-line pt-3", children: Fe })
    ] }),
    tt && /* @__PURE__ */ e("div", { className: "shrink-0 border-t border-line", children: tt })
  ] }), we = $ === "compact" && p === "fab" && !!d, qe = $ === "compact" && p === "topbar" && !!(l || d);
  return /* @__PURE__ */ r(
    "div",
    {
      ref: I,
      "data-width-class": $,
      "data-sidebar-collapsed": Y ? "true" : void 0,
      className: x(
        "relative flex h-full min-h-[420px] w-full overflow-hidden bg-canvas text-fg",
        S
      ),
      children: [
        $ === "expanded" && (Y ? /* @__PURE__ */ e(
          mn,
          {
            items: s,
            activeId: a,
            onChange: le,
            header: /* @__PURE__ */ e(
              Ve,
              {
                label: "展开侧栏",
                size: "sm",
                "data-testid": "adaptive-sidebar-expand",
                onClick: () => U(!1),
                children: /* @__PURE__ */ e(Ts, { size: 16 })
              }
            ),
            fab: ze,
            footer: j
          }
        ) : /* @__PURE__ */ r("aside", { className: "flex w-[240px] shrink-0 flex-col border-r border-line bg-surface", children: [
          /* @__PURE__ */ r("div", { className: "flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-3.5", children: [
            /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: t }),
            v && /* @__PURE__ */ e(
              Ve,
              {
                label: "收起侧栏",
                size: "sm",
                "data-testid": "adaptive-sidebar-collapse",
                onClick: () => U(!0),
                children: /* @__PURE__ */ e(Ds, { size: 15 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "min-h-0 flex-1", children: Ge })
        ] })),
        $ === "medium" && /* @__PURE__ */ e(
          mn,
          {
            items: s,
            activeId: a,
            onChange: le,
            header: /* @__PURE__ */ e(Ve, { label: "展开导航抽屉", size: "sm", onClick: () => z(!0), children: /* @__PURE__ */ e(rn, { size: 16 }) }),
            fab: ze,
            footer: j
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ r(
            "header",
            {
              className: x(
                "flex shrink-0 items-center justify-between gap-2 border-b border-line bg-surface",
                $ === "compact" ? "h-[52px] px-3" : "h-14 px-5"
              ),
              children: [
                /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
                  $ === "compact" && /* @__PURE__ */ e(Ve, { label: "打开导航菜单", size: "sm", onClick: () => z(!0), children: /* @__PURE__ */ e(rn, { size: 16 }) }),
                  $ === "compact" && n,
                  N
                ] }),
                /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                  qe && (l ? ie(l) : /* @__PURE__ */ e(
                    X,
                    {
                      variant: "primary",
                      size: "sm",
                      loading: u,
                      disabled: m,
                      leadingIcon: /* @__PURE__ */ e(We, { size: 14 }),
                      onClick: d,
                      children: f
                    }
                  )),
                  k
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e(
            "main",
            {
              className: x(
                "relative min-h-0 flex-1 overflow-y-auto tk-scrollbar",
                we && "pb-20"
              ),
              children: O
            }
          ),
          $ === "compact" && /* @__PURE__ */ r(oe, { children: [
            we && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: f,
                "aria-label": f,
                disabled: he,
                onClick: d,
                className: "absolute right-4 bottom-[74px] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-brand-foreground shadow-tk-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary",
                children: u ? /* @__PURE__ */ e(Pe, { size: 19, className: "animate-spin" }) : /* @__PURE__ */ e(We, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(
              rl,
              {
                items: s,
                activeId: a,
                onChange: le,
                onOverflowClick: () => z(!0)
              }
            )
          ] })
        ] }),
        $ !== "expanded" && /* @__PURE__ */ e(
          Qn,
          {
            open: M,
            onClose: () => z(!1),
            side: "left",
            size: "sm",
            contained: w === "container",
            title: t,
            bodyClassName: "p-0",
            testId: "adaptive-nav-drawer",
            children: Ge
          }
        )
      ]
    }
  );
}
function cr({ size: t = 28, className: n }) {
  const a = `tk-logo-${fe().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return /* @__PURE__ */ r(
    "svg",
    {
      className: x("shrink-0", n),
      viewBox: "0 0 128 128",
      width: t,
      height: t,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ r("linearGradient", { id: a, x1: "0", y1: "0", x2: "128", y2: "128", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ e("stop", { offset: "0", stopColor: "#7c6cff" }),
          /* @__PURE__ */ e("stop", { offset: "1", stopColor: "#4338ca" })
        ] }) }),
        /* @__PURE__ */ e("rect", { width: "128", height: "128", rx: "30", fill: `url(#${a})` }),
        /* @__PURE__ */ e("path", { d: "M28 39H78M53 39V90", fill: "none", stroke: "#fff", strokeWidth: "18", strokeLinecap: "round" }),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M92 54C95.24 68.76 95.24 68.76 110 72C95.24 75.24 95.24 75.24 92 90C88.76 75.24 88.76 75.24 74 72C88.76 68.76 88.76 68.76 92 54Z",
            fill: "#fff"
          }
        )
      ]
    }
  );
}
const ll = "https://tokeny-ai.com/membership", So = "https://tokeny-ai.com", Eo = "https://tokeny-ai.com/auth/sso", pn = 100;
function hn(t, n = "Tokeny 统一账号") {
  const s = (t ?? "").trim();
  return !s || s.toLowerCase().endsWith("@sso.tokeny.local") ? n : s;
}
function ol(t, n = pn) {
  if (typeof t != "number" || !Number.isFinite(t)) return "--";
  const s = n && n > 0 ? n : pn, a = t / s;
  return Number.isInteger(a) ? a.toLocaleString("zh-CN") : a.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
const dl = [
  { id: "lumagrid", name: "光格", nameEn: "LumaGrid", description: "AI 视觉工作流与高清图像修图台", href: "https://luma.tokeny-ai.com" },
  { id: "inkgrid", name: "墨格", nameEn: "InkGrid", description: "专业打印报表与可视化模板设计器", href: "https://ink.tokeny-ai.com" },
  { id: "phasegrid", name: "序格", nameEn: "PhaseGrid", description: "甘特图排期与 AI 项目进度管家", href: "https://phase.tokeny-ai.com" },
  { id: "diagramforge", name: "绘界", nameEn: "DiagramForge", description: "架构图、思维导图与可视化协作画布", href: "https://diagram.tokeny-ai.com" },
  { id: "taskgrid", name: "任务格", nameEn: "TaskGrid", description: "多视图敏捷任务、看板与团队协同", href: "https://task.tokeny-ai.com" }
];
function ns({
  current: t = "diagramforge",
  apps: n = dl,
  align: s = "start",
  className: a,
  onSelect: i
}) {
  const [f, d] = D(!1), u = G(null), m = G(null);
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e(
      "button",
      {
        ref: u,
        type: "button",
        title: "切换 Tokeny 产品矩阵",
        "aria-label": "切换 Tokeny 产品",
        "aria-haspopup": "menu",
        "aria-expanded": f,
        onClick: () => d((l) => !l),
        className: x(
          "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          a
        ),
        children: /* @__PURE__ */ e(Is, { size: 16 })
      }
    ),
    /* @__PURE__ */ r(
      Te,
      {
        open: f,
        onClose: () => d(!1),
        triggerRef: u,
        floatingRef: m,
        placement: "bottom",
        align: s,
        minWidth: 276,
        estimatedHeight: 280,
        popoverMode: "auto",
        role: "menu",
        "aria-label": "Tokeny 产品矩阵",
        onKeyDown: (l) => {
          lt(l, m.current, '[role="menuitem"]', {
            orientation: "vertical",
            loop: !0
          });
        },
        className: "w-[276px] rounded-2xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ e("div", { className: "px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim", children: "Tokeny 产品矩阵" }),
          /* @__PURE__ */ e("div", { className: "space-y-1", children: n.map((l) => {
            const p = l.id === t;
            return /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  i ? i(l) : !p && l.href && window.open(l.href, "_blank", "noopener,noreferrer"), d(!1);
                },
                className: x(
                  "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition focus-visible:bg-muted focus-visible:outline-none",
                  p ? "bg-brand-soft/70 text-brand-text dark:bg-brand/20" : "hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ r("span", { className: "min-w-0", children: [
                    /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 text-[13px] font-semibold text-fg", children: [
                      /* @__PURE__ */ e("span", { children: l.name }),
                      l.nameEn && /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-dim", children: l.nameEn })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] text-fg-muted", children: l.description })
                  ] }),
                  p && /* @__PURE__ */ e(ut, { size: "sm", tone: "brand", children: "当前" })
                ]
              },
              l.id
            );
          }) })
        ]
      }
    )
  ] });
}
function Gr({
  points: t,
  pointsPerCredit: n = 1,
  lowThreshold: s = 50,
  href: a,
  onClick: i,
  testId: f,
  className: d
}) {
  const u = typeof t == "number" && Number.isFinite(t), m = u ? t / (n > 0 ? n : 1) : 0, l = u && m <= s, p = u ? `${ol(t, n)} 积分` : "领取积分", o = x(
    "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
    l ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300",
    d
  );
  return a && !i ? /* @__PURE__ */ r(
    "a",
    {
      href: a,
      target: "_blank",
      rel: "noopener noreferrer",
      "data-testid": f,
      className: o,
      title: "查看或充值 Tokeny 积分",
      children: [
        /* @__PURE__ */ e(Gt, { size: 13, className: "shrink-0" }),
        /* @__PURE__ */ e("span", { children: p })
      ]
    }
  ) : /* @__PURE__ */ r("button", { type: "button", "data-testid": f, onClick: i, className: o, children: [
    /* @__PURE__ */ e(Gt, { size: 13, className: "shrink-0" }),
    /* @__PURE__ */ e("span", { children: p })
  ] });
}
function To({
  user: t,
  isGuest: n = !1,
  loginHref: s,
  membershipUrl: a = ll,
  onLogin: i,
  onOpenAdmin: f,
  onLogout: d,
  extraItems: u = [],
  testId: m = "account-menu-btn",
  className: l
}) {
  var g;
  const [p, o] = D(!1), v = G(null), y = G(null);
  if (!t || n)
    return /* @__PURE__ */ e(
      X,
      {
        variant: "primary",
        size: "sm",
        "data-testid": m,
        leadingIcon: /* @__PURE__ */ e(Ir, { size: 13 }),
        onClick: () => {
          i ? i() : s && (window.location.href = s);
        },
        className: l,
        children: "登录"
      }
    );
  const b = ((g = t.displayName) == null ? void 0 : g.trim()) || hn(t.email, "Tokeny 用户"), h = hn(t.email, "Tokeny 统一账号");
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: v,
        type: "button",
        "data-testid": m,
        "aria-haspopup": "menu",
        "aria-expanded": p,
        onClick: () => o((c) => !c),
        className: x(
          "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          l
        ),
        children: [
          /* @__PURE__ */ e(Qt, { name: b, src: t.avatarUrl ?? void 0, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
          /* @__PURE__ */ e("span", { className: "hidden max-w-[96px] truncate sm:inline", children: b }),
          /* @__PURE__ */ e(Je, { size: 13, className: x("text-fg-dim transition-transform duration-150", p && "rotate-180") })
        ]
      }
    ),
    /* @__PURE__ */ r(
      Te,
      {
        open: p,
        onClose: () => o(!1),
        triggerRef: v,
        floatingRef: y,
        placement: "bottom",
        align: "end",
        minWidth: 224,
        estimatedHeight: 220,
        popoverMode: "auto",
        role: "menu",
        "aria-label": "账号菜单",
        onKeyDown: (c) => {
          lt(c, y.current, '[role="menuitem"]', {
            orientation: "vertical",
            loop: !0
          });
        },
        className: "w-60 rounded-2xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ r("div", { className: "border-b border-line px-3 py-2.5", children: [
            /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-semibold text-fg", children: b }),
            /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[11px] text-fg-muted", children: h })
          ] }),
          /* @__PURE__ */ r("div", { className: "py-1", children: [
            u.map((c) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  o(!1), c.onClick();
                },
                className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  c.icon,
                  /* @__PURE__ */ e("span", { children: c.label })
                ]
              },
              c.key
            )),
            f && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  o(!1), f();
                },
                className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  /* @__PURE__ */ e($s, { size: 14, className: "text-fg-muted" }),
                  /* @__PURE__ */ e("span", { children: "空间与团队管理" })
                ]
              }
            ),
            a && /* @__PURE__ */ r(
              "a",
              {
                href: a,
                target: "_blank",
                rel: "noopener noreferrer",
                role: "menuitem",
                onClick: () => o(!1),
                className: "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2", children: [
                    /* @__PURE__ */ e(Ls, { size: 14, className: "text-amber-500" }),
                    /* @__PURE__ */ e("span", { children: "Tokeny 会员与积分" })
                  ] }),
                  /* @__PURE__ */ e(or, { size: 12, className: "text-fg-dim" })
                ]
              }
            )
          ] }),
          d && /* @__PURE__ */ e("div", { className: "border-t border-line pt-1", children: /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "menuitem",
              onClick: () => {
                o(!1), d();
              },
              className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-red-600 transition hover:bg-red-500/10 focus-visible:bg-red-500/10 focus-visible:outline-none dark:text-red-400",
              children: [
                /* @__PURE__ */ e(Bs, { size: 14 }),
                /* @__PURE__ */ e("span", { children: "退出登录" })
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
function Do({
  name: t,
  email: n,
  avatarSrc: s,
  onClick: a
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
      children: [
        /* @__PURE__ */ e(Qt, { name: t, src: s, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
        /* @__PURE__ */ e("span", { className: "max-w-[96px] truncate", children: t }),
        n && /* @__PURE__ */ e("span", { className: "hidden text-[11px] font-normal text-fg-dim md:inline", children: n }),
        /* @__PURE__ */ e(Je, { size: 13, className: "text-fg-dim" })
      ]
    }
  );
}
function Io({
  productName: t,
  productNameEn: n,
  currentApp: s,
  nav: a = [],
  onLogin: i,
  onPrimaryAction: f,
  primaryLabel: d = "开始使用"
}) {
  return /* @__PURE__ */ e("header", { className: "flex h-16 w-full items-center border-b border-line bg-surface/95 px-5 backdrop-blur", children: /* @__PURE__ */ r("div", { className: "mx-auto flex w-full max-w-6xl items-center justify-between gap-4", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ e(ns, { current: s }),
      /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
      /* @__PURE__ */ e(cr, { size: 26 }),
      /* @__PURE__ */ e("span", { className: "text-sm font-bold text-fg", children: t }),
      n && /* @__PURE__ */ e("span", { className: "hidden text-xs text-fg-dim sm:inline", children: n })
    ] }),
    /* @__PURE__ */ e("nav", { className: "hidden items-center gap-6 md:flex", "aria-label": "主导航", children: a.map((u, m) => /* @__PURE__ */ e(
      "a",
      {
        href: u.href,
        className: "shrink-0 whitespace-nowrap rounded text-[13px] font-medium text-fg-secondary transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
        children: u.label
      },
      `${u.href}-${m}`
    )) }),
    /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", onClick: i, children: "登录" }),
      /* @__PURE__ */ e(X, { variant: "primary", size: "sm", onClick: f, children: d })
    ] })
  ] }) });
}
function Mo({
  productName: t,
  currentApp: n,
  createLabel: s = "新建项目",
  onCreate: a,
  nav: i,
  activeNavId: f,
  onNavChange: d,
  topbarLeft: u,
  topbarRight: m,
  railFooter: l,
  children: p,
  className: o
}) {
  return /* @__PURE__ */ e(
    il,
    {
      brand: /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(ns, { current: n }),
        /* @__PURE__ */ e(cr, { size: 22 }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-bold text-fg", children: t })
      ] }),
      compactBrand: /* @__PURE__ */ e(cr, { size: 22 }),
      items: i.map((v) => ({
        id: v.id,
        label: v.label,
        icon: v.icon ?? /* @__PURE__ */ e(Le, { size: 15 }),
        badge: v.badge,
        disabled: v.disabled
      })),
      activeId: f,
      onChange: (v) => d == null ? void 0 : d(v),
      createLabel: s,
      onCreate: a,
      topbarLeft: u,
      topbarRight: m,
      sidebarFooter: l ? /* @__PURE__ */ e("div", { className: "p-3 text-xs text-fg-muted", children: l }) : void 0,
      className: x("rounded-2xl border border-line", o),
      children: /* @__PURE__ */ e("div", { className: "p-4 sm:p-5", children: p })
    }
  );
}
function $o({
  documentTitle: t,
  onBack: n,
  toolbar: s,
  aiOpen: a = !1,
  onToggleAi: i,
  aiPanel: f,
  points: d,
  userName: u = "林一",
  statusLeft: m,
  statusRight: l,
  canvasDark: p = !1,
  children: o,
  className: v
}) {
  return /* @__PURE__ */ r("div", { className: x("flex min-h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas text-fg", v), children: [
    /* @__PURE__ */ r("header", { className: "flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-3", children: [
      /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", leadingIcon: /* @__PURE__ */ e(Ms, { size: 14 }), onClick: n, children: "工作台" }),
        /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: t })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        s,
        i && /* @__PURE__ */ e(
          X,
          {
            variant: a ? "soft" : "secondary",
            size: "sm",
            leadingIcon: /* @__PURE__ */ e(Le, { size: 13 }),
            onClick: i,
            children: "AI 助手"
          }
        ),
        d !== void 0 && /* @__PURE__ */ r(oe, { children: [
          /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-line" }),
          /* @__PURE__ */ e(Gr, { points: d })
        ] }),
        /* @__PURE__ */ e(Ve, { label: u, size: "sm", className: "rounded-full", children: /* @__PURE__ */ e(Qt, { name: u, size: "sm", className: "h-7 w-7 border-0" }) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex min-h-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: x(
            "relative flex-1 overflow-auto p-4 tk-scrollbar",
            p ? "bg-[#181b22] text-slate-100" : "bg-canvas"
          ),
          children: o
        }
      ),
      a && f && /* @__PURE__ */ e("aside", { className: "w-[380px] shrink-0 overflow-hidden border-l border-line bg-surface", children: f })
    ] }),
    /* @__PURE__ */ r("footer", { className: "flex h-7 shrink-0 items-center justify-between border-t border-line bg-surface px-3 text-[11px] text-fg-muted", children: [
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: m }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: l })
    ] })
  ] });
}
const qr = Br(null);
let cl = 1;
function Lo({
  children: t,
  initialContexts: n = [],
  onActionSettled: s
}) {
  const [a, i] = D(() => {
    const C = {};
    for (const $ of n) C[$.id] = $;
    return C;
  }), [f, d] = D({}), u = G({});
  u.current = f;
  const [m, l] = D([]), p = G([]);
  p.current = m;
  const [o, v] = D([]), y = G([]);
  y.current = o;
  const b = G(s);
  b.current = s;
  const h = Ee((C) => (i(($) => ({ ...$, [C.id]: C })), () => {
    i(($) => {
      if (!(C.id in $)) return $;
      const R = { ...$ };
      return delete R[C.id], R;
    });
  }), []), g = Ee((C) => (d(($) => ({ ...$, [C.name]: C })), () => {
    d(($) => {
      if ($[C.name] !== C) return $;
      const R = { ...$ };
      return delete R[C.name], R;
    });
  }), []), c = Ee(async (C) => {
    var R, E, M;
    const $ = u.current[C.actionName];
    if (!$) {
      const z = {
        ...C,
        status: "error",
        errorMessage: `未找到已注册动作：${C.actionName}`
      };
      return l((_) => _.filter((H) => H.id !== C.id)), v((_) => [z, ..._].slice(0, 12)), (R = b.current) == null || R.call(b, z), z;
    }
    l(
      (z) => z.map((_) => _.id === C.id ? { ..._, status: "running" } : _)
    );
    try {
      const z = await $.handler(C.args), _ = {
        ...C,
        status: "applied",
        resultSummary: (z == null ? void 0 : z.summary) ?? `已执行「${$.title}」`,
        undo: z == null ? void 0 : z.undo
      };
      return l((H) => H.filter((q) => q.id !== C.id)), v((H) => [_, ...H].slice(0, 12)), (E = b.current) == null || E.call(b, _), _;
    } catch (z) {
      const _ = {
        ...C,
        status: "error",
        errorMessage: z instanceof Error ? z.message : String(z)
      };
      return l((H) => H.filter((q) => q.id !== C.id)), v((H) => [_, ...H].slice(0, 12)), (M = b.current) == null || M.call(b, _), _;
    }
  }, []), w = Ee(
    async (C, $ = {}, R) => {
      const E = u.current[C];
      if (!E) return null;
      const M = {
        id: `ai-act-${cl++}`,
        actionName: E.name,
        title: E.title,
        description: (R == null ? void 0 : R.description) ?? E.description,
        args: $,
        createdAt: Date.now(),
        status: "pending"
      };
      return E.requiresApproval && !(R != null && R.bypassApproval) ? (l((z) => [...z, M]), M) : c(M);
    },
    [c]
  ), N = Ee(
    async (C) => {
      const $ = p.current.find((R) => R.id === C);
      !$ || $.status === "running" || await c($);
    },
    [c]
  ), k = Ee((C) => {
    var E;
    const $ = p.current.find((M) => M.id === C);
    if (!$) return;
    l((M) => M.filter((z) => z.id !== C));
    const R = { ...$, status: "rejected" };
    v((M) => [R, ...M].slice(0, 12)), (E = b.current) == null || E.call(b, R);
  }, []), A = Ee(async () => {
    const C = [...p.current];
    for (const $ of C)
      $.status === "pending" && await c($);
  }, [c]), L = Ee(() => {
    var R;
    const C = [...p.current];
    if (C.length === 0) return;
    l([]);
    const $ = C.map((E) => ({ ...E, status: "rejected" }));
    v((E) => [...$, ...E].slice(0, 12));
    for (const E of $) (R = b.current) == null || R.call(b, E);
  }, []), j = Ee(async (C) => {
    const $ = y.current.find((R) => R.id === C);
    $ != null && $.undo && (await $.undo(), v(
      (R) => R.map(
        (E) => E.id === C ? { ...E, undo: void 0, resultSummary: `${E.resultSummary ?? E.title}（已撤回）` } : E
      )
    ));
  }, []), T = be(
    () => Object.values(a).sort(
      (C, $) => ($.priority ?? 0) - (C.priority ?? 0) || C.id.localeCompare($.id)
    ),
    [a]
  ), O = be(() => Object.values(f), [f]), S = Ee(() => Object.values(u.current).map((C) => ({
    name: C.name,
    title: C.title,
    description: C.description,
    inputSchema: C.parameters ?? { type: "object", properties: {} },
    requiresApproval: !!C.requiresApproval
  })), []), I = be(
    () => ({
      contexts: T,
      actions: O,
      pendingActions: m,
      recentExecutions: o,
      registerContext: h,
      registerAction: g,
      invokeAction: w,
      approveAction: N,
      rejectAction: k,
      approveAll: A,
      rejectAll: L,
      undoExecution: j,
      getToolDefinitions: S
    }),
    [
      T,
      O,
      m,
      o,
      h,
      g,
      w,
      N,
      k,
      A,
      L,
      j,
      S
    ]
  );
  return /* @__PURE__ */ e(qr.Provider, { value: I, children: t });
}
function Jt() {
  return qt(qr);
}
function Bo() {
  const t = qt(qr);
  if (!t)
    throw new Error("useAiWorkspace must be used within an <AiWorkspaceProvider>.");
  return t;
}
function ss(t) {
  if (t === void 0) return "";
  if (t === null || typeof t != "object") return String(t);
  try {
    return JSON.stringify(t);
  } catch {
    return "non-serializable";
  }
}
function _o(t, n = !0) {
  const s = Jt(), a = s == null ? void 0 : s.registerContext, i = t == null ? void 0 : t.id, f = t == null ? void 0 : t.label, d = (t == null ? void 0 : t.value) ?? "", u = t == null ? void 0 : t.data, m = t == null ? void 0 : t.priority, l = G(u);
  l.current = u;
  const p = ss(u);
  V(() => {
    if (!(!a || !n || !i || !f))
      return a({ id: i, label: f, value: d, data: l.current, priority: m });
  }, [a, n, i, f, d, p, m]);
}
function Oo(t, n = !0) {
  const s = Jt(), a = s == null ? void 0 : s.registerAction, i = G(t.handler);
  i.current = t.handler;
  const f = G(t.parameters);
  f.current = t.parameters;
  const { name: d, title: u, description: m, parameters: l, requiresApproval: p } = t, o = ss(l);
  V(() => {
    if (!(!a || !n))
      return a({
        name: d,
        title: u,
        description: m,
        parameters: f.current,
        requiresApproval: p,
        handler: (v) => i.current(v)
      });
  }, [a, n, d, u, m, o, p]);
}
function Ro({
  title: t = "Tokeny AI",
  sessions: n,
  activeSessionId: s,
  streaming: a = !1,
  docked: i = !0,
  hideDockToggle: f,
  showSettings: d = !1,
  settingsOpen: u = !1,
  needsSetup: m = !1,
  onSwitchSession: l,
  onCreateSession: p,
  onRenameSession: o,
  onDeleteSession: v,
  onClearMessages: y,
  onToggleDock: b,
  onToggleSettings: h,
  onClose: g,
  className: c
}) {
  const { isCompact: w } = vr(), [N, k] = D(!1), [A, L] = D(null), [j, T] = D(""), O = G(null), S = !!b && !(f ?? w), I = () => {
    k(!1), L(null);
  }, C = n.find((E) => E.id === s) ?? n[0], $ = (E) => {
    const M = j.trim();
    M && o && o(E, M), L(null);
  }, R = "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40";
  return /* @__PURE__ */ r(
    "div",
    {
      ref: O,
      className: x(
        "relative flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3",
        c
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-1.5", children: [
          /* @__PURE__ */ r("span", { className: "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-white", children: [
            /* @__PURE__ */ e(Le, { className: "h-3.5 w-3.5" }),
            a && /* @__PURE__ */ r("span", { className: "absolute -right-0.5 -top-0.5 flex h-2 w-2", children: [
              /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" }),
              /* @__PURE__ */ e("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })
            ] })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              "data-testid": "agent-active-session-trigger",
              "aria-haspopup": "listbox",
              "aria-expanded": N,
              onClick: () => k((E) => !E),
              className: "flex min-w-0 items-center gap-1 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: (C == null ? void 0 : C.title) || t }),
                /* @__PURE__ */ e(
                  Je,
                  {
                    className: x(
                      "h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform",
                      N && "rotate-180"
                    )
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-0.5", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "data-testid": "agent-new-session-btn",
              title: "新建对话",
              "aria-label": "新建对话",
              disabled: a,
              onClick: () => {
                k(!1), p();
              },
              className: R,
              children: /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" })
            }
          ),
          y && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: "清空当前对话",
              "aria-label": "清空当前对话",
              disabled: a,
              onClick: y,
              className: R,
              children: /* @__PURE__ */ e(Ln, { className: "h-3.5 w-3.5" })
            }
          ),
          d && h && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              title: "模型与 API Key 设置",
              "aria-label": "模型设置",
              onClick: h,
              className: x(
                R,
                "relative",
                u && "bg-brand-soft text-brand"
              ),
              children: [
                /* @__PURE__ */ e(_s, { className: "h-3.5 w-3.5" }),
                m && /* @__PURE__ */ e("span", { className: "absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" })
              ]
            }
          ),
          S && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: i ? "切换为浮窗" : "停靠到右侧",
              "aria-label": i ? "切换为浮窗" : "停靠到右侧",
              onClick: b,
              className: R,
              children: i ? /* @__PURE__ */ e(Os, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Rs, { className: "h-3.5 w-3.5" })
            }
          ),
          g && /* @__PURE__ */ e("button", { type: "button", title: "关闭面板", "aria-label": "关闭面板", onClick: g, className: R, children: /* @__PURE__ */ e(de, { className: "h-3.5 w-3.5" }) })
        ] }),
        /* @__PURE__ */ r(
          Te,
          {
            open: N,
            onClose: I,
            triggerRef: O,
            placement: "bottom",
            align: "start",
            offset: 4,
            matchWidth: !0,
            minWidth: 240,
            estimatedHeight: 260,
            popoverMode: "auto",
            className: "rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-2 py-1 text-[10.5px] font-semibold text-fg-muted", children: [
                /* @__PURE__ */ r("span", { children: [
                  "历史会话（",
                  n.length,
                  "）"
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      I(), p();
                    },
                    className: "text-brand hover:underline",
                    children: "+ 新建"
                  }
                )
              ] }),
              /* @__PURE__ */ e("div", { className: "max-h-56 space-y-0.5 overflow-y-auto tk-scrollbar", children: n.map((E) => {
                const M = E.id === s, z = A === E.id;
                return /* @__PURE__ */ r(
                  "div",
                  {
                    onClick: () => {
                      z || (l(E.id), I());
                    },
                    className: x(
                      "group flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors",
                      M ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
                    ),
                    children: [
                      /* @__PURE__ */ e(Ps, { className: "h-3.5 w-3.5 shrink-0 opacity-70" }),
                      /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: z ? /* @__PURE__ */ e(
                        "input",
                        {
                          autoFocus: !0,
                          "aria-label": "编辑会话名称",
                          value: j,
                          onClick: (_) => _.stopPropagation(),
                          onChange: (_) => T(_.target.value),
                          onBlur: () => $(E.id),
                          onKeyDown: (_) => {
                            Ce(_) || (_.key === "Enter" && $(E.id), _.key === "Escape" && L(null));
                          },
                          className: "h-6 w-full rounded border border-brand bg-surface px-1.5 text-[12px] text-fg outline-none"
                        }
                      ) : /* @__PURE__ */ r(oe, { children: [
                        /* @__PURE__ */ e("div", { className: "truncate font-medium", children: E.title }),
                        E.updatedAt && /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-[10.5px] text-fg-muted", children: [
                          /* @__PURE__ */ e(br, { className: "h-2.5 w-2.5" }),
                          /* @__PURE__ */ e("span", { children: E.updatedAt })
                        ] })
                      ] }) }),
                      !z && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100", children: [
                        o && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "重命名会话",
                            onClick: (_) => {
                              _.stopPropagation(), L(E.id), T(E.title);
                            },
                            className: "inline-flex h-6 w-6 items-center justify-center rounded hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                            children: /* @__PURE__ */ e(Dn, { className: "h-3 w-3" })
                          }
                        ),
                        v && n.length > 1 && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "删除会话",
                            onClick: (_) => {
                              _.stopPropagation(), v(E.id);
                            },
                            className: "inline-flex h-6 w-6 items-center justify-center rounded text-red-600 hover:bg-red-500/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:text-red-400",
                            children: /* @__PURE__ */ e(Wt, { className: "h-3 w-3" })
                          }
                        )
                      ] })
                    ]
                  },
                  E.id
                );
              }) })
            ]
          }
        )
      ]
    }
  );
}
const ul = {
  add: { label: "新增", cls: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" },
  update: { label: "调整", cls: "bg-brand-soft text-brand" },
  delete: { label: "删除", cls: "bg-red-500/12 text-red-600 dark:text-red-400" },
  link: { label: "依赖", cls: "bg-sky-500/12 text-sky-600 dark:text-sky-400" },
  milestone: { label: "里程碑", cls: "bg-amber-500/12 text-amber-600 dark:text-amber-400" }
};
function fl({
  title: t = "AI 变更提案",
  baseRevision: n,
  impactSummary: s,
  changes: a,
  status: i,
  busy: f = null,
  onApply: d,
  onReject: u,
  onRegenerate: m,
  className: l
}) {
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "space-y-2.5 rounded-2xl border p-3.5 text-[12px] transition-colors",
        i === "pending" ? "border-brand/35 bg-brand-soft/25" : "border-line bg-subtle/50",
        l
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 font-semibold text-fg", children: [
            /* @__PURE__ */ e(Fs, { className: "h-3.5 w-3.5 text-brand" }),
            /* @__PURE__ */ e("span", { children: t })
          ] }),
          n && /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] text-fg-muted", children: n })
        ] }),
        s && /* @__PURE__ */ e("p", { className: "text-[12px] leading-relaxed text-fg-secondary", children: s }),
        /* @__PURE__ */ e("ul", { className: "max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-line bg-surface p-2.5", children: a.map((p, o) => {
          const v = ul[p.op];
          return /* @__PURE__ */ r("li", { className: "flex items-start gap-2 leading-snug text-fg", children: [
            /* @__PURE__ */ e("span", { className: x("mt-px shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold", v.cls), children: v.label }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 break-words text-fg-secondary", children: p.summary })
          ] }, `${p.op}-${o}`);
        }) }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-0.5", children: [
          i === "pending" && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-muted", children: "确认后将原子写入当前文档" }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
              u && /* @__PURE__ */ e(X, { size: "sm", variant: "secondary", loading: f === "reject", disabled: f !== null, onClick: u, children: "放弃" }),
              d && /* @__PURE__ */ e(X, { size: "sm", variant: "primary", loading: f === "apply", disabled: f !== null, onClick: d, children: "应用变更" })
            ] })
          ] }),
          i === "applied" && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400", children: [
            /* @__PURE__ */ e(Zt, { className: "h-3.5 w-3.5" }),
            "已应用到当前工作区"
          ] }),
          i === "rejected" && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-medium text-fg-muted", children: [
            /* @__PURE__ */ e(Hr, { className: "h-3.5 w-3.5" }),
            "已放弃此提案"
          ] }),
          i === "expired" && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11.5px] font-medium text-amber-600 dark:text-amber-400", children: "文档版本已变更，该提案已过期" }),
            m && /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: "soft",
                leadingIcon: /* @__PURE__ */ e(mr, { className: "h-3 w-3" }),
                onClick: m,
                children: "基于最新版重算"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const bl = [
  { value: "openai", label: "OpenAI 兼容接口" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "anthropic", label: "Anthropic Claude" },
  { value: "ollama", label: "本地 Ollama" }
];
function Po({
  value: t,
  onSave: n,
  onTestConnection: s,
  onClose: a,
  providerOptions: i = bl,
  className: f
}) {
  const [d, u] = D(t), [m, l] = D(!1), [p, o] = D(!1), [v, y] = D(!1), [b, h] = D("idle"), g = async () => {
    if (!(!s || v)) {
      y(!0), h("idle");
      try {
        const w = await s(d);
        h(w ? "ok" : "fail");
      } catch {
        h("fail");
      } finally {
        y(!1);
      }
    }
  };
  return /* @__PURE__ */ r(
    "form",
    {
      onSubmit: async (w) => {
        if (w.preventDefault(), !p) {
          o(!0);
          try {
            await n(d);
          } finally {
            o(!1);
          }
        }
      },
      className: x(
        "space-y-3.5 rounded-xl border border-line bg-surface p-4",
        f
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 border-b border-line pb-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Bn, { className: "h-4 w-4 text-brand" }),
            /* @__PURE__ */ e("span", { className: "text-[13.5px] font-semibold text-fg", children: "自定义模型配置 (BYOK)" })
          ] }),
          a && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭设置",
              onClick: a,
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(de, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-2.5", children: [
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "模型服务商" }),
            /* @__PURE__ */ e(
              Bt,
              {
                value: d.provider,
                onValueChange: (w) => w && u((N) => ({ ...N, provider: w })),
                options: i,
                size: "sm"
              }
            )
          ] }),
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "API Base URL" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "url",
                value: d.baseUrl,
                onChange: (w) => u((N) => ({ ...N, baseUrl: w.target.value })),
                placeholder: "https://api.openai.com/v1",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "API Key（仅保存在本地环境）" }),
            /* @__PURE__ */ r("div", { className: "relative", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: m ? "text" : "password",
                  autoComplete: "off",
                  spellCheck: !1,
                  value: d.apiKey,
                  onChange: (w) => u((N) => ({ ...N, apiKey: w.target.value })),
                  placeholder: "sk-...",
                  className: "h-8 w-full rounded-lg border border-line bg-canvas pl-2.5 pr-8 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": m ? "隐藏 API Key" : "显示 API Key",
                  "aria-pressed": m,
                  onClick: () => l((w) => !w),
                  className: "absolute right-1 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  children: m ? /* @__PURE__ */ e(fr, { className: "h-3.5 w-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ e(Vt, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "默认模型名称" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                value: d.model,
                onChange: (w) => u((N) => ({ ...N, model: w.target.value })),
                placeholder: "gpt-4o-mini / deepseek-chat / qwen2.5",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] })
        ] }),
        b !== "idle" && /* @__PURE__ */ r(
          "div",
          {
            className: x(
              "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px]",
              b === "ok" ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" : "bg-red-500/12 text-red-600 dark:text-red-400"
            ),
            children: [
              b === "ok" ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Hr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ e("span", { children: b === "ok" ? "接口连通性测试通过" : "连接失败，请核对 Base URL 或 Key" })
            ]
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          s ? /* @__PURE__ */ e(
            X,
            {
              type: "button",
              size: "sm",
              variant: "secondary",
              loading: v,
              onClick: () => void g(),
              children: "测试连通性"
            }
          ) : /* @__PURE__ */ e("span", {}),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
            a && /* @__PURE__ */ e(X, { type: "button", size: "sm", variant: "ghost", onClick: a, children: "取消" }),
            /* @__PURE__ */ e(X, { type: "submit", size: "sm", variant: "primary", loading: p, children: "保存配置" })
          ] })
        ] })
      ]
    }
  );
}
const ml = {
  sm: {
    shell: "h-8 rounded-[9px] p-[3px] pl-2.5 gap-1.5",
    icon: "h-3.5 w-3.5",
    input: "text-xs",
    button: "h-[24px] rounded-[6px] px-2.5 text-[11.5px] gap-1",
    clear: "h-5 w-5"
  },
  md: {
    shell: "h-9 rounded-[10px] p-[3px] pl-3 gap-2",
    icon: "h-4 w-4",
    input: "text-[13px]",
    button: "h-[28px] rounded-[7px] px-3 text-xs gap-1.5",
    clear: "h-5 w-5"
  },
  lg: {
    shell: "h-[42px] rounded-xl p-[4px] pl-3.5 gap-2",
    icon: "h-4 w-4",
    input: "text-sm",
    button: "h-[32px] rounded-[8px] px-3.5 text-[13px] gap-1.5",
    clear: "h-6 w-6"
  }
};
function Fo({
  value: t,
  defaultValue: n = "",
  onChange: s,
  onSubmit: a,
  placeholder: i = "一句话描述需求，回车由 AI 生成...",
  actionLabel: f = "AI 生成",
  leadingIcon: d,
  size: u,
  loading: m = !1,
  disabled: l = !1,
  clearable: p = !0,
  inputRef: o,
  testId: v,
  inputTestId: y,
  submitTestId: b,
  className: h
}) {
  const g = ce(), c = u ?? g.size, w = ml[c], [N, k] = D(n), A = t !== void 0 ? t : N, L = (T) => {
    t === void 0 && k(T), s == null || s(T);
  };
  return /* @__PURE__ */ r(
    "form",
    {
      "data-testid": v,
      onSubmit: (T) => {
        T.preventDefault(), !(l || m) && (a == null || a(A));
      },
      className: x(
        "group flex w-full min-w-0 max-w-full items-center overflow-hidden border border-brand-border/80 bg-subtle shadow-tk-inset transition-all duration-150",
        "hover:border-brand/60 focus-within:border-brand focus-within:bg-surface focus-within:ring-[3px] focus-within:ring-brand/15",
        l && "cursor-not-allowed opacity-60",
        w.shell,
        h
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-brand", children: d ?? /* @__PURE__ */ e(Le, { className: w.icon }) }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: o,
            type: "text",
            "aria-label": i,
            "data-testid": y,
            value: A,
            disabled: l || m,
            onChange: (T) => L(T.target.value),
            placeholder: i,
            className: x(
              "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
              w.input
            )
          }
        ),
        p && A.length > 0 && !l && !m && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空输入",
            onClick: () => L(""),
            className: x(
              "inline-flex shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              w.clear
            ),
            children: /* @__PURE__ */ e(de, { className: "h-3 w-3" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "submit",
            "data-testid": b,
            disabled: l || m,
            className: x(
              "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold text-brand-foreground transition-colors tk-btn-primary",
              "disabled:cursor-not-allowed disabled:opacity-55",
              w.button
            ),
            children: m ? /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ e("span", { children: f })
          }
        )
      ]
    }
  );
}
function xn(t) {
  return typeof t != "number" || Number.isNaN(t) || t < 0 ? null : t < 1e3 ? `${Math.round(t)}ms` : `${(t / 1e3).toFixed(1)}s`;
}
function pl({
  title: t,
  status: n = "done",
  steps: s,
  durationMs: a,
  defaultOpen: i = !1,
  className: f,
  testId: d
}) {
  const [u, m] = D(i || n === "thinking"), l = fe();
  V(() => {
    n === "thinking" && m(!0);
  }, [n]);
  const p = s.filter((y) => y.status === "done").length, o = t ?? (n === "thinking" ? "AI 正在推理与调用工具..." : n === "error" ? "执行过程中出现异常" : `已完成 ${p}/${s.length} 个步骤`), v = xn(a);
  return /* @__PURE__ */ r(
    "section",
    {
      "data-slot": "ai-thought-chain",
      "data-state": u ? "open" : "closed",
      "data-status": n,
      "data-testid": d,
      className: x(
        "overflow-hidden rounded-xl border border-line bg-surface text-fg",
        f
      ),
      children: [
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            "aria-expanded": u,
            "aria-controls": l,
            onClick: () => m((y) => !y),
            className: "flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-subtle/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35",
            children: [
              /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: x(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                      n === "thinking" ? "bg-brand-soft text-brand-text dark:bg-brand/20" : n === "error" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    ),
                    children: n === "thinking" ? /* @__PURE__ */ e(Pe, { size: 13, className: "animate-spin" }) : n === "error" ? /* @__PURE__ */ e(Fr, { size: 13 }) : /* @__PURE__ */ e(Hs, { size: 13 })
                  }
                ),
                /* @__PURE__ */ e("span", { className: "truncate text-xs font-semibold text-fg", children: o }),
                /* @__PURE__ */ r("span", { className: "shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-fg-muted tabular-nums", children: [
                  p,
                  "/",
                  s.length
                ] })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2 text-[11px] text-fg-muted", children: [
                v && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-mono tabular-nums", children: [
                  /* @__PURE__ */ e(br, { size: 11 }),
                  v
                ] }),
                /* @__PURE__ */ e(
                  Je,
                  {
                    size: 14,
                    className: x("transition-transform duration-200", u && "rotate-180")
                  }
                )
              ] })
            ]
          }
        ),
        u && /* @__PURE__ */ e(
          "div",
          {
            id: l,
            "data-slot": "ai-thought-chain-body",
            className: "border-t border-line bg-subtle/40 px-3.5 py-2.5",
            children: /* @__PURE__ */ e("ol", { className: "space-y-2", children: s.map((y, b) => {
              const h = xn(y.durationMs), g = b === s.length - 1;
              return /* @__PURE__ */ r(
                "li",
                {
                  "data-slot": "ai-thought-step",
                  "data-status": y.status,
                  className: "relative flex gap-2.5",
                  children: [
                    !g && /* @__PURE__ */ e(
                      "span",
                      {
                        "aria-hidden": "true",
                        className: "absolute left-[9px] top-5 bottom-[-10px] w-px bg-line"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "span",
                      {
                        "aria-hidden": "true",
                        className: x(
                          "relative z-10 mt-0.5 inline-flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border bg-surface",
                          y.status === "done" && "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
                          y.status === "running" && "border-brand/50 text-brand-text",
                          y.status === "error" && "border-red-500/40 text-red-600 dark:text-red-400",
                          y.status === "pending" && "border-line text-fg-dim"
                        ),
                        children: y.status === "done" ? /* @__PURE__ */ e(ke, { size: 10, strokeWidth: 3 }) : y.status === "running" ? /* @__PURE__ */ e(Pe, { size: 10, className: "animate-spin" }) : y.status === "error" ? /* @__PURE__ */ e(de, { size: 10, strokeWidth: 3 }) : y.kind === "tool" ? /* @__PURE__ */ e(Ks, { size: 9 }) : /* @__PURE__ */ e("span", { className: "h-1.5 w-1.5 rounded-full bg-fg-dim" })
                      }
                    ),
                    /* @__PURE__ */ r("div", { className: "min-w-0 flex-1 pb-0.5", children: [
                      /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: x(
                              "truncate text-xs font-medium",
                              y.status === "pending" ? "text-fg-muted" : "text-fg"
                            ),
                            children: y.title
                          }
                        ),
                        h && /* @__PURE__ */ e("span", { className: "shrink-0 font-mono text-[10px] text-fg-dim tabular-nums", children: h })
                      ] }),
                      y.detail && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11px] leading-relaxed text-fg-muted", children: y.detail }),
                      y.payload && /* @__PURE__ */ e("pre", { className: "mt-1.5 overflow-x-auto rounded-lg border border-line bg-canvas px-2.5 py-1.5 font-mono text-[10.5px] leading-relaxed text-fg-secondary tk-scrollbar", children: y.payload })
                    ] })
                  ]
                },
                y.id
              );
            }) })
          }
        )
      ]
    }
  );
}
function Uo({
  active: t,
  label: n = "AI 建议",
  previousSummary: s,
  onAccept: a,
  onReject: i,
  acceptLabel: f = "采纳",
  rejectLabel: d = "撤回",
  children: u,
  className: m,
  testId: l
}) {
  return t ? /* @__PURE__ */ r(
    "div",
    {
      "data-slot": "ai-draft-highlight",
      "data-state": "ai-draft",
      "data-testid": l,
      className: x(
        "rounded-xl border border-dashed border-brand/60 bg-brand-soft/25 p-2.5 transition-colors dark:border-brand/55 dark:bg-brand/10",
        m
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "mb-2 flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-1.5", children: [
            /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text dark:bg-brand/25", children: [
              /* @__PURE__ */ e(Le, { size: 10 }),
              n
            ] }),
            s && /* @__PURE__ */ e("span", { className: "truncate text-[11px] text-fg-muted line-through", children: s })
          ] }),
          (a || i) && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1", children: [
            i && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                "data-slot": "ai-draft-reject",
                onClick: i,
                className: "inline-flex h-6 items-center gap-1 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                children: [
                  /* @__PURE__ */ e(zt, { size: 10 }),
                  d
                ]
              }
            ),
            a && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                "data-slot": "ai-draft-accept",
                onClick: a,
                className: "inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 tk-btn-primary",
                children: [
                  /* @__PURE__ */ e(ke, { size: 11 }),
                  f
                ]
              }
            )
          ] })
        ] }),
        u
      ]
    }
  ) : /* @__PURE__ */ e("div", { "data-slot": "ai-draft-highlight", "data-state": "confirmed", "data-testid": l, className: m, children: u });
}
const hl = {
  sm: "h-8 text-xs",
  md: "h-9 text-[13px]",
  lg: "h-[42px] text-sm"
};
function Ho({
  value: t,
  onChange: n,
  suggestion: s,
  onAcceptSuggestion: a,
  onSubmit: i,
  onAiTrigger: f,
  aiLabel: d = "AI 补全",
  placeholder: u = "输入自然语言筛选条件或描述，按 Tab 采纳建议...",
  loading: m = !1,
  disabled: l = !1,
  size: p,
  className: o,
  testId: v
}) {
  const y = ce(), b = p ?? y.size, [h, g] = D(null), c = s && h !== s ? s : "", w = c ? t ? c.toLowerCase().startsWith(t.toLowerCase()) ? c.slice(t.length) : "" : c : "", N = (k) => {
    if (!Ce(k)) {
      if (k.key === "Tab" && w) {
        k.preventDefault();
        const A = t + w;
        n(A), a == null || a(A);
        return;
      }
      if (k.key === "Escape" && c) {
        k.preventDefault(), g(c);
        return;
      }
      k.key === "Enter" && i && (k.preventDefault(), i(t));
    }
  };
  return /* @__PURE__ */ r(
    "div",
    {
      "data-slot": "ai-ghost-input",
      "data-state": m ? "loading" : w ? "suggesting" : "idle",
      "data-testid": v,
      className: x(
        "group flex w-full items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 transition-colors focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
        hl[b],
        l && "cursor-not-allowed opacity-55",
        o
      ),
      children: [
        /* @__PURE__ */ e(
          Le,
          {
            size: 14,
            className: x(
              "shrink-0 transition-colors",
              m ? "text-brand animate-pulse" : "text-brand/80"
            ),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ r("div", { className: "relative flex min-w-0 flex-1 items-center overflow-hidden", children: [
          w && /* @__PURE__ */ r(
            "div",
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute inset-0 flex items-center whitespace-pre overflow-hidden",
              children: [
                /* @__PURE__ */ e("span", { className: "invisible", children: t }),
                /* @__PURE__ */ e("span", { className: "truncate text-fg-dim", children: w })
              ]
            }
          ),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: t,
              disabled: l,
              placeholder: w ? "" : u,
              onChange: (k) => {
                g(null), n(k.target.value);
              },
              onKeyDown: N,
              className: "relative z-10 w-full bg-transparent text-fg outline-none placeholder:text-fg-dim"
            }
          )
        ] }),
        w && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            tabIndex: -1,
            onClick: () => {
              const k = t + w;
              n(k), a == null || a(k);
            },
            className: "shrink-0 rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold text-fg-muted transition-colors hover:border-brand/40 hover:text-brand",
            title: "按 Tab 采纳 AI 建议",
            children: "Tab"
          }
        ),
        f && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            disabled: l || m,
            "aria-label": d,
            onClick: () => f(t),
            className: "inline-flex h-6 shrink-0 items-center gap-1 rounded-md bg-brand-soft px-2 text-[11px] font-semibold text-brand-text transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:opacity-45 dark:bg-brand/20 dark:hover:bg-brand dark:hover:text-brand-foreground",
            children: [
              m ? /* @__PURE__ */ e(Pe, { size: 11, className: "animate-spin" }) : /* @__PURE__ */ e(Cn, { size: 11 }),
              /* @__PURE__ */ e("span", { children: d })
            ]
          }
        )
      ]
    }
  );
}
function Ko({
  open: t,
  onClose: n,
  anchorRef: s,
  actions: a,
  onAsk: i,
  askPlaceholder: f = "输入指令让 AI 处理选区...",
  placement: d = "top",
  className: u,
  testId: m
}) {
  const [l, p] = D(!1), [o, v] = D(""), y = G(null);
  V(() => {
    t || (p(!1), v(""));
  }, [t]);
  const b = () => {
    const h = o.trim();
    !h || !i || (i(h), v(""), p(!1), n());
  };
  return /* @__PURE__ */ r(
    Te,
    {
      open: t,
      onClose: n,
      triggerRef: s,
      floatingRef: y,
      placement: d,
      align: "center",
      offset: 8,
      popoverMode: "auto",
      "data-slot": "ai-selection-toolbar",
      "data-testid": m,
      className: x(
        "rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        u
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1", children: [
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/25",
              children: /* @__PURE__ */ e(Le, { size: 13 })
            }
          ),
          a.map((h) => /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: h.disabled,
              onClick: () => {
                h.onSelect(), n();
              },
              className: "inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:cursor-not-allowed disabled:opacity-45",
              children: [
                h.icon && /* @__PURE__ */ e("span", { className: "shrink-0 opacity-80", children: h.icon }),
                /* @__PURE__ */ e("span", { children: h.label })
              ]
            },
            h.id
          )),
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => p((h) => !h),
              className: x(
                "inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                l ? "bg-brand text-brand-foreground" : "bg-brand-soft/80 text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20"
              ),
              children: /* @__PURE__ */ e("span", { children: "自定义指令" })
            }
          )
        ] }),
        i && l && /* @__PURE__ */ r("div", { className: "mt-1.5 flex items-center gap-1.5 border-t border-line pt-1.5", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              autoFocus: !0,
              value: o,
              onChange: (h) => v(h.target.value),
              onKeyDown: (h) => {
                Ce(h) || h.key === "Enter" && (h.preventDefault(), b());
              },
              placeholder: f,
              className: "h-7 min-w-[200px] flex-1 rounded-lg border border-line bg-surface px-2.5 text-xs text-fg outline-none placeholder:text-fg-dim focus:border-brand"
            }
          ),
          /* @__PURE__ */ e(X, { size: "sm", variant: "primary", disabled: !o.trim(), onClick: b, children: "执行" })
        ] })
      ]
    }
  );
}
function Wo({
  items: t,
  recentExecutions: n,
  onApprove: s,
  onReject: a,
  onApproveAll: i,
  onRejectAll: f,
  onUndo: d,
  className: u,
  testId: m
}) {
  const l = Jt(), p = t ?? (l == null ? void 0 : l.pendingActions) ?? [], o = n ?? (l == null ? void 0 : l.recentExecutions) ?? [], v = s ?? (l == null ? void 0 : l.approveAction), y = a ?? (l == null ? void 0 : l.rejectAction), b = i ?? (l == null ? void 0 : l.approveAll), h = f ?? (l == null ? void 0 : l.rejectAll), g = d ?? (l == null ? void 0 : l.undoExecution), c = o.find((w) => w.status === "applied" && !!w.undo);
  return p.length === 0 && !c ? null : p.length === 0 && c ? /* @__PURE__ */ r(
    "div",
    {
      "data-slot": "ai-approval-bar",
      "data-state": "undoable",
      "data-testid": m,
      className: x(
        "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs",
        u
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2 text-fg-secondary", children: [
          /* @__PURE__ */ e(Zt, { size: 14, className: "shrink-0 text-emerald-600 dark:text-emerald-400" }),
          /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg", children: c.resultSummary ?? `已应用「${c.title}」` })
        ] }),
        g && /* @__PURE__ */ e(
          X,
          {
            size: "sm",
            variant: "secondary",
            leadingIcon: /* @__PURE__ */ e(zt, { size: 12 }),
            onClick: () => g(c.id),
            children: "撤回更改"
          }
        )
      ]
    }
  ) : /* @__PURE__ */ r(
    "section",
    {
      "aria-label": "AI 待审批变更",
      "data-slot": "ai-approval-bar",
      "data-state": "pending",
      "data-testid": m,
      className: x(
        "overflow-hidden rounded-xl border border-brand-border bg-surface text-fg",
        u
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-line bg-brand-soft/40 px-3.5 py-2.5 dark:bg-brand/15", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Us, { size: 15, className: "shrink-0 text-brand-text" }),
            /* @__PURE__ */ r("span", { className: "text-xs font-bold text-fg", children: [
              "AI 请求执行 ",
              p.length,
              " 项业务变更"
            ] }),
            /* @__PURE__ */ e(ut, { size: "sm", tone: "brand", children: "待确认" })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
            h && /* @__PURE__ */ e(X, { size: "sm", variant: "ghost", onClick: h, children: "全部拒绝" }),
            b && /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: b, children: "全部批准" })
          ] })
        ] }),
        /* @__PURE__ */ e("ul", { className: "divide-y divide-line", children: p.map((w) => {
          const N = Object.keys(w.args).length > 0 ? JSON.stringify(w.args) : null;
          return /* @__PURE__ */ r(
            "li",
            {
              "data-slot": "ai-approval-item",
              "data-status": w.status,
              className: "flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5",
              children: [
                /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ e("span", { className: "truncate text-xs font-semibold text-fg", children: w.title }),
                    /* @__PURE__ */ e("span", { className: "rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-fg-muted", children: w.actionName })
                  ] }),
                  w.description && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11px] text-fg-muted", children: w.description }),
                  N && /* @__PURE__ */ e("p", { className: "mt-1 truncate font-mono text-[10.5px] text-fg-dim", children: N })
                ] }),
                /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                  y && /* @__PURE__ */ e(
                    X,
                    {
                      size: "sm",
                      variant: "secondary",
                      disabled: w.status === "running",
                      onClick: () => y(w.id),
                      children: "拒绝"
                    }
                  ),
                  v && /* @__PURE__ */ e(
                    X,
                    {
                      size: "sm",
                      variant: "primary",
                      loading: w.status === "running",
                      onClick: () => v(w.id),
                      children: "批准"
                    }
                  )
                ] })
              ]
            },
            w.id
          );
        }) })
      ]
    }
  );
}
const Go = {
  version: "1.0",
  library: "@tokeny/ui",
  description: "Component-constrained Generative UI catalog for @tokeny/ui. Emit a JSON array of block objects using ONLY these declared types.",
  blocks: {
    stack: { props: 'direction?: "vertical"|"horizontal", gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
    grid: { props: 'columns?: 1|2|3, gap?: "sm"|"md"|"lg", children: AiBlockNode[]' },
    text: { props: "heading?: string, body?: string, badges?: Array<{ label: string, tone?: Tone }>" },
    alert: { props: "tone?: Tone, title: string, description?: string, action?: ActionButton" },
    card: { props: "title?: string, description?: string, badge?: string, badgeTone?: Tone, children?: AiBlockNode[], actions?: ActionButton[]" },
    metrics: { props: "columns?: 1|2|3, items: Array<{ label, value, prefix?, suffix?, delta?, deltaTone?, sparkline?: number[] }>" },
    descriptions: { props: "title?: string, columns?: 1|2|3, bordered?: boolean, items: Array<{ label, value, span? }>" },
    table: { props: "title?: string, columns: Array<{ key, label, align?, badge? }>, rows: Record[], rowAction?: string" },
    timeline: { props: "items: Array<{ title, description?, time?, tone?, active? }>" },
    progress: { props: 'items: Array<{ label, value: number, tone?: "brand"|"success"|"warning"|"danger" }>' },
    proposal: { props: "title?, baseRevision?, impactSummary?, changes: Array<{ op, summary }>, status?, applyAction?, rejectAction?" },
    thought: { props: 'title?, status?: "thinking"|"done"|"error", durationMs?, steps: AiThoughtStep[]' },
    actions: { props: 'align?: "start"|"end", buttons: Array<{ label, action, payload?, variant? }>' }
  }
};
function xl(t) {
  let n = t;
  if (typeof n == "string") {
    const s = n.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (!s) return [];
    try {
      n = JSON.parse(s);
    } catch {
      return [];
    }
  }
  if (Array.isArray(n))
    return n.filter(
      (s) => !!s && typeof s == "object" && typeof s.type == "string"
    );
  if (n && typeof n == "object") {
    const s = n;
    if (Array.isArray(s.blocks))
      return xl(s.blocks);
    if (typeof s.type == "string")
      return [s];
  }
  return [];
}
const gn = {
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4"
}, vn = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
}, gl = /* @__PURE__ */ new Set(["neutral", "brand", "success", "warning", "danger", "info"]);
function ar(t, n = "neutral") {
  return typeof t == "string" && gl.has(t) ? t : n;
}
function vl({
  blocks: t,
  customRenderers: n,
  onAction: s,
  autoDispatchWorkspaceActions: a = !0,
  streaming: i = !1,
  className: f,
  testId: d
}) {
  const u = Jt(), m = Array.isArray(t) ? t : t ? [t] : [], l = (o, v, y) => {
    s == null || s(o, v, y), a && u && u.actions.some((h) => h.name === o) && u.invokeAction(o, v ?? {});
  }, p = (o, v) => {
    if (!o || typeof o != "object" || typeof o.type != "string") return null;
    const y = n == null ? void 0 : n[o.type];
    if (y)
      return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": o.type, children: y(o, { dispatch: l, renderNode: p }) }, v);
    switch (o.type) {
      case "stack": {
        const b = o, h = Array.isArray(b.children) ? b.children : [];
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "stack",
            className: x(
              "flex",
              b.direction === "horizontal" ? "flex-wrap items-stretch" : "flex-col",
              gn[b.gap ?? "md"]
            ),
            children: h.map((g, c) => p(g, `${v}-s-${g.id ?? c}`))
          },
          v
        );
      }
      case "grid": {
        const b = o, h = Array.isArray(b.children) ? b.children : [], g = b.columns === 1 || b.columns === 3 ? b.columns : 2;
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "grid",
            className: x("grid", vn[g], gn[b.gap ?? "md"]),
            children: h.map((c, w) => p(c, `${v}-g-${c.id ?? w}`))
          },
          v
        );
      }
      case "text": {
        const b = o;
        return /* @__PURE__ */ r("div", { "data-slot": "ai-block", "data-block-type": "text", className: "space-y-1.5", children: [
          b.heading && /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: b.heading }),
          b.body && /* @__PURE__ */ e("p", { className: "whitespace-pre-wrap text-xs leading-relaxed text-fg-secondary", children: b.body }),
          Array.isArray(b.badges) && b.badges.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5 pt-0.5", children: b.badges.map((h, g) => /* @__PURE__ */ e(ut, { size: "sm", tone: ar(h.tone), children: h.label }, `${v}-b-${g}`)) })
        ] }, v);
      }
      case "alert": {
        const b = o;
        return b.title ? /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "alert", children: /* @__PURE__ */ e(
          Pi,
          {
            tone: ar(b.tone, "info"),
            title: b.title,
            description: b.description,
            action: b.action ? /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: b.action.variant ?? "secondary",
                disabled: b.action.disabled,
                onClick: () => l(b.action.action, b.action.payload, o),
                children: b.action.label
              }
            ) : void 0
          }
        ) }, v) : null;
      }
      case "card": {
        const b = o, h = Array.isArray(b.children) ? b.children : [], g = Array.isArray(b.actions) ? b.actions : [];
        return /* @__PURE__ */ r(Di, { "data-slot": "ai-block", "data-block-type": "card", children: [
          (b.title || b.description || b.badge) && /* @__PURE__ */ r(Ii, { children: [
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              b.title && /* @__PURE__ */ e(Mi, { children: b.title }),
              b.description && /* @__PURE__ */ e($i, { children: b.description })
            ] }),
            b.badge && /* @__PURE__ */ e(ut, { size: "sm", tone: ar(b.badgeTone, "brand"), children: b.badge })
          ] }),
          h.length > 0 && /* @__PURE__ */ e(Li, { className: "space-y-3", children: h.map((c, w) => p(c, `${v}-c-${c.id ?? w}`)) }),
          g.length > 0 && /* @__PURE__ */ e(Bi, { children: g.map((c, w) => /* @__PURE__ */ e(
            X,
            {
              size: "sm",
              variant: c.variant ?? (w === g.length - 1 ? "primary" : "secondary"),
              disabled: c.disabled,
              onClick: () => l(c.action, c.payload, o),
              children: c.label
            },
            `${v}-act-${w}`
          )) })
        ] }, v);
      }
      case "metrics": {
        const b = o, h = Array.isArray(b.items) ? b.items : [];
        if (h.length === 0) return null;
        const g = b.columns === 1 || b.columns === 2 || b.columns === 3 ? b.columns : h.length >= 3 ? 3 : h.length === 2 ? 2 : 1;
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "metrics",
            className: x("grid gap-3", vn[g]),
            children: h.map((c, w) => /* @__PURE__ */ e(
              _i,
              {
                label: c.label,
                value: c.value,
                prefix: c.prefix,
                suffix: c.suffix,
                delta: c.delta,
                deltaTone: c.deltaTone,
                sparkline: Array.isArray(c.sparkline) ? c.sparkline : void 0
              },
              `${v}-m-${w}`
            ))
          },
          v
        );
      }
      case "descriptions": {
        const b = o, h = Array.isArray(b.items) ? b.items : [];
        return h.length === 0 ? null : /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "descriptions", children: /* @__PURE__ */ e(
          Fi,
          {
            title: b.title,
            columns: b.columns ?? 2,
            bordered: b.bordered ?? !0,
            items: h.map((g, c) => ({
              key: g.key ?? `${v}-d-${c}`,
              label: g.label,
              value: g.value,
              span: g.span
            }))
          }
        ) }, v);
      }
      case "table": {
        const b = o, h = Array.isArray(b.columns) ? b.columns : [], g = Array.isArray(b.rows) ? b.rows : [];
        return h.length === 0 ? null : /* @__PURE__ */ r(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "table",
            className: "overflow-hidden rounded-xl border border-line bg-surface",
            children: [
              b.title && /* @__PURE__ */ e("div", { className: "border-b border-line bg-subtle/60 px-3.5 py-2 text-xs font-bold text-fg", children: b.title }),
              /* @__PURE__ */ e("div", { className: "overflow-x-auto tk-scrollbar", children: /* @__PURE__ */ r("table", { className: "w-full border-collapse text-left text-xs", children: [
                /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { className: "border-b border-line bg-subtle/50 text-[11px] font-semibold text-fg-muted", children: h.map((c) => /* @__PURE__ */ e(
                  "th",
                  {
                    className: x(
                      "whitespace-nowrap px-3.5 py-2",
                      c.align === "right" && "text-right",
                      c.align === "center" && "text-center"
                    ),
                    children: c.label
                  },
                  c.key
                )) }) }),
                /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: g.map((c, w) => /* @__PURE__ */ e(
                  "tr",
                  {
                    onClick: b.rowAction ? () => l(b.rowAction, { row: c, index: w }, o) : void 0,
                    className: x(
                      "transition-colors",
                      b.rowAction && "cursor-pointer hover:bg-subtle/70"
                    ),
                    children: h.map((N) => {
                      const k = c[N.key], A = k == null ? "—" : String(k);
                      return /* @__PURE__ */ e(
                        "td",
                        {
                          className: x(
                            "whitespace-nowrap px-3.5 py-2 text-fg-secondary tabular-nums",
                            N.align === "right" && "text-right",
                            N.align === "center" && "text-center"
                          ),
                          children: N.badge ? /* @__PURE__ */ e(ut, { size: "sm", tone: "neutral", children: A }) : A
                        },
                        N.key
                      );
                    })
                  },
                  `${v}-r-${w}`
                )) })
              ] }) })
            ]
          },
          v
        );
      }
      case "timeline": {
        const b = o, h = Array.isArray(b.items) ? b.items : [];
        return h.length === 0 ? null : /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "timeline", children: /* @__PURE__ */ e(
          Hi,
          {
            items: h.map((g, c) => ({
              id: g.id ?? `${v}-tl-${c}`,
              title: g.title,
              description: g.description,
              time: g.time,
              tone: ar(g.tone, "neutral"),
              active: g.active
            }))
          }
        ) }, v);
      }
      case "progress": {
        const b = o, h = Array.isArray(b.items) ? b.items : [];
        return h.length === 0 ? null : /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "progress",
            className: "space-y-3 rounded-xl border border-line bg-surface p-4",
            children: h.map((g, c) => /* @__PURE__ */ e(
              Xn,
              {
                label: g.label,
                value: typeof g.value == "number" ? g.value : 0,
                tone: g.tone ?? "brand",
                size: "sm"
              },
              `${v}-p-${c}`
            ))
          },
          v
        );
      }
      case "proposal": {
        const b = o, h = Array.isArray(b.changes) ? b.changes : [];
        return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "proposal", children: /* @__PURE__ */ e(
          fl,
          {
            title: b.title,
            baseRevision: b.baseRevision,
            impactSummary: b.impactSummary,
            changes: h,
            status: b.status ?? "pending",
            onApply: b.applyAction ? () => l(b.applyAction, b.payload, o) : void 0,
            onReject: b.rejectAction ? () => l(b.rejectAction, b.payload, o) : void 0
          }
        ) }, v);
      }
      case "thought": {
        const b = o, h = Array.isArray(b.steps) ? b.steps : [];
        return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "thought", children: /* @__PURE__ */ e(
          pl,
          {
            title: b.title,
            status: b.status ?? "done",
            durationMs: b.durationMs,
            defaultOpen: b.defaultOpen,
            steps: h
          }
        ) }, v);
      }
      case "actions": {
        const b = o, h = Array.isArray(b.buttons) ? b.buttons : [];
        return h.length === 0 ? null : /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "actions",
            className: x(
              "flex flex-wrap items-center gap-2",
              b.align === "end" ? "justify-end" : "justify-start"
            ),
            children: h.map((g, c) => /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: g.variant ?? "secondary",
                disabled: g.disabled,
                onClick: () => l(g.action, g.payload, o),
                children: g.label
              },
              `${v}-ab-${c}`
            ))
          },
          v
        );
      }
      default:
        return null;
    }
  };
  return /* @__PURE__ */ r(
    "div",
    {
      "data-slot": "ai-block-renderer",
      "data-state": i ? "streaming" : "ready",
      "data-testid": d,
      className: x("space-y-3", f),
      children: [
        m.map((o, v) => p(o, (o == null ? void 0 : o.id) ?? `block-${v}`)),
        i && /* @__PURE__ */ r(
          "div",
          {
            "aria-label": "正在流式生成界面块",
            "data-slot": "ai-block-streaming",
            className: "space-y-2 rounded-xl border border-dashed border-line bg-surface/60 p-3.5",
            children: [
              /* @__PURE__ */ e(Lt, { className: "h-3.5 w-1/3" }),
              /* @__PURE__ */ e(Lt, { className: "h-3 w-full" }),
              /* @__PURE__ */ e(Lt, { className: "h-3 w-3/4" })
            ]
          }
        )
      ]
    }
  );
}
const yl = [
  { value: "tokeny-pro", label: "Tokeny Pro", description: "通用推理与结构化编辑" },
  { value: "tokeny-fast", label: "Tokeny Flash", description: "高速响应，适合高频问答" },
  { value: "tokeny-reasoner", label: "Tokeny Deep", description: "复杂架构与深度分析" }
];
function qo({
  theme: t,
  title: n = "Tokeny AI",
  subtitle: s = "Workspace intelligence",
  status: a = "ready",
  points: i = 1280,
  quotaExhausted: f = !1,
  onRecharge: d,
  contextItems: u = [],
  model: m,
  modelOptions: l = yl,
  onModelChange: p,
  messages: o = [],
  prompts: v = [],
  busy: y = !1,
  onSend: b,
  onStop: h,
  onClear: g,
  onRegenerate: c,
  onFeedback: w,
  onConfirm: N,
  onReject: k,
  onBlockAction: A,
  blockCustomRenderers: L,
  className: j
}) {
  var le;
  const T = Jt(), [O, S] = D(""), [I, C] = D(((le = l[0]) == null ? void 0 : le.value) ?? "tokeny-pro"), [$, R] = D(null), [E, M] = D({}), [z, _] = D(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !1
  ), H = G(null), q = m ?? I;
  V(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const P = window.matchMedia("(prefers-color-scheme: dark)");
    _(P.matches);
    const Z = (he) => _(he.matches);
    return P.addEventListener("change", Z), () => P.removeEventListener("change", Z);
  }, [t]), V(() => () => {
    H.current !== null && window.clearTimeout(H.current);
  }, []);
  const U = t === "dark" || t === "system" && z, Y = async (P) => {
    const Z = typeof P.content == "string" ? P.content : "", he = await xr(Z);
    R({ id: P.id, status: he ? "copied" : "failed" }), vt(he ? "已复制回复内容" : "复制失败，请手动复制"), H.current !== null && window.clearTimeout(H.current), H.current = window.setTimeout(() => {
      R((ze) => (ze == null ? void 0 : ze.id) === P.id ? null : ze);
    }, 1600);
  }, Q = () => {
    const P = O.trim();
    !P || y || f || (b == null || b(P), S(""));
  }, ie = (() => {
    const P = (T == null ? void 0 : T.contexts) ?? [];
    if (P.length === 0) return u;
    const Z = new Set(u.map((he) => he.label));
    return [
      ...u,
      ...P.filter((he) => !Z.has(he.label)).map((he) => ({ label: he.label, value: he.value }))
    ];
  })();
  return /* @__PURE__ */ r(
    "section",
    {
      "data-slot": "ai-panel",
      "data-theme": t,
      className: x(
        U && "dark",
        "flex h-full min-h-[540px] flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg",
        j
      ),
      children: [
        /* @__PURE__ */ r("header", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
            /* @__PURE__ */ e("span", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground", children: /* @__PURE__ */ e(Le, { size: 15 }) }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-bold leading-tight text-fg", children: n }),
              /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: s })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
            /* @__PURE__ */ e(
              ut,
              {
                size: "sm",
                dot: !0,
                tone: a === "ready" ? "success" : a === "thinking" ? "brand" : "neutral",
                children: a === "ready" ? "READY" : a === "thinking" ? "思考中" : "离线"
              }
            ),
            g && o.length > 0 && /* @__PURE__ */ e(Ve, { label: "清空对话", size: "sm", onClick: g, children: /* @__PURE__ */ e(Wt, { size: 14 }) })
          ] })
        ] }),
        (ie.length > 0 || i !== void 0) && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/75 px-4 py-2.5", children: [
          /* @__PURE__ */ e("div", { className: "flex min-w-0 items-center gap-4 overflow-x-auto tk-scrollbar-none", children: ie.map((P) => /* @__PURE__ */ r("div", { className: "min-w-0 shrink-0", children: [
            /* @__PURE__ */ e("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-fg-dim", children: P.label }),
            /* @__PURE__ */ e("div", { className: "truncate text-xs font-semibold text-fg-secondary", children: P.value })
          ] }, P.label)) }),
          /* @__PURE__ */ e(Gr, { points: i, onClick: d })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2", children: [
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: "模型" }),
          /* @__PURE__ */ e("div", { className: "w-48", children: /* @__PURE__ */ e(
            Bt,
            {
              size: "sm",
              value: q,
              options: l,
              onValueChange: (P) => {
                P && (m === void 0 && C(P), p == null || p(P));
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ e("div", { className: "flex-1 space-y-4 overflow-y-auto px-4 py-4 tk-scrollbar", children: o.length === 0 ? /* @__PURE__ */ r("div", { className: "flex h-full flex-col items-center justify-center py-8 text-center", children: [
          /* @__PURE__ */ e("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand dark:bg-brand/20", children: /* @__PURE__ */ e(Le, { size: 20 }) }),
          /* @__PURE__ */ e("div", { className: "text-sm font-bold text-fg", children: "有什么可以帮您？" }),
          /* @__PURE__ */ e("p", { className: "mt-1 max-w-[260px] text-xs leading-relaxed text-fg-muted", children: "描述你想完成的任务，AI 会结合当前工作区上下文给出建议并执行操作。" })
        ] }) : o.map((P) => /* @__PURE__ */ r(
          "div",
          {
            className: x("flex flex-col gap-1.5", P.role === "user" ? "items-end" : "items-start"),
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-[11px] text-fg-dim", children: [
                /* @__PURE__ */ e("span", { className: "font-semibold", children: P.role === "user" ? "你" : P.role === "assistant" ? "Tokeny AI" : "系统" }),
                P.timestamp && /* @__PURE__ */ e("time", { className: "tabular-nums", children: P.timestamp })
              ] }),
              /* @__PURE__ */ e(
                "div",
                {
                  className: x(
                    "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                    P.role === "user" ? "rounded-br-md tk-btn-primary text-brand-foreground" : "rounded-bl-md border border-line bg-subtle text-fg"
                  ),
                  children: P.content
                }
              ),
              P.role === "assistant" && /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-fg-dim", children: [
                typeof P.content == "string" && P.content.length > 0 && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    title: "复制回复",
                    "aria-label": ($ == null ? void 0 : $.id) === P.id ? $.status === "copied" ? "已复制回复" : "复制失败" : "复制回复",
                    onClick: () => void Y(P),
                    className: "inline-flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    children: [
                      ($ == null ? void 0 : $.id) === P.id && $.status === "copied" ? /* @__PURE__ */ e(ke, { size: 11, "aria-hidden": "true", className: "text-emerald-500" }) : ($ == null ? void 0 : $.id) === P.id && $.status === "failed" ? /* @__PURE__ */ e(de, { size: 11, "aria-hidden": "true", className: "text-red-500" }) : /* @__PURE__ */ e(ur, { size: 11, "aria-hidden": "true" }),
                      /* @__PURE__ */ e("span", { children: ($ == null ? void 0 : $.id) === P.id ? $.status === "copied" ? "已复制" : "复制失败" : "复制" })
                    ]
                  }
                ),
                c && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "重新生成",
                    "aria-label": "重新生成",
                    onClick: () => c(P),
                    className: "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    children: /* @__PURE__ */ e(mr, { size: 11, "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "有帮助",
                    "aria-label": "标记为有帮助",
                    "aria-pressed": E[P.id] === "up",
                    onClick: () => {
                      M((Z) => ({ ...Z, [P.id]: "up" })), w == null || w(P, "up");
                    },
                    className: x(
                      "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      E[P.id] === "up" && "text-emerald-500"
                    ),
                    children: /* @__PURE__ */ e(Ws, { size: 11, "aria-hidden": "true" })
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "待改进",
                    "aria-label": "标记为待改进",
                    "aria-pressed": E[P.id] === "down",
                    onClick: () => {
                      M((Z) => ({ ...Z, [P.id]: "down" })), w == null || w(P, "down");
                    },
                    className: x(
                      "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      E[P.id] === "down" && "text-red-500"
                    ),
                    children: /* @__PURE__ */ e(Gs, { size: 11, "aria-hidden": "true" })
                  }
                )
              ] }),
              P.blocks && P.blocks.length > 0 && /* @__PURE__ */ e("div", { className: "w-full", children: /* @__PURE__ */ e(
                vl,
                {
                  blocks: P.blocks,
                  customRenderers: L,
                  onAction: A
                }
              ) }),
              P.steps && P.steps.length > 0 && /* @__PURE__ */ e("div", { className: "w-full space-y-1.5 rounded-xl border border-line bg-surface p-2.5 text-xs", children: P.steps.map((Z) => /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-fg-secondary", children: [
                Z.status === "running" ? /* @__PURE__ */ e(Pe, { size: 13, className: "shrink-0 animate-spin text-brand" }) : Z.status === "done" ? /* @__PURE__ */ e(ke, { size: 13, className: "shrink-0 text-emerald-500" }) : Z.status === "error" ? /* @__PURE__ */ e(Fr, { size: 13, className: "shrink-0 text-red-500" }) : /* @__PURE__ */ e("span", { className: "h-2 w-2 shrink-0 rounded-full bg-fg-dim" }),
                /* @__PURE__ */ e("span", { className: "font-medium", children: Z.label }),
                Z.detail && /* @__PURE__ */ e("span", { className: "truncate text-[11px] text-fg-dim", children: Z.detail })
              ] }, Z.id)) }),
              P.references && P.references.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: P.references.map((Z) => /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: Z.onClick,
                  className: "inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-soft/60 px-2.5 py-1 text-[11.5px] font-semibold text-brand-text transition hover:bg-brand-soft dark:border-brand/35 dark:bg-brand/15",
                  children: [
                    /* @__PURE__ */ e(or, { size: 11 }),
                    /* @__PURE__ */ e("span", { children: Z.label })
                  ]
                },
                Z.id
              )) }),
              P.confirmation && /* @__PURE__ */ r("div", { className: "w-full rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-fg", children: P.confirmation.title }),
                P.confirmation.description && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11.5px] text-fg-muted", children: P.confirmation.description }),
                /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center gap-2", children: [
                  /* @__PURE__ */ e(
                    X,
                    {
                      size: "sm",
                      variant: "primary",
                      disabled: P.confirmation.confirmed,
                      onClick: () => N == null ? void 0 : N(P),
                      children: P.confirmation.confirmed ? "已应用" : P.confirmation.confirmLabel ?? "确认执行"
                    }
                  ),
                  !P.confirmation.confirmed && /* @__PURE__ */ e(X, { size: "sm", variant: "ghost", onClick: () => k == null ? void 0 : k(P), children: P.confirmation.cancelLabel ?? "取消" })
                ] })
              ] })
            ]
          },
          P.id
        )) }),
        f && /* @__PURE__ */ r("div", { className: "mx-4 mb-2 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200", children: [
          /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 font-medium", children: [
            /* @__PURE__ */ e(Gt, { size: 14, className: "shrink-0" }),
            "AI 积分不足，请充值后继续"
          ] }),
          /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: d, children: "立即充值" })
        ] }),
        v.length > 0 && /* @__PURE__ */ e("div", { className: "flex shrink-0 flex-wrap gap-1.5 px-4 pb-2.5", children: v.map((P) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: y || f,
            onClick: () => b == null ? void 0 : b(P),
            className: "rounded-lg border border-line bg-subtle px-2.5 py-1 text-[11.5px] font-medium text-fg-secondary transition hover:border-brand/50 hover:bg-brand-soft/50 hover:text-fg disabled:opacity-45",
            children: P
          },
          P
        )) }),
        /* @__PURE__ */ e("footer", { className: "shrink-0 border-t border-line p-3", children: /* @__PURE__ */ r("div", { className: "rounded-xl border border-line-strong bg-subtle/60 p-2.5 transition focus-within:border-brand focus-within:bg-surface focus-within:ring-2 focus-within:ring-brand/20", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 2,
              "aria-label": "消息输入框",
              value: O,
              disabled: f,
              onChange: (P) => S(P.target.value),
              onKeyDown: (P) => {
                Ce(P) || P.key === "Enter" && !P.shiftKey && (P.preventDefault(), Q());
              },
              placeholder: "输入你的问题...",
              className: "w-full resize-none bg-transparent text-[13px] leading-relaxed text-fg outline-none placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ r("div", { className: "mt-1.5 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: "Enter 发送 · Shift + Enter 换行" }),
            y ? /* @__PURE__ */ e(X, { size: "sm", variant: "secondary", leadingIcon: /* @__PURE__ */ e(qs, { size: 12 }), onClick: h, children: "停止" }) : /* @__PURE__ */ e(
              Ve,
              {
                label: "发送消息",
                size: "sm",
                variant: "primary",
                disabled: !O.trim() || f,
                onClick: Q,
                children: /* @__PURE__ */ e(Sn, { size: 15 })
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
const wl = [
  { value: "1:1", label: "1:1", boxClass: "h-4 w-4" },
  { value: "4:3", label: "4:3", boxClass: "h-3.5 w-[18px]" },
  { value: "3:4", label: "3:4", boxClass: "h-[18px] w-3.5" },
  { value: "16:9", label: "16:9", boxClass: "h-3 w-5" },
  { value: "9:16", label: "9:16", boxClass: "h-5 w-3" }
], kl = ["极简扁平", "3D 玻璃质感", "产品架构图", "科技发布海报", "手绘线稿"], Nl = [
  { value: "tokeny-image-pro", label: "Tokeny Image Pro", description: "高细节商业级出图 · 4 积分/次" },
  { value: "tokeny-image-flash", label: "Tokeny Image Flash", description: "极速草图与方案探索 · 2 积分/次" },
  { value: "tokeny-vector", label: "Tokeny Vector", description: "纯净图标与扁平插画 · 3 积分/次" }
];
function Yo({
  theme: t,
  title: n = "AI 绘画创作",
  subtitle: s = "描述画面或上传参考图，生成可直接编辑的视觉资产",
  points: a = 1280,
  costPerRun: i = 4,
  quotaExhausted: f = !1,
  onRecharge: d,
  model: u,
  modelOptions: m = Nl,
  onModelChange: l,
  prompt: p,
  defaultPrompt: o = "",
  onPromptChange: v,
  onEnhancePrompt: y,
  aspectRatio: b,
  aspectOptions: h = wl,
  onAspectRatioChange: g,
  stylePresets: c = kl,
  references: w,
  onReferencesChange: N,
  results: k = [],
  onSelectResult: A,
  onApplyResult: L,
  onDownloadResult: j,
  busy: T = !1,
  progress: O,
  onGenerate: S,
  className: I
}) {
  var Oe, nt;
  const C = fe(), $ = fe(), R = G(null), [E, M] = D(o), [z, _] = D(((Oe = m[0]) == null ? void 0 : Oe.value) ?? "tokeny-image-pro"), [H, q] = D(((nt = h[0]) == null ? void 0 : nt.value) ?? "1:1"), [U, Y] = D(c[0] ?? ""), [Q, ie] = D([]), [le, P] = D(2), [Z, he] = D(28), [ze, Fe] = D(7.5), [tt, Ge] = D(() => Math.floor(1e5 + Math.random() * 899999)), [we, qe] = D(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !1
  );
  V(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const W = window.matchMedia("(prefers-color-scheme: dark)");
    qe(W.matches);
    const pe = (je) => qe(je.matches);
    return W.addEventListener("change", pe), () => W.removeEventListener("change", pe);
  }, [t]);
  const me = t === "dark" || t === "system" && we, Ie = p ?? E, Ne = u ?? z, Be = b ?? H, Me = w ?? Q, jt = G(Q);
  jt.current = Q, V(() => () => {
    jt.current.forEach((W) => W.isBlobUrl && URL.revokeObjectURL(W.src));
  }, []);
  const Ue = (W) => {
    p === void 0 && M(W), v == null || v(W);
  }, _e = (W) => {
    if (!W || W.length === 0) return;
    const pe = Math.max(0, 4 - Me.length), je = Array.from(W).slice(0, pe).map((Ze) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      src: URL.createObjectURL(Ze),
      label: Ze.name,
      isBlobUrl: !0
    })), st = [...Me, ...je];
    w === void 0 && ie(st), N == null || N(st);
  }, Se = (W) => {
    W.isBlobUrl && URL.revokeObjectURL(W.src);
    const pe = Me.filter((je) => je.id !== W.id);
    w === void 0 && ie(pe), N == null || N(pe);
  }, ve = () => {
    const W = Ie.trim();
    !W || T || f || S == null || S({
      prompt: W,
      aspectRatio: Be,
      style: U,
      model: Ne,
      count: le,
      steps: Z,
      guidance: ze,
      seed: tt
    });
  }, rt = k.find((W) => W.selected) ?? k[0];
  return /* @__PURE__ */ r(
    "section",
    {
      "data-theme": t,
      className: x(
        me && "dark",
        "flex h-full min-h-[640px] flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg",
        I
      ),
      children: [
        /* @__PURE__ */ r("header", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
            /* @__PURE__ */ e("span", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground", children: /* @__PURE__ */ e(nn, { size: 15 }) }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-bold text-fg", children: n }),
              /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: s })
            ] })
          ] }),
          /* @__PURE__ */ e(Gr, { points: a, onClick: d })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/60 px-4 py-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: "模型" }),
            /* @__PURE__ */ r(ut, { size: "sm", tone: "brand", children: [
              i * le,
              " 积分 / 次"
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "w-52", children: /* @__PURE__ */ e(
            Bt,
            {
              size: "sm",
              value: Ne,
              options: m,
              onValueChange: (W) => {
                W && (u === void 0 && _(W), l == null || l(W));
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex-1 space-y-5 overflow-y-auto px-4 py-4 tk-scrollbar", children: [
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center justify-between", children: [
              /* @__PURE__ */ e("label", { htmlFor: C, className: "text-xs font-semibold text-fg-secondary", children: "画面描述" }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    disabled: T,
                    onClick: () => {
                      const W = y == null ? void 0 : y(Ie);
                      typeof W == "string" ? Ue(W) : Ie.trim() && Ue(`${Ie.trim()}，柔和漫射光，高细节质感，干净构图，商业级视觉呈现`);
                    },
                    className: "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                    children: [
                      /* @__PURE__ */ e(Le, { size: 11 }),
                      "润色"
                    ]
                  }
                ),
                Ie && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    disabled: T,
                    onClick: () => Ue(""),
                    className: "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: [
                      /* @__PURE__ */ e(Ln, { size: 11 }),
                      "清空"
                    ]
                  }
                ),
                /* @__PURE__ */ r("span", { className: "ml-1 font-mono text-[10.5px] tabular-nums text-fg-dim", children: [
                  Ie.length,
                  "/2000"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                id: C,
                rows: 4,
                maxLength: 2e3,
                value: Ie,
                disabled: T || f,
                onChange: (W) => Ue(W.target.value),
                onKeyDown: (W) => {
                  Ce(W) || (W.metaKey || W.ctrlKey) && W.key === "Enter" && (W.preventDefault(), ve());
                },
                placeholder: "描述主体、构图、材质、光影与留白区域，例如：极简 SaaS 产品发布主视觉海报，蓝紫色渐层玻璃卡片，顶部留出标题空间...",
                className: "w-full resize-none rounded-xl border border-line-strong bg-subtle/50 p-3 text-[13px] leading-relaxed text-fg outline-none transition placeholder:text-fg-dim focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/20"
              }
            )
          ] }),
          c.length > 0 && /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "视觉风格" }),
              /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: U })
            ] }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: c.map((W) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: T,
                onClick: () => Y(W),
                className: x(
                  "rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150",
                  U === W ? "border-brand bg-brand-soft text-brand-text dark:border-brand/60 dark:bg-brand/20" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg"
                ),
                children: W
              },
              W
            )) })
          ] }),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "画面比例" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold text-fg-muted", children: Be })
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-2", children: h.map((W) => {
              const pe = Be === W.value;
              return /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  disabled: T,
                  onClick: () => {
                    b === void 0 && q(W.value), g == null || g(W.value);
                  },
                  className: x(
                    "flex flex-col items-center justify-center gap-1.5 rounded-xl border py-2.5 transition-all duration-150",
                    pe ? "border-brand bg-brand-soft/80 text-brand-text dark:border-brand/70 dark:bg-brand/20" : "border-line bg-surface text-fg-muted hover:border-line-strong hover:bg-subtle hover:text-fg"
                  ),
                  children: [
                    /* @__PURE__ */ e("span", { className: "flex h-6 items-center justify-center", children: /* @__PURE__ */ e(
                      "span",
                      {
                        className: x(
                          "block rounded-[3px] border-[1.75px] transition-colors",
                          W.boxClass,
                          pe ? "border-brand bg-brand/15" : "border-current opacity-65"
                        )
                      }
                    ) }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold leading-none", children: W.label })
                  ]
                },
                W.value
              );
            }) })
          ] }),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "参考图（垫图 / 风格参考）" }),
              /* @__PURE__ */ r("span", { className: "font-mono text-[11px] text-fg-dim", children: [
                Me.length,
                "/4"
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "grid grid-cols-4 gap-2", children: [
              Me.map((W) => /* @__PURE__ */ r(
                "div",
                {
                  className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
                  children: [
                    /* @__PURE__ */ e("img", { src: W.src, alt: W.label ?? "参考图", className: "h-full w-full object-cover" }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "aria-label": `移除 ${W.label ?? "参考图"}`,
                        onClick: () => Se(W),
                        className: "absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100",
                        children: /* @__PURE__ */ e(de, { size: 11 })
                      }
                    )
                  ]
                },
                W.id
              )),
              Me.length < 4 && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  disabled: T,
                  onClick: () => {
                    var W;
                    return (W = R.current) == null ? void 0 : W.click();
                  },
                  className: "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-subtle/50 text-fg-muted transition hover:border-brand hover:bg-brand-soft/40 hover:text-brand",
                  children: [
                    /* @__PURE__ */ e(Ys, { size: 17 }),
                    /* @__PURE__ */ e("span", { className: "text-[10.5px] font-medium", children: "添加参考图" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                ref: R,
                type: "file",
                hidden: !0,
                multiple: !0,
                accept: "image/*",
                onChange: (W) => {
                  _e(W.target.files), W.target.value = "";
                }
              }
            )
          ] }),
          /* @__PURE__ */ r("details", { className: "tk-collapse-item overflow-hidden rounded-xl border border-line bg-subtle/45", children: [
            /* @__PURE__ */ r("summary", { className: "flex w-full cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-fg-secondary transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35", children: [
              /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(Vs, { size: 13, "aria-hidden": "true", className: "text-fg-muted" }),
                "高级参数",
                /* @__PURE__ */ r("span", { className: "font-normal text-fg-dim", children: [
                  "（",
                  le,
                  " 张 · ",
                  Z,
                  " 步 · CFG ",
                  ze,
                  "）"
                ] })
              ] }),
              /* @__PURE__ */ e(
                et,
                {
                  size: 14,
                  "aria-hidden": "true",
                  className: "tk-collapse-chevron shrink-0 text-fg-muted transition-transform duration-200"
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: "space-y-3.5 border-t border-line px-3.5 py-3", children: [
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "生成数量" }),
                /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1", children: [1, 2, 3, 4].map((W) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": le === W,
                    onClick: () => P(W),
                    className: x(
                      "h-7 w-7 rounded-lg text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      le === W ? "bg-brand text-brand-foreground shadow-tk-xs" : "border border-line bg-surface text-fg-secondary hover:bg-muted"
                    ),
                    children: W
                  },
                  W
                )) })
              ] }),
              /* @__PURE__ */ e(cn, { label: "采样步数 (Steps)", value: Z, min: 10, max: 50, step: 2, onChange: he }),
              /* @__PURE__ */ e(cn, { label: "提示词引导 (CFG)", value: ze, min: 1, max: 15, step: 0.5, onChange: Fe }),
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ e("label", { htmlFor: $, className: "text-xs font-semibold text-fg-secondary", children: "随机种子 (Seed)" }),
                /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ e(
                    "input",
                    {
                      id: $,
                      type: "number",
                      value: tt,
                      onChange: (W) => Ge(Number(W.target.value) || 0),
                      className: "h-7 w-24 rounded-lg border border-line-strong bg-surface px-2 text-right font-mono text-xs text-fg outline-none focus:border-brand"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": "随机生成种子",
                      title: "随机种子",
                      onClick: () => Ge(Math.floor(1e5 + Math.random() * 899999)),
                      className: "inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      children: /* @__PURE__ */ e(Zs, { size: 13 })
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          T && /* @__PURE__ */ e("div", { className: "rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10", children: /* @__PURE__ */ e(Xn, { value: O ?? 64, label: "正在渲染画面..." }) }),
          f && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 font-medium", children: [
              /* @__PURE__ */ e(Gt, { size: 14 }),
              "积分不足，无法继续生成"
            ] }),
            /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: d, children: "立即充值" })
          ] }),
          k.length > 0 && /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "最近生成" }),
              rt && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => j == null ? void 0 : j(rt),
                  className: "inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline",
                  children: [
                    /* @__PURE__ */ e(Dr, { size: 12 }),
                    "下载选中"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-2.5", children: k.map((W) => /* @__PURE__ */ r(
              "div",
              {
                onClick: () => A == null ? void 0 : A(W),
                className: x(
                  "group relative cursor-pointer overflow-hidden rounded-xl border bg-subtle transition-all",
                  W.selected ? "border-brand ring-2 ring-brand/25" : "border-line hover:border-line-strong"
                ),
                children: [
                  /* @__PURE__ */ e("div", { className: "aspect-[4/3] w-full overflow-hidden", children: /* @__PURE__ */ e(
                    "img",
                    {
                      src: W.src,
                      alt: W.prompt ?? "生成结果",
                      className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    }
                  ) }),
                  /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-1 px-2.5 py-2 text-[11px]", children: [
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: W.selected ? "已选中" : W.aspectRatio ?? "候选图" }),
                    /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
                      L && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: (pe) => {
                            pe.stopPropagation(), L(W);
                          },
                          className: "rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20",
                          children: "应用"
                        }
                      ),
                      j && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "aria-label": "下载此图",
                          onClick: (pe) => {
                            pe.stopPropagation(), j(W);
                          },
                          className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                          children: /* @__PURE__ */ e(Dr, { size: 11 })
                        }
                      )
                    ] })
                  ] })
                ]
              },
              W.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ r("footer", { className: "flex shrink-0 items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3", children: [
          /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: "Ctrl / ⌘ + Enter 立即生成" }),
          /* @__PURE__ */ e(
            X,
            {
              variant: "primary",
              size: "md",
              disabled: !Ie.trim() || T || f,
              leadingIcon: T ? /* @__PURE__ */ e(Pe, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ e(nn, { size: 14 }),
              onClick: ve,
              children: T ? "生成中..." : `生成 ${le} 张图片`
            }
          )
        ] })
      ]
    }
  );
}
const ct = [];
let zl = 1, ir = !1;
function yn(t) {
  if (t.key !== "Escape" || ct.length === 0) return;
  let n = ct[0];
  for (let s = 1; s < ct.length; s += 1) {
    const a = ct[s];
    (a.priority > n.priority || a.priority === n.priority && a.id > n.id) && (n = a);
  }
  t.preventDefault(), t.stopImmediatePropagation(), t.stopPropagation(), n.handler();
}
function wn() {
  typeof window > "u" || (ct.length > 0 && !ir ? (window.addEventListener("keydown", yn, !0), ir = !0) : ct.length === 0 && ir && (window.removeEventListener("keydown", yn, !0), ir = !1));
}
function as(t, n, s = 50) {
  const a = G(n);
  a.current = n, V(() => {
    if (!t) return;
    const i = zl++, f = {
      id: i,
      priority: s,
      handler: () => a.current()
    };
    return ct.push(f), wn(), () => {
      const d = ct.findIndex((u) => u.id === i);
      d >= 0 && ct.splice(d, 1), wn();
    };
  }, [t, s]);
}
class Vo extends gs {
  constructor() {
    super(...arguments);
    Sr(this, "state", { error: null, detailsOpen: !1 });
    Sr(this, "reset", () => {
      var s, a;
      this.setState({ error: null, detailsOpen: !1 }), (a = (s = this.props).onReset) == null || a.call(s);
    });
  }
  static getDerivedStateFromError(s) {
    return { error: s };
  }
  componentDidCatch(s, a) {
    var i, f;
    (f = (i = this.props).onError) == null || f.call(i, s, a);
  }
  render() {
    const { error: s, detailsOpen: a } = this.state, {
      children: i,
      variant: f = "card",
      panelName: d,
      title: u = d ? `${d} 暂时不可用` : "当前视图遇到异常",
      description: m = "您的本地草稿与数据不会被清除，可以尝试重新加载该区域。",
      resetLabel: l = "重新加载",
      showDetails: p = !0,
      extraActions: o,
      fallback: v,
      className: y
    } = this.props;
    if (!s) return i;
    if (v) return v({ error: s, reset: this.reset });
    const b = typeof o == "function" ? o({ error: s, reset: this.reset }) : o;
    if (f === "panel")
      return /* @__PURE__ */ r(
        "div",
        {
          role: "alert",
          className: x(
            "flex h-full flex-col items-center justify-center gap-2.5 p-4 text-center text-xs",
            y
          ),
          children: [
            /* @__PURE__ */ e("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/12 text-red-500", children: /* @__PURE__ */ e(Xs, { className: "h-[18px] w-[18px]" }) }),
            /* @__PURE__ */ e("div", { className: "font-semibold text-fg", children: u }),
            /* @__PURE__ */ e("div", { className: "max-w-[240px] break-words text-[11px] text-fg-muted", children: s.message || m }),
            /* @__PURE__ */ r("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-2", children: [
              /* @__PURE__ */ e(
                X,
                {
                  variant: "secondary",
                  size: "sm",
                  leadingIcon: /* @__PURE__ */ e(zt, { className: "h-3.5 w-3.5" }),
                  onClick: this.reset,
                  children: l
                }
              ),
              b
            ] })
          ]
        }
      );
    const h = /* @__PURE__ */ r(
      "div",
      {
        role: "alert",
        className: x(
          "w-full rounded-xl border border-line bg-surface p-6",
          f === "page" && "max-w-lg",
          y
        ),
        children: [
          /* @__PURE__ */ e(
            Wi,
            {
              status: "error",
              title: u,
              subtitle: m,
              extra: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-center gap-2", children: [
                /* @__PURE__ */ e(X, { variant: "primary", size: "sm", leadingIcon: /* @__PURE__ */ e(zt, { className: "h-3.5 w-3.5" }), onClick: this.reset, children: l }),
                b,
                p && /* @__PURE__ */ e(
                  X,
                  {
                    variant: "secondary",
                    size: "sm",
                    trailingIcon: a ? /* @__PURE__ */ e(Rr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Je, { className: "h-3.5 w-3.5" }),
                    onClick: () => this.setState((g) => ({ detailsOpen: !g.detailsOpen })),
                    children: a ? "收起详情" : "查看错误详情"
                  }
                )
              ] })
            }
          ),
          p && a && /* @__PURE__ */ r("pre", { className: "mt-4 max-h-44 overflow-auto rounded-xl border border-line bg-subtle p-3 font-mono text-[11px] leading-relaxed text-red-600 dark:text-red-400", children: [
            s.message,
            s.stack ? `

${s.stack}` : ""
          ] })
        ]
      }
    );
    return f === "page" ? /* @__PURE__ */ e("div", { className: "flex min-h-screen w-screen items-center justify-center bg-canvas p-6 text-fg", children: h }) : h;
  }
}
function Zo({
  open: t,
  x: n,
  y: s,
  items: a,
  onClose: i,
  minWidth: f = 208,
  className: d
}) {
  const u = G(null), m = G(null), l = G(i);
  l.current = i;
  const [p, o] = D({ left: n, top: s, openUp: !1 }), v = hr();
  if (as(t && !v, i, 85), ft(() => {
    var O;
    if (!t) return;
    m.current = document.activeElement;
    const c = u.current;
    if (v && c)
      try {
        c.matches(":popover-open") || (O = c.showPopover) == null || O.call(c);
      } catch {
      }
    const w = 10, N = Math.max(f, (c == null ? void 0 : c.offsetWidth) ?? f), k = (c == null ? void 0 : c.offsetHeight) ?? Math.min(360, a.length * 32 + 16), A = Math.min(Math.max(w, n), Math.max(w, window.innerWidth - N - w)), L = s + k > window.innerHeight - w && s - k >= w, j = L ? Math.max(w, s - k) : Math.min(Math.max(w, s), Math.max(w, window.innerHeight - k - w));
    o({ left: A, top: j, openUp: L });
    const T = window.requestAnimationFrame(() => {
      const S = c == null ? void 0 : c.querySelector(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)'
      );
      S == null || S.focus({ preventScroll: !0 });
    });
    return () => {
      var S;
      if (window.cancelAnimationFrame(T), v && c)
        try {
          c.matches(":popover-open") && ((S = c.hidePopover) == null || S.call(c));
        } catch {
        }
    };
  }, [v, t, n, s, a.length, f]), V(() => {
    if (!t) return;
    const c = u.current, w = (A) => {
      A.newState === "closed" && l.current();
    }, N = (A) => {
      var L;
      (L = u.current) != null && L.contains(A.target) || l.current();
    }, k = () => l.current();
    return v && c ? c.addEventListener("toggle", w) : window.addEventListener("pointerdown", N, !0), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), () => {
      v && c ? c.removeEventListener("toggle", w) : window.removeEventListener("pointerdown", N, !0), window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
    };
  }, [v, t]), !t || typeof document > "u") return null;
  const y = () => {
    i(), window.requestAnimationFrame(() => {
      var c, w;
      (w = (c = m.current) == null ? void 0 : c.focus) == null || w.call(c, { preventScroll: !0 });
    });
  }, b = /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      ...v ? { popover: "auto" } : {},
      role: "menu",
      "aria-label": "上下文菜单",
      "data-placement": p.openUp ? "top" : "bottom",
      onContextMenu: (c) => c.preventDefault(),
      onKeyDown: (c) => {
        if (c.key === "Escape") {
          c.preventDefault(), c.stopPropagation(), y();
          return;
        }
        if (c.key === "Tab") {
          i();
          return;
        }
        lt(
          c,
          u.current,
          '[role="menuitem"], [role="menuitemcheckbox"]',
          { orientation: "vertical", loop: !0 }
        );
      },
      style: {
        position: "fixed",
        inset: "auto",
        margin: 0,
        left: p.left,
        top: p.top,
        minWidth: f,
        ...v ? {} : { zIndex: 1300 }
      },
      className: x(
        v && "tk-popover",
        "max-h-[75dvh] overflow-y-auto rounded-xl border border-line bg-elevated/95 p-1.5 text-fg shadow-tk-lg backdrop-blur-md tk-scrollbar tk-menu-stagger",
        !v && (p.openUp ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"),
        d
      ),
      children: a.map((c) => {
        if (c.divider)
          return /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }, c.key);
        if (c.groupTitle)
          return /* @__PURE__ */ e(
            "div",
            {
              className: "px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-fg-muted",
              children: c.groupTitle
            },
            c.key
          );
        const w = c.checked !== void 0;
        return /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            role: w ? "menuitemcheckbox" : "menuitem",
            "aria-checked": w ? !!c.checked : void 0,
            disabled: c.disabled,
            onClick: () => {
              var N;
              c.disabled || ((N = c.onSelect) == null || N.call(c), i());
            },
            className: x(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors focus-visible:bg-muted focus-visible:outline-none",
              c.danger ? "text-red-600 dark:text-red-400 hover:bg-red-500/10" : "text-fg hover:bg-muted",
              c.disabled && "cursor-not-allowed opacity-45 hover:bg-transparent"
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  "aria-hidden": "true",
                  className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted",
                  children: c.checked ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5 text-brand" }) : c.icon
                }
              ),
              /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: c.label }),
              c.shortcut && /* @__PURE__ */ e(
                "span",
                {
                  "aria-hidden": "true",
                  className: "ml-3 shrink-0 font-mono text-[10.5px] text-fg-muted",
                  children: c.shortcut
                }
              )
            ]
          },
          c.key
        );
      })
    }
  );
  if (v) return b;
  const { isDark: h, themeStyle: g } = gr(null);
  return pr(
    /* @__PURE__ */ e("div", { className: x(h && "dark"), style: g, children: b }),
    document.body
  );
}
const jl = [0.25, 0.35, 0.5, 0.65, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3], Al = [0.5, 0.75, 1, 1.25, 1.5, 2];
function Mt(t, n = 0.25, s = 3) {
  return Number.isFinite(t) ? Math.min(s, Math.max(n, Math.round(t * 100) / 100)) : 1;
}
function kn(t, n, s = jl) {
  const a = Mt(t, s[0], s[s.length - 1]);
  if (n > 0) return s.find((i) => i > a + 0.015) ?? s[s.length - 1];
  for (let i = s.length - 1; i >= 0; i -= 1)
    if (s[i] < a - 0.015) return s[i];
  return s[0];
}
function Xo(t, n, s = {}) {
  const { min: a = 0.25, max: i = 3, enabled: f = !0 } = s;
  V(() => {
    const d = t.current;
    if (!d || !f) return;
    const u = (m) => {
      if (!m.ctrlKey && !m.metaKey) return;
      m.preventDefault(), m.stopPropagation();
      const l = d.getBoundingClientRect(), p = m.clientX - l.left, o = m.clientY - l.top, v = d.scrollLeft, y = d.scrollTop, b = Math.max(-120, Math.min(120, m.deltaY)), h = Math.exp(-b * 45e-4);
      n((g) => {
        const c = Mt(g * h, a, i);
        if (Math.abs(c - g) > 1e-3 && g > 0) {
          const w = c / g;
          window.requestAnimationFrame(() => {
            d.scrollLeft = Math.max(0, (v + p) * w - p), d.scrollTop = Math.max(0, (y + o) * w - o);
          });
        }
        return c;
      });
    };
    return d.addEventListener("wheel", u, { passive: !1 }), () => d.removeEventListener("wheel", u);
  }, [t, n, a, i, f]);
}
function Qo({
  zoom: t,
  onChange: n,
  min: s = 0.25,
  max: a = 3,
  presets: i = Al,
  onFitWidth: f,
  onFitPage: d,
  compact: u = !1,
  className: m
}) {
  const [l, p] = D(!1), o = G(null), v = G(null), y = Math.round(Mt(t, s, a) * 100), b = x(
    "inline-flex items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
    u ? "h-5 w-5" : "h-7 w-7"
  );
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface px-1 text-fg",
        u ? "h-6 text-[11px]" : "h-8 text-[12px] shadow-tk-xs",
        m
      ),
      children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "缩小",
            "aria-label": "缩小",
            disabled: t <= s + 5e-3,
            onClick: () => n(Mt(kn(t, -1), s, a)),
            className: b,
            children: /* @__PURE__ */ e(_r, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            ref: o,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": l,
            "aria-label": "缩放比例预设",
            onClick: () => p((h) => !h),
            className: x(
              "inline-flex items-center justify-center gap-1 rounded-md px-1.5 font-mono font-medium tabular-nums text-fg transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              u ? "h-5 min-w-[46px] text-[11px]" : "h-7 min-w-[56px] text-[12px]"
            ),
            children: [
              /* @__PURE__ */ r("span", { children: [
                y,
                "%"
              ] }),
              /* @__PURE__ */ e(Je, { className: x("h-3 w-3 text-fg-muted transition-transform", l && "rotate-180") })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "放大",
            "aria-label": "放大",
            disabled: t >= a - 5e-3,
            onClick: () => n(Mt(kn(t, 1), s, a)),
            className: b,
            children: /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" })
          }
        ),
        (d || f) && /* @__PURE__ */ r(oe, { children: [
          /* @__PURE__ */ e("span", { className: "mx-0.5 h-3.5 w-px bg-line" }),
          f && /* @__PURE__ */ e("button", { type: "button", title: "适应宽度", "aria-label": "适应宽度", onClick: f, className: b, children: /* @__PURE__ */ e(En, { className: "h-3.5 w-3.5" }) }),
          d && /* @__PURE__ */ e("button", { type: "button", title: "适应整页", "aria-label": "适应整页", onClick: d, className: b, children: /* @__PURE__ */ e(Tn, { className: "h-3.5 w-3.5" }) })
        ] }),
        /* @__PURE__ */ r(
          Te,
          {
            open: l,
            onClose: () => p(!1),
            triggerRef: o,
            floatingRef: v,
            placement: "top",
            align: "center",
            minWidth: 168,
            offset: 8,
            estimatedHeight: 240,
            popoverMode: "auto",
            role: "menu",
            "aria-label": "缩放预设",
            onKeyDown: (h) => {
              lt(h, v.current, '[role="menuitem"]', {
                orientation: "vertical",
                loop: !0
              });
            },
            className: "min-w-[168px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
            children: [
              i.map((h) => {
                const g = Math.abs(h - t) < 0.02;
                return /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    onClick: () => {
                      n(Mt(h, s, a)), p(!1);
                    },
                    className: x(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[12px] transition-colors focus-visible:bg-subtle focus-visible:outline-none",
                      g ? "bg-brand-soft font-semibold text-brand" : "text-fg hover:bg-subtle"
                    ),
                    children: [
                      /* @__PURE__ */ r("span", { children: [
                        Math.round(h * 100),
                        "%"
                      ] }),
                      h === 1 && /* @__PURE__ */ e("span", { className: "font-sans text-[10.5px] text-fg-muted", children: "原始大小" })
                    ]
                  },
                  h
                );
              }),
              (f || d) && /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }),
              f && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    f(), p(!1);
                  },
                  className: "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none",
                  children: [
                    /* @__PURE__ */ e("span", { children: "适应宽度" }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-fg-muted", children: "Shift+1" })
                  ]
                }
              ),
              d && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    d(), p(!1);
                  },
                  className: "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none",
                  children: [
                    /* @__PURE__ */ e("span", { children: "适应整页" }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-fg-muted", children: "Ctrl+0" })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Jo({ left: t, center: n, right: s, className: a }) {
  return /* @__PURE__ */ r(
    "div",
    {
      className: x(
        "flex h-7 w-full shrink-0 items-center justify-between gap-2 overflow-hidden border-t border-line bg-surface px-2.5 text-[11px] text-fg-secondary select-none sm:gap-3 sm:px-3",
        a
      ),
      children: [
        /* @__PURE__ */ e("div", { className: "flex min-w-0 flex-1 items-center gap-2 overflow-hidden sm:gap-2.5", children: t }),
        n && /* @__PURE__ */ e("div", { className: "hidden min-w-0 items-center gap-2 md:flex", children: n }),
        /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1.5 sm:gap-2", children: s })
      ]
    }
  );
}
function ed({ icon: t, children: n, active: s, onClick: a, title: i, className: f }) {
  const d = x(
    "inline-flex h-5 items-center gap-1 rounded px-1.5 text-[11px] tabular-nums transition-colors",
    s ? "bg-brand-soft font-medium text-brand" : "text-fg-secondary",
    a && !s && "cursor-pointer hover:bg-subtle hover:text-fg",
    f
  );
  return a ? /* @__PURE__ */ r("button", { type: "button", title: i, onClick: a, className: d, children: [
    t,
    /* @__PURE__ */ e("span", { children: n })
  ] }) : /* @__PURE__ */ r("span", { title: i, className: d, children: [
    t,
    /* @__PURE__ */ e("span", { children: n })
  ] });
}
const Cl = {
  default: void 0,
  temperature: "linear-gradient(90deg, #3b82f6 0%, #94a3b8 50%, #f59e0b 100%)",
  tint: "linear-gradient(90deg, #22c55e 0%, #94a3b8 50%, #ec4899 100%)",
  saturation: "linear-gradient(90deg, #64748b 0%, #38bdf8 50%, #f43f5e 100%)",
  exposure: "linear-gradient(90deg, #0f172a 0%, #64748b 50%, #f8fafc 100%)",
  hue: "linear-gradient(90deg, #ef4444 0%, #eab308 17%, #22c55e 33%, #06b6d4 50%, #3b82f6 67%, #a855f7 83%, #ef4444 100%)"
};
function td({
  label: t,
  value: n,
  min: s,
  max: a,
  step: i = 1,
  defaultValue: f = 0,
  unit: d = "",
  decimals: u,
  trackStyle: m = "default",
  disabled: l = !1,
  formatValue: p,
  onChange: o,
  onCommit: v,
  className: y
}) {
  const [b, h] = D(!1), [g, c] = D(""), w = G(null), N = G(null), k = Math.max(s, Math.min(a, Number.isFinite(n) ? n : f)), A = Math.max(1e-6, a - s), L = (k - s) / A * 100, j = s < 0 && a > 0, T = j ? (0 - s) / A * 100 : 0, O = u ?? (i < 0.1 ? 2 : i < 1 ? 1 : 0), S = p ? p(k) : `${j && k > 0 ? "+" : ""}${k.toFixed(O)}${d}`, I = (z) => {
    const _ = Math.max(s, Math.min(a, z));
    return Number((Math.round(_ / i) * i).toFixed(4));
  };
  V(() => {
    b && w.current && (w.current.focus(), w.current.select());
  }, [b]);
  const C = () => {
    h(!1);
    const z = Number.parseFloat(g.replace(/[^\d.+-]/g, ""));
    if (Number.isFinite(z)) {
      const _ = I(z);
      o(_), v == null || v(_);
    }
  }, $ = () => {
    if (l) return;
    const z = I(f);
    o(z), v == null || v(z);
  }, R = (z) => {
    if (l) return;
    z.currentTarget.setPointerCapture(z.pointerId), N.current = { startX: z.clientX, startVal: k, moved: !1 };
    const H = (U) => {
      const Y = N.current;
      if (!Y) return;
      const Q = U.clientX - Y.startX;
      if (Math.abs(Q) > 2 && (Y.moved = !0), !Y.moved) return;
      const ie = U.shiftKey ? 0.25 : 1, le = I(Y.startVal + Q / 160 * A * ie);
      o(le);
    }, q = () => {
      const U = N.current;
      N.current = null, window.removeEventListener("pointermove", H), window.removeEventListener("pointerup", q), U != null && U.moved && (v == null || v(k));
    };
    window.addEventListener("pointermove", H), window.addEventListener("pointerup", q);
  }, E = Cl[m], M = Math.abs(k - f) > i / 10;
  return /* @__PURE__ */ r("div", { className: x("flex flex-col gap-1.5 select-none", l && "opacity-50", y), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-[12px]", children: [
      /* @__PURE__ */ e(
        "span",
        {
          onPointerDown: R,
          onDoubleClick: $,
          title: "左右拖拽微调（按住 Shift 精细调节），双击恢复默认",
          className: x(
            "truncate font-medium text-fg-secondary transition-colors",
            !l && "cursor-ew-resize hover:text-fg"
          ),
          children: t
        }
      ),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
        M && !l && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "恢复默认值",
            "aria-label": `重置${t}`,
            onClick: $,
            className: "inline-flex h-4 w-4 items-center justify-center rounded text-fg-muted transition-colors hover:bg-subtle hover:text-brand",
            children: /* @__PURE__ */ e(zt, { className: "h-2.5 w-2.5" })
          }
        ),
        b ? /* @__PURE__ */ e(
          "input",
          {
            ref: w,
            value: g,
            onChange: (z) => c(z.target.value),
            onBlur: C,
            onKeyDown: (z) => {
              Ce(z) || (z.key === "Enter" && C(), z.key === "Escape" && h(!1));
            },
            className: "h-5 w-16 rounded border border-brand bg-surface px-1.5 text-right font-mono text-[11px] text-fg outline-none"
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: l,
            onClick: () => {
              c(String(k)), h(!0);
            },
            onDoubleClick: $,
            className: "rounded px-1 py-0.5 font-mono text-[11px] tabular-nums text-fg transition-colors hover:bg-subtle",
            children: S
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "relative flex h-4 items-center", children: [
      /* @__PURE__ */ r(
        "div",
        {
          className: "relative h-1.5 w-full overflow-hidden rounded-full bg-subtle",
          style: E ? { background: E } : void 0,
          children: [
            !E && /* @__PURE__ */ e(
              "div",
              {
                className: "absolute top-0 bottom-0 rounded-full bg-brand",
                style: j ? { left: `${Math.min(T, L)}%`, width: `${Math.abs(L - T)}%` } : { left: 0, width: `${L}%` }
              }
            ),
            j && /* @__PURE__ */ e(
              "span",
              {
                className: "pointer-events-none absolute top-0 bottom-0 w-px bg-fg/40",
                style: { left: `${T}%` }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ e(
        "span",
        {
          className: "pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white shadow-tk-xs transition-transform",
          style: { left: `${L}%` }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          type: "range",
          "aria-label": t,
          disabled: l,
          min: s,
          max: a,
          step: i,
          value: k,
          onChange: (z) => o(Number(z.target.value)),
          onMouseUp: (z) => v == null ? void 0 : v(Number(z.currentTarget.value)),
          onTouchEnd: (z) => v == null ? void 0 : v(Number(z.currentTarget.value)),
          onDoubleClick: $,
          className: "absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        }
      )
    ] })
  ] });
}
function rd({
  open: t,
  query: n,
  onQueryChange: s,
  totalMatches: a,
  activeIndex: i,
  onPrev: f,
  onNext: d,
  onClose: u,
  placeholder: m = "查找节点、文本或属性...",
  caseSensitive: l,
  onToggleCaseSensitive: p,
  testId: o,
  inputTestId: v,
  counterTestId: y,
  className: b
}) {
  const h = G(null);
  if (as(t, u, 70), V(() => {
    t && window.requestAnimationFrame(() => {
      var w, N;
      (w = h.current) == null || w.focus(), (N = h.current) == null || N.select();
    });
  }, [t]), !t) return null;
  const c = n.trim().length > 0 ? a === 0 ? "无结果" : `${Math.min(i + 1, a)} / ${a}` : "";
  return /* @__PURE__ */ r(
    "div",
    {
      role: "search",
      "data-testid": o,
      onPointerDown: (w) => w.stopPropagation(),
      onDoubleClick: (w) => w.stopPropagation(),
      className: x(
        "inline-flex items-center gap-1 rounded-xl border border-line bg-elevated/95 px-2.5 py-1.5 shadow-tk-lg backdrop-blur-md animate-tk-menu-in",
        b
      ),
      children: [
        /* @__PURE__ */ e(yt, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: h,
            type: "text",
            "data-testid": v,
            value: n,
            onChange: (w) => s(w.target.value),
            onKeyDown: (w) => {
              Ce(w) || (w.key === "Enter" ? (w.preventDefault(), w.shiftKey ? f() : d()) : w.key === "ArrowDown" ? (w.preventDefault(), d()) : w.key === "ArrowUp" && (w.preventDefault(), f()));
            },
            placeholder: m,
            className: "w-44 bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none sm:w-52"
          }
        ),
        c && /* @__PURE__ */ e(
          "span",
          {
            "data-testid": y,
            className: x(
              "shrink-0 px-1 font-mono text-[11px] tabular-nums",
              a === 0 ? "text-red-600 dark:text-red-400" : "text-fg-muted"
            ),
            children: c
          }
        ),
        p && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "区分大小写",
            "aria-pressed": l,
            onClick: p,
            className: x(
              "inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-semibold transition-colors",
              l ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
            ),
            children: "Aa"
          }
        ),
        /* @__PURE__ */ e("span", { className: "mx-0.5 h-3.5 w-px bg-line" }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "上一个 (Shift+Enter)",
            "aria-label": "上一个匹配项",
            disabled: a === 0,
            onClick: f,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
            children: /* @__PURE__ */ e(Rr, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "下一个 (Enter)",
            "aria-label": "下一个匹配项",
            disabled: a === 0,
            onClick: d,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
            children: /* @__PURE__ */ e(Je, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "关闭 (Esc)",
            "aria-label": "关闭查找栏",
            onClick: u,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
            children: /* @__PURE__ */ e(de, { className: "h-3.5 w-3.5" })
          }
        )
      ]
    }
  );
}
function nd({
  open: t,
  onClose: n,
  title: s = "快捷键速查表",
  description: a = "掌握高频键盘操作，大幅提升画布与工作台编辑效率。",
  categories: i,
  headerExtra: f
}) {
  return /* @__PURE__ */ e(yr, { open: t, onOpenChange: (d) => {
    d || n();
  }, title: s, description: a, size: "lg", children: /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    f && /* @__PURE__ */ e("div", { className: "rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5", children: f }),
    /* @__PURE__ */ e("div", { className: "grid gap-4 md:grid-cols-2", children: i.map((d) => /* @__PURE__ */ r(
      "div",
      {
        className: "rounded-xl border border-line bg-surface p-3.5",
        children: [
          /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-brand", children: [
            /* @__PURE__ */ e(Qs, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ e("span", { children: d.title })
          ] }),
          /* @__PURE__ */ e("div", { className: "space-y-1.5", children: d.items.map((u) => /* @__PURE__ */ r(
            "div",
            {
              className: "flex items-center justify-between gap-3 rounded-lg px-1.5 py-1 text-[12.5px] transition-colors hover:bg-subtle/70",
              children: [
                /* @__PURE__ */ e("span", { className: "text-fg-secondary", children: u.label }),
                /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: u.keys.map((m, l) => /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1", children: [
                  l > 0 && /* @__PURE__ */ e("span", { className: "text-[10px] text-fg-muted", children: u.separator ?? "+" }),
                  /* @__PURE__ */ e(ri, { children: m })
                ] }, `${m}-${l}`)) })
              ]
            },
            `${d.title}-${u.label}`
          )) })
        ]
      },
      d.title
    )) })
  ] }) });
}
function sd({
  title: t,
  icon: n,
  extra: s,
  defaultOpen: a = !0,
  collapsible: i = !0,
  children: f,
  className: d
}) {
  const [u, m] = D(a);
  return /* @__PURE__ */ r("section", { className: x("border-b border-line last:border-b-0", d), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 px-3 py-2", children: [
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          disabled: !i,
          "aria-expanded": i ? u : void 0,
          onClick: () => i && m((l) => !l),
          className: x(
            "flex min-w-0 flex-1 items-center gap-1.5 rounded text-left text-[12px] font-semibold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            i ? "cursor-pointer" : "cursor-default"
          ),
          children: [
            i && /* @__PURE__ */ e(
              et,
              {
                className: x("h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-200", u && "rotate-90")
              }
            ),
            n && /* @__PURE__ */ e("span", { className: "shrink-0 text-fg-muted", children: n }),
            /* @__PURE__ */ e("span", { className: "truncate", children: t })
          ]
        }
      ),
      s && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1", children: s })
    ] }),
    u && /* @__PURE__ */ e("div", { className: "space-y-2.5 px-3 pb-3 pt-0.5", children: f })
  ] });
}
function ad({ label: t, children: n, className: s }) {
  return /* @__PURE__ */ r("div", { className: x("grid grid-cols-[76px_minmax(0,1fr)] items-center gap-2", s), children: [
    /* @__PURE__ */ e("span", { className: "truncate text-[12px] text-fg-secondary", children: t }),
    /* @__PURE__ */ e("div", { className: "min-w-0", children: n })
  ] });
}
function Sl(t, n, s) {
  const a = n.trim().toLowerCase(), i = (f) => {
    var u;
    const d = [];
    for (const m of f) {
      const l = m.children ? i(m.children) : void 0, p = !a || m.name.toLowerCase().includes(a) || (((u = m.meta) == null ? void 0 : u.toLowerCase().includes(a)) ?? !1), o = s === "all" || m.type === s;
      (p && o || l && l.length > 0) && d.push({ ...m, children: l });
    }
    return d;
  };
  return i(t);
}
function id({
  items: t,
  selectedIds: n,
  onSelect: s,
  onToggleVisible: a,
  onToggleLock: i,
  onReorder: f,
  onContextMenu: d,
  searchable: u = !0,
  filterOptions: m,
  emptyText: l = "暂无图层",
  className: p
}) {
  const [o, v] = D(""), [y, b] = D("all"), [h, g] = D(() => {
    const O = {}, S = (I) => {
      var C;
      for (const $ of I)
        (C = $.children) != null && C.length && (O[$.id] = !0, S($.children));
    };
    return S(t), O;
  }), [c, w] = D(null), [N, k] = D(null), A = be(
    () => Sl(t, o, y),
    [t, o, y]
  ), L = be(() => new Set(n), [n]), j = (O, S) => {
    if (O.metaKey || O.ctrlKey) {
      const I = L.has(S) ? n.filter((C) => C !== S) : [...n, S];
      s(I);
    } else
      s([S]);
  }, T = (O, S = 0) => O.map((I) => {
    var z;
    const C = !!((z = I.children) != null && z.length), $ = h[I.id] ?? !0, R = L.has(I.id), E = I.visible === !1, M = I.locked === !0;
    return /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        "div",
        {
          role: "treeitem",
          "aria-selected": R,
          draggable: !!f,
          onDragStart: () => w(I.id),
          onDragOver: (_) => {
            !f || !c || c === I.id || (_.preventDefault(), k(I.id));
          },
          onDragLeave: () => {
            N === I.id && k(null);
          },
          onDrop: (_) => {
            _.preventDefault(), f && c && c !== I.id && f(c, I.id), w(null), k(null);
          },
          onDragEnd: () => {
            w(null), k(null);
          },
          onClick: (_) => j(_, I.id),
          onContextMenu: (_) => d == null ? void 0 : d(_, I),
          style: { paddingLeft: 8 + S * 14 },
          className: x(
            "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg pr-1.5 text-[12px] transition-colors select-none",
            R ? "bg-brand-soft font-medium text-brand" : "text-fg hover:bg-subtle",
            E && "opacity-50",
            N === I.id && "ring-1 ring-brand"
          ),
          children: [
            f && /* @__PURE__ */ e(Nn, { className: "h-3 w-3 shrink-0 text-fg-muted opacity-0 transition-opacity group-hover:opacity-70" }),
            C ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": $ ? "折叠图层组" : "展开图层组",
                onClick: (_) => {
                  _.stopPropagation(), g((H) => ({ ...H, [I.id]: !$ }));
                },
                className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-muted hover:text-fg",
                children: /* @__PURE__ */ e(et, { className: x("h-3 w-3 transition-transform", $ && "rotate-90") })
              }
            ) : /* @__PURE__ */ e("span", { className: "h-4 w-4 shrink-0" }),
            I.thumbnail ? /* @__PURE__ */ e("span", { className: "inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-subtle", children: I.thumbnail }) : /* @__PURE__ */ e("span", { className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted", children: I.icon ?? (C ? $ ? /* @__PURE__ */ e(Mn, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e($n, { className: "h-3.5 w-3.5" }) : null) }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: I.name }),
            I.meta && /* @__PURE__ */ e("span", { className: "hidden shrink-0 font-mono text-[10px] text-fg-muted group-hover:hidden sm:inline", children: I.meta }),
            /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-0.5", children: [
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: M ? "解锁图层" : "锁定图层",
                  "aria-label": M ? "解锁图层" : "锁定图层",
                  onClick: (_) => {
                    _.stopPropagation(), i(I.id);
                  },
                  className: x(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    M ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: M ? /* @__PURE__ */ e(_n, { className: "h-3 w-3" }) : /* @__PURE__ */ e(Js, { className: "h-3 w-3" })
                }
              ),
              a && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: E ? "显示图层" : "隐藏图层",
                  "aria-label": E ? "显示图层" : "隐藏图层",
                  onClick: (_) => {
                    _.stopPropagation(), a(I.id);
                  },
                  className: x(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    E ? "text-fg-muted opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: E ? /* @__PURE__ */ e(fr, { className: "h-3 w-3" }) : /* @__PURE__ */ e(Vt, { className: "h-3 w-3" })
                }
              )
            ] })
          ]
        }
      ),
      C && $ && T(I.children, S + 1)
    ] }, I.id);
  });
  return /* @__PURE__ */ r("div", { className: x("flex flex-col rounded-xl border border-line bg-surface", p), children: [
    (u || (m == null ? void 0 : m.length)) && /* @__PURE__ */ r("div", { className: "space-y-2 border-b border-line p-2", children: [
      u && /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(yt, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: o,
            onChange: (O) => v(O.target.value),
            placeholder: "搜索图层或节点...",
            className: "h-7 w-full rounded-lg border border-line bg-canvas pl-7 pr-2 text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        )
      ] }),
      m && m.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1", children: m.map((O) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => b(O.value),
          className: x(
            "rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors",
            y === O.value ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
          ),
          children: O.label
        },
        O.value
      )) })
    ] }),
    /* @__PURE__ */ e("div", { role: "tree", className: "max-h-72 space-y-0.5 overflow-y-auto p-1.5", children: A.length > 0 ? T(A) : /* @__PURE__ */ e("div", { className: "py-6 text-center text-[12px] text-fg-muted", children: l }) })
  ] });
}
function ld({
  spaces: t,
  activeId: n,
  onSelect: s,
  onCreateTeam: a,
  compact: i = !1,
  className: f
}) {
  const [d, u] = D(!1), m = G(null), l = G(null), p = t.find((g) => g.id === n) ?? t[0], o = t.filter((g) => g.kind === "personal"), v = t.filter((g) => g.kind === "team");
  if (!p) return null;
  const y = p.kind === "personal", b = y ? "私有空间 · 仅自己可见" : ["团队空间", p.roleLabel, typeof p.memberCount == "number" ? `${p.memberCount}人` : ""].filter(Boolean).join(" · "), h = (g) => {
    const c = g.id === p.id, w = g.kind === "personal";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": c,
        onClick: () => {
          u(!1), c || s(g.id);
        },
        className: x(
          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
          c ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: x(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                w ? "bg-subtle text-fg-secondary" : "bg-brand-soft text-brand"
              ),
              children: w ? /* @__PURE__ */ e(sn, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(an, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 text-[12.5px] font-semibold", children: [
              /* @__PURE__ */ e("span", { className: "truncate", children: g.name }),
              w && /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-0.5 rounded bg-subtle px-1 py-0.5 text-[10px] font-medium text-fg-muted", children: [
                /* @__PURE__ */ e(_n, { className: "h-2.5 w-2.5" }),
                "私有"
              ] })
            ] }),
            /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: w ? "仅自己可见 · 私有工作空间" : [g.roleLabel ?? "团队成员", typeof g.memberCount == "number" ? `${g.memberCount}人` : ""].filter(Boolean).join(" · ") })
          ] }),
          c && /* @__PURE__ */ e(ke, { className: "h-4 w-4 shrink-0 text-brand" })
        ]
      },
      g.id
    );
  };
  return /* @__PURE__ */ r("div", { className: x("relative", f), children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: m,
        type: "button",
        "aria-haspopup": "listbox",
        "aria-expanded": d,
        onClick: () => u((g) => !g),
        className: x(
          "flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-2 text-left transition-colors hover:border-line-strong hover:bg-subtle/60",
          i && "w-auto justify-center p-1.5"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: x(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                y ? "bg-subtle text-fg-secondary" : "bg-brand text-white"
              ),
              children: y ? /* @__PURE__ */ e(sn, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(an, { className: "h-3.5 w-3.5" })
            }
          ),
          !i && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e("span", { className: "block truncate text-[12.5px] font-semibold text-fg", children: p.name }),
              /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: b })
            ] }),
            /* @__PURE__ */ e(sa, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ e(
      Te,
      {
        open: d,
        onClose: () => u(!1),
        triggerRef: m,
        popoverMode: "auto",
        placement: "top",
        align: "start",
        minWidth: 256,
        offset: 8,
        estimatedHeight: 280,
        children: ({ placement: g }) => /* @__PURE__ */ r(
          "div",
          {
            ref: l,
            role: "listbox",
            "aria-label": "切换个人或团队空间",
            onKeyDown: (c) => {
              l.current && lt(c, l.current, "button:not(:disabled)", {
                orientation: "vertical"
              });
            },
            className: x(
              "min-w-[256px] rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg",
              g === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              o.length > 0 && /* @__PURE__ */ r(oe, { children: [
                /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-1 text-[10.5px] font-semibold text-fg-muted", children: "个人空间" }),
                /* @__PURE__ */ e("div", { className: "space-y-0.5", children: o.map(h) }),
                /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1.5 border-0 border-t border-line" })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-2.5 pb-1 text-[10.5px] font-semibold text-fg-muted", children: [
                /* @__PURE__ */ e("span", { children: "团队空间" }),
                v.length > 0 && /* @__PURE__ */ e("span", { children: v.length })
              ] }),
              /* @__PURE__ */ e("div", { className: "max-h-52 space-y-0.5 overflow-y-auto", children: v.length > 0 ? v.map(h) : /* @__PURE__ */ e("p", { className: "px-2.5 py-2 text-[11.5px] leading-relaxed text-fg-muted", children: "暂无团队空间。创建团队后可邀请成员协作。" }) }),
              a && /* @__PURE__ */ r(oe, { children: [
                /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1.5 border-0 border-t border-line" }),
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      u(!1), a();
                    },
                    className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-brand transition-colors hover:bg-brand-soft",
                    children: [
                      /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" }),
                      /* @__PURE__ */ e("span", { children: "新建团队空间" })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
function od({
  open: t,
  communityEdition: n = !1,
  title: s = "Tokeny 积分余额不足",
  message: a,
  rechargeUrl: i,
  onRecharge: f,
  onConfigureByok: d,
  onSwitchOffline: u,
  onClose: m,
  testId: l = "quota-prompt-card",
  rechargeTestId: p = "quota-recharge-cta",
  className: o
}) {
  return !t || n ? null : /* @__PURE__ */ r(
    "div",
    {
      role: "alert",
      "data-testid": l,
      className: x(
        "w-80 rounded-2xl border border-amber-500/35 bg-elevated p-4 text-[12px] shadow-tk-lg animate-tk-menu-in-up",
        o
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400", children: [
            /* @__PURE__ */ e(Gt, { className: "h-4 w-4 shrink-0" }),
            /* @__PURE__ */ e("span", { children: s })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭",
              onClick: m,
              className: "inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(de, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ e("p", { className: "mt-1.5 leading-relaxed text-fg-secondary", children: a }),
        /* @__PURE__ */ r("div", { className: "mt-3 flex flex-col gap-1.5", children: [
          (i || f) && (i ? /* @__PURE__ */ r(
            "a",
            {
              href: i,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": p,
              onClick: m,
              className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-brand px-3 font-medium text-white transition-colors hover:bg-brand-hover",
              children: [
                /* @__PURE__ */ e("span", { children: "前往 Tokeny 充值 / 领取积分" }),
                /* @__PURE__ */ e(or, { className: "h-3.5 w-3.5" })
              ]
            }
          ) : /* @__PURE__ */ e(
            X,
            {
              variant: "primary",
              size: "sm",
              trailingIcon: /* @__PURE__ */ e(or, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                f == null || f(), m();
              },
              children: "前往 Tokeny 充值 / 领取积分"
            }
          )),
          d && /* @__PURE__ */ e(
            X,
            {
              variant: "secondary",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Bn, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                d(), m();
              },
              children: "配置自有 API Key / 本地 Ollama (BYOK)"
            }
          ),
          u && /* @__PURE__ */ e(
            X,
            {
              variant: "soft",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Le, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                u(), m();
              },
              children: "切换离线基础规则模式"
            }
          )
        ] })
      ]
    }
  );
}
function dd({
  productName: t,
  tagline: n = "一个 Tokeny 账号，畅通矩阵全线云端空间与 AI 积分网关。",
  benefits: s = [
    "本地单二进制与云端团队空间无缝切换，草稿实时保存不丢失",
    "内置多模型 AI 助手与统一 Tokeny 积分计量，支持 BYOK 逃生",
    "企业级权限隔离、多人协作分享与高清无损多格式导出"
  ],
  ssoEnabled: a = !0,
  providerName: i = "Tokeny",
  onSsoLogin: f,
  onLocalSubmit: d,
  onAutoLogin: u,
  autoLoginLabel: m = "一键快速进入体验空间",
  onBackHome: l,
  themeMode: p,
  onToggleTheme: o,
  testId: v = "sso-login-gate",
  className: y
}) {
  const b = fe(), [h, g] = D("login"), [c, w] = D(""), [N, k] = D(""), [A, L] = D(!1), [j, T] = D(""), [O, S] = D(!1), [I, C] = D(null), $ = async (R) => {
    if (R.preventDefault(), !(O || !d)) {
      if (!c.trim() || !N.trim()) {
        C("请输入完整的邮箱与密码");
        return;
      }
      S(!0), C(null);
      try {
        await d({
          mode: h,
          email: c.trim(),
          password: N,
          displayName: h === "register" ? j.trim() : void 0
        });
      } catch (E) {
        C(E instanceof Error ? E.message : "认证失败，请重试");
      } finally {
        S(!1);
      }
    }
  };
  return /* @__PURE__ */ r(
    "div",
    {
      "data-testid": v,
      className: x(
        "overflow-hidden rounded-2xl border border-line bg-surface shadow-tk-md",
        y
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between border-b border-line px-5 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ e(cr, { size: 26 }),
            /* @__PURE__ */ e("span", { className: "text-[14px] font-semibold text-fg", children: t })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
            l && /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", onClick: l, children: "返回首页" }),
            o && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "切换主题",
                onClick: o,
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-secondary hover:bg-subtle hover:text-fg",
                children: p === "dark" ? /* @__PURE__ */ e(aa, { className: "h-4 w-4" }) : /* @__PURE__ */ e(ia, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid gap-6 p-6 md:grid-cols-[1.1fr_1fr]", children: [
          /* @__PURE__ */ r("div", { className: "flex flex-col justify-between gap-5", children: [
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand", children: [
                /* @__PURE__ */ e(Le, { className: "h-3 w-3" }),
                i,
                " 统一通行证"
              ] }),
              /* @__PURE__ */ r("h3", { className: "mt-3 text-[20px] font-bold tracking-tight text-fg", children: [
                "欢迎使用 ",
                t
              ] }),
              /* @__PURE__ */ e("p", { className: "mt-1.5 text-[13px] leading-relaxed text-fg-secondary", children: n })
            ] }),
            /* @__PURE__ */ e("ul", { className: "space-y-2.5", children: s.map((R) => /* @__PURE__ */ r("li", { className: "flex items-start gap-2 text-[12.5px] leading-relaxed text-fg-secondary", children: [
              /* @__PURE__ */ e(Zt, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" }),
              /* @__PURE__ */ e("span", { children: R })
            ] }, R)) })
          ] }),
          /* @__PURE__ */ e("div", { className: "rounded-xl border border-line bg-canvas p-5", children: a ? /* @__PURE__ */ r("div", { className: "space-y-4", children: [
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ e("div", { className: "text-[15px] font-semibold text-fg", children: "单点登录工作空间" }),
              /* @__PURE__ */ r("p", { className: "mt-1 text-[12px] text-fg-secondary", children: [
                "通过 ",
                i,
                " SSO 安全授权后将自动返回当前页面。"
              ] })
            ] }),
            /* @__PURE__ */ r(
              X,
              {
                variant: "primary",
                size: "lg",
                className: "w-full",
                leadingIcon: /* @__PURE__ */ e(Ir, { className: "h-4 w-4" }),
                onClick: f,
                children: [
                  "使用 ",
                  i,
                  " 账号一键登录"
                ]
              }
            ),
            d && /* @__PURE__ */ e("div", { className: "text-center text-[11.5px] text-fg-muted", children: "私有化部署环境可使用管理员分配的本地账号登录" })
          ] }) : /* @__PURE__ */ r("form", { onSubmit: $, className: "space-y-3", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-[15px] font-semibold text-fg", children: h === "login" ? "本地账号登录" : "注册本地账号" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    g((R) => R === "login" ? "register" : "login"), C(null);
                  },
                  className: "text-[12px] font-medium text-brand hover:underline",
                  children: h === "login" ? "去注册" : "已有账号？登录"
                }
              )
            ] }),
            h === "register" && /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ e("label", { htmlFor: `${b}-name`, className: "sr-only", children: "显示昵称" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${b}-name`,
                  name: "name",
                  type: "text",
                  autoComplete: "name",
                  value: j,
                  onChange: (R) => T(R.target.value),
                  placeholder: "显示昵称（可选）",
                  className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ e("label", { htmlFor: `${b}-email`, className: "sr-only", children: "工作邮箱" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${b}-email`,
                  name: "email",
                  type: "email",
                  autoComplete: "username",
                  spellCheck: !1,
                  autoCapitalize: "none",
                  required: !0,
                  value: c,
                  onChange: (R) => w(R.target.value),
                  placeholder: "工作邮箱",
                  className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              )
            ] }),
            /* @__PURE__ */ r("div", { className: "relative", children: [
              /* @__PURE__ */ e("label", { htmlFor: `${b}-password`, className: "sr-only", children: "密码" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${b}-password`,
                  name: "password",
                  type: A ? "text" : "password",
                  autoComplete: h === "login" ? "current-password" : "new-password",
                  required: !0,
                  value: N,
                  onChange: (R) => k(R.target.value),
                  placeholder: "密码",
                  className: "h-9 w-full rounded-lg border border-line bg-surface pl-3 pr-9 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": A ? "隐藏密码" : "显示密码",
                  "aria-pressed": A,
                  onClick: () => L((R) => !R),
                  className: "absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                  children: A ? /* @__PURE__ */ e(fr, { className: "h-3.5 w-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ e(Vt, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                }
              )
            ] }),
            I && /* @__PURE__ */ e("p", { role: "alert", className: "text-[12px] text-red-600 dark:text-red-400", children: I }),
            /* @__PURE__ */ e(
              X,
              {
                type: "submit",
                variant: "primary",
                className: "w-full",
                loading: O,
                leadingIcon: h === "login" ? /* @__PURE__ */ e(Ir, { className: "h-4 w-4" }) : /* @__PURE__ */ e(On, { className: "h-4 w-4" }),
                children: h === "login" ? "立即登录" : "创建账号并进入"
              }
            ),
            u && /* @__PURE__ */ e(
              X,
              {
                type: "button",
                variant: "soft",
                size: "sm",
                className: "w-full",
                disabled: O,
                onClick: () => void u(),
                children: m
              }
            )
          ] }) })
        ] })
      ]
    }
  );
}
const is = [
  { value: "member", label: "协同成员" },
  { value: "admin", label: "管理员" },
  { value: "viewer", label: "只读访客" }
];
function cd({
  onSearch: t,
  onAdd: n,
  roleOptions: s = is,
  defaultRole: a = "member",
  title: i = "搜索组织内成员直接加入",
  placeholder: f = "输入姓名或邮箱搜索...",
  className: d
}) {
  const [u, m] = D(""), [l, p] = D(a), [o, v] = D([]), [y, b] = D(!1), [h, g] = D(null), [c, w] = D({});
  V(() => {
    const k = u.trim();
    if (!k) {
      v([]), b(!1);
      return;
    }
    let A = !1;
    b(!0);
    const L = window.setTimeout(async () => {
      try {
        const j = await t(k);
        A || v(j);
      } finally {
        A || b(!1);
      }
    }, 220);
    return () => {
      A = !0, window.clearTimeout(L);
    };
  }, [u, t]);
  const N = async (k) => {
    var A;
    if (!h) {
      g(k.id);
      try {
        if (await n(k, l) !== !1) {
          const j = ((A = s.find((T) => T.value === l)) == null ? void 0 : A.label) ?? l;
          w((T) => ({ ...T, [k.id]: j }));
        }
      } finally {
        g(null);
      }
    }
  };
  return /* @__PURE__ */ r("div", { className: x("space-y-3 rounded-xl border border-line bg-subtle/40 p-3.5", d), children: [
    /* @__PURE__ */ e("div", { className: "flex items-center justify-between gap-2 text-[12.5px] font-semibold text-fg", children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ e(On, { className: "h-3.5 w-3.5 text-brand" }),
      /* @__PURE__ */ e("span", { children: i })
    ] }) }),
    /* @__PURE__ */ r("div", { className: "grid gap-2 sm:grid-cols-[1fr_132px]", children: [
      /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(yt, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            "aria-label": f,
            value: u,
            onChange: (k) => m(k.target.value),
            placeholder: f,
            className: "h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        ),
        y && /* @__PURE__ */ e(Pe, { className: "absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-fg-muted" })
      ] }),
      /* @__PURE__ */ e(Bt, { value: l, onValueChange: (k) => k && p(k), options: s, size: "md" })
    ] }),
    u.trim().length > 0 && /* @__PURE__ */ e("div", { className: "max-h-48 divide-y divide-line overflow-y-auto rounded-lg border border-line bg-surface tk-scrollbar", children: o.length === 0 && !y ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-[12px] text-fg-muted", children: "未找到匹配的组织成员" }) : o.map((k) => {
      const A = c[k.id] ?? k.currentRole;
      return /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2.5 px-3 py-2", children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
          /* @__PURE__ */ e(Qt, { name: k.name, src: k.avatarUrl, size: "sm" }),
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "truncate text-[12.5px] font-medium text-fg", children: k.name }),
            k.email && /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: k.email })
          ] })
        ] }),
        A ? /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400", children: [
          /* @__PURE__ */ e(ke, { className: "h-3 w-3" }),
          A
        ] }) : /* @__PURE__ */ e(
          X,
          {
            size: "sm",
            variant: "soft",
            loading: h === k.id,
            onClick: () => void N(k),
            children: "添加"
          }
        )
      ] }, k.id);
    }) })
  ] });
}
function ud({
  links: t,
  onCreateLink: n,
  onRevokeLink: s,
  roleOptions: a = is,
  className: i
}) {
  var y;
  const [f, d] = D(((y = a[0]) == null ? void 0 : y.value) ?? "member"), [u, m] = D("7"), [l, p] = D(null), o = G(null);
  V(() => () => {
    o.current !== null && window.clearTimeout(o.current);
  }, []);
  const v = async (b) => {
    const h = await xr(b.url);
    p({ id: b.id, status: h ? "copied" : "failed" }), vt(h ? "已复制邀请链接" : "复制失败，请手动复制"), o.current !== null && window.clearTimeout(o.current), o.current = window.setTimeout(() => {
      p((g) => (g == null ? void 0 : g.id) === b.id ? null : g);
    }, 1800);
  };
  return /* @__PURE__ */ r("div", { className: x("space-y-3 rounded-xl border border-line bg-surface p-3.5", i), children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ r("div", { className: "inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-fg", children: [
        /* @__PURE__ */ e(ea, { className: "h-3.5 w-3.5 text-brand" }),
        /* @__PURE__ */ e("span", { children: "团队邀请链接" })
      ] }),
      n && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ e(Bt, { value: f, onValueChange: (b) => b && d(b), options: a, size: "sm", className: "w-28" }),
        /* @__PURE__ */ e(
          Bt,
          {
            value: u,
            onValueChange: (b) => b && m(b),
            size: "sm",
            className: "w-24",
            options: [
              { value: "1", label: "1 天有效" },
              { value: "7", label: "7 天有效" },
              { value: "30", label: "30 天有效" }
            ]
          }
        ),
        /* @__PURE__ */ e(
          X,
          {
            size: "sm",
            variant: "primary",
            leadingIcon: /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" }),
            onClick: () => n({ role: f, expiresInDays: Number(u) }),
            children: "生成链接"
          }
        )
      ] })
    ] }),
    t.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-lg border border-dashed border-line py-5 text-center text-[12px] text-fg-muted", children: "暂无有效邀请链接，点击上方按钮即可生成" }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: t.map((b) => /* @__PURE__ */ r(
      "div",
      {
        className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-subtle/40 px-3 py-2",
        children: [
          /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e("div", { className: "truncate font-mono text-[12px] text-fg", children: b.url }),
            /* @__PURE__ */ r("div", { className: "mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted", children: [
              /* @__PURE__ */ e("span", { className: "rounded bg-brand-soft px-1.5 py-0.5 font-medium text-brand", children: b.roleLabel }),
              /* @__PURE__ */ e("span", { children: b.expiresLabel }),
              typeof b.usedCount == "number" && /* @__PURE__ */ r("span", { children: [
                "已加入 ",
                b.usedCount,
                b.maxUses ? `/${b.maxUses}` : "",
                " 人"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1", children: [
            /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: "secondary",
                leadingIcon: (l == null ? void 0 : l.id) === b.id && l.status === "copied" ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ e(ur, { className: "h-3.5 w-3.5" }),
                onClick: () => void v(b),
                children: (l == null ? void 0 : l.id) === b.id ? l.status === "copied" ? "已复制" : "复制失败" : "复制"
              }
            ),
            s && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: "撤销该邀请链接",
                "aria-label": "撤销链接",
                onClick: () => s(b.id),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-red-500/12 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:hover:text-red-400",
                children: /* @__PURE__ */ e(Wt, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ]
      },
      b.id
    )) })
  ] });
}
const El = [
  { id: "all", label: "全部" },
  { id: "unread", label: "未读" },
  { id: "mention", label: "@我" },
  { id: "approval", label: "审批" }
], Tl = {
  system: { label: "系统", cls: "bg-subtle text-fg-secondary" },
  mention: { label: "@提及", cls: "bg-brand-soft text-brand" },
  approval: { label: "审批", cls: "bg-amber-500/12 text-amber-600 dark:text-amber-400" },
  comment: { label: "评论", cls: "bg-sky-500/12 text-sky-600 dark:text-sky-400" }
};
function fd({
  items: t,
  onToggleRead: n,
  onMarkAllRead: s,
  onUndoMarkAllRead: a,
  onItemClick: i,
  onRefresh: f,
  className: d
}) {
  const [u, m] = D(!1), [l, p] = D("all"), [o, v] = D(null), y = be(() => t.filter((c) => !c.read), [t]), b = y.length, h = be(() => l === "unread" ? t.filter((c) => !c.read) : l === "mention" ? t.filter((c) => c.category === "mention") : l === "approval" ? t.filter((c) => c.category === "approval") : t, [t, l]), g = () => {
    const c = y.map((w) => w.id);
    c.length !== 0 && (s == null || s(), a && v(c));
  };
  return /* @__PURE__ */ r("div", { className: x("inline-flex", d), children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-label": `通知中心${b > 0 ? `，${b} 条未读` : ""}`,
        onClick: () => m(!0),
        className: "relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-secondary transition-colors hover:bg-subtle hover:text-fg",
        children: [
          /* @__PURE__ */ e(ta, { className: "h-4 w-4" }),
          b > 0 && /* @__PURE__ */ e("span", { className: "absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white", children: b > 99 ? "99+" : b })
        ]
      }
    ),
    /* @__PURE__ */ e(
      Qn,
      {
        open: u,
        onClose: () => m(!1),
        title: "通知中心",
        description: b > 0 ? `当前有 ${b} 条未读消息` : "全部消息均已读",
        size: "md",
        children: /* @__PURE__ */ r("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1 rounded-lg bg-subtle p-1", children: El.map((c) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => p(c.id),
                className: x(
                  "rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                  l === c.id ? "bg-surface text-fg shadow-tk-xs" : "text-fg-secondary hover:text-fg"
                ),
                children: [
                  c.label,
                  c.id === "unread" && b > 0 && /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[10.5px] text-brand", children: b })
                ]
              },
              c.id
            )) }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
              f && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: "刷新",
                  "aria-label": "刷新通知",
                  onClick: f,
                  className: "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted hover:bg-subtle hover:text-fg",
                  children: /* @__PURE__ */ e(mr, { className: "h-3.5 w-3.5" })
                }
              ),
              s && b > 0 && /* @__PURE__ */ e(
                X,
                {
                  size: "sm",
                  variant: "ghost",
                  leadingIcon: /* @__PURE__ */ e(ra, { className: "h-3.5 w-3.5" }),
                  onClick: g,
                  children: "全部已读"
                }
              )
            ] })
          ] }),
          o && o.length > 0 && a && /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-xl border border-brand/25 bg-brand-soft px-3 py-2 text-[12px] text-brand", children: [
            /* @__PURE__ */ r("span", { children: [
              "已将 ",
              o.length,
              " 条通知标为已读"
            ] }),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => {
                  a(o), v(null);
                },
                className: "inline-flex items-center gap-1 font-semibold hover:underline",
                children: [
                  /* @__PURE__ */ e(zt, { className: "h-3 w-3" }),
                  "撤销"
                ]
              }
            )
          ] }),
          h.length === 0 ? /* @__PURE__ */ r("div", { className: "flex flex-col items-center justify-center py-12 text-center text-fg-muted", children: [
            /* @__PURE__ */ e(na, { className: "h-8 w-8 opacity-40" }),
            /* @__PURE__ */ e("p", { className: "mt-2 text-[12.5px]", children: "当前分组暂无通知" })
          ] }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: h.map((c) => {
            const w = Tl[c.category];
            return /* @__PURE__ */ r(
              "div",
              {
                onClick: () => i == null ? void 0 : i(c),
                className: x(
                  "group relative rounded-xl border p-3 transition-colors",
                  c.read ? "border-line bg-surface hover:bg-subtle/50" : "border-brand/25 bg-brand-soft/30 hover:bg-brand-soft/50",
                  i && "cursor-pointer"
                ),
                children: [
                  /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
                      !c.read && /* @__PURE__ */ e("span", { className: "h-2 w-2 shrink-0 rounded-full bg-brand" }),
                      /* @__PURE__ */ e("span", { className: x("rounded px-1.5 py-0.5 text-[10.5px] font-medium", w.cls), children: w.label }),
                      /* @__PURE__ */ e("span", { className: "text-[13px] font-semibold text-fg", children: c.title })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "shrink-0 text-[11px] text-fg-muted", children: c.time })
                  ] }),
                  c.description && /* @__PURE__ */ e("p", { className: "mt-1.5 text-[12px] leading-relaxed text-fg-secondary", children: c.description }),
                  /* @__PURE__ */ r("div", { className: "mt-2 flex items-center justify-between text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: c.actor ?? "Tokeny 通知" }),
                    n && /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: (N) => {
                          N.stopPropagation(), n(c.id, !c.read);
                        },
                        className: "font-medium text-brand opacity-0 transition-opacity hover:underline focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover:opacity-100",
                        children: c.read ? "标为未读" : "标为已读"
                      }
                    )
                  ] })
                ]
              },
              c.id
            );
          }) })
        ] })
      }
    )
  ] });
}
function bd({
  title: t,
  subtitle: n,
  updatedAt: s,
  badge: a,
  thumbnail: i,
  starred: f,
  onToggleStar: d,
  onOpen: u,
  menuItems: m,
  footerExtra: l,
  selected: p = !1,
  className: o
}) {
  return /* @__PURE__ */ r(
    "article",
    {
      className: x(
        "group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors duration-150 dark:bg-elevated",
        p ? "border-brand ring-2 ring-brand/25 dark:ring-brand/35" : "border-line hover:border-line-strong",
        o
      ),
      children: [
        /* @__PURE__ */ r(
          "div",
          {
            onClick: u,
            className: x(
              "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75",
              u && "cursor-pointer"
            ),
            children: [
              i ? /* @__PURE__ */ e("div", { className: "h-full w-full transition-transform duration-300 group-hover:scale-[1.02]", children: i }) : /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Le, { className: "h-7 w-7 opacity-35" }) }),
              a && /* @__PURE__ */ e("div", { className: "absolute left-2.5 top-2.5 z-10", children: a }),
              d && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: f ? "取消收藏" : "收藏",
                  "aria-label": f ? "取消收藏" : "收藏",
                  "aria-pressed": !!f,
                  onClick: (v) => {
                    v.stopPropagation(), d();
                  },
                  className: x(
                    "absolute right-2.5 top-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface/90 backdrop-blur-sm transition-all focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    f ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 hover:text-fg group-hover:opacity-100"
                  ),
                  children: /* @__PURE__ */ e(Tr, { className: x("h-3.5 w-3.5", f && "fill-current") })
                }
              ),
              u && /* @__PURE__ */ e("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-150 group-hover:bg-black/15 group-hover:opacity-100", children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 rounded-lg bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-fg shadow-tk-sm", children: [
                /* @__PURE__ */ e(Vt, { className: "h-3.5 w-3.5 text-brand" }),
                "打开项目"
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex flex-1 flex-col justify-between gap-2 p-3.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e(
                "h4",
                {
                  onClick: u,
                  className: x(
                    "truncate text-[13.5px] font-semibold text-fg",
                    u && "cursor-pointer hover:text-brand"
                  ),
                  children: t
                }
              ),
              n && /* @__PURE__ */ e("p", { className: "mt-0.5 truncate text-[12px] text-fg-secondary", children: n })
            ] }),
            m && m.length > 0 && /* @__PURE__ */ e(
              Qi,
              {
                align: "end",
                items: m,
                trigger: /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": "更多操作",
                    className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
                    children: /* @__PURE__ */ e(Pr, { className: "h-4 w-4" })
                  }
                )
              }
            )
          ] }),
          (s || l) && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
            /* @__PURE__ */ e("span", { className: "inline-flex items-center gap-1 truncate", children: s && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ e(br, { className: "h-3 w-3 shrink-0" }),
              /* @__PURE__ */ e("span", { children: s })
            ] }) }),
            l && /* @__PURE__ */ e("div", { className: "shrink-0", children: l })
          ] })
        ] })
      ]
    }
  );
}
function md({
  templates: t,
  activeId: n,
  onSelect: s,
  onPreview: a,
  searchable: i = !0,
  columns: f = 3,
  emptyText: d = "没有找到匹配的模板",
  className: u
}) {
  const [m, l] = D(""), [p, o] = D("全部"), v = be(() => {
    const h = /* @__PURE__ */ new Set(["全部"]);
    for (const g of t) h.add(g.category);
    return Array.from(h);
  }, [t]), y = be(() => {
    const h = m.trim().toLowerCase();
    return t.filter((g) => {
      var c, w;
      return p !== "全部" && g.category !== p ? !1 : h ? g.name.toLowerCase().includes(h) || g.category.toLowerCase().includes(h) || (((c = g.description) == null ? void 0 : c.toLowerCase().includes(h)) ?? !1) || (((w = g.tags) == null ? void 0 : w.some((N) => N.toLowerCase().includes(h))) ?? !1) : !0;
    });
  }, [t, m, p]), b = f === 2 ? "sm:grid-cols-2" : f === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return /* @__PURE__ */ r("div", { className: x("space-y-4", u), children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: v.map((h) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => o(h),
          className: x(
            "rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors",
            h === p ? "border-brand bg-brand text-white" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted hover:text-fg dark:border-line/70"
          ),
          children: h
        },
        h
      )) }),
      i && /* @__PURE__ */ r("div", { className: "relative w-full sm:w-56", children: [
        /* @__PURE__ */ e(yt, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            "aria-label": "搜索模板名称或标签",
            value: m,
            onChange: (h) => l(h.target.value),
            placeholder: "搜索模板名称或标签...",
            className: "h-8 w-full rounded-lg border border-line-strong bg-surface pl-8 pr-2.5 text-[12.5px] text-fg shadow-tk-inset placeholder:text-fg-muted focus:border-brand focus:outline-none dark:bg-canvas/70"
          }
        )
      ] })
    ] }),
    y.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-xl border border-dashed border-line py-10 text-center text-[12.5px] text-fg-muted", children: d }) : /* @__PURE__ */ e("div", { className: x("grid gap-3.5", b), children: y.map((h) => {
      const g = h.id === n;
      return /* @__PURE__ */ r(
        "div",
        {
          className: x(
            "group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors dark:bg-elevated",
            g ? "border-brand ring-2 ring-brand/25 dark:ring-brand/35" : "border-line hover:border-line-strong"
          ),
          children: [
            /* @__PURE__ */ r("div", { className: "relative aspect-[16/10] overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75", children: [
              h.preview ?? /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Le, { className: "h-6 w-6 opacity-35" }) }),
              h.badge && /* @__PURE__ */ e("span", { className: "absolute left-2 top-2 rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-white", children: h.badge }),
              g && /* @__PURE__ */ e("span", { className: "absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white", children: /* @__PURE__ */ e(ke, { className: "h-3 w-3" }) })
            ] }),
            /* @__PURE__ */ r("div", { className: "flex flex-1 flex-col justify-between gap-2.5 p-3", children: [
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ e("h5", { className: "truncate text-[13px] font-semibold text-fg", children: h.name }),
                  /* @__PURE__ */ e("span", { className: "shrink-0 text-[10.5px] text-fg-muted", children: h.category })
                ] }),
                h.description && /* @__PURE__ */ e("p", { className: "mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-fg-secondary", children: h.description }),
                h.tags && h.tags.length > 0 && /* @__PURE__ */ e("div", { className: "mt-2 flex flex-wrap gap-1", children: h.tags.map((c) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded border border-line/70 bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-fg-secondary dark:bg-muted/85",
                    children: c
                  },
                  c
                )) })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 pt-1", children: [
                /* @__PURE__ */ e(
                  X,
                  {
                    size: "sm",
                    variant: g ? "soft" : "primary",
                    className: "flex-1",
                    onClick: () => s(h),
                    children: g ? "当前使用中" : "使用模板"
                  }
                ),
                a && /* @__PURE__ */ e(X, { size: "sm", variant: "secondary", onClick: () => a(h), children: "预览" })
              ] })
            ] })
          ]
        },
        h.id
      );
    }) })
  ] });
}
const Dl = {
  neutral: "bg-subtle text-fg-secondary",
  brand: "bg-brand-soft text-brand",
  success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/12 text-amber-500",
  danger: "bg-red-500/12 text-red-600 dark:text-red-400"
};
function pd({
  columns: t,
  onMoveCard: n,
  onAddCard: s,
  onCardClick: a,
  renderCard: i,
  className: f
}) {
  const [d, u] = D(null), [m, l] = D(null), [p, o] = D(null), [v, y] = D(""), b = (h) => {
    const g = v.trim();
    g && s && s(h, g), y(""), o(null);
  };
  return /* @__PURE__ */ e("div", { className: x("flex gap-3.5 overflow-x-auto pb-2", f), children: t.map((h) => {
    const g = m === h.id && d && d.fromCol !== h.id;
    return /* @__PURE__ */ r(
      "div",
      {
        onDragOver: (c) => {
          !n || !d || (c.preventDefault(), l(h.id));
        },
        onDragLeave: () => {
          m === h.id && l(null);
        },
        onDrop: (c) => {
          c.preventDefault(), n && d && d.fromCol !== h.id && n(d.cardId, d.fromCol, h.id), u(null), l(null);
        },
        className: x(
          "flex w-72 shrink-0 flex-col rounded-2xl border bg-subtle/60 p-2.5 transition-colors dark:bg-canvas/70",
          g ? "border-brand bg-brand-soft/35" : "border-line"
        ),
        children: [
          /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center justify-between gap-2 px-1", children: [
            /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "h-2.5 w-2.5 shrink-0 rounded-full",
                  style: { backgroundColor: h.color ?? "rgb(var(--tkui-brand))" }
                }
              ),
              /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: h.title }),
              /* @__PURE__ */ e("span", { className: "rounded-full border border-line/60 bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-fg-muted dark:bg-muted", children: h.items.length })
            ] }),
            s && h.canAdd !== !1 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `在${h.title}添加卡片`,
                onClick: () => {
                  o(h.id), y("");
                },
                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg",
                children: /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-1 flex-col gap-2", children: [
            h.items.map((c) => /* @__PURE__ */ e(
              "div",
              {
                draggable: !!n,
                onDragStart: () => u({ cardId: c.id, fromCol: h.id }),
                onDragEnd: () => {
                  u(null), l(null);
                },
                onClick: () => a == null ? void 0 : a(c, h.id),
                className: x(
                  "rounded-xl border border-line bg-surface p-3 transition-colors hover:border-line-strong dark:bg-elevated",
                  n && "cursor-grab active:cursor-grabbing",
                  a && "cursor-pointer",
                  (d == null ? void 0 : d.cardId) === c.id && "opacity-50"
                ),
                children: i ? i(c, h.id) : /* @__PURE__ */ r("div", { className: "space-y-2", children: [
                  c.tag && /* @__PURE__ */ e(
                    "span",
                    {
                      className: x(
                        "inline-block rounded px-1.5 py-0.5 text-[10.5px] font-medium",
                        Dl[c.tagTone ?? "neutral"]
                      ),
                      children: c.tag
                    }
                  ),
                  /* @__PURE__ */ e("div", { className: "text-[13px] font-medium leading-snug text-fg", children: c.title }),
                  c.description && /* @__PURE__ */ e("p", { className: "line-clamp-2 text-[11.5px] text-fg-secondary", children: c.description }),
                  (c.dueText || c.assignee || c.meta) && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: c.dueText }),
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: c.meta ?? c.assignee })
                  ] })
                ] })
              },
              c.id
            )),
            p === h.id && /* @__PURE__ */ r("div", { className: "rounded-xl border border-brand bg-surface p-2.5", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  autoFocus: !0,
                  type: "text",
                  value: v,
                  onChange: (c) => y(c.target.value),
                  onKeyDown: (c) => {
                    Ce(c) || (c.key === "Enter" && b(h.id), c.key === "Escape" && o(null));
                  },
                  placeholder: "输入任务标题，回车创建...",
                  className: "w-full bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none"
                }
              ),
              /* @__PURE__ */ r("div", { className: "mt-2 flex items-center justify-end gap-1.5", children: [
                /* @__PURE__ */ e(X, { size: "sm", variant: "ghost", onClick: () => o(null), children: "取消" }),
                /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: () => b(h.id), children: "添加" })
              ] })
            ] }),
            s && h.canAdd !== !1 && p !== h.id && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => {
                  o(h.id), y("");
                },
                className: "flex h-8 items-center justify-center gap-1 rounded-xl border border-dashed border-line text-[12px] text-fg-muted transition-colors hover:border-brand/40 hover:bg-surface hover:text-brand",
                children: [
                  /* @__PURE__ */ e(We, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ e("span", { children: "新建卡片" })
                ]
              }
            )
          ] })
        ]
      },
      h.id
    );
  }) });
}
export {
  Go as AI_BLOCK_CATALOG_SCHEMA,
  il as AdaptiveNavigationShell,
  Co as AdaptiveSheet,
  Wo as AiApprovalBar,
  vl as AiBlockRenderer,
  Ro as AiCopilotHeader,
  Uo as AiDraftHighlight,
  Ho as AiGhostInput,
  Yo as AiImagePanel,
  qo as AiPanel,
  Fo as AiPromptBar,
  fl as AiProposalCard,
  Ko as AiSelectionToolbar,
  Po as AiSettingsDrawer,
  pl as AiThoughtChain,
  Lo as AiWorkspaceProvider,
  Pi as Alert,
  ns as AppSwitcher,
  Qt as Avatar,
  po as AvatarGroup,
  Pa as BRAND_PRESETS,
  ut as Badge,
  xo as Banner,
  rl as BottomNavigationBar,
  al as BottomSheet,
  co as Breadcrumb,
  X as Button,
  Rl as ButtonGroup,
  _l as CONTROL_HEIGHT,
  Yn as Calendar,
  Di as Card,
  Li as CardContent,
  $i as CardDescription,
  Bi as CardFooter,
  Ii as CardHeader,
  Mi as CardTitle,
  Fl as CheckableTag,
  Nt as Checkbox,
  Xl as CheckboxGroup,
  Gl as CodeBlock,
  fo as Collapse,
  Jl as ColorPicker,
  Ao as CommandPalette,
  vo as ConfirmDialog,
  Zo as ContextMenu,
  Wl as CopyableText,
  Ul as CountBadge,
  Gr as CreditsPill,
  pn as DEFAULT_POINTS_PER_CREDIT,
  Al as DEFAULT_ZOOM_PRESETS,
  jl as DEFAULT_ZOOM_STEPS,
  io as DataTable,
  no as DatePicker,
  so as DateRangePicker,
  Fi as Descriptions,
  yr as Dialog,
  Hl as Divider,
  Qn as Drawer,
  Qi as DropdownMenu,
  $o as EditorShell,
  Jo as EditorStatusBar,
  ho as EmptyState,
  Vo as ErrorBoundary,
  rd as FindBar,
  Te as FloatingSurface,
  bt as FormField,
  Ve as IconButton,
  go as ImagePreview,
  ql as Input,
  ud as InviteLinkPanel,
  pd as KanbanBoard,
  ri as Kbd,
  Io as LandingHeader,
  id as LayerTree,
  cd as MemberPicker,
  mn as NavigationRail,
  fd as NotificationCenter,
  Vl as NumberInput,
  ro as OtpInput,
  wi as Pagination,
  No as Popconfirm,
  wo as Popover,
  td as ProSlider,
  Xn as Progress,
  yo as PromptDialog,
  ad as PropertyRow,
  sd as PropertySection,
  od as QuotaPromptCard,
  Ql as RadioGroup,
  to as Rate,
  bd as ResourceCard,
  Wi as Result,
  oo as Segmented,
  Bt as Select,
  nd as ShortcutsModal,
  Lt as Skeleton,
  cn as Slider,
  ld as SpaceSwitcher,
  Kl as Splitter,
  dd as SsoLoginGate,
  _i as Statistic,
  ed as StatusBarItem,
  uo as Steps,
  Zl as Switch,
  dl as TOKENY_ECOSYSTEM_APPS,
  ll as TOKENY_MEMBERSHIP_URL,
  So as TOKENY_SITE_URL,
  Eo as TOKENY_SSO_URL,
  lo as Tabs,
  Pl as Tag,
  eo as TagInput,
  md as TemplateGallery,
  Yl as Textarea,
  Ol as ThemeProvider,
  ao as TimePicker,
  Hi as Timeline,
  jo as ToastProvider,
  el as ToastViewport,
  cr as TokenyLogoMark,
  To as TokenyUserMenu,
  ko as Tooltip,
  bo as Tree,
  mo as Upload,
  Do as UserPill,
  fn as WINDOW_BREAKPOINTS,
  Mo as WorkspaceShell,
  Qo as ZoomControlBar,
  vt as announceToScreenReader,
  Mt as clampZoom,
  xi as classifyWidth,
  x as cn,
  xr as copyTextToClipboard,
  Ke as formatDisplayDate,
  hn as formatDisplayEmail,
  gt as formatIsoDate,
  ol as formatTokenyCredits,
  Ce as isImeComposing,
  xl as parseAiBlocks,
  dr as parseFlexibleDate,
  kn as stepZoom,
  Oo as useAiAction,
  _o as useAiContext,
  Bo as useAiWorkspace,
  Jt as useAiWorkspaceOptional,
  gi as useContainerSizeClass,
  as as useEscapeStack,
  zo as useToast,
  ce as useTokenyTheme,
  Xo as useWheelZoom,
  vr as useWindowSizeClass
};
