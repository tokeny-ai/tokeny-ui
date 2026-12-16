var ps = Object.defineProperty;
var hs = (t, r, a) => r in t ? ps(t, r, { enumerable: !0, configurable: !0, writable: !0, value: a }) : t[r] = a;
var br = (t, r, a) => hs(t, typeof r != "symbol" ? r + "" : r, a);
import { useState as $, useEffect as X, useCallback as Re, createContext as Ir, useContext as Tn, useMemo as le, useRef as V, useLayoutEffect as _t, forwardRef as An, useId as ke, Fragment as va, Component as xs } from "react";
import { jsx as e, jsxs as n, Fragment as ae } from "react/jsx-runtime";
import { LoaderCircle as lt, ChevronRight as yt, MoreHorizontal as Dr, Check as ge, X as be, Plus as nt, Search as Ht, AlertTriangle as nr, Sun as Gn, Moon as Yn, Monitor as ya, RotateCcw as Nt, Copy as kt, Palette as vr, ChevronsLeft as wa, ChevronLeft as $r, ChevronsRight as ka, CalendarDays as Na, ChevronDown as ut, ArrowRight as za, Clock as rr, Minus as Mr, UploadCloud as gs, Trash2 as Sn, File as Ca, AlertCircle as Lr, TriangleAlert as vs, CheckCircle2 as hn, Info as Vn, FolderOpen as Sa, Folder as ja, EyeOff as ar, Eye as En, GripVertical as Ta, GripHorizontal as ys, Upload as Bn, Download as $t, SlidersHorizontal as Aa, Type as ws, FileJson as ks, FileCode2 as Ns, FileType as zs, Settings2 as qn, Sparkles as Ye, Layers as Ea, Pipette as Cs, Star as yr, Columns3 as Ss, ArrowUp as Ia, ArrowDown as js, RefreshCw as cn, Minimize2 as Da, Maximize2 as $a, Filter as Gr, ChevronUp as Pr, ArrowUpDown as Ts, Pencil as Ma, ZoomOut as As, ZoomIn as Es, RotateCw as Is, ShieldAlert as Ds, XCircle as sr, PanelLeftOpen as $s, PanelLeftClose as Ms, Menu as Yr, Grid2x2 as Ls, Zap as bn, ArrowLeft as Ps, LogIn as wr, Settings as Fs, Crown as Os, ExternalLink as jn, LogOut as Rs, Eraser as Fr, PictureInPicture2 as La, PanelRight as Pa, MessageSquare as Bs, GitPullRequestArrow as _s, KeyRound as Or, ShieldCheck as Fa, Brain as Oa, Wrench as Ra, GitBranch as Hs, ThumbsUp as Us, ThumbsDown as Ks, ImagePlus as Ba, Wand2 as Vs, Square as Ws, WandSparkles as qr, Dices as Gs, AlertOctagon as Ys, Keyboard as qs, Lock as _a, Unlock as Zs, Link2 as Js, UserPlus as Ha, Bell as Xs, CheckCheck as Qs, Inbox as ei, User as Zr, Users as Jr, ChevronsUpDown as ti, Plug as kn } from "lucide-react";
import { createPortal as In } from "react-dom";
function Ua(t) {
  var r, a, s = "";
  if (typeof t == "string" || typeof t == "number") s += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var i = t.length;
    for (r = 0; r < i; r++) t[r] && (a = Ua(t[r])) && (s && (s += " "), s += a);
  } else for (a in t) t[a] && (s && (s += " "), s += a);
  return s;
}
function ni() {
  for (var t, r, a = 0, s = "", i = arguments.length; a < i; a++) (t = arguments[a]) && (r = Ua(t)) && (s && (s += " "), s += r);
  return s;
}
const Rr = "-", ri = (t) => {
  const r = si(t), {
    conflictingClassGroups: a,
    conflictingClassGroupModifiers: s
  } = t;
  return {
    getClassGroupId: (l) => {
      const u = l.split(Rr);
      return u[0] === "" && u.length !== 1 && u.shift(), Ka(u, r) || ai(l);
    },
    getConflictingClassGroupIds: (l, u) => {
      const m = a[l] || [];
      return u && s[l] ? [...m, ...s[l]] : m;
    }
  };
}, Ka = (t, r) => {
  var l;
  if (t.length === 0)
    return r.classGroupId;
  const a = t[0], s = r.nextPart.get(a), i = s ? Ka(t.slice(1), s) : void 0;
  if (i)
    return i;
  if (r.validators.length === 0)
    return;
  const d = t.join(Rr);
  return (l = r.validators.find(({
    validator: u
  }) => u(d))) == null ? void 0 : l.classGroupId;
}, Xr = /^\[(.+)\]$/, ai = (t) => {
  if (Xr.test(t)) {
    const r = Xr.exec(t)[1], a = r == null ? void 0 : r.substring(0, r.indexOf(":"));
    if (a)
      return "arbitrary.." + a;
  }
}, si = (t) => {
  const {
    theme: r,
    prefix: a
  } = t, s = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return li(Object.entries(t.classGroups), a).forEach(([d, l]) => {
    kr(l, s, d, r);
  }), s;
}, kr = (t, r, a, s) => {
  t.forEach((i) => {
    if (typeof i == "string") {
      const d = i === "" ? r : Qr(r, i);
      d.classGroupId = a;
      return;
    }
    if (typeof i == "function") {
      if (ii(i)) {
        kr(i(s), r, a, s);
        return;
      }
      r.validators.push({
        validator: i,
        classGroupId: a
      });
      return;
    }
    Object.entries(i).forEach(([d, l]) => {
      kr(l, Qr(r, d), a, s);
    });
  });
}, Qr = (t, r) => {
  let a = t;
  return r.split(Rr).forEach((s) => {
    a.nextPart.has(s) || a.nextPart.set(s, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), a = a.nextPart.get(s);
  }), a;
}, ii = (t) => t.isThemeGetter, li = (t, r) => r ? t.map(([a, s]) => {
  const i = s.map((d) => typeof d == "string" ? r + d : typeof d == "object" ? Object.fromEntries(Object.entries(d).map(([l, u]) => [r + l, u])) : d);
  return [a, i];
}) : t, oi = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  const i = (d, l) => {
    a.set(d, l), r++, r > t && (r = 0, s = a, a = /* @__PURE__ */ new Map());
  };
  return {
    get(d) {
      let l = a.get(d);
      if (l !== void 0)
        return l;
      if ((l = s.get(d)) !== void 0)
        return i(d, l), l;
    },
    set(d, l) {
      a.has(d) ? a.set(d, l) : i(d, l);
    }
  };
}, Va = "!", di = (t) => {
  const {
    separator: r,
    experimentalParseClassName: a
  } = t, s = r.length === 1, i = r[0], d = r.length, l = (u) => {
    const m = [];
    let o = 0, p = 0, c;
    for (let x = 0; x < u.length; x++) {
      let f = u[x];
      if (o === 0) {
        if (f === i && (s || u.slice(x, x + d) === r)) {
          m.push(u.slice(p, x)), p = x + d;
          continue;
        }
        if (f === "/") {
          c = x;
          continue;
        }
      }
      f === "[" ? o++ : f === "]" && o--;
    }
    const v = m.length === 0 ? u : u.substring(p), w = v.startsWith(Va), b = w ? v.substring(1) : v, g = c && c > p ? c - p : void 0;
    return {
      modifiers: m,
      hasImportantModifier: w,
      baseClassName: b,
      maybePostfixModifierPosition: g
    };
  };
  return a ? (u) => a({
    className: u,
    parseClassName: l
  }) : l;
}, ci = (t) => {
  if (t.length <= 1)
    return t;
  const r = [];
  let a = [];
  return t.forEach((s) => {
    s[0] === "[" ? (r.push(...a.sort(), s), a = []) : a.push(s);
  }), r.push(...a.sort()), r;
}, ui = (t) => ({
  cache: oi(t.cacheSize),
  parseClassName: di(t),
  ...ri(t)
}), mi = /\s+/, fi = (t, r) => {
  const {
    parseClassName: a,
    getClassGroupId: s,
    getConflictingClassGroupIds: i
  } = r, d = [], l = t.trim().split(mi);
  let u = "";
  for (let m = l.length - 1; m >= 0; m -= 1) {
    const o = l[m], {
      modifiers: p,
      hasImportantModifier: c,
      baseClassName: v,
      maybePostfixModifierPosition: w
    } = a(o);
    let b = !!w, g = s(b ? v.substring(0, w) : v);
    if (!g) {
      if (!b) {
        u = o + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (g = s(v), !g) {
        u = o + (u.length > 0 ? " " + u : u);
        continue;
      }
      b = !1;
    }
    const x = ci(p).join(":"), f = c ? x + Va : x, k = f + g;
    if (d.includes(k))
      continue;
    d.push(k);
    const N = i(g, b);
    for (let z = 0; z < N.length; ++z) {
      const j = N[z];
      d.push(f + j);
    }
    u = o + (u.length > 0 ? " " + u : u);
  }
  return u;
};
function bi() {
  let t = 0, r, a, s = "";
  for (; t < arguments.length; )
    (r = arguments[t++]) && (a = Wa(r)) && (s && (s += " "), s += a);
  return s;
}
const Wa = (t) => {
  if (typeof t == "string")
    return t;
  let r, a = "";
  for (let s = 0; s < t.length; s++)
    t[s] && (r = Wa(t[s])) && (a && (a += " "), a += r);
  return a;
};
function pi(t, ...r) {
  let a, s, i, d = l;
  function l(m) {
    const o = r.reduce((p, c) => c(p), t());
    return a = ui(o), s = a.cache.get, i = a.cache.set, d = u, u(m);
  }
  function u(m) {
    const o = s(m);
    if (o)
      return o;
    const p = fi(m, a);
    return i(m, p), p;
  }
  return function() {
    return d(bi.apply(null, arguments));
  };
}
const $e = (t) => {
  const r = (a) => a[t] || [];
  return r.isThemeGetter = !0, r;
}, Ga = /^\[(?:([a-z-]+):)?(.+)\]$/i, hi = /^\d+\/\d+$/, xi = /* @__PURE__ */ new Set(["px", "full", "screen"]), gi = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, vi = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, yi = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, wi = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ki = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Rt = (t) => un(t) || xi.has(t) || hi.test(t), Wt = (t) => xn(t, "length", Ei), un = (t) => !!t && !Number.isNaN(Number(t)), pr = (t) => xn(t, "number", un), Nn = (t) => !!t && Number.isInteger(Number(t)), Ni = (t) => t.endsWith("%") && un(t.slice(0, -1)), ue = (t) => Ga.test(t), Gt = (t) => gi.test(t), zi = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Ci = (t) => xn(t, zi, Ya), Si = (t) => xn(t, "position", Ya), ji = /* @__PURE__ */ new Set(["image", "url"]), Ti = (t) => xn(t, ji, Di), Ai = (t) => xn(t, "", Ii), zn = () => !0, xn = (t, r, a) => {
  const s = Ga.exec(t);
  return s ? s[1] ? typeof r == "string" ? s[1] === r : r.has(s[1]) : a(s[2]) : !1;
}, Ei = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  vi.test(t) && !yi.test(t)
), Ya = () => !1, Ii = (t) => wi.test(t), Di = (t) => ki.test(t), $i = () => {
  const t = $e("colors"), r = $e("spacing"), a = $e("blur"), s = $e("brightness"), i = $e("borderColor"), d = $e("borderRadius"), l = $e("borderSpacing"), u = $e("borderWidth"), m = $e("contrast"), o = $e("grayscale"), p = $e("hueRotate"), c = $e("invert"), v = $e("gap"), w = $e("gradientColorStops"), b = $e("gradientColorStopPositions"), g = $e("inset"), x = $e("margin"), f = $e("opacity"), k = $e("padding"), N = $e("saturate"), z = $e("scale"), j = $e("sepia"), M = $e("skew"), y = $e("space"), T = $e("translate"), O = () => ["auto", "contain", "none"], I = () => ["auto", "hidden", "clip", "visible", "scroll"], E = () => ["auto", ue, r], A = () => [ue, r], F = () => ["", Rt, Wt], B = () => ["auto", un, ue], L = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], D = () => ["solid", "dashed", "dotted", "double", "none"], C = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], H = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], _ = () => ["", "0", ue], J = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], U = () => [un, ue];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [zn],
      spacing: [Rt, Wt],
      blur: ["none", "", Gt, ue],
      brightness: U(),
      borderColor: [t],
      borderRadius: ["none", "", "full", Gt, ue],
      borderSpacing: A(),
      borderWidth: F(),
      contrast: U(),
      grayscale: _(),
      hueRotate: U(),
      invert: _(),
      gap: A(),
      gradientColorStops: [t],
      gradientColorStopPositions: [Ni, Wt],
      inset: E(),
      margin: E(),
      opacity: U(),
      padding: A(),
      saturate: U(),
      scale: U(),
      sepia: _(),
      skew: U(),
      space: A(),
      translate: A()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", ue]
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
        columns: [Gt]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": J()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": J()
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
        object: [...L(), ue]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: I()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": I()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": I()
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
        inset: [g]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [g]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [g]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [g]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [g]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [g]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [g]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [g]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [g]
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
        z: ["auto", Nn, ue]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: E()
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
        flex: ["1", "auto", "initial", "none", ue]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: _()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: _()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", Nn, ue]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [zn]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Nn, ue]
        }, ue]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": B()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": B()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [zn]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Nn, ue]
        }, ue]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": B()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": B()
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
        "auto-cols": ["auto", "min", "max", "fr", ue]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", ue]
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
        justify: ["normal", ...H()]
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
        content: ["normal", ...H(), "baseline"]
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
        "place-content": [...H(), "baseline"]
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
        p: [k]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [k]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [k]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [k]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [k]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [k]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [k]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [k]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [k]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [x]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [x]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [x]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [x]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [x]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [x]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [x]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [x]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [x]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [y]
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
        "space-y": [y]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ue, r]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [ue, r, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [ue, r, "none", "full", "min", "max", "fit", "prose", {
          screen: [Gt]
        }, Gt]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [ue, r, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [ue, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [ue, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [ue, r, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", Gt, Wt]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", pr]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [zn]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", ue]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", un, pr]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Rt, ue]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", ue]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", ue]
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
        "placeholder-opacity": [f]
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
        "text-opacity": [f]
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
        decoration: [...D(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", Rt, Wt]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", Rt, ue]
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
        indent: A()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ue]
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
        content: ["none", ue]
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
        "bg-opacity": [f]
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
        bg: [...L(), Si]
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
        bg: ["auto", "cover", "contain", Ci]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Ti]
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
        from: [w]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [w]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [w]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [d]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [d]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [d]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [d]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [d]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [d]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [d]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [d]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [d]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [d]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [d]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [d]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [d]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [d]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [d]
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
        "border-opacity": [f]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...D(), "hidden"]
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
        "divide-opacity": [f]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: D()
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
        outline: ["", ...D()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Rt, ue]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [Rt, Wt]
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
        ring: F()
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
        "ring-opacity": [f]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [Rt, Wt]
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
        shadow: ["", "inner", "none", Gt, Ai]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [zn]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [f]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...C(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": C()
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
        blur: [a]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [s]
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
        "drop-shadow": ["", "none", Gt, ue]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [o]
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
        invert: [c]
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
        sepia: [j]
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
        "backdrop-blur": [a]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [s]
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
        "backdrop-grayscale": [o]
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
        "backdrop-invert": [c]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [f]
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
        "backdrop-sepia": [j]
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
        "border-spacing": [l]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [l]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [l]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", ue]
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
        ease: ["linear", "in", "out", "in-out", ue]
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
        animate: ["none", "spin", "ping", "pulse", "bounce", ue]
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
        scale: [z]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [z]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [z]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [Nn, ue]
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
        "skew-x": [M]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [M]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", ue]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ue]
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
        "scroll-m": A()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": A()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": A()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": A()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": A()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": A()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": A()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": A()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": A()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": A()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": A()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": A()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": A()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": A()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": A()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": A()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": A()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": A()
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
        "will-change": ["auto", "scroll", "contents", "transform", ue]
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
        stroke: [Rt, Wt, pr]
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
}, Mi = /* @__PURE__ */ pi($i);
function h(...t) {
  return Mi(ni(t));
}
const ct = {
  blue: {
    label: "极简科技蓝",
    brand: "22 93 255",
    brandHover: "64 128 255",
    brandDeep: "14 66 210",
    brandSoft: "232 243 255",
    brandBorder: "190 218 255",
    brandText: "22 93 255",
    dark: {
      brand: "60 126 255",
      brandHover: "106 161 255",
      brandDeep: "48 111 232",
      brandSoft: "28 40 66",
      brandBorder: "52 84 148",
      brandText: "106 161 255"
    }
  },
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
}, od = {
  sm: "h-tk-sm text-xs",
  md: "h-tk-md text-[13px]",
  lg: "h-tk-lg text-sm"
}, vt = {
  mode: "light",
  brandPreset: "blue",
  surface: "neutral",
  radius: "sm",
  density: "comfortable",
  borderStyle: "default",
  elevation: "flat",
  font: "sans",
  motion: "default",
  size: "md"
}, Tt = {
  neutral: {
    label: "纯净炭黑",
    description: "纯白画布 · 零偏色炭黑（默认）",
    light: {
      canvas: "255 255 255",
      surface: "255 255 255",
      subtle: "247 248 250",
      elevated: "255 255 255",
      muted: "242 243 245",
      borderSubtle: "242 243 245",
      border: "229 230 235",
      borderStrong: "201 205 212",
      fg: "29 33 41",
      fgSecondary: "78 89 105",
      fgMuted: "134 144 156",
      fgDim: "169 174 184"
    },
    dark: {
      canvas: "23 23 26",
      surface: "35 35 36",
      subtle: "42 42 43",
      elevated: "55 55 57",
      muted: "46 46 48",
      borderSubtle: "40 40 42",
      border: "51 51 53",
      borderStrong: "72 72 73",
      fg: "242 243 245",
      fgSecondary: "197 197 199",
      fgMuted: "146 146 149",
      fgDim: "112 112 116"
    }
  },
  studio: {
    label: "蓝黑曜石",
    description: "暖瓷白 · 蓝黑曜石",
    light: {
      canvas: "246 246 243",
      surface: "255 255 255",
      subtle: "249 249 247",
      elevated: "255 255 255",
      muted: "241 242 246",
      borderSubtle: "236 237 241",
      border: "226 228 233",
      borderStrong: "200 205 216",
      fg: "15 20 32",
      fgSecondary: "52 62 82",
      fgMuted: "102 112 133",
      fgDim: "148 158 175"
    },
    dark: {
      canvas: "10 12 18",
      surface: "18 22 33",
      subtle: "26 32 46",
      elevated: "30 37 54",
      muted: "40 49 71",
      borderSubtle: "34 42 62",
      border: "48 59 84",
      borderStrong: "72 87 120",
      fg: "244 246 251",
      fgSecondary: "203 213 229",
      fgMuted: "148 163 188",
      fgDim: "112 126 154"
    }
  },
  zinc: {
    label: "极简碳灰",
    description: "纯粹中性灰 · 碳黑（Linear / Vercel）",
    light: {
      canvas: "250 250 250",
      surface: "255 255 255",
      subtle: "244 244 245",
      elevated: "255 255 255",
      muted: "236 236 240",
      borderSubtle: "236 236 240",
      border: "228 228 231",
      borderStrong: "198 198 206",
      fg: "9 9 11",
      fgSecondary: "63 63 70",
      fgMuted: "113 113 122",
      fgDim: "161 161 170"
    },
    dark: {
      canvas: "9 9 11",
      surface: "17 17 20",
      subtle: "24 24 27",
      elevated: "29 29 33",
      muted: "39 39 42",
      borderSubtle: "32 32 36",
      border: "44 44 50",
      borderStrong: "68 68 78",
      fg: "250 250 250",
      fgSecondary: "212 212 216",
      fgMuted: "161 161 170",
      fgDim: "113 113 122"
    }
  },
  stone: {
    label: "温润纸感",
    description: "米白书纸 · 暖棕深空（阅读/写作）",
    light: {
      canvas: "247 244 238",
      surface: "255 254 250",
      subtle: "242 238 231",
      elevated: "255 254 250",
      muted: "234 229 220",
      borderSubtle: "235 230 222",
      border: "222 216 206",
      borderStrong: "196 188 176",
      fg: "28 25 23",
      fgSecondary: "68 64 60",
      fgMuted: "120 113 108",
      fgDim: "160 153 146"
    },
    dark: {
      canvas: "18 16 14",
      surface: "27 24 22",
      subtle: "36 32 29",
      elevated: "42 37 33",
      muted: "54 48 43",
      borderSubtle: "44 39 35",
      border: "60 54 48",
      borderStrong: "88 79 70",
      fg: "246 244 240",
      fgSecondary: "214 209 202",
      fgMuted: "168 160 150",
      fgDim: "124 117 109"
    }
  },
  midnight: {
    label: "深海蓝图",
    description: "冷冰蓝白 · 深海午夜（数据/金融）",
    light: {
      canvas: "241 245 251",
      surface: "255 255 255",
      subtle: "246 249 253",
      elevated: "255 255 255",
      muted: "231 238 248",
      borderSubtle: "226 234 246",
      border: "211 222 238",
      borderStrong: "180 196 220",
      fg: "11 22 44",
      fgSecondary: "45 64 96",
      fgMuted: "94 114 146",
      fgDim: "138 156 184"
    },
    dark: {
      canvas: "7 13 26",
      surface: "13 23 42",
      subtle: "19 32 57",
      elevated: "24 40 69",
      muted: "33 53 88",
      borderSubtle: "26 42 72",
      border: "38 59 96",
      borderStrong: "60 88 136",
      fg: "241 246 255",
      fgSecondary: "196 212 236",
      fgMuted: "139 162 196",
      fgDim: "98 122 158"
    }
  }
}, gt = {
  none: { label: "直角", px: "0px", xs: "0px", sm: "0px", md: "0px", lg: "0px", xl: "0px" },
  sm: { label: "利落", px: "4px", xs: "2px", sm: "2px", md: "4px", lg: "6px", xl: "8px" },
  md: { label: "标准", px: "6px", xs: "3px", sm: "4px", md: "6px", lg: "8px", xl: "12px" },
  lg: { label: "圆润", px: "8px", xs: "4px", sm: "6px", md: "8px", lg: "12px", xl: "16px" },
  xl: { label: "柔角", px: "12px", xs: "6px", sm: "8px", md: "12px", lg: "16px", xl: "20px" }
}, mn = {
  compact: {
    label: "紧凑",
    description: "高密度工作台（24 / 28 / 32px）",
    controlSm: "24px",
    controlMd: "28px",
    controlLg: "32px",
    padCard: "12px",
    padPanel: "16px",
    gapSection: "12px",
    gapInline: "6px"
  },
  comfortable: {
    label: "标准",
    description: "利落平衡（28 / 32 / 36px）",
    controlSm: "28px",
    controlMd: "32px",
    controlLg: "36px",
    padCard: "16px",
    padPanel: "20px",
    gapSection: "16px",
    gapInline: "8px"
  },
  spacious: {
    label: "宽松",
    description: "舒朗呼吸感（32 / 36 / 42px）",
    controlSm: "32px",
    controlMd: "36px",
    controlLg: "42px",
    padCard: "20px",
    padPanel: "24px",
    gapSection: "20px",
    gapInline: "10px"
  }
}, Zn = {
  sans: {
    label: "精工无衬线",
    stack: 'Inter, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },
  system: {
    label: "系统原生",
    stack: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
  },
  mono: {
    label: "工程等宽",
    stack: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "PingFang SC", "Microsoft YaHei", monospace'
  }
}, Mt = {
  tokeny: {
    id: "tokeny",
    label: "极简精工",
    tagline: "科技蓝 · 纯净炭黑 · 4px 利落",
    config: {
      brandPreset: "blue",
      accentHex: void 0,
      surface: "neutral",
      radius: "sm",
      density: "comfortable",
      borderStyle: "default",
      elevation: "flat",
      font: "sans",
      motion: "default"
    }
  },
  linear: {
    id: "linear",
    label: "靛蓝曜石",
    tagline: "靛蓝 · 极简碳灰 · 紧凑极速",
    config: {
      brandPreset: "indigo",
      accentHex: void 0,
      surface: "zinc",
      radius: "md",
      density: "compact",
      borderStyle: "default",
      elevation: "flat",
      font: "sans",
      motion: "snappy"
    }
  },
  paper: {
    id: "paper",
    label: "温润纸感",
    tagline: "琥珀暖纸 · 8px 圆润 · 宽松阅读",
    config: {
      brandPreset: "amber",
      accentHex: void 0,
      surface: "stone",
      radius: "lg",
      density: "spacious",
      borderStyle: "subtle",
      elevation: "flat",
      font: "sans",
      motion: "default"
    }
  },
  blueprint: {
    id: "blueprint",
    label: "工程蓝图",
    tagline: "翡翠深海 · 0px 直角 · 高对比边框",
    config: {
      brandPreset: "teal",
      accentHex: void 0,
      surface: "midnight",
      radius: "none",
      density: "compact",
      borderStyle: "strong",
      elevation: "flat",
      font: "mono",
      motion: "snappy"
    }
  },
  cloud: {
    id: "cloud",
    label: "轻盈云端",
    tagline: "紫晶柔角 · 12px · 轻柔层次",
    config: {
      brandPreset: "violet",
      accentHex: void 0,
      surface: "neutral",
      radius: "xl",
      density: "spacious",
      borderStyle: "subtle",
      elevation: "soft",
      font: "sans",
      motion: "default"
    }
  }
};
function qa(t) {
  const r = t.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{3}$/.test(r) ? [
    parseInt(r[0] + r[0], 16),
    parseInt(r[1] + r[1], 16),
    parseInt(r[2] + r[2], 16)
  ] : /^[0-9a-fA-F]{6}$/.test(r) ? [
    parseInt(r.slice(0, 2), 16),
    parseInt(r.slice(2, 4), 16),
    parseInt(r.slice(4, 6), 16)
  ] : null;
}
function Li(t, r, a) {
  const s = t / 255, i = r / 255, d = a / 255, l = Math.max(s, i, d), u = Math.min(s, i, d), m = (l + u) / 2;
  if (l === u) return [0, 0, m];
  const o = l - u, p = m > 0.5 ? o / (2 - l - u) : o / (l + u);
  let c = 0;
  return l === s ? c = (i - d) / o + (i < d ? 6 : 0) : l === i ? c = (d - s) / o + 2 : c = (s - i) / o + 4, [c * 60, p, m];
}
function wt(t, r, a) {
  const s = (t % 360 + 360) % 360, i = (1 - Math.abs(2 * a - 1)) * r, d = i * (1 - Math.abs(s / 60 % 2 - 1)), l = a - i / 2;
  let u = 0, m = 0, o = 0;
  return s < 60 ? [u, m, o] = [i, d, 0] : s < 120 ? [u, m, o] = [d, i, 0] : s < 180 ? [u, m, o] = [0, i, d] : s < 240 ? [u, m, o] = [0, d, i] : s < 300 ? [u, m, o] = [d, 0, i] : [u, m, o] = [i, 0, d], [
    Math.round((u + l) * 255),
    Math.round((m + l) * 255),
    Math.round((o + l) * 255)
  ];
}
function Ee(t, r, a) {
  return Math.min(a, Math.max(r, t));
}
function ht([t, r, a]) {
  return `${t} ${r} ${a}`;
}
function Br(t) {
  const r = qa(t);
  return r ? ht(r) : null;
}
function _n(t) {
  const r = t.trim().split(/\s+/).map((a) => Ee(Math.round(Number(a) || 0), 0, 255));
  return r.length !== 3 ? "#165DFF" : `#${r.map((a) => a.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}
function ea(t) {
  const r = t.trim().split(/\s+/).map((a) => Ee(Math.round(Number(a) || 0), 0, 255));
  return r.length !== 3 ? [0, 0, 0] : [r[0], r[1], r[2]];
}
function Jn([t, r, a]) {
  const s = [t, r, a].map((i) => {
    const d = i / 255;
    return d <= 0.03928 ? d / 12.92 : Math.pow((d + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}
function hr(t, r) {
  const a = Jn(ea(t)), s = Jn(ea(r)), i = Math.max(a, s), d = Math.min(a, s);
  return Number(((i + 0.05) / (d + 0.05)).toFixed(2));
}
function pn(t) {
  const r = qa(t);
  if (!r) return null;
  const [a, s, i] = Li(...r), d = Ee(s, 0, 0.92), l = Ee(i, 0.28, 0.56), u = wt(a, d, l), m = wt(a, Ee(d * 1.04, 0, 0.95), Ee(l - 0.06, 0.22, 0.48)), o = wt(a, Ee(d * 1.06, 0, 0.96), Ee(l - 0.12, 0.16, 0.42)), p = wt(a, Ee(d * 0.75, 0, 0.85), 0.955), c = wt(a, Ee(d * 0.72, 0, 0.82), 0.84), v = wt(a, Ee(d * 1.02, 0, 0.94), Ee(l - 0.08, 0.24, 0.42)), w = Jn(u) > 0.42 ? "15 20 32" : "255 255 255", b = Ee(i, 0.44, 0.62), g = wt(a, Ee(d * 0.96, 0, 0.92), b), x = wt(a, Ee(d * 0.98, 0, 0.95), Ee(b + 0.07, 0.52, 0.72)), f = wt(a, Ee(d * 0.96, 0, 0.92), Ee(b - 0.08, 0.34, 0.54)), k = wt(a, Ee(d * 0.58, 0, 0.65), 0.2), N = wt(a, Ee(d * 0.56, 0, 0.68), 0.42), z = wt(a, Ee(d * 0.88, 0, 0.94), 0.79), j = Jn(g) > 0.46 ? "15 20 32" : "255 255 255";
  return {
    label: t.toUpperCase(),
    brand: ht(u),
    brandHover: ht(m),
    brandDeep: ht(o),
    brandSoft: ht(p),
    brandBorder: ht(c),
    brandText: ht(v),
    brandFg: w,
    dark: {
      brand: ht(g),
      brandHover: ht(x),
      brandDeep: ht(f),
      brandSoft: ht(k),
      brandBorder: ht(N),
      brandText: ht(z),
      brandFg: j
    }
  };
}
function rn(t, r, a) {
  var O, I;
  const s = { ...vt, ...t }, i = {}, d = s.accentHex ? pn(s.accentHex) : null, l = ct[s.brandPreset] ?? ct.blue, u = d ?? l, m = r === "dark" ? u.dark ?? u : u, o = r === "dark" ? (a == null ? void 0 : a.dark) ?? a : a, p = (o == null ? void 0 : o.brand) ?? m.brand, c = (o == null ? void 0 : o.brandHover) ?? m.brandHover, v = (o == null ? void 0 : o.brandDeep) ?? m.brandDeep, w = (o == null ? void 0 : o.brandSoft) ?? m.brandSoft, b = (o == null ? void 0 : o.brandBorder) ?? m.brandBorder, g = (o == null ? void 0 : o.brandText) ?? m.brandText, x = d ? r === "dark" ? d.dark.brandFg : d.brandFg : "255 255 255";
  p && (i["--tkui-brand"] = p), c && (i["--tkui-brand-hover"] = c), v && (i["--tkui-brand-deep"] = v), w && (i["--tkui-brand-soft"] = w), b && (i["--tkui-brand-border"] = b), g && (i["--tkui-brand-text"] = g), i["--tkui-brand-fg"] = x;
  const f = Tt[s.surface] ?? Tt.neutral, k = r === "dark" ? f.dark : f.light, N = (O = s.surfaceOverrides) == null ? void 0 : O[r], z = (E) => {
    const A = N == null ? void 0 : N[E];
    return A ? Br(A) : null;
  };
  i["--tkui-canvas"] = z("canvas") ?? k.canvas, i["--tkui-surface"] = z("surface") ?? k.surface, i["--tkui-subtle"] = z("subtle") ?? k.subtle, i["--tkui-elevated"] = k.elevated, i["--tkui-muted"] = z("muted") ?? k.muted, i["--tkui-fg"] = z("fg") ?? k.fg, i["--tkui-fg-secondary"] = k.fgSecondary, i["--tkui-fg-muted"] = k.fgMuted, i["--tkui-fg-dim"] = k.fgDim;
  const j = z("border");
  if (j ? (i["--tkui-border"] = j, i["--tkui-border-strong"] = k.borderStrong) : s.borderStyle === "subtle" ? (i["--tkui-border"] = k.borderSubtle, i["--tkui-border-strong"] = k.border) : s.borderStyle === "strong" ? (i["--tkui-border"] = k.borderStrong, i["--tkui-border-strong"] = k.fgMuted) : (i["--tkui-border"] = k.border, i["--tkui-border-strong"] = k.borderStrong), typeof s.customRadiusPx == "number" && Number.isFinite(s.customRadiusPx)) {
    const E = Ee(Math.round(s.customRadiusPx), 0, 20);
    i["--tkui-radius-xs"] = `${E === 0 ? 0 : Math.max(2, Math.round(E * 0.5))}px`, i["--tkui-radius-sm"] = `${E === 0 ? 0 : Math.max(2, Math.round(E * 0.65))}px`, i["--tkui-radius-md"] = `${E}px`, i["--tkui-radius-lg"] = `${E === 0 ? 0 : Math.round(E * 1.4)}px`, i["--tkui-radius-xl"] = `${E === 0 ? 0 : Math.round(E * 1.8)}px`;
  } else {
    const E = gt[s.radius] ?? gt.sm;
    i["--tkui-radius-xs"] = E.xs, i["--tkui-radius-sm"] = E.sm, i["--tkui-radius-md"] = E.md, i["--tkui-radius-lg"] = E.lg, i["--tkui-radius-xl"] = E.xl;
  }
  const M = mn[s.density] ?? mn.comfortable;
  if (typeof s.customControlHeightPx == "number" && Number.isFinite(s.customControlHeightPx)) {
    const E = Ee(Math.round(s.customControlHeightPx), 24, 44);
    i["--tkui-control-h-sm"] = `${Math.max(22, E - 4)}px`, i["--tkui-control-h-md"] = `${E}px`, i["--tkui-control-h-lg"] = `${E + 4}px`;
  } else
    i["--tkui-control-h-sm"] = M.controlSm, i["--tkui-control-h-md"] = M.controlMd, i["--tkui-control-h-lg"] = M.controlLg;
  if (typeof s.customCardPaddingPx == "number" && Number.isFinite(s.customCardPaddingPx)) {
    const E = Ee(Math.round(s.customCardPaddingPx), 8, 32);
    i["--tkui-pad-card"] = `${E}px`, i["--tkui-pad-panel"] = `${E + 4}px`, i["--tkui-gap-section"] = `${E}px`, i["--tkui-gap-inline"] = `${Math.max(4, Math.round(E * 0.5))}px`;
  } else
    i["--tkui-pad-card"] = M.padCard, i["--tkui-pad-panel"] = M.padPanel, i["--tkui-gap-section"] = M.gapSection, i["--tkui-gap-inline"] = M.gapInline;
  i["--tkui-shadow-card"] = s.elevation === "soft" ? r === "dark" ? "0 4px 14px -4px rgba(0, 0, 0, 0.42)" : "0 2px 8px -2px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)" : "none";
  const y = Zn[s.font] ?? Zn.sans, T = (I = s.customFontFamily) == null ? void 0 : I.trim();
  return i["--tkui-font-sans"] = T || y.stack, i;
}
function Za(t) {
  var s, i;
  const r = { ...vt, ...t };
  return {
    ...(s = r.name) != null && s.trim() ? { name: r.name.trim() } : {},
    mode: r.mode,
    brandPreset: r.brandPreset,
    ...r.accentHex ? { accentHex: r.accentHex.toUpperCase() } : {},
    surface: r.surface,
    ...r.surfaceOverrides && (Object.keys(r.surfaceOverrides.light ?? {}).length > 0 || Object.keys(r.surfaceOverrides.dark ?? {}).length > 0) ? { surfaceOverrides: r.surfaceOverrides } : {},
    radius: r.radius,
    ...typeof r.customRadiusPx == "number" ? { customRadiusPx: r.customRadiusPx } : {},
    density: r.density,
    ...typeof r.customControlHeightPx == "number" ? { customControlHeightPx: r.customControlHeightPx } : {},
    ...typeof r.customCardPaddingPx == "number" ? { customCardPaddingPx: r.customCardPaddingPx } : {},
    borderStyle: r.borderStyle,
    elevation: r.elevation,
    font: r.font,
    ...(i = r.customFontFamily) != null && i.trim() ? { customFontFamily: r.customFontFamily.trim() } : {},
    motion: r.motion,
    size: r.size
  };
}
function Pi(t) {
  return (t ?? "").trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5_-]+/g, "-").replace(/^-+|-+$/g, "") || "tokeny-theme";
}
function Ja(t, r) {
  var l, u;
  const a = ((l = r == null ? void 0 : r.name) == null ? void 0 : l.trim()) || ((u = t.name) == null ? void 0 : u.trim()) || "Tokeny Custom Theme", s = rn(t, "light"), i = rn(t, "dark"), d = (m) => Object.entries(m).map(([o, p]) => `  ${o}: ${p};`).join(`
`);
  return [
    "/* ============================================================================",
    ` * @tokeny/ui Theme Variables — ${a}`,
    " * Import this file AFTER '@tokeny/ui/styles.css' or '@tokeny/ui/v4.css'.",
    " * ============================================================================ */",
    "",
    ":root,",
    '[data-theme="light"] {',
    d(s),
    "}",
    "",
    ".dark,",
    '[data-theme="dark"] {',
    d(i),
    "}",
    ""
  ].join(`
`);
}
function Fi(t, r) {
  var d, l;
  const a = Za(t), s = ((d = r == null ? void 0 : r.name) == null ? void 0 : d.trim()) || a.name || "Tokeny Custom Theme", i = {
    $schema: "https://tokeny-ui.dev/schemas/theme-config-v1.json",
    schemaVersion: 1,
    generator: "@tokeny/ui ThemeEditor",
    name: s,
    ...(l = r == null ? void 0 : r.description) != null && l.trim() ? { description: r.description.trim() } : {},
    exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
    config: { ...a, name: s },
    tokens: {
      light: rn(a, "light"),
      dark: rn(a, "dark")
    }
  };
  return `${JSON.stringify(i, null, 2)}
`;
}
function Oi(t, r) {
  var d;
  const a = Za(t), s = ((d = r == null ? void 0 : r.name) == null ? void 0 : d.trim()) || a.name || "Tokeny Custom Theme", i = JSON.stringify({ ...a, name: s }, null, 2);
  return [
    "import type { ThemeConfig } from '@tokeny/ui';",
    "",
    "/**",
    ` * @tokeny/ui Theme Configuration — ${s}`,
    " * Usage:",
    " *   <ThemeProvider config={themeConfig} syncDocument>",
    " *     <App />",
    " *   </ThemeProvider>",
    " */",
    `export const themeConfig: ThemeConfig = ${i};`,
    "",
    "export default themeConfig;",
    ""
  ].join(`
`);
}
const Ri = /* @__PURE__ */ new Set(["light", "dark", "system"]), Bi = /* @__PURE__ */ new Set(["neutral", "studio", "zinc", "stone", "midnight"]), _i = /* @__PURE__ */ new Set(["none", "sm", "md", "lg", "xl"]), Hi = /* @__PURE__ */ new Set(["compact", "comfortable", "spacious"]), Ui = /* @__PURE__ */ new Set(["subtle", "default", "strong"]), Ki = /* @__PURE__ */ new Set(["flat", "soft"]), Vi = /* @__PURE__ */ new Set(["sans", "system", "mono"]), Wi = /* @__PURE__ */ new Set(["default", "snappy", "reduced"]), Gi = /* @__PURE__ */ new Set(["sm", "md", "lg"]), Yi = ["canvas", "surface", "subtle", "muted", "border", "fg"];
function qi(t) {
  try {
    const r = JSON.parse(t);
    if (!r || typeof r != "object")
      return { ok: !1, error: "文件内容不是合法的 JSON 对象" };
    const a = r, s = a.config && typeof a.config == "object" ? a.config : a, i = { ...vt }, d = typeof a.name == "string" ? a.name.trim() : void 0, l = typeof s.name == "string" ? s.name.trim() : void 0;
    if ((l || d) && (i.name = l || d), typeof s.mode == "string" && Ri.has(s.mode) && (i.mode = s.mode), typeof s.brandPreset == "string" && s.brandPreset in ct && (i.brandPreset = s.brandPreset), typeof s.accentHex == "string" && pn(s.accentHex) && (i.accentHex = s.accentHex.startsWith("#") ? s.accentHex.toUpperCase() : `#${s.accentHex.toUpperCase()}`), typeof s.surface == "string" && Bi.has(s.surface) && (i.surface = s.surface), s.surfaceOverrides && typeof s.surfaceOverrides == "object") {
      const u = s.surfaceOverrides, m = {};
      for (const o of ["light", "dark"]) {
        const p = u[o];
        if (p && typeof p == "object") {
          const c = {};
          for (const v of Yi) {
            const w = p[v];
            typeof w == "string" && Br(w) && (c[v] = w.startsWith("#") ? w.toUpperCase() : `#${w.toUpperCase()}`);
          }
          Object.keys(c).length > 0 && (m[o] = c);
        }
      }
      (m.light || m.dark) && (i.surfaceOverrides = m);
    }
    return typeof s.radius == "string" && _i.has(s.radius) && (i.radius = s.radius), typeof s.customRadiusPx == "number" && Number.isFinite(s.customRadiusPx) && (i.customRadiusPx = Ee(Math.round(s.customRadiusPx), 0, 20)), typeof s.density == "string" && Hi.has(s.density) && (i.density = s.density), typeof s.customControlHeightPx == "number" && Number.isFinite(s.customControlHeightPx) && (i.customControlHeightPx = Ee(Math.round(s.customControlHeightPx), 24, 44)), typeof s.customCardPaddingPx == "number" && Number.isFinite(s.customCardPaddingPx) && (i.customCardPaddingPx = Ee(Math.round(s.customCardPaddingPx), 8, 32)), typeof s.borderStyle == "string" && Ui.has(s.borderStyle) && (i.borderStyle = s.borderStyle), typeof s.elevation == "string" && Ki.has(s.elevation) && (i.elevation = s.elevation), typeof s.font == "string" && Vi.has(s.font) && (i.font = s.font), typeof s.customFontFamily == "string" && s.customFontFamily.trim() && (i.customFontFamily = s.customFontFamily.trim()), typeof s.motion == "string" && Wi.has(s.motion) && (i.motion = s.motion), typeof s.size == "string" && Gi.has(s.size) && (i.size = s.size), { ok: !0, config: i, name: i.name };
  } catch {
    return { ok: !1, error: "JSON 语法解析失败，请确认文件内容完整" };
  }
}
function Zi(t, r, a = "text/plain;charset=utf-8") {
  if (typeof window > "u" || typeof document > "u") return;
  const s = new Blob([t], { type: a }), i = URL.createObjectURL(s), d = document.createElement("a");
  d.href = i, d.download = r, document.body.appendChild(d), d.click(), document.body.removeChild(d), window.setTimeout(() => URL.revokeObjectURL(i), 1e3);
}
function dd(t = "tokeny-ui-theme-config", r) {
  const [a, s] = $(() => {
    const u = { ...vt, ...r };
    if (typeof window > "u") return u;
    try {
      const m = window.localStorage.getItem(t);
      if (m) {
        const p = JSON.parse(m);
        return { ...u, ...p };
      }
      const o = window.localStorage.getItem("tokeny-ui-theme");
      if (o === "dark" || o === "light" || o === "system")
        return { ...u, mode: o };
    } catch {
    }
    return u;
  });
  X(() => {
    if (!(typeof window > "u"))
      try {
        window.localStorage.setItem(t, JSON.stringify(a)), window.localStorage.setItem("tokeny-ui-theme", a.mode);
      } catch {
      }
  }, [a, t]);
  const i = Re((u) => {
    s((m) => ({ ...m, ...u }));
  }, []), d = Re((u) => {
    const m = Mt[u];
    m && s((o) => ({ ...o, ...m.config }));
  }, []), l = Re(() => {
    s({ ...vt, ...r });
  }, [r]);
  return {
    config: a,
    setConfig: s,
    updateConfig: i,
    applyPreset: d,
    resetConfig: l
  };
}
const Nr = Ir({
  theme: vt.mode,
  resolvedTheme: "light",
  size: vt.size,
  brandPreset: vt.brandPreset,
  config: vt
});
function ve() {
  return Tn(Nr);
}
function Ji() {
  return typeof window > "u" || !window.matchMedia ? !1 : window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function cd({
  config: t,
  onConfigChange: r,
  themePreset: a,
  theme: s,
  size: i,
  brandPreset: d,
  accentHex: l,
  brandTokens: u,
  surface: m,
  radius: o,
  density: p,
  borderStyle: c,
  elevation: v,
  font: w,
  motion: b,
  viewportOverride: g,
  syncDocument: x = !1,
  className: f,
  style: k,
  children: N,
  ...z
}) {
  var H;
  const j = Tn(Nr), M = a ? (H = Mt[a]) == null ? void 0 : H.config : void 0, y = le(() => {
    const _ = {
      ...vt,
      ...j.config,
      ...M,
      ...t
    };
    return s !== void 0 && (_.mode = s), i !== void 0 && (_.size = i), d !== void 0 && (_.brandPreset = d), l !== void 0 && (_.accentHex = l), m !== void 0 && (_.surface = m), o !== void 0 && (_.radius = o), p !== void 0 && (_.density = p), c !== void 0 && (_.borderStyle = c), v !== void 0 && (_.elevation = v), w !== void 0 && (_.font = w), b !== void 0 && (_.motion = b), _;
  }, [
    j.config,
    M,
    t,
    s,
    i,
    d,
    l,
    m,
    o,
    p,
    c,
    v,
    w,
    b
  ]), T = g ?? j.viewportOverride, [O, I] = $(Ji);
  X(() => {
    if (y.mode !== "system" || typeof window > "u" || !window.matchMedia)
      return;
    const _ = window.matchMedia("(prefers-color-scheme: dark)");
    I(_.matches);
    const J = (U) => I(U.matches);
    return _.addEventListener("change", J), () => _.removeEventListener("change", J);
  }, [y.mode]);
  const E = y.mode === "system" ? O ? "dark" : "light" : y.mode, A = le(
    () => rn(y, E, u),
    [y, E, u]
  );
  X(() => {
    if (!x || typeof document > "u") return;
    const _ = document.documentElement;
    _.classList.toggle("dark", E === "dark"), _.dataset.theme = y.mode, _.dataset.surface = y.surface, _.dataset.radius = y.radius, _.dataset.density = y.density, _.dataset.borderStyle = y.borderStyle, _.dataset.elevation = y.elevation, _.dataset.font = y.font, _.dataset.motion = y.motion, _.style.colorScheme = y.mode === "system" ? "light dark" : E, _.style.fontFamily = "var(--tkui-font-sans)";
    for (const [J, U] of Object.entries(A))
      _.style.setProperty(J, U);
  }, [
    A,
    y.borderStyle,
    y.density,
    y.elevation,
    y.font,
    y.mode,
    y.motion,
    y.radius,
    y.surface,
    E,
    x
  ]);
  const F = Re(
    (_) => {
      var J;
      r ? r(_) : (J = j.setConfig) == null || J.call(j, _);
    },
    [r, j]
  ), B = Re(
    (_) => {
      var U;
      const J = { ...y, ..._ };
      r ? r(J) : (U = j.updateConfig) == null || U.call(j, _);
    },
    [y, r, j]
  ), L = !!(r || j.setConfig), D = le(
    () => ({
      theme: y.mode,
      resolvedTheme: E,
      size: y.size,
      brandPreset: y.brandPreset,
      viewportOverride: T,
      config: y,
      ...L ? { updateConfig: B, setConfig: F } : {}
    }),
    [y, E, T, L, B, F]
  ), C = {
    ...A,
    fontFamily: "var(--tkui-font-sans)",
    ...k
  };
  return /* @__PURE__ */ e(Nr.Provider, { value: D, children: /* @__PURE__ */ e(
    "div",
    {
      "data-slot": "theme-provider",
      "data-theme": y.mode,
      "data-surface": y.surface,
      "data-radius": y.radius,
      "data-density": y.density,
      "data-border-style": y.borderStyle,
      "data-elevation": y.elevation,
      "data-font": y.font,
      "data-motion": y.motion,
      className: h(
        E === "dark" && "dark",
        "bg-canvas font-sans text-fg antialiased transition-colors duration-200",
        f
      ),
      style: C,
      ...z,
      children: N
    }
  ) });
}
function qe(t) {
  const r = "nativeEvent" in t && t.nativeEvent ? t.nativeEvent : t;
  return !!(r.isComposing || r.keyCode === 229 || t.keyCode === 229);
}
function ir() {
  return typeof HTMLElement < "u" && Object.hasOwn(HTMLElement.prototype, "popover");
}
let Cn;
function Xi() {
  if (Cn !== void 0) return Cn;
  if (!ir() || typeof document > "u") return !1;
  try {
    const t = document.createElement("div");
    t.popover = "hint", Cn = t.popover === "hint";
  } catch {
    Cn = !1;
  }
  return Cn;
}
function Qi() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("position-area", "block-end") && CSS.supports("anchor-name", "--a");
}
function el() {
  return typeof HTMLDialogElement < "u" && "closedBy" in HTMLDialogElement.prototype;
}
function tl() {
  return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("field-sizing", "content");
}
let Hn;
function nl() {
  var r, a;
  if (Hn !== void 0) return Hn;
  if (typeof window > "u" || typeof document > "u" || !((a = (r = window.CSS) == null ? void 0 : r.supports) != null && a.call(r, "transition-behavior", "allow-discrete")) || !document.body)
    return !1;
  const t = document.createElement("div");
  return t.style.cssText = "transition: display 1s allow-discrete !important; display: block;", document.body.appendChild(t), getComputedStyle(t).display, t.style.display = "none", Hn = getComputedStyle(t).display === "block", t.remove(), Hn;
}
function rl() {
  var t, r;
  return typeof window < "u" && !!((r = (t = window.CSS) == null ? void 0 : t.supports) != null && r.call(t, "overlay", "auto")) && nl();
}
function Dn({
  open: t,
  onClose: r,
  closeOnBackdrop: a = !0,
  closeOnEsc: s = !0,
  fullViewport: i = !1
}) {
  const d = V(null), [l, u] = $(t), m = V(r);
  m.current = r;
  const o = V(t);
  o.current = t;
  const p = !i && a ? "any" : s ? "closerequest" : "none";
  return X(() => {
    t && u(!0);
  }, [t]), _t(() => {
    const c = d.current;
    if (!l || !c) return;
    let v = !1;
    const w = () => {
      !v && !o.current && u(!1);
    };
    if (t) {
      if (c.removeAttribute("data-closing"), !c.open)
        if (typeof c.showModal == "function")
          try {
            c.showModal();
          } catch {
            c.setAttribute("open", "");
          }
        else
          c.setAttribute("open", "");
    } else c.open ? (async () => {
      if (rl()) {
        typeof c.close == "function" ? c.close() : c.removeAttribute("open");
        const g = typeof c.getAnimations == "function" ? c.getAnimations({ subtree: !1 }) : [];
        g.length > 0 && await Promise.race([
          Promise.allSettled(g.map((x) => x.finished)),
          new Promise((x) => window.setTimeout(x, 240))
        ]), w();
      } else {
        c.setAttribute("data-closing", "");
        const g = typeof c.getAnimations == "function" ? c.getAnimations({ subtree: !0 }) : [];
        if (g.length > 0 && await Promise.race([
          Promise.allSettled(g.map((x) => x.finished)),
          new Promise((x) => window.setTimeout(x, 240))
        ]), v || o.current) return;
        c.removeAttribute("data-closing"), typeof c.close == "function" ? c.close() : c.removeAttribute("open"), w();
      }
    })() : w();
    return () => {
      v = !0;
    };
  }, [l, t]), X(() => {
    const c = d.current;
    if (!l || !c) return;
    const v = (N) => {
      N.preventDefault(), s && m.current();
    }, w = () => {
      o.current && m.current();
    };
    c.addEventListener("cancel", v), c.addEventListener("close", w);
    let b = !1;
    const g = (N) => {
      const z = c.getBoundingClientRect();
      return N.clientX < z.left || N.clientX > z.right || N.clientY < z.top || N.clientY > z.bottom;
    }, x = (N) => {
      b = N.target === c && g(N);
    }, f = (N) => {
      b && N.target === c && g(N) ? (b = !1, m.current()) : b = !1;
    }, k = !i && a && !el();
    return k && (c.addEventListener("pointerdown", x), c.addEventListener("pointerup", f)), () => {
      c.removeEventListener("cancel", v), c.removeEventListener("close", w), k && (c.removeEventListener("pointerdown", x), c.removeEventListener("pointerup", f));
    };
  }, [a, s, i, l]), { dialogRef: d, mounted: l, closedbyAttr: p };
}
function Lt(t, r, a, s = {}) {
  if (!r) return !1;
  const { orientation: i = "vertical", loop: d = !0, onSelectFocused: l } = s, u = i !== "horizontal" && t.key === "ArrowUp" || i !== "vertical" && t.key === "ArrowLeft", m = i !== "horizontal" && t.key === "ArrowDown" || i !== "vertical" && t.key === "ArrowRight", o = t.key === "Home", p = t.key === "End";
  if (!u && !m && !o && !p) return !1;
  const c = Array.from(r.querySelectorAll(a)).filter(
    (g) => !g.hasAttribute("disabled") && g.getAttribute("aria-disabled") !== "true" && g.offsetParent !== null
  );
  if (c.length === 0) return !1;
  const v = c.indexOf(document.activeElement);
  let w = 0;
  o ? w = 0 : p ? w = c.length - 1 : v === -1 ? w = m ? 0 : c.length - 1 : m ? w = d ? (v + 1) % c.length : Math.min(c.length - 1, v + 1) : w = d ? (v - 1 + c.length) % c.length : Math.max(0, v - 1), t.preventDefault();
  const b = c[w];
  return b.focus(), l == null || l(b), !0;
}
async function gn(t) {
  var s, i;
  if (!t) return !1;
  try {
    if (typeof navigator < "u" && ((s = navigator.clipboard) != null && s.writeText))
      return await navigator.clipboard.writeText(t), !0;
  } catch {
  }
  if (typeof document > "u" || !document.body) return !1;
  const r = document.activeElement, a = document.createElement("textarea");
  a.value = t, a.setAttribute("readonly", ""), a.style.cssText = "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;", document.body.append(a), a.select();
  try {
    return document.execCommand("copy");
  } catch {
    return !1;
  } finally {
    a.remove(), (i = r == null ? void 0 : r.focus) == null || i.call(r, { preventScroll: !0 });
  }
}
let ta = "";
function Zt(t, r = "normal") {
  if (typeof document > "u" || !t) return;
  const a = document;
  if (typeof a.ariaNotify == "function")
    try {
      a.ariaNotify(t, { priority: r });
      return;
    } catch {
    }
  let s = document.getElementById("tkui-sr-live-region");
  s || (s = document.createElement("div"), s.id = "tkui-sr-live-region", s.setAttribute("role", "status"), s.setAttribute("aria-live", "polite"), s.setAttribute("aria-atomic", "true"), s.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;", document.body.appendChild(s));
  let i = t;
  i === ta && (i += " "), ta = i, s.textContent = "", window.requestAnimationFrame(() => {
    s && (s.textContent = i);
  });
}
function al(t) {
  const r = t.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(r)) return !1;
  const a = parseInt(r.slice(0, 2), 16) / 255, s = parseInt(r.slice(2, 4), 16) / 255, i = parseInt(r.slice(4, 6), 16) / 255, d = (u) => u <= 0.03928 ? u / 12.92 : ((u + 0.055) / 1.055) ** 2.4;
  return 0.2126 * d(a) + 0.7152 * d(s) + 0.0722 * d(i) > 0.45;
}
const Xa = {
  primary: "border border-transparent bg-brand text-brand-foreground hover:bg-brand-hover active:bg-brand-deep",
  secondary: "border border-transparent bg-muted text-fg hover:bg-line/90 active:bg-line dark:bg-muted dark:text-fg dark:hover:bg-line-strong/70",
  outline: "border border-brand/60 bg-transparent text-brand-text hover:bg-brand-soft/60 dark:border-brand/70 dark:hover:bg-brand/15",
  soft: "border border-transparent bg-brand-soft text-brand-text hover:bg-brand/15 dark:bg-brand/15 dark:hover:bg-brand/25",
  ghost: "border border-transparent bg-transparent text-fg-secondary hover:bg-muted hover:text-fg",
  danger: "border border-transparent bg-[#F53F3F] text-white hover:bg-[#F76560] active:bg-[#CB272D] dark:bg-[#CB2634] dark:hover:bg-[#E03131] dark:active:bg-[#A1151E]",
  link: "h-auto border-transparent px-0 text-brand-text hover:text-brand-hover hover:underline underline-offset-4"
}, sl = {
  sm: "h-tk-sm px-3 text-xs gap-1.5",
  md: "h-tk-md px-3.5 text-[13px] gap-2",
  lg: "h-tk-lg px-5 text-sm gap-2"
}, Qa = {
  default: { sm: "rounded-lg", md: "rounded-lg", lg: "rounded-lg" },
  pill: { sm: "rounded-full", md: "rounded-full", lg: "rounded-full" },
  square: { sm: "rounded-sm", md: "rounded-sm", lg: "rounded-sm" }
}, Y = An(function({
  variant: r = "secondary",
  size: a,
  shape: s = "default",
  loading: i = !1,
  loadingText: d,
  block: l = !1,
  leadingIcon: u,
  trailingIcon: m,
  disabled: o,
  type: p = "button",
  className: c,
  children: v,
  ...w
}, b) {
  const g = ve(), x = a ?? g.size;
  return /* @__PURE__ */ n(
    "button",
    {
      ref: b,
      type: p,
      disabled: o || i,
      "aria-busy": i || void 0,
      className: h(
        "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-1 focus-visible:ring-offset-canvas",
        "disabled:pointer-events-none disabled:opacity-45",
        sl[x],
        Qa[s][x],
        Xa[r],
        l && "w-full",
        c
      ),
      ...w,
      children: [
        i ? /* @__PURE__ */ e(lt, { "aria-hidden": "true", className: "animate-spin shrink-0", size: x === "sm" ? 13 : 15 }) : u && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: u }),
        i && d ? d : v,
        !i && m && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: m })
      ]
    }
  );
}), il = {
  sm: "h-tk-sm w-tk-sm",
  md: "h-tk-md w-tk-md",
  lg: "h-tk-lg w-tk-lg"
}, At = An(function({
  label: r,
  variant: a = "ghost",
  size: s,
  shape: i = "default",
  loading: d = !1,
  disabled: l,
  type: u = "button",
  className: m,
  children: o,
  ...p
}, c) {
  const v = ve(), w = s ?? v.size;
  return /* @__PURE__ */ e(
    "button",
    {
      ref: c,
      type: u,
      disabled: l || d,
      "aria-busy": d || void 0,
      "aria-label": r,
      title: r,
      className: h(
        "inline-flex shrink-0 select-none items-center justify-center p-0 transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
        "disabled:pointer-events-none disabled:opacity-45",
        il[w],
        Qa[i][w],
        Xa[a],
        m
      ),
      ...p,
      children: d ? /* @__PURE__ */ e(lt, { "aria-hidden": "true", className: "animate-spin", size: w === "sm" ? 13 : 15 }) : o
    }
  );
}), ll = {
  sm: "[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg",
  md: "[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg",
  lg: "[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg"
}, ol = {
  sm: "[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg",
  md: "[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg",
  lg: "[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg"
};
function dl({
  attached: t = !0,
  size: r,
  className: a,
  children: s,
  ...i
}) {
  const d = ve(), l = r ?? d.size;
  return /* @__PURE__ */ e(
    "div",
    {
      role: "group",
      className: h(
        "inline-flex items-center",
        t ? h(
          "[&>*]:rounded-none [&>*_button]:rounded-none",
          "[&>*:not(:first-child)]:-ml-px",
          "[&>*:hover]:relative [&>*:hover]:z-10 [&>*:focus-within]:relative [&>*:focus-within]:z-10",
          ll[l],
          ol[l]
        ) : "gap-2",
        a
      ),
      ...i,
      children: s
    }
  );
}
const cl = {
  sm: "h-tk-sm px-2.5 text-xs",
  md: "h-tk-md px-3.5 text-[13px]",
  lg: "h-tk-lg px-4 text-sm"
}, ul = {
  sm: "h-[calc(var(--tkui-control-h-sm)-8px)] px-2.5 text-xs",
  md: "h-[calc(var(--tkui-control-h-md)-8px)] px-3 text-[13px]",
  lg: "h-[calc(var(--tkui-control-h-lg)-8px)] px-4 text-sm"
}, ml = {
  sm: "h-tk-sm rounded-lg p-[3px]",
  md: "h-tk-md rounded-lg p-[3px]",
  lg: "h-tk-lg rounded-lg p-[3px]"
};
function ud({
  items: t,
  value: r,
  defaultValue: a,
  onValueChange: s,
  variant: i = "line",
  size: d,
  extra: l,
  addable: u = !1,
  onAdd: m,
  onClose: o,
  className: p
}) {
  var L, D;
  const c = ve(), v = d ?? c.size, w = ke(), [b, g] = $(a ?? ((L = t[0]) == null ? void 0 : L.value) ?? ""), x = r ?? b, f = V(
    Math.max(0, t.findIndex((C) => {
      var H;
      return C.value === (r ?? a ?? ((H = t[0]) == null ? void 0 : H.value));
    }))
  ), [k, N] = $("right"), z = V(null), j = V({}), [M, y] = $({
    left: 0,
    width: 0,
    ready: !1
  }), T = () => {
    const C = j.current[x];
    C && y({ left: C.offsetLeft, width: C.offsetWidth, ready: !0 });
  };
  _t(() => {
    T();
    const C = z.current, H = j.current[x];
    C && H && C.scrollWidth > C.clientWidth && H.scrollIntoView({ block: "nearest", inline: "nearest" });
    const _ = t.findIndex((J) => J.value === x);
    _ !== -1 && _ !== f.current && (N(_ > f.current ? "right" : "left"), f.current = _);
  }, [x, t, i, v]), X(() => (window.addEventListener("resize", T), () => window.removeEventListener("resize", T)), [x]);
  const O = (C) => {
    r === void 0 && g(C), s == null || s(C);
  }, I = (C) => `${w}-tab-${C}`, E = (C) => `${w}-panel-${C}`, A = (D = t.find((C) => !C.disabled)) == null ? void 0 : D.value, F = t.some((C) => C.value === x && !C.disabled), B = t.find((C) => C.value === x);
  return /* @__PURE__ */ n("div", { className: h("w-full", p), children: [
    /* @__PURE__ */ n(
      "div",
      {
        className: h(
          "flex items-center justify-between gap-3",
          (i === "line" || i === "card") && "border-b border-line"
        ),
        children: [
          /* @__PURE__ */ n(
            "div",
            {
              ref: z,
              role: "tablist",
              onKeyDown: (C) => {
                z.current && Lt(C, z.current, 'button[role="tab"]:not(:disabled)', {
                  orientation: "horizontal",
                  onSelectFocused: (H) => {
                    const _ = H.dataset.tabValue;
                    _ !== void 0 && O(_);
                  }
                });
              },
              className: h(
                "relative inline-flex max-w-full items-center overflow-x-auto overflow-y-hidden tk-scrollbar-none tk-scroll-fade-x",
                i === "line" && "gap-1",
                i === "pills" && h("gap-0.5 bg-muted", ml[v]),
                i === "card" && "gap-1 -mb-px"
              ),
              children: [
                M.ready && i !== "card" && /* @__PURE__ */ e(
                  "span",
                  {
                    "aria-hidden": "true",
                    style: { transform: `translateX(${M.left}px)`, width: M.width },
                    className: h(
                      "pointer-events-none absolute left-0 transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      i === "line" ? "tk-tab-indicator bottom-0 h-[2px] rounded-full bg-brand" : "tk-seg-thumb bottom-[3px] top-[3px] rounded-md bg-surface dark:bg-elevated"
                    )
                  }
                ),
                t.map((C) => {
                  const H = C.value === x, _ = !C.disabled && (H || !F && C.value === A), J = typeof C.badge == "string" || typeof C.badge == "number", U = h(
                    "relative z-10 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35",
                    H ? "font-medium" : "font-normal",
                    "disabled:cursor-not-allowed disabled:opacity-45",
                    i === "pills" ? ul[v] : cl[v],
                    i === "pills" && "rounded-md",
                    i === "card" && h(
                      "rounded-t-lg border border-b-0",
                      H ? "border-line bg-surface text-brand" : "border-transparent bg-subtle/70 text-fg-muted hover:text-fg"
                    ),
                    i !== "card" && (H ? i === "line" ? "text-brand" : "text-fg" : "text-fg-muted hover:text-fg")
                  ), Q = /* @__PURE__ */ n(ae, { children: [
                    C.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: C.icon }),
                    /* @__PURE__ */ e("span", { children: C.label }),
                    C.badge !== void 0 && (J ? /* @__PURE__ */ e(
                      "span",
                      {
                        className: h(
                          "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold leading-none tabular-nums",
                          H ? "bg-brand/15 text-brand-text dark:bg-brand/25" : "bg-muted text-fg-muted"
                        ),
                        children: C.badge
                      }
                    ) : /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: C.badge }))
                  ] });
                  return C.closable && o ? /* @__PURE__ */ n(
                    "div",
                    {
                      ref: (te) => {
                        j.current[C.value] = te;
                      },
                      className: h(U, "pr-1.5"),
                      children: [
                        /* @__PURE__ */ e(
                          "button",
                          {
                            id: I(C.value),
                            type: "button",
                            role: "tab",
                            "aria-selected": H,
                            "aria-controls": C.content !== void 0 ? E(C.value) : void 0,
                            tabIndex: _ ? 0 : -1,
                            "data-tab-value": C.value,
                            disabled: C.disabled,
                            onClick: () => O(C.value),
                            className: "inline-flex h-full items-center gap-1.5 outline-none focus-visible:underline",
                            children: Q
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": `关闭 ${typeof C.label == "string" ? C.label : "页签"}`,
                            onClick: () => o(C.value),
                            className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                            children: /* @__PURE__ */ e(be, { size: 11 })
                          }
                        )
                      ]
                    },
                    C.value
                  ) : /* @__PURE__ */ e(
                    "button",
                    {
                      id: I(C.value),
                      ref: (te) => {
                        j.current[C.value] = te;
                      },
                      type: "button",
                      role: "tab",
                      "aria-selected": H,
                      "aria-controls": C.content !== void 0 ? E(C.value) : void 0,
                      tabIndex: _ ? 0 : -1,
                      "data-tab-value": C.value,
                      disabled: C.disabled,
                      onClick: () => O(C.value),
                      className: h(U, "active:scale-[0.97]"),
                      children: Q
                    },
                    C.value
                  );
                }),
                u && m && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: m,
                    "aria-label": "新增页签",
                    className: "ml-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-fg-muted transition hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    children: /* @__PURE__ */ e(nt, { size: 13 })
                  }
                )
              ]
            }
          ),
          l && /* @__PURE__ */ e("div", { className: "shrink-0 pb-1", children: l })
        ]
      }
    ),
    (B == null ? void 0 : B.content) !== void 0 && /* @__PURE__ */ e(
      "div",
      {
        id: E(B.value),
        role: "tabpanel",
        "aria-labelledby": I(B.value),
        tabIndex: 0,
        className: h(
          "pt-4 outline-none focus-visible:ring-2 focus-visible:ring-brand/25",
          k === "right" ? "animate-tk-tab-panel-right" : "animate-tk-tab-panel-left"
        ),
        children: B.content
      },
      B.value
    )
  ] });
}
const fl = {
  sm: "h-tk-sm rounded-lg p-[3px]",
  md: "h-tk-md rounded-lg p-[3px]",
  lg: "h-tk-lg rounded-lg p-[3px]"
}, bl = {
  sm: "h-[calc(var(--tkui-control-h-sm)-8px)] px-2.5 text-xs rounded-md",
  md: "h-[calc(var(--tkui-control-h-md)-8px)] px-3 text-[13px] rounded-md",
  lg: "h-[calc(var(--tkui-control-h-lg)-8px)] px-4 text-sm rounded-md"
};
function Ve({
  options: t,
  value: r,
  defaultValue: a,
  onValueChange: s,
  size: i,
  block: d = !1,
  ariaLabel: l,
  className: u
}) {
  var j, M;
  const m = ve(), o = i ?? m.size, [p, c] = $(a ?? ((j = t[0]) == null ? void 0 : j.value) ?? ""), v = r ?? p, w = V(null), b = V({}), [g, x] = $({
    left: 0,
    width: 0,
    ready: !1
  }), f = () => {
    const y = b.current[v];
    !y || y.offsetWidth === 0 || x(
      (T) => T.ready && T.left === y.offsetLeft && T.width === y.offsetWidth ? T : { left: y.offsetLeft, width: y.offsetWidth, ready: !0 }
    );
  };
  _t(() => {
    f();
  }, [v, t.length, o, d]), X(() => {
    f(), window.addEventListener("resize", f);
    let y = null;
    if (typeof ResizeObserver < "u") {
      y = new ResizeObserver(f), w.current && y.observe(w.current);
      const T = b.current[v];
      T && y.observe(T);
    }
    return () => {
      window.removeEventListener("resize", f), y == null || y.disconnect();
    };
  }, [v, t.length, o, d]);
  const k = (y) => {
    r === void 0 && c(y), s == null || s(y);
  }, N = (M = t.find((y) => !y.disabled)) == null ? void 0 : M.value, z = t.some((y) => y.value === v && !y.disabled);
  return /* @__PURE__ */ n(
    "div",
    {
      ref: w,
      role: "radiogroup",
      "aria-label": l,
      onKeyDown: (y) => {
        w.current && Lt(y, w.current, 'button[role="radio"]:not(:disabled)', {
          orientation: "horizontal",
          onSelectFocused: (T) => {
            const O = T.dataset.segValue;
            O !== void 0 && k(O);
          }
        });
      },
      className: h(
        "relative inline-flex items-center overflow-hidden bg-muted",
        fl[o],
        d && "flex w-full",
        u
      ),
      children: [
        g.ready && /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            style: { transform: `translateX(${g.left - 3}px)`, width: g.width },
            className: "tk-seg-thumb pointer-events-none absolute bottom-[3px] left-[3px] top-[3px] rounded-md bg-surface transition-[transform,width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-elevated"
          }
        ),
        t.map((y) => {
          const T = y.value === v, O = !y.disabled && (T || !z && y.value === N), I = !!y.icon && !y.label && y.badge === void 0;
          return /* @__PURE__ */ n(
            "button",
            {
              ref: (E) => {
                b.current[y.value] = E;
              },
              type: "button",
              role: "radio",
              "aria-checked": T,
              tabIndex: O ? 0 : -1,
              "data-seg-value": y.value,
              "aria-label": y.ariaLabel,
              title: y.title,
              "data-testid": y.testId,
              disabled: y.disabled,
              onClick: () => k(y.value),
              className: h(
                "relative z-10 inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                bl[o],
                I && "!px-2",
                d && "flex-1",
                T ? "font-medium text-fg" : "font-normal text-fg-muted hover:text-fg",
                y.disabled && "cursor-not-allowed opacity-45"
              ),
              children: [
                y.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: y.icon }),
                y.label !== void 0 && y.label !== null && /* @__PURE__ */ e("span", { children: y.label }),
                y.badge !== void 0 && y.badge !== null && /* @__PURE__ */ e(
                  "span",
                  {
                    className: h(
                      "inline-flex min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums leading-4",
                      T ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "bg-line/80 text-fg-muted"
                    ),
                    children: y.badge
                  }
                )
              ]
            },
            y.value
          );
        })
      ]
    }
  );
}
function md({
  items: t,
  separator: r,
  maxItems: a,
  size: s,
  className: i
}) {
  const d = ve(), l = s ?? d.size, [u, m] = $(!1), p = !u && a !== void 0 && a >= 3 && t.length > a ? [
    { item: t[0], key: "0" },
    { ellipsis: !0, key: "ellipsis" },
    ...t.slice(-(a - 1)).map((c, v) => ({ item: c, key: `tail-${v}` }))
  ] : t.map((c, v) => ({ item: c, key: String(v) }));
  return /* @__PURE__ */ e(
    "nav",
    {
      "aria-label": "面包屑导航",
      className: h(
        l === "sm" ? "text-xs" : l === "lg" ? "text-sm" : "text-[13px]",
        i
      ),
      children: /* @__PURE__ */ e("ol", { className: "flex flex-wrap items-center gap-1.5", children: p.map((c, v) => {
        const w = v === p.length - 1;
        return /* @__PURE__ */ n("li", { className: "inline-flex items-center gap-1.5", children: [
          v > 0 && /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "text-fg-dim", children: r ?? /* @__PURE__ */ e(yt, { size: 13 }) }),
          c.ellipsis ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => m(!0),
              "aria-label": "展开全部路径",
              title: "展开全部路径",
              className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: /* @__PURE__ */ e(Dr, { size: 13 })
            }
          ) : c.item ? w ? /* @__PURE__ */ n(
            "span",
            {
              "aria-current": "page",
              className: "inline-flex items-center gap-1 font-semibold text-fg",
              children: [
                c.item.icon,
                c.item.label
              ]
            }
          ) : c.item.href ? /* @__PURE__ */ n(
            "a",
            {
              href: c.item.href,
              onClick: c.item.onClick,
              className: "inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                c.item.icon,
                c.item.label
              ]
            }
          ) : /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              onClick: c.item.onClick,
              className: "inline-flex items-center gap-1 rounded text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                c.item.icon,
                c.item.label
              ]
            }
          ) : null
        ] }, c.key);
      }) })
    }
  );
}
function fd({
  items: t,
  current: r,
  size: a,
  orientation: s = "horizontal",
  onStepClick: i,
  className: d
}) {
  const l = ve(), u = a ?? l.size, m = u === "sm" ? "h-6 w-6 text-[11px]" : u === "lg" ? "h-9 w-9 text-sm" : "h-7 w-7 text-xs";
  return s === "vertical" ? /* @__PURE__ */ e("ol", { className: h("flex flex-col", d), children: t.map((o, p) => {
    const c = o.status ?? (p < r ? "finish" : p === r ? "process" : "wait"), v = p === t.length - 1;
    return /* @__PURE__ */ n("li", { className: "flex gap-3", children: [
      /* @__PURE__ */ n("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: h(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              m,
              c === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              c === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              c === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              c === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: c === "finish" ? /* @__PURE__ */ e(
              ge,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `v-check-${p}`
            ) : c === "error" ? /* @__PURE__ */ e(
              be,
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
            className: h(
              "absolute inset-0 origin-top rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              c === "finish" ? "scale-y-100" : "scale-y-0"
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ n("div", { className: h("min-w-0 flex-1", !v && "pb-5"), children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: h(
              "font-semibold",
              u === "sm" ? "text-xs leading-6" : u === "lg" ? "text-sm leading-9" : "text-[13px] leading-7",
              c === "process" ? "text-fg" : c === "error" ? "text-red-600 dark:text-red-400" : c === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: o.title
          }
        ),
        o.description && /* @__PURE__ */ e("p", { className: "text-xs leading-relaxed text-fg-muted", children: o.description })
      ] })
    ] }, p);
  }) }) : /* @__PURE__ */ e("ol", { className: h("flex w-full items-start gap-2", d), children: t.map((o, p) => {
    const c = o.status ?? (p < r ? "finish" : p === r ? "process" : "wait"), v = p === t.length - 1;
    return /* @__PURE__ */ e("li", { className: h("flex items-start", v ? "shrink-0" : "min-w-0 flex-1"), children: /* @__PURE__ */ n("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ n("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: h(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              m,
              c === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              c === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              c === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              c === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: c === "finish" ? /* @__PURE__ */ e(
              ge,
              {
                size: u === "sm" ? 12 : u === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `h-check-${p}`
            ) : c === "error" ? /* @__PURE__ */ e(
              be,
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
            className: h(
              "whitespace-nowrap font-semibold leading-none transition-colors duration-200",
              u === "sm" ? "text-xs" : u === "lg" ? "text-sm" : "text-[13px]",
              c === "process" ? "text-fg" : c === "error" ? "text-red-600 dark:text-red-400" : c === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: o.title
          }
        ),
        !v && /* @__PURE__ */ e("div", { className: "relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: h(
              "absolute inset-0 origin-left rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              c === "finish" ? "scale-x-100" : "scale-x-0"
            )
          }
        ) })
      ] }),
      o.description && /* @__PURE__ */ e(
        "p",
        {
          className: h(
            "mt-1.5 pr-3 text-xs leading-relaxed text-fg-muted",
            u === "sm" ? "pl-[34px]" : u === "lg" ? "pl-[46px]" : "pl-[38px]"
          ),
          children: o.description
        }
      )
    ] }) }, p);
  }) });
}
function pl({
  open: t,
  triggerRef: r,
  floatingRef: a,
  onClose: s,
  placement: i = "bottom",
  align: d = "start",
  matchWidth: l = !1,
  offset: u = 6,
  estimatedHeight: m = 280,
  minWidth: o
}) {
  const [p, c] = $({
    top: 0,
    left: 0,
    maxHeight: 320,
    placement: i,
    ready: !1
  });
  _t(() => {
    if (!t) {
      c((g) => g.ready ? { ...g, ready: !1 } : g);
      return;
    }
    const w = () => {
      const g = r.current;
      if (!g) return;
      const x = g.getBoundingClientRect(), f = a.current, k = window.innerWidth, N = window.innerHeight, z = 10, j = (f == null ? void 0 : f.offsetHeight) || m, M = l ? Math.max(x.width, o ?? 0) : void 0, y = (f == null ? void 0 : f.offsetWidth) || M || o || 240;
      if (i === "left" || i === "right") {
        const L = k - x.right - u - z, D = x.left - u - z;
        let C = i;
        i === "right" && L < y && D > L ? C = "left" : i === "left" && D < y && L > D && (C = "right");
        const H = C === "right" ? x.right + u : x.left - u - y, _ = Math.max(z, Math.min(H, k - y - z));
        let J = x.top + (x.height - j) / 2;
        d === "start" ? J = x.top : d === "end" && (J = x.bottom - j), J = Math.max(z, Math.min(J, N - j - z)), c({
          top: J,
          left: _,
          width: M,
          maxHeight: Math.min(N - z * 2, 420),
          placement: C,
          ready: !0
        });
        return;
      }
      const T = N - x.bottom - u - z, O = x.top - u - z;
      let I = i;
      i === "bottom" && T < Math.min(j, 220) && O > T ? I = "top" : i === "top" && O < Math.min(j, 220) && T > O && (I = "bottom");
      const E = Math.max(140, I === "bottom" ? T : O);
      let A = x.left;
      d === "end" ? A = x.right - y : d === "center" && (A = x.left + (x.width - y) / 2), A = Math.max(z, Math.min(A, k - y - z));
      const F = Math.min(j, E), B = I === "bottom" ? Math.min(x.bottom + u, N - z - 40) : Math.max(z, x.top - u - F);
      c({
        top: B,
        left: A,
        width: M,
        maxHeight: Math.min(E, 420),
        placement: I,
        ready: !0
      });
    };
    w();
    const b = requestAnimationFrame(w);
    return window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), () => {
      cancelAnimationFrame(b), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    };
  }, [d, m, a, l, o, u, t, i, r]);
  const v = V(s);
  return v.current = s, X(() => {
    if (!t || !v.current) return;
    const w = (g) => {
      var f, k, N;
      const x = g.target;
      (f = r.current) != null && f.contains(x) || (k = a.current) != null && k.contains(x) || (N = v.current) == null || N.call(v);
    }, b = (g) => {
      var x;
      g.key === "Escape" && (g.stopPropagation(), (x = v.current) == null || x.call(v));
    };
    return document.addEventListener("pointerdown", w), document.addEventListener("keydown", b), () => {
      document.removeEventListener("pointerdown", w), document.removeEventListener("keydown", b);
    };
  }, [a, t, r]), p;
}
function lr(t) {
  if (typeof document > "u")
    return { isDark: !1, themeStyle: {} };
  const r = t ?? document.documentElement, a = r.closest("[data-theme], .dark") ?? document.documentElement, s = a.classList.contains("dark") || a.getAttribute("data-theme") === "dark" || document.documentElement.classList.contains("dark"), i = getComputedStyle(r), d = ["--tkui-brand", "--tkui-brand-hover", "--tkui-brand-deep", "--tkui-brand-soft", "--tkui-brand-border"], l = {};
  for (const u of d) {
    const m = i.getPropertyValue(u).trim();
    m && (l[u] = m);
  }
  return { isDark: s, themeStyle: l };
}
const na = {
  medium: 600,
  expanded: 840
};
function hl(t, r) {
  const a = (r == null ? void 0 : r.medium) ?? na.medium, s = (r == null ? void 0 : r.expanded) ?? na.expanded;
  return t < a ? "compact" : t < s ? "medium" : "expanded";
}
function es(t, r, a) {
  const s = r ?? hl(t, a);
  return {
    width: t,
    widthClass: s,
    isCompact: s === "compact",
    isMedium: s === "medium",
    isExpanded: s === "expanded"
  };
}
function vn(t) {
  const { viewportOverride: r } = ve(), [a, s] = $(
    () => typeof window < "u" ? window.innerWidth : 1280
  );
  return X(() => {
    if (typeof window > "u") return;
    let i = 0;
    const d = () => {
      cancelAnimationFrame(i), i = requestAnimationFrame(() => s(window.innerWidth));
    };
    return s(window.innerWidth), window.addEventListener("resize", d, { passive: !0 }), () => {
      cancelAnimationFrame(i), window.removeEventListener("resize", d);
    };
  }, []), es(a, r, t);
}
function xl(t, r = !0, a) {
  const { viewportOverride: s } = ve(), [i, d] = $(
    () => typeof window < "u" && r ? window.innerWidth : 1280
  );
  return X(() => {
    const l = t.current;
    if (!l || typeof ResizeObserver > "u") return;
    (() => {
      const o = Math.round(l.getBoundingClientRect().width);
      o > 0 && d(o);
    })();
    const m = new ResizeObserver((o) => {
      for (const p of o) {
        const c = Math.round(p.contentRect.width);
        c > 0 && d(c);
      }
    });
    return m.observe(l), () => m.disconnect();
  }, [t]), es(i, s, a);
}
function We({
  open: t,
  onClose: r,
  triggerRef: a,
  floatingRef: s,
  placement: i = "bottom",
  align: d = "start",
  offset: l = 6,
  matchWidth: u = !1,
  minWidth: m,
  estimatedHeight: o = 260,
  popoverMode: p = "auto",
  preferJsPositioning: c = !1,
  className: v,
  style: w,
  children: b,
  ...g
}) {
  const f = `--tk-a-${ke().replace(/[^a-zA-Z0-9_-]/g, "")}`, k = V(null), N = s ?? k, z = V(r);
  z.current = r;
  const j = V(0), M = ir(), y = M && !c && Qi(), T = p === "hint" ? Xi() ? "hint" : "manual" : p, O = V(() => {
    var D;
    return (D = z.current) == null ? void 0 : D.call(z);
  }).current, I = pl({
    open: t && !y,
    triggerRef: a,
    floatingRef: N,
    onClose: M && T === "auto" ? void 0 : O,
    placement: i,
    align: d,
    matchWidth: u,
    offset: l,
    minWidth: m,
    estimatedHeight: o
  });
  X(() => {
    if (!M || T !== "auto") return;
    const D = (C) => {
      var _;
      if (j.current === 0) return;
      const H = performance.now() - j.current;
      if (j.current = 0, H < 400) {
        const J = C.target;
        J && ((_ = a.current) != null && _.contains(J)) && (C.stopPropagation(), C.preventDefault());
      }
    };
    return document.addEventListener("click", D, !0), () => document.removeEventListener("click", D, !0);
  }, [M, T, a]), _t(() => {
    if (!t || !y) return;
    const D = a.current;
    if (!D) return;
    const C = D.style.getPropertyValue("anchor-name");
    return D.style.setProperty("anchor-name", f), () => {
      C ? D.style.setProperty("anchor-name", C) : D.style.removeProperty("anchor-name");
    };
  }, [f, y, t, a]), _t(() => {
    var J, U;
    if (!t || !M) return;
    const D = N.current;
    if (!D) return;
    const C = a.current ?? void 0;
    try {
      if (!D.matches(":popover-open"))
        try {
          (J = D.showPopover) == null || J.call(D, C ? { source: C } : void 0);
        } catch {
          (U = D.showPopover) == null || U.call(D);
        }
    } catch {
    }
    const H = (Q) => {
      var ne;
      Q.newState === "closed" && ((ne = z.current) == null || ne.call(z));
    }, _ = (Q) => {
      var ne;
      if (T !== "auto") return;
      const te = Q.target;
      te && ((ne = a.current) != null && ne.contains(te)) && (j.current = performance.now());
    };
    return D.addEventListener("toggle", H), T === "auto" && document.addEventListener("pointerdown", _, !0), () => {
      var Q;
      D.removeEventListener("toggle", H), T === "auto" && document.removeEventListener("pointerdown", _, !0);
      try {
        D.matches(":popover-open") && ((Q = D.hidePopover) == null || Q.call(D));
      } catch {
      }
    };
  }, [M, T, t, N, a]), X(() => {
    if (!t || !M || !y || T === "auto") return;
    const D = (H) => {
      var J, U, Q;
      const _ = H.target;
      _ && ((J = a.current) != null && J.contains(_) || (U = N.current) != null && U.contains(_) || (Q = z.current) == null || Q.call(z));
    }, C = (H) => {
      var _;
      H.key === "Escape" && (H.stopPropagation(), (_ = z.current) == null || _.call(z));
    };
    return document.addEventListener("pointerdown", D), document.addEventListener("keydown", C), () => {
      document.removeEventListener("pointerdown", D), document.removeEventListener("keydown", C);
    };
  }, [y, M, T, t, N, a]);
  const E = u ? y ? { minWidth: m ? `max(${m}px, anchor-size(width))` : "anchor-size(width)" } : { width: I.width } : m ? { minWidth: m } : {};
  if (!t || typeof document > "u") return null;
  const A = y ? i : I.placement, F = y ? 360 : I.maxHeight, B = typeof b == "function" ? b({
    placement: A,
    maxHeight: F,
    anchorMode: y ? "css" : "js"
  }) : b;
  if (M) {
    const D = y ? {
      ...E,
      ...w,
      positionAnchor: f,
      "--tk-anchor-offset": `${l}px`
    } : {
      ...E,
      ...w,
      position: "fixed",
      inset: "auto",
      margin: 0,
      top: I.top,
      left: I.left,
      visibility: I.ready ? "visible" : "hidden"
    };
    return /* @__PURE__ */ e(
      "div",
      {
        ref: N,
        popover: T,
        "data-anchor-mode": y ? "css" : "js",
        "data-anchor-pos": `${i}-${d}`,
        "data-placement": A,
        style: D,
        className: h("tk-popover", v),
        ...g,
        children: B
      }
    );
  }
  const L = lr(a.current);
  return In(
    /* @__PURE__ */ e(
      "div",
      {
        ref: N,
        "data-theme": L.isDark ? "dark" : "light",
        "data-placement": I.placement,
        style: {
          ...L.themeStyle,
          ...E,
          ...w,
          position: "fixed",
          top: I.top,
          left: I.left,
          zIndex: 9999,
          visibility: I.ready ? "visible" : "hidden"
        },
        className: h(L.isDark && "dark", v),
        ...g,
        children: B
      }
    ),
    document.body
  );
}
const gl = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-[1060px]"
};
function Jt({
  open: t,
  onOpenChange: r,
  title: a,
  description: s,
  headerExtra: i,
  hideHeader: d = !1,
  size: l = "md",
  tone: u = "default",
  closeOnBackdrop: m = !0,
  closeOnEsc: o = !0,
  mobileSheet: p = !0,
  footer: c,
  children: v,
  className: w,
  bodyClassName: b,
  testId: g
}) {
  const x = ke(), f = ke(), { isCompact: k } = vn(), N = p && k, { dialogRef: z, mounted: j, closedbyAttr: M } = Dn({
    open: t,
    onClose: () => r(!1),
    closeOnBackdrop: m,
    closeOnEsc: o
  });
  return j ? /* @__PURE__ */ n(
    "dialog",
    {
      ref: z,
      closedby: M,
      "aria-labelledby": !d && a ? x : void 0,
      "aria-describedby": !d && s ? f : void 0,
      "aria-label": d || !a ? "对话框" : void 0,
      "data-testid": g,
      "data-dialog-variant": N ? "sheet" : "modal",
      "data-presentation": N ? "sheet" : "dialog",
      className: h(
        "tk-dialog overflow-hidden border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        N ? "w-full rounded-t-[22px] rounded-b-none border-b-0" : h("w-[calc(100vw-2rem)] rounded-2xl", gl[l]),
        w
      ),
      children: [
        N && /* @__PURE__ */ e("div", { className: "flex shrink-0 justify-center pt-2.5 pb-1", children: /* @__PURE__ */ e("span", { className: "h-1 w-9 rounded-full bg-line-strong" }) }),
        !d && /* @__PURE__ */ n("div", { className: "flex shrink-0 items-start justify-between gap-4 border-b border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.75)]", children: [
          /* @__PURE__ */ n("div", { className: "flex min-w-0 items-start gap-3", children: [
            u !== "default" && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                className: h(
                  "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  u === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                ),
                children: /* @__PURE__ */ e(nr, { size: 16 })
              }
            ),
            /* @__PURE__ */ n("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("h2", { id: x, className: "tk-heading-balance text-base font-bold text-fg", children: a }),
              s && /* @__PURE__ */ e("p", { id: f, className: "mt-1 text-xs text-fg-muted", children: s })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-2", children: [
            i,
            /* @__PURE__ */ e(At, { label: "关闭对话框", size: "sm", onClick: () => r(!1), children: /* @__PURE__ */ e(be, { size: 16 }) })
          ] })
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            className: h(
              "min-h-0 flex-1 max-h-[78dvh] overflow-y-auto p-tk-panel tk-scrollbar tk-scrollbar-stable",
              b
            ),
            children: v
          }
        ),
        c && /* @__PURE__ */ e(
          "div",
          {
            className: h(
              "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.68)]",
              N && "pb-[max(0.85rem,env(safe-area-inset-bottom))]"
            ),
            children: c
          }
        )
      ]
    }
  ) : null;
}
function bd({
  open: t = !0,
  title: r,
  message: a,
  confirmLabel: s = "确认",
  cancelLabel: i = "取消",
  danger: d = !1,
  onConfirm: l,
  onClose: u,
  testId: m
}) {
  const [o, p] = $(!1);
  return /* @__PURE__ */ e(
    Jt,
    {
      open: t,
      onOpenChange: (v) => !v && !o && u(),
      closeOnBackdrop: !o,
      closeOnEsc: !o,
      title: r,
      size: "sm",
      tone: d ? "danger" : "default",
      testId: m,
      footer: /* @__PURE__ */ n(ae, { children: [
        /* @__PURE__ */ e(
          Y,
          {
            variant: "secondary",
            size: "sm",
            autoFocus: d,
            disabled: o,
            onClick: u,
            children: i
          }
        ),
        /* @__PURE__ */ e(
          Y,
          {
            variant: d ? "danger" : "primary",
            size: "sm",
            autoFocus: !d,
            loading: o,
            onClick: async () => {
              if (!o) {
                p(!0);
                try {
                  await l(), u();
                } catch {
                } finally {
                  p(!1);
                }
              }
            },
            children: s
          }
        )
      ] }),
      children: /* @__PURE__ */ e("div", { className: "text-[13px] leading-relaxed text-fg-secondary", children: a })
    }
  );
}
function pd({
  open: t = !0,
  title: r,
  label: a,
  initialValue: s = "",
  placeholder: i,
  confirmLabel: d = "确认",
  cancelLabel: l = "取消",
  maxLength: u = 60,
  onSubmit: m,
  onClose: o,
  testId: p
}) {
  const c = ke(), [v, w] = $(s), [b, g] = $(!1), x = V(null);
  X(() => {
    t && (w(s), window.setTimeout(() => {
      var k, N;
      (k = x.current) == null || k.focus(), (N = x.current) == null || N.select();
    }, 20));
  }, [s, t]);
  const f = async (k) => {
    k.preventDefault();
    const N = v.trim();
    if (!(!N || b)) {
      g(!0);
      try {
        await m(N), o();
      } catch {
      } finally {
        g(!1);
      }
    }
  };
  return /* @__PURE__ */ e(
    Jt,
    {
      open: t,
      onOpenChange: (k) => !k && !b && o(),
      closeOnBackdrop: !b,
      closeOnEsc: !b,
      title: r,
      size: "sm",
      testId: p,
      footer: /* @__PURE__ */ n(ae, { children: [
        /* @__PURE__ */ e(Y, { variant: "secondary", size: "sm", disabled: b, onClick: o, children: l }),
        /* @__PURE__ */ e(
          Y,
          {
            variant: "primary",
            size: "sm",
            loading: b,
            disabled: !v.trim(),
            onClick: (k) => void f(k),
            children: d
          }
        )
      ] }),
      children: /* @__PURE__ */ n("form", { onSubmit: f, className: "space-y-2", children: [
        /* @__PURE__ */ e("label", { htmlFor: c, className: "block text-xs font-semibold text-fg-secondary", children: a }),
        /* @__PURE__ */ e(
          "input",
          {
            id: c,
            ref: x,
            type: "text",
            autoFocus: !0,
            value: v,
            maxLength: u,
            placeholder: i,
            onChange: (k) => w(k.target.value),
            className: "h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-[13px] text-fg shadow-tk-inset transition-colors placeholder:text-fg-dim focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
          }
        )
      ] })
    }
  );
}
const vl = {
  sm: "w-[min(20rem,calc(100vw-24px))]",
  md: "w-[min(28rem,calc(100vw-24px))]",
  lg: "w-[min(36rem,calc(100vw-24px))]"
}, yl = {
  sm: "w-[min(272px,84%)]",
  md: "w-[min(24rem,88%)]",
  lg: "w-[min(32rem,92%)]"
}, wl = {
  left: "-translate-x-full",
  right: "translate-x-full",
  top: "-translate-y-full",
  bottom: "translate-y-full"
};
function or({
  open: t,
  onClose: r,
  onOpenChange: a,
  title: s,
  description: i,
  extra: d,
  side: l = "right",
  size: u = "md",
  maskClosable: m = !0,
  contained: o = !1,
  footer: p,
  bodyClassName: c,
  testId: v,
  children: w
}) {
  const b = ke(), g = ke(), x = V(null), f = V(null), [k, N] = $(o && t), z = V(k);
  z.current = k;
  const [j, M] = $(!1), y = Re(() => {
    r == null || r(), a == null || a(!1);
  }, [r, a]), { dialogRef: T, mounted: O, closedbyAttr: I } = Dn({
    open: !o && t,
    onClose: y,
    closeOnBackdrop: m,
    closeOnEsc: !0
  });
  X(() => {
    var D;
    if (!o) {
      N(!1), M(!1);
      return;
    }
    if (t) {
      f.current = document.activeElement instanceof HTMLElement ? document.activeElement : null, N(!0);
      let C = 0;
      const H = requestAnimationFrame(() => {
        C = requestAnimationFrame(() => {
          M(!0);
          const _ = x.current;
          _ && !_.contains(document.activeElement) && _.focus({ preventScroll: !0 });
        });
      });
      return () => {
        cancelAnimationFrame(H), cancelAnimationFrame(C);
      };
    }
    if (!z.current) return;
    M(!1);
    const B = typeof window < "u" && ((D = window.matchMedia) == null ? void 0 : D.call(window, "(prefers-reduced-motion: reduce)").matches), L = window.setTimeout(() => {
      N(!1);
      const C = f.current;
      f.current = null, C && C.isConnected && C.focus({ preventScroll: !0 });
    }, B ? 0 : 200);
    return () => window.clearTimeout(L);
  }, [o, t]), X(() => {
    if (!o || !t) return;
    const B = (L) => {
      if (!(L.defaultPrevented || L.key !== "Escape")) {
        try {
          if (document.querySelector(":popover-open")) return;
        } catch {
        }
        L.stopPropagation(), y();
      }
    };
    return window.addEventListener("keydown", B), () => window.removeEventListener("keydown", B);
  }, [o, t, y]);
  const E = l === "top" || l === "bottom", A = u === "sm" ? "max-h-[36dvh]" : u === "lg" ? "max-h-[76dvh]" : "max-h-[54dvh]", F = /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n("header", { className: "flex shrink-0 items-start justify-between gap-3 border-b border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.75)]", children: [
      /* @__PURE__ */ n("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e("h2", { id: b, className: "tk-heading-balance text-base font-bold text-fg", children: s }),
        i && /* @__PURE__ */ e("p", { id: g, className: "mt-0.5 text-xs text-fg-muted", children: i })
      ] }),
      /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        d,
        /* @__PURE__ */ e(At, { label: "关闭抽屉", size: "sm", onClick: y, children: /* @__PURE__ */ e(be, { size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: h("min-h-0 flex-1 overflow-y-auto p-tk-panel tk-scrollbar tk-scrollbar-stable", c), children: w }),
    p && /* @__PURE__ */ e("footer", { className: "flex shrink-0 items-center justify-end gap-2 border-t border-line px-tk-panel py-[calc(var(--tkui-pad-panel)*0.68)] pb-[max(0.85rem,env(safe-area-inset-bottom))]", children: p })
  ] });
  return o ? k ? /* @__PURE__ */ n(
    "div",
    {
      "data-testid": v,
      "data-drawer-contained": "true",
      "data-dialog-variant": `drawer-${l}`,
      className: h(
        "absolute inset-0 z-40 flex overflow-hidden",
        l === "right" && "justify-end",
        l === "left" && "justify-start",
        l === "top" && "items-start",
        l === "bottom" && "items-end"
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            "aria-hidden": "true",
            onClick: () => m && y(),
            className: h(
              "absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none",
              j ? "opacity-100" : "opacity-0"
            )
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: x,
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": b,
            "aria-describedby": i ? g : void 0,
            tabIndex: -1,
            className: h(
              "relative z-10 flex flex-col overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg outline-none transition-transform duration-200 ease-out motion-reduce:transition-none",
              E ? h("w-full", A) : h("h-full", yl[u]),
              l === "right" && "border-l",
              l === "left" && "border-r",
              l === "top" && "border-b",
              l === "bottom" && "border-t",
              j ? "translate-x-0 translate-y-0" : wl[l]
            ),
            children: F
          }
        )
      ]
    }
  ) : null : O ? /* @__PURE__ */ e(
    "dialog",
    {
      ref: T,
      closedby: I,
      "aria-labelledby": b,
      "aria-describedby": i ? g : void 0,
      "data-testid": v,
      "data-dialog-variant": `drawer-${l}`,
      className: h(
        "tk-dialog overflow-hidden border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        E ? h("w-full", A) : h("h-[100dvh]", vl[u]),
        l === "right" && "border-l",
        l === "left" && "border-r",
        l === "top" && "border-b",
        l === "bottom" && "border-t"
      ),
      children: F
    }
  ) : null;
}
const kl = {
  bottom: "-top-[5px] left-1/2 -translate-x-1/2 border-l border-t",
  top: "-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r",
  right: "-left-[5px] top-1/2 -translate-y-1/2 border-b border-l",
  left: "-right-[5px] top-1/2 -translate-y-1/2 border-r border-t"
};
function hd({
  trigger: t,
  title: r,
  content: a,
  placement: s = "bottom",
  align: i = "center",
  showArrow: d = !0,
  className: l
}) {
  const [u, m] = $(!1), o = V(null), p = V(null);
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e("span", { ref: o, className: "inline-flex", onClick: () => m((c) => !c), children: t }),
    /* @__PURE__ */ e(
      We,
      {
        open: u,
        onClose: () => m(!1),
        triggerRef: o,
        floatingRef: p,
        placement: s,
        align: i,
        offset: d ? 10 : 6,
        minWidth: 240,
        estimatedHeight: 160,
        popoverMode: "auto",
        preferJsPositioning: d,
        className: h(
          "w-72 rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
          l
        ),
        children: ({ placement: c }) => /* @__PURE__ */ n(ae, { children: [
          d && /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: h(
                "pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-line bg-elevated",
                kl[c]
              )
            }
          ),
          r && /* @__PURE__ */ e("div", { className: "mb-1.5 text-[13px] font-bold text-fg", children: r }),
          /* @__PURE__ */ e("div", { className: "text-xs leading-relaxed text-fg-secondary", children: a })
        ] })
      }
    )
  ] });
}
function Nl({
  trigger: t,
  items: r,
  align: a = "end"
}) {
  const [s, i] = $(!1), d = V(!1), l = V(null), u = V(null);
  X(() => {
    !s || !d.current || (d.current = !1, window.requestAnimationFrame(() => {
      var p;
      const o = (p = u.current) == null ? void 0 : p.querySelector(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)'
      );
      o == null || o.focus();
    }));
  }, [s]);
  const m = Re((o = !1) => {
    i(!1), o && window.requestAnimationFrame(() => {
      var c;
      const p = ((c = l.current) == null ? void 0 : c.querySelector("button, [tabindex]")) ?? l.current;
      p == null || p.focus();
    });
  }, []);
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: l,
        className: "inline-flex",
        onClick: () => i((o) => !o),
        onKeyDown: (o) => {
          o.key === "ArrowDown" && (o.preventDefault(), d.current = !0, i(!0));
        },
        children: t
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: s,
        onClose: () => i(!1),
        triggerRef: l,
        floatingRef: u,
        placement: "bottom",
        align: a,
        minWidth: 210,
        estimatedHeight: 200,
        popoverMode: "auto",
        role: "menu",
        onKeyDown: (o) => {
          if (o.key === "Escape") {
            o.preventDefault(), o.stopPropagation(), m(!0);
            return;
          }
          if (o.key === "Tab") {
            i(!1);
            return;
          }
          Lt(
            o,
            u.current,
            '[role="menuitem"], [role="menuitemcheckbox"]',
            { orientation: "vertical", loop: !0 }
          );
        },
        className: "min-w-[210px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md tk-menu-stagger",
        children: r.map((o) => {
          const p = o.checked !== void 0;
          return /* @__PURE__ */ n("div", { children: [
            o.dividerBefore && /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: p ? "menuitemcheckbox" : "menuitem",
                "aria-checked": p ? !!o.checked : void 0,
                "data-testid": o.testId,
                disabled: o.disabled,
                onClick: () => {
                  var c;
                  o.disabled || ((c = o.onSelect) == null || c.call(o), m(!1));
                },
                className: h(
                  "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors duration-150 active:scale-[0.985] focus-visible:bg-muted focus-visible:outline-none",
                  o.danger ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  o.disabled && "cursor-not-allowed opacity-45"
                ),
                children: [
                  p ? /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-brand", children: o.checked && /* @__PURE__ */ e(ge, { size: 13, strokeWidth: 2.5, className: "animate-tk-check-pop" }) }) : o.icon && /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "inline-flex shrink-0 opacity-80 transition-transform duration-150 group-hover:scale-105",
                      children: o.icon
                    }
                  ),
                  /* @__PURE__ */ n("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ e("span", { className: "block font-medium leading-tight", children: o.label }),
                    o.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-[11px] text-fg-muted", children: o.description })
                  ] }),
                  o.shortcut && /* @__PURE__ */ e(
                    "kbd",
                    {
                      "aria-hidden": "true",
                      className: "rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted",
                      children: o.shortcut
                    }
                  )
                ]
              }
            )
          ] }, o.id);
        })
      }
    )
  ] });
}
function xd({
  label: t,
  shortcut: r,
  placement: a = "top",
  children: s
}) {
  const i = ke(), [d, l] = $(!1), u = V(null), m = V(null), o = V(null), p = () => {
    u.current !== null && (window.clearTimeout(u.current), u.current = null);
  }, c = () => {
    p(), l(!0);
  }, v = () => {
    p(), u.current = window.setTimeout(() => {
      l(!1);
    }, 100);
  };
  return X(() => () => p(), []), X(() => {
    if (!d) return;
    const w = (b) => {
      b.key === "Escape" && (p(), l(!1));
    };
    return document.addEventListener("keydown", w), () => document.removeEventListener("keydown", w);
  }, [d]), /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: m,
        "aria-describedby": d ? i : void 0,
        className: "inline-flex",
        onMouseEnter: c,
        onMouseLeave: v,
        onFocus: c,
        onBlur: v,
        children: s
      }
    ),
    /* @__PURE__ */ n(
      We,
      {
        open: d,
        onClose: () => l(!1),
        triggerRef: m,
        floatingRef: o,
        placement: a,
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
          r && /* @__PURE__ */ e(
            "kbd",
            {
              "aria-hidden": "true",
              className: "rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] text-white/90 dark:bg-slate-900/15 dark:text-slate-900",
              children: r
            }
          )
        ]
      }
    )
  ] });
}
function gd({
  title: t,
  description: r,
  confirmText: a = "确认",
  cancelText: s = "取消",
  tone: i = "danger",
  onConfirm: d,
  onCancel: l,
  placement: u = "bottom",
  align: m = "end",
  children: o
}) {
  const p = ke(), c = ke(), [v, w] = $(!1), b = V(null), g = V(null);
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e("span", { ref: b, className: "inline-flex", onClick: () => w((x) => !x), children: o }),
    /* @__PURE__ */ n(
      We,
      {
        open: v,
        onClose: () => w(!1),
        triggerRef: b,
        floatingRef: g,
        placement: u,
        align: m,
        minWidth: 260,
        estimatedHeight: 130,
        popoverMode: "auto",
        role: "alertdialog",
        "aria-labelledby": p,
        "aria-describedby": r ? c : void 0,
        className: "w-[280px] rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ n("div", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                className: h(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                  i === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : i === "warning" ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-brand-soft text-brand"
                ),
                children: /* @__PURE__ */ e(nr, { size: 13 })
              }
            ),
            /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e("div", { id: p, className: "text-[13px] font-semibold text-fg", children: t }),
              r && /* @__PURE__ */ e("p", { id: c, className: "mt-1 text-xs leading-relaxed text-fg-muted", children: r })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "mt-3 flex items-center justify-end gap-2", children: [
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "ghost",
                onClick: () => {
                  l == null || l(), w(!1);
                },
                children: s
              }
            ),
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: i === "danger" ? "danger" : "primary",
                onClick: () => {
                  d == null || d(), w(!1);
                },
                children: a
              }
            )
          ] })
        ]
      }
    )
  ] });
}
const ts = Ir(null);
function vd() {
  const t = Tn(ts);
  if (!t) throw new Error("useToast must be used within ToastProvider");
  return t;
}
const zl = {
  neutral: "bg-slate-400",
  brand: "bg-brand",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500"
};
function Cl({
  items: t,
  onDismiss: r,
  onPause: a,
  onResume: s,
  suppressLiveRegion: i = !1,
  className: d
}) {
  const l = V(null), u = V(0), m = ir();
  if (_t(() => {
    var w, b, g;
    if (!m || !l.current) return;
    const c = l.current, v = t.length > u.current;
    u.current = t.length;
    try {
      t.length > 0 ? (v && c.matches(":popover-open") && ((w = c.hidePopover) == null || w.call(c)), c.matches(":popover-open") || (b = c.showPopover) == null || b.call(c)) : c.matches(":popover-open") && ((g = c.hidePopover) == null || g.call(c));
    } catch {
    }
  }, [m, t.length]), typeof document > "u") return null;
  const o = t.map((c) => /* @__PURE__ */ n(
    "div",
    {
      onMouseEnter: () => a == null ? void 0 : a(c.id),
      onMouseLeave: () => s == null ? void 0 : s(c.id),
      onFocus: () => a == null ? void 0 : a(c.id),
      onBlur: () => s == null ? void 0 : s(c.id),
      className: "pointer-events-auto flex items-start gap-2.5 rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-toast-in",
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: h("mt-1.5 h-2 w-2 shrink-0 rounded-full", zl[c.tone ?? "brand"])
          }
        ),
        /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: c.title }),
          c.description && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs text-fg-muted", children: c.description }),
          c.action && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                var v;
                (v = c.action) == null || v.onClick(), r(c.id);
              },
              className: "mt-1.5 inline-flex items-center rounded-md bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground transition hover:bg-brand-hover",
              children: c.action.label
            }
          )
        ] }),
        /* @__PURE__ */ e(At, { label: "关闭通知", size: "sm", onClick: () => r(c.id), children: /* @__PURE__ */ e(be, { size: 13 }) })
      ]
    },
    c.id
  ));
  if (m)
    return /* @__PURE__ */ e(
      "div",
      {
        ref: l,
        popover: "manual",
        role: "region",
        "aria-label": "通知",
        "aria-live": i ? void 0 : "polite",
        className: h(
          "tk-toast-region pointer-events-none flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2",
          d
        ),
        children: o
      }
    );
  const p = lr(null);
  return In(
    /* @__PURE__ */ e(
      "div",
      {
        role: "region",
        "aria-label": "通知",
        "aria-live": i ? void 0 : "polite",
        "data-theme": p.isDark ? "dark" : "light",
        style: p.themeStyle,
        className: h(
          p.isDark && "dark",
          "pointer-events-none fixed right-4 top-14 z-[9999] flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2",
          d
        ),
        children: o
      }
    ),
    document.body
  );
}
function yd({ children: t }) {
  const [r, a] = $([]), s = V(
    /* @__PURE__ */ new Map()
  ), i = Re((o) => {
    const p = s.current.get(o);
    p != null && p.timer && window.clearTimeout(p.timer), s.current.delete(o), a((c) => c.filter((v) => v.id !== o));
  }, []), d = Re(
    (o, p) => {
      const c = window.setTimeout(() => i(o), p);
      s.current.set(o, { timer: c, remaining: p, startedAt: Date.now() });
    },
    [i]
  ), l = Re((o) => {
    const p = s.current.get(o);
    if (!p || p.timer === null) return;
    window.clearTimeout(p.timer);
    const c = Date.now() - p.startedAt;
    p.timer = null, p.remaining = Math.max(400, p.remaining - c);
  }, []), u = Re(
    (o) => {
      const p = s.current.get(o);
      !p || p.timer !== null || d(o, p.remaining);
    },
    [d]
  );
  X(() => {
    const o = s.current;
    return () => {
      for (const p of o.values())
        p.timer && window.clearTimeout(p.timer);
      o.clear();
    };
  }, []);
  const m = Re(
    (o) => {
      const p = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      a((w) => [...w, { ...o, id: p }]);
      const c = [
        o.title,
        o.description,
        o.action ? "可用操作" : ""
      ].filter(Boolean).join("，");
      Zt(c, o.tone === "danger" ? "high" : "normal");
      const v = o.duration ?? 3800;
      v > 0 && d(p, v);
    },
    [d]
  );
  return /* @__PURE__ */ n(ts.Provider, { value: { push: m, dismiss: i }, children: [
    t,
    /* @__PURE__ */ e(
      Cl,
      {
        items: r,
        onDismiss: i,
        onPause: l,
        onResume: u,
        suppressLiveRegion: !0,
        className: "top-4"
      }
    )
  ] });
}
function wd({
  open: t,
  onClose: r,
  items: a,
  placeholder: s = "搜索组件、命令或页面..."
}) {
  const i = ke(), [d, l] = $(""), [u, m] = $(0), o = V(null), p = V({}), { dialogRef: c, mounted: v, closedbyAttr: w } = Dn({
    open: t,
    onClose: r,
    closeOnBackdrop: !0,
    closeOnEsc: !0
  });
  X(() => {
    if (!t) {
      l(""), m(0);
      return;
    }
    const f = window.requestAnimationFrame(() => {
      var k;
      return (k = o.current) == null ? void 0 : k.focus();
    });
    return () => window.cancelAnimationFrame(f);
  }, [t]);
  const b = d.trim().toLowerCase(), g = b ? a.filter(
    (f) => `${f.label} ${f.description ?? ""} ${f.group ?? ""}`.toLowerCase().includes(b)
  ) : a;
  if (X(() => {
    m(0);
  }, [d]), X(() => {
    var f;
    !t || g.length === 0 || (f = p.current[u]) == null || f.scrollIntoView({ block: "nearest" });
  }, [u, g.length, t]), !v) return null;
  const x = g[u] ? `${i}-opt-${u}` : void 0;
  return /* @__PURE__ */ n(
    "dialog",
    {
      ref: c,
      closedby: w,
      "aria-label": "命令面板",
      "data-dialog-variant": "palette",
      className: "tk-dialog w-[calc(100vw-2rem)] max-w-xl overflow-hidden rounded-2xl border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
      children: [
        /* @__PURE__ */ n("div", { className: "flex h-12 items-center gap-2.5 border-b border-line px-4", children: [
          /* @__PURE__ */ e(Ht, { size: 16, "aria-hidden": "true", className: "shrink-0 text-fg-dim" }),
          /* @__PURE__ */ e(
            "input",
            {
              ref: o,
              type: "search",
              role: "combobox",
              "aria-expanded": t,
              "aria-controls": i,
              "aria-autocomplete": "list",
              "aria-activedescendant": x,
              autoFocus: !0,
              value: d,
              "aria-label": "搜索命令",
              onChange: (f) => l(f.target.value),
              onKeyDown: (f) => {
                var k;
                if (!qe(f)) {
                  if (f.key === "ArrowDown" && g.length > 0)
                    f.preventDefault(), m((N) => (N + 1) % g.length);
                  else if (f.key === "ArrowUp" && g.length > 0)
                    f.preventDefault(), m((N) => (N - 1 + g.length) % g.length);
                  else if (f.key === "Home" && g.length > 0)
                    f.preventDefault(), m(0);
                  else if (f.key === "End" && g.length > 0)
                    f.preventDefault(), m(g.length - 1);
                  else if (f.key === "Enter" && g.length > 0) {
                    f.preventDefault();
                    const N = g[u] ?? g[0];
                    (k = N == null ? void 0 : N.onSelect) == null || k.call(N), r();
                  }
                }
              },
              placeholder: s,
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
            children: g.length === 0 ? /* @__PURE__ */ e("div", { className: "py-10 text-center text-xs text-fg-muted", children: "没有找到匹配项" }) : g.map((f, k) => /* @__PURE__ */ n(
              "button",
              {
                id: `${i}-opt-${k}`,
                ref: (N) => {
                  p.current[k] = N;
                },
                type: "button",
                role: "option",
                "aria-selected": k === u,
                onMouseEnter: () => m(k),
                onClick: () => {
                  var N;
                  (N = f.onSelect) == null || N.call(f), r();
                },
                className: h(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                  k === u ? "bg-muted text-fg" : "hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-fg-muted",
                      children: f.icon ?? /* @__PURE__ */ e(yt, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ n("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ e("span", { className: "block truncate text-[13px] font-semibold text-fg", children: f.label }),
                    f.description && /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: f.description })
                  ] }),
                  f.group && /* @__PURE__ */ e("span", { className: "rounded-md bg-subtle px-2 py-0.5 text-[10px] font-medium text-fg-dim", children: f.group })
                ]
              },
              f.id
            ))
          }
        )
      ]
    }
  );
}
const Sl = ["#0ea5e9", "#10b981", "#f97316", "#ec4899", "#18181b"];
function ra(t) {
  const r = t.trim().split(/\s+/).map((a) => Math.max(0, Math.min(255, Number(a) || 0)));
  return r.length !== 3 ? "#165dff" : `#${r.map((a) => a.toString(16).padStart(2, "0")).join("")}`;
}
function kd({
  value: t,
  onChange: r,
  variant: a = "panel",
  open: s = !1,
  onOpenChange: i,
  title: d = "主题与设计系统配置",
  description: l = "实时调整主题色、中性底色、圆角阶梯、边距密度、边框与动效，立即作用于全站组件。",
  hideExport: u = !1,
  className: m,
  testId: o
}) {
  const p = ve(), c = t ?? p.config, v = p.resolvedTheme, w = (y) => {
    var O;
    const T = { ...c, ...y };
    r ? r(T) : (O = p.setConfig) == null || O.call(p, T);
  }, [b, g] = $(
    c.accentHex ?? ra(ct[c.brandPreset].brand)
  ), [x, f] = $(null);
  X(() => {
    g(c.accentHex ?? ra(ct[c.brandPreset].brand));
  }, [c.accentHex, c.brandPreset]);
  const k = (y) => {
    g(y), pn(y) && w({ accentHex: y.startsWith("#") ? y : `#${y}` });
  }, N = async (y) => {
    const T = y === "css" ? Ja(c) : JSON.stringify(c, null, 2);
    await gn(T) && (f(y), window.setTimeout(() => f(null), 1600));
  }, z = Object.keys(Mt).find((y) => {
    const T = Mt[y].config;
    return !c.accentHex && T.brandPreset === c.brandPreset && T.surface === c.surface && T.radius === c.radius && T.density === c.density && T.borderStyle === c.borderStyle && T.elevation === c.elevation && T.font === c.font && T.motion === c.motion;
  }), j = "mb-2 flex items-center justify-between text-[13px] font-medium text-fg", M = /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "theme-customizer",
      "data-testid": a === "panel" ? o : void 0,
      className: h("space-y-5", a === "panel" && m),
      children: [
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ n("div", { className: j, children: [
            /* @__PURE__ */ e("span", { children: "风格预设" }),
            /* @__PURE__ */ e("span", { className: "font-normal text-[11px] text-fg-muted", children: "一键切换整套设计气质" })
          ] }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(Mt).map((y) => {
            const T = Mt[y], O = z === y, I = ct[T.config.brandPreset ?? "blue"].brand, E = Tt[T.config.surface ?? "neutral"], A = v === "dark" ? E.dark : E.light, F = gt[T.config.radius ?? "sm"].md;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-testid": `theme-preset-${y}`,
                "aria-pressed": O,
                onClick: () => w(T.config),
                className: h(
                  "flex items-center justify-between gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  O ? "border-brand bg-brand-soft/50 dark:bg-brand/15" : "border-transparent bg-subtle hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ n("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 text-[12.5px] font-medium text-fg", children: [
                      /* @__PURE__ */ e("span", { className: "truncate", children: T.label }),
                      O && /* @__PURE__ */ e(ge, { size: 12, className: "shrink-0 text-brand-text" })
                    ] }),
                    /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[11px] text-fg-muted", children: T.tagline })
                  ] }),
                  /* @__PURE__ */ n(
                    "span",
                    {
                      "aria-hidden": "true",
                      style: {
                        backgroundColor: `rgb(${A.canvas})`,
                        borderColor: `rgb(${A.borderStrong})`,
                        borderRadius: F
                      },
                      className: "flex h-8 w-10 shrink-0 items-center justify-center gap-1 border p-1",
                      children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            style: { backgroundColor: `rgb(${I})`, borderRadius: F },
                            className: "h-3.5 w-3.5"
                          }
                        ),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            style: { backgroundColor: `rgb(${A.surface})`, borderRadius: F },
                            className: "h-3.5 w-3.5 border border-black/10"
                          }
                        )
                      ]
                    }
                  )
                ]
              },
              y
            );
          }) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ n("div", { className: j, children: [
            /* @__PURE__ */ e("span", { children: "明暗模式" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] font-medium uppercase text-fg-dim", children: c.mode })
          ] }),
          /* @__PURE__ */ e(
            Ve,
            {
              size: "sm",
              block: !0,
              value: c.mode,
              onValueChange: (y) => w({ mode: y }),
              options: [
                { value: "light", label: "浅色", icon: /* @__PURE__ */ e(Gn, { size: 13 }) },
                { value: "dark", label: "深色", icon: /* @__PURE__ */ e(Yn, { size: 13 }) },
                { value: "system", label: "跟随系统", icon: /* @__PURE__ */ e(ya, { size: 13 }) }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ n("div", { className: j, children: [
            /* @__PURE__ */ e("span", { children: "主题强调色" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-medium text-fg-muted", children: c.accentHex ? `自定义 ${c.accentHex.toUpperCase()}` : ct[c.brandPreset].label })
          ] }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5", children: Object.keys(ct).map((y) => {
            const T = ct[y], O = !c.accentHex && c.brandPreset === y;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-testid": `theme-brand-${y}`,
                "aria-pressed": O,
                onClick: () => w({ brandPreset: y, accentHex: void 0 }),
                className: h(
                  "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  O ? "border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      style: { backgroundColor: `rgb(${T.brand})` },
                      className: "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white",
                      children: O && /* @__PURE__ */ e(ge, { size: 9, strokeWidth: 3 })
                    }
                  ),
                  /* @__PURE__ */ e("span", { className: "truncate text-[11.5px] font-medium", children: T.label })
                ]
              },
              y
            );
          }) }),
          /* @__PURE__ */ n("div", { className: "mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-subtle px-2.5 py-2", children: [
            /* @__PURE__ */ e("label", { className: "relative inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-line-strong", children: /* @__PURE__ */ e(
              "input",
              {
                type: "color",
                "aria-label": "选择自定义主题色",
                value: pn(b) ? b.startsWith("#") ? b : `#${b}` : "#165dff",
                onChange: (y) => k(y.target.value),
                className: "absolute inset-0 h-8 w-8 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
              }
            ) }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                "aria-label": "自定义 HEX 主题色",
                value: b,
                onChange: (y) => k(y.target.value),
                placeholder: "#165DFF",
                className: "h-6 w-24 rounded-md border border-transparent bg-surface px-2 font-mono text-[11px] uppercase text-fg outline-none focus:border-brand"
              }
            ),
            /* @__PURE__ */ e("div", { className: "flex items-center gap-1", children: Sl.map((y) => {
              var T;
              return /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": `自定义色 ${y}`,
                  onClick: () => k(y),
                  style: { backgroundColor: y },
                  className: h(
                    "h-4 w-4 rounded-full border border-black/15 transition-transform hover:scale-110",
                    ((T = c.accentHex) == null ? void 0 : T.toLowerCase()) === y && "ring-2 ring-fg/50 ring-offset-1 ring-offset-surface"
                  )
                },
                y
              );
            }) }),
            c.accentHex && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => w({ accentHex: void 0 }),
                "aria-label": "清除自定义颜色",
                className: "ml-auto inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg",
                children: /* @__PURE__ */ e(be, { size: 12 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ n("div", { className: j, children: [
            /* @__PURE__ */ e("span", { children: "表面中性底色" }),
            /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-muted", children: Tt[c.surface].label })
          ] }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-1.5 sm:grid-cols-3", children: Object.keys(Tt).map((y) => {
            const T = Tt[y], O = v === "dark" ? T.dark : T.light, I = c.surface === y;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-testid": `theme-surface-${y}`,
                "aria-pressed": I,
                onClick: () => w({ surface: y }),
                className: h(
                  "flex flex-col items-start gap-1.5 rounded-lg border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  I ? "border-brand bg-brand-soft/50 dark:bg-brand/15" : "border-transparent bg-subtle hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ n("div", { className: "flex w-full items-center gap-1", children: [
                    /* @__PURE__ */ e(
                      "span",
                      {
                        style: { backgroundColor: `rgb(${O.canvas})`, borderColor: `rgb(${O.borderStrong})` },
                        className: "h-4 flex-1 rounded-sm border"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "span",
                      {
                        style: { backgroundColor: `rgb(${O.surface})`, borderColor: `rgb(${O.borderStrong})` },
                        className: "h-4 flex-1 rounded-sm border"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "span",
                      {
                        style: { backgroundColor: `rgb(${O.muted})`, borderColor: `rgb(${O.borderStrong})` },
                        className: "h-4 flex-1 rounded-sm border"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e("span", { className: h("text-[11px] font-medium", I ? "text-brand-text" : "text-fg-secondary"), children: T.label })
                ]
              },
              y
            );
          }) })
        ] }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ n("div", { className: j, children: [
            /* @__PURE__ */ e("span", { children: "圆角阶梯" }),
            /* @__PURE__ */ n("span", { className: "font-mono text-[11px] font-medium text-fg-muted", children: [
              gt[c.radius].label,
              " · ",
              gt[c.radius].px
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-1.5", children: Object.keys(gt).map((y) => {
            const T = gt[y], O = c.radius === y;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-testid": `theme-radius-${y}`,
                "aria-pressed": O,
                onClick: () => w({ radius: y }),
                className: h(
                  "flex flex-col items-center gap-1.5 rounded-lg border px-1.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  O ? "border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      style: { borderTopLeftRadius: T.md },
                      className: h(
                        "h-4 w-5 border-l-2 border-t-2",
                        O ? "border-brand" : "border-fg-muted/70"
                      )
                    }
                  ),
                  /* @__PURE__ */ e("span", { className: "text-[10.5px] font-medium", children: T.px })
                ]
              },
              y
            );
          }) })
        ] }),
        /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2", children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: j, children: [
              /* @__PURE__ */ e("span", { children: "边距密度" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] font-normal text-fg-muted", children: mn[c.density].padCard })
            ] }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.density,
                onValueChange: (y) => w({ density: y }),
                options: [
                  { value: "compact", label: "紧凑", testId: "theme-density-compact" },
                  { value: "comfortable", label: "标准", testId: "theme-density-comfortable" },
                  { value: "spacious", label: "宽松", testId: "theme-density-spacious" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: j, children: [
              /* @__PURE__ */ e("span", { children: "控件默认尺寸" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] font-normal uppercase text-fg-muted", children: c.size })
            ] }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.size,
                onValueChange: (y) => w({ size: y }),
                options: [
                  { value: "sm", label: "SM" },
                  { value: "md", label: "MD" },
                  { value: "lg", label: "LG" }
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2", children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: j, children: /* @__PURE__ */ e("span", { children: "边框清晰度" }) }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.borderStyle,
                onValueChange: (y) => w({ borderStyle: y }),
                options: [
                  { value: "subtle", label: "柔和" },
                  { value: "default", label: "标准" },
                  { value: "strong", label: "高对比" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: j, children: /* @__PURE__ */ e("span", { children: "表面质感" }) }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.elevation,
                onValueChange: (y) => w({ elevation: y }),
                options: [
                  { value: "flat", label: "纯扁平" },
                  { value: "soft", label: "轻柔阴影" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: j, children: /* @__PURE__ */ e("span", { children: "字体栈" }) }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.font,
                onValueChange: (y) => w({ font: y }),
                options: Object.keys(Zn).map((y) => ({
                  value: y,
                  label: y === "sans" ? "精工" : y === "system" ? "原生" : "等宽"
                }))
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("div", { className: j, children: /* @__PURE__ */ e("span", { children: "动效节奏" }) }),
            /* @__PURE__ */ e(
              Ve,
              {
                size: "sm",
                block: !0,
                value: c.motion,
                onValueChange: (y) => w({ motion: y }),
                options: [
                  { value: "default", label: "标准" },
                  { value: "snappy", label: "极速" },
                  { value: "reduced", label: "关闭" }
                ]
              }
            )
          ] })
        ] }),
        !u && a === "panel" && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4", children: [
          /* @__PURE__ */ e(
            Y,
            {
              size: "sm",
              variant: "ghost",
              leadingIcon: /* @__PURE__ */ e(Nt, { size: 13 }),
              onClick: () => {
                var T;
                const y = { ...vt, mode: c.mode };
                r ? r(y) : (T = p.setConfig) == null || T.call(p, y);
              },
              children: "恢复默认"
            }
          ),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "secondary",
                leadingIcon: x === "json" ? /* @__PURE__ */ e(ge, { size: 13, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 13 }),
                onClick: () => void N("json"),
                children: x === "json" ? "已复制 JSON" : "复制配置"
              }
            ),
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "primary",
                leadingIcon: x === "css" ? /* @__PURE__ */ e(ge, { size: 13 }) : /* @__PURE__ */ e(kt, { size: 13 }),
                onClick: () => void N("css"),
                children: x === "css" ? "已复制 CSS" : "复制 CSS 变量"
              }
            )
          ] })
        ] })
      ]
    }
  );
  return a === "drawer" ? /* @__PURE__ */ e(
    or,
    {
      open: s,
      onOpenChange: i,
      side: "right",
      size: "md",
      testId: o ?? "theme-customizer-drawer",
      title: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2", children: [
        /* @__PURE__ */ e(vr, { size: 16, className: "text-brand-text" }),
        /* @__PURE__ */ e("span", { children: d })
      ] }),
      description: l,
      footer: u ? void 0 : /* @__PURE__ */ n("div", { className: "flex w-full items-center justify-between gap-2", children: [
        /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "ghost",
            leadingIcon: /* @__PURE__ */ e(Nt, { size: 13 }),
            onClick: () => {
              var T;
              const y = { ...vt, mode: c.mode };
              r ? r(y) : (T = p.setConfig) == null || T.call(p, y);
            },
            children: "恢复默认"
          }
        ),
        /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e(
            Y,
            {
              size: "sm",
              variant: "secondary",
              leadingIcon: x === "json" ? /* @__PURE__ */ e(ge, { size: 13, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 13 }),
              onClick: () => void N("json"),
              children: x === "json" ? "已复制" : "复制 JSON"
            }
          ),
          /* @__PURE__ */ e(
            Y,
            {
              size: "sm",
              variant: "primary",
              leadingIcon: x === "css" ? /* @__PURE__ */ e(ge, { size: 13 }) : /* @__PURE__ */ e(kt, { size: 13 }),
              onClick: () => void N("css"),
              children: x === "css" ? "已复制" : "复制 CSS"
            }
          )
        ] })
      ] }),
      children: M
    }
  ) : /* @__PURE__ */ e("div", { className: h("tk-surface rounded-xl p-tk-card", m), children: M });
}
const jl = {
  neutral: "border-transparent bg-muted text-fg-secondary",
  brand: "border-transparent bg-brand-soft text-brand-text dark:bg-brand/18",
  success: "border-transparent bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/16 dark:text-emerald-300",
  warning: "border-transparent bg-amber-500/14 text-amber-800 dark:bg-amber-500/16 dark:text-amber-300",
  danger: "border-transparent bg-red-500/12 text-red-700 dark:bg-red-500/16 dark:text-red-300",
  info: "border-transparent bg-sky-500/12 text-sky-700 dark:bg-sky-500/16 dark:text-sky-300"
}, zr = {
  neutral: "border-transparent bg-fg text-surface",
  brand: "border-transparent bg-brand text-brand-foreground",
  success: "border-transparent bg-emerald-600 text-white",
  warning: "border-transparent bg-amber-500 text-slate-950",
  danger: "border-transparent bg-red-600 text-white",
  info: "border-transparent bg-sky-600 text-white"
}, Tl = {
  neutral: "border-line-strong bg-transparent text-fg-secondary",
  brand: "border-brand/60 bg-transparent text-brand",
  success: "border-emerald-500/60 bg-transparent text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500/60 bg-transparent text-amber-700 dark:text-amber-300",
  danger: "border-red-500/60 bg-transparent text-red-600 dark:text-red-400",
  info: "border-sky-500/60 bg-transparent text-sky-600 dark:text-sky-400"
}, Al = {
  neutral: "border-line/70 bg-surface/75 text-fg-secondary backdrop-blur-md",
  brand: "border-brand/30 bg-brand/10 text-brand backdrop-blur-md",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 backdrop-blur-md",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 backdrop-blur-md",
  danger: "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 backdrop-blur-md",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 backdrop-blur-md"
}, ns = {
  sm: "h-5 px-2 text-[11px] gap-1",
  md: "h-6 px-2.5 text-xs gap-1.5",
  lg: "h-7 px-3 text-[13px] gap-1.5"
};
function it({
  tone: t = "neutral",
  variant: r = "soft",
  size: a,
  dot: s = !1,
  pulse: i = !1,
  icon: d,
  closable: l = !1,
  onClose: u,
  className: m,
  children: o,
  ...p
}) {
  const c = ve(), v = a ?? c.size, w = r === "solid" ? zr[t] : r === "outline" ? Tl[t] : r === "glass" ? Al[t] : jl[t];
  return /* @__PURE__ */ n(
    "span",
    {
      className: h(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-medium leading-none tabular-nums transition-colors",
        ns[v],
        w,
        m
      ),
      ...p,
      children: [
        (s || i) && /* @__PURE__ */ n("span", { className: "relative inline-flex h-1.5 w-1.5 shrink-0", children: [
          i && /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-65" }),
          /* @__PURE__ */ e("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-current" })
        ] }),
        d && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: d }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: o }),
        l && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: (b) => {
              b.stopPropagation(), u == null || u();
            },
            "aria-label": "移除标签",
            className: "-mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full opacity-70 transition hover:bg-black/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current dark:hover:bg-white/15",
            children: /* @__PURE__ */ e(be, { size: 10 })
          }
        )
      ]
    }
  );
}
function aa({ className: t, ...r }) {
  return /* @__PURE__ */ e(it, { className: h("rounded-md", t), ...r });
}
function Nd({
  checked: t,
  onChange: r,
  size: a,
  showCheckIcon: s = !1,
  className: i,
  children: d,
  ...l
}) {
  const u = ve(), m = a ?? u.size;
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      "aria-pressed": t,
      onClick: () => r == null ? void 0 : r(!t),
      className: h(
        "inline-flex shrink-0 select-none items-center whitespace-nowrap rounded-lg border font-semibold leading-none transition-all duration-150 active:scale-[0.97]",
        ns[m],
        t ? "border-brand/50 bg-brand text-brand-foreground" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg",
        i
      ),
      ...l,
      children: [
        t && s && /* @__PURE__ */ e(ge, { size: 11, strokeWidth: 2.6 }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: d })
      ]
    }
  );
}
function zd({
  count: t = 0,
  maxCount: r = 99,
  dot: a = !1,
  showZero: s = !1,
  tone: i = "danger",
  children: d,
  className: l
}) {
  const u = a || t > 0 || s, m = t > r ? `${r}+` : String(t);
  return d ? /* @__PURE__ */ n("span", { className: h("relative inline-flex shrink-0", l), children: [
    d,
    u && /* @__PURE__ */ e(
      "span",
      {
        className: h(
          "pointer-events-none absolute -right-1.5 -top-1.5 inline-flex items-center justify-center rounded-full font-bold tabular-nums ring-2 ring-surface",
          a ? "h-2.5 w-2.5" : "h-[18px] min-w-[18px] px-1 text-[10px] leading-none",
          zr[i]
        ),
        children: !a && m
      }
    )
  ] }) : u ? /* @__PURE__ */ e(
    "span",
    {
      className: h(
        "inline-flex items-center justify-center rounded-full font-bold tabular-nums",
        a ? "h-2 w-2" : "h-[18px] min-w-[18px] px-1 text-[10px]",
        zr[i],
        l
      ),
      children: !a && m
    }
  ) : null;
}
function Ut({
  label: t,
  htmlFor: r,
  required: a = !1,
  hint: s,
  error: i,
  messageId: d,
  className: l,
  children: u
}) {
  const m = i ?? s;
  return /* @__PURE__ */ n("div", { className: h("flex min-w-0 flex-col self-start", l), children: [
    t != null && /* @__PURE__ */ n(
      "label",
      {
        htmlFor: r,
        className: "mb-1.5 flex min-h-[18px] items-center gap-1 text-[13px] font-normal text-fg-secondary",
        children: [
          /* @__PURE__ */ e("span", { children: t }),
          a && /* @__PURE__ */ e("span", { className: "text-red-500", "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    u,
    m && /* @__PURE__ */ e(
      "p",
      {
        id: d,
        className: h(
          "mt-1.5 text-[11.5px] leading-4",
          i ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: m
      }
    )
  ] });
}
const jt = (t) => String(t).padStart(2, "0");
function Yt(t) {
  return `${t.getFullYear()}-${jt(t.getMonth() + 1)}-${jt(t.getDate())}`;
}
function xt(t) {
  return t ? t.replace(/-/g, "/") : "";
}
function Xn(t) {
  const r = t.trim().replace(/[./]/g, "-"), a = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(r);
  if (!a) return null;
  const s = Number(a[1]), i = Number(a[2]), d = Number(a[3]);
  if (s < 1900 || s > 2200 || i < 1 || i > 12 || d < 1 || d > 31) return null;
  const l = new Date(s, i - 1, d);
  return l.getFullYear() !== s || l.getMonth() !== i - 1 || l.getDate() !== d ? null : `${s}-${jt(i)}-${jt(d)}`;
}
function sa(t) {
  if (t) {
    const r = Xn(t);
    if (r) {
      const [a, s, i] = r.split("-").map(Number);
      return new Date(a, s - 1, i);
    }
  }
  return /* @__PURE__ */ new Date();
}
const El = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], Il = {
  neutral: "text-fg-muted",
  brand: "text-brand",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  danger: "text-red-500 dark:text-red-400",
  info: "text-sky-600 dark:text-sky-400"
};
function rs({
  value: t,
  rangeStart: r,
  rangeEnd: a,
  hoverDate: s,
  onHoverDate: i,
  onSelect: d,
  monthCursor: l,
  onMonthCursorChange: u,
  minDate: m,
  maxDate: o,
  disabledDate: p,
  dateMeta: c,
  weekStartsOn: v = 1,
  className: w
}) {
  const [b, g] = $(() => sa(t ?? r)), [x, f] = $("days"), [k, N] = $(null), z = l ?? b, j = (D) => {
    l || g(D), u == null || u(D);
  };
  X(() => {
    const D = t ?? r;
    D && !l && g(sa(D));
  }, [l, r, t]);
  const M = z.getFullYear(), y = z.getMonth(), T = Math.floor(M / 10) * 10 - 1, O = le(() => Yt(/* @__PURE__ */ new Date()), []), I = s !== void 0 ? s : k, [E, A] = le(() => r && a ? r <= a ? [r, a] : [a, r] : r && I ? r <= I ? [r, I] : [I, r] : [r ?? null, a ?? null], [I, a, r]), F = v === 1 ? ["一", "二", "三", "四", "五", "六", "日"] : ["日", "一", "二", "三", "四", "五", "六"], B = le(() => {
    const D = new Date(M, y, 1).getDay(), C = v === 1 ? (D + 6) % 7 : D, H = new Date(M, y + 1, 0).getDate(), _ = new Date(M, y, 0).getDate(), J = Math.ceil((C + H) / 7) * 7;
    return Array.from({ length: J }, (U, Q) => {
      const te = Q - C + 1;
      if (te <= 0) {
        const re = new Date(M, y - 1, _ + te);
        return { iso: Yt(re), day: re.getDate(), outside: !0 };
      }
      if (te > H) {
        const re = new Date(M, y + 1, te - H);
        return { iso: Yt(re), day: re.getDate(), outside: !0 };
      }
      const ne = new Date(M, y, te);
      return { iso: Yt(ne), day: te, outside: !1 };
    });
  }, [y, v, M]), L = (D) => !!(m && D < m || o && D > o || p != null && p(D));
  return /* @__PURE__ */ n("div", { className: h("w-[280px] select-none", w), children: [
    /* @__PURE__ */ n("div", { className: "mb-2.5 flex items-center justify-between gap-1", children: [
      /* @__PURE__ */ n("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": x === "years" ? "前十年" : "上一年",
            onClick: () => j(new Date(M - (x === "years" ? 10 : 1), y, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(wa, { size: 14 })
          }
        ),
        x === "days" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "上个月",
            onClick: () => j(new Date(M, y - 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e($r, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => f((D) => D === "years" ? "days" : "years"),
            className: h(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              x === "years" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: x === "years" ? `${T + 1} – ${T + 10}` : `${M}年`
          }
        ),
        x !== "years" && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            onClick: () => f((D) => D === "months" ? "days" : "months"),
            className: h(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              x === "months" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: [
              y + 1,
              "月"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "flex items-center gap-0.5", children: [
        x === "days" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "下个月",
            onClick: () => j(new Date(M, y + 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(yt, { size: 14 })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": x === "years" ? "后十年" : "下一年",
            onClick: () => j(new Date(M + (x === "years" ? 10 : 1), y, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(ka, { size: 14 })
          }
        )
      ] })
    ] }),
    x === "years" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: Array.from({ length: 12 }, (D, C) => {
      const H = T + C;
      return /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          onClick: () => {
            j(new Date(H, y, 1)), f("months");
          },
          className: h(
            "h-9 rounded-lg text-xs font-semibold tabular-nums transition",
            H === M ? "bg-brand text-brand-foreground shadow-tk-xs" : C === 0 || C === 11 ? "text-fg-dim hover:bg-muted hover:text-fg" : "text-fg-secondary hover:bg-muted hover:text-fg"
          ),
          children: [
            H,
            "年"
          ]
        },
        H
      );
    }) }, `years-${T}`),
    x === "months" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: El.map((D, C) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: () => {
          j(new Date(M, C, 1)), f("days");
        },
        className: h(
          "h-9 rounded-lg text-xs font-semibold transition",
          C === y ? "bg-brand text-brand-foreground shadow-tk-xs" : "text-fg-secondary hover:bg-muted hover:text-fg"
        ),
        children: D
      },
      D
    )) }, `months-${M}`),
    x === "days" && /* @__PURE__ */ n(ae, { children: [
      /* @__PURE__ */ e("div", { className: "mb-1 grid grid-cols-7 text-center", children: F.map((D) => /* @__PURE__ */ e("span", { className: "py-1 text-[11px] font-semibold text-fg-dim", children: D }, D)) }),
      /* @__PURE__ */ e(
        "div",
        {
          role: "grid",
          className: "grid grid-cols-7 gap-y-0.5 animate-tk-panel-zoom",
          onMouseLeave: () => {
            N(null), i == null || i(null);
          },
          children: B.map(({ iso: D, day: C, outside: H }) => {
            const _ = L(D), J = t === D, U = E === D, Q = A === D, te = J || U || Q, ne = !!(E && A && D > E && D < A), re = D === O, Z = c == null ? void 0 : c(D);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: "gridcell",
                "aria-label": D,
                "aria-selected": te,
                disabled: _,
                title: Z == null ? void 0 : Z.tooltip,
                onMouseEnter: () => {
                  _ || (N(D), i == null || i(D));
                },
                onClick: () => !_ && d(D),
                className: h(
                  "relative flex h-9 w-full flex-col items-center justify-center text-xs font-medium tabular-nums transition-all duration-150 active:scale-90",
                  ne && "bg-brand-soft/75 text-brand-text dark:bg-brand/20",
                  U && A && E !== A && "rounded-l-lg",
                  Q && E && E !== A && "rounded-r-lg",
                  !ne && !U && !Q && "rounded-lg",
                  te ? "bg-brand text-brand-foreground font-semibold shadow-tk-xs hover:bg-brand-hover rounded-lg z-10" : H ? "text-fg-dim/60 hover:bg-muted/70" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  re && !te && "ring-1 ring-inset ring-brand/60 font-semibold text-brand",
                  _ && "pointer-events-none opacity-30 line-through"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "leading-none", children: C }),
                  (Z == null ? void 0 : Z.badge) && /* @__PURE__ */ e(
                    "span",
                    {
                      className: h(
                        "mt-0.5 text-[9px] font-bold leading-none",
                        te ? "text-brand-foreground/85" : Il[Z.tone ?? "neutral"]
                      ),
                      children: Z.badge
                    }
                  )
                ]
              },
              D
            );
          })
        },
        `days-${M}-${y}`
      )
    ] })
  ] });
}
const _r = {
  sm: "h-tk-sm px-2.5 text-xs gap-1.5 rounded-lg",
  md: "h-tk-md px-3 text-[13px] gap-2 rounded-lg",
  lg: "h-tk-lg px-3.5 text-sm gap-2 rounded-lg"
};
function Dl({
  label: t,
  value: r,
  defaultValue: a = null,
  onChange: s,
  placeholder: i = "YYYY/MM/DD",
  size: d,
  clearable: l = !0,
  disabled: u = !1,
  hint: m,
  error: o,
  minDate: p,
  maxDate: c,
  disabledDate: v,
  dateMeta: w,
  weekStartsOn: b = 1,
  ariaLabel: g,
  className: x
}) {
  const f = ve(), k = d ?? f.size, z = `tk-date-${ke()}`, [j, M] = $(a), y = r === void 0 ? j : r, [T, O] = $(() => xt(y)), [I, E] = $(!1), A = V(null);
  X(() => {
    O(xt(y));
  }, [y]);
  const F = (L) => {
    r === void 0 && M(L), s == null || s(L), O(xt(L));
  }, B = () => {
    if (!T.trim()) {
      F(null);
      return;
    }
    const L = Xn(T);
    L && !(p && L < p) && !(c && L > c) && !(v != null && v(L)) ? F(L) : O(xt(y));
  };
  return /* @__PURE__ */ n(Ut, { label: t, htmlFor: z, hint: m, error: o, className: x, children: [
    /* @__PURE__ */ n(
      "div",
      {
        ref: A,
        className: h(
          "flex w-full min-w-[132px] items-center border text-fg transition-colors duration-150",
          I ? "border-brand bg-surface" : o ? "border-transparent bg-red-500/[0.08] hover:bg-red-500/[0.12] dark:bg-red-500/[0.12]" : "border-transparent bg-muted hover:bg-line/70",
          u && "cursor-not-allowed bg-subtle opacity-55",
          _r[k]
        ),
        children: [
          /* @__PURE__ */ e(Na, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: z,
              type: "text",
              "aria-label": g,
              disabled: u,
              value: T,
              placeholder: i,
              onFocus: () => !u && E(!0),
              onClick: () => !u && E(!0),
              onChange: (L) => O(L.target.value),
              onBlur: B,
              onKeyDown: (L) => {
                qe(L) || L.key === "Enter" && (L.preventDefault(), B(), E(!1));
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums text-inherit outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          l && y && !u && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除日期",
              onClick: (L) => {
                L.stopPropagation(), F(null);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(be, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "展开日历",
              "aria-expanded": I,
              disabled: u,
              onClick: () => !u && E((L) => !L),
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(ut, { size: 14, className: h("transition-transform duration-200", I && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: I,
        onClose: () => E(!1),
        triggerRef: A,
        popoverMode: "manual",
        estimatedHeight: 350,
        minWidth: 304,
        children: ({ placement: L }) => /* @__PURE__ */ n(
          "div",
          {
            className: h(
              "rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md",
              L === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ e(
                rs,
                {
                  value: y,
                  onSelect: (D) => {
                    F(D), E(!1);
                  },
                  minDate: p,
                  maxDate: c,
                  disabledDate: v,
                  dateMeta: w,
                  weekStartsOn: b
                }
              ),
              /* @__PURE__ */ n("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2.5", children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      F(Yt(/* @__PURE__ */ new Date())), E(!1);
                    },
                    className: "rounded-md px-2 py-1 text-xs font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                    children: "今天"
                  }
                ),
                y && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      F(null), E(!1);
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
function $l() {
  const t = /* @__PURE__ */ new Date(), r = Yt(t), a = (d) => {
    const l = new Date(t);
    return l.setDate(l.getDate() + d), Yt(l);
  }, s = `${t.getFullYear()}-${jt(t.getMonth() + 1)}-01`, i = Yt(new Date(t.getFullYear(), t.getMonth() + 1, 0));
  return [
    { label: "今天", value: [r, r] },
    { label: "近 7 天", value: [a(-6), r] },
    { label: "近 30 天", value: [a(-29), r] },
    { label: "本月", value: [s, i] }
  ];
}
function Cd({
  label: t,
  value: r,
  defaultValue: a = [null, null],
  onChange: s,
  startPlaceholder: i = "开始日期",
  endPlaceholder: d = "结束日期",
  size: l,
  clearable: u = !0,
  disabled: m = !1,
  hint: o,
  error: p,
  minDate: c,
  maxDate: v,
  disabledDate: w,
  dateMeta: b,
  presets: g,
  weekStartsOn: x = 1,
  className: f
}) {
  const k = ve(), N = l ?? k.size, j = `tk-range-start-${ke()}`, [M, y] = $(a), T = r ?? M, [O, I] = $(() => xt(T[0])), [E, A] = $(() => xt(T[1])), [F, B] = $(null), [L, D] = $(null), [C, H] = $(!1), _ = V(null), J = le(() => g ?? $l(), [g]);
  X(() => {
    I(xt(T[0])), A(xt(T[1]));
  }, [T]);
  const U = () => {
    B(null), D(null), H(!1);
  }, Q = (Z) => {
    r === void 0 && y(Z), s == null || s(Z), I(xt(Z[0])), A(xt(Z[1]));
  }, te = () => {
    const Z = O.trim() ? Xn(O) : null, pe = E.trim() ? Xn(E) : null;
    if (O.trim() && !Z) {
      I(xt(T[0]));
      return;
    }
    if (E.trim() && !pe) {
      A(xt(T[1]));
      return;
    }
    Q(Z && pe ? Z <= pe ? [Z, pe] : [pe, Z] : [Z, pe]);
  }, ne = (Z) => {
    if (!F) {
      B(Z);
      return;
    }
    const pe = F <= Z ? [F, Z] : [Z, F];
    B(null), D(null), Q(pe), H(!1);
  }, re = !!(T[0] || T[1]);
  return /* @__PURE__ */ n(Ut, { label: t, htmlFor: j, hint: o, error: p, className: f, children: [
    /* @__PURE__ */ n(
      "div",
      {
        ref: _,
        className: h(
          "flex w-full min-w-[260px] items-center border text-fg transition-colors duration-150",
          C ? "border-brand bg-surface" : p ? "border-transparent bg-red-500/[0.08] hover:bg-red-500/[0.12] dark:bg-red-500/[0.12]" : "border-transparent bg-muted hover:bg-line/70",
          m && "cursor-not-allowed bg-subtle opacity-55",
          _r[N]
        ),
        children: [
          /* @__PURE__ */ e(Na, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: j,
              type: "text",
              disabled: m,
              value: O,
              placeholder: i,
              onFocus: () => !m && H(!0),
              onClick: () => !m && H(!0),
              onChange: (Z) => I(Z.target.value),
              onBlur: te,
              onKeyDown: (Z) => {
                !qe(Z) && Z.key === "Enter" && te();
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ e(za, { size: 12, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              "aria-label": "结束日期",
              disabled: m,
              value: E,
              placeholder: d,
              onFocus: () => !m && H(!0),
              onClick: () => !m && H(!0),
              onChange: (Z) => A(Z.target.value),
              onBlur: te,
              onKeyDown: (Z) => {
                !qe(Z) && Z.key === "Enter" && te();
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          u && re && !m && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除日期范围",
              onClick: (Z) => {
                Z.stopPropagation(), B(null), Q([null, null]);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(be, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "展开日期范围日历",
              "aria-expanded": C,
              disabled: m,
              onClick: () => !m && H((Z) => !Z),
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(ut, { size: 14, className: h("transition-transform duration-200", C && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: C,
        onClose: U,
        triggerRef: _,
        popoverMode: "manual",
        estimatedHeight: 360,
        minWidth: 410,
        children: ({ placement: Z }) => /* @__PURE__ */ n(
          "div",
          {
            className: h(
              "flex flex-col overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md sm:flex-row",
              Z === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              J.length > 0 && /* @__PURE__ */ n("div", { className: "flex flex-row gap-1 border-b border-line bg-subtle p-2 sm:w-28 sm:flex-col sm:border-b-0 sm:border-r", children: [
                /* @__PURE__ */ e("span", { className: "hidden px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim sm:block", children: "快捷区间" }),
                J.map((pe) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      B(null), Q(pe.value), H(!1);
                    },
                    className: "rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-fg-secondary transition hover:bg-muted hover:text-fg",
                    children: pe.label
                  },
                  pe.label
                ))
              ] }),
              /* @__PURE__ */ n("div", { className: "p-3", children: [
                /* @__PURE__ */ e(
                  rs,
                  {
                    rangeStart: F ?? T[0],
                    rangeEnd: F ? null : T[1],
                    hoverDate: F ? L : null,
                    onHoverDate: D,
                    onSelect: ne,
                    minDate: c,
                    maxDate: v,
                    disabledDate: w,
                    dateMeta: b,
                    weekStartsOn: x
                  }
                ),
                /* @__PURE__ */ n("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[11px] text-fg-muted", children: [
                  /* @__PURE__ */ e("span", { children: F ? `已选开始：${xt(F)}，请选择结束日期` : "点选或直接输入起止日期" }),
                  re && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        B(null), Q([null, null]);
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
function Sd({
  label: t,
  value: r,
  defaultValue: a = null,
  onChange: s,
  minuteStep: i = 5,
  size: d,
  clearable: l = !0,
  disabled: u = !1,
  hint: m,
  error: o,
  placeholder: p = "HH:mm",
  className: c
}) {
  const v = ve(), w = d ?? v.size, g = `tk-time-${ke()}`, [x, f] = $(a), k = r === void 0 ? x : r, [N, z] = $(k ?? ""), [j, M] = $(!1), y = V(null), T = V(null), O = V(null);
  X(() => {
    z(k ?? "");
  }, [k]), X(() => {
    if (!j) return;
    const D = window.requestAnimationFrame(() => {
      var C, H, _, J;
      (H = (C = T.current) == null ? void 0 : C.querySelector('[data-selected="true"]')) == null || H.scrollIntoView({ block: "center" }), (J = (_ = O.current) == null ? void 0 : _.querySelector('[data-selected="true"]')) == null || J.scrollIntoView({ block: "center" });
    });
    return () => window.cancelAnimationFrame(D);
  }, [j]);
  const [I, E] = (k ?? "09:00").split(":"), A = le(() => Array.from({ length: 24 }, (D, C) => jt(C)), []), F = le(
    () => Array.from({ length: Math.ceil(60 / i) }, (D, C) => jt(C * i)).filter((D) => Number(D) < 60),
    [i]
  ), B = (D) => {
    r === void 0 && f(D), s == null || s(D), z(D ?? "");
  }, L = () => {
    const D = N.trim();
    if (!D) {
      B(null);
      return;
    }
    const C = /^(\d{1,2}):(\d{1,2})$/.exec(D);
    if (C) {
      const H = Number(C[1]), _ = Number(C[2]);
      if (H >= 0 && H <= 23 && _ >= 0 && _ <= 59) {
        B(`${jt(H)}:${jt(_)}`);
        return;
      }
    }
    z(k ?? "");
  };
  return /* @__PURE__ */ n(Ut, { label: t, htmlFor: g, hint: m, error: o, className: c, children: [
    /* @__PURE__ */ n(
      "div",
      {
        ref: y,
        className: h(
          "flex w-full min-w-[140px] items-center border text-fg transition-colors duration-150",
          j ? "border-brand bg-surface" : o ? "border-transparent bg-red-500/[0.08] hover:bg-red-500/[0.12] dark:bg-red-500/[0.12]" : "border-transparent bg-muted hover:bg-line/70",
          u && "cursor-not-allowed bg-subtle opacity-55",
          _r[w]
        ),
        children: [
          /* @__PURE__ */ e(rr, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: g,
              type: "text",
              disabled: u,
              value: N,
              placeholder: p,
              onFocus: () => !u && M(!0),
              onClick: () => !u && M(!0),
              onChange: (D) => z(D.target.value),
              onBlur: L,
              onKeyDown: (D) => {
                !qe(D) && D.key === "Enter" && (L(), M(!1));
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          l && k && !u && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "清除时间",
              onClick: (D) => {
                D.stopPropagation(), B(null);
              },
              className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
              children: /* @__PURE__ */ e(be, { size: 13 })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: j,
        onClose: () => M(!1),
        triggerRef: y,
        popoverMode: "manual",
        estimatedHeight: 280,
        minWidth: 240,
        children: ({ placement: D }) => /* @__PURE__ */ n(
          "div",
          {
            className: h(
              "w-[244px] overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md",
              D === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ n("div", { className: "grid grid-cols-2 divide-x divide-line border-b border-line bg-subtle/75 text-center text-[11px] font-bold tracking-wider text-fg-dim", children: [
                /* @__PURE__ */ e("div", { className: "py-1.5", children: "时 (H)" }),
                /* @__PURE__ */ e("div", { className: "py-1.5", children: "分 (M)" })
              ] }),
              /* @__PURE__ */ n("div", { className: "grid grid-cols-2 divide-x divide-line", children: [
                /* @__PURE__ */ e("div", { ref: T, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: A.map((C) => {
                  const H = C === I && !!k;
                  return /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "data-selected": H || void 0,
                      onClick: () => B(`${C}:${E ?? "00"}`),
                      className: h(
                        "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                        H ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                      ),
                      children: C
                    },
                    C
                  );
                }) }),
                /* @__PURE__ */ e("div", { ref: O, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: F.map((C) => {
                  const H = C === E && !!k;
                  return /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "data-selected": H || void 0,
                      onClick: () => {
                        B(`${I ?? "09"}:${C}`), M(!1);
                      },
                      className: h(
                        "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                        H ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                      ),
                      children: C
                    },
                    C
                  );
                }) })
              ] }),
              /* @__PURE__ */ n("div", { className: "flex items-center justify-between border-t border-line bg-subtle/40 px-3 py-2", children: [
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      const C = /* @__PURE__ */ new Date();
                      B(`${jt(C.getHours())}:${jt(C.getMinutes())}`), M(!1);
                    },
                    className: "text-xs font-semibold text-brand hover:underline",
                    children: "此刻"
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => M(!1),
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
const Ml = {
  sm: { track: "h-5 min-w-[36px]", thumb: "h-3.5 w-3.5", translate: "translate-x-4" },
  md: { track: "h-6 min-w-[44px]", thumb: "h-[18px] w-[18px]", translate: "translate-x-5" },
  lg: { track: "h-7 min-w-[52px]", thumb: "h-[22px] w-[22px]", translate: "translate-x-6" }
};
function Ll({
  checked: t,
  defaultChecked: r = !1,
  onChange: a,
  label: s,
  description: i,
  checkedChildren: d,
  uncheckedChildren: l,
  loading: u = !1,
  size: m,
  disabled: o = !1,
  ariaLabel: p,
  testId: c,
  className: v
}) {
  const w = ve(), b = m ?? w.size, g = ke(), [x, f] = $(r), k = t ?? x, N = Ml[b], z = o || u, j = () => {
    if (z) return;
    const y = !k;
    t === void 0 && f(y), a == null || a(y);
  }, M = !!(d || l);
  return /* @__PURE__ */ n("div", { className: h("inline-flex items-start gap-2.5", z && "opacity-55", v), children: [
    /* @__PURE__ */ n(
      "button",
      {
        id: g,
        type: "button",
        role: "switch",
        "aria-checked": k,
        "aria-label": p,
        "data-testid": c,
        disabled: z,
        onClick: j,
        className: h(
          "relative inline-flex shrink-0 items-center rounded-full p-[3px] transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          z ? "cursor-not-allowed" : "cursor-pointer",
          k ? "bg-brand" : "bg-line-strong dark:bg-muted",
          N.track,
          M && (b === "sm" ? "min-w-[48px]" : b === "lg" ? "min-w-[66px]" : "min-w-[56px]")
        ),
        children: [
          M && /* @__PURE__ */ e(
            "span",
            {
              className: h(
                "pointer-events-none select-none px-1.5 text-[10px] font-bold tracking-tight transition-all",
                k ? "mr-auto pl-1.5 pr-5 text-white" : "ml-auto pl-5 pr-1.5 text-fg-secondary"
              ),
              children: k ? d : l
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              className: h(
                "pointer-events-none inline-flex items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                M && "absolute left-[3px]",
                N.thumb,
                k ? M ? b === "sm" ? "translate-x-[28px]" : b === "lg" ? "translate-x-[38px]" : "translate-x-[32px]" : N.translate : "translate-x-0"
              ),
              children: u && /* @__PURE__ */ e(
                lt,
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
    (s || i) && /* @__PURE__ */ n(
      "label",
      {
        htmlFor: g,
        className: h("select-none", z ? "cursor-not-allowed" : "cursor-pointer"),
        children: [
          s && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: s }),
          i && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: i })
        ]
      }
    )
  ] });
}
const Pl = {
  sm: { box: "h-4 w-4 rounded-[4px]", icon: 11 },
  md: { box: "h-[18px] w-[18px] rounded-[5px]", icon: 12 },
  lg: { box: "h-5 w-5 rounded-[6px]", icon: 14 }
};
function qt({
  checked: t,
  defaultChecked: r = !1,
  indeterminate: a = !1,
  onChange: s,
  label: i,
  description: d,
  size: l,
  disabled: u = !1,
  className: m,
  ariaLabel: o,
  testId: p
}) {
  const c = ve(), v = l ?? c.size, w = ke(), [b, g] = $(r), x = t ?? b, f = x || a, k = Pl[v], N = () => {
    if (u) return;
    const z = !x;
    t === void 0 && g(z), s == null || s(z);
  };
  return /* @__PURE__ */ n(
    "label",
    {
      htmlFor: w,
      className: h(
        "inline-flex select-none items-start gap-2",
        u ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        m
      ),
      children: [
        /* @__PURE__ */ n("span", { className: "relative mt-[1px] inline-flex shrink-0 items-center justify-center", children: [
          /* @__PURE__ */ e(
            "input",
            {
              id: w,
              type: "checkbox",
              "aria-label": o,
              "data-testid": p,
              checked: x,
              disabled: u,
              onChange: N,
              ref: (z) => {
                z && (z.indeterminate = a);
              },
              className: "peer sr-only"
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: h(
                "inline-flex shrink-0 items-center justify-center border transition-all duration-150",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-brand/35",
                f ? "border-brand bg-brand text-brand-foreground" : "border-line-strong bg-surface hover:border-brand/70",
                k.box
              ),
              children: a ? /* @__PURE__ */ e(Mr, { size: k.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : x ? /* @__PURE__ */ e(ge, { size: k.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : null
            }
          )
        ] }),
        (i || d) && /* @__PURE__ */ n("span", { children: [
          i && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: i }),
          d && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: d })
        ] })
      ]
    }
  );
}
function jd({
  options: t,
  value: r,
  defaultValue: a = [],
  onChange: s,
  orientation: i = "vertical",
  showSelectAll: d = !1,
  selectAllLabel: l = "全选",
  size: u,
  className: m
}) {
  const o = ve(), p = u ?? o.size, [c, v] = $(a), w = r ?? c, b = t.filter((k) => !k.disabled).map((k) => k.value), g = b.length > 0 && b.every((k) => w.includes(k)), x = b.some((k) => w.includes(k)) && !g, f = (k) => {
    r === void 0 && v(k), s == null || s(k);
  };
  return /* @__PURE__ */ n("div", { className: h("space-y-2.5", m), children: [
    d && /* @__PURE__ */ e("div", { className: "border-b border-line pb-2", children: /* @__PURE__ */ e(
      qt,
      {
        size: p,
        checked: g,
        indeterminate: x,
        label: /* @__PURE__ */ e("span", { className: "font-semibold", children: l }),
        onChange: (k) => f(k ? b : [])
      }
    ) }),
    /* @__PURE__ */ e(
      "div",
      {
        role: "group",
        className: h(
          "flex gap-3",
          i === "horizontal" ? "flex-row flex-wrap items-center" : "flex-col"
        ),
        children: t.map((k) => /* @__PURE__ */ e(
          qt,
          {
            size: u,
            checked: w.includes(k.value),
            disabled: k.disabled,
            label: k.label,
            description: k.description,
            onChange: (N) => {
              const z = N ? [...w, k.value] : w.filter((j) => j !== k.value);
              f(z);
            }
          },
          k.value
        ))
      }
    )
  ] });
}
function Td({
  options: t,
  value: r,
  defaultValue: a,
  onChange: s,
  orientation: i = "vertical",
  variant: d = "default",
  size: l,
  className: u
}) {
  var f, k;
  const m = ve(), o = l ?? m.size, p = V(null), [c, v] = $(a ?? ((f = t[0]) == null ? void 0 : f.value) ?? ""), w = r ?? c, b = (k = t.find((N) => !N.disabled)) == null ? void 0 : k.value, g = t.some((N) => N.value === w && !N.disabled), x = (N) => {
    r === void 0 && v(N), s == null || s(N);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      ref: p,
      role: "radiogroup",
      onKeyDown: (N) => {
        p.current && Lt(N, p.current, 'button[role="radio"]:not(:disabled)', {
          orientation: "both",
          onSelectFocused: (z) => {
            const j = z.dataset.radioValue;
            j !== void 0 && x(j);
          }
        });
      },
      className: h(
        "flex gap-2.5",
        i === "horizontal" ? "flex-row flex-wrap" : "flex-col",
        u
      ),
      children: t.map((N) => {
        const z = w === N.value, j = !N.disabled && (z || !g && N.value === b);
        return /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": z,
            tabIndex: j ? 0 : -1,
            "data-radio-value": N.value,
            disabled: N.disabled,
            onClick: () => x(N.value),
            className: h(
              "flex items-start gap-2.5 rounded-lg text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              N.disabled && "cursor-not-allowed opacity-50",
              d === "cards" && h(
                "rounded-xl border",
                o === "sm" ? "px-3 py-2" : o === "lg" ? "px-4 py-3" : "px-3.5 py-2.5",
                z ? "border-brand bg-brand-soft/65 shadow-[0_0_0_1px_rgb(var(--tkui-brand)/0.25)] dark:bg-brand/15" : "border-line bg-surface hover:border-line-strong hover:bg-subtle"
              )
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: h(
                    "mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full border transition-all",
                    o === "sm" ? "h-4 w-4" : o === "lg" ? "h-5 w-5" : "h-[18px] w-[18px]",
                    z ? "border-brand bg-brand/10" : "border-line-strong bg-surface"
                  ),
                  children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: h(
                        "rounded-full bg-brand transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                        o === "sm" ? "h-1.5 w-1.5" : o === "lg" ? "h-2.5 w-2.5" : "h-2 w-2",
                        z ? "scale-100" : "scale-0"
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ n("span", { className: "min-w-0", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: h(
                      "block font-medium leading-tight text-fg",
                      o === "sm" ? "text-xs" : o === "lg" ? "text-sm" : "text-[13px]"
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
function on({
  label: t,
  value: r,
  defaultValue: a = 50,
  range: s = !1,
  rangeValue: i,
  defaultRangeValue: d = [20, 75],
  onRangeChange: l,
  min: u = 0,
  max: m = 100,
  step: o = 1,
  unit: p = "",
  marks: c,
  disabled: v = !1,
  onChange: w,
  className: b
}) {
  const g = ke(), [x, f] = $(a), [k, N] = $(d), [z, j] = $(null), M = r ?? x, [y, T] = i ?? k, O = (L) => Math.min(100, Math.max(0, (L - u) / (m - u || 1) * 100)), I = O(M), E = O(y), A = O(T), F = (L) => {
    const D = L[0] <= L[1] ? L : [L[1], L[0]];
    i === void 0 && N(D), l == null || l(D);
  }, B = (L) => {
    try {
      return L.matches(":focus-visible");
    } catch {
      return !0;
    }
  };
  return /* @__PURE__ */ n("div", { className: h("w-full", v && "opacity-55", b), children: [
    t !== void 0 && /* @__PURE__ */ n("div", { className: "mb-2 flex items-center justify-between gap-2 text-xs", children: [
      s ? /* @__PURE__ */ e("span", { id: g, className: "font-semibold text-fg-secondary", children: t }) : /* @__PURE__ */ e("label", { htmlFor: g, className: "font-semibold text-fg-secondary", children: t }),
      /* @__PURE__ */ e("span", { className: "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-fg", children: s ? `${y}${p} – ${T}${p}` : `${M}${p}` })
    ] }),
    /* @__PURE__ */ n("div", { className: "relative flex h-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ e(
        "div",
        {
          className: "h-full rounded-full bg-brand",
          style: s ? { marginLeft: `${E}%`, width: `${Math.max(0, A - E)}%` } : { width: `${I}%` }
        }
      ) }),
      s ? /* @__PURE__ */ n(ae, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: u,
            max: m,
            step: o,
            disabled: v,
            value: y,
            "aria-label": "区间起点",
            "aria-labelledby": t !== void 0 ? g : void 0,
            "aria-valuetext": p ? `${y}${p}` : void 0,
            onFocus: (L) => j(B(L.currentTarget) ? "start" : null),
            onBlur: () => j((L) => L === "start" ? null : L),
            onChange: (L) => F([Math.min(Number(L.target.value), T), T]),
            className: "tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: u,
            max: m,
            step: o,
            disabled: v,
            value: T,
            "aria-label": "区间终点",
            "aria-labelledby": t !== void 0 ? g : void 0,
            "aria-valuetext": p ? `${T}${p}` : void 0,
            onFocus: (L) => j(B(L.currentTarget) ? "end" : null),
            onBlur: () => j((L) => L === "end" ? null : L),
            onChange: (L) => F([y, Math.max(Number(L.target.value), y)]),
            className: "tk-range-dual pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        [
          { p: E, key: "start" },
          { p: A, key: "end" }
        ].map(({ p: L, key: D }) => /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: h(
              "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-shadow",
              z === D && "ring-4 ring-brand/25"
            ),
            style: { left: `${L}%` }
          },
          D
        ))
      ] }) : /* @__PURE__ */ n(ae, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            id: g,
            type: "range",
            min: u,
            max: m,
            step: o,
            disabled: v,
            value: M,
            "aria-valuetext": p ? `${M}${p}` : void 0,
            onChange: (L) => {
              const D = Number(L.target.value);
              r === void 0 && f(D), w == null || w(D);
            },
            className: "peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-[transform,box-shadow] peer-focus-visible:scale-110 peer-focus-visible:ring-4 peer-focus-visible:ring-brand/25",
            style: { left: `${I}%` }
          }
        )
      ] })
    ] }),
    c && c.length > 0 && /* @__PURE__ */ e("div", { className: "relative mt-1 h-4", children: c.map((L) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        disabled: v,
        onClick: () => {
          s || (r === void 0 && f(L.value), w == null || w(L.value));
        },
        style: { left: `${O(L.value)}%` },
        className: "absolute -translate-x-1/2 rounded px-1 text-[10.5px] font-medium tabular-nums text-fg-muted hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        children: L.label
      },
      L.value
    )) })
  ] });
}
function Cr({
  className: t,
  interactive: r = !1,
  variant: a = "default",
  loading: s = !1,
  children: i,
  ...d
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: h(
        "rounded-xl text-fg transition-colors duration-150",
        a === "default" && "tk-surface",
        a === "elevated" && "border border-line bg-elevated",
        a === "glass" && "border border-line/70 bg-surface/75 backdrop-blur-md",
        a === "bordered" && "border-2 border-line-strong bg-surface",
        r && "cursor-pointer hover:border-brand/50 hover:bg-subtle/40",
        t
      ),
      ...d,
      children: s ? /* @__PURE__ */ n("div", { className: "space-y-3 p-5", children: [
        /* @__PURE__ */ e(fn, { className: "h-4 w-1/3" }),
        /* @__PURE__ */ e(fn, { className: "h-3 w-full" }),
        /* @__PURE__ */ e(fn, { className: "h-3 w-4/5" })
      ] }) : i
    }
  );
}
function Sr({ className: t, ...r }) {
  return /* @__PURE__ */ e("div", { className: h("flex items-start justify-between gap-3 p-tk-card pb-[calc(var(--tkui-pad-card)*0.6)]", t), ...r });
}
function jr({ className: t, ...r }) {
  return /* @__PURE__ */ e("h3", { className: h("tk-heading-balance text-[15px] font-medium text-fg", t), ...r });
}
function Tr({ className: t, ...r }) {
  return /* @__PURE__ */ e("p", { className: h("mt-1 text-xs text-fg-muted", t), ...r });
}
function Ar({ className: t, ...r }) {
  return /* @__PURE__ */ e("div", { className: h("p-tk-card pt-0", t), ...r });
}
function as({ className: t, ...r }) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: h("flex items-center justify-end gap-2 border-t border-line px-tk-card py-[calc(var(--tkui-pad-card)*0.7)]", t),
      ...r
    }
  );
}
function Ad({
  items: t,
  defaultActiveKeys: r = [],
  accordion: a = !1,
  className: s
}) {
  const i = ke(), [d, l] = $(
    () => a ? r.slice(0, 1) : r
  ), u = (m, o) => {
    l((p) => o ? a ? [m] : p.includes(m) ? p : [...p, m] : p.filter((c) => c !== m));
  };
  return /* @__PURE__ */ e("div", { className: h("divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface", s), children: t.map((m) => {
    const o = d.includes(m.key);
    return /* @__PURE__ */ n(
      "details",
      {
        name: a ? i : void 0,
        open: o,
        onToggle: (p) => u(m.key, p.currentTarget.open),
        className: "tk-collapse-item",
        children: [
          /* @__PURE__ */ n("summary", { className: "flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-semibold text-fg transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35", children: [
            /* @__PURE__ */ n("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e(
                yt,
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
function Ed({
  data: t,
  checkable: r = !1,
  searchable: a = !1,
  searchPlaceholder: s = "搜索目录节点...",
  defaultExpandedKeys: i = [],
  selectedKey: d,
  onSelect: l,
  checkedKeys: u,
  onCheck: m,
  className: o
}) {
  const [p, c] = $(i), [v, w] = $(d), [b, g] = $(u ?? []), [x, f] = $(""), k = x.trim().toLowerCase(), N = (I) => {
    if (!k) return I;
    const E = [];
    for (const A of I) {
      const F = A.children ? N(A.children) : [];
      (String(A.title ?? "").toLowerCase().includes(k) || F.length > 0) && E.push({ ...A, children: F.length > 0 ? F : A.children });
    }
    return E;
  }, z = N(t), j = d ?? v, M = u ?? b, y = (I) => c((E) => E.includes(I) ? E.filter((A) => A !== I) : [...E, I]), T = (I) => {
    const E = M.includes(I) ? M.filter((A) => A !== I) : [...M, I];
    u === void 0 && g(E), m == null || m(E);
  }, O = (I, E = 0) => /* @__PURE__ */ e(
    "ul",
    {
      role: E === 0 ? "tree" : "group",
      className: h(E > 0 && "ml-3.5 border-l border-line pl-2.5", "space-y-0.5"),
      children: I.map((A) => {
        var D;
        const F = !!((D = A.children) != null && D.length), B = !!k || p.includes(A.key), L = j === A.key;
        return /* @__PURE__ */ n("li", { children: [
          /* @__PURE__ */ n(
            "div",
            {
              role: "treeitem",
              tabIndex: 0,
              "aria-selected": L,
              "aria-expanded": F ? B : void 0,
              onClick: () => {
                d === void 0 && w(A.key), l == null || l(A);
              },
              onKeyDown: (C) => {
                C.key === "Enter" || C.key === " " ? (C.preventDefault(), d === void 0 && w(A.key), l == null || l(A)) : (F && C.key === "ArrowRight" && !B || F && C.key === "ArrowLeft" && B) && (C.preventDefault(), y(A.key));
              },
              className: h(
                "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                L ? "bg-brand-soft/75 font-semibold text-brand-text dark:bg-brand/20" : "text-fg-secondary hover:bg-muted hover:text-fg"
              ),
              children: [
                F ? /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": B ? "收起" : "展开",
                    onClick: (C) => {
                      C.stopPropagation(), y(A.key);
                    },
                    className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-black/5 hover:text-fg dark:hover:bg-white/10",
                    children: /* @__PURE__ */ e(
                      yt,
                      {
                        size: 13,
                        className: h("transition-transform duration-150", B && "rotate-90")
                      }
                    )
                  }
                ) : /* @__PURE__ */ e("span", { className: "inline-block h-5 w-5 shrink-0" }),
                r && /* @__PURE__ */ e("span", { onClick: (C) => C.stopPropagation(), className: "inline-flex items-center", children: /* @__PURE__ */ e(
                  qt,
                  {
                    size: "sm",
                    checked: M.includes(A.key),
                    onChange: () => T(A.key)
                  }
                ) }),
                /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 text-fg-muted", children: A.icon ?? (F ? B ? /* @__PURE__ */ e(Sa, { size: 15 }) : /* @__PURE__ */ e(ja, { size: 15 }) : /* @__PURE__ */ e(Ca, { size: 14 })) }),
                /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: A.title }),
                A.extra && /* @__PURE__ */ e(
                  "span",
                  {
                    onClick: (C) => C.stopPropagation(),
                    className: "ml-auto inline-flex shrink-0 items-center opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100",
                    children: A.extra
                  }
                )
              ]
            }
          ),
          F && B && O(A.children, E + 1)
        ] }, A.key);
      })
    }
  );
  return /* @__PURE__ */ n("div", { className: h("select-none space-y-2", o), children: [
    a && /* @__PURE__ */ n("div", { className: "flex h-8 items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 text-xs shadow-tk-inset focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15", children: [
      /* @__PURE__ */ e(Ht, { size: 13, className: "shrink-0 text-fg-muted" }),
      /* @__PURE__ */ e(
        "input",
        {
          value: x,
          onChange: (I) => f(I.target.value),
          placeholder: s,
          className: "w-full min-w-0 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
        }
      ),
      x && /* @__PURE__ */ e("button", { type: "button", onClick: () => f(""), "aria-label": "清空过滤", className: "text-fg-muted hover:text-fg", children: /* @__PURE__ */ e(be, { size: 12 }) })
    ] }),
    z.length === 0 ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-xs text-fg-muted", children: "无匹配目录节点" }) : O(z)
  ] });
}
function Id({
  multiple: t = !1,
  accept: r,
  maxSizeMB: a,
  maxCount: s,
  disabled: i = !1,
  listType: d = "text",
  hint: l = "支持拖拽或点击选择文件",
  onChange: u,
  onError: m,
  className: o
}) {
  const p = V(null), [c, v] = $([]), [w, b] = $(!1), [g, x] = $(null), f = V(c);
  f.current = c, X(() => () => {
    f.current.forEach((j) => {
      j.isBlobUrl && j.previewUrl && URL.revokeObjectURL(j.previewUrl);
    });
  }, []);
  const k = (j) => {
    if (i || !j || j.length === 0) return;
    x(null);
    const y = Array.from(j).filter((O) => {
      if (a && O.size > a * 1024 * 1024) {
        const I = `${O.name} 超过最大限制 ${a}MB`;
        return x(I), m == null || m(I), !1;
      }
      return !0;
    });
    if (y.length === 0) return;
    const T = y.map((O) => {
      const I = O.type.startsWith("image/");
      return {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: O.name,
        size: O.size,
        previewUrl: I ? URL.createObjectURL(O) : void 0,
        isBlobUrl: I
      };
    });
    v((O) => {
      if (!t) {
        O.forEach((A) => A.isBlobUrl && A.previewUrl && URL.revokeObjectURL(A.previewUrl));
        const E = T.slice(0, 1);
        return u == null || u(E), E;
      }
      let I = [...O, ...T];
      if (s && I.length > s) {
        const E = `最多上传 ${s} 个文件`;
        x(E), m == null || m(E), I = I.slice(0, s);
      }
      return u == null || u(I), I;
    });
  }, N = (j) => {
    v((M) => {
      const y = M.find((O) => O.uid === j);
      y != null && y.isBlobUrl && y.previewUrl && URL.revokeObjectURL(y.previewUrl);
      const T = M.filter((O) => O.uid !== j);
      return u == null || u(T), T;
    });
  }, z = (j) => j < 1024 ? `${j} B` : j < 1024 * 1024 ? `${(j / 1024).toFixed(1)} KB` : `${(j / 1024 / 1024).toFixed(1)} MB`;
  return /* @__PURE__ */ n("div", { className: h("flex flex-col gap-3", o), children: [
    /* @__PURE__ */ n(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => {
          var j;
          return !i && ((j = p.current) == null ? void 0 : j.click());
        },
        onKeyDown: (j) => {
          var M;
          i || (j.key === "Enter" || j.key === " ") && (j.preventDefault(), (M = p.current) == null || M.click());
        },
        onDragOver: (j) => {
          i || (j.preventDefault(), b(!0));
        },
        onDragLeave: () => b(!1),
        onDrop: (j) => {
          i || (j.preventDefault(), b(!1), k(j.dataTransfer.files));
        },
        className: h(
          "flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-5 text-center transition-all",
          i ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          w ? "border-brand bg-brand-soft/60 dark:bg-brand/15" : "border-line-strong bg-subtle/60 hover:border-brand/70 hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand shadow-tk-xs", children: /* @__PURE__ */ e(gs, { size: 19 }) }),
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: "点击或拖拽文件到此区域上传" }),
          /* @__PURE__ */ e("div", { className: "text-xs text-fg-muted", children: l }),
          (a || s) && /* @__PURE__ */ n("div", { className: "font-mono text-[11px] text-fg-dim", children: [
            a ? `单文件 ≤ ${a}MB` : "",
            a && s ? " · " : "",
            s ? `最多 ${s} 个` : ""
          ] }),
          /* @__PURE__ */ e(
            "input",
            {
              ref: p,
              type: "file",
              hidden: !0,
              disabled: i,
              multiple: t,
              accept: r,
              onChange: (j) => {
                k(j.target.files), j.target.value = "";
              }
            }
          )
        ]
      }
    ),
    g && /* @__PURE__ */ e("p", { className: "text-xs font-medium text-red-600 dark:text-red-400", children: g }),
    c.length > 0 && /* @__PURE__ */ e("div", { className: h(d === "picture" ? "grid grid-cols-3 gap-2.5 sm:grid-cols-4" : "space-y-1.5"), children: c.map(
      (j) => d === "picture" && j.previewUrl ? /* @__PURE__ */ n(
        "div",
        {
          className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
          children: [
            /* @__PURE__ */ e("img", { src: j.previewUrl, alt: j.name, className: "h-full w-full object-cover" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${j.name}`,
                onClick: () => N(j.uid),
                className: "absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/65 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100",
                children: /* @__PURE__ */ e(Sn, { size: 12 })
              }
            )
          ]
        },
        j.uid
      ) : /* @__PURE__ */ n(
        "div",
        {
          className: "flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs",
          children: [
            /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e(Ca, { size: 14, className: "shrink-0 text-fg-muted" }),
              /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg", children: j.name }),
              /* @__PURE__ */ e("span", { className: "shrink-0 tabular-nums text-fg-dim", children: z(j.size) })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${j.name}`,
                onClick: () => N(j.uid),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400",
                children: /* @__PURE__ */ e(Sn, { size: 13 })
              }
            )
          ]
        },
        j.uid
      )
    ) })
  ] });
}
const ss = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm"
};
function yn({
  name: t,
  src: r,
  size: a,
  status: s,
  className: i
}) {
  const d = ve(), l = a ?? d.size;
  return /* @__PURE__ */ n(
    "span",
    {
      className: h(
        "relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-surface bg-brand font-bold text-brand-foreground select-none",
        ss[l],
        i
      ),
      children: [
        r ? /* @__PURE__ */ e("img", { src: r, alt: t, className: "h-full w-full rounded-full object-cover" }) : /* @__PURE__ */ e("span", { children: t.slice(0, 1).toUpperCase() }),
        s && /* @__PURE__ */ e(
          "span",
          {
            "aria-label": s,
            className: h(
              "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface",
              s === "online" ? "bg-emerald-500" : s === "busy" ? "bg-amber-500" : "bg-slate-400"
            )
          }
        )
      ]
    }
  );
}
function Dd({
  people: t,
  max: r = 4,
  size: a
}) {
  const s = ve(), i = a ?? s.size, d = t.slice(0, r), l = t.length - d.length;
  return /* @__PURE__ */ n("div", { className: "flex items-center -space-x-2", children: [
    d.map((u) => /* @__PURE__ */ e(yn, { name: u.name, src: u.src, size: i }, u.name)),
    l > 0 && /* @__PURE__ */ n(
      "span",
      {
        className: h(
          "inline-flex items-center justify-center rounded-full border-2 border-surface bg-muted font-bold text-fg-secondary",
          ss[i]
        ),
        children: [
          "+",
          l
        ]
      }
    )
  ] });
}
function Wn({
  label: t,
  value: r,
  prefix: a,
  suffix: s,
  delta: i,
  deltaTone: d = "success",
  icon: l,
  sparkline: u,
  className: m
}) {
  const o = (() => {
    if (!u || u.length < 2) return null;
    const c = 88, v = 32, w = Math.min(...u), g = Math.max(...u) - w || 1, f = u.map((N, z) => {
      const j = z / (u.length - 1) * c, M = v - 4 - (N - w) / g * (v - 8);
      return [j, M];
    }).map(([N, z], j) => `${j === 0 ? "M" : "L"}${N.toFixed(1)},${z.toFixed(1)}`).join(" "), k = `${f} L${c},${v} L0,${v} Z`;
    return { line: f, area: k, w: c, h: v };
  })(), p = d === "danger" ? "text-red-500" : d === "neutral" ? "text-fg-muted" : "text-brand";
  return /* @__PURE__ */ n("div", { className: h("tk-surface rounded-xl p-tk-card transition-colors", m), children: [
    /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 text-xs font-normal text-fg-muted", children: [
      /* @__PURE__ */ e("span", { children: t }),
      l && /* @__PURE__ */ e("span", { className: "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft/80 text-brand dark:bg-brand/15", children: l })
    ] }),
    /* @__PURE__ */ n("div", { className: "mt-2 flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ n("div", { className: "flex items-baseline gap-1 font-mono text-2xl font-semibold tracking-tight tabular-nums text-fg", children: [
        a && /* @__PURE__ */ e("span", { className: "text-sm font-semibold text-fg-muted", children: a }),
        /* @__PURE__ */ e("span", { children: r }),
        s && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: s })
      ] }),
      o && /* @__PURE__ */ n(
        "svg",
        {
          width: o.w,
          height: o.h,
          viewBox: `0 0 ${o.w} ${o.h}`,
          className: h("shrink-0 overflow-visible", p),
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e("path", { d: o.area, fill: "currentColor", fillOpacity: 0.12 }),
            /* @__PURE__ */ e("path", { d: o.line, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" })
          ]
        }
      )
    ] }),
    i && /* @__PURE__ */ e(
      "div",
      {
        className: h(
          "mt-1.5 text-xs font-semibold",
          d === "success" ? "text-emerald-600 dark:text-emerald-400" : d === "danger" ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: i
      }
    )
  ] });
}
const Fl = {
  brand: "rgb(var(--tkui-brand))",
  success: "rgb(16 185 129)",
  warning: "rgb(245 158 11)",
  danger: "rgb(239 68 68)"
};
function Qn({
  value: t,
  label: r,
  tone: a = "brand",
  size: s,
  variant: i = "line",
  striped: d = !1,
  indeterminate: l = !1,
  ariaLabel: u,
  className: m
}) {
  const o = ve(), p = s ?? o.size, c = ke(), v = Math.min(100, Math.max(0, t)), w = Fl[a];
  if (i === "circle") {
    const g = p === "sm" ? 56 : p === "lg" ? 96 : 74, x = p === "sm" ? 5 : p === "lg" ? 7 : 6;
    return /* @__PURE__ */ n("div", { className: h("inline-flex flex-col items-center gap-1.5", m), children: [
      /* @__PURE__ */ n(
        "div",
        {
          className: "relative inline-flex items-center justify-center",
          style: { width: g, height: g },
          children: [
            /* @__PURE__ */ e(
              "progress",
              {
                value: l ? void 0 : v,
                max: 100,
                "aria-labelledby": r !== void 0 ? c : void 0,
                "aria-label": r === void 0 ? u ?? "进度" : void 0,
                className: "tk-progress-ring h-full w-full",
                style: {
                  "--tk-progress-val": l ? 25 : v,
                  "--tk-ring-thickness": `${x}px`,
                  "--tk-ring-fill": w
                }
              }
            ),
            !l && /* @__PURE__ */ n(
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
      r !== void 0 && /* @__PURE__ */ e("span", { id: c, className: "text-xs font-medium text-fg-muted", children: r })
    ] });
  }
  const b = p === "sm" ? "h-1.5" : p === "lg" ? "h-3" : "h-2";
  return /* @__PURE__ */ n("div", { className: h("flex flex-col gap-1.5", m), children: [
    r !== void 0 && /* @__PURE__ */ n("div", { className: "flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ e("span", { id: c, className: "font-medium text-fg-secondary", children: r }),
      !l && /* @__PURE__ */ n("span", { "aria-hidden": "true", className: "font-mono font-semibold tabular-nums text-fg-muted", children: [
        v,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e(
      "progress",
      {
        value: l ? void 0 : v,
        max: 100,
        "aria-labelledby": r !== void 0 ? c : void 0,
        "aria-label": r === void 0 ? u ?? "进度" : void 0,
        style: { "--tk-prog-fill": w },
        className: h(
          "tk-progress-bar block w-full",
          b,
          d && "tk-progress-bar-striped"
        )
      }
    )
  ] });
}
function fn({
  className: t
}) {
  return /* @__PURE__ */ e("div", { className: h("tk-skeleton-shimmer animate-tk-shimmer rounded-lg", t) });
}
function $d({
  icon: t,
  title: r,
  description: a,
  action: s,
  className: i
}) {
  return /* @__PURE__ */ n("div", { className: h("flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-subtle/40 px-6 py-10 text-center", i), children: [
    t && /* @__PURE__ */ e("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-fg-muted", children: t }),
    /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: r }),
    a && /* @__PURE__ */ e("p", { className: "mt-1 max-w-sm text-xs leading-relaxed text-fg-muted", children: a }),
    s && /* @__PURE__ */ e("div", { className: "mt-4", children: s })
  ] });
}
const Ol = {
  neutral: {
    box: "border-transparent bg-subtle text-fg",
    icon: /* @__PURE__ */ e(Vn, { size: 16, className: "text-fg-muted" })
  },
  brand: {
    box: "border-transparent bg-brand-soft/80 text-fg dark:bg-brand/15",
    icon: /* @__PURE__ */ e(Vn, { size: 16, className: "text-brand-text" })
  },
  info: {
    box: "border-transparent bg-sky-500/10 text-fg dark:bg-sky-500/15",
    icon: /* @__PURE__ */ e(Vn, { size: 16, className: "text-sky-600 dark:text-sky-400" })
  },
  success: {
    box: "border-transparent bg-emerald-500/10 text-fg dark:bg-emerald-500/15",
    icon: /* @__PURE__ */ e(hn, { size: 16, className: "text-emerald-600 dark:text-emerald-400" })
  },
  warning: {
    box: "border-transparent bg-amber-500/12 text-fg dark:bg-amber-500/15",
    icon: /* @__PURE__ */ e(vs, { size: 16, className: "text-amber-600 dark:text-amber-400" })
  },
  danger: {
    box: "border-transparent bg-red-500/10 text-fg dark:bg-red-500/15",
    icon: /* @__PURE__ */ e(Lr, { size: 16, className: "text-red-600 dark:text-red-400" })
  }
};
function Er({
  tone: t = "info",
  title: r,
  description: a,
  action: s,
  closable: i = !1,
  onClose: d,
  banner: l = !1,
  className: u
}) {
  const [m, o] = $(!1);
  if (m) return null;
  const p = Ol[t];
  return /* @__PURE__ */ n(
    "div",
    {
      role: "alert",
      className: h(
        "flex items-start gap-3 border px-4 py-3",
        l ? "rounded-none border-x-0" : "rounded-xl",
        p.box,
        u
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "mt-0.5 shrink-0", children: p.icon }),
        /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-medium leading-snug", children: r }),
          a && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs leading-relaxed text-fg-secondary", children: a })
        ] }),
        s && /* @__PURE__ */ e("div", { className: "shrink-0", children: s }),
        i && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "关闭提示",
            onClick: () => {
              o(!0), d == null || d();
            },
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10",
            children: /* @__PURE__ */ e(be, { size: 14 })
          }
        )
      ]
    }
  );
}
const Rl = {
  sm: "h-tk-sm px-2.5 text-xs gap-1.5 rounded-lg",
  md: "h-tk-md px-3 text-[13px] gap-2 rounded-lg",
  lg: "h-tk-lg px-3.5 text-sm gap-2 rounded-lg"
}, ia = {
  default: "border-transparent bg-muted hover:bg-line/70 focus-within:border-brand focus-within:bg-surface dark:bg-muted dark:hover:bg-line-strong/45 dark:focus-within:bg-canvas",
  error: "border-transparent bg-red-500/10 hover:bg-red-500/15 focus-within:border-red-500 focus-within:bg-surface dark:focus-within:bg-canvas",
  warning: "border-transparent bg-amber-500/10 hover:bg-amber-500/15 focus-within:border-amber-500 focus-within:bg-surface dark:focus-within:bg-canvas",
  success: "border-transparent bg-emerald-500/10 hover:bg-emerald-500/15 focus-within:border-emerald-500 focus-within:bg-surface dark:focus-within:bg-canvas"
}, ln = An(function({
  id: r,
  label: a,
  required: s,
  size: i,
  hint: d,
  error: l,
  status: u,
  leadingIcon: m,
  trailingIcon: o,
  addonBefore: p,
  addonAfter: c,
  clearable: v = !1,
  passwordToggle: w = !1,
  showCount: b = !1,
  onClear: g,
  disabled: x,
  type: f = "text",
  value: k,
  defaultValue: N,
  maxLength: z,
  onChange: j,
  className: M,
  wrapperClassName: y,
  ...T
}, O) {
  const I = ve(), E = i ?? I.size, A = ke(), F = r ?? A, B = `${F}-msg`, [L, D] = $(String(N ?? "")), [C, H] = $(!1), _ = k !== void 0, J = _ ? String(k ?? "") : L, U = l ? "error" : u ?? "default", Q = v && !x && J.length > 0, te = f === "password" || w, ne = te ? C ? "text" : "password" : f, re = !!(p || c), Z = /* @__PURE__ */ n(ae, { children: [
    m && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: m }),
    /* @__PURE__ */ e(
      "input",
      {
        ref: O,
        id: F,
        type: ne,
        disabled: x,
        maxLength: z,
        value: _ ? k : L,
        "aria-invalid": !!l,
        "aria-describedby": l || d ? B : void 0,
        onChange: (q) => {
          _ || D(q.target.value), j == null || j(q);
        },
        className: "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
        ...T
      }
    ),
    b && /* @__PURE__ */ n(
      "span",
      {
        className: h(
          "shrink-0 font-mono text-[11px] tabular-nums",
          z && J.length >= z ? "text-red-500" : "text-fg-dim"
        ),
        children: [
          J.length,
          z ? `/${z}` : ""
        ]
      }
    ),
    Q && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        "aria-label": "清空输入",
        onClick: () => {
          _ || D(""), g == null || g();
        },
        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        children: /* @__PURE__ */ e(be, { size: 12 })
      }
    ),
    te && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        disabled: x,
        "aria-label": C ? "隐藏密码" : "显示密码",
        "aria-pressed": C,
        onClick: () => H((q) => !q),
        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
        children: C ? /* @__PURE__ */ e(ar, { size: 13 }) : /* @__PURE__ */ e(En, { size: 13 })
      }
    ),
    o && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: o })
  ] }), pe = E === "sm" ? "h-tk-sm text-xs" : E === "lg" ? "h-tk-lg text-sm" : "h-tk-md text-[13px]", Te = E === "sm" ? "px-2.5" : E === "lg" ? "px-3.5" : "px-3";
  return /* @__PURE__ */ e(
    Ut,
    {
      label: a,
      htmlFor: F,
      required: s,
      hint: d,
      error: l,
      messageId: B,
      className: y,
      children: re ? /* @__PURE__ */ n(
        "div",
        {
          className: h(
            "flex w-full min-w-0 items-stretch overflow-hidden rounded-lg border transition-colors duration-150",
            pe,
            ia[U],
            x && "cursor-not-allowed opacity-60",
            M
          ),
          children: [
            p && /* @__PURE__ */ e(
              "span",
              {
                className: h(
                  "inline-flex shrink-0 select-none items-center border-r border-line bg-subtle/80 font-normal text-fg-muted",
                  Te
                ),
                children: p
              }
            ),
            /* @__PURE__ */ e("div", { className: h("flex min-w-0 flex-1 items-center gap-2", Te), children: Z }),
            c && /* @__PURE__ */ e(
              "span",
              {
                className: h(
                  "inline-flex shrink-0 select-none items-center border-l border-line bg-subtle/80 font-normal text-fg-muted",
                  Te
                ),
                children: c
              }
            )
          ]
        }
      ) : /* @__PURE__ */ e(
        "div",
        {
          className: h(
            "flex w-full min-w-0 items-center border transition-colors duration-150",
            Rl[E],
            ia[U],
            x && "cursor-not-allowed bg-muted/65 opacity-60",
            M
          ),
          children: Z
        }
      )
    }
  );
}), Bl = {
  sm: "px-2.5 py-2 text-xs rounded-lg",
  md: "px-3 py-2.5 text-[13px] rounded-lg",
  lg: "px-3.5 py-3 text-sm rounded-lg"
}, la = An(function({
  id: r,
  label: a,
  required: s,
  size: i,
  hint: d,
  error: l,
  disabled: u,
  autoSize: m = !1,
  showCount: o = !1,
  clearable: p = !1,
  onClear: c,
  value: v,
  defaultValue: w,
  maxLength: b,
  onChange: g,
  rows: x = 3,
  style: f,
  className: k,
  wrapperClassName: N,
  ...z
}, j) {
  const M = ve(), y = i ?? M.size, T = ke(), O = r ?? T, I = `${O}-msg`, E = V(null), [A, F] = $(String(w ?? "")), B = v !== void 0, L = B ? String(v ?? "") : A, D = !!m && tl(), C = typeof m == "object" ? m.minRows : void 0, H = typeof m == "object" ? m.maxRows : void 0;
  X(() => {
    if (!m || !E.current || D) return;
    const U = E.current;
    U.style.height = "auto";
    const te = H ? H * 20 + 22 : 1 / 0;
    U.style.height = `${Math.min(U.scrollHeight, te)}px`;
  }, [m, H, D, L]);
  const _ = (U) => {
    E.current = U, typeof j == "function" ? j(U) : j && (j.current = U);
  }, J = D ? {
    minBlockSize: C ? `calc(${C}lh + 18px)` : void 0,
    maxBlockSize: H ? `calc(${H}lh + 18px)` : void 0
  } : void 0;
  return /* @__PURE__ */ e(
    Ut,
    {
      label: a,
      htmlFor: O,
      required: s,
      hint: d,
      error: l,
      messageId: I,
      className: N,
      children: /* @__PURE__ */ n("div", { className: "relative w-full", children: [
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: _,
            id: O,
            rows: C ?? x,
            disabled: u,
            maxLength: b,
            value: B ? v : A,
            "aria-invalid": !!l,
            "aria-describedby": l || d ? I : void 0,
            onChange: (U) => {
              B || F(U.target.value), g == null || g(U);
            },
            style: { ...J, ...f },
            className: h(
              "tk-scrollbar w-full resize-y border text-fg outline-none transition-colors duration-150 placeholder:text-fg-dim",
              !(m && C) && "min-h-[82px]",
              m && "tk-field-autosize",
              Bl[y],
              l ? "border-transparent bg-red-500/10 hover:bg-red-500/15 focus:border-red-500 focus:bg-surface dark:focus:bg-canvas" : "border-transparent bg-muted hover:bg-line/70 focus:border-brand focus:bg-surface dark:bg-muted dark:hover:bg-line-strong/45 dark:focus:bg-canvas",
              o && "pb-7",
              u && "cursor-not-allowed bg-muted/65 opacity-60",
              k
            ),
            ...z
          }
        ),
        p && !u && L.length > 0 && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空内容",
            onClick: () => {
              B || F(""), c == null || c();
            },
            className: "absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-subtle text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
            children: /* @__PURE__ */ e(be, { size: 12 })
          }
        ),
        o && /* @__PURE__ */ n(
          "span",
          {
            className: h(
              "pointer-events-none absolute bottom-2 right-2.5 font-mono text-[11px] tabular-nums",
              b && L.length >= b ? "text-red-500" : "text-fg-dim"
            ),
            children: [
              L.length,
              b ? `/${b}` : ""
            ]
          }
        )
      ] })
    }
  );
}), _l = {
  sm: { box: "h-tk-sm rounded-lg text-xs", btn: "w-7", input: "text-xs" },
  md: { box: "h-tk-md rounded-lg text-[13px]", btn: "w-8", input: "text-[13px]" },
  lg: { box: "h-tk-lg rounded-lg text-sm", btn: "w-9", input: "text-sm" }
};
function Hl({
  label: t,
  value: r,
  defaultValue: a = 0,
  min: s = -1 / 0,
  max: i = 1 / 0,
  step: d = 1,
  precision: l,
  size: u,
  disabled: m = !1,
  hint: o,
  error: p,
  prefix: c,
  suffix: v,
  onChange: w,
  className: b
}) {
  const g = ve(), x = u ?? g.size, f = ke(), [k, N] = $(a), z = r ?? k, j = (y) => {
    const T = Math.min(i, Math.max(s, y)), O = l !== void 0 ? Number(T.toFixed(l)) : T;
    r === void 0 && N(O), w == null || w(O);
  }, M = _l[x];
  return /* @__PURE__ */ e(Ut, { label: t, htmlFor: f, hint: o, error: p, className: b, children: /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "inline-flex w-full items-center overflow-hidden border transition-colors duration-150",
        M.box,
        p ? "border-transparent bg-red-500/10 focus-within:border-red-500 focus-within:bg-surface dark:focus-within:bg-canvas" : "border-transparent bg-muted hover:bg-line/70 focus-within:border-brand focus-within:bg-surface dark:bg-muted dark:hover:bg-line-strong/45 dark:focus-within:bg-canvas",
        m && "opacity-60"
      ),
      children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m || z <= s,
            onClick: () => j(z - d),
            "aria-label": "减少",
            className: h(
              "inline-flex h-full shrink-0 items-center justify-center border-r border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              M.btn
            ),
            children: /* @__PURE__ */ e(Mr, { size: 13 })
          }
        ),
        /* @__PURE__ */ n("div", { className: "flex min-w-0 flex-1 items-center justify-center gap-1 px-2", children: [
          c && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-medium text-fg-muted", children: c }),
          /* @__PURE__ */ e(
            "input",
            {
              id: f,
              type: "number",
              disabled: m,
              value: l !== void 0 ? z.toFixed(l) : z,
              min: Number.isFinite(s) ? s : void 0,
              max: Number.isFinite(i) ? i : void 0,
              step: d,
              onKeyDown: (y) => {
                y.key === "ArrowUp" ? (y.preventDefault(), j(z + d)) : y.key === "ArrowDown" && (y.preventDefault(), j(z - d));
              },
              onChange: (y) => {
                const T = Number(y.target.value);
                Number.isNaN(T) || j(T);
              },
              className: h(
                "w-full min-w-0 border-0 bg-transparent text-center font-mono font-semibold tabular-nums text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                M.input
              )
            }
          ),
          v && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs text-fg-muted", children: v })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m || z >= i,
            onClick: () => j(z + d),
            "aria-label": "增加",
            className: h(
              "inline-flex h-full shrink-0 items-center justify-center border-l border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              M.btn
            ),
            children: /* @__PURE__ */ e(nt, { size: 13 })
          }
        )
      ]
    }
  ) });
}
function Md({
  orientation: t = "horizontal",
  dashed: r = !1,
  gradient: a = !1,
  label: s,
  labelAlign: i = "center",
  className: d,
  ...l
}) {
  return t === "vertical" ? /* @__PURE__ */ e(
    "div",
    {
      role: "separator",
      "aria-orientation": "vertical",
      className: h(
        "mx-1 inline-block h-4 self-center border-l",
        r ? "border-dashed border-line-strong" : "border-line",
        d
      ),
      ...l
    }
  ) : s ? /* @__PURE__ */ n(
    "div",
    {
      role: "separator",
      "aria-orientation": "horizontal",
      className: h("my-3 flex w-full items-center gap-3", d),
      ...l,
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            className: h(
              "h-px border-t",
              r ? "border-dashed border-line-strong" : "border-line",
              i === "left" ? "w-6 shrink-0" : "flex-1"
            )
          }
        ),
        /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-semibold text-fg-muted", children: s }),
        /* @__PURE__ */ e(
          "span",
          {
            className: h(
              "h-px border-t",
              r ? "border-dashed border-line-strong" : "border-line",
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
      className: h(
        "my-3 w-full",
        a ? "h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" : h("border-t", r ? "border-dashed border-line-strong" : "border-line"),
        d
      ),
      ...l
    }
  );
}
function Ld({
  direction: t = "horizontal",
  defaultRatio: r = 42,
  minRatio: a = 18,
  maxRatio: s = 82,
  primary: i,
  secondary: d,
  onRatioChange: l,
  className: u
}) {
  const m = V(null), [o, p] = $(r), [c, v] = $(!1);
  X(() => {
    if (!c) return;
    const b = (x) => {
      var z;
      const f = (z = m.current) == null ? void 0 : z.getBoundingClientRect();
      if (!f) return;
      const k = t === "horizontal" ? (x.clientX - f.left) / f.width * 100 : (x.clientY - f.top) / f.height * 100, N = Math.min(s, Math.max(a, Math.round(k * 10) / 10));
      p(N), l == null || l(N);
    }, g = () => v(!1);
    return document.addEventListener("mousemove", b), document.addEventListener("mouseup", g), document.body.style.userSelect = "none", document.body.style.cursor = t === "horizontal" ? "col-resize" : "row-resize", () => {
      document.removeEventListener("mousemove", b), document.removeEventListener("mouseup", g), document.body.style.userSelect = "", document.body.style.cursor = "";
    };
  }, [t, c, s, a, l]);
  const w = t === "horizontal";
  return /* @__PURE__ */ n(
    "div",
    {
      ref: m,
      className: h(
        "tk-surface relative flex overflow-hidden rounded-2xl",
        w ? "flex-row" : "flex-col",
        u
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            style: w ? { width: `${o}%` } : { height: `${o}%` },
            className: "min-h-0 min-w-0 shrink-0 overflow-auto tk-scrollbar",
            children: i
          }
        ),
        /* @__PURE__ */ n(
          "div",
          {
            role: "separator",
            tabIndex: 0,
            "aria-orientation": w ? "vertical" : "horizontal",
            "aria-valuenow": Math.round(o),
            "aria-valuemin": a,
            "aria-valuemax": s,
            title: "拖拽调节面板比例，双击重置",
            onMouseDown: () => v(!0),
            onDoubleClick: () => {
              p(r), l == null || l(r);
            },
            onKeyDown: (b) => {
              const g = b.shiftKey ? 10 : 2;
              if (w && b.key === "ArrowLeft" || !w && b.key === "ArrowUp") {
                b.preventDefault();
                const x = Math.max(a, o - g);
                p(x), l == null || l(x);
              } else if (w && b.key === "ArrowRight" || !w && b.key === "ArrowDown") {
                b.preventDefault();
                const x = Math.min(s, o + g);
                p(x), l == null || l(x);
              }
            },
            className: h(
              "group relative z-10 flex shrink-0 select-none items-center justify-center bg-subtle transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              w ? "w-2 cursor-col-resize border-x border-line hover:bg-brand/10" : "h-2 cursor-row-resize border-y border-line hover:bg-brand/10",
              c && "bg-brand/15"
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: h(
                    "inline-flex items-center justify-center text-fg-dim transition group-hover:text-brand",
                    c && "text-brand"
                  ),
                  children: w ? /* @__PURE__ */ e(Ta, { size: 12 }) : /* @__PURE__ */ e(ys, { size: 12 })
                }
              ),
              c && /* @__PURE__ */ n("span", { className: "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-foreground shadow-tk-brand", children: [
                Math.round(o),
                "%"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "min-h-0 min-w-0 flex-1 overflow-auto tk-scrollbar", children: d })
      ]
    }
  );
}
function Ul({
  children: t,
  className: r
}) {
  return /* @__PURE__ */ e(
    "kbd",
    {
      className: h(
        "inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-b-2 border-line-strong bg-surface px-1.5 font-mono text-[11px] font-semibold text-fg-secondary dark:bg-subtle",
        r
      ),
      children: t
    }
  );
}
function Pd({
  text: t,
  displayText: r,
  mono: a = !0,
  className: s
}) {
  const [i, d] = $("idle"), l = V(null);
  X(() => () => {
    l.current !== null && window.clearTimeout(l.current);
  }, []);
  const u = async () => {
    const m = await gn(t);
    d(m ? "copied" : "failed"), Zt(m ? "已复制到剪贴板" : "复制失败，请手动复制"), l.current !== null && window.clearTimeout(l.current), l.current = window.setTimeout(() => d("idle"), 1800);
  };
  return /* @__PURE__ */ n(
    "span",
    {
      className: h(
        "inline-flex max-w-full items-center gap-1.5 rounded-lg border border-line bg-subtle px-2.5 py-1 text-xs text-fg",
        a && "font-mono",
        s
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "truncate", children: r ?? t }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => void u(),
            "aria-label": i === "copied" ? "已复制" : i === "failed" ? "复制失败" : "复制内容",
            title: i === "copied" ? "已复制" : i === "failed" ? "复制失败" : "复制内容",
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            children: i === "copied" ? /* @__PURE__ */ e(ge, { size: 12, "aria-hidden": "true", className: "text-emerald-500" }) : i === "failed" ? /* @__PURE__ */ e(be, { size: 12, "aria-hidden": "true", className: "text-red-500" }) : /* @__PURE__ */ e(kt, { size: 12, "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
function Kl({
  code: t,
  language: r = "tsx",
  filename: a,
  showLineNumbers: s = !0,
  highlightLines: i = [],
  className: d
}) {
  const [l, u] = $("idle"), m = V(null), o = t.replace(/\n$/, "").split(`
`);
  X(() => () => {
    m.current !== null && window.clearTimeout(m.current);
  }, []);
  const p = async () => {
    const c = await gn(t);
    u(c ? "copied" : "failed"), Zt(c ? "已复制代码" : "复制失败，请手动复制"), m.current !== null && window.clearTimeout(m.current), m.current = window.setTimeout(() => u("idle"), 1800);
  };
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "overflow-hidden rounded-xl border border-line bg-slate-950 text-slate-100",
        d
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3.5 py-2", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ n("span", { "aria-hidden": "true", className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-red-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500/75" })
            ] }),
            /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[11px] font-semibold text-slate-300", children: a ?? r })
          ] }),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              onClick: () => void p(),
              className: "inline-flex min-h-[24px] items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              children: [
                l === "copied" ? /* @__PURE__ */ e(ge, { size: 11, "aria-hidden": "true", className: "text-emerald-400" }) : l === "failed" ? /* @__PURE__ */ e(be, { size: 11, "aria-hidden": "true", className: "text-red-400" }) : /* @__PURE__ */ e(kt, { size: 11, "aria-hidden": "true" }),
                /* @__PURE__ */ e("span", { children: l === "copied" ? "已复制" : l === "failed" ? "复制失败" : "复制" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "pre",
          {
            tabIndex: 0,
            role: "region",
            "aria-label": a ? `代码：${a}` : `${r} 代码块`,
            className: "tk-scrollbar m-0 overflow-x-auto py-3 font-mono text-[12px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/70",
            children: /* @__PURE__ */ e("code", { children: o.map((c, v) => {
              const w = v + 1, b = i.includes(w);
              return /* @__PURE__ */ n(
                "div",
                {
                  className: h(
                    "flex px-4",
                    b && "bg-brand/15 border-l-2 border-brand pl-[14px]"
                  ),
                  children: [
                    s && /* @__PURE__ */ e("span", { className: "mr-4 inline-block w-7 shrink-0 select-none text-right text-slate-600 tabular-nums", children: w }),
                    /* @__PURE__ */ e("span", { className: "whitespace-pre text-slate-200", children: c || " " })
                  ]
                },
                w
              );
            }) })
          }
        )
      ]
    }
  );
}
const Vl = {
  xs: "min-h-[26px] px-2 text-[11px] rounded-md",
  sm: "min-h-tk-sm px-2.5 text-xs rounded-lg",
  md: "min-h-tk-md px-3 text-[13px] rounded-lg",
  lg: "min-h-tk-lg px-3.5 text-sm rounded-lg"
}, Wl = {
  default: "border border-transparent bg-muted hover:bg-line/70 dark:hover:bg-line-strong/45",
  ghost: "border border-transparent bg-transparent hover:bg-muted",
  pill: "border border-transparent bg-muted rounded-full hover:bg-line/70 dark:hover:bg-line-strong/45"
}, Xt = An(function({
  id: r,
  label: a,
  required: s,
  hint: i,
  error: d,
  options: l = [],
  groups: u = [],
  value: m,
  defaultValue: o = null,
  onValueChange: p,
  multiple: c = !1,
  values: v,
  defaultValues: w = [],
  onValuesChange: b,
  maxTagCount: g = 3,
  placeholder: x = "请选择",
  searchable: f = !1,
  clearable: k = !1,
  creatable: N = !1,
  onCreateOption: z,
  loading: j = !1,
  menuTitle: M,
  footer: y,
  disabled: T = !1,
  size: O,
  variant: I = "default",
  leadingIcon: E,
  align: A = "start",
  minMenuWidth: F = 180,
  emptyText: B = "暂无匹配项",
  name: L,
  title: D,
  "aria-label": C,
  "data-testid": H,
  className: _,
  wrapperClassName: J
}, U) {
  const Q = ve(), te = O ?? Q.size, ne = ke(), re = r ?? `tk-select-${ne}`, Z = `${re}-msg`, pe = `${re}-list`, Te = V(null), q = V(null), Ze = V(null), rt = V(null), Be = V({}), [Ae, _e] = $(!1), [ye, Ue] = $(o), [Ie, Me] = $(w), [Le, Je] = $([]), [Se, He] = $(""), [Fe, me] = $(-1), at = m === void 0 ? ye : m, Ne = v === void 0 ? Ie : v, Xe = le(
    () => [...l, ...Le],
    [Le, l]
  ), S = le(
    () => [...Xe, ...u.flatMap((G) => G.options)],
    [Xe, u]
  ), K = le(
    () => S.find((G) => G.value === at),
    [S, at]
  ), ee = le(
    () => Ne.map((G) => S.find((oe) => oe.value === G)).filter((G) => !!G),
    [S, Ne]
  ), ze = Se.trim().toLowerCase(), Ce = (G) => !ze || `${String(G.label ?? "")} ${String(G.description ?? "")}`.toLowerCase().includes(ze), Qe = le(() => Xe.filter(Ce), [Xe, ze]), mt = le(
    () => u.map((G) => ({ ...G, options: G.options.filter(Ce) })).filter((G) => G.options.length > 0),
    [u, ze]
  ), st = le(
    () => [...Qe, ...mt.flatMap((G) => G.options)],
    [mt, Qe]
  ), Et = N && Se.trim().length > 0 && !S.some((G) => String(G.label).toLowerCase() === ze), Oe = () => {
    _e(!1), He(""), me(-1);
  };
  X(() => {
    if (Ae && (f || N)) {
      const G = window.setTimeout(() => {
        var oe;
        return (oe = rt.current) == null ? void 0 : oe.focus();
      }, 16);
      return () => window.clearTimeout(G);
    }
  }, [N, Ae, f]), X(() => {
    var G;
    !Ae || Fe < 0 || (G = Be.current[Fe]) == null || G.scrollIntoView({ block: "nearest" });
  }, [Fe, Ae]);
  const Kt = (G, oe) => {
    m === void 0 && Ue(G), p == null || p(G, oe), Oe();
  }, Ge = (G) => {
    const xe = Ne.includes(G.value) ? Ne.filter((Ke) => Ke !== G.value) : [...Ne, G.value];
    v === void 0 && Me(xe);
    const tt = xe.map((Ke) => S.find((ft) => ft.value === Ke) ?? /* @__PURE__ */ ((ft) => ft)(G)).filter(Boolean);
    b == null || b(xe, tt);
  }, ot = (G) => {
    G.disabled || (c ? Ge(G) : Kt(G.value, G));
  }, Pt = () => {
    const G = Se.trim();
    if (!G) return;
    const oe = { value: G, label: G };
    if (Je((xe) => [...xe, oe]), z == null || z(G), c) {
      const xe = [...Ne, oe.value];
      v === void 0 && Me(xe), b == null || b(xe, [...ee, oe]), He("");
    } else
      Kt(oe.value, oe);
  }, Vt = (G) => {
    var oe;
    if (!T && !qe(G)) {
      if (!Ae && (G.key === "ArrowDown" || G.key === "Enter" || G.key === " ")) {
        G.preventDefault(), _e(!0), me(0);
        return;
      }
      if (Ae)
        if (G.key === "ArrowDown")
          G.preventDefault(), me((xe) => Math.min(st.length - 1, xe + 1));
        else if (G.key === "ArrowUp")
          G.preventDefault(), me((xe) => Math.max(0, xe - 1));
        else if (G.key === "Home")
          G.preventDefault(), me(0);
        else if (G.key === "End")
          G.preventDefault(), me(Math.max(0, st.length - 1));
        else if (G.key === "Enter") {
          if (G.preventDefault(), Et && st.length === 0) {
            Pt();
            return;
          }
          const xe = st[Fe];
          xe && !xe.disabled && ot(xe);
        } else G.key === "Escape" && (G.preventDefault(), Oe(), (oe = q.current) == null || oe.focus());
    }
  }, Ft = c ? ee.length > 0 : !!K, Qt = k && !T && Ft, Ot = (G) => {
    q.current = G, typeof U == "function" ? U(G) : U && (U.current = G);
  }, et = (G, oe) => {
    const xe = c ? Ne.includes(G.value) : G.value === at, tt = oe === Fe;
    return /* @__PURE__ */ n(
      "button",
      {
        id: `${pe}-opt-${oe}`,
        ref: (Ke) => {
          Be.current[oe] = Ke;
        },
        type: "button",
        role: "option",
        "aria-selected": xe,
        disabled: G.disabled,
        onMouseEnter: () => me(oe),
        onClick: () => ot(G),
        className: h(
          "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]",
          G.disabled && "cursor-not-allowed opacity-45",
          xe ? "bg-brand-soft font-semibold text-brand-text dark:bg-brand/20" : tt ? "bg-subtle text-fg" : "text-fg-secondary hover:bg-subtle hover:text-fg"
        ),
        children: [
          /* @__PURE__ */ n("span", { className: "flex min-w-0 items-center gap-2", children: [
            c && /* @__PURE__ */ e(
              "span",
              {
                className: h(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                  xe ? "border-brand bg-brand text-brand-foreground" : "border-line-strong bg-surface"
                ),
                children: xe && /* @__PURE__ */ e(ge, { size: 11, strokeWidth: 2.8, className: "animate-tk-check-pop" })
              }
            ),
            G.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-fg-muted", children: G.icon }),
            /* @__PURE__ */ n("span", { className: "min-w-0", children: [
              /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5 leading-snug", children: [
                /* @__PURE__ */ e("span", { className: "truncate", children: G.label }),
                G.badges && G.badges.length > 0 && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: G.badges.map((Ke) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded border border-brand-border/70 bg-brand-soft px-1 py-px text-[9.5px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
                    children: Ke
                  },
                  Ke
                )) })
              ] }),
              G.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] font-normal text-fg-muted", children: G.description })
            ] })
          ] }),
          !c && xe && /* @__PURE__ */ e(ge, { size: 14, className: "shrink-0 text-brand animate-tk-check-pop" })
        ]
      },
      G.value
    );
  };
  let dt = 0;
  return /* @__PURE__ */ n(
    Ut,
    {
      label: a,
      htmlFor: re,
      required: s,
      hint: i,
      error: d,
      messageId: Z,
      className: J,
      children: [
        L && /* @__PURE__ */ e(
          "input",
          {
            type: "hidden",
            name: L,
            value: c ? Ne.join(",") : at ?? ""
          }
        ),
        /* @__PURE__ */ n(
          "div",
          {
            ref: Te,
            className: h(
              "flex w-full min-w-0 items-center justify-between gap-1.5 py-0.5 text-left transition-colors duration-150",
              Vl[te],
              Wl[I],
              d ? "border-transparent bg-red-500/10 focus-within:border-red-500 focus-within:bg-surface dark:focus-within:bg-canvas" : Ae ? "border-brand bg-surface dark:bg-canvas" : I === "ghost" ? "focus-within:border-brand" : "focus-within:border-brand focus-within:bg-surface dark:focus-within:bg-canvas",
              T && "cursor-not-allowed bg-muted/65 opacity-60",
              _
            ),
            children: [
              /* @__PURE__ */ n("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: [
                c && ee.length > 0 && /* @__PURE__ */ n(ae, { children: [
                  ee.slice(0, g).map((G) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: "inline-flex max-w-[140px] items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-1.5 py-0.5 text-[11px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
                      children: [
                        /* @__PURE__ */ e("span", { className: "truncate", children: G.label }),
                        !T && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": `移除 ${String(G.label)}`,
                            onClick: (oe) => {
                              oe.stopPropagation(), Ge(G);
                            },
                            className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded hover:bg-brand/20",
                            children: /* @__PURE__ */ e(be, { size: 10 })
                          }
                        )
                      ]
                    },
                    G.value
                  )),
                  ee.length > g && /* @__PURE__ */ n("span", { className: "inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-fg-muted", children: [
                    "+",
                    ee.length - g
                  ] })
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    ref: Ot,
                    id: re,
                    type: "button",
                    role: "combobox",
                    "aria-expanded": Ae,
                    "aria-controls": Ae ? pe : void 0,
                    "aria-activedescendant": Ae && Fe >= 0 && st[Fe] ? `${pe}-opt-${Fe}` : void 0,
                    "aria-invalid": !!d,
                    "aria-describedby": d || i ? Z : void 0,
                    "aria-label": C,
                    "data-testid": H,
                    title: D,
                    disabled: T,
                    onClick: () => _e((G) => !G),
                    onKeyDown: Vt,
                    className: h(
                      "flex min-w-[28px] flex-1 items-center gap-1.5 truncate bg-transparent text-left focus-visible:outline-none",
                      c && ee.length > 0 ? "min-h-[20px]" : "w-full",
                      !c && (K ? "text-fg" : "text-fg-dim"),
                      c && ee.length === 0 && "text-fg-dim"
                    ),
                    children: c ? ee.length === 0 ? /* @__PURE__ */ e("span", { className: "truncate", children: x }) : /* @__PURE__ */ e("span", { className: "sr-only", children: "展开选项列表" }) : /* @__PURE__ */ n(ae, { children: [
                      (E ?? (K == null ? void 0 : K.icon)) && /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "inline-flex shrink-0 items-center text-fg-muted", children: E ?? (K == null ? void 0 : K.icon) }),
                      /* @__PURE__ */ e("span", { className: "truncate", children: (K == null ? void 0 : K.label) ?? x })
                    ] })
                  }
                )
              ] }),
              /* @__PURE__ */ n("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
                j && /* @__PURE__ */ e(lt, { size: 13, className: "animate-spin text-fg-muted" }),
                Qt && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": "清空选择",
                    onClick: (G) => {
                      G.stopPropagation(), c ? (v === void 0 && Me([]), b == null || b([], [])) : Kt(null, void 0);
                    },
                    className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(be, { size: 12 })
                  }
                ),
                /* @__PURE__ */ e(
                  ut,
                  {
                    size: 14,
                    "aria-hidden": "true",
                    onClick: () => !T && _e((G) => !G),
                    className: h(
                      "cursor-pointer text-fg-muted transition-transform duration-200 ease-out",
                      Ae && "rotate-180 text-brand"
                    )
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          We,
          {
            open: Ae,
            onClose: Oe,
            triggerRef: Te,
            floatingRef: Ze,
            placement: "bottom",
            align: A,
            matchWidth: !0,
            minWidth: F,
            estimatedHeight: 280,
            popoverMode: "auto",
            id: pe,
            role: "listbox",
            "aria-multiselectable": c || void 0,
            onKeyDown: Vt,
            className: "overflow-hidden rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            children: ({ maxHeight: G }) => /* @__PURE__ */ n(ae, { children: [
              M && /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-0.5 text-[10.5px] font-semibold text-fg-muted", children: M }),
              (f || N) && /* @__PURE__ */ n("div", { className: "mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-subtle px-2.5 py-1.5", children: [
                /* @__PURE__ */ e(Ht, { size: 13, "aria-hidden": "true", className: "shrink-0 text-fg-muted" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    ref: rt,
                    "aria-label": "搜索选项",
                    "aria-controls": pe,
                    "aria-activedescendant": Ae && Fe >= 0 && st[Fe] ? `${pe}-opt-${Fe}` : void 0,
                    value: Se,
                    onChange: (oe) => {
                      He(oe.target.value), me(0);
                    },
                    placeholder: N ? "搜索或输入新选项后回车..." : "搜索选项...",
                    className: "w-full min-w-0 border-0 bg-transparent text-xs text-fg outline-none placeholder:text-fg-dim"
                  }
                ),
                Se && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => He(""),
                    "aria-label": "清空搜索",
                    className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(be, { size: 12 })
                  }
                )
              ] }),
              /* @__PURE__ */ e(
                "div",
                {
                  className: "tk-scrollbar tk-menu-stagger overflow-y-auto overscroll-contain",
                  style: { maxHeight: Math.min(G - 16, 260) },
                  children: j ? /* @__PURE__ */ n("div", { className: "flex items-center justify-center gap-2 py-6 text-xs text-fg-muted", children: [
                    /* @__PURE__ */ e(lt, { size: 14, className: "animate-spin text-brand" }),
                    "加载选项中..."
                  ] }) : st.length === 0 && !Et ? /* @__PURE__ */ e("div", { className: "py-6 text-center text-xs text-fg-muted", children: B }) : /* @__PURE__ */ n(ae, { children: [
                    Qe.map((oe) => {
                      const xe = dt++;
                      return et(oe, xe);
                    }),
                    mt.map((oe, xe) => /* @__PURE__ */ n(
                      "div",
                      {
                        className: h(
                          xe > 0 || Qe.length > 0 ? "mt-1.5 border-t border-line pt-1.5" : ""
                        ),
                        children: [
                          /* @__PURE__ */ e("div", { className: "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fg-dim", children: oe.label }),
                          oe.options.map((tt) => {
                            const Ke = dt++;
                            return et(tt, Ke);
                          })
                        ]
                      },
                      xe
                    )),
                    Et && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        onClick: Pt,
                        className: "mt-1 flex w-full items-center gap-2 rounded-lg border border-dashed border-brand/40 bg-brand-soft/60 px-2.5 py-2 text-left text-xs font-semibold text-brand-text hover:bg-brand-soft dark:bg-brand/15",
                        children: [
                          /* @__PURE__ */ e(nt, { size: 13 }),
                          /* @__PURE__ */ n("span", { children: [
                            "创建并选中 “",
                            Se.trim(),
                            "”"
                          ] })
                        ]
                      }
                    )
                  ] })
                }
              ),
              y && /* @__PURE__ */ e("div", { className: "mt-1.5 border-t border-line pt-1.5", children: typeof y == "function" ? y(Oe) : y })
            ] })
          }
        )
      ]
    }
  );
}), Gl = ["#165DFF", "#0EA5E9", "#10B981", "#F59E0B", "#EC4899", "#18181B"], Yl = [
  { key: "canvas", label: "画布底色 Canvas", cssVar: "--tkui-canvas" },
  { key: "surface", label: "卡片表面 Surface", cssVar: "--tkui-surface" },
  { key: "subtle", label: "次级表面 Subtle", cssVar: "--tkui-subtle" },
  { key: "muted", label: "填充控件 Muted", cssVar: "--tkui-muted" },
  { key: "border", label: "分隔边框 Border", cssVar: "--tkui-border" },
  { key: "fg", label: "主文字 Foreground", cssVar: "--tkui-fg" }
];
function xr(t) {
  return t >= 7 ? { label: `${t}:1 · AAA`, tone: "success" } : t >= 4.5 ? { label: `${t}:1 · AA`, tone: "success" } : t >= 3 ? { label: `${t}:1 · AA大字`, tone: "warning" } : { label: `${t}:1 · 偏低`, tone: "danger" };
}
function Fd({
  value: t,
  onChange: r,
  onNotice: a,
  className: s,
  testId: i = "theme-editor"
}) {
  var Xe;
  const d = ve(), l = t ?? d.config, u = d.resolvedTheme, m = (S) => {
    var ee;
    const K = { ...l, ...S };
    r ? r(K) : (ee = d.setConfig) == null || ee.call(d, K);
  }, o = (S) => {
    var K;
    r ? r(S) : (K = d.setConfig) == null || K.call(d, S);
  }, [p, c] = $("colors"), [v, w] = $("workspace"), [b, g] = $(!1), [x, f] = $(!1), [k, N] = $("json"), [z, j] = $(!1), [M, y] = $(""), [T, O] = $(null), [I, E] = $(null), A = V(null), [F, B] = $(!1), [L, D] = $(!1), [C, H] = $(!0), [_, J] = $(68), [U, Q] = $("all"), te = le(() => {
    if (l.accentHex) return l.accentHex.toUpperCase();
    const S = ct[l.brandPreset] ?? ct.blue;
    return _n(S.brand);
  }, [l.accentHex, l.brandPreset]), [ne, re] = $(te);
  X(() => {
    re(te);
  }, [te]);
  const Z = (S) => {
    if (re(S), pn(S)) {
      const K = S.startsWith("#") ? S.toUpperCase() : `#${S.toUpperCase()}`;
      m({ accentHex: K });
    }
  }, pe = le(() => rn(l, "light"), [l]), Te = le(() => rn(l, "dark"), [l]), q = u === "dark" ? Te : pe, Ze = le(
    () => typeof l.customRadiusPx == "number" ? l.customRadiusPx : Number.parseInt(gt[l.radius].md, 10) || 0,
    [l.customRadiusPx, l.radius]
  ), rt = le(
    () => typeof l.customControlHeightPx == "number" ? l.customControlHeightPx : Number.parseInt(mn[l.density].controlMd, 10) || 32,
    [l.customControlHeightPx, l.density]
  ), Be = le(
    () => typeof l.customCardPaddingPx == "number" ? l.customCardPaddingPx : Number.parseInt(mn[l.density].padCard, 10) || 16,
    [l.customCardPaddingPx, l.density]
  ), Ae = Object.keys(Mt).find((S) => {
    const K = Mt[S].config;
    return !l.accentHex && !l.surfaceOverrides && l.customRadiusPx === void 0 && l.customControlHeightPx === void 0 && l.customCardPaddingPx === void 0 && !l.customFontFamily && K.brandPreset === l.brandPreset && K.surface === l.surface && K.radius === l.radius && K.density === l.density && K.borderStyle === l.borderStyle && K.elevation === l.elevation && K.font === l.font && K.motion === l.motion;
  }), _e = le(
    () => hr(q["--tkui-brand-fg"], q["--tkui-brand"]),
    [q]
  ), ye = le(
    () => hr(q["--tkui-brand-text"], q["--tkui-surface"]),
    [q]
  ), Ue = le(
    () => hr(q["--tkui-fg"], q["--tkui-canvas"]),
    [q]
  ), Ie = (S, K) => {
    const ee = l.surfaceOverrides ?? {}, ze = { ...ee[u] ?? {} };
    if (!K)
      delete ze[S];
    else if (Br(K))
      ze[S] = K.startsWith("#") ? K.toUpperCase() : `#${K.toUpperCase()}`;
    else
      return;
    const Ce = { ...ee };
    Object.keys(ze).length > 0 ? Ce[u] = ze : delete Ce[u], m({
      surfaceOverrides: Object.keys(Ce).length > 0 ? Ce : void 0
    });
  }, Me = !!(l.surfaceOverrides && (Object.keys(l.surfaceOverrides.light ?? {}).length > 0 || Object.keys(l.surfaceOverrides.dark ?? {}).length > 0)), Le = ((Xe = l.name) == null ? void 0 : Xe.trim()) || "tokeny-theme", Je = Pi(Le), Se = le(
    () => ({
      json: {
        filename: `${Je}.json`,
        mime: "application/json;charset=utf-8",
        language: "json",
        label: "JSON 配置文件",
        desc: "包含完整 ThemeConfig 与浅/深双主题令牌快照，可随时重新导入本编辑器继续微调。",
        content: Fi(l, { name: Le })
      },
      css: {
        filename: `${Je}.css`,
        mime: "text/css;charset=utf-8",
        language: "css",
        label: "CSS 变量样式表",
        desc: "零 JS 依赖，在全局样式中引入于 @tokeny/ui/styles.css 之后即可全站生效。",
        content: Ja(l, { name: Le })
      },
      ts: {
        filename: `${Je}.ts`,
        mime: "text/typescript;charset=utf-8",
        language: "ts",
        label: "TypeScript 模块",
        desc: "强类型 ThemeConfig 导出，直接传入 <ThemeProvider config={themeConfig} />。",
        content: Oi(l, { name: Le })
      }
    }),
    [l, Je, Le]
  ), He = (S) => {
    const K = Se[S];
    Zi(K.content, K.filename, K.mime), a == null || a(`已导出配置文件 ${K.filename}`, "success");
  }, Fe = async (S) => {
    const K = Se[S];
    await gn(K.content) && (E(S), window.setTimeout(() => E(null), 1600), a == null || a(`已复制 ${K.filename} 内容到剪贴板`, "success"));
  }, me = (S) => {
    const K = qi(S);
    if (!K.ok) {
      O(K.error);
      return;
    }
    o(K.config), O(null), j(!1), y(""), a == null || a(`已导入主题配置${K.name ? `「${K.name}」` : ""}`, "success");
  }, at = (S) => {
    var ze;
    const K = (ze = S.target.files) == null ? void 0 : ze[0];
    if (!K) return;
    const ee = new FileReader();
    ee.onload = () => {
      const Ce = typeof ee.result == "string" ? ee.result : "";
      me(Ce);
    }, ee.readAsText(K), S.target.value = "";
  }, Ne = "mb-2.5 flex items-center justify-between text-[13px] font-medium text-fg";
  return /* @__PURE__ */ n("div", { "data-slot": "theme-editor", "data-testid": i, className: h("space-y-6", s), children: [
    /* @__PURE__ */ e(
      "input",
      {
        ref: A,
        type: "file",
        accept: ".json,application/json",
        "aria-label": "上传主题 JSON 配置文件",
        onChange: at,
        className: "hidden"
      }
    ),
    /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5", children: [
      /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ n("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground",
              children: /* @__PURE__ */ e(vr, { size: 17 })
            }
          ),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ e("h1", { className: "text-[20px] font-semibold tracking-tight text-fg", children: "主题编辑器" }),
            /* @__PURE__ */ e("p", { className: "text-xs text-fg-muted", children: "实时配置色彩、圆角、控件高度、表面底色与字体，一键导出 JSON / CSS / TS 主题文件" })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "hidden h-7 w-px bg-line xl:block" }),
        /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e("label", { htmlFor: "tk-theme-name-input", className: "text-xs text-fg-muted", children: "主题名称" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: "tk-theme-name-input",
              "data-testid": "theme-editor-name",
              type: "text",
              value: l.name ?? "",
              onChange: (S) => m({ name: S.target.value || void 0 }),
              placeholder: "tokeny-theme",
              className: "h-tk-sm w-40 rounded-lg border border-transparent bg-muted px-2.5 text-xs font-medium text-fg outline-none transition-colors placeholder:text-fg-dim hover:bg-line/70 focus:border-brand focus:bg-surface"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "ghost",
            "data-testid": "theme-editor-reset",
            leadingIcon: /* @__PURE__ */ e(Nt, { size: 13 }),
            onClick: () => {
              o({ ...vt, mode: l.mode }), a == null || a("已恢复默认主题配置", "info");
            },
            children: "恢复默认"
          }
        ),
        /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "secondary",
            "data-testid": "theme-editor-import-btn",
            leadingIcon: /* @__PURE__ */ e(Bn, { size: 13 }),
            onClick: () => {
              O(null), j(!0);
            },
            children: "导入配置"
          }
        ),
        /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "primary",
            "data-testid": "theme-editor-export-btn",
            leadingIcon: /* @__PURE__ */ e($t, { size: 13 }),
            onClick: () => f(!0),
            children: "导出配置文件"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ n("div", { className: "grid grid-cols-1 items-start gap-6 lg:grid-cols-12", children: [
      /* @__PURE__ */ n("div", { className: "tk-surface flex flex-col overflow-hidden rounded-xl lg:sticky lg:top-[80px] lg:col-span-5 xl:col-span-4", children: [
        /* @__PURE__ */ e("div", { className: "border-b border-line p-3", children: /* @__PURE__ */ e(
          Ve,
          {
            size: "sm",
            block: !0,
            value: p,
            onValueChange: (S) => c(S),
            options: [
              { value: "colors", label: "色彩", icon: /* @__PURE__ */ e(vr, { size: 13 }), testId: "editor-tab-colors" },
              { value: "layout", label: "圆角间距", icon: /* @__PURE__ */ e(Aa, { size: 13 }), testId: "editor-tab-layout" },
              { value: "style", label: "排印质感", icon: /* @__PURE__ */ e(ws, { size: 13 }), testId: "editor-tab-style" },
              { value: "export", label: "导出文件", icon: /* @__PURE__ */ e($t, { size: 13 }), testId: "editor-tab-export" }
            ]
          }
        ) }),
        /* @__PURE__ */ n("div", { className: "max-h-[calc(100vh-195px)] space-y-5 overflow-y-auto p-4 tk-scrollbar", children: [
          p === "colors" && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "风格预设" }),
                /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-muted", children: "一键套用整套基调" })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-2", children: Object.keys(Mt).map((S) => {
                const K = Mt[S], ee = Ae === S, ze = ct[K.config.brandPreset ?? "blue"].brand, Ce = Tt[K.config.surface ?? "neutral"], Qe = u === "dark" ? Ce.dark : Ce.light, mt = gt[K.config.radius ?? "sm"].md;
                return /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    "data-testid": `editor-preset-${S}`,
                    "aria-pressed": ee,
                    onClick: () => m({
                      ...K.config,
                      surfaceOverrides: void 0,
                      customRadiusPx: void 0,
                      customControlHeightPx: void 0,
                      customCardPaddingPx: void 0,
                      customFontFamily: void 0
                    }),
                    className: h(
                      "flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      ee ? "border-brand bg-brand-soft/50 dark:bg-brand/15" : "border-transparent bg-subtle hover:bg-muted"
                    ),
                    children: [
                      /* @__PURE__ */ n("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ n("div", { className: "flex items-center gap-1 text-xs font-medium text-fg", children: [
                          /* @__PURE__ */ e("span", { className: "truncate", children: K.label }),
                          ee && /* @__PURE__ */ e(ge, { size: 11, className: "shrink-0 text-brand-text" })
                        ] }),
                        /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[10.5px] text-fg-muted", children: K.tagline })
                      ] }),
                      /* @__PURE__ */ n(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: {
                            backgroundColor: `rgb(${Qe.canvas})`,
                            borderColor: `rgb(${Qe.borderStrong})`,
                            borderRadius: mt
                          },
                          className: "flex h-7 w-9 shrink-0 items-center justify-center gap-0.5 border p-0.5",
                          children: [
                            /* @__PURE__ */ e(
                              "span",
                              {
                                style: { backgroundColor: `rgb(${ze})`, borderRadius: mt },
                                className: "h-3 w-3"
                              }
                            ),
                            /* @__PURE__ */ e(
                              "span",
                              {
                                style: { backgroundColor: `rgb(${Qe.surface})`, borderRadius: mt },
                                className: "h-3 w-3 border border-black/10"
                              }
                            )
                          ]
                        }
                      )
                    ]
                  },
                  S
                );
              }) })
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "明暗模式" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] uppercase text-fg-dim", children: l.mode })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.mode,
                  onValueChange: (S) => m({ mode: S }),
                  options: [
                    { value: "light", label: "浅色", icon: /* @__PURE__ */ e(Gn, { size: 13 }) },
                    { value: "dark", label: "深色", icon: /* @__PURE__ */ e(Yn, { size: 13 }) },
                    { value: "system", label: "跟随系统", icon: /* @__PURE__ */ e(ya, { size: 13 }) }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "品牌主题色" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-normal text-fg-muted", children: te })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5", children: Object.keys(ct).map((S) => {
                const K = ct[S], ee = !l.accentHex && l.brandPreset === S;
                return /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    "data-testid": `editor-brand-${S}`,
                    "aria-pressed": ee,
                    onClick: () => m({ brandPreset: S, accentHex: void 0 }),
                    className: h(
                      "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      ee ? "border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted"
                    ),
                    children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: { backgroundColor: `rgb(${K.brand})` },
                          className: "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white",
                          children: ee && /* @__PURE__ */ e(ge, { size: 9, strokeWidth: 3 })
                        }
                      ),
                      /* @__PURE__ */ e("span", { className: "truncate text-[11.5px] font-medium", children: K.label })
                    ]
                  },
                  S
                );
              }) }),
              /* @__PURE__ */ n("div", { className: "mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-subtle px-2.5 py-2", children: [
                /* @__PURE__ */ e("label", { className: "relative inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-line-strong", children: /* @__PURE__ */ e(
                  "input",
                  {
                    type: "color",
                    "aria-label": "选择自定义品牌色",
                    value: pn(ne) ? ne.startsWith("#") ? ne : `#${ne}` : "#165DFF",
                    onChange: (S) => Z(S.target.value),
                    className: "absolute inset-0 h-8 w-8 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
                  }
                ) }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    type: "text",
                    "data-testid": "editor-brand-hex",
                    "aria-label": "自定义 HEX 品牌色",
                    value: ne,
                    onChange: (S) => Z(S.target.value),
                    placeholder: "#165DFF",
                    className: "h-6 w-24 rounded-md border border-transparent bg-surface px-2 font-mono text-[11px] uppercase text-fg outline-none focus:border-brand"
                  }
                ),
                /* @__PURE__ */ e("div", { className: "flex items-center gap-1", children: Gl.map((S) => {
                  var K;
                  return /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": `自定义色 ${S}`,
                      onClick: () => Z(S),
                      style: { backgroundColor: S },
                      className: h(
                        "h-4 w-4 rounded-full border border-black/15 transition-transform hover:scale-110",
                        ((K = l.accentHex) == null ? void 0 : K.toUpperCase()) === S && "ring-2 ring-fg/50 ring-offset-1 ring-offset-surface"
                      )
                    },
                    S
                  );
                }) }),
                l.accentHex && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => m({ accentHex: void 0 }),
                    "aria-label": "清除自定义颜色",
                    className: "ml-auto inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(be, { size: 12 })
                  }
                )
              ] }),
              /* @__PURE__ */ n("div", { className: "mt-2 space-y-1.5 rounded-lg bg-subtle p-2.5", children: [
                /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-1", children: [
                  { label: "Soft", rgb: q["--tkui-brand-soft"] },
                  { label: "Hover", rgb: q["--tkui-brand-hover"] },
                  { label: "Brand", rgb: q["--tkui-brand"] },
                  { label: "Deep", rgb: q["--tkui-brand-deep"] },
                  { label: "Text", rgb: q["--tkui-brand-text"] }
                ].map((S) => /* @__PURE__ */ n("div", { className: "space-y-1 text-center", children: [
                  /* @__PURE__ */ e(
                    "div",
                    {
                      style: { backgroundColor: `rgb(${S.rgb})` },
                      className: "h-5 w-full rounded border border-black/10 dark:border-white/10"
                    }
                  ),
                  /* @__PURE__ */ e("div", { className: "text-[10px] text-fg-muted", children: S.label })
                ] }, S.label)) }),
                /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-1.5 pt-1 text-[11px] text-fg-muted", children: [
                  /* @__PURE__ */ e("span", { children: "按钮文字对比度" }),
                  /* @__PURE__ */ e(it, { size: "sm", tone: xr(_e).tone, children: xr(_e).label })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "中性表面色板" }),
                /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-muted", children: Tt[l.surface].label })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-1.5 sm:grid-cols-3", children: Object.keys(Tt).map((S) => {
                const K = Tt[S], ee = u === "dark" ? K.dark : K.light, ze = l.surface === S;
                return /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    "data-testid": `editor-surface-${S}`,
                    "aria-pressed": ze,
                    onClick: () => m({ surface: S }),
                    className: h(
                      "flex flex-col items-start gap-1.5 rounded-lg border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      ze ? "border-brand bg-brand-soft/50 dark:bg-brand/15" : "border-transparent bg-subtle hover:bg-muted"
                    ),
                    children: [
                      /* @__PURE__ */ n("div", { className: "flex w-full items-center gap-1", children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            style: { backgroundColor: `rgb(${ee.canvas})`, borderColor: `rgb(${ee.borderStrong})` },
                            className: "h-3.5 flex-1 rounded-sm border"
                          }
                        ),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            style: { backgroundColor: `rgb(${ee.surface})`, borderColor: `rgb(${ee.borderStrong})` },
                            className: "h-3.5 flex-1 rounded-sm border"
                          }
                        ),
                        /* @__PURE__ */ e(
                          "span",
                          {
                            style: { backgroundColor: `rgb(${ee.muted})`, borderColor: `rgb(${ee.borderStrong})` },
                            className: "h-3.5 flex-1 rounded-sm border"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e("span", { className: h("text-[11px] font-medium", ze ? "text-brand-text" : "text-fg-secondary"), children: K.label })
                    ]
                  },
                  S
                );
              }) }),
              /* @__PURE__ */ n("div", { className: "mt-2.5 rounded-lg bg-subtle", children: [
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    onClick: () => g((S) => !S),
                    className: "flex w-full items-center justify-between px-3 py-2 text-left text-xs font-medium text-fg-secondary transition-colors hover:text-fg",
                    children: [
                      /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ n("span", { children: [
                          "高级表面色微调（当前：",
                          u === "dark" ? "深色" : "浅色",
                          "）"
                        ] }),
                        Me && /* @__PURE__ */ e("span", { className: "h-1.5 w-1.5 rounded-full bg-brand" })
                      ] }),
                      /* @__PURE__ */ e(
                        ut,
                        {
                          size: 14,
                          className: h("transition-transform duration-150", b && "rotate-180")
                        }
                      )
                    ]
                  }
                ),
                b && /* @__PURE__ */ e("div", { className: "space-y-2 border-t border-line px-3 py-2.5", children: Yl.map((S) => {
                  var ze, Ce;
                  const K = (Ce = (ze = l.surfaceOverrides) == null ? void 0 : ze[u]) == null ? void 0 : Ce[S.key], ee = K ?? _n(q[S.cssVar]);
                  return /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ e("span", { className: "text-[11.5px] text-fg-secondary", children: S.label }),
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ e("label", { className: "relative inline-flex h-5 w-5 shrink-0 cursor-pointer overflow-hidden rounded border border-line-strong", children: /* @__PURE__ */ e(
                        "input",
                        {
                          type: "color",
                          "aria-label": S.label,
                          value: ee,
                          onChange: (Qe) => Ie(S.key, Qe.target.value),
                          className: "absolute inset-0 h-7 w-7 -translate-x-1 -translate-y-1 cursor-pointer border-0 bg-transparent p-0"
                        }
                      ) }),
                      /* @__PURE__ */ e("span", { className: "w-[62px] font-mono text-[11px] uppercase text-fg-muted", children: ee }),
                      K && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "aria-label": `重置 ${S.label}`,
                          onClick: () => Ie(S.key, void 0),
                          className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg",
                          children: /* @__PURE__ */ e(Nt, { size: 11 })
                        }
                      )
                    ] })
                  ] }, S.key);
                }) })
              ] })
            ] })
          ] }),
          p === "layout" && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "圆角阶梯" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-normal text-fg-muted", children: l.customRadiusPx !== void 0 ? `自定义 ${l.customRadiusPx}px` : `${gt[l.radius].label} · ${gt[l.radius].px}` })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-1.5", children: Object.keys(gt).map((S) => {
                const K = gt[S], ee = l.customRadiusPx === void 0 && l.radius === S;
                return /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    "data-testid": `editor-radius-${S}`,
                    "aria-pressed": ee,
                    onClick: () => m({ radius: S, customRadiusPx: void 0 }),
                    className: h(
                      "flex flex-col items-center gap-1.5 rounded-lg border px-1.5 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      ee ? "border-brand bg-brand-soft/50 text-brand-text dark:bg-brand/15" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted"
                    ),
                    children: [
                      /* @__PURE__ */ e(
                        "span",
                        {
                          "aria-hidden": "true",
                          style: { borderTopLeftRadius: K.md },
                          className: h(
                            "h-4 w-5 border-l-2 border-t-2",
                            ee ? "border-brand" : "border-fg-muted/70"
                          )
                        }
                      ),
                      /* @__PURE__ */ e("span", { className: "text-[10.5px] font-medium", children: K.px })
                    ]
                  },
                  S
                );
              }) }),
              /* @__PURE__ */ n("div", { className: "mt-3 rounded-lg bg-subtle p-3", children: [
                /* @__PURE__ */ n("div", { className: "mb-1 flex items-center justify-between", children: [
                  /* @__PURE__ */ e("span", { className: "text-xs text-fg-secondary", children: "精细圆角微调（基准控件）" }),
                  l.customRadiusPx !== void 0 && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => m({ customRadiusPx: void 0 }),
                      className: "text-[11px] text-brand-text hover:underline",
                      children: "还原预设"
                    }
                  )
                ] }),
                /* @__PURE__ */ e(
                  on,
                  {
                    value: Ze,
                    min: 0,
                    max: 16,
                    step: 1,
                    unit: "px",
                    onChange: (S) => m({ customRadiusPx: S })
                  }
                ),
                /* @__PURE__ */ n("div", { className: "mt-2 flex items-center justify-between font-mono text-[10.5px] text-fg-dim", children: [
                  /* @__PURE__ */ n("span", { children: [
                    "xs ",
                    q["--tkui-radius-xs"]
                  ] }),
                  /* @__PURE__ */ n("span", { children: [
                    "md ",
                    q["--tkui-radius-md"]
                  ] }),
                  /* @__PURE__ */ n("span", { children: [
                    "lg ",
                    q["--tkui-radius-lg"]
                  ] }),
                  /* @__PURE__ */ n("span", { children: [
                    "xl ",
                    q["--tkui-radius-xl"]
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "边距密度" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-normal text-fg-muted", children: mn[l.density].label })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.density,
                  onValueChange: (S) => m({
                    density: S,
                    customControlHeightPx: void 0,
                    customCardPaddingPx: void 0
                  }),
                  options: [
                    { value: "compact", label: "紧凑", testId: "editor-density-compact" },
                    { value: "comfortable", label: "标准", testId: "editor-density-comfortable" },
                    { value: "spacious", label: "宽松", testId: "editor-density-spacious" }
                  ]
                }
              ),
              /* @__PURE__ */ n("div", { className: "mt-3 space-y-3 rounded-lg bg-subtle p-3", children: [
                /* @__PURE__ */ n("div", { children: [
                  /* @__PURE__ */ n("div", { className: "mb-1 flex items-center justify-between", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs text-fg-secondary", children: "标准控件高度（MD）" }),
                    /* @__PURE__ */ n("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ n("span", { className: "font-mono text-[11px] text-fg-muted", children: [
                        q["--tkui-control-h-sm"],
                        " / ",
                        q["--tkui-control-h-md"],
                        " / ",
                        q["--tkui-control-h-lg"]
                      ] }),
                      l.customControlHeightPx !== void 0 && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => m({ customControlHeightPx: void 0 }),
                          className: "text-[11px] text-brand-text hover:underline",
                          children: "还原"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ e(
                    on,
                    {
                      value: rt,
                      min: 26,
                      max: 42,
                      step: 1,
                      unit: "px",
                      onChange: (S) => m({ customControlHeightPx: S })
                    }
                  )
                ] }),
                /* @__PURE__ */ n("div", { className: "border-t border-line pt-3", children: [
                  /* @__PURE__ */ n("div", { className: "mb-1 flex items-center justify-between", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs text-fg-secondary", children: "卡片内边距（Card Padding）" }),
                    /* @__PURE__ */ n("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-fg-muted", children: q["--tkui-pad-card"] }),
                      l.customCardPaddingPx !== void 0 && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => m({ customCardPaddingPx: void 0 }),
                          className: "text-[11px] text-brand-text hover:underline",
                          children: "还原"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ e(
                    on,
                    {
                      value: Be,
                      min: 8,
                      max: 28,
                      step: 2,
                      unit: "px",
                      onChange: (S) => m({ customCardPaddingPx: S })
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "全局控件默认尺寸" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] uppercase text-fg-muted", children: l.size })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.size,
                  onValueChange: (S) => m({ size: S }),
                  options: [
                    { value: "sm", label: `SM (${q["--tkui-control-h-sm"]})` },
                    { value: "md", label: `MD (${q["--tkui-control-h-md"]})` },
                    { value: "lg", label: `LG (${q["--tkui-control-h-lg"]})` }
                  ]
                }
              )
            ] })
          ] }),
          p === "style" && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "边框清晰度" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-fg-muted", children: l.borderStyle })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.borderStyle,
                  onValueChange: (S) => m({ borderStyle: S }),
                  options: [
                    { value: "subtle", label: "柔和" },
                    { value: "default", label: "标准" },
                    { value: "strong", label: "高对比" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "卡片表面质感" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-fg-muted", children: l.elevation })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.elevation,
                  onValueChange: (S) => m({ elevation: S }),
                  options: [
                    { value: "flat", label: "纯扁平" },
                    { value: "soft", label: "轻柔阴影" }
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "字体栈" }),
                /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-muted", children: l.customFontFamily ? "自定义" : Zn[l.font].label })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.font,
                  onValueChange: (S) => m({ font: S, customFontFamily: void 0 }),
                  options: [
                    { value: "sans", label: "精工无衬线" },
                    { value: "system", label: "系统原生" },
                    { value: "mono", label: "工程等宽" }
                  ]
                }
              ),
              /* @__PURE__ */ e("div", { className: "mt-2.5", children: /* @__PURE__ */ e(
                ln,
                {
                  size: "sm",
                  label: "自定义 CSS font-family（可选）",
                  placeholder: '如 "PingFang SC", "Inter", sans-serif',
                  value: l.customFontFamily ?? "",
                  clearable: !0,
                  onChange: (S) => m({ customFontFamily: S.target.value || void 0 })
                }
              ) })
            ] }),
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("div", { className: Ne, children: [
                /* @__PURE__ */ e("span", { children: "动效节奏" }),
                /* @__PURE__ */ e("span", { className: "font-mono text-[11px] text-fg-muted", children: l.motion })
              ] }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: l.motion,
                  onValueChange: (S) => m({ motion: S }),
                  options: [
                    { value: "default", label: "标准" },
                    { value: "snappy", label: "极速" },
                    { value: "reduced", label: "关闭动效" }
                  ]
                }
              )
            ] })
          ] }),
          p === "export" && /* @__PURE__ */ n("div", { className: "space-y-3", children: [
            /* @__PURE__ */ n("div", { className: "rounded-lg bg-subtle p-3", children: [
              /* @__PURE__ */ e("div", { className: "text-xs font-medium text-fg", children: "导出文件命名" }),
              /* @__PURE__ */ n("p", { className: "mt-1 text-[11.5px] text-fg-muted", children: [
                "修改顶部「主题名称」即可自动同步文件名，当前将导出为",
                " ",
                /* @__PURE__ */ n("code", { className: "rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-brand-text", children: [
                  Je,
                  ".*"
                ] })
              ] })
            ] }),
            [
              { key: "json", icon: /* @__PURE__ */ e(ks, { size: 16, className: "text-brand-text" }) },
              { key: "css", icon: /* @__PURE__ */ e(Ns, { size: 16, className: "text-brand-text" }) },
              { key: "ts", icon: /* @__PURE__ */ e(zs, { size: 16, className: "text-brand-text" }) }
            ].map(({ key: S, icon: K }) => {
              const ee = Se[S];
              return /* @__PURE__ */ n(
                "div",
                {
                  className: "rounded-lg border border-line bg-surface p-3 space-y-2.5",
                  children: [
                    /* @__PURE__ */ n("div", { className: "flex items-start gap-2.5", children: [
                      /* @__PURE__ */ e("span", { className: "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-soft/70 dark:bg-brand/15", children: K }),
                      /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                          /* @__PURE__ */ e("span", { className: "text-[13px] font-medium text-fg", children: ee.label }),
                          /* @__PURE__ */ e("code", { className: "truncate font-mono text-[10.5px] text-fg-dim", children: ee.filename })
                        ] }),
                        /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11.5px] leading-relaxed text-fg-muted", children: ee.desc })
                      ] })
                    ] }),
                    /* @__PURE__ */ n("div", { className: "flex items-center justify-end gap-2", children: [
                      /* @__PURE__ */ e(
                        Y,
                        {
                          size: "sm",
                          variant: "ghost",
                          leadingIcon: I === S ? /* @__PURE__ */ e(ge, { size: 13, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 13 }),
                          onClick: () => void Fe(S),
                          children: I === S ? "已复制" : "复制"
                        }
                      ),
                      /* @__PURE__ */ n(
                        Y,
                        {
                          size: "sm",
                          variant: "secondary",
                          "data-testid": `editor-download-${S}`,
                          leadingIcon: /* @__PURE__ */ e($t, { size: 13 }),
                          onClick: () => He(S),
                          children: [
                            "下载 ",
                            S.toUpperCase()
                          ]
                        }
                      )
                    ] })
                  ]
                },
                S
              );
            }),
            /* @__PURE__ */ e("div", { className: "border-t border-line pt-3", children: /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ n("div", { children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-medium text-fg", children: "从配置文件恢复" }),
                /* @__PURE__ */ e("div", { className: "text-[11px] text-fg-muted", children: "支持上传已导出的 `.json` 文件或粘贴配置" })
              ] }),
              /* @__PURE__ */ e(
                Y,
                {
                  size: "sm",
                  variant: "secondary",
                  leadingIcon: /* @__PURE__ */ e(Bn, { size: 13 }),
                  onClick: () => {
                    var S;
                    return (S = A.current) == null ? void 0 : S.click();
                  },
                  children: "选择 JSON"
                }
              )
            ] }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ n("div", { className: "space-y-4 lg:col-span-7 xl:col-span-8", children: [
        /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ e(
            Ve,
            {
              size: "sm",
              value: v,
              onValueChange: (S) => w(S),
              options: [
                { value: "workspace", label: "综合工作台预览", testId: "preview-scene-workspace" },
                { value: "forms", label: "表单与浮层预览", testId: "preview-scene-forms" },
                { value: "tokens", label: "色阶与令牌预览", testId: "preview-scene-tokens" }
              ]
            }
          ),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2 text-xs text-fg-muted", children: [
            /* @__PURE__ */ n("span", { className: "hidden rounded-md bg-subtle px-2 py-1 font-mono text-[11px] sm:inline-block", children: [
              Tt[l.surface].label,
              " · R ",
              q["--tkui-radius-md"],
              " · H ",
              q["--tkui-control-h-md"]
            ] }),
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "secondary",
                leadingIcon: u === "dark" ? /* @__PURE__ */ e(Gn, { size: 13 }) : /* @__PURE__ */ e(Yn, { size: 13 }),
                onClick: () => m({ mode: u === "dark" ? "light" : "dark" }),
                children: u === "dark" ? "切浅色" : "切深色"
              }
            )
          ] })
        ] }),
        v === "workspace" && /* @__PURE__ */ n("div", { className: "space-y-4", children: [
          /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-3.5 sm:grid-cols-3", children: [
            /* @__PURE__ */ e(
              Wn,
              {
                label: "本周需求交付",
                value: "94.6",
                suffix: "%",
                delta: "+5.2% 较上周",
                sparkline: [82, 85, 88, 90, 92, 94.6]
              }
            ),
            /* @__PURE__ */ e(
              Wn,
              {
                label: "AI 协同生成",
                value: "1,284",
                delta: "+18.4% 本月",
                sparkline: [620, 740, 890, 960, 1120, 1284]
              }
            ),
            /* @__PURE__ */ e(
              Wn,
              {
                label: "控件规格实时映射",
                value: q["--tkui-control-h-md"],
                delta: `圆角 ${q["--tkui-radius-md"]} · 内边距 ${q["--tkui-pad-card"]}`,
                deltaTone: "neutral"
              }
            )
          ] }),
          /* @__PURE__ */ n(Cr, { children: [
            /* @__PURE__ */ n(Sr, { children: [
              /* @__PURE__ */ n("div", { children: [
                /* @__PURE__ */ e(jr, { children: "产品迭代看板预览" }),
                /* @__PURE__ */ e(Tr, { children: "所有按钮、无边框输入框、标签、进度条与数据表格均实时响应左侧配置。" })
              ] }),
              /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", leadingIcon: /* @__PURE__ */ e(qn, { size: 13 }), children: "筛选视图" }),
                /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", leadingIcon: /* @__PURE__ */ e(nt, { size: 13 }), children: "新建任务" })
              ] })
            ] }),
            /* @__PURE__ */ n(Ar, { className: "space-y-4", children: [
              /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-2.5 sm:grid-cols-12", children: [
                /* @__PURE__ */ e("div", { className: "sm:col-span-5", children: /* @__PURE__ */ e(
                  ln,
                  {
                    leadingIcon: /* @__PURE__ */ e(Ht, { size: 14 }),
                    placeholder: "搜索任务、负责人或标签...",
                    clearable: !0
                  }
                ) }),
                /* @__PURE__ */ e("div", { className: "sm:col-span-4", children: /* @__PURE__ */ e(
                  Xt,
                  {
                    defaultValue: "active",
                    options: [
                      { value: "active", label: "进行中（默认）" },
                      { value: "review", label: "待验收评审" },
                      { value: "done", label: "已归档完成" }
                    ]
                  }
                ) }),
                /* @__PURE__ */ e("div", { className: "sm:col-span-3", children: /* @__PURE__ */ e(
                  Ve,
                  {
                    block: !0,
                    value: U,
                    onValueChange: Q,
                    options: [
                      { value: "all", label: "全部" },
                      { value: "mine", label: "指派给我" }
                    ]
                  }
                ) })
              ] }),
              /* @__PURE__ */ e("div", { className: "overflow-x-auto rounded-lg border border-line", children: /* @__PURE__ */ n("table", { className: "w-full min-w-[460px] border-collapse text-left text-[13px]", children: [
                /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ n("tr", { className: "border-b border-line bg-subtle text-xs font-medium text-fg-muted", children: [
                  /* @__PURE__ */ e("th", { className: "px-3.5 py-2.5", children: "工作项" }),
                  /* @__PURE__ */ e("th", { className: "px-3.5 py-2.5", children: "负责人" }),
                  /* @__PURE__ */ e("th", { className: "px-3.5 py-2.5", children: "状态" }),
                  /* @__PURE__ */ e("th", { className: "px-3.5 py-2.5 text-right", children: "进度" })
                ] }) }),
                /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: [
                  { title: "主题系统 JSON / CSS / TS 多格式导出", owner: "林澈", status: "进行中", tone: "brand", pct: 86 },
                  { title: "纯中性双主题色彩与对比度校验", owner: "陈默", status: "已完成", tone: "success", pct: 100 },
                  { title: "多端自适应导航与容器抽屉回归", owner: "苏晚", status: "评审中", tone: "warning", pct: 64 }
                ].map((S) => /* @__PURE__ */ n("tr", { className: "transition-colors hover:bg-subtle/60", children: [
                  /* @__PURE__ */ e("td", { className: "px-3.5 py-2.5 font-medium text-fg", children: S.title }),
                  /* @__PURE__ */ e("td", { className: "px-3.5 py-2.5", children: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2 text-fg-secondary", children: [
                    /* @__PURE__ */ e(yn, { name: S.owner, size: "sm" }),
                    /* @__PURE__ */ e("span", { children: S.owner })
                  ] }) }),
                  /* @__PURE__ */ e("td", { className: "px-3.5 py-2.5", children: /* @__PURE__ */ e(it, { size: "sm", tone: S.tone, dot: !0, children: S.status }) }),
                  /* @__PURE__ */ e("td", { className: "px-3.5 py-2.5 text-right", children: /* @__PURE__ */ n("div", { className: "ml-auto flex w-28 items-center gap-2", children: [
                    /* @__PURE__ */ e(Qn, { value: S.pct, tone: S.tone, className: "flex-1" }),
                    /* @__PURE__ */ n("span", { className: "w-8 font-mono text-[11px] tabular-nums text-fg-muted", children: [
                      S.pct,
                      "%"
                    ] })
                  ] }) })
                ] }, S.title)) })
              ] }) }),
              /* @__PURE__ */ n("div", { className: "space-y-3 border-t border-line pt-4", children: [
                /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ e(Y, { variant: "primary", leadingIcon: /* @__PURE__ */ e(Ye, { size: 14 }), children: "主按钮" }),
                  /* @__PURE__ */ e(Y, { variant: "secondary", children: "次按钮" }),
                  /* @__PURE__ */ e(Y, { variant: "outline", children: "线框按钮" }),
                  /* @__PURE__ */ e(Y, { variant: "soft", children: "柔和强调" }),
                  /* @__PURE__ */ e(Y, { variant: "ghost", children: "幽灵按钮" }),
                  /* @__PURE__ */ e(Y, { variant: "danger", leadingIcon: /* @__PURE__ */ e(Sn, { size: 14 }), children: "危险操作" }),
                  /* @__PURE__ */ n(dl, { children: [
                    /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", children: "日" }),
                    /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", children: "周" }),
                    /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", children: "月" })
                  ] }),
                  /* @__PURE__ */ e(At, { label: "更多设置", variant: "secondary", size: "sm", children: /* @__PURE__ */ e(qn, { size: 14 }) })
                ] }),
                /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ e(it, { tone: "brand", dot: !0, children: "品牌态" }),
                  /* @__PURE__ */ e(it, { tone: "success", dot: !0, children: "正常" }),
                  /* @__PURE__ */ e(it, { tone: "warning", dot: !0, children: "待处理" }),
                  /* @__PURE__ */ e(it, { tone: "danger", dot: !0, children: "告警" }),
                  /* @__PURE__ */ e(aa, { tone: "brand", children: "Design Token" }),
                  /* @__PURE__ */ e(aa, { tone: "neutral", children: "Enterprise Flat" })
                ] })
              ] }),
              /* @__PURE__ */ e(
                Er,
                {
                  tone: "brand",
                  title: "所见即所得：当前主题已同步应用于全站与导出文件",
                  description: "满意后点击右上角「导出配置文件」，即可下载 .json / .css / .ts 并直接引入你的业务项目。"
                }
              )
            ] })
          ] })
        ] }),
        v === "forms" && /* @__PURE__ */ e("div", { className: "space-y-4", children: /* @__PURE__ */ n(Cr, { children: [
          /* @__PURE__ */ n(Sr, { children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ e(jr, { children: "表单录入与交互浮层预览" }),
              /* @__PURE__ */ e(Tr, { children: "测试输入框聚焦态、选择器、日期选择器、开关与滑块在当前主题下的手感和比例。" })
            ] }),
            /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", onClick: () => D(!0), children: "预览 Drawer" }),
              /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: () => B(!0), children: "预览 Dialog" })
            ] })
          ] }),
          /* @__PURE__ */ n(Ar, { className: "space-y-4", children: [
            /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2", children: [
              /* @__PURE__ */ e(ln, { label: "项目名称", defaultValue: "Tokeny 品牌视觉系统", clearable: !0 }),
              /* @__PURE__ */ e(
                Xt,
                {
                  label: "部署环境",
                  defaultValue: "prod",
                  options: [
                    { value: "prod", label: "生产集群（Production）" },
                    { value: "staging", label: "预发灰度（Staging）" },
                    { value: "dev", label: "本地研发（Development）" }
                  ]
                }
              ),
              /* @__PURE__ */ e(Dl, { label: "目标上线日期", defaultValue: "2026-12-24" }),
              /* @__PURE__ */ e(Hl, { label: "并发限流配额", defaultValue: 120, min: 10, max: 1e3, step: 10, suffix: "QPS" })
            ] }),
            /* @__PURE__ */ e(
              la,
              {
                label: "发布说明",
                rows: 3,
                defaultValue: "应用最新自定义主题配置，统一圆角阶梯与深浅双主题表面对比度。"
              }
            ),
            /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-4 rounded-lg bg-subtle p-3.5 sm:grid-cols-2", children: [
              /* @__PURE__ */ n("div", { className: "space-y-2.5", children: [
                /* @__PURE__ */ e(
                  Ll,
                  {
                    checked: C,
                    onChange: H,
                    label: "自动同步深浅色主题至顶层浮层"
                  }
                ),
                /* @__PURE__ */ e(qt, { defaultChecked: !0, label: "导出时附带双主题 CSS Variables 快照" })
              ] }),
              /* @__PURE__ */ e(
                on,
                {
                  label: "灰度发布流量比例",
                  value: _,
                  min: 0,
                  max: 100,
                  unit: "%",
                  onChange: J
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ n(as, { children: [
            /* @__PURE__ */ e(Y, { variant: "ghost", children: "重置表单" }),
            /* @__PURE__ */ e(Y, { variant: "secondary", onClick: () => B(!0), children: "预览弹窗确认" }),
            /* @__PURE__ */ e(Y, { variant: "primary", onClick: () => f(!0), children: "导出当前主题" })
          ] })
        ] }) }),
        v === "tokens" && /* @__PURE__ */ n("div", { className: "space-y-4", children: [
          /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [
            { name: "bg-brand", varKey: "--tkui-brand", cls: "bg-brand text-brand-foreground" },
            { name: "bg-brand-soft", varKey: "--tkui-brand-soft", cls: "bg-brand-soft text-brand-text" },
            { name: "text-brand-text", varKey: "--tkui-brand-text", cls: "bg-surface border border-line text-brand-text" },
            { name: "bg-canvas", varKey: "--tkui-canvas", cls: "bg-canvas text-fg border border-line" },
            { name: "bg-surface", varKey: "--tkui-surface", cls: "bg-surface text-fg border border-line" },
            { name: "bg-muted", varKey: "--tkui-muted", cls: "bg-muted text-fg border border-line" }
          ].map((S) => /* @__PURE__ */ n("div", { className: "overflow-hidden rounded-lg border border-line bg-surface", children: [
            /* @__PURE__ */ n("div", { className: `flex h-14 items-end justify-between p-2.5 font-mono text-[11px] font-medium ${S.cls}`, children: [
              /* @__PURE__ */ e("span", { children: S.name }),
              /* @__PURE__ */ e("span", { className: "opacity-85", children: _n(q[S.varKey]) })
            ] }),
            /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 px-2.5 py-1.5 font-mono text-[10.5px] text-fg-muted", children: [
              /* @__PURE__ */ e("span", { className: "truncate", children: S.varKey }),
              /* @__PURE__ */ e("span", { className: "shrink-0 whitespace-nowrap", children: q[S.varKey] })
            ] })
          ] }, S.name)) }),
          /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
            /* @__PURE__ */ n("div", { className: "tk-surface rounded-lg p-tk-card space-y-2.5", children: [
              /* @__PURE__ */ e("div", { className: "text-[13px] font-medium text-fg", children: "WCAG 2.1 可读性实时校验" }),
              [
                { label: "主按钮前景色 / 品牌底色", ratio: _e },
                { label: "品牌文字 / 卡片表面", ratio: ye },
                { label: "正文主文字 / 画布底色", ratio: Ue }
              ].map((S) => {
                const K = xr(S.ratio);
                return /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 text-xs", children: [
                  /* @__PURE__ */ e("span", { className: "text-fg-secondary", children: S.label }),
                  /* @__PURE__ */ e(it, { size: "sm", tone: K.tone, children: K.label })
                ] }, S.label);
              })
            ] }),
            /* @__PURE__ */ n("div", { className: "tk-surface rounded-lg p-tk-card space-y-2.5", children: [
              /* @__PURE__ */ e("div", { className: "text-[13px] font-medium text-fg", children: "当前控件高度阶梯" }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-3 items-end gap-2.5 pt-1", children: [
                { label: "SM", px: q["--tkui-control-h-sm"], cls: "h-tk-sm" },
                { label: "MD", px: q["--tkui-control-h-md"], cls: "h-tk-md" },
                { label: "LG", px: q["--tkui-control-h-lg"], cls: "h-tk-lg" }
              ].map((S) => /* @__PURE__ */ n(
                "div",
                {
                  className: h(
                    "flex items-center justify-center whitespace-nowrap rounded-lg bg-brand px-2 font-mono text-[11px] font-medium text-brand-foreground",
                    S.cls
                  ),
                  children: [
                    S.label,
                    " · ",
                    S.px
                  ]
                },
                S.label
              )) })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "space-y-2.5", children: [
            /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  value: k,
                  onValueChange: (S) => N(S),
                  options: [
                    { value: "json", label: "JSON 配置" },
                    { value: "css", label: "CSS 变量" },
                    { value: "ts", label: "TS 模块" }
                  ]
                }
              ),
              /* @__PURE__ */ n(
                Y,
                {
                  size: "sm",
                  variant: "secondary",
                  leadingIcon: /* @__PURE__ */ e($t, { size: 13 }),
                  onClick: () => He(k),
                  children: [
                    "下载 ",
                    Se[k].filename
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e(
              Kl,
              {
                code: Se[k].content,
                language: Se[k].language,
                filename: Se[k].filename
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(
      Jt,
      {
        open: x,
        onOpenChange: f,
        size: "lg",
        testId: "theme-export-dialog",
        title: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ e($t, { size: 16, className: "text-brand-text" }),
          /* @__PURE__ */ e("span", { children: "导出主题配置文件" })
        ] }),
        description: "支持导出为 JSON（可重新导入编辑）、CSS 变量样式表或强类型 TypeScript 配置文件。",
        footer: /* @__PURE__ */ n("div", { className: "flex w-full flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ n("span", { className: "font-mono text-xs text-fg-muted", children: [
            "目标文件：",
            Se[k].filename
          ] }),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "secondary",
                leadingIcon: I === k ? /* @__PURE__ */ e(ge, { size: 13, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 13 }),
                onClick: () => void Fe(k),
                children: I === k ? "已复制代码" : "复制内容"
              }
            ),
            /* @__PURE__ */ n(
              Y,
              {
                size: "sm",
                variant: "primary",
                "data-testid": "theme-export-confirm-download",
                leadingIcon: /* @__PURE__ */ e($t, { size: 13 }),
                onClick: () => He(k),
                children: [
                  "下载 ",
                  Se[k].filename
                ]
              }
            )
          ] })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "space-y-4", children: [
          /* @__PURE__ */ n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-12", children: [
            /* @__PURE__ */ e("div", { className: "sm:col-span-5", children: /* @__PURE__ */ e(
              ln,
              {
                size: "sm",
                label: "主题名称（决定导出文件名）",
                value: l.name ?? "",
                onChange: (S) => m({ name: S.target.value || void 0 }),
                placeholder: "tokeny-theme"
              }
            ) }),
            /* @__PURE__ */ n("div", { className: "sm:col-span-7 flex flex-col justify-end", children: [
              /* @__PURE__ */ e("div", { className: "mb-1.5 text-[13px] text-fg-secondary", children: "导出格式" }),
              /* @__PURE__ */ e(
                Ve,
                {
                  size: "sm",
                  block: !0,
                  value: k,
                  onValueChange: (S) => N(S),
                  options: [
                    { value: "json", label: "JSON 配置 (.json)", testId: "export-fmt-json" },
                    { value: "css", label: "CSS 变量 (.css)", testId: "export-fmt-css" },
                    { value: "ts", label: "TS 模块 (.ts)", testId: "export-fmt-ts" }
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e("p", { className: "text-xs text-fg-muted", children: Se[k].desc }),
          /* @__PURE__ */ e("div", { className: "max-h-[340px] overflow-auto rounded-lg border border-line bg-subtle p-3.5 font-mono text-[11.5px] leading-relaxed text-fg-secondary tk-scrollbar", children: /* @__PURE__ */ e("pre", { children: /* @__PURE__ */ e("code", { children: Se[k].content }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ e(
      Jt,
      {
        open: z,
        onOpenChange: j,
        size: "md",
        testId: "theme-import-dialog",
        title: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ e(Bn, { size: 16, className: "text-brand-text" }),
          /* @__PURE__ */ e("span", { children: "导入主题配置文件" })
        ] }),
        description: "上传通过主题编辑器导出的 .json 文件，或直接粘贴 ThemeConfig JSON 内容。",
        footer: /* @__PURE__ */ n("div", { className: "flex w-full items-center justify-between gap-2", children: [
          /* @__PURE__ */ e(
            Y,
            {
              size: "sm",
              variant: "secondary",
              leadingIcon: /* @__PURE__ */ e(Bn, { size: 13 }),
              onClick: () => {
                var S;
                return (S = A.current) == null ? void 0 : S.click();
              },
              children: "选择本地 .json 文件"
            }
          ),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Y, { size: "sm", variant: "ghost", onClick: () => j(!1), children: "取消" }),
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "primary",
                "data-testid": "theme-import-apply",
                disabled: !M.trim(),
                onClick: () => me(M),
                children: "解析并应用"
              }
            )
          ] })
        ] }),
        children: /* @__PURE__ */ e("div", { className: "space-y-3", children: /* @__PURE__ */ e(
          la,
          {
            label: "粘贴 JSON 配置",
            rows: 8,
            placeholder: `{
  "name": "my-theme",
  "config": { "brandPreset": "blue", "radius": "sm" }
}`,
            value: M,
            onChange: (S) => {
              y(S.target.value), T && O(null);
            },
            error: T ?? void 0
          }
        ) })
      }
    ),
    /* @__PURE__ */ e(
      Jt,
      {
        open: F,
        onOpenChange: B,
        title: "弹窗样式预览",
        description: "原生 Top-Layer <dialog> 会自动继承你在主题编辑器中配置的底色、圆角与主色。",
        footer: /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(Y, { variant: "secondary", onClick: () => B(!1), children: "关闭" }),
          /* @__PURE__ */ e(Y, { variant: "primary", onClick: () => B(!1), children: "确认效果" })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "space-y-3", children: [
          /* @__PURE__ */ e(ln, { label: "示例输入框", defaultValue: "圆角与聚焦色实时同步" }),
          /* @__PURE__ */ e(
            Er,
            {
              tone: "success",
              title: "顶层弹窗令牌已对齐",
              description: `当前圆角 ${q["--tkui-radius-lg"]}，表面色 ${_n(q["--tkui-surface"])}`
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ e(
      or,
      {
        open: L,
        onOpenChange: D,
        side: "right",
        size: "sm",
        title: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ e(Ea, { size: 15, className: "text-brand-text" }),
          /* @__PURE__ */ e("span", { children: "侧滑抽屉样式预览" })
        ] }),
        description: "检查侧滑抽屉在当前主题下的表面对比与内边距节奏。",
        footer: /* @__PURE__ */ n("div", { className: "flex w-full justify-end gap-2", children: [
          /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", onClick: () => D(!1), children: "关闭" }),
          /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: () => D(!1), children: "应用" })
        ] }),
        children: /* @__PURE__ */ n("div", { className: "space-y-3.5", children: [
          /* @__PURE__ */ e(ln, { label: "配置项名称", defaultValue: "全局侧滑抽屉" }),
          /* @__PURE__ */ e(
            Xt,
            {
              label: "对齐方式",
              defaultValue: "right",
              options: [
                { value: "right", label: "右侧滑出" },
                { value: "left", label: "左侧滑出" }
              ]
            }
          ),
          /* @__PURE__ */ e(Qn, { label: "当前对比度达标率", value: 100, tone: "success" })
        ] })
      }
    )
  ] });
}
const ql = [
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
], Zl = {
  sm: "h-tk-sm px-2.5 text-xs rounded-lg",
  md: "h-tk-md px-3 text-[13px] rounded-lg",
  lg: "h-tk-lg px-3.5 text-sm rounded-lg"
};
function Od({
  label: t,
  value: r,
  defaultValue: a = "#4F46E5",
  onChange: s,
  swatches: i = ql,
  showInput: d = !0,
  size: l,
  disabled: u = !1,
  hint: m,
  error: o,
  className: p
}) {
  const c = ve(), v = l ?? c.size, w = ke(), [b, g] = $(a), x = (r ?? b).toUpperCase(), [f, k] = $(x), [N, z] = $(!1), j = V(null);
  X(() => {
    k(x);
  }, [x]);
  const M = (y) => {
    const T = y.startsWith("#") ? y.toUpperCase() : `#${y.toUpperCase()}`;
    if (!/^#[0-9A-F]{6}$/.test(T)) {
      k(x);
      return;
    }
    r === void 0 && g(T), k(T), s == null || s(T);
  };
  return /* @__PURE__ */ n(Ut, { label: t, htmlFor: w, hint: m, error: o, className: p, children: [
    /* @__PURE__ */ n(
      "button",
      {
        ref: j,
        id: w,
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": N,
        disabled: u,
        onClick: () => z((y) => !y),
        className: h(
          "inline-flex w-full min-w-[144px] items-center justify-between gap-2.5 border transition-colors duration-150",
          Zl[v],
          N ? "border-brand bg-surface" : o ? "border-transparent bg-red-500/[0.08] hover:bg-red-500/[0.12] dark:bg-red-500/[0.12]" : "border-transparent bg-muted hover:bg-line/70",
          u && "cursor-not-allowed opacity-55"
        ),
        children: [
          /* @__PURE__ */ n("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "tk-color-swatch h-4 w-4 shrink-0 rounded-[5px] border border-black/15 shadow-inner dark:border-white/20",
                style: { backgroundColor: x }
              }
            ),
            /* @__PURE__ */ e("span", { className: "font-mono font-semibold tabular-nums text-fg", children: x })
          ] }),
          /* @__PURE__ */ e(Cs, { size: 13, className: "text-fg-muted" })
        ]
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: N,
        onClose: () => z(!1),
        triggerRef: j,
        popoverMode: "auto",
        minWidth: 248,
        estimatedHeight: 240,
        children: ({ placement: y }) => /* @__PURE__ */ n(
          "div",
          {
            className: h(
              "w-[264px] rounded-2xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
              y === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              /* @__PURE__ */ n("div", { className: "mb-2.5 flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: "精选色板" }),
                /* @__PURE__ */ n("label", { className: "inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-subtle px-2 py-0.5 text-[11px] font-semibold text-fg-secondary hover:border-brand/50 hover:text-brand", children: [
                  /* @__PURE__ */ e("span", { children: "自定义取色" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      type: "color",
                      value: x,
                      onChange: (T) => M(T.target.value),
                      className: "h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e("div", { className: "grid grid-cols-6 gap-2", children: i.map((T) => {
                const O = T.toUpperCase(), I = O === x;
                return /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": `选择颜色 ${O}`,
                    "aria-pressed": I,
                    onClick: () => M(O),
                    style: { backgroundColor: O },
                    className: h(
                      "tk-color-swatch relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/15",
                      I && "ring-2 ring-brand ring-offset-2 ring-offset-elevated"
                    ),
                    children: I && /* @__PURE__ */ e(
                      ge,
                      {
                        size: 13,
                        strokeWidth: 3,
                        className: al(O) ? "text-slate-900" : "text-white"
                      }
                    )
                  },
                  O
                );
              }) }),
              d && /* @__PURE__ */ n("div", { className: "mt-3 flex items-center gap-2 border-t border-line pt-3", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: "tk-color-swatch h-7 w-7 shrink-0 rounded-lg border border-black/15 dark:border-white/15",
                    style: { backgroundColor: x }
                  }
                ),
                /* @__PURE__ */ e(
                  "input",
                  {
                    "aria-label": "十六进制色值",
                    value: f,
                    onChange: (T) => k(T.target.value),
                    onBlur: () => M(f),
                    onKeyDown: (T) => {
                      !qe(T) && T.key === "Enter" && M(f);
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
function Rd({
  label: t,
  value: r,
  defaultValue: a = [],
  onChange: s,
  placeholder: i = "输入标签后按回车添加...",
  maxTags: d,
  allowDuplicates: l = !1,
  disabled: u = !1,
  size: m,
  hint: o,
  error: p,
  className: c
}) {
  const v = ve(), w = m ?? v.size, b = ke(), [g, x] = $(a), [f, k] = $(""), N = r ?? g, z = (y) => {
    r === void 0 && x(y), s == null || s(y);
  }, j = (y) => {
    const T = y.trim();
    if (T) {
      if (!l && N.includes(T)) {
        k("");
        return;
      }
      d && N.length >= d || (z([...N, T]), k(""));
    }
  }, M = (y) => {
    z(N.filter((T, O) => O !== y));
  };
  return /* @__PURE__ */ e(Ut, { label: t, htmlFor: b, hint: o, error: p, className: c, children: /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "flex w-full flex-wrap items-center gap-1.5 rounded-lg border transition-colors duration-150",
        w === "sm" ? "min-h-tk-sm px-2 py-1" : w === "lg" ? "min-h-tk-lg px-3 py-1.5" : "min-h-tk-md px-2.5 py-1",
        p ? "border-transparent bg-red-500/[0.08] focus-within:border-red-500 focus-within:bg-surface dark:bg-red-500/[0.12]" : "border-transparent bg-muted hover:bg-line/70 focus-within:border-brand focus-within:bg-surface",
        u && "cursor-not-allowed bg-subtle opacity-55"
      ),
      children: [
        N.map((y, T) => /* @__PURE__ */ n(
          "span",
          {
            className: "inline-flex items-center gap-1 rounded-md bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-text dark:bg-brand/20",
            children: [
              /* @__PURE__ */ e("span", { children: y }),
              !u && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": `移除 ${y}`,
                  onClick: () => M(T),
                  className: "inline-flex h-4 w-4 items-center justify-center rounded hover:bg-brand/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand",
                  children: /* @__PURE__ */ e(be, { size: 10 })
                }
              )
            ]
          },
          `${y}-${T}`
        )),
        /* @__PURE__ */ e(
          "input",
          {
            id: b,
            disabled: u || d !== void 0 && N.length >= d,
            value: f,
            onChange: (y) => k(y.target.value),
            onKeyDown: (y) => {
              qe(y) || (y.key === "Enter" || y.key === "," ? (y.preventDefault(), j(f)) : y.key === "Backspace" && !f && N.length > 0 && M(N.length - 1));
            },
            onBlur: () => f.trim() && j(f),
            placeholder: N.length === 0 ? i : "",
            className: h(
              "min-w-[110px] flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim",
              w === "sm" ? "text-xs" : w === "lg" ? "text-sm" : "text-[13px]"
            )
          }
        )
      ]
    }
  ) });
}
function Bd({
  value: t,
  defaultValue: r = 0,
  count: a = 5,
  allowHalf: s = !1,
  readonly: i = !1,
  size: d,
  tooltips: l,
  onChange: u,
  className: m
}) {
  const o = ve(), p = d ?? o.size, [c, v] = $(r), [w, b] = $(null), x = w ?? (t ?? c), f = p === "sm" ? 16 : p === "lg" ? 24 : 20, k = (z) => {
    i || (t === void 0 && v(z), u == null || u(z));
  }, N = l && x > 0 ? l[Math.min(l.length - 1, Math.ceil(x) - 1)] : void 0;
  return /* @__PURE__ */ n("div", { className: h("inline-flex items-center gap-2", m), children: [
    /* @__PURE__ */ e(
      "div",
      {
        role: "radiogroup",
        "aria-label": "评分",
        onMouseLeave: () => b(null),
        className: "inline-flex items-center gap-1",
        children: Array.from({ length: a }, (z, j) => {
          const M = j + 1, y = j + 0.5, T = x >= M, O = !T && s && x >= y;
          return /* @__PURE__ */ n("span", { className: "relative inline-flex", children: [
            s && !i && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `${y} 星`,
                onMouseEnter: () => b(y),
                onClick: () => k(y),
                className: "absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
              }
            ),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                disabled: i,
                "aria-label": `${M} 星`,
                onMouseEnter: () => !i && b(M),
                onClick: () => k(M),
                className: h(
                  "relative inline-flex items-center justify-center transition-transform",
                  !i && "cursor-pointer hover:scale-110"
                ),
                children: [
                  /* @__PURE__ */ e(
                    yr,
                    {
                      size: f,
                      className: h(
                        "transition-colors",
                        T ? "fill-amber-400 text-amber-400" : "fill-transparent text-line-strong dark:text-slate-600"
                      )
                    }
                  ),
                  O && /* @__PURE__ */ e("span", { className: "pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden", children: /* @__PURE__ */ e(yr, { size: f, className: "fill-amber-400 text-amber-400" }) })
                ]
              }
            )
          ] }, j);
        })
      }
    ),
    N && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: N })
  ] });
}
function _d({
  length: t = 6,
  value: r,
  defaultValue: a = "",
  onChange: s,
  onComplete: i,
  masked: d = !1,
  error: l = !1,
  disabled: u = !1,
  size: m,
  className: o
}) {
  const p = ve(), c = m ?? p.size, [v, w] = $(a.slice(0, t)), [b, g] = $(!1), [x, f] = $(0), k = V(null), N = (r ?? v).slice(0, t), z = V(s), j = V(i);
  z.current = s, j.current = i;
  const M = (I) => {
    var A, F;
    const E = I.replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    r === void 0 && w(E), (A = z.current) == null || A.call(z, E), E.length === t && ((F = j.current) == null || F.call(j, E));
  };
  X(() => {
    var A;
    if (u || typeof window > "u" || !("OTPCredential" in window) || !((A = navigator.credentials) != null && A.get))
      return;
    const I = new AbortController(), E = {
      otp: { transport: ["sms"] },
      signal: I.signal
    };
    return navigator.credentials.get(E).then((F) => {
      const B = F;
      B != null && B.code && M(B.code);
    }).catch(() => {
    }), () => I.abort();
  }, [u, t]);
  const y = () => {
    var E;
    const I = ((E = k.current) == null ? void 0 : E.selectionStart) ?? N.length;
    f(Math.min(Math.max(0, I), t - 1));
  }, T = (I) => {
    I.preventDefault();
    const E = I.clipboardData.getData("text").replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    E && (M(E), f(Math.min(t - 1, E.length)));
  }, O = b ? Math.min(x, Math.min(N.length, t - 1)) : -1;
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "relative inline-flex items-center gap-2",
        l && "animate-tk-shake",
        o
      ),
      children: [
        /* @__PURE__ */ e(
          "input",
          {
            ref: k,
            type: d ? "password" : "text",
            inputMode: "numeric",
            autoComplete: "one-time-code",
            pattern: "[0-9a-zA-Z]*",
            maxLength: t,
            disabled: u,
            value: N,
            "aria-label": `请输入 ${t} 位验证码`,
            "aria-invalid": l || void 0,
            onFocus: () => {
              g(!0), y();
            },
            onBlur: () => g(!1),
            onSelect: y,
            onKeyUp: y,
            onChange: (I) => {
              M(I.target.value), f(Math.min(t - 1, I.target.value.replace(/[^a-zA-Z0-9]/g, "").length));
            },
            onPaste: T,
            className: "absolute inset-0 z-10 h-full w-full cursor-text opacity-0 disabled:cursor-not-allowed"
          }
        ),
        Array.from({ length: t }, (I, E) => {
          const A = N[E] ?? "", F = E === O;
          return /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: h(
                "inline-flex items-center justify-center rounded-lg border font-mono font-semibold tabular-nums text-fg transition-colors",
                c === "sm" ? "h-9 w-8 text-sm" : c === "lg" ? "h-12 w-11 text-lg" : "h-10 w-9 text-base",
                l ? F ? "border-red-500 bg-surface" : "border-transparent bg-red-500/[0.1]" : F ? "border-brand bg-surface" : "border-transparent bg-muted",
                u && "opacity-55"
              ),
              children: A ? d ? "•" : A : F ? /* @__PURE__ */ e("span", { className: "h-4 w-[1.5px] animate-pulse bg-brand" }) : null
            },
            E
          );
        })
      ]
    }
  );
}
const Jl = {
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
}, Xl = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between"
};
function Ql({
  page: t,
  pageCount: r,
  onPageChange: a,
  variant: s = "pages",
  size: i,
  showTotal: d = !1,
  total: l,
  totalRender: u,
  pageSize: m,
  pageSizeOptions: o,
  onPageSizeChange: p,
  showQuickJumper: c = !1,
  showFirstLast: v = !1,
  disabled: w = !1,
  align: b = "between",
  className: g
}) {
  const x = Math.max(1, r), f = Math.min(Math.max(1, t), x), [k, N] = $(String(f)), z = V(f), [j, M] = $("up"), y = V({}), [T, O] = $({
    left: 0,
    width: 0,
    ready: !1
  });
  X(() => {
    N(String(f)), f !== z.current && (M(f > z.current ? "up" : "down"), z.current = f);
  }, [f]);
  const I = [f - 1, f, f + 1].filter((U) => U > 1 && U < x), E = x <= 7 ? Array.from({ length: x }, (U, Q) => Q + 1) : [
    1,
    ...f > 3 ? ["left"] : [],
    ...I,
    ...f < x - 2 ? ["right"] : [],
    x
  ], A = () => {
    if (w) return;
    const U = Number.parseInt(k, 10);
    if (Number.isNaN(U)) {
      N(String(f));
      return;
    }
    const Q = Math.min(x, Math.max(1, U));
    N(String(Q)), Q !== f && a(Q);
  }, F = ve(), { isCompact: B } = vn(), L = B && (s === "pages" || s === "pills") ? "simple" : s, D = i ?? F.size, C = Jl[D], H = L === "pills", _ = l && m ? Math.min(l, (f - 1) * m + 1) : 0, J = l && m ? Math.min(l, f * m) : 0;
  return _t(() => {
    if (L === "simple" || L === "compact") return;
    const U = y.current[f];
    if (!U) {
      O((Q) => Q.ready ? { ...Q, ready: !1 } : Q);
      return;
    }
    O({ left: U.offsetLeft, width: U.offsetWidth, ready: !0 });
  }, [f, x, D, L]), /* @__PURE__ */ n(
    "nav",
    {
      "aria-label": "分页导航",
      className: h(
        "flex flex-wrap items-center gap-3",
        Xl[b],
        w && "pointer-events-none opacity-55",
        g
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          d && l !== void 0 && /* @__PURE__ */ e("span", { className: h("mr-1.5 font-medium tabular-nums text-fg-muted", C.text), children: u ? u(l, [_, J]) : /* @__PURE__ */ n(ae, { children: [
            "共 ",
            /* @__PURE__ */ e("strong", { className: "font-mono font-semibold text-fg", children: l }),
            " 条"
          ] }) }),
          v && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: w || f <= 1,
              onClick: () => a(1),
              "aria-label": "第一页",
              className: h(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                C.item,
                H && "rounded-full"
              ),
              children: /* @__PURE__ */ e(wa, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" })
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              disabled: w || f <= 1,
              onClick: () => a(f - 1),
              "aria-label": "上一页",
              className: h(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                L === "compact" ? C.item : C.btn,
                H && "rounded-full"
              ),
              children: [
                /* @__PURE__ */ e($r, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" }),
                L !== "compact" && /* @__PURE__ */ e("span", { children: "上一页" })
              ]
            }
          ),
          L === "simple" || L === "compact" ? /* @__PURE__ */ n(
            "span",
            {
              className: h(
                "inline-flex items-center gap-1.5 overflow-hidden px-2 font-mono font-semibold tabular-nums text-fg-secondary",
                C.text
              ),
              children: [
                /* @__PURE__ */ e(
                  "strong",
                  {
                    className: h(
                      "inline-block text-fg",
                      j === "up" ? "animate-tk-num-up" : "animate-tk-num-down"
                    ),
                    children: f
                  },
                  f
                ),
                /* @__PURE__ */ e("span", { className: "text-fg-dim", children: "/" }),
                /* @__PURE__ */ e("span", { children: x })
              ]
            }
          ) : /* @__PURE__ */ n("div", { className: "relative flex items-center gap-1", children: [
            T.ready && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                style: { transform: `translateX(${T.left}px)`, width: T.width },
                className: h(
                  "pointer-events-none absolute inset-y-0 left-0 bg-brand shadow-tk-brand transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.35,0.64,1)]",
                  H ? "rounded-full" : D === "sm" ? "rounded-lg" : D === "lg" ? "rounded-[11px]" : "rounded-[9px]"
                )
              }
            ),
            E.map(
              (U) => typeof U == "number" ? /* @__PURE__ */ e(
                "button",
                {
                  ref: (Q) => {
                    y.current[U] = Q;
                  },
                  type: "button",
                  disabled: w,
                  "aria-current": U === f ? "page" : void 0,
                  onClick: () => a(U),
                  className: h(
                    "relative z-10 inline-flex items-center justify-center border font-mono font-semibold tabular-nums transition-colors duration-150 active:scale-95",
                    C.item,
                    H && "rounded-full",
                    U === f ? T.ready ? "border-transparent bg-transparent text-brand-foreground" : "border-brand bg-brand text-brand-foreground shadow-tk-brand" : "border-transparent bg-transparent text-fg-secondary hover:border-line hover:bg-subtle/80 hover:text-fg"
                  ),
                  children: U
                },
                U
              ) : /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  disabled: w,
                  onClick: () => a(
                    U === "left" ? Math.max(1, f - 5) : Math.min(x, f + 5)
                  ),
                  title: U === "left" ? "向前 5 页" : "向后 5 页",
                  className: h(
                    "relative z-10 inline-flex items-center justify-center text-fg-dim transition-all duration-150 hover:scale-110 hover:text-brand",
                    C.item
                  ),
                  children: "···"
                },
                U
              )
            )
          ] }),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              disabled: w || f >= x,
              onClick: () => a(f + 1),
              "aria-label": "下一页",
              className: h(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                L === "compact" ? C.item : C.btn,
                H && "rounded-full"
              ),
              children: [
                L !== "compact" && /* @__PURE__ */ e("span", { children: "下一页" }),
                /* @__PURE__ */ e(yt, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
              ]
            }
          ),
          v && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: w || f >= x,
              onClick: () => a(x),
              "aria-label": "最后一页",
              className: h(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                C.item,
                H && "rounded-full"
              ),
              children: /* @__PURE__ */ e(ka, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
            }
          )
        ] }),
        !B && (c || o && o.length > 0 && p) && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2.5", children: [
          o && o.length > 0 && p && /* @__PURE__ */ n("label", { className: h("inline-flex items-center gap-1.5 text-fg-muted", C.text), children: [
            /* @__PURE__ */ e("span", { children: "每页" }),
            /* @__PURE__ */ e(
              "select",
              {
                disabled: w,
                value: m ?? o[0],
                onChange: (U) => p(Number(U.target.value)),
                className: h(
                  "border border-line-strong bg-surface px-2 font-mono font-medium text-fg outline-none transition focus:border-brand",
                  C.btn
                ),
                children: o.map((U) => /* @__PURE__ */ n("option", { value: U, children: [
                  U,
                  " 条"
                ] }, U))
              }
            )
          ] }),
          c && /* @__PURE__ */ n("div", { className: h("inline-flex items-center gap-1.5 text-fg-muted", C.text), children: [
            /* @__PURE__ */ e("span", { children: "跳至" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                disabled: w,
                min: 1,
                max: x,
                value: k,
                "aria-label": "跳转到页码",
                onChange: (U) => N(U.target.value),
                onKeyDown: (U) => {
                  qe(U) || U.key === "Enter" && A();
                },
                className: h(
                  "border border-line-strong bg-surface px-1.5 text-center font-mono font-semibold tabular-nums text-fg outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  C.input
                )
              }
            ),
            /* @__PURE__ */ e("span", { children: "页" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: w,
                onClick: A,
                className: h(
                  "inline-flex items-center justify-center border border-line bg-subtle font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-soft dark:hover:bg-brand/15",
                  C.btn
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
const eo = new Intl.Collator("zh-CN", { numeric: !0, sensitivity: "base" }), to = {
  compact: { th: "h-9 py-1.5 px-3", td: "py-2 px-3" },
  default: { th: "h-10 py-2 px-3.5", td: "py-3 px-3.5" },
  comfortable: { th: "h-11 py-2.5 px-4", td: "py-4 px-4" }
}, no = {
  sm: "h-8 rounded-lg text-xs",
  md: "h-9 rounded-[9px] text-[13px]",
  lg: "h-[42px] rounded-[11px] text-sm"
};
function ro(t, r) {
  const a = r.trim();
  if (!a) return t;
  const i = t.toLowerCase().indexOf(a.toLowerCase());
  return i === -1 ? t : /* @__PURE__ */ n(ae, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: "rounded bg-brand/15 px-0.5 font-semibold text-brand-text dark:bg-brand/30", children: t.slice(i, i + a.length) }),
    t.slice(i + a.length)
  ] });
}
function oa(t) {
  const r = String(t ?? "");
  return /[",\r\n]/.test(r) ? `"${r.replace(/"/g, '""')}"` : r;
}
function Hd({
  columns: t,
  data: r,
  rowKey: a,
  size: s,
  loading: i = !1,
  searchable: d = !0,
  searchPlaceholder: l = "搜索当前表格...",
  highlightSearch: u = !0,
  columnSettings: m = !1,
  densitySwitch: o = !1,
  density: p,
  onDensityChange: c,
  resizable: v = !1,
  exportable: w = !1,
  onExport: b,
  fullscreenable: g = !1,
  onRefresh: x,
  showIndex: f = !1,
  indexHeader: k = "#",
  striped: N = !1,
  bordered: z = !1,
  stickyHeader: j = !1,
  toolbar: M,
  batchActions: y,
  empty: T,
  rowSelection: O,
  pagination: I,
  actions: E,
  actionsHeader: A = "操作",
  actionsWidth: F = 156,
  stickyActions: B = !1,
  expandable: L,
  summary: D,
  onCellEdit: C,
  onRowClick: H,
  onRowDoubleClick: _,
  rowClassName: J,
  className: U
}) {
  const Q = ve(), te = s ?? Q.size, [ne, re] = $(""), [Z, pe] = $(null), [Te, q] = $("asc"), [Ze, rt] = $("default"), [Be, Ae] = $(
    () => t.filter((R) => R.defaultHidden).map((R) => R.key)
  ), [_e, ye] = $(() => t.map((R) => R.key)), [Ue, Ie] = $({}), [Me, Le] = $(null), [Je, Se] = $(
    () => (L == null ? void 0 : L.defaultExpandedRowKeys) ?? []
  ), [He, Fe] = $({}), [me, at] = $(null), Ne = V({}), Xe = V(null), S = V(null), [K, ee] = $([]), [ze, Ce] = $(1), [Qe, mt] = $((I == null ? void 0 : I.pageSize) ?? 10), [st, Et] = $(!1), [Oe, Kt] = $(!1), [Ge, ot] = $(null);
  X(() => {
    ye((R) => {
      const W = R.filter((de) => t.some((ie) => ie.key === de)), se = t.map((de) => de.key).filter((de) => !W.includes(de));
      return se.length === 0 && W.length === R.length ? R : [...W, ...se];
    });
  }, [t]), X(() => {
    if (!Oe) return;
    const R = (W) => {
      W.key === "Escape" && Kt(!1);
    };
    return window.addEventListener("keydown", R), () => window.removeEventListener("keydown", R);
  }, [Oe]);
  const Pt = V(null), Vt = V(null);
  Xe.current = me ? Ne.current[me] ?? null : null;
  const Ft = p ?? Ze, Qt = (R) => {
    p === void 0 && rt(R), c == null || c(R);
  }, Ot = le(() => {
    const R = new Map(t.map((W) => [W.key, W]));
    return _e.map((W) => R.get(W)).filter((W) => !!W);
  }, [_e, t]), et = le(
    () => Ot.filter((R) => !Be.includes(R.key)),
    [Ot, Be]
  ), dt = !!O, oe = (typeof O == "object" ? O.selectedRowKeys : void 0) ?? K, xe = (R, W) => (a == null ? void 0 : a(R, W)) ?? R.id ?? W, tt = (R, W) => W.accessor ? W.accessor(R) : R[W.key], Ke = le(() => {
    var W;
    const R = [];
    for (const [se, de] of Object.entries(He)) {
      if (!de || de.length === 0) continue;
      const ie = t.find((fe) => fe.key === se);
      if (ie)
        for (const fe of de) {
          const Pe = (W = ie.filters) == null ? void 0 : W.find((De) => De.value === fe);
          R.push({
            colKey: se,
            colLabel: ie.header,
            value: fe,
            valueLabel: (Pe == null ? void 0 : Pe.label) ?? fe
          });
        }
    }
    return R;
  }, [He, t]), ft = le(() => {
    const R = ne.trim().toLowerCase();
    let W = r.map((ie, fe) => ({ row: ie, index: fe }));
    R && (W = W.filter(
      ({ row: ie }) => t.filter((fe) => fe.searchable !== !1).some((fe) => String(tt(ie, fe) ?? "").toLowerCase().includes(R))
    ));
    const se = Object.entries(He).filter(([, ie]) => ie && ie.length > 0);
    if (se.length > 0 && (W = W.filter(
      ({ row: ie }) => se.every(([fe, Pe]) => {
        const De = t.find((ce) => ce.key === fe);
        return !De || Pe.length === 0 ? !0 : Pe.some(
          (ce) => De.onFilter ? De.onFilter(ce, ie) : String(tt(ie, De) ?? "") === ce
        );
      })
    )), !Z) return W;
    const de = t.find((ie) => ie.key === Z);
    return de ? W.toSorted((ie, fe) => {
      const Pe = tt(ie.row, de), De = tt(fe.row, de), ce = typeof Pe == "number" && typeof De == "number" ? Pe - De : eo.compare(String(Pe ?? ""), String(De ?? ""));
      return Te === "asc" ? ce : -ce;
    }) : W;
  }, [He, t, r, ne, Te, Z]), It = (I == null ? void 0 : I.pageSize) ?? Qe, Mn = I != null && I.serverSide ? I.total ?? r.length : ft.length, Ln = Math.max(1, Math.ceil(Mn / It)), Dt = Math.min((I == null ? void 0 : I.page) ?? ze, Ln), en = I ? I.serverSide ? ft : ft.slice((Dt - 1) * It, Dt * It) : ft, tn = en.map(({ row: R, index: W }) => xe(R, W)), an = dt && tn.length > 0 && tn.every((R) => oe.includes(R)), P = dt && !an && tn.some((R) => oe.includes(R)), he = le(
    () => r.filter((R, W) => oe.includes(xe(R, W))),
    [r, oe]
  ), we = (R) => {
    var W;
    typeof O == "object" ? (O.selectedRowKeys === void 0 && ee(R), (W = O.onChange) == null || W.call(O, R, r.filter((se, de) => R.includes(xe(se, de))))) : ee(R);
  }, bt = (R) => {
    if (!R.sortable) return;
    const W = typeof R.header == "string" || typeof R.header == "number" ? String(R.header) : R.key;
    Z !== R.key ? (pe(R.key), q("asc"), Zt(`已按 ${W} 升序排列`)) : Te === "asc" ? (q("desc"), Zt(`已按 ${W} 降序排列`)) : (pe(null), Zt(`已取消 ${W} 排序`));
  }, zt = (R, W) => {
    Fe((se) => {
      const de = se[R] ?? [], ie = de.includes(W) ? de.filter((fe) => fe !== W) : [...de, W];
      return { ...se, [R]: ie };
    }), Ce(1);
  }, wn = (R, W) => {
    ye((se) => {
      const de = se.indexOf(R), ie = de + W;
      if (de === -1 || ie < 0 || ie >= se.length) return se;
      const fe = [...se];
      return [fe[de], fe[ie]] = [fe[ie], fe[de]], fe;
    });
  }, Pn = () => {
    Ae(t.filter((R) => R.defaultHidden).map((R) => R.key)), ye(t.map((R) => R.key)), Ie({});
  }, Fn = (R, W) => {
    W.preventDefault(), W.stopPropagation();
    const se = W.currentTarget.closest("th"), de = W.clientX, ie = se ? se.getBoundingClientRect().width : 160;
    Le(R);
    const fe = (De) => {
      const ce = Math.max(88, Math.round(ie + (De.clientX - de)));
      Ie((mr) => ({ ...mr, [R]: ce }));
    }, Pe = () => {
      Le(null), window.removeEventListener("mousemove", fe), window.removeEventListener("mouseup", Pe);
    };
    window.addEventListener("mousemove", fe), window.addEventListener("mouseup", Pe);
  }, On = () => {
    const R = ft.map((De) => De.row);
    if (b) {
      b(R, et);
      return;
    }
    const de = `\uFEFF${[
      et.map(
        (De) => oa(typeof De.header == "string" || typeof De.header == "number" ? De.header : De.key)
      ).join(","),
      ...R.map(
        (De) => et.map((ce) => oa(tt(De, ce))).join(",")
      )
    ].join(`\r
`)}`, ie = new Blob([de], { type: "text/csv;charset=utf-8;" }), fe = URL.createObjectURL(ie), Pe = document.createElement("a");
    Pe.href = fe, Pe.download = typeof w == "object" && w.filename ? w.filename : "tokeny-table-export.csv", document.body.appendChild(Pe), Pe.click(), document.body.removeChild(Pe), URL.revokeObjectURL(fe);
  }, sn = () => {
    Ge && (C == null || C(Ge.row, Ge.colKey, Ge.value, Ge.index), ot(null));
  }, je = to[Ft], Ct = no[te], St = me ? t.find((R) => R.key === me) : void 0, cr = et.length + (dt ? 1 : 0) + (L ? 1 : 0) + (f ? 1 : 0) + (E ? 1 : 0), fs = (R) => {
    Se((W) => W.includes(R) ? W.filter((se) => se !== R) : [...W, R]);
  }, bs = d || M || o || m || w || g || x, ur = Oe ? lr(Pt.current) : { isDark: !1, themeStyle: {} }, Kr = /* @__PURE__ */ n(
    "div",
    {
      ref: Oe ? void 0 : Pt,
      "data-theme": Oe ? ur.isDark ? "dark" : "light" : void 0,
      style: Oe ? ur.themeStyle : void 0,
      className: h(
        "flex min-w-0 flex-col gap-3",
        Oe && h(ur.isDark && "dark", "fixed inset-0 z-[9990] bg-canvas p-5 text-fg shadow-tk-lg"),
        U
      ),
      children: [
        bs && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
          /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            d && /* @__PURE__ */ n(
              "div",
              {
                className: h(
                  "flex w-full min-w-[210px] max-w-xs items-center gap-2 border border-line-strong bg-surface px-3 shadow-tk-inset transition focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15 sm:w-64",
                  Ct
                ),
                children: [
                  /* @__PURE__ */ e(Ht, { size: 14, className: "shrink-0 text-fg-dim" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      value: ne,
                      onChange: (R) => {
                        re(R.target.value), Ce(1);
                      },
                      placeholder: l,
                      className: "h-full w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
                    }
                  ),
                  ne && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": "清空搜索",
                      onClick: () => re(""),
                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                      children: /* @__PURE__ */ e(be, { size: 12 })
                    }
                  )
                ]
              }
            ),
            dt && oe.length > 0 && /* @__PURE__ */ n(
              "div",
              {
                className: h(
                  "inline-flex items-center gap-2 border border-brand-border bg-brand-soft/65 px-2.5 font-medium text-brand-text dark:border-brand/35 dark:bg-brand/15",
                  Ct
                ),
                children: [
                  /* @__PURE__ */ n("span", { className: "font-mono font-semibold tabular-nums", children: [
                    "已选 ",
                    oe.length,
                    " 项"
                  ] }),
                  y == null ? void 0 : y(he, () => we([])),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => we([]),
                      className: "ml-0.5 text-xs opacity-75 hover:underline hover:opacity-100",
                      children: "取消"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2", children: [
            o && /* @__PURE__ */ e(
              "div",
              {
                ref: S,
                role: "tablist",
                "aria-label": "表格密度",
                onKeyDown: (R) => {
                  S.current && Lt(R, S.current, 'button[role="tab"]:not(:disabled)', {
                    orientation: "horizontal",
                    onSelectFocused: (W) => {
                      const se = W.dataset.density;
                      se && Qt(se);
                    }
                  });
                },
                className: h(
                  "inline-flex items-center border border-line bg-muted/85 p-[3px] shadow-tk-inset",
                  te === "sm" ? "h-8 rounded-lg" : te === "lg" ? "h-[42px] rounded-xl" : "h-9 rounded-[10px]"
                ),
                children: [
                  ["compact", "紧凑"],
                  ["default", "标准"],
                  ["comfortable", "舒适"]
                ].map(([R, W]) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": Ft === R,
                    tabIndex: Ft === R ? 0 : -1,
                    "data-density": R,
                    onClick: () => Qt(R),
                    className: h(
                      "inline-flex items-center justify-center font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      te === "sm" ? "h-6 rounded-[6px] px-2 text-xs" : te === "lg" ? "h-[34px] rounded-[9px] px-3 text-sm" : "h-7 rounded-[7px] px-2.5 text-xs",
                      Ft === R ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"
                    ),
                    children: W
                  },
                  R
                ))
              }
            ),
            m && /* @__PURE__ */ n(ae, { children: [
              /* @__PURE__ */ n(
                "button",
                {
                  ref: Vt,
                  type: "button",
                  "aria-haspopup": "dialog",
                  "aria-expanded": st,
                  onClick: () => Et((R) => !R),
                  className: h(
                    "inline-flex items-center gap-1.5 border border-transparent bg-muted px-3 font-medium text-fg-secondary transition-colors hover:bg-line/80 hover:text-fg",
                    Ct
                  ),
                  children: [
                    /* @__PURE__ */ e(Ss, { size: 14 }),
                    /* @__PURE__ */ e("span", { children: "列设置" })
                  ]
                }
              ),
              /* @__PURE__ */ e(
                We,
                {
                  open: st,
                  onClose: () => Et(!1),
                  triggerRef: Vt,
                  popoverMode: "auto",
                  align: "end",
                  minWidth: 224,
                  estimatedHeight: 280,
                  children: ({ placement: R }) => /* @__PURE__ */ n(
                    "div",
                    {
                      className: h(
                        "w-60 rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                        R === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
                      ),
                      children: [
                        /* @__PURE__ */ n("div", { className: "mb-1.5 flex items-center justify-between px-2 py-1", children: [
                          /* @__PURE__ */ e("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: "列显示与排序" }),
                          /* @__PURE__ */ n(
                            "button",
                            {
                              type: "button",
                              onClick: Pn,
                              className: "inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline",
                              children: [
                                /* @__PURE__ */ e(Nt, { size: 11 }),
                                "重置"
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ e("div", { className: "max-h-64 space-y-0.5 overflow-y-auto tk-scrollbar", children: Ot.map((W, se) => {
                          const de = !Be.includes(W.key);
                          return /* @__PURE__ */ n(
                            "div",
                            {
                              className: "flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-muted",
                              children: [
                                /* @__PURE__ */ e(
                                  qt,
                                  {
                                    size: "sm",
                                    checked: de,
                                    label: W.header,
                                    onChange: (ie) => {
                                      !ie && et.length <= 1 || Ae(
                                        (fe) => ie ? fe.filter((Pe) => Pe !== W.key) : [...fe, W.key]
                                      );
                                    }
                                  }
                                ),
                                /* @__PURE__ */ n("span", { className: "inline-flex shrink-0 items-center gap-0.5", children: [
                                  /* @__PURE__ */ e(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: se === 0,
                                      "aria-label": `上移 ${String(W.header)}`,
                                      onClick: () => wn(W.key, -1),
                                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                      children: /* @__PURE__ */ e(Ia, { size: 11 })
                                    }
                                  ),
                                  /* @__PURE__ */ e(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: se === Ot.length - 1,
                                      "aria-label": `下移 ${String(W.header)}`,
                                      onClick: () => wn(W.key, 1),
                                      className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                      children: /* @__PURE__ */ e(js, { size: 11 })
                                    }
                                  )
                                ] })
                              ]
                            },
                            W.key
                          );
                        }) })
                      ]
                    }
                  )
                }
              )
            ] }),
            w && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: On,
                className: h(
                  "inline-flex items-center gap-1.5 border border-transparent bg-muted px-3 font-medium text-fg-secondary transition-colors hover:bg-line/80 hover:text-fg",
                  Ct
                ),
                children: [
                  /* @__PURE__ */ e($t, { size: 14 }),
                  /* @__PURE__ */ e("span", { children: "导出 CSV" })
                ]
              }
            ),
            x && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "刷新表格",
                title: "刷新数据",
                onClick: x,
                className: h(
                  "inline-flex items-center justify-center border border-transparent bg-muted px-2.5 text-fg-secondary transition-colors hover:bg-line/80 hover:text-fg",
                  Ct
                ),
                children: /* @__PURE__ */ e(cn, { size: 14, className: h(i && "animate-spin text-brand") })
              }
            ),
            g && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": Oe ? "退出全屏" : "全屏查看表格",
                title: Oe ? "退出全屏 (Esc)" : "全屏查看",
                onClick: () => Kt((R) => !R),
                className: h(
                  "inline-flex items-center justify-center border border-transparent bg-muted px-2.5 text-fg-secondary transition-colors hover:bg-line/80 hover:text-fg",
                  Ct
                ),
                children: Oe ? /* @__PURE__ */ e(Da, { size: 14 }) : /* @__PURE__ */ e($a, { size: 14 })
              }
            ),
            M
          ] })
        ] }),
        Ke.length > 0 && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-2 rounded-xl border border-line bg-subtle/60 px-3 py-2 text-xs animate-tk-fade-in", children: [
          /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 font-semibold text-fg-muted", children: [
            /* @__PURE__ */ e(Gr, { size: 12, className: "text-brand" }),
            "已筛选："
          ] }),
          Ke.map((R) => /* @__PURE__ */ n(
            "span",
            {
              className: "inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-text dark:border-brand/35 dark:bg-brand/20",
              children: [
                /* @__PURE__ */ n("span", { className: "opacity-75", children: [
                  R.colLabel,
                  ":"
                ] }),
                /* @__PURE__ */ e("span", { children: R.valueLabel }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": `移除筛选 ${R.valueLabel}`,
                    onClick: () => zt(R.colKey, R.value),
                    className: "ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full hover:bg-brand/20",
                    children: /* @__PURE__ */ e(be, { size: 10 })
                  }
                )
              ]
            },
            `${R.colKey}-${R.value}`
          )),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                Fe({}), Ce(1);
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
            className: h(
              "w-full overflow-x-auto rounded-xl border border-line bg-surface outline-none focus-visible:ring-2 focus-visible:ring-brand/25 tk-scrollbar",
              Oe ? "min-h-0 flex-1 overflow-y-auto" : j && "max-h-[480px] overflow-y-auto",
              Me && "select-none"
            ),
            children: /* @__PURE__ */ n("table", { className: "w-full min-w-[680px] border-collapse text-left text-[13px]", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ n(
                "tr",
                {
                  className: h(
                    "border-b border-line bg-subtle text-xs font-semibold text-fg-muted",
                    (j || Oe) && "sticky top-0 z-20"
                  ),
                  children: [
                    L && /* @__PURE__ */ e("th", { scope: "col", className: h("w-10 text-center", je.th, z && "border-r border-line"), children: /* @__PURE__ */ e("span", { className: "sr-only", children: "展开" }) }),
                    dt && /* @__PURE__ */ e("th", { scope: "col", className: h("w-11 text-center", je.th, z && "border-r border-line"), children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                      qt,
                      {
                        size: "sm",
                        ariaLabel: "全选当前页",
                        checked: an,
                        indeterminate: P,
                        onChange: () => we(
                          an ? oe.filter((R) => !tn.includes(R)) : [.../* @__PURE__ */ new Set([...oe, ...tn])]
                        )
                      }
                    ) }) }),
                    f && /* @__PURE__ */ e(
                      "th",
                      {
                        scope: "col",
                        className: h(
                          "w-12 text-center font-mono text-[11px] text-fg-dim",
                          je.th,
                          z && "border-r border-line"
                        ),
                        children: k
                      }
                    ),
                    et.map((R) => {
                      const W = He[R.key] ?? [], se = Ue[R.key] ?? R.width, de = R.sortable && Z === R.key ? Te === "asc" ? "ascending" : "descending" : void 0;
                      return /* @__PURE__ */ n(
                        "th",
                        {
                          scope: "col",
                          "aria-sort": de,
                          style: { width: se, minWidth: R.minWidth ?? (v ? 88 : void 0) },
                          className: h(
                            "group/th relative whitespace-nowrap font-semibold",
                            je.th,
                            R.align === "center" && "text-center",
                            R.align === "right" && "text-right",
                            R.fixed === "left" && "sticky left-0 z-20 bg-subtle shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            R.fixed === "right" && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            z && "border-r border-line last:border-r-0",
                            R.headerClassName
                          ),
                          children: [
                            /* @__PURE__ */ n(
                              "div",
                              {
                                className: h(
                                  "inline-flex items-center gap-1.5",
                                  R.align === "right" && "justify-end",
                                  R.align === "center" && "justify-center"
                                ),
                                children: [
                                  R.sortable ? /* @__PURE__ */ n(
                                    "button",
                                    {
                                      type: "button",
                                      "aria-description": "点击切换排序",
                                      onClick: () => bt(R),
                                      className: h(
                                        "inline-flex items-center gap-1.5 rounded font-semibold transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                                        Z === R.key && "text-brand"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e("span", { children: R.header }),
                                        Z === R.key ? Te === "asc" ? /* @__PURE__ */ e(Pr, { size: 13, "aria-hidden": "true" }) : /* @__PURE__ */ e(ut, { size: 13, "aria-hidden": "true" }) : /* @__PURE__ */ e(Ts, { size: 12, "aria-hidden": "true", className: "opacity-55" })
                                      ]
                                    }
                                  ) : /* @__PURE__ */ e("span", { children: R.header }),
                                  R.filters && R.filters.length > 0 && /* @__PURE__ */ n(
                                    "button",
                                    {
                                      ref: (ie) => {
                                        Ne.current[R.key] = ie;
                                      },
                                      type: "button",
                                      "aria-label": `筛选 ${String(R.header)}`,
                                      "aria-haspopup": "dialog",
                                      "aria-expanded": me === R.key,
                                      onClick: () => at((ie) => ie === R.key ? null : R.key),
                                      className: h(
                                        "inline-flex h-6 min-w-[24px] items-center justify-center gap-0.5 rounded px-1 transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                                        W.length > 0 ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-dim hover:text-fg"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e(Gr, { size: 11 }),
                                        W.length > 0 && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold", children: W.length })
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
                                onMouseDown: (ie) => Fn(R.key, ie),
                                onDoubleClick: () => Ie((ie) => {
                                  const fe = { ...ie };
                                  return delete fe[R.key], fe;
                                }),
                                className: h(
                                  "absolute right-0 top-1.5 bottom-1.5 w-1.5 cursor-col-resize rounded-full transition-colors",
                                  Me === R.key ? "bg-brand" : "bg-transparent group-hover/th:bg-line-strong hover:!bg-brand"
                                )
                              }
                            )
                          ]
                        },
                        R.key
                      );
                    }),
                    E && /* @__PURE__ */ e(
                      "th",
                      {
                        scope: "col",
                        style: { width: F, minWidth: F },
                        className: h(
                          "whitespace-nowrap text-right font-semibold",
                          je.th,
                          B && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                          z && "border-l border-line"
                        ),
                        children: A
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: i ? Array.from({ length: Math.min(It, 5) }, (R, W) => /* @__PURE__ */ n("tr", { children: [
                L && /* @__PURE__ */ e("td", { className: je.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                dt && /* @__PURE__ */ e("td", { className: je.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                f && /* @__PURE__ */ e("td", { className: je.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-3.5 w-5 animate-pulse rounded bg-muted" }) }),
                et.map((se) => /* @__PURE__ */ e("td", { className: je.td, children: /* @__PURE__ */ e("div", { className: "h-3.5 w-3/4 animate-pulse rounded bg-muted" }) }, se.key)),
                E && /* @__PURE__ */ e("td", { className: je.td, children: /* @__PURE__ */ e("div", { className: "ml-auto h-3.5 w-20 animate-pulse rounded bg-muted" }) })
              ] }, `skeleton-${W}`)) : en.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: cr, className: "py-14 text-center text-sm text-fg-muted", children: T ?? (ne || Ke.length > 0 ? "没有匹配当前筛选条件的数据" : "暂无数据") }) }) : en.map(({ row: R, index: W }, se) => {
                const de = xe(R, W), ie = oe.includes(de), fe = Je.includes(de), Pe = ie ? "bg-brand-soft/45 dark:bg-brand/10" : N && se % 2 === 1 ? "bg-subtle/60 hover:bg-muted/60" : "hover:bg-subtle", De = ie ? "bg-surface" : N && se % 2 === 1 ? "bg-subtle" : "bg-surface";
                return /* @__PURE__ */ n(va, { children: [
                  /* @__PURE__ */ n(
                    "tr",
                    {
                      onClick: () => H == null ? void 0 : H(R),
                      onDoubleClick: () => _ == null ? void 0 : _(R),
                      className: h(
                        "group/row transition-colors",
                        H && "cursor-pointer",
                        Pe,
                        J == null ? void 0 : J(R, W)
                      ),
                      children: [
                        L && /* @__PURE__ */ e(
                          "td",
                          {
                            className: h("w-10 text-center", je.td, z && "border-r border-line"),
                            onClick: (ce) => ce.stopPropagation(),
                            children: /* @__PURE__ */ e(
                              "button",
                              {
                                type: "button",
                                "aria-expanded": fe,
                                "aria-label": fe ? "收起行详情" : "展开行详情",
                                onClick: () => fs(de),
                                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                                children: /* @__PURE__ */ e(
                                  yt,
                                  {
                                    size: 14,
                                    className: h("transition-transform duration-150", fe && "rotate-90 text-brand")
                                  }
                                )
                              }
                            )
                          }
                        ),
                        dt && /* @__PURE__ */ e(
                          "td",
                          {
                            className: h("w-11 text-center", je.td, z && "border-r border-line"),
                            onClick: (ce) => ce.stopPropagation(),
                            children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                              qt,
                              {
                                size: "sm",
                                ariaLabel: `选择第 ${se + 1} 行`,
                                checked: ie,
                                onChange: () => we(
                                  ie ? oe.filter((ce) => ce !== de) : [...oe, de]
                                )
                              }
                            ) })
                          }
                        ),
                        f && /* @__PURE__ */ e(
                          "td",
                          {
                            className: h(
                              "w-12 text-center font-mono text-xs tabular-nums text-fg-dim",
                              je.td,
                              z && "border-r border-line"
                            ),
                            children: (Dt - 1) * It + se + 1
                          }
                        ),
                        et.map((ce) => {
                          var Vr;
                          const mr = (Ge == null ? void 0 : Ge.rowKey) === de && (Ge == null ? void 0 : Ge.colKey) === ce.key, nn = (Vr = ce.marker) == null ? void 0 : Vr.call(ce, R, W), Rn = String(tt(R, ce) ?? ""), fr = ce.render ? ce.render(R, W) : nn ? null : u && ne ? ro(Rn, ne) : Rn;
                          return /* @__PURE__ */ e(
                            "td",
                            {
                              onDoubleClick: (pt) => {
                                !ce.editable || !C || (pt.stopPropagation(), ot({
                                  rowKey: de,
                                  colKey: ce.key,
                                  value: Rn,
                                  row: R,
                                  index: W
                                }));
                              },
                              className: h(
                                "group/cell text-fg",
                                je.td,
                                ce.align === "center" && "text-center",
                                ce.align === "right" && "text-right",
                                ce.ellipsis && "max-w-[240px] truncate",
                                ce.fixed === "left" && h("sticky left-0 z-10 shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]", De),
                                ce.fixed === "right" && h("sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]", De),
                                z && "border-r border-line last:border-r-0",
                                typeof ce.cellClassName == "function" ? ce.cellClassName(R, W) : ce.cellClassName
                              ),
                              children: mr ? /* @__PURE__ */ n(
                                "div",
                                {
                                  className: "flex items-center gap-1",
                                  onClick: (pt) => pt.stopPropagation(),
                                  children: [
                                    /* @__PURE__ */ e(
                                      "input",
                                      {
                                        autoFocus: !0,
                                        value: Ge.value,
                                        onChange: (pt) => ot(
                                          (Wr) => Wr ? { ...Wr, value: pt.target.value } : null
                                        ),
                                        onKeyDown: (pt) => {
                                          qe(pt) || (pt.key === "Enter" ? sn() : pt.key === "Escape" && ot(null));
                                        },
                                        onBlur: sn,
                                        className: "h-7 min-w-[96px] flex-1 rounded-md border border-brand bg-surface px-2 text-xs text-fg outline-none ring-2 ring-brand/15"
                                      }
                                    ),
                                    /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": "保存单元格",
                                        onMouseDown: (pt) => pt.preventDefault(),
                                        onClick: sn,
                                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground",
                                        children: /* @__PURE__ */ e(ge, { size: 12 })
                                      }
                                    )
                                  ]
                                }
                              ) : /* @__PURE__ */ n(
                                "div",
                                {
                                  className: h(
                                    "flex items-center gap-2",
                                    ce.align === "right" && "justify-end",
                                    ce.align === "center" && "justify-center"
                                  ),
                                  children: [
                                    nn && /* @__PURE__ */ e(
                                      it,
                                      {
                                        size: "sm",
                                        tone: nn.tone ?? "neutral",
                                        variant: nn.variant ?? "soft",
                                        dot: nn.dot,
                                        icon: nn.icon,
                                        children: nn.label
                                      }
                                    ),
                                    fr != null && /* @__PURE__ */ e("span", { className: h(ce.ellipsis && "truncate"), children: fr }),
                                    ce.editable && C && /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": `编辑 ${String(ce.header)}`,
                                        onClick: (pt) => {
                                          pt.stopPropagation(), ot({
                                            rowKey: de,
                                            colKey: ce.key,
                                            value: Rn,
                                            row: R,
                                            index: W
                                          });
                                        },
                                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-fg-dim opacity-0 transition hover:bg-muted hover:text-brand focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover/cell:opacity-100",
                                        children: /* @__PURE__ */ e(Ma, { size: 11 })
                                      }
                                    )
                                  ]
                                }
                              )
                            },
                            ce.key
                          );
                        }),
                        E && /* @__PURE__ */ e(
                          "td",
                          {
                            style: { width: F, minWidth: F },
                            onClick: (ce) => ce.stopPropagation(),
                            className: h(
                              "whitespace-nowrap text-right",
                              je.td,
                              B && h(
                                "sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                                De
                              ),
                              z && "border-l border-line"
                            ),
                            children: /* @__PURE__ */ e("div", { className: "inline-flex items-center justify-end gap-2", children: E(R, W) })
                          }
                        )
                      ]
                    }
                  ),
                  L && fe && /* @__PURE__ */ e("tr", { className: "bg-subtle/40", children: /* @__PURE__ */ e("td", { colSpan: cr, className: "px-6 py-3.5 text-xs text-fg-secondary", children: /* @__PURE__ */ e("div", { className: "animate-tk-row-expand", children: L.expandedRowRender(R, W) }) }) })
                ] }, de);
              }) }),
              D && en.length > 0 && /* @__PURE__ */ e("tfoot", { children: /* @__PURE__ */ e("tr", { className: "border-t-2 border-line bg-subtle/70 text-xs font-semibold text-fg", children: /* @__PURE__ */ e("td", { colSpan: cr, className: je.td, children: D(en.map((R) => R.row)) }) }) })
            ] })
          }
        ),
        /* @__PURE__ */ e(
          We,
          {
            open: !!(me && (St != null && St.filters)),
            onClose: () => at(null),
            triggerRef: Xe,
            popoverMode: "auto",
            align: "start",
            minWidth: 184,
            estimatedHeight: 220,
            children: ({ placement: R }) => {
              var W;
              return me && (St != null && St.filters) ? /* @__PURE__ */ n(
                "div",
                {
                  className: h(
                    "min-w-[184px] rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                    R === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
                  ),
                  children: [
                    /* @__PURE__ */ n("div", { className: "mb-1 flex items-center justify-between px-2 py-1", children: [
                      /* @__PURE__ */ n("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: [
                        "按 ",
                        St.header,
                        " 筛选"
                      ] }),
                      (((W = He[me]) == null ? void 0 : W.length) ?? 0) > 0 && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => Fe((se) => ({ ...se, [me]: [] })),
                          className: "text-[11px] font-semibold text-brand hover:underline",
                          children: "重置"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e("div", { className: "space-y-0.5 tk-menu-stagger", children: St.filters.map((se) => {
                      const de = (He[me] ?? []).includes(se.value);
                      return /* @__PURE__ */ e(
                        "div",
                        {
                          className: "flex items-center rounded-lg px-2 py-1.5 hover:bg-muted",
                          children: /* @__PURE__ */ e(
                            qt,
                            {
                              size: "sm",
                              checked: de,
                              label: se.label,
                              onChange: () => zt(me, se.value)
                            }
                          )
                        },
                        se.value
                      );
                    }) })
                  ]
                }
              ) : null;
            }
          },
          me ?? "closed"
        ),
        I && /* @__PURE__ */ e(
          Ql,
          {
            page: Dt,
            pageCount: Ln,
            variant: I.variant ?? "pages",
            size: I.size ?? "sm",
            showTotal: I.showTotal,
            total: Mn,
            pageSize: It,
            pageSizeOptions: I.pageSizeOptions,
            showQuickJumper: I.showQuickJumper,
            onPageChange: (R) => {
              var W;
              I.page === void 0 && Ce(R), (W = I.onChange) == null || W.call(I, R, It);
            },
            onPageSizeChange: (R) => {
              var W;
              I.pageSize === void 0 && mt(R), I.page === void 0 && Ce(1), (W = I.onChange) == null || W.call(I, 1, R);
            }
          }
        )
      ]
    }
  );
  return Oe && typeof document < "u" ? /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e("div", { ref: Pt, className: "hidden" }),
    In(Kr, document.body)
  ] }) : Kr;
}
function ao({
  title: t,
  extra: r,
  items: a,
  columns: s = 2,
  bordered: i = !0,
  className: d
}) {
  return /* @__PURE__ */ n("div", { className: h("tk-container w-full", d), children: [
    (t || r) && /* @__PURE__ */ n("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
      t && /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: t }),
      r
    ] }),
    /* @__PURE__ */ e(
      "dl",
      {
        "data-cols": s,
        className: h(
          "tk-desc-grid grid",
          s === 1 && "grid-cols-1",
          i ? "overflow-hidden rounded-xl border border-line bg-surface" : "gap-x-6 gap-y-4"
        ),
        children: a.map((l) => i ? /* @__PURE__ */ n(
          "div",
          {
            "data-span": l.span && l.span > 1 ? l.span : void 0,
            className: "flex border-b border-r border-line last:border-b-0",
            children: [
              /* @__PURE__ */ e("dt", { className: "w-[120px] shrink-0 bg-subtle/80 px-3.5 py-2.5 text-xs font-semibold text-fg-muted", children: l.label }),
              /* @__PURE__ */ e("dd", { className: "min-w-0 flex-1 px-3.5 py-2.5 text-[13px] font-medium text-fg", children: l.value })
            ]
          },
          l.key
        ) : /* @__PURE__ */ n(
          "div",
          {
            "data-span": l.span && l.span > 1 ? l.span : void 0,
            className: "min-w-0",
            children: [
              /* @__PURE__ */ e("dt", { className: "text-xs font-medium text-fg-muted", children: l.label }),
              /* @__PURE__ */ e("dd", { className: "mt-1 text-[13px] font-semibold text-fg", children: l.value })
            ]
          },
          l.key
        ))
      }
    )
  ] });
}
const so = {
  neutral: "border-line-strong bg-surface text-fg-muted",
  brand: "border-brand bg-brand-soft text-brand dark:bg-brand/20",
  success: "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400",
  danger: "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
  info: "border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400"
};
function io({
  items: t,
  className: r
}) {
  return /* @__PURE__ */ e("ol", { className: h("relative flex flex-col", r), children: t.map((a, s) => {
    const i = s === t.length - 1, d = a.tone ?? "brand";
    return /* @__PURE__ */ n("li", { className: "flex gap-3.5", children: [
      /* @__PURE__ */ n("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ n(
          "span",
          {
            className: h(
              "relative mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              so[d]
            ),
            children: [
              a.active && /* @__PURE__ */ e("span", { className: "absolute inset-0 animate-ping rounded-full bg-brand/35" }),
              a.icon ?? /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-current" })
            ]
          }
        ),
        !i && /* @__PURE__ */ e("span", { className: "my-1 w-[2px] flex-1 min-h-[24px] rounded-full bg-line" })
      ] }),
      /* @__PURE__ */ n("div", { className: h("min-w-0 flex-1", !i && "pb-5"), children: [
        /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: a.title }),
          a.time && /* @__PURE__ */ e("time", { className: "font-mono text-[11px] tabular-nums text-fg-dim", children: a.time })
        ] }),
        a.description && /* @__PURE__ */ e("p", { className: "mt-1 text-xs leading-relaxed text-fg-muted", children: a.description }),
        a.extra && /* @__PURE__ */ e("div", { className: "mt-2", children: a.extra })
      ] })
    ] }, a.id);
  }) });
}
const lo = {
  success: {
    ring: "bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
    icon: /* @__PURE__ */ e(hn, { size: 28 })
  },
  error: {
    ring: "bg-red-500/12 text-red-600 ring-red-500/20 dark:text-red-400",
    icon: /* @__PURE__ */ e(sr, { size: 28 })
  },
  warning: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(nr, { size: 28 })
  },
  info: {
    ring: "bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400",
    icon: /* @__PURE__ */ e(Vn, { size: 28 })
  },
  403: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(Ds, { size: 28 })
  },
  404: {
    ring: "bg-muted text-fg-muted ring-line",
    icon: /* @__PURE__ */ e("span", { className: "font-mono text-lg font-extrabold", children: "404" })
  },
  credits: {
    ring: "bg-brand/12 text-brand ring-brand/25",
    icon: /* @__PURE__ */ e(Ye, { size: 28 })
  }
};
function oo({
  status: t = "success",
  title: r,
  subtitle: a,
  icon: s,
  extra: i,
  children: d,
  className: l
}) {
  const u = lo[t];
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "tk-surface flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center",
        l
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: h(
              "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-8",
              u.ring
            ),
            children: s ?? u.icon
          }
        ),
        /* @__PURE__ */ e("h3", { className: "tk-heading-balance text-base font-bold tracking-tight text-fg", children: r }),
        a && /* @__PURE__ */ e("p", { className: "mt-1.5 max-w-md text-xs leading-relaxed text-fg-muted", children: a }),
        i && /* @__PURE__ */ e("div", { className: "mt-5 flex flex-wrap items-center justify-center gap-2.5", children: i }),
        d && /* @__PURE__ */ e("div", { className: "mt-6 w-full max-w-lg rounded-xl border border-line bg-subtle/70 p-4 text-left text-xs text-fg-secondary", children: d })
      ]
    }
  );
}
const co = {
  brand: "bg-brand text-brand-foreground",
  info: "bg-sky-600 text-white",
  warning: "bg-amber-500 text-slate-950",
  danger: "bg-red-600 text-white",
  success: "bg-emerald-600 text-white"
};
function Ud({
  tone: t = "brand",
  icon: r,
  children: a,
  action: s,
  closable: i = !0,
  onClose: d,
  className: l
}) {
  const [u, m] = $(!1);
  return u ? null : /* @__PURE__ */ n(
    "div",
    {
      role: "status",
      className: h(
        "flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium",
        co[t],
        l
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
          r && /* @__PURE__ */ e("span", { className: "shrink-0 opacity-90", children: r }),
          /* @__PURE__ */ e("span", { className: "truncate", children: a })
        ] }),
        /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-2", children: [
          s,
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭公告",
              onClick: () => {
                m(!0), d == null || d();
              },
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md opacity-85 transition hover:bg-black/15 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75",
              children: /* @__PURE__ */ e(be, { size: 13 })
            }
          )
        ] })
      ]
    }
  );
}
function Kd({
  open: t,
  onClose: r,
  images: a,
  initialIndex: s = 0
}) {
  const [i, d] = $(s), [l, u] = $(1), [m, o] = $(0), [p, c] = $(!1), v = t && a.length > 0, { dialogRef: w, mounted: b } = Dn({
    open: v,
    onClose: r,
    closeOnBackdrop: !1,
    closeOnEsc: !0,
    fullViewport: !0
  });
  if (X(() => {
    v && (d(s), u(1), o(0), c(!1));
  }, [s, v]), X(() => {
    if (!v || a.length <= 1) return;
    const x = (f) => {
      f.key === "ArrowLeft" ? (d((k) => (k - 1 + a.length) % a.length), u(1), o(0)) : f.key === "ArrowRight" && (d((k) => (k + 1) % a.length), u(1), o(0));
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [a.length, v]), !b || a.length === 0) return null;
  const g = a[i] ?? a[0];
  return /* @__PURE__ */ n(
    "dialog",
    {
      ref: w,
      "aria-label": g.alt ?? "图片预览",
      "data-dialog-variant": "lightbox",
      onClick: (x) => {
        x.target === x.currentTarget && r();
      },
      className: "tk-dialog items-center justify-center bg-slate-950/85 p-6 backdrop-blur-md",
      children: [
        /* @__PURE__ */ n("div", { className: "fixed right-5 top-5 z-20 flex items-center gap-2", children: [
          /* @__PURE__ */ n("span", { className: "rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white/90", children: [
            i + 1,
            " / ",
            a.length
          ] }),
          /* @__PURE__ */ e(
            At,
            {
              label: "关闭预览",
              variant: "secondary",
              size: "sm",
              autoFocus: !0,
              onClick: r,
              className: "border-white/15 bg-white/10 text-white hover:bg-white/20",
              children: /* @__PURE__ */ e(be, { size: 15 })
            }
          )
        ] }),
        a.length > 1 && /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "上一张",
              onClick: () => {
                d((x) => (x - 1 + a.length) % a.length), u(1), o(0);
              },
              className: "fixed left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e($r, { size: 20 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "下一张",
              onClick: () => {
                d((x) => (x + 1) % a.length), u(1), o(0);
              },
              className: "fixed right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(yt, { size: 20 })
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            className: h(
              "flex items-center justify-center",
              p ? "h-[76dvh] w-[84vw]" : "max-h-[78dvh] max-w-[88vw]"
            ),
            children: /* @__PURE__ */ e(
              "img",
              {
                src: g.src,
                alt: g.alt ?? "图片预览",
                onLoad: (x) => {
                  const f = x.currentTarget;
                  (f.clientWidth === 0 || f.clientHeight === 0) && c(!0);
                },
                style: { transform: `scale(${l}) rotate(${m}deg)` },
                className: h(
                  "rounded-xl object-contain transition-transform duration-200",
                  p ? "h-full w-full" : "max-h-[76dvh] max-w-[84vw] shadow-2xl"
                )
              },
              g.src
            )
          }
        ),
        g.caption && /* @__PURE__ */ e("div", { className: "mt-3 text-xs font-medium text-white/80", children: g.caption }),
        /* @__PURE__ */ n("div", { className: "fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-900/90 px-3 py-1.5 text-white shadow-xl backdrop-blur", children: [
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "缩小",
              onClick: () => u((x) => Math.max(0.5, Number((x - 0.25).toFixed(2)))),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(As, { size: 15 })
            }
          ),
          /* @__PURE__ */ n("span", { className: "w-12 text-center font-mono text-xs tabular-nums", children: [
            Math.round(l * 100),
            "%"
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "放大",
              onClick: () => u((x) => Math.min(3, Number((x + 0.25).toFixed(2)))),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(Es, { size: 15 })
            }
          ),
          /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-white/20" }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "旋转 90 度",
              onClick: () => o((x) => x + 90),
              className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80",
              children: /* @__PURE__ */ e(Is, { size: 15 })
            }
          )
        ] })
      ]
    }
  );
}
const is = {
  brand: "bg-brand text-brand-foreground",
  danger: "bg-red-600 text-white dark:bg-red-500",
  warning: "bg-amber-500 text-slate-950",
  success: "bg-emerald-600 text-white dark:bg-emerald-500",
  info: "bg-sky-600 text-white dark:bg-sky-500",
  neutral: "bg-muted text-fg"
};
function uo(t, r) {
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
      return r ? "bg-brand text-brand-foreground" : "bg-muted text-fg-muted";
  }
}
function dr(t, r = !1) {
  return t == null || t === !1 || t === "" ? null : typeof t == "number" ? r && t === 0 ? null : t > 99 ? "99+" : String(t) : t;
}
function ls(t) {
  const r = dr(t, !0);
  return typeof r == "string" || typeof r == "number" ? `（${r}）` : "";
}
function os(t) {
  const r = [], a = /* @__PURE__ */ new Map();
  for (const s of t)
    if (s.group) {
      let i = a.get(s.group);
      i || (i = { group: s.group, items: [] }, a.set(s.group, i), r.push(i)), i.items.push(s);
    } else {
      const i = r[r.length - 1];
      i && !i.group ? i.items.push(s) : r.push({ items: [s] });
    }
  return r;
}
function mo({
  items: t,
  activeId: r,
  onChange: a,
  maxVisible: s = 5,
  onOverflowClick: i,
  overflowLabel: d = "更多",
  className: l
}) {
  const u = Math.max(2, s), m = t.filter((w) => w.showInBottomBar !== !1), o = !!i && m.length > u, p = o ? m.slice(0, u - 1) : m.slice(0, u), c = new Set(p.map((w) => w.id)), v = o && t.some((w) => !w.onClick && w.id === r && !c.has(w.id));
  return /* @__PURE__ */ n(
    "nav",
    {
      "aria-label": "底部主导航",
      "data-testid": "bottom-nav-bar",
      className: h(
        "flex shrink-0 items-center justify-around border-t border-line bg-surface/95 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-md",
        l
      ),
      children: [
        p.map((w) => {
          const b = !w.onClick && w.id === r, g = dr(w.badge, !0);
          return /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              disabled: w.disabled,
              "data-testid": w.testId,
              "aria-label": `${w.label}${ls(w.badge)}`,
              "aria-current": b ? "page" : void 0,
              onClick: () => {
                w.onClick ? w.onClick() : a(w.id);
              },
              className: h(
                "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                w.disabled && "cursor-not-allowed opacity-40"
              ),
              children: [
                /* @__PURE__ */ n(
                  "span",
                  {
                    className: h(
                      "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                      b ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-subtle group-hover:text-fg"
                    ),
                    children: [
                      w.icon,
                      g !== null && /* @__PURE__ */ e(
                        "span",
                        {
                          "aria-hidden": "true",
                          className: h(
                            "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums",
                            is[w.badgeTone ?? "brand"]
                          ),
                          children: g
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: h(
                      "max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors",
                      b ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                    ),
                    children: w.shortLabel ?? w.label
                  }
                )
              ]
            },
            w.id
          );
        }),
        o && i && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            "data-testid": "bottom-nav-more",
            "aria-label": d,
            "aria-haspopup": "dialog",
            onClick: i,
            className: "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: h(
                    "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                    v ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-subtle group-hover:text-fg"
                  ),
                  children: /* @__PURE__ */ e(Dr, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ e(
                "span",
                {
                  className: h(
                    "max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors",
                    v ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                  ),
                  children: d
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function da({
  items: t,
  activeId: r,
  onChange: a,
  header: s,
  fab: i,
  footer: d,
  className: l
}) {
  const u = le(
    () => t.filter((o) => o.showInRail !== !1),
    [t]
  ), m = le(() => os(u), [u]);
  return /* @__PURE__ */ n(
    "aside",
    {
      "aria-label": "导航轨",
      "data-testid": "navigation-rail",
      className: h(
        "flex w-[76px] shrink-0 flex-col items-center border-r border-line bg-surface pb-2.5",
        l
      ),
      children: [
        s && /* @__PURE__ */ e(
          "div",
          {
            "data-testid": "navigation-rail-header",
            className: "flex h-14 w-full shrink-0 items-center justify-center border-b border-line",
            children: s
          }
        ),
        i && /* @__PURE__ */ e("div", { className: "mt-3 mb-2.5 flex justify-center px-1.5", children: i }),
        /* @__PURE__ */ e("nav", { className: "flex w-full flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5 tk-scrollbar", children: m.map((o, p) => /* @__PURE__ */ n("div", { className: "flex w-full flex-col items-center gap-1", children: [
          p > 0 && /* @__PURE__ */ e("div", { className: "my-1 h-px w-8 shrink-0 bg-line", "aria-hidden": "true" }),
          o.items.map((c) => {
            const v = !c.onClick && c.id === r, w = dr(c.badge, !0);
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                disabled: c.disabled,
                title: c.label,
                "data-testid": c.testId,
                "aria-label": `${c.label}${ls(c.badge)}`,
                "aria-current": v ? "page" : void 0,
                onClick: () => {
                  c.onClick ? c.onClick() : a(c.id);
                },
                className: h(
                  "group flex w-full flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  c.disabled && "cursor-not-allowed opacity-40"
                ),
                children: [
                  /* @__PURE__ */ n(
                    "span",
                    {
                      className: h(
                        "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-colors duration-150",
                        v ? "bg-brand-soft text-brand-text dark:bg-brand/25" : "text-fg-muted group-hover:bg-muted group-hover:text-fg"
                      ),
                      children: [
                        c.icon,
                        w !== null && /* @__PURE__ */ e(
                          "span",
                          {
                            "aria-hidden": "true",
                            className: h(
                              "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold leading-none tabular-nums",
                              is[c.badgeTone ?? "brand"]
                            ),
                            children: w
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ e(
                    "span",
                    {
                      className: h(
                        "max-w-full truncate px-0.5 text-[10.5px] leading-tight",
                        v ? "font-semibold text-brand-text" : "font-medium text-fg-muted"
                      ),
                      children: c.shortLabel ?? c.label
                    }
                  )
                ]
              },
              c.id
            );
          })
        ] }, o.group ?? `seg-${p}`)) }),
        d && /* @__PURE__ */ e(
          "div",
          {
            "data-testid": "navigation-rail-footer",
            className: "mt-2 flex w-full shrink-0 flex-col items-center border-t border-line px-1.5 pt-2",
            children: d
          }
        )
      ]
    }
  );
}
const fo = {
  auto: "max-h-[88dvh]",
  half: "h-[56dvh] max-h-[88dvh]",
  full: "h-[88dvh] max-h-[92dvh]"
}, bo = 'button, a, input, select, textarea, [role="button"]';
function po({
  open: t,
  onOpenChange: r,
  title: a,
  description: s,
  headerExtra: i,
  footer: d,
  children: l,
  height: u = "auto",
  dismissible: m = !0,
  bodyClassName: o,
  className: p,
  testId: c
}) {
  const v = ke(), w = ke(), [b, g] = $(0), [x, f] = $(!1), k = V(null), { dialogRef: N, mounted: z, closedbyAttr: j } = Dn({
    open: t,
    onClose: () => r(!1),
    closeOnBackdrop: m,
    closeOnEsc: m
  });
  if (!z) return null;
  const M = (I) => {
    if (!m || I.button !== 0 && I.pointerType === "mouse") return;
    const E = I.target;
    if (!(E != null && E.closest(bo))) {
      k.current = {
        startY: I.clientY,
        lastY: I.clientY,
        lastTime: performance.now(),
        velocity: 0
      }, f(!0);
      try {
        I.currentTarget.setPointerCapture(I.pointerId);
      } catch {
      }
    }
  }, y = (I) => {
    const E = k.current;
    if (!E) return;
    const A = performance.now(), F = Math.max(1, A - E.lastTime);
    E.velocity = (I.clientY - E.lastY) / F, E.lastY = I.clientY, E.lastTime = A, g(Math.max(0, I.clientY - E.startY));
  }, T = (I) => {
    var D;
    const E = k.current;
    if (!E) return;
    const A = I ? Math.max(0, I.clientY - E.startY) : Math.max(0, E.lastY - E.startY), F = ((D = N.current) == null ? void 0 : D.getBoundingClientRect().height) ?? 320, B = Math.max(88, Math.min(180, F * 0.28)), L = A > B || A > 40 && E.velocity > 0.5;
    k.current = null, f(!1), g(0), L && r(!1);
  }, O = !!(a || s || i);
  return /* @__PURE__ */ n(
    "dialog",
    {
      ref: N,
      closedby: j,
      "aria-labelledby": a ? v : void 0,
      "aria-describedby": s ? w : void 0,
      "aria-label": a ? void 0 : "底部面板",
      "data-testid": c,
      "data-dialog-variant": "sheet",
      "data-sheet-height": u,
      "data-dragging": x ? "true" : void 0,
      style: x ? { transform: `translateY(${b}px)`, transition: "none" } : b > 0 ? { transform: `translateY(${b}px)` } : void 0,
      className: h(
        "tk-dialog w-full max-w-2xl overflow-hidden rounded-t-[22px] border-x border-t border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
        fo[u],
        p
      ),
      children: [
        /* @__PURE__ */ n(
          "div",
          {
            onPointerDown: M,
            onPointerMove: y,
            onPointerUp: (I) => T(I),
            onPointerCancel: () => T(),
            className: h(
              "shrink-0 select-none",
              m && "cursor-grab touch-none active:cursor-grabbing"
            ),
            children: [
              m && /* @__PURE__ */ e("div", { className: "flex flex-col items-center pt-2.5 pb-1", children: /* @__PURE__ */ e("span", { "aria-hidden": "true", className: "h-1 w-9 rounded-full bg-line-strong" }) }),
              O && /* @__PURE__ */ n(
                "div",
                {
                  className: h(
                    "flex items-start justify-between gap-3 border-b border-line px-4 pb-3",
                    m ? "pt-1" : "pt-4"
                  ),
                  children: [
                    /* @__PURE__ */ n("div", { className: "min-w-0", children: [
                      a && /* @__PURE__ */ e("h2", { id: v, className: "tk-heading-balance text-[15px] font-bold text-fg", children: a }),
                      s && /* @__PURE__ */ e("p", { id: w, className: "mt-0.5 text-xs text-fg-muted", children: s })
                    ] }),
                    /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                      i,
                      m && /* @__PURE__ */ e(At, { label: "关闭", size: "sm", onClick: () => r(!1), children: /* @__PURE__ */ e(be, { size: 16 }) })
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
            className: h(
              "min-h-0 flex-1 overflow-y-auto px-4 py-4 tk-scrollbar tk-scrollbar-stable",
              !d && "pb-[max(1rem,env(safe-area-inset-bottom))]",
              o
            ),
            children: l
          }
        ),
        d && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center justify-end gap-2 border-t border-line px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]", children: d })
      ]
    }
  );
}
function Vd({
  open: t,
  onOpenChange: r,
  title: a,
  description: s,
  headerExtra: i,
  size: d = "md",
  tone: l = "default",
  presentation: u = "auto",
  height: m = "auto",
  dismissible: o = !0,
  footer: p,
  children: c,
  bodyClassName: v,
  className: w,
  testId: b
}) {
  const { isCompact: g } = vn();
  return u === "sheet" || u === "auto" && g ? /* @__PURE__ */ e(
    po,
    {
      open: t,
      onOpenChange: r,
      title: a,
      description: s,
      headerExtra: i,
      height: m,
      dismissible: o,
      footer: p,
      bodyClassName: v,
      className: w,
      testId: b,
      children: c
    }
  ) : /* @__PURE__ */ e(
    Jt,
    {
      open: t,
      onOpenChange: r,
      title: a,
      description: s,
      headerExtra: i,
      size: d,
      tone: l,
      mobileSheet: !1,
      closeOnBackdrop: o,
      closeOnEsc: o,
      footer: p,
      bodyClassName: v,
      className: w,
      testId: b,
      children: c
    }
  );
}
function ho({
  brand: t,
  compactBrand: r,
  items: a,
  activeId: s,
  onChange: i,
  createLabel: d = "新建",
  onCreate: l,
  createLoading: u = !1,
  createDisabled: m = !1,
  createSlot: o,
  compactCreatePlacement: p = "fab",
  breakpoints: c,
  collapsible: v = !1,
  collapsed: w,
  defaultCollapsed: b = !1,
  onCollapsedChange: g,
  drawerOpen: x,
  onDrawerOpenChange: f,
  drawerScope: k = "container",
  topbarLeft: N,
  topbarRight: z,
  sidebarExtra: j,
  sidebarFooter: M,
  railFooter: y,
  forceWidthClass: T,
  children: O,
  className: I
}) {
  const E = V(null), A = xl(E, !0, c), F = T ?? A.widthClass, [B, L] = $(!1), D = x ?? B, C = (ye) => {
    x === void 0 && L(ye), f == null || f(ye);
  }, [H, _] = $(b), J = w ?? H, U = (ye) => {
    w === void 0 && _(ye), g == null || g(ye);
  }, Q = F === "expanded" && J, te = {
    widthClass: F,
    collapsed: Q,
    closeDrawer: () => C(!1)
  }, ne = (ye) => typeof ye == "function" ? ye(te) : ye, re = (ye) => {
    i(ye), C(!1);
  }, Z = (ye) => {
    ye.disabled || (ye.onClick ? ye.onClick() : i(ye.id), C(!1));
  }, pe = le(() => os(a), [a]), Te = u || m, q = o ? ne(o) : l ? /* @__PURE__ */ e(
    "button",
    {
      type: "button",
      title: d,
      "aria-label": d,
      disabled: Te,
      onClick: l,
      className: "inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary",
      children: u ? /* @__PURE__ */ e(lt, { size: 17, className: "animate-spin" }) : /* @__PURE__ */ e(nt, { size: 18 })
    }
  ) : void 0, Ze = ne(j), rt = ne(M), Be = /* @__PURE__ */ n("div", { className: "flex h-full flex-col", children: [
    (o || l) && /* @__PURE__ */ e("div", { className: "p-3", children: o ? ne(o) : /* @__PURE__ */ e(
      Y,
      {
        variant: "primary",
        size: "sm",
        block: !0,
        loading: u,
        disabled: m,
        leadingIcon: /* @__PURE__ */ e(nt, { size: 14 }),
        onClick: () => {
          C(!1), l == null || l();
        },
        children: d
      }
    ) }),
    /* @__PURE__ */ n("nav", { className: "flex-1 overflow-y-auto px-2.5 pb-3 tk-scrollbar", "aria-label": "主导航", children: [
      pe.map((ye, Ue) => /* @__PURE__ */ n("div", { className: h(Ue > 0 && "mt-3"), children: [
        ye.group && /* @__PURE__ */ e("div", { className: "mb-1 px-2.5 text-[11px] font-semibold tracking-wide text-fg-dim", children: ye.group }),
        /* @__PURE__ */ e("div", { className: "space-y-0.5", children: ye.items.map((Ie) => {
          const Me = !Ie.onClick && Ie.id === s, Le = dr(Ie.badge, !1);
          return /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              disabled: Ie.disabled,
              "data-testid": Ie.testId,
              "aria-current": Me ? "page" : void 0,
              onClick: () => Z(Ie),
              className: h(
                "flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                Me ? "bg-muted font-medium text-brand-text" : "font-normal text-fg-secondary hover:bg-subtle hover:text-fg",
                Ie.disabled && "cursor-not-allowed opacity-45"
              ),
              children: [
                /* @__PURE__ */ n("span", { className: "flex min-w-0 items-center gap-2.5", children: [
                  /* @__PURE__ */ e("span", { className: "shrink-0 opacity-85", children: Ie.icon }),
                  /* @__PURE__ */ e("span", { className: "truncate", children: Ie.label })
                ] }),
                Le !== null && /* @__PURE__ */ e(
                  "span",
                  {
                    className: h(
                      "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none tabular-nums",
                      uo(Ie.badgeTone, Me)
                    ),
                    children: Le
                  }
                )
              ]
            },
            Ie.id
          );
        }) })
      ] }, ye.group ?? `seg-${Ue}`)),
      Ze && /* @__PURE__ */ e("div", { className: "mt-3 border-t border-line pt-3", children: Ze })
    ] }),
    rt && /* @__PURE__ */ e("div", { className: "shrink-0 border-t border-line", children: rt })
  ] }), Ae = F === "compact" && p === "fab" && !!l, _e = F === "compact" && p === "topbar" && !!(o || l);
  return /* @__PURE__ */ n(
    "div",
    {
      ref: E,
      "data-width-class": F,
      "data-sidebar-collapsed": Q ? "true" : void 0,
      className: h(
        "relative flex h-full min-h-[420px] w-full overflow-hidden bg-canvas text-fg",
        I
      ),
      children: [
        F === "expanded" && (Q ? /* @__PURE__ */ e(
          da,
          {
            items: a,
            activeId: s,
            onChange: re,
            header: /* @__PURE__ */ e(
              At,
              {
                label: "展开侧栏",
                size: "sm",
                "data-testid": "adaptive-sidebar-expand",
                onClick: () => U(!1),
                children: /* @__PURE__ */ e($s, { size: 16 })
              }
            ),
            fab: q,
            footer: y
          }
        ) : /* @__PURE__ */ n("aside", { className: "flex w-[240px] shrink-0 flex-col border-r border-line bg-surface", children: [
          /* @__PURE__ */ n("div", { className: "flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line px-3.5", children: [
            /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: t }),
            v && /* @__PURE__ */ e(
              At,
              {
                label: "收起侧栏",
                size: "sm",
                "data-testid": "adaptive-sidebar-collapse",
                onClick: () => U(!0),
                children: /* @__PURE__ */ e(Ms, { size: 15 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "min-h-0 flex-1", children: Be })
        ] })),
        F === "medium" && /* @__PURE__ */ e(
          da,
          {
            items: a,
            activeId: s,
            onChange: re,
            header: /* @__PURE__ */ e(At, { label: "展开导航抽屉", size: "sm", onClick: () => C(!0), children: /* @__PURE__ */ e(Yr, { size: 16 }) }),
            fab: q,
            footer: y
          }
        ),
        /* @__PURE__ */ n("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ n(
            "header",
            {
              className: h(
                "flex shrink-0 items-center justify-between gap-2 border-b border-line bg-surface",
                F === "compact" ? "h-[52px] px-3" : "h-14 px-5"
              ),
              children: [
                /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
                  F === "compact" && /* @__PURE__ */ e(At, { label: "打开导航菜单", size: "sm", onClick: () => C(!0), children: /* @__PURE__ */ e(Yr, { size: 16 }) }),
                  F === "compact" && r,
                  N
                ] }),
                /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                  _e && (o ? ne(o) : /* @__PURE__ */ e(
                    Y,
                    {
                      variant: "primary",
                      size: "sm",
                      loading: u,
                      disabled: m,
                      leadingIcon: /* @__PURE__ */ e(nt, { size: 14 }),
                      onClick: l,
                      children: d
                    }
                  )),
                  z
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e(
            "main",
            {
              className: h(
                "relative min-h-0 flex-1 overflow-y-auto tk-scrollbar",
                Ae && "pb-20"
              ),
              children: O
            }
          ),
          F === "compact" && /* @__PURE__ */ n(ae, { children: [
            Ae && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: d,
                "aria-label": d,
                disabled: Te,
                onClick: l,
                className: "absolute right-4 bottom-[74px] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-brand-foreground shadow-tk-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:cursor-not-allowed disabled:opacity-50 tk-btn-primary",
                children: u ? /* @__PURE__ */ e(lt, { size: 19, className: "animate-spin" }) : /* @__PURE__ */ e(nt, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(
              mo,
              {
                items: a,
                activeId: s,
                onChange: re,
                onOverflowClick: () => C(!0)
              }
            )
          ] })
        ] }),
        F !== "expanded" && /* @__PURE__ */ e(
          or,
          {
            open: D,
            onClose: () => C(!1),
            side: "left",
            size: "sm",
            contained: k === "container",
            title: t,
            bodyClassName: "p-0",
            testId: "adaptive-nav-drawer",
            children: Be
          }
        )
      ]
    }
  );
}
function er({ size: t = 28, className: r }) {
  const s = `tk-logo-${ke().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return /* @__PURE__ */ n(
    "svg",
    {
      className: h("shrink-0", r),
      viewBox: "0 0 128 128",
      width: t,
      height: t,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ n("linearGradient", { id: s, x1: "0", y1: "0", x2: "128", y2: "128", gradientUnits: "userSpaceOnUse", children: [
          /* @__PURE__ */ e("stop", { offset: "0", style: { stopColor: "rgb(var(--tkui-brand))" } }),
          /* @__PURE__ */ e("stop", { offset: "1", style: { stopColor: "rgb(var(--tkui-brand-deep))" } })
        ] }) }),
        /* @__PURE__ */ e("rect", { width: "128", height: "128", rx: "30", fill: `url(#${s})` }),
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
const xo = "https://tokeny-ai.com/membership", Wd = "https://tokeny-ai.com", Gd = "https://tokeny-ai.com/auth/sso", ca = 100;
function ua(t, r = "Tokeny 统一账号") {
  const a = (t ?? "").trim();
  return !a || a.toLowerCase().endsWith("@sso.tokeny.local") ? r : a;
}
function go(t, r = ca) {
  if (typeof t != "number" || !Number.isFinite(t)) return "--";
  const a = r && r > 0 ? r : ca, s = t / a;
  return Number.isInteger(s) ? s.toLocaleString("zh-CN") : s.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
const vo = [
  { id: "lumagrid", name: "光格", nameEn: "LumaGrid", description: "AI 视觉工作流与高清图像修图台", href: "https://lumagrid.tokeny-ai.com" },
  { id: "inkgrid", name: "墨格", nameEn: "InkGrid", description: "专业打印报表与可视化模板设计器", href: "https://inkgrid.tokeny-ai.com" },
  { id: "phasegrid", name: "序格", nameEn: "PhaseGrid", description: "甘特图排期与 AI 项目进度管家", href: "https://phasegrid.tokeny-ai.com" },
  { id: "diagramforge", name: "绘界", nameEn: "DiagramForge", description: "架构图、思维导图与可视化协作画布", href: "https://diagramforge.tokeny-ai.com" },
  { id: "taskgrid", name: "事格", nameEn: "TaskGrid", description: "多视图敏捷任务、看板与团队协同", href: "https://taskgrid.tokeny-ai.com" },
  { id: "tomegrid", name: "典格", nameEn: "TomeGrid", description: "实时协同知识库、脱敏对外交付门户与 AI 文档中心", href: "https://tomegrid.tokeny-ai.com" }
];
function ds({
  current: t = "diagramforge",
  apps: r = vo,
  align: a = "start",
  className: s,
  onSelect: i
}) {
  const [d, l] = $(!1), u = V(null), m = V(null);
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ e(
      "button",
      {
        ref: u,
        type: "button",
        title: "切换 Tokeny 产品矩阵",
        "aria-label": "切换 Tokeny 产品",
        "aria-haspopup": "menu",
        "aria-expanded": d,
        onClick: () => l((o) => !o),
        className: h(
          "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          s
        ),
        children: /* @__PURE__ */ e(Ls, { size: 16 })
      }
    ),
    /* @__PURE__ */ n(
      We,
      {
        open: d,
        onClose: () => l(!1),
        triggerRef: u,
        floatingRef: m,
        placement: "bottom",
        align: a,
        minWidth: 276,
        estimatedHeight: 280,
        popoverMode: "auto",
        role: "menu",
        "aria-label": "Tokeny 产品矩阵",
        onKeyDown: (o) => {
          Lt(o, m.current, '[role="menuitem"]', {
            orientation: "vertical",
            loop: !0
          });
        },
        className: "w-[276px] rounded-2xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ e("div", { className: "px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim", children: "Tokeny 产品矩阵" }),
          /* @__PURE__ */ e("div", { className: "space-y-1", children: r.map((o) => {
            const p = o.id === t;
            return /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  i ? i(o) : !p && o.href && window.open(o.href, "_blank", "noopener,noreferrer"), l(!1);
                },
                className: h(
                  "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition focus-visible:bg-muted focus-visible:outline-none",
                  p ? "bg-brand-soft/70 text-brand-text dark:bg-brand/20" : "hover:bg-muted"
                ),
                children: [
                  /* @__PURE__ */ n("span", { className: "min-w-0", children: [
                    /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5 text-[13px] font-semibold text-fg", children: [
                      /* @__PURE__ */ e("span", { children: o.name }),
                      o.nameEn && /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-dim", children: o.nameEn })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] text-fg-muted", children: o.description })
                  ] }),
                  p && /* @__PURE__ */ e(it, { size: "sm", tone: "brand", children: "当前" })
                ]
              },
              o.id
            );
          }) })
        ]
      }
    )
  ] });
}
function Hr({
  points: t,
  pointsPerCredit: r = 1,
  lowThreshold: a = 50,
  href: s,
  onClick: i,
  testId: d,
  className: l
}) {
  const u = typeof t == "number" && Number.isFinite(t), m = u ? t / (r > 0 ? r : 1) : 0, o = u && m <= a, p = u ? `${go(t, r)} 积分` : "领取积分", c = h(
    "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
    o ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300",
    l
  );
  return s && !i ? /* @__PURE__ */ n(
    "a",
    {
      href: s,
      target: "_blank",
      rel: "noopener noreferrer",
      "data-testid": d,
      className: c,
      title: "查看或充值 Tokeny 积分",
      children: [
        /* @__PURE__ */ e(bn, { size: 13, className: "shrink-0" }),
        /* @__PURE__ */ e("span", { children: p })
      ]
    }
  ) : /* @__PURE__ */ n("button", { type: "button", "data-testid": d, onClick: i, className: c, children: [
    /* @__PURE__ */ e(bn, { size: 13, className: "shrink-0" }),
    /* @__PURE__ */ e("span", { children: p })
  ] });
}
function Yd({
  user: t,
  isGuest: r = !1,
  loginHref: a,
  membershipUrl: s = xo,
  onLogin: i,
  onOpenAdmin: d,
  onLogout: l,
  extraItems: u = [],
  testId: m = "account-menu-btn",
  className: o
}) {
  var x;
  const [p, c] = $(!1), v = V(null), w = V(null);
  if (!t || r)
    return /* @__PURE__ */ e(
      Y,
      {
        variant: "primary",
        size: "sm",
        "data-testid": m,
        leadingIcon: /* @__PURE__ */ e(wr, { size: 13 }),
        onClick: () => {
          i ? i() : a && (window.location.href = a);
        },
        className: o,
        children: "登录"
      }
    );
  const b = ((x = t.displayName) == null ? void 0 : x.trim()) || ua(t.email, "Tokeny 用户"), g = ua(t.email, "Tokeny 统一账号");
  return /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n(
      "button",
      {
        ref: v,
        type: "button",
        "data-testid": m,
        "aria-haspopup": "menu",
        "aria-expanded": p,
        onClick: () => c((f) => !f),
        className: h(
          "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          o
        ),
        children: [
          /* @__PURE__ */ e(yn, { name: b, src: t.avatarUrl ?? void 0, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
          /* @__PURE__ */ e("span", { className: "hidden max-w-[96px] truncate sm:inline", children: b }),
          /* @__PURE__ */ e(ut, { size: 13, className: h("text-fg-dim transition-transform duration-150", p && "rotate-180") })
        ]
      }
    ),
    /* @__PURE__ */ n(
      We,
      {
        open: p,
        onClose: () => c(!1),
        triggerRef: v,
        floatingRef: w,
        placement: "bottom",
        align: "end",
        minWidth: 224,
        estimatedHeight: 220,
        popoverMode: "auto",
        role: "menu",
        "aria-label": "账号菜单",
        onKeyDown: (f) => {
          Lt(f, w.current, '[role="menuitem"]', {
            orientation: "vertical",
            loop: !0
          });
        },
        className: "w-60 rounded-2xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        children: [
          /* @__PURE__ */ n("div", { className: "border-b border-line px-3 py-2.5", children: [
            /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-semibold text-fg", children: b }),
            /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[11px] text-fg-muted", children: g })
          ] }),
          /* @__PURE__ */ n("div", { className: "py-1", children: [
            u.map((f) => /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  c(!1), f.onClick();
                },
                className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  f.icon,
                  /* @__PURE__ */ e("span", { children: f.label })
                ]
              },
              f.key
            )),
            d && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                role: "menuitem",
                onClick: () => {
                  c(!1), d();
                },
                className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  /* @__PURE__ */ e(Fs, { size: 14, className: "text-fg-muted" }),
                  /* @__PURE__ */ e("span", { children: "空间与团队管理" })
                ]
              }
            ),
            s && /* @__PURE__ */ n(
              "a",
              {
                href: s,
                target: "_blank",
                rel: "noopener noreferrer",
                role: "menuitem",
                onClick: () => c(!1),
                className: "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg focus-visible:bg-subtle focus-visible:outline-none",
                children: [
                  /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-2", children: [
                    /* @__PURE__ */ e(Os, { size: 14, className: "text-amber-500" }),
                    /* @__PURE__ */ e("span", { children: "Tokeny 会员与积分" })
                  ] }),
                  /* @__PURE__ */ e(jn, { size: 12, className: "text-fg-dim" })
                ]
              }
            )
          ] }),
          l && /* @__PURE__ */ e("div", { className: "border-t border-line pt-1", children: /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              role: "menuitem",
              onClick: () => {
                c(!1), l();
              },
              className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-red-600 transition hover:bg-red-500/10 focus-visible:bg-red-500/10 focus-visible:outline-none dark:text-red-400",
              children: [
                /* @__PURE__ */ e(Rs, { size: 14 }),
                /* @__PURE__ */ e("span", { children: "退出登录" })
              ]
            }
          ) })
        ]
      }
    )
  ] });
}
function qd({
  name: t,
  email: r,
  avatarSrc: a,
  onClick: s
}) {
  return /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      onClick: s,
      className: "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
      children: [
        /* @__PURE__ */ e(yn, { name: t, src: a, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
        /* @__PURE__ */ e("span", { className: "max-w-[96px] truncate", children: t }),
        r && /* @__PURE__ */ e("span", { className: "hidden text-[11px] font-normal text-fg-dim md:inline", children: r }),
        /* @__PURE__ */ e(ut, { size: 13, className: "text-fg-dim" })
      ]
    }
  );
}
function Zd({
  productName: t,
  productNameEn: r,
  currentApp: a,
  nav: s = [],
  onLogin: i,
  onPrimaryAction: d,
  primaryLabel: l = "开始使用"
}) {
  return /* @__PURE__ */ e("header", { className: "flex h-16 w-full items-center border-b border-line bg-surface/95 px-5 backdrop-blur", children: /* @__PURE__ */ n("div", { className: "mx-auto flex w-full max-w-6xl items-center justify-between gap-4", children: [
    /* @__PURE__ */ n("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ e(ds, { current: a }),
      /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
      /* @__PURE__ */ e(er, { size: 26 }),
      /* @__PURE__ */ e("span", { className: "text-sm font-bold text-fg", children: t }),
      r && /* @__PURE__ */ e("span", { className: "hidden text-xs text-fg-dim sm:inline", children: r })
    ] }),
    /* @__PURE__ */ e("nav", { className: "hidden items-center gap-6 md:flex", "aria-label": "主导航", children: s.map((u, m) => /* @__PURE__ */ e(
      "a",
      {
        href: u.href,
        className: "shrink-0 whitespace-nowrap rounded text-[13px] font-medium text-fg-secondary transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
        children: u.label
      },
      `${u.href}-${m}`
    )) }),
    /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e(Y, { variant: "ghost", size: "sm", onClick: i, children: "登录" }),
      /* @__PURE__ */ e(Y, { variant: "primary", size: "sm", onClick: d, children: l })
    ] })
  ] }) });
}
function Jd({
  productName: t,
  currentApp: r,
  createLabel: a = "新建项目",
  onCreate: s,
  nav: i,
  activeNavId: d,
  onNavChange: l,
  topbarLeft: u,
  topbarRight: m,
  railFooter: o,
  children: p,
  className: c
}) {
  return /* @__PURE__ */ e(
    ho,
    {
      brand: /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(ds, { current: r }),
        /* @__PURE__ */ e(er, { size: 22 }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-bold text-fg", children: t })
      ] }),
      compactBrand: /* @__PURE__ */ e(er, { size: 22 }),
      items: i.map((v) => ({
        id: v.id,
        label: v.label,
        icon: v.icon ?? /* @__PURE__ */ e(Ye, { size: 15 }),
        badge: v.badge,
        disabled: v.disabled
      })),
      activeId: d,
      onChange: (v) => l == null ? void 0 : l(v),
      createLabel: a,
      onCreate: s,
      topbarLeft: u,
      topbarRight: m,
      sidebarFooter: o ? /* @__PURE__ */ e("div", { className: "p-3 text-xs text-fg-muted", children: o }) : void 0,
      className: h("rounded-2xl border border-line", c),
      children: /* @__PURE__ */ e("div", { className: "p-4 sm:p-5", children: p })
    }
  );
}
function Xd({
  documentTitle: t,
  onBack: r,
  toolbar: a,
  aiOpen: s = !1,
  onToggleAi: i,
  aiPanel: d,
  points: l,
  userName: u = "林一",
  statusLeft: m,
  statusRight: o,
  canvasDark: p = !1,
  children: c,
  className: v
}) {
  return /* @__PURE__ */ n("div", { className: h("flex min-h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas text-fg", v), children: [
    /* @__PURE__ */ n("header", { className: "flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-3", children: [
      /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(Y, { variant: "ghost", size: "sm", leadingIcon: /* @__PURE__ */ e(Ps, { size: 14 }), onClick: r, children: "工作台" }),
        /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: t })
      ] }),
      /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        a,
        i && /* @__PURE__ */ e(
          Y,
          {
            variant: s ? "soft" : "secondary",
            size: "sm",
            leadingIcon: /* @__PURE__ */ e(Ye, { size: 13 }),
            onClick: i,
            children: "AI 助手"
          }
        ),
        l !== void 0 && /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-line" }),
          /* @__PURE__ */ e(Hr, { points: l })
        ] }),
        /* @__PURE__ */ e(At, { label: u, size: "sm", className: "rounded-full", children: /* @__PURE__ */ e(yn, { name: u, size: "sm", className: "h-7 w-7 border-0" }) })
      ] })
    ] }),
    /* @__PURE__ */ n("div", { className: "flex min-h-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: h(
            "relative flex-1 overflow-auto p-4 tk-scrollbar",
            p ? "bg-[#181b22] text-slate-100" : "bg-canvas"
          ),
          children: c
        }
      ),
      s && d && /* @__PURE__ */ e("aside", { className: "w-[380px] shrink-0 overflow-hidden border-l border-line bg-surface", children: d })
    ] }),
    /* @__PURE__ */ n("footer", { className: "flex h-7 shrink-0 items-center justify-between border-t border-line bg-surface px-3 text-[11px] text-fg-muted", children: [
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: m }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: o })
    ] })
  ] });
}
const Ur = Ir(null);
let yo = 1;
function Qd({
  children: t,
  initialContexts: r = [],
  onActionSettled: a
}) {
  const [s, i] = $(() => {
    const A = {};
    for (const F of r) A[F.id] = F;
    return A;
  }), [d, l] = $({}), u = V({});
  u.current = d;
  const [m, o] = $([]), p = V([]);
  p.current = m;
  const [c, v] = $([]), w = V([]);
  w.current = c;
  const b = V(a);
  b.current = a;
  const g = Re((A) => (i((F) => ({ ...F, [A.id]: A })), () => {
    i((F) => {
      if (!(A.id in F)) return F;
      const B = { ...F };
      return delete B[A.id], B;
    });
  }), []), x = Re((A) => (l((F) => ({ ...F, [A.name]: A })), () => {
    l((F) => {
      if (F[A.name] !== A) return F;
      const B = { ...F };
      return delete B[A.name], B;
    });
  }), []), f = Re(async (A) => {
    var B, L, D;
    const F = u.current[A.actionName];
    if (!F) {
      const C = {
        ...A,
        status: "error",
        errorMessage: `未找到已注册动作：${A.actionName}`
      };
      return o((H) => H.filter((_) => _.id !== A.id)), v((H) => [C, ...H].slice(0, 12)), (B = b.current) == null || B.call(b, C), C;
    }
    o(
      (C) => C.map((H) => H.id === A.id ? { ...H, status: "running" } : H)
    );
    try {
      const C = await F.handler(A.args), H = {
        ...A,
        status: "applied",
        resultSummary: (C == null ? void 0 : C.summary) ?? `已执行「${F.title}」`,
        undo: C == null ? void 0 : C.undo
      };
      return o((_) => _.filter((J) => J.id !== A.id)), v((_) => [H, ..._].slice(0, 12)), (L = b.current) == null || L.call(b, H), H;
    } catch (C) {
      const H = {
        ...A,
        status: "error",
        errorMessage: C instanceof Error ? C.message : String(C)
      };
      return o((_) => _.filter((J) => J.id !== A.id)), v((_) => [H, ..._].slice(0, 12)), (D = b.current) == null || D.call(b, H), H;
    }
  }, []), k = Re(
    async (A, F = {}, B) => {
      const L = u.current[A];
      if (!L) return null;
      const D = {
        id: `ai-act-${yo++}`,
        actionName: L.name,
        title: L.title,
        description: (B == null ? void 0 : B.description) ?? L.description,
        args: F,
        createdAt: Date.now(),
        status: "pending"
      };
      return L.requiresApproval && !(B != null && B.bypassApproval) ? (o((C) => [...C, D]), D) : f(D);
    },
    [f]
  ), N = Re(
    async (A) => {
      const F = p.current.find((B) => B.id === A);
      !F || F.status === "running" || await f(F);
    },
    [f]
  ), z = Re((A) => {
    var L;
    const F = p.current.find((D) => D.id === A);
    if (!F) return;
    o((D) => D.filter((C) => C.id !== A));
    const B = { ...F, status: "rejected" };
    v((D) => [B, ...D].slice(0, 12)), (L = b.current) == null || L.call(b, B);
  }, []), j = Re(async () => {
    const A = [...p.current];
    for (const F of A)
      F.status === "pending" && await f(F);
  }, [f]), M = Re(() => {
    var B;
    const A = [...p.current];
    if (A.length === 0) return;
    o([]);
    const F = A.map((L) => ({ ...L, status: "rejected" }));
    v((L) => [...F, ...L].slice(0, 12));
    for (const L of F) (B = b.current) == null || B.call(b, L);
  }, []), y = Re(async (A) => {
    const F = w.current.find((B) => B.id === A);
    F != null && F.undo && (await F.undo(), v(
      (B) => B.map(
        (L) => L.id === A ? { ...L, undo: void 0, resultSummary: `${L.resultSummary ?? L.title}（已撤回）` } : L
      )
    ));
  }, []), T = le(
    () => Object.values(s).sort(
      (A, F) => (F.priority ?? 0) - (A.priority ?? 0) || A.id.localeCompare(F.id)
    ),
    [s]
  ), O = le(() => Object.values(d), [d]), I = Re(() => Object.values(u.current).map((A) => ({
    name: A.name,
    title: A.title,
    description: A.description,
    inputSchema: A.parameters ?? { type: "object", properties: {} },
    requiresApproval: !!A.requiresApproval
  })), []), E = le(
    () => ({
      contexts: T,
      actions: O,
      pendingActions: m,
      recentExecutions: c,
      registerContext: g,
      registerAction: x,
      invokeAction: k,
      approveAction: N,
      rejectAction: z,
      approveAll: j,
      rejectAll: M,
      undoExecution: y,
      getToolDefinitions: I
    }),
    [
      T,
      O,
      m,
      c,
      g,
      x,
      k,
      N,
      z,
      j,
      M,
      y,
      I
    ]
  );
  return /* @__PURE__ */ e(Ur.Provider, { value: E, children: t });
}
function $n() {
  return Tn(Ur);
}
function ec() {
  const t = Tn(Ur);
  if (!t)
    throw new Error("useAiWorkspace must be used within an <AiWorkspaceProvider>.");
  return t;
}
function cs(t) {
  if (t === void 0) return "";
  if (t === null || typeof t != "object") return String(t);
  try {
    return JSON.stringify(t);
  } catch {
    return "non-serializable";
  }
}
function tc(t, r = !0) {
  const a = $n(), s = a == null ? void 0 : a.registerContext, i = t == null ? void 0 : t.id, d = t == null ? void 0 : t.label, l = (t == null ? void 0 : t.value) ?? "", u = t == null ? void 0 : t.data, m = t == null ? void 0 : t.priority, o = V(u);
  o.current = u;
  const p = cs(u);
  X(() => {
    if (!(!s || !r || !i || !d))
      return s({ id: i, label: d, value: l, data: o.current, priority: m });
  }, [s, r, i, d, l, p, m]);
}
function nc(t, r = !0) {
  const a = $n(), s = a == null ? void 0 : a.registerAction, i = V(t.handler);
  i.current = t.handler;
  const d = V(t.parameters);
  d.current = t.parameters;
  const { name: l, title: u, description: m, parameters: o, requiresApproval: p } = t, c = cs(o);
  X(() => {
    if (!(!s || !r))
      return s({
        name: l,
        title: u,
        description: m,
        parameters: d.current,
        requiresApproval: p,
        handler: (v) => i.current(v)
      });
  }, [s, r, l, u, m, c, p]);
}
function wo({
  title: t = "Tokeny AI",
  sessions: r,
  activeSessionId: a,
  streaming: s = !1,
  docked: i = !0,
  hideDockToggle: d,
  showSettings: l = !1,
  settingsOpen: u = !1,
  needsSetup: m = !1,
  headerExtra: o,
  onSwitchSession: p,
  onCreateSession: c,
  onRenameSession: v,
  onDeleteSession: w,
  onClearMessages: b,
  onToggleDock: g,
  onToggleSettings: x,
  onClose: f,
  className: k
}) {
  const { isCompact: N } = vn(), [z, j] = $(!1), [M, y] = $(null), [T, O] = $(""), I = V(null), E = !!g && !(d ?? N), A = () => {
    j(!1), y(null);
  }, F = r.find((D) => D.id === a) ?? r[0], B = (D) => {
    const C = T.trim();
    C && v && v(D, C), y(null);
  }, L = "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40";
  return /* @__PURE__ */ n(
    "div",
    {
      ref: I,
      className: h(
        "relative flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3",
        k
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-1.5", children: [
          /* @__PURE__ */ n("span", { className: "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-white", children: [
            /* @__PURE__ */ e(Ye, { className: "h-3.5 w-3.5" }),
            s && /* @__PURE__ */ n("span", { className: "absolute -right-0.5 -top-0.5 flex h-2 w-2", children: [
              /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" }),
              /* @__PURE__ */ e("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })
            ] })
          ] }),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              "data-testid": "agent-active-session-trigger",
              "aria-haspopup": "listbox",
              "aria-expanded": z,
              onClick: () => j((D) => !D),
              className: "flex min-w-0 items-center gap-1 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              children: [
                /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: (F == null ? void 0 : F.title) || t }),
                /* @__PURE__ */ e(
                  ut,
                  {
                    className: h(
                      "h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform",
                      z && "rotate-180"
                    )
                  }
                )
              ]
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1", children: [
          o,
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "data-testid": "agent-new-session-btn",
              title: "新建对话",
              "aria-label": "新建对话",
              disabled: s,
              onClick: () => {
                j(!1), c();
              },
              className: L,
              children: /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" })
            }
          ),
          b && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: "清空当前对话",
              "aria-label": "清空当前对话",
              disabled: s,
              onClick: b,
              className: L,
              children: /* @__PURE__ */ e(Fr, { className: "h-3.5 w-3.5" })
            }
          ),
          l && x && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              title: "模型与 API Key 设置",
              "aria-label": "模型设置",
              onClick: x,
              className: h(
                L,
                "relative",
                u && "bg-brand-soft text-brand"
              ),
              children: [
                /* @__PURE__ */ e(qn, { className: "h-3.5 w-3.5" }),
                m && /* @__PURE__ */ e("span", { className: "absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" })
              ]
            }
          ),
          E && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: i ? "切换为浮窗" : "停靠到右侧",
              "aria-label": i ? "切换为浮窗" : "停靠到右侧",
              onClick: g,
              className: L,
              children: i ? /* @__PURE__ */ e(La, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Pa, { className: "h-3.5 w-3.5" })
            }
          ),
          f && /* @__PURE__ */ e("button", { type: "button", title: "关闭面板", "aria-label": "关闭面板", onClick: f, className: L, children: /* @__PURE__ */ e(be, { className: "h-3.5 w-3.5" }) })
        ] }),
        /* @__PURE__ */ n(
          We,
          {
            open: z,
            onClose: A,
            triggerRef: I,
            placement: "bottom",
            align: "start",
            offset: 4,
            matchWidth: !0,
            minWidth: 240,
            estimatedHeight: 260,
            popoverMode: "auto",
            className: "rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
            children: [
              /* @__PURE__ */ n("div", { className: "flex items-center justify-between px-2 py-1 text-[10.5px] font-semibold text-fg-muted", children: [
                /* @__PURE__ */ n("span", { children: [
                  "历史会话（",
                  r.length,
                  "）"
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      A(), c();
                    },
                    className: "text-brand hover:underline",
                    children: "+ 新建"
                  }
                )
              ] }),
              /* @__PURE__ */ e("div", { className: "max-h-56 space-y-0.5 overflow-y-auto tk-scrollbar", children: r.map((D) => {
                const C = D.id === a, H = M === D.id;
                return /* @__PURE__ */ n(
                  "div",
                  {
                    onClick: () => {
                      H || (p(D.id), A());
                    },
                    className: h(
                      "group flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors",
                      C ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
                    ),
                    children: [
                      /* @__PURE__ */ e(Bs, { className: "h-3.5 w-3.5 shrink-0 opacity-70" }),
                      /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: H ? /* @__PURE__ */ e(
                        "input",
                        {
                          autoFocus: !0,
                          "aria-label": "编辑会话名称",
                          value: T,
                          onClick: (_) => _.stopPropagation(),
                          onChange: (_) => O(_.target.value),
                          onBlur: () => B(D.id),
                          onKeyDown: (_) => {
                            qe(_) || (_.key === "Enter" && B(D.id), _.key === "Escape" && y(null));
                          },
                          className: "h-6 w-full rounded border border-brand bg-surface px-1.5 text-[12px] text-fg outline-none"
                        }
                      ) : /* @__PURE__ */ n(ae, { children: [
                        /* @__PURE__ */ e("div", { className: "truncate font-medium", children: D.title }),
                        D.updatedAt && /* @__PURE__ */ n("div", { className: "flex items-center gap-1 text-[10.5px] text-fg-muted", children: [
                          /* @__PURE__ */ e(rr, { className: "h-2.5 w-2.5" }),
                          /* @__PURE__ */ e("span", { children: D.updatedAt })
                        ] })
                      ] }) }),
                      !H && /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100", children: [
                        v && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "重命名会话",
                            onClick: (_) => {
                              _.stopPropagation(), y(D.id), O(D.title);
                            },
                            className: "inline-flex h-6 w-6 items-center justify-center rounded hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                            children: /* @__PURE__ */ e(Ma, { className: "h-3 w-3" })
                          }
                        ),
                        w && r.length > 1 && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "删除会话",
                            onClick: (_) => {
                              _.stopPropagation(), w(D.id);
                            },
                            className: "inline-flex h-6 w-6 items-center justify-center rounded text-red-600 hover:bg-red-500/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:text-red-400",
                            children: /* @__PURE__ */ e(Sn, { className: "h-3 w-3" })
                          }
                        )
                      ] })
                    ]
                  },
                  D.id
                );
              }) })
            ]
          }
        )
      ]
    }
  );
}
const ko = {
  add: { label: "新增", cls: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" },
  update: { label: "调整", cls: "bg-brand-soft text-brand" },
  delete: { label: "删除", cls: "bg-red-500/12 text-red-600 dark:text-red-400" },
  link: { label: "依赖", cls: "bg-sky-500/12 text-sky-600 dark:text-sky-400" },
  milestone: { label: "里程碑", cls: "bg-amber-500/12 text-amber-600 dark:text-amber-400" }
};
function No({
  title: t = "AI 变更提案",
  baseRevision: r,
  impactSummary: a,
  changes: s,
  status: i,
  busy: d = null,
  onApply: l,
  onReject: u,
  onRegenerate: m,
  className: o
}) {
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "space-y-2.5 rounded-2xl border p-3.5 text-[12px] transition-colors",
        i === "pending" ? "border-brand/35 bg-brand-soft/25" : "border-line bg-subtle/50",
        o
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1.5 font-semibold text-fg", children: [
            /* @__PURE__ */ e(_s, { className: "h-3.5 w-3.5 text-brand" }),
            /* @__PURE__ */ e("span", { children: t })
          ] }),
          r && /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] text-fg-muted", children: r })
        ] }),
        a && /* @__PURE__ */ e("p", { className: "text-[12px] leading-relaxed text-fg-secondary", children: a }),
        /* @__PURE__ */ e("ul", { className: "max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-line bg-surface p-2.5", children: s.map((p, c) => {
          const v = ko[p.op];
          return /* @__PURE__ */ n("li", { className: "flex items-start gap-2 leading-snug text-fg", children: [
            /* @__PURE__ */ e("span", { className: h("mt-px shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold", v.cls), children: v.label }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 break-words text-fg-secondary", children: p.summary })
          ] }, `${p.op}-${c}`);
        }) }),
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 pt-0.5", children: [
          i === "pending" && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-muted", children: "确认后将原子写入当前文档" }),
            /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
              u && /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", loading: d === "reject", disabled: d !== null, onClick: u, children: "放弃" }),
              l && /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", loading: d === "apply", disabled: d !== null, onClick: l, children: "应用变更" })
            ] })
          ] }),
          i === "applied" && /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400", children: [
            /* @__PURE__ */ e(hn, { className: "h-3.5 w-3.5" }),
            "已应用到当前工作区"
          ] }),
          i === "rejected" && /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 font-medium text-fg-muted", children: [
            /* @__PURE__ */ e(sr, { className: "h-3.5 w-3.5" }),
            "已放弃此提案"
          ] }),
          i === "expired" && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11.5px] font-medium text-amber-600 dark:text-amber-400", children: "文档版本已变更，该提案已过期" }),
            m && /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "soft",
                leadingIcon: /* @__PURE__ */ e(cn, { className: "h-3 w-3" }),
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
const zo = [
  { value: "openai", label: "OpenAI 兼容接口" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "anthropic", label: "Anthropic Claude" },
  { value: "ollama", label: "本地 Ollama" }
];
function rc({
  value: t,
  onSave: r,
  onTestConnection: a,
  onClose: s,
  providerOptions: i = zo,
  className: d
}) {
  const [l, u] = $(t), [m, o] = $(!1), [p, c] = $(!1), [v, w] = $(!1), [b, g] = $("idle"), x = async () => {
    if (!(!a || v)) {
      w(!0), g("idle");
      try {
        const k = await a(l);
        g(k ? "ok" : "fail");
      } catch {
        g("fail");
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ n(
    "form",
    {
      onSubmit: async (k) => {
        if (k.preventDefault(), !p) {
          c(!0);
          try {
            await r(l);
          } finally {
            c(!1);
          }
        }
      },
      className: h(
        "space-y-3.5 rounded-xl border border-line bg-surface p-4",
        d
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 border-b border-line pb-2.5", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Or, { className: "h-4 w-4 text-brand" }),
            /* @__PURE__ */ e("span", { className: "text-[13.5px] font-semibold text-fg", children: "自定义模型配置 (BYOK)" })
          ] }),
          s && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭设置",
              onClick: s,
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(be, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "space-y-2.5", children: [
          /* @__PURE__ */ n("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "模型服务商" }),
            /* @__PURE__ */ e(
              Xt,
              {
                value: l.provider,
                onValueChange: (k) => k && u((N) => ({ ...N, provider: k })),
                options: i,
                size: "sm"
              }
            )
          ] }),
          /* @__PURE__ */ n("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "API Base URL" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "url",
                value: l.baseUrl,
                onChange: (k) => u((N) => ({ ...N, baseUrl: k.target.value })),
                placeholder: "https://api.openai.com/v1",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ n("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "API Key（仅保存在本地环境）" }),
            /* @__PURE__ */ n("div", { className: "relative", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: m ? "text" : "password",
                  autoComplete: "off",
                  spellCheck: !1,
                  value: l.apiKey,
                  onChange: (k) => u((N) => ({ ...N, apiKey: k.target.value })),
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
                  onClick: () => o((k) => !k),
                  className: "absolute right-1 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                  children: m ? /* @__PURE__ */ e(ar, { className: "h-3.5 w-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ e(En, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ n("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "默认模型名称" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                value: l.model,
                onChange: (k) => u((N) => ({ ...N, model: k.target.value })),
                placeholder: "gpt-4o-mini / deepseek-chat / qwen2.5",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] })
        ] }),
        b !== "idle" && /* @__PURE__ */ n(
          "div",
          {
            className: h(
              "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px]",
              b === "ok" ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" : "bg-red-500/12 text-red-600 dark:text-red-400"
            ),
            children: [
              b === "ok" ? /* @__PURE__ */ e(ge, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(sr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ e("span", { children: b === "ok" ? "接口连通性测试通过" : "连接失败，请核对 Base URL 或 Key" })
            ]
          }
        ),
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          a ? /* @__PURE__ */ e(
            Y,
            {
              type: "button",
              size: "sm",
              variant: "secondary",
              loading: v,
              onClick: () => void x(),
              children: "测试连通性"
            }
          ) : /* @__PURE__ */ e("span", {}),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
            s && /* @__PURE__ */ e(Y, { type: "button", size: "sm", variant: "ghost", onClick: s, children: "取消" }),
            /* @__PURE__ */ e(Y, { type: "submit", size: "sm", variant: "primary", loading: p, children: "保存配置" })
          ] })
        ] })
      ]
    }
  );
}
const Co = {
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
function ac({
  value: t,
  defaultValue: r = "",
  onChange: a,
  onSubmit: s,
  placeholder: i = "一句话描述需求，回车由 AI 生成...",
  actionLabel: d = "AI 生成",
  leadingIcon: l,
  size: u,
  loading: m = !1,
  disabled: o = !1,
  clearable: p = !0,
  inputRef: c,
  testId: v,
  inputTestId: w,
  submitTestId: b,
  className: g
}) {
  const x = ve(), f = u ?? x.size, k = Co[f], [N, z] = $(r), j = t !== void 0 ? t : N, M = (T) => {
    t === void 0 && z(T), a == null || a(T);
  };
  return /* @__PURE__ */ n(
    "form",
    {
      "data-testid": v,
      onSubmit: (T) => {
        T.preventDefault(), !(o || m) && (s == null || s(j));
      },
      className: h(
        "group flex w-full min-w-0 max-w-full items-center overflow-hidden border border-brand-border/80 bg-subtle shadow-tk-inset transition-all duration-150",
        "hover:border-brand/60 focus-within:border-brand focus-within:bg-surface focus-within:ring-[3px] focus-within:ring-brand/15",
        o && "cursor-not-allowed opacity-60",
        k.shell,
        g
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-brand", children: l ?? /* @__PURE__ */ e(Ye, { className: k.icon }) }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: c,
            type: "text",
            "aria-label": i,
            "data-testid": w,
            value: j,
            disabled: o || m,
            onChange: (T) => M(T.target.value),
            placeholder: i,
            className: h(
              "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
              k.input
            )
          }
        ),
        p && j.length > 0 && !o && !m && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空输入",
            onClick: () => M(""),
            className: h(
              "inline-flex shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              k.clear
            ),
            children: /* @__PURE__ */ e(be, { className: "h-3 w-3" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "submit",
            "data-testid": b,
            disabled: o || m,
            className: h(
              "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold text-brand-foreground transition-colors tk-btn-primary",
              "disabled:cursor-not-allowed disabled:opacity-55",
              k.button
            ),
            children: m ? /* @__PURE__ */ e(lt, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ e("span", { children: d })
          }
        )
      ]
    }
  );
}
function ma(t) {
  return typeof t != "number" || Number.isNaN(t) || t < 0 ? null : t < 1e3 ? `${Math.round(t)}ms` : `${(t / 1e3).toFixed(1)}s`;
}
function So({
  title: t,
  status: r = "done",
  steps: a,
  durationMs: s,
  defaultOpen: i = !1,
  className: d,
  testId: l
}) {
  const [u, m] = $(i || r === "thinking"), o = ke();
  X(() => {
    r === "thinking" && m(!0);
  }, [r]);
  const p = a.filter((w) => w.status === "done").length, c = t ?? (r === "thinking" ? "AI 正在推理与调用工具..." : r === "error" ? "执行过程中出现异常" : `已完成 ${p}/${a.length} 个步骤`), v = ma(s);
  return /* @__PURE__ */ n(
    "section",
    {
      "data-slot": "ai-thought-chain",
      "data-state": u ? "open" : "closed",
      "data-status": r,
      "data-testid": l,
      className: h(
        "overflow-hidden rounded-xl border border-line bg-surface text-fg",
        d
      ),
      children: [
        /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            "aria-expanded": u,
            "aria-controls": o,
            onClick: () => m((w) => !w),
            className: "flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-subtle/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35",
            children: [
              /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    "aria-hidden": "true",
                    className: h(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                      r === "thinking" ? "bg-brand-soft text-brand-text dark:bg-brand/20" : r === "error" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    ),
                    children: r === "thinking" ? /* @__PURE__ */ e(lt, { size: 13, className: "animate-spin" }) : r === "error" ? /* @__PURE__ */ e(Lr, { size: 13 }) : /* @__PURE__ */ e(Oa, { size: 13 })
                  }
                ),
                /* @__PURE__ */ e("span", { className: "truncate text-xs font-semibold text-fg", children: c }),
                /* @__PURE__ */ n("span", { className: "shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-fg-muted tabular-nums", children: [
                  p,
                  "/",
                  a.length
                ] })
              ] }),
              /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-2 text-[11px] text-fg-muted", children: [
                v && /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 font-mono tabular-nums", children: [
                  /* @__PURE__ */ e(rr, { size: 11 }),
                  v
                ] }),
                /* @__PURE__ */ e(
                  ut,
                  {
                    size: 14,
                    className: h("transition-transform duration-200", u && "rotate-180")
                  }
                )
              ] })
            ]
          }
        ),
        u && /* @__PURE__ */ e(
          "div",
          {
            id: o,
            "data-slot": "ai-thought-chain-body",
            className: "border-t border-line bg-subtle/40 px-3.5 py-2.5",
            children: /* @__PURE__ */ e("ol", { className: "space-y-2", children: a.map((w, b) => {
              const g = ma(w.durationMs), x = b === a.length - 1;
              return /* @__PURE__ */ n(
                "li",
                {
                  "data-slot": "ai-thought-step",
                  "data-status": w.status,
                  className: "relative flex gap-2.5",
                  children: [
                    !x && /* @__PURE__ */ e(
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
                        className: h(
                          "relative z-10 mt-0.5 inline-flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-full border bg-surface",
                          w.status === "done" && "border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
                          w.status === "running" && "border-brand/50 text-brand-text",
                          w.status === "error" && "border-red-500/40 text-red-600 dark:text-red-400",
                          w.status === "pending" && "border-line text-fg-dim"
                        ),
                        children: w.status === "done" ? /* @__PURE__ */ e(ge, { size: 10, strokeWidth: 3 }) : w.status === "running" ? /* @__PURE__ */ e(lt, { size: 10, className: "animate-spin" }) : w.status === "error" ? /* @__PURE__ */ e(be, { size: 10, strokeWidth: 3 }) : w.kind === "tool" ? /* @__PURE__ */ e(Ra, { size: 9 }) : /* @__PURE__ */ e("span", { className: "h-1.5 w-1.5 rounded-full bg-fg-dim" })
                      }
                    ),
                    /* @__PURE__ */ n("div", { className: "min-w-0 flex-1 pb-0.5", children: [
                      /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ e(
                          "span",
                          {
                            className: h(
                              "truncate text-xs font-medium",
                              w.status === "pending" ? "text-fg-muted" : "text-fg"
                            ),
                            children: w.title
                          }
                        ),
                        g && /* @__PURE__ */ e("span", { className: "shrink-0 font-mono text-[10px] text-fg-dim tabular-nums", children: g })
                      ] }),
                      w.detail && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11px] leading-relaxed text-fg-muted", children: w.detail }),
                      w.payload && /* @__PURE__ */ e("pre", { className: "mt-1.5 overflow-x-auto rounded-lg border border-line bg-canvas px-2.5 py-1.5 font-mono text-[10.5px] leading-relaxed text-fg-secondary tk-scrollbar", children: w.payload })
                    ] })
                  ]
                },
                w.id
              );
            }) })
          }
        )
      ]
    }
  );
}
function sc({
  active: t,
  label: r = "AI 建议",
  previousSummary: a,
  onAccept: s,
  onReject: i,
  acceptLabel: d = "采纳",
  rejectLabel: l = "撤回",
  children: u,
  className: m,
  testId: o
}) {
  return t ? /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "ai-draft-highlight",
      "data-state": "ai-draft",
      "data-testid": o,
      className: h(
        "rounded-xl border border-dashed border-brand/60 bg-brand-soft/25 p-2.5 transition-colors dark:border-brand/55 dark:bg-brand/10",
        m
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "mb-2 flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-1.5", children: [
            /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text dark:bg-brand/25", children: [
              /* @__PURE__ */ e(Ye, { size: 10 }),
              r
            ] }),
            a && /* @__PURE__ */ e("span", { className: "truncate text-[11px] text-fg-muted line-through", children: a })
          ] }),
          (s || i) && /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1", children: [
            i && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-slot": "ai-draft-reject",
                onClick: i,
                className: "inline-flex h-6 items-center gap-1 rounded-md border border-line bg-surface px-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                children: [
                  /* @__PURE__ */ e(Nt, { size: 10 }),
                  l
                ]
              }
            ),
            s && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                "data-slot": "ai-draft-accept",
                onClick: s,
                className: "inline-flex h-6 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-brand-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 tk-btn-primary",
                children: [
                  /* @__PURE__ */ e(ge, { size: 11 }),
                  d
                ]
              }
            )
          ] })
        ] }),
        u
      ]
    }
  ) : /* @__PURE__ */ e("div", { "data-slot": "ai-draft-highlight", "data-state": "confirmed", "data-testid": o, className: m, children: u });
}
const jo = {
  sm: "h-tk-sm text-xs",
  md: "h-tk-md text-[13px]",
  lg: "h-tk-lg text-sm"
};
function ic({
  value: t,
  onChange: r,
  suggestion: a,
  onAcceptSuggestion: s,
  onSubmit: i,
  onAiTrigger: d,
  aiLabel: l = "AI 补全",
  placeholder: u = "输入自然语言筛选条件或描述，按 Tab 采纳建议...",
  loading: m = !1,
  disabled: o = !1,
  size: p,
  className: c,
  testId: v
}) {
  const w = ve(), b = p ?? w.size, [g, x] = $(null), f = a && g !== a ? a : "", k = f ? t ? f.toLowerCase().startsWith(t.toLowerCase()) ? f.slice(t.length) : "" : f : "", N = (z) => {
    if (!qe(z)) {
      if (z.key === "Tab" && k) {
        z.preventDefault();
        const j = t + k;
        r(j), s == null || s(j);
        return;
      }
      if (z.key === "Escape" && f) {
        z.preventDefault(), x(f);
        return;
      }
      z.key === "Enter" && i && (z.preventDefault(), i(t));
    }
  };
  return /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "ai-ghost-input",
      "data-state": m ? "loading" : k ? "suggesting" : "idle",
      "data-testid": v,
      className: h(
        "group flex w-full items-center gap-2 rounded-lg border border-transparent bg-muted px-2.5 transition-colors hover:bg-line/70 focus-within:border-brand focus-within:bg-surface dark:hover:bg-line-strong/45 dark:focus-within:bg-canvas",
        jo[b],
        o && "cursor-not-allowed opacity-55",
        c
      ),
      children: [
        /* @__PURE__ */ e(
          Ye,
          {
            size: 14,
            className: h(
              "shrink-0 transition-colors",
              m ? "text-brand animate-pulse" : "text-brand/80"
            ),
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ n("div", { className: "relative flex min-w-0 flex-1 items-center overflow-hidden", children: [
          k && /* @__PURE__ */ n(
            "div",
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute inset-0 flex items-center whitespace-pre overflow-hidden",
              children: [
                /* @__PURE__ */ e("span", { className: "invisible", children: t }),
                /* @__PURE__ */ e("span", { className: "truncate text-fg-dim", children: k })
              ]
            }
          ),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: t,
              disabled: o,
              placeholder: k ? "" : u,
              onChange: (z) => {
                x(null), r(z.target.value);
              },
              onKeyDown: N,
              className: "relative z-10 w-full bg-transparent text-fg outline-none placeholder:text-fg-dim"
            }
          )
        ] }),
        k && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            tabIndex: -1,
            onClick: () => {
              const z = t + k;
              r(z), s == null || s(z);
            },
            className: "shrink-0 rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold text-fg-muted transition-colors hover:border-brand/40 hover:text-brand",
            title: "按 Tab 采纳 AI 建议",
            children: "Tab"
          }
        ),
        d && /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            disabled: o || m,
            "aria-label": l,
            onClick: () => d(t),
            className: "inline-flex h-6 shrink-0 items-center gap-1 rounded-md bg-brand-soft px-2 text-[11px] font-semibold text-brand-text transition-colors hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:opacity-45 dark:bg-brand/20 dark:hover:bg-brand dark:hover:text-brand-foreground",
            children: [
              m ? /* @__PURE__ */ e(lt, { size: 11, className: "animate-spin" }) : /* @__PURE__ */ e(za, { size: 11 }),
              /* @__PURE__ */ e("span", { children: l })
            ]
          }
        )
      ]
    }
  );
}
function lc({
  open: t,
  onClose: r,
  anchorRef: a,
  actions: s,
  onAsk: i,
  askPlaceholder: d = "输入指令让 AI 处理选区...",
  placement: l = "top",
  className: u,
  testId: m
}) {
  const [o, p] = $(!1), [c, v] = $(""), w = V(null);
  X(() => {
    t || (p(!1), v(""));
  }, [t]);
  const b = () => {
    const g = c.trim();
    !g || !i || (i(g), v(""), p(!1), r());
  };
  return /* @__PURE__ */ n(
    We,
    {
      open: t,
      onClose: r,
      triggerRef: a,
      floatingRef: w,
      placement: l,
      align: "center",
      offset: 8,
      popoverMode: "auto",
      "data-slot": "ai-selection-toolbar",
      "data-testid": m,
      className: h(
        "rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
        u
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-1", children: [
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/25",
              children: /* @__PURE__ */ e(Ye, { size: 13 })
            }
          ),
          s.map((g) => /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              disabled: g.disabled,
              onClick: () => {
                g.onSelect(), r();
              },
              className: "inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:cursor-not-allowed disabled:opacity-45",
              children: [
                g.icon && /* @__PURE__ */ e("span", { className: "shrink-0 opacity-80", children: g.icon }),
                /* @__PURE__ */ e("span", { children: g.label })
              ]
            },
            g.id
          )),
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => p((g) => !g),
              className: h(
                "inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                o ? "bg-brand text-brand-foreground" : "bg-brand-soft/80 text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20"
              ),
              children: /* @__PURE__ */ e("span", { children: "自定义指令" })
            }
          )
        ] }),
        i && o && /* @__PURE__ */ n("div", { className: "mt-1.5 flex items-center gap-1.5 border-t border-line pt-1.5", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              autoFocus: !0,
              value: c,
              onChange: (g) => v(g.target.value),
              onKeyDown: (g) => {
                qe(g) || g.key === "Enter" && (g.preventDefault(), b());
              },
              placeholder: d,
              className: "h-7 min-w-[200px] flex-1 rounded-lg border border-line bg-surface px-2.5 text-xs text-fg outline-none placeholder:text-fg-dim focus:border-brand"
            }
          ),
          /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", disabled: !c.trim(), onClick: b, children: "执行" })
        ] })
      ]
    }
  );
}
function oc({
  items: t,
  recentExecutions: r,
  onApprove: a,
  onReject: s,
  onApproveAll: i,
  onRejectAll: d,
  onUndo: l,
  className: u,
  testId: m
}) {
  const o = $n(), p = t ?? (o == null ? void 0 : o.pendingActions) ?? [], c = r ?? (o == null ? void 0 : o.recentExecutions) ?? [], v = a ?? (o == null ? void 0 : o.approveAction), w = s ?? (o == null ? void 0 : o.rejectAction), b = i ?? (o == null ? void 0 : o.approveAll), g = d ?? (o == null ? void 0 : o.rejectAll), x = l ?? (o == null ? void 0 : o.undoExecution), f = c.find((k) => k.status === "applied" && !!k.undo);
  return p.length === 0 && !f ? null : p.length === 0 && f ? /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "ai-approval-bar",
      "data-state": "undoable",
      "data-testid": m,
      className: h(
        "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-xs",
        u
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2 text-fg-secondary", children: [
          /* @__PURE__ */ e(hn, { size: 14, className: "shrink-0 text-emerald-600 dark:text-emerald-400" }),
          /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg", children: f.resultSummary ?? `已应用「${f.title}」` })
        ] }),
        x && /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "secondary",
            leadingIcon: /* @__PURE__ */ e(Nt, { size: 12 }),
            onClick: () => x(f.id),
            children: "撤回更改"
          }
        )
      ]
    }
  ) : /* @__PURE__ */ n(
    "section",
    {
      "aria-label": "AI 待审批变更",
      "data-slot": "ai-approval-bar",
      "data-state": "pending",
      "data-testid": m,
      className: h(
        "overflow-hidden rounded-xl border border-line bg-surface text-fg",
        u
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-line bg-subtle px-3.5 py-2.5", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Fa, { size: 15, className: "shrink-0 text-brand-text" }),
            /* @__PURE__ */ n("span", { className: "text-xs font-medium text-fg", children: [
              "AI 请求执行 ",
              p.length,
              " 项业务变更"
            ] }),
            /* @__PURE__ */ e(it, { size: "sm", tone: "brand", children: "待确认" })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
            g && /* @__PURE__ */ e(Y, { size: "sm", variant: "ghost", onClick: g, children: "全部拒绝" }),
            b && /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: b, children: "全部批准" })
          ] })
        ] }),
        /* @__PURE__ */ e("ul", { className: "divide-y divide-line", children: p.map((k) => {
          const N = Object.keys(k.args).length > 0 ? JSON.stringify(k.args) : null;
          return /* @__PURE__ */ n(
            "li",
            {
              "data-slot": "ai-approval-item",
              "data-status": k.status,
              className: "flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5",
              children: [
                /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ e("span", { className: "truncate text-xs font-semibold text-fg", children: k.title }),
                    /* @__PURE__ */ e("span", { className: "rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-fg-muted", children: k.actionName })
                  ] }),
                  k.description && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11px] text-fg-muted", children: k.description }),
                  N && /* @__PURE__ */ e("p", { className: "mt-1 truncate font-mono text-[10.5px] text-fg-dim", children: N })
                ] }),
                /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                  w && /* @__PURE__ */ e(
                    Y,
                    {
                      size: "sm",
                      variant: "secondary",
                      disabled: k.status === "running",
                      onClick: () => w(k.id),
                      children: "拒绝"
                    }
                  ),
                  v && /* @__PURE__ */ e(
                    Y,
                    {
                      size: "sm",
                      variant: "primary",
                      loading: k.status === "running",
                      onClick: () => v(k.id),
                      children: "批准"
                    }
                  )
                ] })
              ]
            },
            k.id
          );
        }) })
      ]
    }
  );
}
const dc = {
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
function To(t) {
  let r = t;
  if (typeof r == "string") {
    const a = r.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (!a) return [];
    try {
      r = JSON.parse(a);
    } catch {
      return [];
    }
  }
  if (Array.isArray(r))
    return r.filter(
      (a) => !!a && typeof a == "object" && typeof a.type == "string"
    );
  if (r && typeof r == "object") {
    const a = r;
    if (Array.isArray(a.blocks))
      return To(a.blocks);
    if (typeof a.type == "string")
      return [a];
  }
  return [];
}
const fa = {
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4"
}, ba = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
}, Ao = /* @__PURE__ */ new Set(["neutral", "brand", "success", "warning", "danger", "info"]);
function Un(t, r = "neutral") {
  return typeof t == "string" && Ao.has(t) ? t : r;
}
function Eo({
  blocks: t,
  customRenderers: r,
  onAction: a,
  autoDispatchWorkspaceActions: s = !0,
  streaming: i = !1,
  className: d,
  testId: l
}) {
  const u = $n(), m = Array.isArray(t) ? t : t ? [t] : [], o = (c, v, w) => {
    a == null || a(c, v, w), s && u && u.actions.some((g) => g.name === c) && u.invokeAction(c, v ?? {});
  }, p = (c, v) => {
    if (!c || typeof c != "object" || typeof c.type != "string") return null;
    const w = r == null ? void 0 : r[c.type];
    if (w)
      return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": c.type, children: w(c, { dispatch: o, renderNode: p }) }, v);
    switch (c.type) {
      case "stack": {
        const b = c, g = Array.isArray(b.children) ? b.children : [];
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "stack",
            className: h(
              "flex",
              b.direction === "horizontal" ? "flex-wrap items-stretch" : "flex-col",
              fa[b.gap ?? "md"]
            ),
            children: g.map((x, f) => p(x, `${v}-s-${x.id ?? f}`))
          },
          v
        );
      }
      case "grid": {
        const b = c, g = Array.isArray(b.children) ? b.children : [], x = b.columns === 1 || b.columns === 3 ? b.columns : 2;
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "grid",
            className: h("grid", ba[x], fa[b.gap ?? "md"]),
            children: g.map((f, k) => p(f, `${v}-g-${f.id ?? k}`))
          },
          v
        );
      }
      case "text": {
        const b = c;
        return /* @__PURE__ */ n("div", { "data-slot": "ai-block", "data-block-type": "text", className: "space-y-1.5", children: [
          b.heading && /* @__PURE__ */ e("h4", { className: "tk-heading-balance text-sm font-bold text-fg", children: b.heading }),
          b.body && /* @__PURE__ */ e("p", { className: "whitespace-pre-wrap text-xs leading-relaxed text-fg-secondary", children: b.body }),
          Array.isArray(b.badges) && b.badges.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5 pt-0.5", children: b.badges.map((g, x) => /* @__PURE__ */ e(it, { size: "sm", tone: Un(g.tone), children: g.label }, `${v}-b-${x}`)) })
        ] }, v);
      }
      case "alert": {
        const b = c;
        return b.title ? /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "alert", children: /* @__PURE__ */ e(
          Er,
          {
            tone: Un(b.tone, "info"),
            title: b.title,
            description: b.description,
            action: b.action ? /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: b.action.variant ?? "secondary",
                disabled: b.action.disabled,
                onClick: () => o(b.action.action, b.action.payload, c),
                children: b.action.label
              }
            ) : void 0
          }
        ) }, v) : null;
      }
      case "card": {
        const b = c, g = Array.isArray(b.children) ? b.children : [], x = Array.isArray(b.actions) ? b.actions : [];
        return /* @__PURE__ */ n(Cr, { "data-slot": "ai-block", "data-block-type": "card", children: [
          (b.title || b.description || b.badge) && /* @__PURE__ */ n(Sr, { children: [
            /* @__PURE__ */ n("div", { className: "min-w-0", children: [
              b.title && /* @__PURE__ */ e(jr, { children: b.title }),
              b.description && /* @__PURE__ */ e(Tr, { children: b.description })
            ] }),
            b.badge && /* @__PURE__ */ e(it, { size: "sm", tone: Un(b.badgeTone, "brand"), children: b.badge })
          ] }),
          g.length > 0 && /* @__PURE__ */ e(Ar, { className: "space-y-3", children: g.map((f, k) => p(f, `${v}-c-${f.id ?? k}`)) }),
          x.length > 0 && /* @__PURE__ */ e(as, { children: x.map((f, k) => /* @__PURE__ */ e(
            Y,
            {
              size: "sm",
              variant: f.variant ?? (k === x.length - 1 ? "primary" : "secondary"),
              disabled: f.disabled,
              onClick: () => o(f.action, f.payload, c),
              children: f.label
            },
            `${v}-act-${k}`
          )) })
        ] }, v);
      }
      case "metrics": {
        const b = c, g = Array.isArray(b.items) ? b.items : [];
        if (g.length === 0) return null;
        const x = b.columns === 1 || b.columns === 2 || b.columns === 3 ? b.columns : g.length >= 3 ? 3 : g.length === 2 ? 2 : 1;
        return /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "metrics",
            className: h("grid gap-3", ba[x]),
            children: g.map((f, k) => /* @__PURE__ */ e(
              Wn,
              {
                label: f.label,
                value: f.value,
                prefix: f.prefix,
                suffix: f.suffix,
                delta: f.delta,
                deltaTone: f.deltaTone,
                sparkline: Array.isArray(f.sparkline) ? f.sparkline : void 0
              },
              `${v}-m-${k}`
            ))
          },
          v
        );
      }
      case "descriptions": {
        const b = c, g = Array.isArray(b.items) ? b.items : [];
        return g.length === 0 ? null : /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "descriptions", children: /* @__PURE__ */ e(
          ao,
          {
            title: b.title,
            columns: b.columns ?? 2,
            bordered: b.bordered ?? !0,
            items: g.map((x, f) => ({
              key: x.key ?? `${v}-d-${f}`,
              label: x.label,
              value: x.value,
              span: x.span
            }))
          }
        ) }, v);
      }
      case "table": {
        const b = c, g = Array.isArray(b.columns) ? b.columns : [], x = Array.isArray(b.rows) ? b.rows : [];
        return g.length === 0 ? null : /* @__PURE__ */ n(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "table",
            className: "overflow-hidden rounded-xl border border-line bg-surface",
            children: [
              b.title && /* @__PURE__ */ e("div", { className: "border-b border-line bg-subtle/60 px-3.5 py-2 text-xs font-bold text-fg", children: b.title }),
              /* @__PURE__ */ e("div", { className: "overflow-x-auto tk-scrollbar", children: /* @__PURE__ */ n("table", { className: "w-full border-collapse text-left text-xs", children: [
                /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { className: "border-b border-line bg-subtle/50 text-[11px] font-semibold text-fg-muted", children: g.map((f) => /* @__PURE__ */ e(
                  "th",
                  {
                    className: h(
                      "whitespace-nowrap px-3.5 py-2",
                      f.align === "right" && "text-right",
                      f.align === "center" && "text-center"
                    ),
                    children: f.label
                  },
                  f.key
                )) }) }),
                /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: x.map((f, k) => /* @__PURE__ */ e(
                  "tr",
                  {
                    onClick: b.rowAction ? () => o(b.rowAction, { row: f, index: k }, c) : void 0,
                    className: h(
                      "transition-colors",
                      b.rowAction && "cursor-pointer hover:bg-subtle/70"
                    ),
                    children: g.map((N) => {
                      const z = f[N.key], j = z == null ? "—" : String(z);
                      return /* @__PURE__ */ e(
                        "td",
                        {
                          className: h(
                            "whitespace-nowrap px-3.5 py-2 text-fg-secondary tabular-nums",
                            N.align === "right" && "text-right",
                            N.align === "center" && "text-center"
                          ),
                          children: N.badge ? /* @__PURE__ */ e(it, { size: "sm", tone: "neutral", children: j }) : j
                        },
                        N.key
                      );
                    })
                  },
                  `${v}-r-${k}`
                )) })
              ] }) })
            ]
          },
          v
        );
      }
      case "timeline": {
        const b = c, g = Array.isArray(b.items) ? b.items : [];
        return g.length === 0 ? null : /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "timeline", children: /* @__PURE__ */ e(
          io,
          {
            items: g.map((x, f) => ({
              id: x.id ?? `${v}-tl-${f}`,
              title: x.title,
              description: x.description,
              time: x.time,
              tone: Un(x.tone, "neutral"),
              active: x.active
            }))
          }
        ) }, v);
      }
      case "progress": {
        const b = c, g = Array.isArray(b.items) ? b.items : [];
        return g.length === 0 ? null : /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "progress",
            className: "space-y-3 rounded-xl border border-line bg-surface p-4",
            children: g.map((x, f) => /* @__PURE__ */ e(
              Qn,
              {
                label: x.label,
                value: typeof x.value == "number" ? x.value : 0,
                tone: x.tone ?? "brand",
                size: "sm"
              },
              `${v}-p-${f}`
            ))
          },
          v
        );
      }
      case "proposal": {
        const b = c, g = Array.isArray(b.changes) ? b.changes : [];
        return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "proposal", children: /* @__PURE__ */ e(
          No,
          {
            title: b.title,
            baseRevision: b.baseRevision,
            impactSummary: b.impactSummary,
            changes: g,
            status: b.status ?? "pending",
            onApply: b.applyAction ? () => o(b.applyAction, b.payload, c) : void 0,
            onReject: b.rejectAction ? () => o(b.rejectAction, b.payload, c) : void 0
          }
        ) }, v);
      }
      case "thought": {
        const b = c, g = Array.isArray(b.steps) ? b.steps : [];
        return /* @__PURE__ */ e("div", { "data-slot": "ai-block", "data-block-type": "thought", children: /* @__PURE__ */ e(
          So,
          {
            title: b.title,
            status: b.status ?? "done",
            durationMs: b.durationMs,
            defaultOpen: b.defaultOpen,
            steps: g
          }
        ) }, v);
      }
      case "actions": {
        const b = c, g = Array.isArray(b.buttons) ? b.buttons : [];
        return g.length === 0 ? null : /* @__PURE__ */ e(
          "div",
          {
            "data-slot": "ai-block",
            "data-block-type": "actions",
            className: h(
              "flex flex-wrap items-center gap-2",
              b.align === "end" ? "justify-end" : "justify-start"
            ),
            children: g.map((x, f) => /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: x.variant ?? "secondary",
                disabled: x.disabled,
                onClick: () => o(x.action, x.payload, c),
                children: x.label
              },
              `${v}-ab-${f}`
            ))
          },
          v
        );
      }
      default:
        return null;
    }
  };
  return /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "ai-block-renderer",
      "data-state": i ? "streaming" : "ready",
      "data-testid": l,
      className: h("space-y-3", d),
      children: [
        m.map((c, v) => p(c, (c == null ? void 0 : c.id) ?? `block-${v}`)),
        i && /* @__PURE__ */ n(
          "div",
          {
            "aria-label": "正在流式生成界面块",
            "data-slot": "ai-block-streaming",
            className: "space-y-2 rounded-xl border border-dashed border-line bg-surface/60 p-3.5",
            children: [
              /* @__PURE__ */ e(fn, { className: "h-3.5 w-1/3" }),
              /* @__PURE__ */ e(fn, { className: "h-3 w-full" }),
              /* @__PURE__ */ e(fn, { className: "h-3 w-3/4" })
            ]
          }
        )
      ]
    }
  );
}
const Io = [
  { value: "tokeny-pro", label: "Tokeny Pro", description: "通用推理与结构化编辑" },
  { value: "tokeny-fast", label: "Tokeny Flash", description: "高速响应，适合高频问答" },
  { value: "tokeny-reasoner", label: "Tokeny Deep", description: "复杂架构与深度分析" }
];
function gr(t, r) {
  const a = [], s = /\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
  let i = 0;
  for (let d = s.exec(t); d; d = s.exec(t)) {
    d.index > i && a.push(t.slice(i, d.index));
    const l = `${r}_${d.index}`;
    a.push(
      d[1] !== void 0 ? /* @__PURE__ */ e("strong", { className: "font-semibold text-fg", children: d[1] }, l) : /* @__PURE__ */ e(
        "code",
        {
          className: "rounded bg-muted px-1 py-px font-mono text-[11.5px] text-fg-secondary",
          children: d[2]
        },
        l
      )
    ), i = s.lastIndex;
  }
  return i < t.length && a.push(t.slice(i)), a;
}
const pa = /^\s*[-*]\s+(.*)$/;
function Do({ text: t }) {
  const r = t.split(`
`);
  return /* @__PURE__ */ e(ae, { children: r.map((a, s) => {
    const i = `l${s}`, d = s < r.length - 1 && !pa.test(r[s + 1]) ? `
` : "", l = /^#{1,6}\s+(.*)$/.exec(a);
    if (l)
      return /* @__PURE__ */ n("span", { className: "font-semibold text-fg", children: [
        gr(l[1], i),
        d
      ] }, i);
    const u = pa.exec(a);
    return u ? /* @__PURE__ */ n("span", { className: "block pl-3.5 -indent-2.5", children: [
      /* @__PURE__ */ e("span", { className: "text-fg-dim", children: "• " }),
      gr(u[1], i)
    ] }, i) : /* @__PURE__ */ n(va, { children: [
      gr(a, i),
      d
    ] }, i);
  }) });
}
function tr(t) {
  return typeof t != "number" || !Number.isFinite(t) || t <= 0 ? "" : t >= 1e3 ? `${(t / 1e3).toFixed(1)}s` : `${Math.round(t)}ms`;
}
function $o(t) {
  if (!t) return "";
  const r = [];
  t.model && r.push(t.model), typeof t.totalTokens == "number" && t.totalTokens > 0 && r.push(`${t.totalTokens.toLocaleString()} tok`);
  const a = tr(t.latencyMs);
  return a && r.push(a), r.join(" · ");
}
function Mo({ startedAt: t }) {
  const r = V(t ?? Date.now()), [a, s] = $(() => Date.now());
  X(() => {
    t && (r.current = t);
  }, [t]), X(() => {
    const d = window.setInterval(() => s(Date.now()), 250);
    return () => window.clearInterval(d);
  }, []);
  const i = Math.max(0, Math.floor((a - r.current) / 1e3));
  return /* @__PURE__ */ n("span", { className: "tabular-nums", children: [
    i,
    "s"
  ] });
}
function Lo({ step: t }) {
  var l, u;
  const r = t.kind === "thinking", a = !!(r && ((l = t.bodyText) != null && l.trim() || t.status === "running") || (u = t.bodyText) != null && u.trim() || t.chips && t.chips.length > 0 || t.issues && t.issues.length > 0), [s, i] = $(() => t.status === "warning"), d = () => t.status === "running" ? /* @__PURE__ */ e(lt, { size: 12, className: "shrink-0 animate-spin text-brand-text" }) : r ? /* @__PURE__ */ e(Oa, { size: 12, className: "shrink-0 text-brand-text" }) : t.kind === "verify" ? t.status === "warning" || t.status === "error" ? /* @__PURE__ */ e(nr, { size: 12, className: "shrink-0 text-amber-500" }) : /* @__PURE__ */ e(Fa, { size: 12, className: "shrink-0 text-emerald-500" }) : t.kind === "repair" ? /* @__PURE__ */ e(Ra, { size: 12, className: "shrink-0 text-amber-500" }) : t.status === "error" ? /* @__PURE__ */ e(Lr, { size: 12, className: "shrink-0 text-red-500" }) : t.status === "done" ? /* @__PURE__ */ e(ge, { size: 12, className: "shrink-0 text-emerald-500" }) : /* @__PURE__ */ e("span", { className: "h-1.5 w-1.5 shrink-0 rounded-full bg-fg-dim" });
  return /* @__PURE__ */ n("div", { className: "text-[11.5px]", children: [
    /* @__PURE__ */ n(
      "div",
      {
        role: a ? "button" : void 0,
        tabIndex: a ? 0 : void 0,
        onClick: () => a && i((m) => !m),
        onKeyDown: (m) => {
          a && (m.key === "Enter" || m.key === " ") && (m.preventDefault(), i((o) => !o));
        },
        className: h(
          "-mx-1.5 flex min-h-[24px] items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors",
          a && "cursor-pointer hover:bg-muted/80"
        ),
        children: [
          d(),
          /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate text-fg-secondary", children: r ? /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1.5 font-medium", children: [
            /* @__PURE__ */ e("span", { children: t.status === "running" ? "思考中" : t.label || "已思考" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] font-normal text-fg-muted", children: t.status === "running" ? /* @__PURE__ */ e(Mo, { startedAt: t.startedAt }) : tr(t.durationMs) })
          ] }) : /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ e("span", { className: "font-medium", children: t.label }),
            t.detail && /* @__PURE__ */ e("span", { className: "ml-1.5 text-[11px] text-fg-muted", children: t.detail })
          ] }) }),
          typeof t.addedCount == "number" && t.addedCount > 0 && /* @__PURE__ */ n("span", { className: "shrink-0 rounded bg-emerald-500/12 px-1.5 py-px font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400", children: [
            "+",
            t.addedCount
          ] }),
          typeof t.updatedCount == "number" && t.updatedCount > 0 && /* @__PURE__ */ n("span", { className: "shrink-0 rounded bg-sky-500/12 px-1.5 py-px font-mono text-[10px] font-medium text-sky-600 dark:text-sky-400", children: [
            "~",
            t.updatedCount
          ] }),
          typeof t.score == "number" && /* @__PURE__ */ n(
            "span",
            {
              className: h(
                "shrink-0 rounded px-1.5 py-px font-mono text-[10px] font-medium",
                t.status === "warning" || t.score < 85 ? "bg-amber-500/12 text-amber-600 dark:text-amber-400" : "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
              ),
              children: [
                t.score,
                "/100"
              ]
            }
          ),
          !r && t.durationMs && t.status !== "running" ? /* @__PURE__ */ e("span", { className: "shrink-0 font-mono text-[10px] text-fg-dim", children: tr(t.durationMs) }) : null,
          a && /* @__PURE__ */ e(
            yt,
            {
              size: 12,
              className: h("shrink-0 text-fg-dim transition-transform duration-150", s && "rotate-90")
            }
          )
        ]
      }
    ),
    a && s && /* @__PURE__ */ n("div", { className: "mb-1.5 mt-1 select-text space-y-1.5 rounded-lg border border-line bg-subtle px-2.5 py-2 text-[11px] text-fg-secondary", children: [
      t.bodyText ? /* @__PURE__ */ e("p", { className: "max-h-[200px] overflow-y-auto whitespace-pre-wrap break-words leading-relaxed text-fg-muted tk-scrollbar", children: t.bodyText }) : r && t.status === "running" ? /* @__PURE__ */ e("p", { className: "text-fg-dim", children: "正在等待模型输出思考链..." }) : null,
      t.chips && t.chips.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1", children: t.chips.slice(0, 16).map((m, o) => /* @__PURE__ */ e(
        "span",
        {
          className: "inline-flex items-center rounded border border-line bg-surface px-1.5 py-0.5 text-[10.5px] text-fg-secondary",
          children: m
        },
        `${m}-${o}`
      )) }),
      t.issues && t.issues.length > 0 && /* @__PURE__ */ e("ul", { className: "space-y-1 text-[10.5px] text-amber-700 dark:text-amber-300", children: t.issues.map((m, o) => /* @__PURE__ */ n("li", { className: "flex items-start gap-1 leading-snug", children: [
        /* @__PURE__ */ e("span", { className: "mt-0.5 shrink-0 text-amber-500", children: "•" }),
        /* @__PURE__ */ e("span", { children: m })
      ] }, o)) })
    ] })
  ] });
}
function Po({
  steps: t,
  streaming: r,
  liveHeadline: a,
  totalDurationMs: s
}) {
  const [i, d] = $(!0);
  if (t.length === 0 && !r) return null;
  const l = t.find((o) => o.status === "running"), u = [...t].reverse().find((o) => o.kind === "verify"), m = r ? (l == null ? void 0 : l.label) || a || "正在思考与调用工作区工具..." : `已执行 ${t.length} 个步骤${typeof (u == null ? void 0 : u.score) == "number" ? ` · 自检 ${u.score} 分` : ""}${s ? ` · ${tr(s)}` : ""}`;
  return /* @__PURE__ */ n("div", { "data-testid": "ai-activity-steps", className: "mb-1.5 select-none", children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        onClick: () => d((o) => !o),
        className: "inline-flex max-w-full items-center gap-1.5 rounded-md py-0.5 pr-2 text-left text-[11.5px] font-medium text-fg-muted transition-colors hover:text-fg",
        children: [
          r ? /* @__PURE__ */ e(lt, { size: 13, className: "shrink-0 animate-spin text-brand-text" }) : /* @__PURE__ */ e(hn, { size: 13, className: "shrink-0 text-emerald-500" }),
          /* @__PURE__ */ e("span", { className: "truncate", children: m }),
          i ? /* @__PURE__ */ e(ut, { size: 12, className: "shrink-0 text-fg-dim" }) : /* @__PURE__ */ e(yt, { size: 12, className: "shrink-0 text-fg-dim" })
        ]
      }
    ),
    i && t.length > 0 && /* @__PURE__ */ e("div", { className: "mt-1 space-y-0.5 border-l border-line pl-2.5", children: t.map((o) => /* @__PURE__ */ e(Lo, { step: o }, o.id)) })
  ] });
}
function Fo({
  theme: t,
  title: r = "Tokeny AI",
  subtitle: a,
  status: s = "ready",
  emptyTitle: i = "描述你的需求，让 AI 协助完成",
  emptyDescription: d = "智能体会结合当前工作区上下文分步规划、调用工具并返回可交互结果。",
  starterPrompts: l,
  points: u = null,
  pointsPerCredit: m = 100,
  quotaExhausted: o = !1,
  onRecharge: p,
  contextItems: c = [],
  onClearContext: v,
  sessions: w,
  activeSessionId: b,
  onSwitchSession: g,
  onCreateSession: x,
  onRenameSession: f,
  onDeleteSession: k,
  docked: N = !0,
  hideDockToggle: z,
  onToggleDock: j,
  onClose: M,
  showSettings: y = !1,
  settingsOpen: T = !1,
  needsSetup: O = !1,
  onToggleSettings: I,
  settingsContent: E,
  model: A,
  modelOptions: F = Io,
  onModelChange: B,
  onManageModels: L,
  messages: D = [],
  prompts: C = [],
  tools: H = [],
  allowImageUpload: _ = !1,
  maxImages: J = 4,
  queuedMessages: U = [],
  onRemoveQueuedMessage: Q,
  placeholder: te,
  busy: ne = !1,
  liveHeadline: re,
  onSend: Z,
  onStop: pe,
  onClear: Te,
  onRegenerate: q,
  onBranch: Ze,
  onUndoMessage: rt,
  onFeedback: Be,
  onConfirm: Ae,
  onReject: _e,
  onBlockAction: ye,
  blockCustomRenderers: Ue,
  className: Ie
}) {
  var an;
  const Me = $n(), { isCompact: Le } = vn(), [Je, Se] = $(""), [He, Fe] = $(((an = F[0]) == null ? void 0 : an.value) ?? "tokeny-pro"), [me, at] = $(null), [Ne, Xe] = $({}), [S, K] = $([]), [ee, ze] = $(!1), [Ce, Qe] = $(null), [mt, st] = $(!1), [Et, Oe] = $(!1), [Kt, Ge] = $(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !1
  ), ot = V(null), Pt = V(null), Vt = V(D.length), Ft = V(null), Qt = V(null), Ot = V(null), et = A ?? He, dt = le(
    () => F.find((P) => P.value === et) ?? F[0],
    [F, et]
  );
  X(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const P = window.matchMedia("(prefers-color-scheme: dark)");
    Ge(P.matches);
    const he = (we) => Ge(we.matches);
    return P.addEventListener("change", he), () => P.removeEventListener("change", he);
  }, [t]), X(() => () => {
    ot.current !== null && window.clearTimeout(ot.current);
  }, []), X(() => {
    const P = Pt.current;
    P && ((D.length > Vt.current || ne) && P.scrollTo({ top: P.scrollHeight, behavior: "smooth" }), Vt.current = D.length);
  }, [D.length, ne]), X(() => {
    if (!Ce) return;
    const P = (he) => {
      he.key === "Escape" && (he.preventDefault(), he.stopPropagation(), Qe(null));
    };
    return window.addEventListener("keydown", P, !0), () => window.removeEventListener("keydown", P, !0);
  }, [Ce]);
  const G = t === "dark" || t === "system" && Kt, oe = ne || s === "thinking", xe = async (P) => {
    const he = typeof P.content == "string" ? P.content : "";
    if (!he) return;
    const we = await gn(he);
    at({ id: P.id, status: we ? "copied" : "failed" }), Zt(we ? "已复制回复内容" : "复制失败，请手动复制"), ot.current !== null && window.clearTimeout(ot.current), ot.current = window.setTimeout(() => {
      at((bt) => (bt == null ? void 0 : bt.id) === P.id ? null : bt);
    }, 1600);
  }, tt = (P) => {
    if (!_ || P.length === 0) return;
    const he = P.filter((we) => we.type.startsWith("image/"));
    he.length !== 0 && he.slice(0, Math.max(0, J - S.length)).forEach((we) => {
      const bt = new FileReader();
      bt.onload = () => {
        typeof bt.result == "string" && K((zt) => zt.length >= J ? zt : [
          ...zt,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: we.name,
            url: bt.result
          }
        ]);
      }, bt.readAsDataURL(we);
    });
  }, Ke = (P) => {
    const he = (P ?? Je).trim();
    if (!he && S.length === 0 || o || ne && !Q && !P) return;
    const we = S.length > 0 ? [...S] : void 0;
    Z == null || Z(he, we), P === void 0 && (Se(""), K([]));
  }, ft = le(() => {
    const P = (Me == null ? void 0 : Me.contexts) ?? [];
    if (P.length === 0) return c;
    const he = new Set(c.map((we) => we.label));
    return [
      ...c,
      ...P.filter((we) => !he.has(we.label)).map((we) => ({ label: we.label, value: we.value }))
    ];
  }, [c, Me == null ? void 0 : Me.contexts]), It = le(() => l && l.length > 0 ? l : C.slice(0, 4).map((P) => ({ title: P, prompt: P })), [C, l]), Mn = !!(w && w.length > 0 && g && x), Ln = !!j && !(z ?? Le), Dt = "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-muted hover:text-fg disabled:cursor-not-allowed disabled:opacity-40", en = (P) => {
    for (let he = P - 1; he >= 0; he--)
      if (D[he].role === "user") return D[he];
  }, tn = typeof u == "number" ? /* @__PURE__ */ e(
    Hr,
    {
      points: u,
      pointsPerCredit: m,
      onClick: p,
      className: "h-6 px-2 text-[11px]"
    }
  ) : void 0;
  return /* @__PURE__ */ n(
    "section",
    {
      "data-slot": "ai-panel",
      "data-theme": t,
      className: h(
        G && "dark",
        "flex h-full min-h-[460px] flex-col overflow-hidden bg-surface text-fg",
        Ie
      ),
      children: [
        Mn && w ? /* @__PURE__ */ e(
          wo,
          {
            title: r,
            sessions: w,
            activeSessionId: b ?? w[0].id,
            streaming: oe,
            docked: N,
            hideDockToggle: z,
            showSettings: y,
            settingsOpen: T,
            needsSetup: O,
            onSwitchSession: g,
            onCreateSession: x,
            onRenameSession: f,
            onDeleteSession: k,
            onClearMessages: Te && D.length > 0 ? Te : void 0,
            onToggleDock: j,
            onToggleSettings: I,
            onClose: M
          }
        ) : /* @__PURE__ */ n("header", { className: "flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3", children: [
          /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
            /* @__PURE__ */ n("span", { className: "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground", children: [
              /* @__PURE__ */ e(Ye, { size: 13 }),
              oe && /* @__PURE__ */ n("span", { className: "absolute -right-0.5 -top-0.5 flex h-2 w-2", children: [
                /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" }),
                /* @__PURE__ */ e("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })
              ] })
            ] }),
            /* @__PURE__ */ n("div", { className: "flex min-w-0 items-baseline gap-1.5", children: [
              /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-medium text-fg", children: r }),
              a && /* @__PURE__ */ e("span", { className: "hidden truncate text-[11px] text-fg-dim sm:inline", children: a })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-0.5", children: [
            x && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: "新建对话",
                "aria-label": "新建对话",
                disabled: ne,
                onClick: x,
                className: Dt,
                children: /* @__PURE__ */ e(nt, { size: 14 })
              }
            ),
            Te && D.length > 0 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: "清空当前对话",
                "aria-label": "清空当前对话",
                disabled: ne,
                onClick: Te,
                className: Dt,
                children: /* @__PURE__ */ e(Fr, { size: 14 })
              }
            ),
            y && I && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                title: "模型与 API 设置",
                "aria-label": "模型与 API 设置",
                onClick: I,
                className: h(Dt, "relative", T && "bg-brand-soft text-brand-text"),
                children: [
                  /* @__PURE__ */ e(qn, { size: 14 }),
                  O && /* @__PURE__ */ e("span", { className: "absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" })
                ]
              }
            ),
            Ln && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "data-testid": "ai-dock-toggle-btn",
                title: N ? "切换为浮窗" : "停靠到右侧",
                "aria-label": N ? "切换为浮窗" : "停靠到右侧",
                onClick: j,
                className: Dt,
                children: N ? /* @__PURE__ */ e(La, { size: 14 }) : /* @__PURE__ */ e(Pa, { size: 14 })
              }
            ),
            M && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "data-testid": "ai-panel-close-btn",
                title: "关闭面板",
                "aria-label": "关闭面板",
                onClick: M,
                className: Dt,
                children: /* @__PURE__ */ e(be, { size: 14 })
              }
            )
          ] })
        ] }),
        T && E && /* @__PURE__ */ e("div", { className: "max-h-[48%] shrink-0 overflow-y-auto border-b border-line bg-subtle/60 p-3 tk-scrollbar", children: E }),
        /* @__PURE__ */ e(
          "div",
          {
            ref: Pt,
            "data-testid": "ai-chat-thread",
            className: "flex-1 space-y-4 overflow-y-auto px-3.5 py-3.5 tk-scrollbar",
            children: D.length === 0 ? /* @__PURE__ */ n("div", { className: "space-y-3.5 pt-2", children: [
              /* @__PURE__ */ n("div", { className: "space-y-1 px-0.5", children: [
                /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 text-[13.5px] font-medium text-fg", children: [
                  /* @__PURE__ */ e(Ye, { size: 15, className: "shrink-0 text-brand-text" }),
                  /* @__PURE__ */ e("span", { children: i })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-[12px] leading-relaxed text-fg-muted", children: d })
              ] }),
              It.length > 0 && /* @__PURE__ */ e("div", { className: "space-y-1.5", children: It.map((P) => /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  disabled: ne || o,
                  onClick: () => Ke(P.prompt),
                  className: "group flex w-full items-start gap-2.5 rounded-xl border border-line bg-subtle/45 p-2.5 text-left transition-colors hover:border-brand/50 hover:bg-brand-soft/35 disabled:opacity-45",
                  children: [
                    /* @__PURE__ */ e("span", { className: "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text dark:bg-brand/15", children: P.icon ?? /* @__PURE__ */ e(Ea, { size: 13 }) }),
                    /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ e("div", { className: "text-[12.5px] font-medium text-fg transition-colors group-hover:text-brand-text", children: P.title }),
                      P.description && /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[11px] text-fg-muted", children: P.description })
                    ] })
                  ]
                },
                P.title
              )) })
            ] }) : D.map((P, he) => {
              var Pn, Fn, On, sn;
              if (P.role === "user") {
                const je = typeof P.content == "string" ? P.content : "";
                return /* @__PURE__ */ n("div", { className: "group flex flex-col items-end", children: [
                  P.images && P.images.length > 0 && /* @__PURE__ */ e("div", { className: "mb-1.5 flex max-w-[88%] flex-wrap justify-end gap-1.5", children: P.images.map((Ct, St) => /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      title: "查看大图",
                      onClick: () => Qe(Ct.url),
                      className: "h-12 w-12 cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface",
                      children: /* @__PURE__ */ e("img", { src: Ct.url, alt: Ct.name ?? `附图 ${St + 1}`, className: "h-full w-full object-cover" })
                    },
                    Ct.id || St
                  )) }),
                  /* @__PURE__ */ e("div", { className: "max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-brand px-3.5 py-2 text-[13px] leading-relaxed text-brand-foreground", children: P.content }),
                  /* @__PURE__ */ n("div", { className: "mt-1 flex items-center gap-2 px-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100", children: [
                    je && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        title: "复制消息",
                        onClick: () => void xe(P),
                        className: "inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-fg",
                        children: [
                          (me == null ? void 0 : me.id) === P.id && me.status === "copied" ? /* @__PURE__ */ e(ge, { size: 10, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 10 }),
                          /* @__PURE__ */ e("span", { children: (me == null ? void 0 : me.id) === P.id && me.status === "copied" ? "已复制" : "复制" })
                        ]
                      }
                    ),
                    je && Z && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        title: "重新发送",
                        onClick: () => Z(je, P.images),
                        className: "inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-fg",
                        children: [
                          /* @__PURE__ */ e(cn, { size: 10 }),
                          /* @__PURE__ */ e("span", { children: "重试" })
                        ]
                      }
                    ),
                    Ze && /* @__PURE__ */ n(
                      "button",
                      {
                        type: "button",
                        title: "从此处分支新会话",
                        onClick: () => Ze(P),
                        className: "inline-flex items-center gap-0.5 text-[10.5px] text-fg-dim transition-colors hover:text-brand-text",
                        children: [
                          /* @__PURE__ */ e(Hs, { size: 10 }),
                          /* @__PURE__ */ e("span", { children: "分支" })
                        ]
                      }
                    ),
                    P.timestamp && /* @__PURE__ */ e("time", { className: "font-mono text-[10px] tabular-nums text-fg-dim", children: P.timestamp })
                  ] })
                ] }, P.id);
              }
              const we = !!(P.streaming || P.status === "streaming"), bt = P.status === "error", zt = en(he), wn = $o(P.usage);
              return /* @__PURE__ */ n("div", { className: "group space-y-2 py-0.5", children: [
                (P.steps && P.steps.length > 0 || we) && /* @__PURE__ */ e(
                  Po,
                  {
                    steps: P.steps ?? [],
                    streaming: we,
                    liveHeadline: re,
                    totalDurationMs: (Pn = P.usage) == null ? void 0 : Pn.latencyMs
                  }
                ),
                bt ? /* @__PURE__ */ n("div", { className: "space-y-2 rounded-xl border border-red-500/25 bg-red-500/[0.08] px-3 py-2.5 text-[12px] text-red-700 dark:text-red-300", children: [
                  /* @__PURE__ */ n("div", { className: "flex items-start gap-1.5", children: [
                    /* @__PURE__ */ e(sr, { size: 14, className: "mt-0.5 shrink-0 text-red-500" }),
                    /* @__PURE__ */ e("div", { className: "min-w-0 flex-1 leading-relaxed", children: P.content })
                  ] }),
                  /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-1.5 pl-5", children: [
                    zt && typeof zt.content == "string" && Z && /* @__PURE__ */ e(
                      Y,
                      {
                        size: "sm",
                        variant: "danger",
                        leadingIcon: /* @__PURE__ */ e(cn, { size: 12 }),
                        onClick: () => Z(zt.content, zt.images),
                        children: "重试请求"
                      }
                    ),
                    y && I && /* @__PURE__ */ e(
                      Y,
                      {
                        size: "sm",
                        variant: "secondary",
                        leadingIcon: /* @__PURE__ */ e(Or, { size: 12 }),
                        onClick: I,
                        children: "检查模型配置"
                      }
                    ),
                    P.errorCode && /* @__PURE__ */ e("span", { className: "ml-auto font-mono text-[10px] opacity-75", children: P.errorCode })
                  ] })
                ] }) : /* @__PURE__ */ n(ae, { children: [
                  P.content !== void 0 && P.content !== "" && P.content !== null || we ? /* @__PURE__ */ n("div", { className: "whitespace-pre-wrap break-words text-[13px] leading-[1.68] text-fg", children: [
                    typeof P.content == "string" ? /* @__PURE__ */ e(Do, { text: P.content }) : P.content,
                    we && /* @__PURE__ */ e("span", { className: "ml-0.5 inline-block h-[13px] w-[2px] translate-y-[2px] animate-pulse rounded-full bg-brand" })
                  ] }) : null,
                  P.blocks && P.blocks.length > 0 && /* @__PURE__ */ e("div", { className: "w-full pt-0.5", children: /* @__PURE__ */ e(
                    Eo,
                    {
                      blocks: P.blocks,
                      customRenderers: Ue,
                      onAction: ye
                    }
                  ) }),
                  P.references && P.references.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: P.references.map((je) => /* @__PURE__ */ n(
                    "button",
                    {
                      type: "button",
                      onClick: je.onClick,
                      className: "inline-flex items-center gap-1 rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-text transition-colors hover:bg-brand/15 dark:bg-brand/15",
                      children: [
                        /* @__PURE__ */ e(jn, { size: 10 }),
                        /* @__PURE__ */ e("span", { children: je.label })
                      ]
                    },
                    je.id
                  )) }),
                  P.confirmation && /* @__PURE__ */ n("div", { className: "w-full rounded-xl border border-line bg-subtle/70 p-3", children: [
                    /* @__PURE__ */ e("div", { className: "text-xs font-medium text-fg", children: P.confirmation.title }),
                    P.confirmation.description && /* @__PURE__ */ e("div", { className: "mt-1 text-[11.5px] leading-relaxed text-fg-muted", children: P.confirmation.description }),
                    P.confirmation.confirmed ? /* @__PURE__ */ n("div", { className: "mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400", children: [
                      /* @__PURE__ */ e(ge, { size: 12 }),
                      "已确认执行"
                    ] }) : /* @__PURE__ */ n("div", { className: "mt-2.5 flex items-center gap-2", children: [
                      /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: () => Ae == null ? void 0 : Ae(P), children: P.confirmation.confirmLabel ?? "确认执行" }),
                      /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", onClick: () => _e == null ? void 0 : _e(P), children: P.confirmation.cancelLabel ?? "取消" })
                    ] })
                  ] }),
                  !we && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2 pt-0.5", children: [
                    /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                      (Fn = P.stats) != null && Fn.added ? /* @__PURE__ */ n("span", { className: "inline-flex items-center rounded bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400", children: [
                        "+",
                        P.stats.added,
                        " 新增"
                      ] }) : null,
                      (On = P.stats) != null && On.updated ? /* @__PURE__ */ n("span", { className: "inline-flex items-center rounded bg-sky-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-sky-600 dark:text-sky-400", children: [
                        "~",
                        P.stats.updated,
                        " 修改"
                      ] }) : null,
                      (sn = P.stats) != null && sn.removed ? /* @__PURE__ */ n("span", { className: "inline-flex items-center rounded bg-red-500/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-red-600 dark:text-red-400", children: [
                        "-",
                        P.stats.removed,
                        " 清理"
                      ] }) : null,
                      P.undoable && !P.undone && rt && /* @__PURE__ */ n(
                        "button",
                        {
                          type: "button",
                          onClick: () => rt(P),
                          className: "inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[10.5px] font-medium text-fg-secondary transition-colors hover:border-line-strong hover:text-fg",
                          children: [
                            /* @__PURE__ */ e(Nt, { size: 10 }),
                            /* @__PURE__ */ e("span", { children: "撤销变更" })
                          ]
                        }
                      ),
                      P.undone && /* @__PURE__ */ e("span", { className: "text-[10.5px] text-fg-dim", children: "已撤销变更" })
                    ] }),
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-1 text-[10.5px] text-fg-dim", children: [
                      wn && /* @__PURE__ */ e("span", { className: "mr-1 font-mono text-[10px] tabular-nums", children: wn }),
                      /* @__PURE__ */ n("div", { className: "flex items-center gap-0.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100", children: [
                        typeof P.content == "string" && P.content.length > 0 && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            title: "复制回复",
                            "aria-label": "复制回复",
                            onClick: () => void xe(P),
                            className: "inline-flex h-6 items-center gap-1 rounded-md px-1.5 transition-colors hover:bg-muted hover:text-fg",
                            children: (me == null ? void 0 : me.id) === P.id && me.status === "copied" ? /* @__PURE__ */ e(ge, { size: 11, className: "text-emerald-500" }) : /* @__PURE__ */ e(kt, { size: 11 })
                          }
                        ),
                        q && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            title: "重新生成",
                            "aria-label": "重新生成",
                            onClick: () => q(P),
                            className: "inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg",
                            children: /* @__PURE__ */ e(cn, { size: 11 })
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            title: "有帮助",
                            "aria-label": "标记为有帮助",
                            "aria-pressed": Ne[P.id] === "up",
                            onClick: () => {
                              Xe((je) => ({ ...je, [P.id]: "up" })), Be == null || Be(P, "up");
                            },
                            className: h(
                              "inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg",
                              Ne[P.id] === "up" && "text-emerald-500"
                            ),
                            children: /* @__PURE__ */ e(Us, { size: 11 })
                          }
                        ),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            title: "待改进",
                            "aria-label": "标记为待改进",
                            "aria-pressed": Ne[P.id] === "down",
                            onClick: () => {
                              Xe((je) => ({ ...je, [P.id]: "down" })), Be == null || Be(P, "down");
                            },
                            className: h(
                              "inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors hover:bg-muted hover:text-fg",
                              Ne[P.id] === "down" && "text-red-500"
                            ),
                            children: /* @__PURE__ */ e(Ks, { size: 11 })
                          }
                        )
                      ] })
                    ] })
                  ] })
                ] })
              ] }, P.id);
            })
          }
        ),
        /* @__PURE__ */ e(
          "form",
          {
            onSubmit: (P) => {
              P.preventDefault(), Ke();
            },
            className: "shrink-0 border-t border-line bg-surface p-2.5",
            children: o ? /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-3 rounded-xl bg-amber-500/[0.1] px-3 py-2.5 text-xs text-amber-700 dark:text-amber-300", children: [
              /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5 font-medium", children: [
                /* @__PURE__ */ e(bn, { size: 13, className: "shrink-0" }),
                "积分余额不足，充值后继续使用 AI 助手"
              ] }),
              p && /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: p, children: "去充值" })
            ] }) : /* @__PURE__ */ n(
              "div",
              {
                onDragOver: (P) => {
                  !_ || !P.dataTransfer.types.includes("Files") || (P.preventDefault(), ze(!0));
                },
                onDragLeave: (P) => {
                  P.currentTarget.contains(P.relatedTarget) || ze(!1);
                },
                onDrop: (P) => {
                  !_ || !P.dataTransfer.types.includes("Files") || (P.preventDefault(), ze(!1), tt(Array.from(P.dataTransfer.files)));
                },
                className: h(
                  "rounded-2xl border p-2.5 transition-colors focus-within:border-brand focus-within:bg-surface",
                  ee ? "border-brand bg-brand-soft/35" : "border-line bg-subtle"
                ),
                children: [
                  (ft.length > 0 || C.length > 0 && D.length > 0) && /* @__PURE__ */ n("div", { className: "mb-2 space-y-1.5 border-b border-line pb-2", children: [
                    ft.length > 0 && /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 text-[11px]", children: [
                      /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-1.5 overflow-x-auto tk-scrollbar-none", children: [
                        /* @__PURE__ */ e(bn, { size: 11, className: "shrink-0 text-brand-text" }),
                        ft.map((P, he) => /* @__PURE__ */ n(
                          "span",
                          {
                            className: "inline-flex shrink-0 items-center gap-1 rounded bg-surface px-1.5 py-0.5 text-[10.5px] text-fg-secondary",
                            children: [
                              /* @__PURE__ */ e("span", { className: "text-fg-dim", children: P.label }),
                              /* @__PURE__ */ e("span", { className: "font-medium text-fg", children: P.value })
                            ]
                          },
                          `${P.label}-${he}`
                        ))
                      ] }),
                      v && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: v,
                          className: "shrink-0 text-[10.5px] text-fg-muted hover:text-fg",
                          children: "清除"
                        }
                      )
                    ] }),
                    C.length > 0 && D.length > 0 && /* @__PURE__ */ e("div", { className: "flex items-center gap-1 overflow-x-auto tk-scrollbar-none", children: C.map((P) => /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        disabled: ne,
                        onClick: () => Ke(P),
                        className: "shrink-0 rounded-md bg-surface px-2 py-0.5 text-[11px] text-fg-secondary transition-colors hover:bg-muted hover:text-brand-text disabled:opacity-45",
                        children: P
                      },
                      P
                    )) })
                  ] }),
                  U.length > 0 && /* @__PURE__ */ e("div", { className: "mb-2 space-y-1 border-b border-line pb-2", children: U.map((P) => /* @__PURE__ */ n(
                    "div",
                    {
                      className: "flex items-center gap-1.5 rounded-lg bg-surface px-2 py-1 text-[11px] text-fg-secondary",
                      children: [
                        /* @__PURE__ */ e("span", { className: "shrink-0 font-medium text-brand-text", children: "排队中" }),
                        /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: P.text }),
                        Q && /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "移除排队消息",
                            onClick: () => Q(P.id),
                            className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg",
                            children: /* @__PURE__ */ e(be, { size: 11 })
                          }
                        )
                      ]
                    },
                    P.id
                  )) }),
                  S.length > 0 && /* @__PURE__ */ e("div", { className: "mb-2 flex flex-wrap gap-1.5", children: S.map((P) => /* @__PURE__ */ n(
                    "div",
                    {
                      className: "relative h-12 w-12 overflow-hidden rounded-lg border border-line bg-surface",
                      children: [
                        /* @__PURE__ */ e("img", { src: P.url, alt: P.name ?? "待发送图片", className: "h-full w-full object-cover" }),
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            "aria-label": "移除图片",
                            onClick: () => K((he) => he.filter((we) => we.id !== P.id)),
                            className: "absolute right-0.5 top-0.5 inline-flex h-4 w-4 items-center justify-center rounded bg-surface/90 text-fg-muted hover:text-fg",
                            children: /* @__PURE__ */ e(be, { size: 10 })
                          }
                        )
                      ]
                    },
                    P.id
                  )) }),
                  /* @__PURE__ */ e(
                    "textarea",
                    {
                      rows: 2,
                      value: Je,
                      onChange: (P) => Se(P.target.value),
                      onPaste: (P) => {
                        if (!_) return;
                        const he = Array.from(P.clipboardData.files).filter((we) => we.type.startsWith("image/"));
                        he.length !== 0 && (P.preventDefault(), tt(he));
                      },
                      onKeyDown: (P) => {
                        !qe(P) && P.key === "Enter" && !P.shiftKey && (P.preventDefault(), Ke());
                      },
                      placeholder: te ?? (ne ? "AI 正在生成中…" : "输入指令，AI 会结合当前工作区上下文处理（Enter 发送，Shift + Enter 换行）"),
                      className: "w-full resize-none border-0 bg-transparent text-[12.5px] leading-relaxed text-fg outline-none placeholder:text-fg-dim"
                    }
                  ),
                  /* @__PURE__ */ n("div", { className: "mt-1.5 flex items-center justify-between gap-1.5", children: [
                    /* @__PURE__ */ n("div", { className: "flex min-w-0 flex-1 items-center gap-1", children: [
                      F.length > 0 && /* @__PURE__ */ n(ae, { children: [
                        /* @__PURE__ */ n(
                          "button",
                          {
                            ref: Qt,
                            type: "button",
                            "data-testid": "ai-model-selector",
                            "aria-haspopup": "listbox",
                            "aria-expanded": mt,
                            onClick: () => st((P) => !P),
                            className: "inline-flex h-6 max-w-[168px] items-center gap-1.5 rounded-lg bg-surface px-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-muted hover:text-fg",
                            children: [
                              /* @__PURE__ */ e(
                                "span",
                                {
                                  className: h(
                                    "h-1.5 w-1.5 shrink-0 rounded-full",
                                    O ? "bg-amber-500" : "bg-emerald-500"
                                  )
                                }
                              ),
                              /* @__PURE__ */ e("span", { className: "truncate", children: (dt == null ? void 0 : dt.label) ?? et }),
                              /* @__PURE__ */ e(
                                ut,
                                {
                                  size: 11,
                                  className: h("shrink-0 text-fg-dim transition-transform", mt && "rotate-180")
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ n(
                          We,
                          {
                            open: mt,
                            onClose: () => st(!1),
                            triggerRef: Qt,
                            placement: "top",
                            align: "start",
                            offset: 6,
                            minWidth: 228,
                            estimatedHeight: 200,
                            popoverMode: "auto",
                            className: "rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
                            children: [
                              /* @__PURE__ */ e("div", { className: "px-2 py-1 text-[10.5px] font-medium text-fg-dim", children: "切换大模型" }),
                              /* @__PURE__ */ e("div", { className: "space-y-0.5", children: F.map((P) => {
                                const he = P.value === et;
                                return /* @__PURE__ */ n(
                                  "button",
                                  {
                                    type: "button",
                                    onClick: () => {
                                      A === void 0 && Fe(P.value), B == null || B(P.value), st(!1);
                                    },
                                    className: h(
                                      "flex w-full items-start justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors",
                                      he ? "bg-brand-soft/60 text-brand-text dark:bg-brand/15" : "text-fg hover:bg-muted"
                                    ),
                                    children: [
                                      /* @__PURE__ */ n("div", { className: "min-w-0", children: [
                                        /* @__PURE__ */ e("div", { className: "truncate text-xs font-medium", children: P.label }),
                                        P.description && /* @__PURE__ */ e("div", { className: "truncate text-[10.5px] text-fg-muted", children: P.description })
                                      ] }),
                                      he && /* @__PURE__ */ e(ge, { size: 12, className: "mt-0.5 shrink-0" })
                                    ]
                                  },
                                  P.value
                                );
                              }) }),
                              L && /* @__PURE__ */ e("div", { className: "mt-1 border-t border-line pt-1", children: /* @__PURE__ */ n(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => {
                                    st(!1), L();
                                  },
                                  className: "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-brand-text hover:bg-brand-soft/45",
                                  children: [
                                    /* @__PURE__ */ e(nt, { size: 12 }),
                                    /* @__PURE__ */ e("span", { children: "管理 / 接入自定义模型" })
                                  ]
                                }
                              ) })
                            ]
                          }
                        )
                      ] }),
                      _ && /* @__PURE__ */ n(ae, { children: [
                        /* @__PURE__ */ e(
                          "button",
                          {
                            type: "button",
                            title: "添加图片（截图、草图或白板照片）",
                            "aria-label": "添加图片",
                            onClick: () => {
                              var P;
                              return (P = Ft.current) == null ? void 0 : P.click();
                            },
                            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-muted hover:text-fg",
                            children: /* @__PURE__ */ e(Ba, { size: 14 })
                          }
                        ),
                        /* @__PURE__ */ e(
                          "input",
                          {
                            ref: Ft,
                            type: "file",
                            accept: "image/png,image/jpeg,image/webp,image/gif",
                            multiple: !0,
                            className: "hidden",
                            onChange: (P) => {
                              tt(Array.from(P.target.files ?? [])), P.target.value = "";
                            }
                          }
                        )
                      ] }),
                      H.length > 0 && /* @__PURE__ */ n(ae, { children: [
                        /* @__PURE__ */ n(
                          "button",
                          {
                            ref: Ot,
                            type: "button",
                            "data-testid": "ai-tools-trigger",
                            "aria-haspopup": "menu",
                            "aria-expanded": Et,
                            onClick: () => Oe((P) => !P),
                            className: h(
                              "inline-flex h-6 shrink-0 items-center gap-1 rounded-lg px-1.5 text-[11px] font-medium transition-colors",
                              Et ? "bg-brand-soft text-brand-text" : "text-fg-muted hover:bg-muted hover:text-fg"
                            ),
                            children: [
                              /* @__PURE__ */ e(Vs, { size: 12 }),
                              /* @__PURE__ */ e("span", { children: "工具" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ e(
                          We,
                          {
                            open: Et,
                            onClose: () => Oe(!1),
                            triggerRef: Ot,
                            placement: "top",
                            align: "start",
                            offset: 6,
                            minWidth: 208,
                            estimatedHeight: 180,
                            popoverMode: "auto",
                            className: "rounded-xl border border-line bg-elevated p-1 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
                            children: H.map((P) => /* @__PURE__ */ n(
                              "button",
                              {
                                type: "button",
                                disabled: P.disabled,
                                onClick: () => {
                                  Oe(!1), P.onClick();
                                },
                                className: h(
                                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors disabled:opacity-45",
                                  P.danger ? "text-red-600 hover:bg-red-500/10 dark:text-red-400" : "text-fg-secondary hover:bg-muted hover:text-fg"
                                ),
                                children: [
                                  P.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0", children: P.icon }),
                                  /* @__PURE__ */ e("span", { className: "truncate", children: P.label })
                                ]
                              },
                              P.id
                            ))
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                      tn,
                      ne ? /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "data-testid": "ai-stop-btn",
                          "aria-label": "停止生成",
                          title: "停止生成",
                          onClick: pe,
                          className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F53F3F] text-white transition-colors hover:bg-[#F76560] dark:bg-[#CB2634]",
                          children: /* @__PURE__ */ e(Ws, { size: 10, className: "fill-current" })
                        }
                      ) : /* @__PURE__ */ e(
                        "button",
                        {
                          type: "submit",
                          "data-testid": "ai-send-btn",
                          "aria-label": "发送消息",
                          title: "发送 (Enter)",
                          disabled: !Je.trim() && S.length === 0,
                          className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground transition-colors hover:bg-brand-hover disabled:bg-muted disabled:text-fg-dim",
                          children: /* @__PURE__ */ e(Ia, { size: 14, strokeWidth: 2.4 })
                        }
                      )
                    ] })
                  ] })
                ]
              }
            )
          }
        ),
        Ce && typeof document < "u" && In(
          /* @__PURE__ */ e(
            "div",
            {
              role: "dialog",
              "aria-label": "图片预览",
              onClick: () => Qe(null),
              className: "fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/70 p-6",
              children: /* @__PURE__ */ e(
                "img",
                {
                  src: Ce,
                  alt: "图片预览",
                  className: "max-h-full max-w-full rounded-xl bg-surface shadow-tk-lg"
                }
              )
            }
          ),
          document.body
        )
      ]
    }
  );
}
const Oo = 380, Ro = 320, Bo = 640;
function _o(t, r, a) {
  return Math.min(a, Math.max(r, Math.round(t)));
}
function cc({
  mode: t,
  defaultMode: r = "closed",
  onModeChange: a,
  openMode: s = "floating",
  dockWidth: i,
  defaultDockWidth: d = Oo,
  minDockWidth: l = Ro,
  maxDockWidth: u = Bo,
  onDockWidthChange: m,
  position: o = "fixed",
  launcherVariant: p = "pill",
  launcherTitle: c = "AI 助手",
  launcherSubtitle: v = "一句话处理 · 智能协助",
  streaming: w = !1,
  keepMounted: b = !0,
  hidden: g = !1,
  panelProps: x,
  renderPanel: f,
  children: k,
  className: N,
  panelClassName: z,
  style: j,
  testId: M
}) {
  const { isCompact: y } = vn(), [T, O] = $(r), [I, E] = $(d), [A, F] = $(null), B = t ?? T, L = i ?? I, D = !!(w || x != null && x.busy || (x == null ? void 0 : x.status) === "thinking"), C = (q) => {
    t === void 0 && O(q), a == null || a(q);
  }, H = (q) => {
    const Ze = _o(q, l, u);
    i === void 0 && E(Ze), m == null || m(Ze);
  }, _ = () => {
    C(B === "docked" ? "floating" : "docked");
  }, J = o === "contained", U = y && !J;
  A && !(!g && !U && B === "docked") && F(null);
  const te = A !== null;
  X(() => {
    if (!te || typeof document > "u") return;
    const q = document.body.style.userSelect;
    return document.body.style.userSelect = "none", () => {
      document.body.style.userSelect = q;
    };
  }, [te]);
  const ne = p === "icon" || U, re = B === "closed", Z = U || B === "floating", pe = !re || b, Te = g ? null : /* @__PURE__ */ n(ae, { children: [
    re && /* @__PURE__ */ n(
      "div",
      {
        "data-slot": "ai-launcher",
        className: h(
          "z-40",
          J ? "absolute bottom-5 right-5" : U ? "fixed bottom-[84px] right-3.5" : "fixed bottom-8 right-6"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute -inset-1 rounded-full bg-brand/20 blur-md"
            }
          ),
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              "data-testid": M ? `${M}-launcher` : "ai-assistant-launcher",
              title: `打开 ${c}`,
              "aria-label": `打开 ${c}`,
              onClick: () => C(s),
              className: h(
                "group relative flex items-center justify-center rounded-full border border-white/15 bg-brand text-brand-foreground shadow-tk-lg transition-all duration-150 hover:bg-brand-hover active:scale-[0.98]",
                ne ? "h-12 w-12" : "h-12 gap-2.5 pl-3 pr-5 hover:-translate-y-0.5"
              ),
              children: [
                ne ? /* @__PURE__ */ e(Ye, { size: 19, className: "shrink-0 transition-transform group-hover:rotate-12" }) : /* @__PURE__ */ n(ae, { children: [
                  /* @__PURE__ */ e("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/18", children: /* @__PURE__ */ e(Ye, { size: 15, className: "shrink-0 transition-transform group-hover:rotate-12" }) }),
                  /* @__PURE__ */ n("span", { className: "flex flex-col items-start leading-tight", children: [
                    /* @__PURE__ */ e("span", { className: "text-[13px] font-medium tracking-wide", children: c }),
                    v && /* @__PURE__ */ e("span", { className: "text-[10.5px] opacity-85", children: v })
                  ] })
                ] }),
                D && /* @__PURE__ */ n(
                  "span",
                  {
                    title: "AI 正在运行中",
                    className: h(
                      "absolute flex h-3 w-3",
                      ne ? "-right-0.5 -top-0.5" : "right-0.5 top-0"
                    ),
                    children: [
                      /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-85" }),
                      /* @__PURE__ */ e("span", { className: "relative inline-flex h-3 w-3 rounded-full border-2 border-surface bg-emerald-400" })
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    !re && U && /* @__PURE__ */ e(
      "div",
      {
        "aria-hidden": "true",
        onClick: () => C("closed"),
        className: "fixed inset-0 z-30 bg-black/40 animate-tk-fade-in"
      }
    ),
    pe && /* @__PURE__ */ n(
      "aside",
      {
        "data-slot": "ai-assistant-panel",
        "data-mode": re ? "closed" : Z ? "floating" : "docked",
        "aria-hidden": re || void 0,
        "data-testid": re ? void 0 : M ? `${M}-${Z ? "floating" : "docked"}` : Z ? "ai-floating-panel" : "ai-docked-panel",
        "aria-label": Z ? `${c}浮窗` : `${c}侧边栏`,
        onPointerDown: !re && Z ? (q) => q.stopPropagation() : void 0,
        className: h(
          re ? "hidden" : "flex flex-col overflow-hidden bg-surface text-fg",
          !re && (U ? "animate-tk-dialog-in fixed inset-x-3 bottom-3 top-[56px] z-40 rounded-2xl border border-line shadow-tk-lg dark:shadow-tk-dark-lg" : Z ? h(
            "animate-tk-dialog-in z-40 rounded-2xl border border-line shadow-tk-lg dark:shadow-tk-dark-lg",
            J ? "absolute bottom-5 right-5 h-[min(560px,calc(100%-40px))] w-[min(392px,calc(100%-32px))]" : "fixed bottom-8 right-6 h-[min(640px,calc(100vh-112px))] w-[404px] max-w-[calc(100vw-24px)]"
          ) : "relative z-20 h-full min-h-0 shrink-0 border-l border-line"),
          z
        ),
        style: re || Z ? void 0 : { width: L },
        children: [
          !re && !Z && /* @__PURE__ */ e(
            "div",
            {
              role: "separator",
              "aria-orientation": "vertical",
              "aria-label": "调整 AI 助手宽度",
              "aria-valuenow": L,
              "aria-valuemin": l,
              "aria-valuemax": u,
              tabIndex: 0,
              "data-testid": M ? `${M}-resize-handle` : "ai-dock-resize-handle",
              title: "拖动调整宽度，双击恢复默认",
              onPointerDown: (q) => {
                q.button === 0 && (q.preventDefault(), q.currentTarget.setPointerCapture(q.pointerId), F({ pointerId: q.pointerId, startX: q.clientX, startWidth: L }));
              },
              onPointerMove: (q) => {
                !A || A.pointerId !== q.pointerId || H(A.startWidth + (A.startX - q.clientX));
              },
              onPointerUp: (q) => {
                !A || A.pointerId !== q.pointerId || (q.currentTarget.releasePointerCapture(q.pointerId), F(null));
              },
              onLostPointerCapture: (q) => {
                (A == null ? void 0 : A.pointerId) === q.pointerId && F(null);
              },
              onDoubleClick: () => H(d),
              onKeyDown: (q) => {
                (q.key === "ArrowLeft" || q.key === "ArrowRight") && (q.preventDefault(), H(L + (q.key === "ArrowLeft" ? 16 : -16)));
              },
              className: "group absolute inset-y-0 -left-[3px] z-30 w-1.5 cursor-col-resize touch-none outline-none",
              children: /* @__PURE__ */ e(
                "span",
                {
                  className: h(
                    "pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 transition-colors",
                    te ? "w-0.5 bg-brand" : "w-px bg-transparent group-hover:w-0.5 group-hover:bg-brand/70 group-focus-visible:w-0.5 group-focus-visible:bg-brand"
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ e("div", { className: "flex min-h-0 flex-1 flex-col overflow-hidden", children: f ? f({
            mode: Z ? "floating" : "docked",
            docked: !Z,
            onToggleDock: U ? void 0 : _,
            onClose: () => C("closed")
          }) : /* @__PURE__ */ e(
            Fo,
            {
              ...x,
              docked: !Z,
              onToggleDock: U ? void 0 : (x == null ? void 0 : x.onToggleDock) ?? _,
              onClose: (x == null ? void 0 : x.onClose) ?? (() => C("closed")),
              className: h("min-h-0 rounded-none border-0", x == null ? void 0 : x.className)
            }
          ) })
        ]
      }
    )
  ] });
  return J ? /* @__PURE__ */ n(
    "div",
    {
      "data-slot": "ai-assistant-shell",
      "data-testid": M,
      style: j,
      className: h("relative flex h-full w-full min-h-0 overflow-hidden", N),
      children: [
        /* @__PURE__ */ e("div", { className: "min-w-0 flex-1 overflow-auto", children: k }),
        Te
      ]
    }
  ) : Te;
}
const Ho = [
  { value: "1:1", label: "1:1", boxClass: "h-4 w-4" },
  { value: "4:3", label: "4:3", boxClass: "h-3.5 w-[18px]" },
  { value: "3:4", label: "3:4", boxClass: "h-[18px] w-3.5" },
  { value: "16:9", label: "16:9", boxClass: "h-3 w-5" },
  { value: "9:16", label: "9:16", boxClass: "h-5 w-3" }
], Uo = ["极简扁平", "3D 玻璃质感", "产品架构图", "科技发布海报", "手绘线稿"], Ko = [
  { value: "tokeny-image-pro", label: "Tokeny Image Pro", description: "高细节商业级出图 · 4 积分/次" },
  { value: "tokeny-image-flash", label: "Tokeny Image Flash", description: "极速草图与方案探索 · 2 积分/次" },
  { value: "tokeny-vector", label: "Tokeny Vector", description: "纯净图标与扁平插画 · 3 积分/次" }
];
function uc({
  theme: t,
  title: r = "AI 绘画创作",
  subtitle: a = "描述画面或上传参考图，生成可直接编辑的视觉资产",
  points: s = 1280,
  costPerRun: i = 4,
  quotaExhausted: d = !1,
  onRecharge: l,
  model: u,
  modelOptions: m = Ko,
  onModelChange: o,
  prompt: p,
  defaultPrompt: c = "",
  onPromptChange: v,
  onEnhancePrompt: w,
  aspectRatio: b,
  aspectOptions: g = Ho,
  onAspectRatioChange: x,
  stylePresets: f = Uo,
  references: k,
  onReferencesChange: N,
  results: z = [],
  onSelectResult: j,
  onApplyResult: M,
  onDownloadResult: y,
  busy: T = !1,
  progress: O,
  onGenerate: I,
  className: E
}) {
  var Ne, Xe;
  const A = ke(), F = ke(), B = V(null), [L, D] = $(c), [C, H] = $(((Ne = m[0]) == null ? void 0 : Ne.value) ?? "tokeny-image-pro"), [_, J] = $(((Xe = g[0]) == null ? void 0 : Xe.value) ?? "1:1"), [U, Q] = $(f[0] ?? ""), [te, ne] = $([]), [re, Z] = $(2), [pe, Te] = $(28), [q, Ze] = $(7.5), [rt, Be] = $(() => Math.floor(1e5 + Math.random() * 899999)), [Ae, _e] = $(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !1
  );
  X(() => {
    if (t !== "system" || typeof window > "u" || !window.matchMedia) return;
    const S = window.matchMedia("(prefers-color-scheme: dark)");
    _e(S.matches);
    const K = (ee) => _e(ee.matches);
    return S.addEventListener("change", K), () => S.removeEventListener("change", K);
  }, [t]);
  const ye = t === "dark" || t === "system" && Ae, Ue = p ?? L, Ie = u ?? C, Me = b ?? _, Le = k ?? te, Je = V(te);
  Je.current = te, X(() => () => {
    Je.current.forEach((S) => S.isBlobUrl && URL.revokeObjectURL(S.src));
  }, []);
  const Se = (S) => {
    p === void 0 && D(S), v == null || v(S);
  }, He = (S) => {
    if (!S || S.length === 0) return;
    const K = Math.max(0, 4 - Le.length), ee = Array.from(S).slice(0, K).map((Ce) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      src: URL.createObjectURL(Ce),
      label: Ce.name,
      isBlobUrl: !0
    })), ze = [...Le, ...ee];
    k === void 0 && ne(ze), N == null || N(ze);
  }, Fe = (S) => {
    S.isBlobUrl && URL.revokeObjectURL(S.src);
    const K = Le.filter((ee) => ee.id !== S.id);
    k === void 0 && ne(K), N == null || N(K);
  }, me = () => {
    const S = Ue.trim();
    !S || T || d || I == null || I({
      prompt: S,
      aspectRatio: Me,
      style: U,
      model: Ie,
      count: re,
      steps: pe,
      guidance: q,
      seed: rt
    });
  }, at = z.find((S) => S.selected) ?? z[0];
  return /* @__PURE__ */ n(
    "section",
    {
      "data-theme": t,
      className: h(
        ye && "dark",
        "flex h-full min-h-[640px] flex-col overflow-hidden rounded-xl border border-line bg-surface text-fg",
        E
      ),
      children: [
        /* @__PURE__ */ n("header", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2.5", children: [
            /* @__PURE__ */ e("span", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-foreground", children: /* @__PURE__ */ e(qr, { size: 15 }) }),
            /* @__PURE__ */ n("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-bold text-fg", children: r }),
              /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: a })
            ] })
          ] }),
          /* @__PURE__ */ e(Hr, { points: s, onClick: l })
        ] }),
        /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/60 px-4 py-2.5", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: "模型" }),
            /* @__PURE__ */ n(it, { size: "sm", tone: "brand", children: [
              i * re,
              " 积分 / 次"
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "w-52", children: /* @__PURE__ */ e(
            Xt,
            {
              size: "sm",
              value: Ie,
              options: m,
              onValueChange: (S) => {
                S && (u === void 0 && H(S), o == null || o(S));
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ n("div", { className: "flex-1 space-y-5 overflow-y-auto px-4 py-4 tk-scrollbar", children: [
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: "mb-1.5 flex items-center justify-between", children: [
              /* @__PURE__ */ e("label", { htmlFor: A, className: "text-xs font-semibold text-fg-secondary", children: "画面描述" }),
              /* @__PURE__ */ n("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    disabled: T,
                    onClick: () => {
                      const S = w == null ? void 0 : w(Ue);
                      typeof S == "string" ? Se(S) : Ue.trim() && Se(`${Ue.trim()}，柔和漫射光，高细节质感，干净构图，商业级视觉呈现`);
                    },
                    className: "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                    children: [
                      /* @__PURE__ */ e(Ye, { size: 11 }),
                      "润色"
                    ]
                  }
                ),
                Ue && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    disabled: T,
                    onClick: () => Se(""),
                    className: "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: [
                      /* @__PURE__ */ e(Fr, { size: 11 }),
                      "清空"
                    ]
                  }
                ),
                /* @__PURE__ */ n("span", { className: "ml-1 font-mono text-[10.5px] tabular-nums text-fg-dim", children: [
                  Ue.length,
                  "/2000"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                id: A,
                rows: 4,
                maxLength: 2e3,
                value: Ue,
                disabled: T || d,
                onChange: (S) => Se(S.target.value),
                onKeyDown: (S) => {
                  qe(S) || (S.metaKey || S.ctrlKey) && S.key === "Enter" && (S.preventDefault(), me());
                },
                placeholder: "描述主体、构图、材质、光影与留白区域，例如：极简 SaaS 产品发布主视觉海报，蓝紫色渐层玻璃卡片，顶部留出标题空间...",
                className: "w-full resize-none rounded-xl border border-line-strong bg-subtle/50 p-3 text-[13px] leading-relaxed text-fg outline-none transition placeholder:text-fg-dim focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/20"
              }
            )
          ] }),
          f.length > 0 && /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "视觉风格" }),
              /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: U })
            ] }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: f.map((S) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: T,
                onClick: () => Q(S),
                className: h(
                  "rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150",
                  U === S ? "border-brand bg-brand-soft text-brand-text dark:border-brand/60 dark:bg-brand/20" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg"
                ),
                children: S
              },
              S
            )) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "画面比例" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold text-fg-muted", children: Me })
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-2", children: g.map((S) => {
              const K = Me === S.value;
              return /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  disabled: T,
                  onClick: () => {
                    b === void 0 && J(S.value), x == null || x(S.value);
                  },
                  className: h(
                    "flex flex-col items-center justify-center gap-1.5 rounded-xl border py-2.5 transition-all duration-150",
                    K ? "border-brand bg-brand-soft/80 text-brand-text dark:border-brand/70 dark:bg-brand/20" : "border-line bg-surface text-fg-muted hover:border-line-strong hover:bg-subtle hover:text-fg"
                  ),
                  children: [
                    /* @__PURE__ */ e("span", { className: "flex h-6 items-center justify-center", children: /* @__PURE__ */ e(
                      "span",
                      {
                        className: h(
                          "block rounded-[3px] border-[1.75px] transition-colors",
                          S.boxClass,
                          K ? "border-brand bg-brand/15" : "border-current opacity-65"
                        )
                      }
                    ) }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold leading-none", children: S.label })
                  ]
                },
                S.value
              );
            }) })
          ] }),
          /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "参考图（垫图 / 风格参考）" }),
              /* @__PURE__ */ n("span", { className: "font-mono text-[11px] text-fg-dim", children: [
                Le.length,
                "/4"
              ] })
            ] }),
            /* @__PURE__ */ n("div", { className: "grid grid-cols-4 gap-2", children: [
              Le.map((S) => /* @__PURE__ */ n(
                "div",
                {
                  className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
                  children: [
                    /* @__PURE__ */ e("img", { src: S.src, alt: S.label ?? "参考图", className: "h-full w-full object-cover" }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "aria-label": `移除 ${S.label ?? "参考图"}`,
                        onClick: () => Fe(S),
                        className: "absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100",
                        children: /* @__PURE__ */ e(be, { size: 11 })
                      }
                    )
                  ]
                },
                S.id
              )),
              Le.length < 4 && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  disabled: T,
                  onClick: () => {
                    var S;
                    return (S = B.current) == null ? void 0 : S.click();
                  },
                  className: "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-subtle/50 text-fg-muted transition hover:border-brand hover:bg-brand-soft/40 hover:text-brand",
                  children: [
                    /* @__PURE__ */ e(Ba, { size: 17 }),
                    /* @__PURE__ */ e("span", { className: "text-[10.5px] font-medium", children: "添加参考图" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                ref: B,
                type: "file",
                hidden: !0,
                multiple: !0,
                accept: "image/*",
                onChange: (S) => {
                  He(S.target.files), S.target.value = "";
                }
              }
            )
          ] }),
          /* @__PURE__ */ n("details", { className: "tk-collapse-item overflow-hidden rounded-xl border border-line bg-subtle/45", children: [
            /* @__PURE__ */ n("summary", { className: "flex w-full cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-fg-secondary transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35", children: [
              /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1.5", children: [
                /* @__PURE__ */ e(Aa, { size: 13, "aria-hidden": "true", className: "text-fg-muted" }),
                "高级参数",
                /* @__PURE__ */ n("span", { className: "font-normal text-fg-dim", children: [
                  "（",
                  re,
                  " 张 · ",
                  pe,
                  " 步 · CFG ",
                  q,
                  "）"
                ] })
              ] }),
              /* @__PURE__ */ e(
                yt,
                {
                  size: 14,
                  "aria-hidden": "true",
                  className: "tk-collapse-chevron shrink-0 text-fg-muted transition-transform duration-200"
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { className: "space-y-3.5 border-t border-line px-3.5 py-3", children: [
              /* @__PURE__ */ n("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "生成数量" }),
                /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1", children: [1, 2, 3, 4].map((S) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": re === S,
                    onClick: () => Z(S),
                    className: h(
                      "h-7 w-7 rounded-lg text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      re === S ? "bg-brand text-brand-foreground shadow-tk-xs" : "border border-line bg-surface text-fg-secondary hover:bg-muted"
                    ),
                    children: S
                  },
                  S
                )) })
              ] }),
              /* @__PURE__ */ e(on, { label: "采样步数 (Steps)", value: pe, min: 10, max: 50, step: 2, onChange: Te }),
              /* @__PURE__ */ e(on, { label: "提示词引导 (CFG)", value: q, min: 1, max: 15, step: 0.5, onChange: Ze }),
              /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ e("label", { htmlFor: F, className: "text-xs font-semibold text-fg-secondary", children: "随机种子 (Seed)" }),
                /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ e(
                    "input",
                    {
                      id: F,
                      type: "number",
                      value: rt,
                      onChange: (S) => Be(Number(S.target.value) || 0),
                      className: "h-7 w-24 rounded-lg border border-line-strong bg-surface px-2 text-right font-mono text-xs text-fg outline-none focus:border-brand"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": "随机生成种子",
                      title: "随机种子",
                      onClick: () => Be(Math.floor(1e5 + Math.random() * 899999)),
                      className: "inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                      children: /* @__PURE__ */ e(Gs, { size: 13 })
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          T && /* @__PURE__ */ e("div", { className: "rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10", children: /* @__PURE__ */ e(Qn, { value: O ?? 64, label: "正在渲染画面..." }) }),
          d && /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200", children: [
            /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5 font-medium", children: [
              /* @__PURE__ */ e(bn, { size: 14 }),
              "积分不足，无法继续生成"
            ] }),
            /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: l, children: "立即充值" })
          ] }),
          z.length > 0 && /* @__PURE__ */ n("div", { children: [
            /* @__PURE__ */ n("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "最近生成" }),
              at && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  onClick: () => y == null ? void 0 : y(at),
                  className: "inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline",
                  children: [
                    /* @__PURE__ */ e($t, { size: 12 }),
                    "下载选中"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-2.5", children: z.map((S) => /* @__PURE__ */ n(
              "div",
              {
                onClick: () => j == null ? void 0 : j(S),
                className: h(
                  "group relative cursor-pointer overflow-hidden rounded-xl border bg-subtle transition-all",
                  S.selected ? "border-brand ring-2 ring-brand/25" : "border-line hover:border-line-strong"
                ),
                children: [
                  /* @__PURE__ */ e("div", { className: "aspect-[4/3] w-full overflow-hidden", children: /* @__PURE__ */ e(
                    "img",
                    {
                      src: S.src,
                      alt: S.prompt ?? "生成结果",
                      className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    }
                  ) }),
                  /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-1 px-2.5 py-2 text-[11px]", children: [
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: S.selected ? "已选中" : S.aspectRatio ?? "候选图" }),
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-1", children: [
                      M && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: (K) => {
                            K.stopPropagation(), M(S);
                          },
                          className: "rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-text hover:bg-brand hover:text-brand-foreground dark:bg-brand/20",
                          children: "应用"
                        }
                      ),
                      y && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "aria-label": "下载此图",
                          onClick: (K) => {
                            K.stopPropagation(), y(S);
                          },
                          className: "inline-flex h-6 w-6 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                          children: /* @__PURE__ */ e($t, { size: 11 })
                        }
                      )
                    ] })
                  ] })
                ]
              },
              S.id
            )) })
          ] })
        ] }),
        /* @__PURE__ */ n("footer", { className: "flex shrink-0 items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3", children: [
          /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: "Ctrl / ⌘ + Enter 立即生成" }),
          /* @__PURE__ */ e(
            Y,
            {
              variant: "primary",
              size: "md",
              disabled: !Ue.trim() || T || d,
              leadingIcon: T ? /* @__PURE__ */ e(lt, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ e(qr, { size: 14 }),
              onClick: me,
              children: T ? "生成中..." : `生成 ${re} 张图片`
            }
          )
        ] })
      ]
    }
  );
}
const Bt = [];
let Vo = 1, Kn = !1;
function ha(t) {
  if (t.key !== "Escape" || Bt.length === 0) return;
  let r = Bt[0];
  for (let a = 1; a < Bt.length; a += 1) {
    const s = Bt[a];
    (s.priority > r.priority || s.priority === r.priority && s.id > r.id) && (r = s);
  }
  t.preventDefault(), t.stopImmediatePropagation(), t.stopPropagation(), r.handler();
}
function xa() {
  typeof window > "u" || (Bt.length > 0 && !Kn ? (window.addEventListener("keydown", ha, !0), Kn = !0) : Bt.length === 0 && Kn && (window.removeEventListener("keydown", ha, !0), Kn = !1));
}
function us(t, r, a = 50) {
  const s = V(r);
  s.current = r, X(() => {
    if (!t) return;
    const i = Vo++, d = {
      id: i,
      priority: a,
      handler: () => s.current()
    };
    return Bt.push(d), xa(), () => {
      const l = Bt.findIndex((u) => u.id === i);
      l >= 0 && Bt.splice(l, 1), xa();
    };
  }, [t, a]);
}
class mc extends xs {
  constructor() {
    super(...arguments);
    br(this, "state", { error: null, detailsOpen: !1 });
    br(this, "reset", () => {
      var a, s;
      this.setState({ error: null, detailsOpen: !1 }), (s = (a = this.props).onReset) == null || s.call(a);
    });
  }
  static getDerivedStateFromError(a) {
    return { error: a };
  }
  componentDidCatch(a, s) {
    var i, d;
    (d = (i = this.props).onError) == null || d.call(i, a, s);
  }
  render() {
    const { error: a, detailsOpen: s } = this.state, {
      children: i,
      variant: d = "card",
      panelName: l,
      title: u = l ? `${l} 暂时不可用` : "当前视图遇到异常",
      description: m = "您的本地草稿与数据不会被清除，可以尝试重新加载该区域。",
      resetLabel: o = "重新加载",
      showDetails: p = !0,
      extraActions: c,
      fallback: v,
      className: w
    } = this.props;
    if (!a) return i;
    if (v) return v({ error: a, reset: this.reset });
    const b = typeof c == "function" ? c({ error: a, reset: this.reset }) : c;
    if (d === "panel")
      return /* @__PURE__ */ n(
        "div",
        {
          role: "alert",
          className: h(
            "flex h-full flex-col items-center justify-center gap-2.5 p-4 text-center text-xs",
            w
          ),
          children: [
            /* @__PURE__ */ e("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/12 text-red-500", children: /* @__PURE__ */ e(Ys, { className: "h-[18px] w-[18px]" }) }),
            /* @__PURE__ */ e("div", { className: "font-semibold text-fg", children: u }),
            /* @__PURE__ */ e("div", { className: "max-w-[240px] break-words text-[11px] text-fg-muted", children: a.message || m }),
            /* @__PURE__ */ n("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-2", children: [
              /* @__PURE__ */ e(
                Y,
                {
                  variant: "secondary",
                  size: "sm",
                  leadingIcon: /* @__PURE__ */ e(Nt, { className: "h-3.5 w-3.5" }),
                  onClick: this.reset,
                  children: o
                }
              ),
              b
            ] })
          ]
        }
      );
    const g = /* @__PURE__ */ n(
      "div",
      {
        role: "alert",
        className: h(
          "w-full rounded-xl border border-line bg-surface p-6",
          d === "page" && "max-w-lg",
          w
        ),
        children: [
          /* @__PURE__ */ e(
            oo,
            {
              status: "error",
              title: u,
              subtitle: m,
              extra: /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-center gap-2", children: [
                /* @__PURE__ */ e(Y, { variant: "primary", size: "sm", leadingIcon: /* @__PURE__ */ e(Nt, { className: "h-3.5 w-3.5" }), onClick: this.reset, children: o }),
                b,
                p && /* @__PURE__ */ e(
                  Y,
                  {
                    variant: "secondary",
                    size: "sm",
                    trailingIcon: s ? /* @__PURE__ */ e(Pr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(ut, { className: "h-3.5 w-3.5" }),
                    onClick: () => this.setState((x) => ({ detailsOpen: !x.detailsOpen })),
                    children: s ? "收起详情" : "查看错误详情"
                  }
                )
              ] })
            }
          ),
          p && s && /* @__PURE__ */ n("pre", { className: "mt-4 max-h-44 overflow-auto rounded-xl border border-line bg-subtle p-3 font-mono text-[11px] leading-relaxed text-red-600 dark:text-red-400", children: [
            a.message,
            a.stack ? `

${a.stack}` : ""
          ] })
        ]
      }
    );
    return d === "page" ? /* @__PURE__ */ e("div", { className: "flex min-h-screen w-screen items-center justify-center bg-canvas p-6 text-fg", children: g }) : g;
  }
}
function fc({
  open: t,
  x: r,
  y: a,
  items: s,
  onClose: i,
  minWidth: d = 208,
  className: l
}) {
  const u = V(null), m = V(null), o = V(i);
  o.current = i;
  const [p, c] = $({ left: r, top: a, openUp: !1 }), v = ir();
  if (us(t && !v, i, 85), _t(() => {
    var O;
    if (!t) return;
    m.current = document.activeElement;
    const f = u.current;
    if (v && f)
      try {
        f.matches(":popover-open") || (O = f.showPopover) == null || O.call(f);
      } catch {
      }
    const k = 10, N = Math.max(d, (f == null ? void 0 : f.offsetWidth) ?? d), z = (f == null ? void 0 : f.offsetHeight) ?? Math.min(360, s.length * 32 + 16), j = Math.min(Math.max(k, r), Math.max(k, window.innerWidth - N - k)), M = a + z > window.innerHeight - k && a - z >= k, y = M ? Math.max(k, a - z) : Math.min(Math.max(k, a), Math.max(k, window.innerHeight - z - k));
    c({ left: j, top: y, openUp: M });
    const T = window.requestAnimationFrame(() => {
      const I = f == null ? void 0 : f.querySelector(
        '[role="menuitem"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)'
      );
      I == null || I.focus({ preventScroll: !0 });
    });
    return () => {
      var I;
      if (window.cancelAnimationFrame(T), v && f)
        try {
          f.matches(":popover-open") && ((I = f.hidePopover) == null || I.call(f));
        } catch {
        }
    };
  }, [v, t, r, a, s.length, d]), X(() => {
    if (!t) return;
    const f = u.current, k = (j) => {
      j.newState === "closed" && o.current();
    }, N = (j) => {
      var M;
      (M = u.current) != null && M.contains(j.target) || o.current();
    }, z = () => o.current();
    return v && f ? f.addEventListener("toggle", k) : window.addEventListener("pointerdown", N, !0), window.addEventListener("resize", z), window.addEventListener("scroll", z, !0), () => {
      v && f ? f.removeEventListener("toggle", k) : window.removeEventListener("pointerdown", N, !0), window.removeEventListener("resize", z), window.removeEventListener("scroll", z, !0);
    };
  }, [v, t]), !t || typeof document > "u") return null;
  const w = () => {
    i(), window.requestAnimationFrame(() => {
      var f, k;
      (k = (f = m.current) == null ? void 0 : f.focus) == null || k.call(f, { preventScroll: !0 });
    });
  }, b = /* @__PURE__ */ e(
    "div",
    {
      ref: u,
      ...v ? { popover: "auto" } : {},
      role: "menu",
      "aria-label": "上下文菜单",
      "data-placement": p.openUp ? "top" : "bottom",
      onContextMenu: (f) => f.preventDefault(),
      onKeyDown: (f) => {
        if (f.key === "Escape") {
          f.preventDefault(), f.stopPropagation(), w();
          return;
        }
        if (f.key === "Tab") {
          i();
          return;
        }
        Lt(
          f,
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
        minWidth: d,
        ...v ? {} : { zIndex: 1300 }
      },
      className: h(
        v && "tk-popover",
        "max-h-[75dvh] overflow-y-auto rounded-xl border border-line bg-elevated/95 p-1.5 text-fg shadow-tk-lg backdrop-blur-md tk-scrollbar tk-menu-stagger",
        !v && (p.openUp ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"),
        l
      ),
      children: s.map((f) => {
        if (f.divider)
          return /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }, f.key);
        if (f.groupTitle)
          return /* @__PURE__ */ e(
            "div",
            {
              className: "px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-fg-muted",
              children: f.groupTitle
            },
            f.key
          );
        const k = f.checked !== void 0;
        return /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            role: k ? "menuitemcheckbox" : "menuitem",
            "aria-checked": k ? !!f.checked : void 0,
            disabled: f.disabled,
            onClick: () => {
              var N;
              f.disabled || ((N = f.onSelect) == null || N.call(f), i());
            },
            className: h(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors focus-visible:bg-muted focus-visible:outline-none",
              f.danger ? "text-red-600 dark:text-red-400 hover:bg-red-500/10" : "text-fg hover:bg-muted",
              f.disabled && "cursor-not-allowed opacity-45 hover:bg-transparent"
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  "aria-hidden": "true",
                  className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted",
                  children: f.checked ? /* @__PURE__ */ e(ge, { className: "h-3.5 w-3.5 text-brand" }) : f.icon
                }
              ),
              /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: f.label }),
              f.shortcut && /* @__PURE__ */ e(
                "span",
                {
                  "aria-hidden": "true",
                  className: "ml-3 shrink-0 font-mono text-[10.5px] text-fg-muted",
                  children: f.shortcut
                }
              )
            ]
          },
          f.key
        );
      })
    }
  );
  if (v) return b;
  const { isDark: g, themeStyle: x } = lr(null);
  return In(
    /* @__PURE__ */ e("div", { className: h(g && "dark"), style: x, children: b }),
    document.body
  );
}
const Wo = [0.25, 0.35, 0.5, 0.65, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3], Go = [0.5, 0.75, 1, 1.25, 1.5, 2];
function dn(t, r = 0.25, a = 3) {
  return Number.isFinite(t) ? Math.min(a, Math.max(r, Math.round(t * 100) / 100)) : 1;
}
function ga(t, r, a = Wo) {
  const s = dn(t, a[0], a[a.length - 1]);
  if (r > 0) return a.find((i) => i > s + 0.015) ?? a[a.length - 1];
  for (let i = a.length - 1; i >= 0; i -= 1)
    if (a[i] < s - 0.015) return a[i];
  return a[0];
}
function bc(t, r, a = {}) {
  const { min: s = 0.25, max: i = 3, enabled: d = !0 } = a;
  X(() => {
    const l = t.current;
    if (!l || !d) return;
    const u = (m) => {
      if (!m.ctrlKey && !m.metaKey) return;
      m.preventDefault(), m.stopPropagation();
      const o = l.getBoundingClientRect(), p = m.clientX - o.left, c = m.clientY - o.top, v = l.scrollLeft, w = l.scrollTop, b = Math.max(-120, Math.min(120, m.deltaY)), g = Math.exp(-b * 45e-4);
      r((x) => {
        const f = dn(x * g, s, i);
        if (Math.abs(f - x) > 1e-3 && x > 0) {
          const k = f / x;
          window.requestAnimationFrame(() => {
            l.scrollLeft = Math.max(0, (v + p) * k - p), l.scrollTop = Math.max(0, (w + c) * k - c);
          });
        }
        return f;
      });
    };
    return l.addEventListener("wheel", u, { passive: !1 }), () => l.removeEventListener("wheel", u);
  }, [t, r, s, i, d]);
}
function pc({
  zoom: t,
  onChange: r,
  min: a = 0.25,
  max: s = 3,
  presets: i = Go,
  onFitWidth: d,
  onFitPage: l,
  compact: u = !1,
  className: m
}) {
  const [o, p] = $(!1), c = V(null), v = V(null), w = Math.round(dn(t, a, s) * 100), b = h(
    "inline-flex items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
    u ? "h-5 w-5" : "h-7 w-7"
  );
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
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
            disabled: t <= a + 5e-3,
            onClick: () => r(dn(ga(t, -1), a, s)),
            className: b,
            children: /* @__PURE__ */ e(Mr, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ n(
          "button",
          {
            ref: c,
            type: "button",
            "aria-haspopup": "menu",
            "aria-expanded": o,
            "aria-label": "缩放比例预设",
            onClick: () => p((g) => !g),
            className: h(
              "inline-flex items-center justify-center gap-1 rounded-md px-1.5 font-mono font-medium tabular-nums text-fg transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              u ? "h-5 min-w-[46px] text-[11px]" : "h-7 min-w-[56px] text-[12px]"
            ),
            children: [
              /* @__PURE__ */ n("span", { children: [
                w,
                "%"
              ] }),
              /* @__PURE__ */ e(ut, { className: h("h-3 w-3 text-fg-muted transition-transform", o && "rotate-180") })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "放大",
            "aria-label": "放大",
            disabled: t >= s - 5e-3,
            onClick: () => r(dn(ga(t, 1), a, s)),
            className: b,
            children: /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" })
          }
        ),
        (l || d) && /* @__PURE__ */ n(ae, { children: [
          /* @__PURE__ */ e("span", { className: "mx-0.5 h-3.5 w-px bg-line" }),
          d && /* @__PURE__ */ e("button", { type: "button", title: "适应宽度", "aria-label": "适应宽度", onClick: d, className: b, children: /* @__PURE__ */ e(Da, { className: "h-3.5 w-3.5" }) }),
          l && /* @__PURE__ */ e("button", { type: "button", title: "适应整页", "aria-label": "适应整页", onClick: l, className: b, children: /* @__PURE__ */ e($a, { className: "h-3.5 w-3.5" }) })
        ] }),
        /* @__PURE__ */ n(
          We,
          {
            open: o,
            onClose: () => p(!1),
            triggerRef: c,
            floatingRef: v,
            placement: "top",
            align: "center",
            minWidth: 168,
            offset: 8,
            estimatedHeight: 240,
            popoverMode: "auto",
            role: "menu",
            "aria-label": "缩放预设",
            onKeyDown: (g) => {
              Lt(g, v.current, '[role="menuitem"]', {
                orientation: "vertical",
                loop: !0
              });
            },
            className: "min-w-[168px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-lg dark:shadow-tk-dark-md",
            children: [
              i.map((g) => {
                const x = Math.abs(g - t) < 0.02;
                return /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    onClick: () => {
                      r(dn(g, a, s)), p(!1);
                    },
                    className: h(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[12px] transition-colors focus-visible:bg-subtle focus-visible:outline-none",
                      x ? "bg-brand-soft font-semibold text-brand" : "text-fg hover:bg-subtle"
                    ),
                    children: [
                      /* @__PURE__ */ n("span", { children: [
                        Math.round(g * 100),
                        "%"
                      ] }),
                      g === 1 && /* @__PURE__ */ e("span", { className: "font-sans text-[10.5px] text-fg-muted", children: "原始大小" })
                    ]
                  },
                  g
                );
              }),
              (d || l) && /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1 border-0 border-t border-line" }),
              d && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    d(), p(!1);
                  },
                  className: "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none",
                  children: [
                    /* @__PURE__ */ e("span", { children: "适应宽度" }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-fg-muted", children: "Shift+1" })
                  ]
                }
              ),
              l && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    l(), p(!1);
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
function hc({ left: t, center: r, right: a, className: s }) {
  return /* @__PURE__ */ n(
    "div",
    {
      className: h(
        "flex h-7 w-full shrink-0 items-center justify-between gap-2 overflow-hidden border-t border-line bg-surface px-2.5 text-[11px] text-fg-secondary select-none sm:gap-3 sm:px-3",
        s
      ),
      children: [
        /* @__PURE__ */ e("div", { className: "flex min-w-0 flex-1 items-center gap-2 overflow-hidden sm:gap-2.5", children: t }),
        r && /* @__PURE__ */ e("div", { className: "hidden min-w-0 items-center gap-2 md:flex", children: r }),
        /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1.5 sm:gap-2", children: a })
      ]
    }
  );
}
function xc({ icon: t, children: r, active: a, onClick: s, title: i, className: d }) {
  const l = h(
    "inline-flex h-5 items-center gap-1 rounded px-1.5 text-[11px] tabular-nums transition-colors",
    a ? "bg-brand-soft font-medium text-brand" : "text-fg-secondary",
    s && !a && "cursor-pointer hover:bg-subtle hover:text-fg",
    d
  );
  return s ? /* @__PURE__ */ n("button", { type: "button", title: i, onClick: s, className: l, children: [
    t,
    /* @__PURE__ */ e("span", { children: r })
  ] }) : /* @__PURE__ */ n("span", { title: i, className: l, children: [
    t,
    /* @__PURE__ */ e("span", { children: r })
  ] });
}
const Yo = {
  default: void 0,
  temperature: "linear-gradient(90deg, #3b82f6 0%, #94a3b8 50%, #f59e0b 100%)",
  tint: "linear-gradient(90deg, #22c55e 0%, #94a3b8 50%, #ec4899 100%)",
  saturation: "linear-gradient(90deg, #64748b 0%, #38bdf8 50%, #f43f5e 100%)",
  exposure: "linear-gradient(90deg, #0f172a 0%, #64748b 50%, #f8fafc 100%)",
  hue: "linear-gradient(90deg, #ef4444 0%, #eab308 17%, #22c55e 33%, #06b6d4 50%, #3b82f6 67%, #a855f7 83%, #ef4444 100%)"
};
function gc({
  label: t,
  value: r,
  min: a,
  max: s,
  step: i = 1,
  defaultValue: d = 0,
  unit: l = "",
  decimals: u,
  trackStyle: m = "default",
  disabled: o = !1,
  formatValue: p,
  onChange: c,
  onCommit: v,
  className: w
}) {
  const [b, g] = $(!1), [x, f] = $(""), k = V(null), N = V(null), z = Math.max(a, Math.min(s, Number.isFinite(r) ? r : d)), j = Math.max(1e-6, s - a), M = (z - a) / j * 100, y = a < 0 && s > 0, T = y ? (0 - a) / j * 100 : 0, O = u ?? (i < 0.1 ? 2 : i < 1 ? 1 : 0), I = p ? p(z) : `${y && z > 0 ? "+" : ""}${z.toFixed(O)}${l}`, E = (C) => {
    const H = Math.max(a, Math.min(s, C));
    return Number((Math.round(H / i) * i).toFixed(4));
  };
  X(() => {
    b && k.current && (k.current.focus(), k.current.select());
  }, [b]);
  const A = () => {
    g(!1);
    const C = Number.parseFloat(x.replace(/[^\d.+-]/g, ""));
    if (Number.isFinite(C)) {
      const H = E(C);
      c(H), v == null || v(H);
    }
  }, F = () => {
    if (o) return;
    const C = E(d);
    c(C), v == null || v(C);
  }, B = (C) => {
    if (o) return;
    C.currentTarget.setPointerCapture(C.pointerId), N.current = { startX: C.clientX, startVal: z, moved: !1 };
    const _ = (U) => {
      const Q = N.current;
      if (!Q) return;
      const te = U.clientX - Q.startX;
      if (Math.abs(te) > 2 && (Q.moved = !0), !Q.moved) return;
      const ne = U.shiftKey ? 0.25 : 1, re = E(Q.startVal + te / 160 * j * ne);
      c(re);
    }, J = () => {
      const U = N.current;
      N.current = null, window.removeEventListener("pointermove", _), window.removeEventListener("pointerup", J), U != null && U.moved && (v == null || v(z));
    };
    window.addEventListener("pointermove", _), window.addEventListener("pointerup", J);
  }, L = Yo[m], D = Math.abs(z - d) > i / 10;
  return /* @__PURE__ */ n("div", { className: h("flex flex-col gap-1.5 select-none", o && "opacity-50", w), children: [
    /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 text-[12px]", children: [
      /* @__PURE__ */ e(
        "span",
        {
          onPointerDown: B,
          onDoubleClick: F,
          title: "左右拖拽微调（按住 Shift 精细调节），双击恢复默认",
          className: h(
            "truncate font-medium text-fg-secondary transition-colors",
            !o && "cursor-ew-resize hover:text-fg"
          ),
          children: t
        }
      ),
      /* @__PURE__ */ n("div", { className: "flex items-center gap-1", children: [
        D && !o && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "恢复默认值",
            "aria-label": `重置${t}`,
            onClick: F,
            className: "inline-flex h-4 w-4 items-center justify-center rounded text-fg-muted transition-colors hover:bg-subtle hover:text-brand",
            children: /* @__PURE__ */ e(Nt, { className: "h-2.5 w-2.5" })
          }
        ),
        b ? /* @__PURE__ */ e(
          "input",
          {
            ref: k,
            value: x,
            onChange: (C) => f(C.target.value),
            onBlur: A,
            onKeyDown: (C) => {
              qe(C) || (C.key === "Enter" && A(), C.key === "Escape" && g(!1));
            },
            className: "h-5 w-16 rounded border border-brand bg-surface px-1.5 text-right font-mono text-[11px] text-fg outline-none"
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: o,
            onClick: () => {
              f(String(z)), g(!0);
            },
            onDoubleClick: F,
            className: "rounded px-1 py-0.5 font-mono text-[11px] tabular-nums text-fg transition-colors hover:bg-subtle",
            children: I
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ n("div", { className: "relative flex h-4 items-center", children: [
      /* @__PURE__ */ n(
        "div",
        {
          className: "relative h-1.5 w-full overflow-hidden rounded-full bg-subtle",
          style: L ? { background: L } : void 0,
          children: [
            !L && /* @__PURE__ */ e(
              "div",
              {
                className: "absolute top-0 bottom-0 rounded-full bg-brand",
                style: y ? { left: `${Math.min(T, M)}%`, width: `${Math.abs(M - T)}%` } : { left: 0, width: `${M}%` }
              }
            ),
            y && /* @__PURE__ */ e(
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
          style: { left: `${M}%` }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          type: "range",
          "aria-label": t,
          disabled: o,
          min: a,
          max: s,
          step: i,
          value: z,
          onChange: (C) => c(Number(C.target.value)),
          onMouseUp: (C) => v == null ? void 0 : v(Number(C.currentTarget.value)),
          onTouchEnd: (C) => v == null ? void 0 : v(Number(C.currentTarget.value)),
          onDoubleClick: F,
          className: "absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        }
      )
    ] })
  ] });
}
function vc({
  open: t,
  query: r,
  onQueryChange: a,
  totalMatches: s,
  activeIndex: i,
  onPrev: d,
  onNext: l,
  onClose: u,
  placeholder: m = "查找节点、文本或属性...",
  caseSensitive: o,
  onToggleCaseSensitive: p,
  testId: c,
  inputTestId: v,
  counterTestId: w,
  className: b
}) {
  const g = V(null);
  if (us(t, u, 70), X(() => {
    t && window.requestAnimationFrame(() => {
      var k, N;
      (k = g.current) == null || k.focus(), (N = g.current) == null || N.select();
    });
  }, [t]), !t) return null;
  const f = r.trim().length > 0 ? s === 0 ? "无结果" : `${Math.min(i + 1, s)} / ${s}` : "";
  return /* @__PURE__ */ n(
    "div",
    {
      role: "search",
      "data-testid": c,
      onPointerDown: (k) => k.stopPropagation(),
      onDoubleClick: (k) => k.stopPropagation(),
      className: h(
        "inline-flex items-center gap-1 rounded-xl border border-line bg-elevated/95 px-2.5 py-1.5 shadow-tk-lg backdrop-blur-md animate-tk-menu-in",
        b
      ),
      children: [
        /* @__PURE__ */ e(Ht, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: g,
            type: "text",
            "data-testid": v,
            value: r,
            onChange: (k) => a(k.target.value),
            onKeyDown: (k) => {
              qe(k) || (k.key === "Enter" ? (k.preventDefault(), k.shiftKey ? d() : l()) : k.key === "ArrowDown" ? (k.preventDefault(), l()) : k.key === "ArrowUp" && (k.preventDefault(), d()));
            },
            placeholder: m,
            className: "w-44 bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none sm:w-52"
          }
        ),
        f && /* @__PURE__ */ e(
          "span",
          {
            "data-testid": w,
            className: h(
              "shrink-0 px-1 font-mono text-[11px] tabular-nums",
              s === 0 ? "text-red-600 dark:text-red-400" : "text-fg-muted"
            ),
            children: f
          }
        ),
        p && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "区分大小写",
            "aria-pressed": o,
            onClick: p,
            className: h(
              "inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-semibold transition-colors",
              o ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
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
            disabled: s === 0,
            onClick: d,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
            children: /* @__PURE__ */ e(Pr, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "下一个 (Enter)",
            "aria-label": "下一个匹配项",
            disabled: s === 0,
            onClick: l,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
            children: /* @__PURE__ */ e(ut, { className: "h-3.5 w-3.5" })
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
            children: /* @__PURE__ */ e(be, { className: "h-3.5 w-3.5" })
          }
        )
      ]
    }
  );
}
function yc({
  open: t,
  onClose: r,
  title: a = "快捷键速查表",
  description: s = "掌握高频键盘操作，大幅提升画布与工作台编辑效率。",
  categories: i,
  headerExtra: d
}) {
  return /* @__PURE__ */ e(Jt, { open: t, onOpenChange: (l) => {
    l || r();
  }, title: a, description: s, size: "lg", children: /* @__PURE__ */ n("div", { className: "space-y-4", children: [
    d && /* @__PURE__ */ e("div", { className: "rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5", children: d }),
    /* @__PURE__ */ e("div", { className: "grid gap-4 md:grid-cols-2", children: i.map((l) => /* @__PURE__ */ n(
      "div",
      {
        className: "rounded-xl border border-line bg-surface p-3.5",
        children: [
          /* @__PURE__ */ n("div", { className: "mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-brand", children: [
            /* @__PURE__ */ e(qs, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ e("span", { children: l.title })
          ] }),
          /* @__PURE__ */ e("div", { className: "space-y-1.5", children: l.items.map((u) => /* @__PURE__ */ n(
            "div",
            {
              className: "flex items-center justify-between gap-3 rounded-lg px-1.5 py-1 text-[12.5px] transition-colors hover:bg-subtle/70",
              children: [
                /* @__PURE__ */ e("span", { className: "text-fg-secondary", children: u.label }),
                /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: u.keys.map((m, o) => /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1", children: [
                  o > 0 && /* @__PURE__ */ e("span", { className: "text-[10px] text-fg-muted", children: u.separator ?? "+" }),
                  /* @__PURE__ */ e(Ul, { children: m })
                ] }, `${m}-${o}`)) })
              ]
            },
            `${l.title}-${u.label}`
          )) })
        ]
      },
      l.title
    )) })
  ] }) });
}
function wc({
  title: t,
  icon: r,
  extra: a,
  defaultOpen: s = !0,
  collapsible: i = !0,
  children: d,
  className: l
}) {
  const [u, m] = $(s);
  return /* @__PURE__ */ n("section", { className: h("border-b border-line last:border-b-0", l), children: [
    /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 px-3 py-2", children: [
      /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          disabled: !i,
          "aria-expanded": i ? u : void 0,
          onClick: () => i && m((o) => !o),
          className: h(
            "flex min-w-0 flex-1 items-center gap-1.5 rounded text-left text-[12px] font-semibold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
            i ? "cursor-pointer" : "cursor-default"
          ),
          children: [
            i && /* @__PURE__ */ e(
              yt,
              {
                className: h("h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-200", u && "rotate-90")
              }
            ),
            r && /* @__PURE__ */ e("span", { className: "shrink-0 text-fg-muted", children: r }),
            /* @__PURE__ */ e("span", { className: "truncate", children: t })
          ]
        }
      ),
      a && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1", children: a })
    ] }),
    u && /* @__PURE__ */ e("div", { className: "space-y-2.5 px-3 pb-3 pt-0.5", children: d })
  ] });
}
function kc({ label: t, children: r, className: a }) {
  return /* @__PURE__ */ n("div", { className: h("grid grid-cols-[76px_minmax(0,1fr)] items-center gap-2", a), children: [
    /* @__PURE__ */ e("span", { className: "truncate text-[12px] text-fg-secondary", children: t }),
    /* @__PURE__ */ e("div", { className: "min-w-0", children: r })
  ] });
}
function qo(t, r, a) {
  const s = r.trim().toLowerCase(), i = (d) => {
    var u;
    const l = [];
    for (const m of d) {
      const o = m.children ? i(m.children) : void 0, p = !s || m.name.toLowerCase().includes(s) || (((u = m.meta) == null ? void 0 : u.toLowerCase().includes(s)) ?? !1), c = a === "all" || m.type === a;
      (p && c || o && o.length > 0) && l.push({ ...m, children: o });
    }
    return l;
  };
  return i(t);
}
function Nc({
  items: t,
  selectedIds: r,
  onSelect: a,
  onToggleVisible: s,
  onToggleLock: i,
  onReorder: d,
  onContextMenu: l,
  searchable: u = !0,
  filterOptions: m,
  emptyText: o = "暂无图层",
  className: p
}) {
  const [c, v] = $(""), [w, b] = $("all"), [g, x] = $(() => {
    const O = {}, I = (E) => {
      var A;
      for (const F of E)
        (A = F.children) != null && A.length && (O[F.id] = !0, I(F.children));
    };
    return I(t), O;
  }), [f, k] = $(null), [N, z] = $(null), j = le(
    () => qo(t, c, w),
    [t, c, w]
  ), M = le(() => new Set(r), [r]), y = (O, I) => {
    if (O.metaKey || O.ctrlKey) {
      const E = M.has(I) ? r.filter((A) => A !== I) : [...r, I];
      a(E);
    } else
      a([I]);
  }, T = (O, I = 0) => O.map((E) => {
    var C;
    const A = !!((C = E.children) != null && C.length), F = g[E.id] ?? !0, B = M.has(E.id), L = E.visible === !1, D = E.locked === !0;
    return /* @__PURE__ */ n("div", { children: [
      /* @__PURE__ */ n(
        "div",
        {
          role: "treeitem",
          "aria-selected": B,
          draggable: !!d,
          onDragStart: () => k(E.id),
          onDragOver: (H) => {
            !d || !f || f === E.id || (H.preventDefault(), z(E.id));
          },
          onDragLeave: () => {
            N === E.id && z(null);
          },
          onDrop: (H) => {
            H.preventDefault(), d && f && f !== E.id && d(f, E.id), k(null), z(null);
          },
          onDragEnd: () => {
            k(null), z(null);
          },
          onClick: (H) => y(H, E.id),
          onContextMenu: (H) => l == null ? void 0 : l(H, E),
          style: { paddingLeft: 8 + I * 14 },
          className: h(
            "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg pr-1.5 text-[12px] transition-colors select-none",
            B ? "bg-brand-soft font-medium text-brand" : "text-fg hover:bg-subtle",
            L && "opacity-50",
            N === E.id && "ring-1 ring-brand"
          ),
          children: [
            d && /* @__PURE__ */ e(Ta, { className: "h-3 w-3 shrink-0 text-fg-muted opacity-0 transition-opacity group-hover:opacity-70" }),
            A ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": F ? "折叠图层组" : "展开图层组",
                onClick: (H) => {
                  H.stopPropagation(), x((_) => ({ ..._, [E.id]: !F }));
                },
                className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-muted hover:text-fg",
                children: /* @__PURE__ */ e(yt, { className: h("h-3 w-3 transition-transform", F && "rotate-90") })
              }
            ) : /* @__PURE__ */ e("span", { className: "h-4 w-4 shrink-0" }),
            E.thumbnail ? /* @__PURE__ */ e("span", { className: "inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-subtle", children: E.thumbnail }) : /* @__PURE__ */ e("span", { className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted", children: E.icon ?? (A ? F ? /* @__PURE__ */ e(Sa, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(ja, { className: "h-3.5 w-3.5" }) : null) }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: E.name }),
            E.meta && /* @__PURE__ */ e("span", { className: "hidden shrink-0 font-mono text-[10px] text-fg-muted group-hover:hidden sm:inline", children: E.meta }),
            /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-0.5", children: [
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: D ? "解锁图层" : "锁定图层",
                  "aria-label": D ? "解锁图层" : "锁定图层",
                  onClick: (H) => {
                    H.stopPropagation(), i(E.id);
                  },
                  className: h(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    D ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: D ? /* @__PURE__ */ e(_a, { className: "h-3 w-3" }) : /* @__PURE__ */ e(Zs, { className: "h-3 w-3" })
                }
              ),
              s && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: L ? "显示图层" : "隐藏图层",
                  "aria-label": L ? "显示图层" : "隐藏图层",
                  onClick: (H) => {
                    H.stopPropagation(), s(E.id);
                  },
                  className: h(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    L ? "text-fg-muted opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: L ? /* @__PURE__ */ e(ar, { className: "h-3 w-3" }) : /* @__PURE__ */ e(En, { className: "h-3 w-3" })
                }
              )
            ] })
          ]
        }
      ),
      A && F && T(E.children, I + 1)
    ] }, E.id);
  });
  return /* @__PURE__ */ n("div", { className: h("flex flex-col rounded-xl border border-line bg-surface", p), children: [
    (u || (m == null ? void 0 : m.length)) && /* @__PURE__ */ n("div", { className: "space-y-2 border-b border-line p-2", children: [
      u && /* @__PURE__ */ n("div", { className: "relative", children: [
        /* @__PURE__ */ e(Ht, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: c,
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
          className: h(
            "rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors",
            w === O.value ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
          ),
          children: O.label
        },
        O.value
      )) })
    ] }),
    /* @__PURE__ */ e("div", { role: "tree", className: "max-h-72 space-y-0.5 overflow-y-auto p-1.5", children: j.length > 0 ? T(j) : /* @__PURE__ */ e("div", { className: "py-6 text-center text-[12px] text-fg-muted", children: o }) })
  ] });
}
function zc({
  spaces: t,
  activeId: r,
  onSelect: a,
  onCreateTeam: s,
  compact: i = !1,
  className: d
}) {
  const [l, u] = $(!1), m = V(null), o = V(null), p = t.find((x) => x.id === r) ?? t[0], c = t.filter((x) => x.kind === "personal"), v = t.filter((x) => x.kind === "team");
  if (!p) return null;
  const w = p.kind === "personal", b = w ? "私有空间 · 仅自己可见" : ["团队空间", p.roleLabel, typeof p.memberCount == "number" ? `${p.memberCount}人` : ""].filter(Boolean).join(" · "), g = (x) => {
    const f = x.id === p.id, k = x.kind === "personal";
    return /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": f,
        onClick: () => {
          u(!1), f || a(x.id);
        },
        className: h(
          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
          f ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: h(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                k ? "bg-subtle text-fg-secondary" : "bg-brand-soft text-brand"
              ),
              children: k ? /* @__PURE__ */ e(Zr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Jr, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ n("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ n("span", { className: "flex items-center gap-1.5 text-[12.5px] font-semibold", children: [
              /* @__PURE__ */ e("span", { className: "truncate", children: x.name }),
              k && /* @__PURE__ */ n("span", { className: "inline-flex shrink-0 items-center gap-0.5 rounded bg-subtle px-1 py-0.5 text-[10px] font-medium text-fg-muted", children: [
                /* @__PURE__ */ e(_a, { className: "h-2.5 w-2.5" }),
                "私有"
              ] })
            ] }),
            /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: k ? "仅自己可见 · 私有工作空间" : [x.roleLabel ?? "团队成员", typeof x.memberCount == "number" ? `${x.memberCount}人` : ""].filter(Boolean).join(" · ") })
          ] }),
          f && /* @__PURE__ */ e(ge, { className: "h-4 w-4 shrink-0 text-brand" })
        ]
      },
      x.id
    );
  };
  return /* @__PURE__ */ n("div", { className: h("relative", d), children: [
    /* @__PURE__ */ n(
      "button",
      {
        ref: m,
        type: "button",
        "aria-haspopup": "listbox",
        "aria-expanded": l,
        onClick: () => u((x) => !x),
        className: h(
          "flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-2 text-left transition-colors hover:border-line-strong hover:bg-subtle/60",
          i && "w-auto justify-center p-1.5"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: h(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                w ? "bg-subtle text-fg-secondary" : "bg-brand text-white"
              ),
              children: w ? /* @__PURE__ */ e(Zr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Jr, { className: "h-3.5 w-3.5" })
            }
          ),
          !i && /* @__PURE__ */ n(ae, { children: [
            /* @__PURE__ */ n("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e("span", { className: "block truncate text-[12.5px] font-semibold text-fg", children: p.name }),
              /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: b })
            ] }),
            /* @__PURE__ */ e(ti, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ e(
      We,
      {
        open: l,
        onClose: () => u(!1),
        triggerRef: m,
        popoverMode: "auto",
        placement: "top",
        align: "start",
        minWidth: 256,
        offset: 8,
        estimatedHeight: 280,
        children: ({ placement: x }) => /* @__PURE__ */ n(
          "div",
          {
            ref: o,
            role: "listbox",
            "aria-label": "切换个人或团队空间",
            onKeyDown: (f) => {
              o.current && Lt(f, o.current, "button:not(:disabled)", {
                orientation: "vertical"
              });
            },
            className: h(
              "min-w-[256px] rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg",
              x === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
            ),
            children: [
              c.length > 0 && /* @__PURE__ */ n(ae, { children: [
                /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-1 text-[10.5px] font-semibold text-fg-muted", children: "个人空间" }),
                /* @__PURE__ */ e("div", { className: "space-y-0.5", children: c.map(g) }),
                /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1.5 border-0 border-t border-line" })
              ] }),
              /* @__PURE__ */ n("div", { className: "flex items-center justify-between px-2.5 pb-1 text-[10.5px] font-semibold text-fg-muted", children: [
                /* @__PURE__ */ e("span", { children: "团队空间" }),
                v.length > 0 && /* @__PURE__ */ e("span", { children: v.length })
              ] }),
              /* @__PURE__ */ e("div", { className: "max-h-52 space-y-0.5 overflow-y-auto", children: v.length > 0 ? v.map(g) : /* @__PURE__ */ e("p", { className: "px-2.5 py-2 text-[11.5px] leading-relaxed text-fg-muted", children: "暂无团队空间。创建团队后可邀请成员协作。" }) }),
              s && /* @__PURE__ */ n(ae, { children: [
                /* @__PURE__ */ e("hr", { "aria-hidden": "true", className: "my-1.5 border-0 border-t border-line" }),
                /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      u(!1), s();
                    },
                    className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-brand transition-colors hover:bg-brand-soft",
                    children: [
                      /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" }),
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
function Cc({
  open: t,
  communityEdition: r = !1,
  title: a = "Tokeny 积分余额不足",
  message: s,
  rechargeUrl: i,
  onRecharge: d,
  onConfigureByok: l,
  onSwitchOffline: u,
  onClose: m,
  testId: o = "quota-prompt-card",
  rechargeTestId: p = "quota-recharge-cta",
  className: c
}) {
  return !t || r ? null : /* @__PURE__ */ n(
    "div",
    {
      role: "alert",
      "data-testid": o,
      className: h(
        "w-80 rounded-2xl border border-amber-500/35 bg-elevated p-4 text-[12px] shadow-tk-lg animate-tk-menu-in-up",
        c
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400", children: [
            /* @__PURE__ */ e(bn, { className: "h-4 w-4 shrink-0" }),
            /* @__PURE__ */ e("span", { children: a })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭",
              onClick: m,
              className: "inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(be, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ e("p", { className: "mt-1.5 leading-relaxed text-fg-secondary", children: s }),
        /* @__PURE__ */ n("div", { className: "mt-3 flex flex-col gap-1.5", children: [
          (i || d) && (i ? /* @__PURE__ */ n(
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
                /* @__PURE__ */ e(jn, { className: "h-3.5 w-3.5" })
              ]
            }
          ) : /* @__PURE__ */ e(
            Y,
            {
              variant: "primary",
              size: "sm",
              trailingIcon: /* @__PURE__ */ e(jn, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                d == null || d(), m();
              },
              children: "前往 Tokeny 充值 / 领取积分"
            }
          )),
          l && /* @__PURE__ */ e(
            Y,
            {
              variant: "secondary",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Or, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                l(), m();
              },
              children: "配置自有 API Key / 本地 Ollama (BYOK)"
            }
          ),
          u && /* @__PURE__ */ e(
            Y,
            {
              variant: "soft",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Ye, { className: "h-3.5 w-3.5" }),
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
function Sc({
  productName: t,
  tagline: r = "一个 Tokeny 账号，畅通矩阵全线云端空间与 AI 积分网关。",
  benefits: a = [
    "本地单二进制与云端团队空间无缝切换，草稿实时保存不丢失",
    "内置多模型 AI 助手与统一 Tokeny 积分计量，支持 BYOK 逃生",
    "企业级权限隔离、多人协作分享与高清无损多格式导出"
  ],
  ssoEnabled: s = !0,
  providerName: i = "Tokeny",
  onSsoLogin: d,
  onLocalSubmit: l,
  onAutoLogin: u,
  autoLoginLabel: m = "一键快速进入体验空间",
  onBackHome: o,
  themeMode: p,
  onToggleTheme: c,
  testId: v = "sso-login-gate",
  className: w
}) {
  const b = ke(), [g, x] = $("login"), [f, k] = $(""), [N, z] = $(""), [j, M] = $(!1), [y, T] = $(""), [O, I] = $(!1), [E, A] = $(null), F = async (B) => {
    if (B.preventDefault(), !(O || !l)) {
      if (!f.trim() || !N.trim()) {
        A("请输入完整的邮箱与密码");
        return;
      }
      I(!0), A(null);
      try {
        await l({
          mode: g,
          email: f.trim(),
          password: N,
          displayName: g === "register" ? y.trim() : void 0
        });
      } catch (L) {
        A(L instanceof Error ? L.message : "认证失败，请重试");
      } finally {
        I(!1);
      }
    }
  };
  return /* @__PURE__ */ n(
    "div",
    {
      "data-testid": v,
      className: h(
        "overflow-hidden rounded-2xl border border-line bg-surface shadow-tk-md",
        w
      ),
      children: [
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between border-b border-line px-5 py-3", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ e(er, { size: 26 }),
            /* @__PURE__ */ e("span", { className: "text-[14px] font-semibold text-fg", children: t })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
            o && /* @__PURE__ */ e(Y, { variant: "ghost", size: "sm", onClick: o, children: "返回首页" }),
            c && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "切换主题",
                onClick: c,
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-secondary hover:bg-subtle hover:text-fg",
                children: p === "dark" ? /* @__PURE__ */ e(Gn, { className: "h-4 w-4" }) : /* @__PURE__ */ e(Yn, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ n("div", { className: "grid gap-6 p-6 md:grid-cols-[1.1fr_1fr]", children: [
          /* @__PURE__ */ n("div", { className: "flex flex-col justify-between gap-5", children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand", children: [
                /* @__PURE__ */ e(Ye, { className: "h-3 w-3" }),
                i,
                " 统一通行证"
              ] }),
              /* @__PURE__ */ n("h3", { className: "mt-3 text-[20px] font-bold tracking-tight text-fg", children: [
                "欢迎使用 ",
                t
              ] }),
              /* @__PURE__ */ e("p", { className: "mt-1.5 text-[13px] leading-relaxed text-fg-secondary", children: r })
            ] }),
            /* @__PURE__ */ e("ul", { className: "space-y-2.5", children: a.map((B) => /* @__PURE__ */ n("li", { className: "flex items-start gap-2 text-[12.5px] leading-relaxed text-fg-secondary", children: [
              /* @__PURE__ */ e(hn, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" }),
              /* @__PURE__ */ e("span", { children: B })
            ] }, B)) })
          ] }),
          /* @__PURE__ */ e("div", { className: "rounded-xl border border-line bg-canvas p-5", children: s ? /* @__PURE__ */ n("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ e("div", { className: "text-[15px] font-semibold text-fg", children: "单点登录工作空间" }),
              /* @__PURE__ */ n("p", { className: "mt-1 text-[12px] text-fg-secondary", children: [
                "通过 ",
                i,
                " SSO 安全授权后将自动返回当前页面。"
              ] })
            ] }),
            /* @__PURE__ */ n(
              Y,
              {
                variant: "primary",
                size: "lg",
                className: "w-full",
                leadingIcon: /* @__PURE__ */ e(wr, { className: "h-4 w-4" }),
                onClick: d,
                children: [
                  "使用 ",
                  i,
                  " 账号一键登录"
                ]
              }
            ),
            l && /* @__PURE__ */ e("div", { className: "text-center text-[11.5px] text-fg-muted", children: "私有化部署环境可使用管理员分配的本地账号登录" })
          ] }) : /* @__PURE__ */ n("form", { onSubmit: F, className: "space-y-3", children: [
            /* @__PURE__ */ n("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-[15px] font-semibold text-fg", children: g === "login" ? "本地账号登录" : "注册本地账号" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    x((B) => B === "login" ? "register" : "login"), A(null);
                  },
                  className: "text-[12px] font-medium text-brand hover:underline",
                  children: g === "login" ? "去注册" : "已有账号？登录"
                }
              )
            ] }),
            g === "register" && /* @__PURE__ */ n("div", { children: [
              /* @__PURE__ */ e("label", { htmlFor: `${b}-name`, className: "sr-only", children: "显示昵称" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${b}-name`,
                  name: "name",
                  type: "text",
                  autoComplete: "name",
                  value: y,
                  onChange: (B) => T(B.target.value),
                  placeholder: "显示昵称（可选）",
                  className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { children: [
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
                  value: f,
                  onChange: (B) => k(B.target.value),
                  placeholder: "工作邮箱",
                  className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              )
            ] }),
            /* @__PURE__ */ n("div", { className: "relative", children: [
              /* @__PURE__ */ e("label", { htmlFor: `${b}-password`, className: "sr-only", children: "密码" }),
              /* @__PURE__ */ e(
                "input",
                {
                  id: `${b}-password`,
                  name: "password",
                  type: j ? "text" : "password",
                  autoComplete: g === "login" ? "current-password" : "new-password",
                  required: !0,
                  value: N,
                  onChange: (B) => z(B.target.value),
                  placeholder: "密码",
                  className: "h-9 w-full rounded-lg border border-line bg-surface pl-3 pr-9 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/20"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": j ? "隐藏密码" : "显示密码",
                  "aria-pressed": j,
                  onClick: () => M((B) => !B),
                  className: "absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                  children: j ? /* @__PURE__ */ e(ar, { className: "h-3.5 w-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ e(En, { className: "h-3.5 w-3.5", "aria-hidden": "true" })
                }
              )
            ] }),
            E && /* @__PURE__ */ e("p", { role: "alert", className: "text-[12px] text-red-600 dark:text-red-400", children: E }),
            /* @__PURE__ */ e(
              Y,
              {
                type: "submit",
                variant: "primary",
                className: "w-full",
                loading: O,
                leadingIcon: g === "login" ? /* @__PURE__ */ e(wr, { className: "h-4 w-4" }) : /* @__PURE__ */ e(Ha, { className: "h-4 w-4" }),
                children: g === "login" ? "立即登录" : "创建账号并进入"
              }
            ),
            u && /* @__PURE__ */ e(
              Y,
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
const ms = [
  { value: "member", label: "协同成员" },
  { value: "admin", label: "管理员" },
  { value: "viewer", label: "只读访客" }
];
function jc({
  onSearch: t,
  onAdd: r,
  roleOptions: a = ms,
  defaultRole: s = "member",
  title: i = "搜索组织内成员直接加入",
  placeholder: d = "输入姓名或邮箱搜索...",
  className: l
}) {
  const [u, m] = $(""), [o, p] = $(s), [c, v] = $([]), [w, b] = $(!1), [g, x] = $(null), [f, k] = $({});
  X(() => {
    const z = u.trim();
    if (!z) {
      v([]), b(!1);
      return;
    }
    let j = !1;
    b(!0);
    const M = window.setTimeout(async () => {
      try {
        const y = await t(z);
        j || v(y);
      } finally {
        j || b(!1);
      }
    }, 220);
    return () => {
      j = !0, window.clearTimeout(M);
    };
  }, [u, t]);
  const N = async (z) => {
    var j;
    if (!g) {
      x(z.id);
      try {
        if (await r(z, o) !== !1) {
          const y = ((j = a.find((T) => T.value === o)) == null ? void 0 : j.label) ?? o;
          k((T) => ({ ...T, [z.id]: y }));
        }
      } finally {
        x(null);
      }
    }
  };
  return /* @__PURE__ */ n("div", { className: h("space-y-3 rounded-xl border border-line bg-subtle/40 p-3.5", l), children: [
    /* @__PURE__ */ e("div", { className: "flex items-center justify-between gap-2 text-[12.5px] font-semibold text-fg", children: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ e(Ha, { className: "h-3.5 w-3.5 text-brand" }),
      /* @__PURE__ */ e("span", { children: i })
    ] }) }),
    /* @__PURE__ */ n("div", { className: "grid gap-2 sm:grid-cols-[1fr_132px]", children: [
      /* @__PURE__ */ n("div", { className: "relative", children: [
        /* @__PURE__ */ e(Ht, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            "aria-label": d,
            value: u,
            onChange: (z) => m(z.target.value),
            placeholder: d,
            className: "h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        ),
        w && /* @__PURE__ */ e(lt, { className: "absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-fg-muted" })
      ] }),
      /* @__PURE__ */ e(Xt, { value: o, onValueChange: (z) => z && p(z), options: a, size: "md" })
    ] }),
    u.trim().length > 0 && /* @__PURE__ */ e("div", { className: "max-h-48 divide-y divide-line overflow-y-auto rounded-lg border border-line bg-surface tk-scrollbar", children: c.length === 0 && !w ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-[12px] text-fg-muted", children: "未找到匹配的组织成员" }) : c.map((z) => {
      const j = f[z.id] ?? z.currentRole;
      return /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2.5 px-3 py-2", children: [
        /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2.5", children: [
          /* @__PURE__ */ e(yn, { name: z.name, src: z.avatarUrl, size: "sm" }),
          /* @__PURE__ */ n("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "truncate text-[12.5px] font-medium text-fg", children: z.name }),
            z.email && /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: z.email })
          ] })
        ] }),
        j ? /* @__PURE__ */ n("span", { className: "inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400", children: [
          /* @__PURE__ */ e(ge, { className: "h-3 w-3" }),
          j
        ] }) : /* @__PURE__ */ e(
          Y,
          {
            size: "sm",
            variant: "soft",
            loading: g === z.id,
            onClick: () => void N(z),
            children: "添加"
          }
        )
      ] }, z.id);
    }) })
  ] });
}
function Tc({
  links: t,
  onCreateLink: r,
  onRevokeLink: a,
  roleOptions: s = ms,
  className: i
}) {
  var w;
  const [d, l] = $(((w = s[0]) == null ? void 0 : w.value) ?? "member"), [u, m] = $("7"), [o, p] = $(null), c = V(null);
  X(() => () => {
    c.current !== null && window.clearTimeout(c.current);
  }, []);
  const v = async (b) => {
    const g = await gn(b.url);
    p({ id: b.id, status: g ? "copied" : "failed" }), Zt(g ? "已复制邀请链接" : "复制失败，请手动复制"), c.current !== null && window.clearTimeout(c.current), c.current = window.setTimeout(() => {
      p((x) => (x == null ? void 0 : x.id) === b.id ? null : x);
    }, 1800);
  };
  return /* @__PURE__ */ n("div", { className: h("space-y-3 rounded-xl border border-line bg-surface p-3.5", i), children: [
    /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ n("div", { className: "inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-fg", children: [
        /* @__PURE__ */ e(Js, { className: "h-3.5 w-3.5 text-brand" }),
        /* @__PURE__ */ e("span", { children: "团队邀请链接" })
      ] }),
      r && /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ e(Xt, { value: d, onValueChange: (b) => b && l(b), options: s, size: "sm", className: "w-28" }),
        /* @__PURE__ */ e(
          Xt,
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
          Y,
          {
            size: "sm",
            variant: "primary",
            leadingIcon: /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" }),
            onClick: () => r({ role: d, expiresInDays: Number(u) }),
            children: "生成链接"
          }
        )
      ] })
    ] }),
    t.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-lg border border-dashed border-line py-5 text-center text-[12px] text-fg-muted", children: "暂无有效邀请链接，点击上方按钮即可生成" }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: t.map((b) => /* @__PURE__ */ n(
      "div",
      {
        className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-subtle/40 px-3 py-2",
        children: [
          /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e("div", { className: "truncate font-mono text-[12px] text-fg", children: b.url }),
            /* @__PURE__ */ n("div", { className: "mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted", children: [
              /* @__PURE__ */ e("span", { className: "rounded bg-brand-soft px-1.5 py-0.5 font-medium text-brand", children: b.roleLabel }),
              /* @__PURE__ */ e("span", { children: b.expiresLabel }),
              typeof b.usedCount == "number" && /* @__PURE__ */ n("span", { children: [
                "已加入 ",
                b.usedCount,
                b.maxUses ? `/${b.maxUses}` : "",
                " 人"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex shrink-0 items-center gap-1", children: [
            /* @__PURE__ */ e(
              Y,
              {
                size: "sm",
                variant: "secondary",
                leadingIcon: (o == null ? void 0 : o.id) === b.id && o.status === "copied" ? /* @__PURE__ */ e(ge, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ e(kt, { className: "h-3.5 w-3.5" }),
                onClick: () => void v(b),
                children: (o == null ? void 0 : o.id) === b.id ? o.status === "copied" ? "已复制" : "复制失败" : "复制"
              }
            ),
            a && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: "撤销该邀请链接",
                "aria-label": "撤销链接",
                onClick: () => a(b.id),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-red-500/12 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/35 dark:hover:text-red-400",
                children: /* @__PURE__ */ e(Sn, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ]
      },
      b.id
    )) })
  ] });
}
const Zo = [
  { id: "all", label: "全部" },
  { id: "unread", label: "未读" },
  { id: "mention", label: "@我" },
  { id: "approval", label: "审批" }
], Jo = {
  system: { label: "系统", cls: "bg-subtle text-fg-secondary" },
  mention: { label: "@提及", cls: "bg-brand-soft text-brand" },
  approval: { label: "审批", cls: "bg-amber-500/12 text-amber-600 dark:text-amber-400" },
  comment: { label: "评论", cls: "bg-sky-500/12 text-sky-600 dark:text-sky-400" }
};
function Ac({
  items: t,
  onToggleRead: r,
  onMarkAllRead: a,
  onUndoMarkAllRead: s,
  onItemClick: i,
  onRefresh: d,
  className: l
}) {
  const [u, m] = $(!1), [o, p] = $("all"), [c, v] = $(null), w = le(() => t.filter((f) => !f.read), [t]), b = w.length, g = le(() => o === "unread" ? t.filter((f) => !f.read) : o === "mention" ? t.filter((f) => f.category === "mention") : o === "approval" ? t.filter((f) => f.category === "approval") : t, [t, o]), x = () => {
    const f = w.map((k) => k.id);
    f.length !== 0 && (a == null || a(), s && v(f));
  };
  return /* @__PURE__ */ n("div", { className: h("inline-flex", l), children: [
    /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        "aria-label": `通知中心${b > 0 ? `，${b} 条未读` : ""}`,
        onClick: () => m(!0),
        className: "relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-secondary transition-colors hover:bg-subtle hover:text-fg",
        children: [
          /* @__PURE__ */ e(Xs, { className: "h-4 w-4" }),
          b > 0 && /* @__PURE__ */ e("span", { className: "absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white", children: b > 99 ? "99+" : b })
        ]
      }
    ),
    /* @__PURE__ */ e(
      or,
      {
        open: u,
        onClose: () => m(!1),
        title: "通知中心",
        description: b > 0 ? `当前有 ${b} 条未读消息` : "全部消息均已读",
        size: "md",
        children: /* @__PURE__ */ n("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1 rounded-lg bg-subtle p-1", children: Zo.map((f) => /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: () => p(f.id),
                className: h(
                  "rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                  o === f.id ? "bg-surface text-fg shadow-tk-xs" : "text-fg-secondary hover:text-fg"
                ),
                children: [
                  f.label,
                  f.id === "unread" && b > 0 && /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[10.5px] text-brand", children: b })
                ]
              },
              f.id
            )) }),
            /* @__PURE__ */ n("div", { className: "flex items-center gap-1", children: [
              d && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: "刷新",
                  "aria-label": "刷新通知",
                  onClick: d,
                  className: "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted hover:bg-subtle hover:text-fg",
                  children: /* @__PURE__ */ e(cn, { className: "h-3.5 w-3.5" })
                }
              ),
              a && b > 0 && /* @__PURE__ */ e(
                Y,
                {
                  size: "sm",
                  variant: "ghost",
                  leadingIcon: /* @__PURE__ */ e(Qs, { className: "h-3.5 w-3.5" }),
                  onClick: x,
                  children: "全部已读"
                }
              )
            ] })
          ] }),
          c && c.length > 0 && s && /* @__PURE__ */ n("div", { className: "flex items-center justify-between rounded-xl border border-brand/25 bg-brand-soft px-3 py-2 text-[12px] text-brand", children: [
            /* @__PURE__ */ n("span", { children: [
              "已将 ",
              c.length,
              " 条通知标为已读"
            ] }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: () => {
                  s(c), v(null);
                },
                className: "inline-flex items-center gap-1 font-semibold hover:underline",
                children: [
                  /* @__PURE__ */ e(Nt, { className: "h-3 w-3" }),
                  "撤销"
                ]
              }
            )
          ] }),
          g.length === 0 ? /* @__PURE__ */ n("div", { className: "flex flex-col items-center justify-center py-12 text-center text-fg-muted", children: [
            /* @__PURE__ */ e(ei, { className: "h-8 w-8 opacity-40" }),
            /* @__PURE__ */ e("p", { className: "mt-2 text-[12.5px]", children: "当前分组暂无通知" })
          ] }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: g.map((f) => {
            const k = Jo[f.category];
            return /* @__PURE__ */ n(
              "div",
              {
                onClick: () => i == null ? void 0 : i(f),
                className: h(
                  "group relative rounded-xl border p-3 transition-colors",
                  f.read ? "border-line bg-surface hover:bg-subtle/50" : "border-brand/25 bg-brand-soft/30 hover:bg-brand-soft/50",
                  i && "cursor-pointer"
                ),
                children: [
                  /* @__PURE__ */ n("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5", children: [
                      !f.read && /* @__PURE__ */ e("span", { className: "h-2 w-2 shrink-0 rounded-full bg-brand" }),
                      /* @__PURE__ */ e("span", { className: h("rounded px-1.5 py-0.5 text-[10.5px] font-medium", k.cls), children: k.label }),
                      /* @__PURE__ */ e("span", { className: "text-[13px] font-semibold text-fg", children: f.title })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "shrink-0 text-[11px] text-fg-muted", children: f.time })
                  ] }),
                  f.description && /* @__PURE__ */ e("p", { className: "mt-1.5 text-[12px] leading-relaxed text-fg-secondary", children: f.description }),
                  /* @__PURE__ */ n("div", { className: "mt-2 flex items-center justify-between text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: f.actor ?? "Tokeny 通知" }),
                    r && /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: (N) => {
                          N.stopPropagation(), r(f.id, !f.read);
                        },
                        className: "font-medium text-brand opacity-0 transition-opacity hover:underline focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 group-hover:opacity-100",
                        children: f.read ? "标为未读" : "标为已读"
                      }
                    )
                  ] })
                ]
              },
              f.id
            );
          }) })
        ] })
      }
    )
  ] });
}
function Ec({
  title: t,
  subtitle: r,
  updatedAt: a,
  badge: s,
  thumbnail: i,
  starred: d,
  onToggleStar: l,
  onOpen: u,
  menuItems: m,
  footerExtra: o,
  selected: p = !1,
  className: c
}) {
  return /* @__PURE__ */ n(
    "article",
    {
      className: h(
        "group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors duration-150 dark:bg-elevated",
        p ? "border-brand ring-2 ring-brand/25 dark:ring-brand/35" : "border-line hover:border-line-strong",
        c
      ),
      children: [
        /* @__PURE__ */ n(
          "div",
          {
            onClick: u,
            className: h(
              "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75",
              u && "cursor-pointer"
            ),
            children: [
              i ? /* @__PURE__ */ e("div", { className: "h-full w-full transition-transform duration-300 group-hover:scale-[1.02]", children: i }) : /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Ye, { className: "h-7 w-7 opacity-35" }) }),
              s && /* @__PURE__ */ e("div", { className: "absolute left-2.5 top-2.5 z-10", children: s }),
              l && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: d ? "取消收藏" : "收藏",
                  "aria-label": d ? "取消收藏" : "收藏",
                  "aria-pressed": !!d,
                  onClick: (v) => {
                    v.stopPropagation(), l();
                  },
                  className: h(
                    "absolute right-2.5 top-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface/90 backdrop-blur-sm transition-all focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                    d ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 hover:text-fg group-hover:opacity-100"
                  ),
                  children: /* @__PURE__ */ e(yr, { className: h("h-3.5 w-3.5", d && "fill-current") })
                }
              ),
              u && /* @__PURE__ */ e("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-150 group-hover:bg-black/15 group-hover:opacity-100", children: /* @__PURE__ */ n("span", { className: "inline-flex items-center gap-1 rounded-lg bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-fg shadow-tk-sm", children: [
                /* @__PURE__ */ e(En, { className: "h-3.5 w-3.5 text-brand" }),
                "打开项目"
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ n("div", { className: "flex flex-1 flex-col justify-between gap-2 p-3.5", children: [
          /* @__PURE__ */ n("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ n("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e(
                "h4",
                {
                  onClick: u,
                  className: h(
                    "truncate text-[13.5px] font-semibold text-fg",
                    u && "cursor-pointer hover:text-brand"
                  ),
                  children: t
                }
              ),
              r && /* @__PURE__ */ e("p", { className: "mt-0.5 truncate text-[12px] text-fg-secondary", children: r })
            ] }),
            m && m.length > 0 && /* @__PURE__ */ e(
              Nl,
              {
                align: "end",
                items: m,
                trigger: /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": "更多操作",
                    className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
                    children: /* @__PURE__ */ e(Dr, { className: "h-4 w-4" })
                  }
                )
              }
            )
          ] }),
          (a || o) && /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
            /* @__PURE__ */ e("span", { className: "inline-flex items-center gap-1 truncate", children: a && /* @__PURE__ */ n(ae, { children: [
              /* @__PURE__ */ e(rr, { className: "h-3 w-3 shrink-0" }),
              /* @__PURE__ */ e("span", { children: a })
            ] }) }),
            o && /* @__PURE__ */ e("div", { className: "shrink-0", children: o })
          ] })
        ] })
      ]
    }
  );
}
function Ic({
  templates: t,
  activeId: r,
  onSelect: a,
  onPreview: s,
  searchable: i = !0,
  columns: d = 3,
  emptyText: l = "没有找到匹配的模板",
  className: u
}) {
  const [m, o] = $(""), [p, c] = $("全部"), v = le(() => {
    const g = /* @__PURE__ */ new Set(["全部"]);
    for (const x of t) g.add(x.category);
    return Array.from(g);
  }, [t]), w = le(() => {
    const g = m.trim().toLowerCase();
    return t.filter((x) => {
      var f, k;
      return p !== "全部" && x.category !== p ? !1 : g ? x.name.toLowerCase().includes(g) || x.category.toLowerCase().includes(g) || (((f = x.description) == null ? void 0 : f.toLowerCase().includes(g)) ?? !1) || (((k = x.tags) == null ? void 0 : k.some((N) => N.toLowerCase().includes(g))) ?? !1) : !0;
    });
  }, [t, m, p]), b = d === 2 ? "sm:grid-cols-2" : d === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return /* @__PURE__ */ n("div", { className: h("space-y-4", u), children: [
    /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: v.map((g) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => c(g),
          className: h(
            "rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors",
            g === p ? "border-brand bg-brand text-white" : "border-transparent bg-subtle text-fg-secondary hover:bg-muted hover:text-fg dark:border-line/70"
          ),
          children: g
        },
        g
      )) }),
      i && /* @__PURE__ */ n("div", { className: "relative w-full sm:w-56", children: [
        /* @__PURE__ */ e(Ht, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            "aria-label": "搜索模板名称或标签",
            value: m,
            onChange: (g) => o(g.target.value),
            placeholder: "搜索模板名称或标签...",
            className: "h-8 w-full rounded-lg border border-line-strong bg-surface pl-8 pr-2.5 text-[12.5px] text-fg shadow-tk-inset placeholder:text-fg-muted focus:border-brand focus:outline-none dark:bg-canvas/70"
          }
        )
      ] })
    ] }),
    w.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-xl border border-dashed border-line py-10 text-center text-[12.5px] text-fg-muted", children: l }) : /* @__PURE__ */ e("div", { className: h("grid gap-3.5", b), children: w.map((g) => {
      const x = g.id === r;
      return /* @__PURE__ */ n(
        "div",
        {
          className: h(
            "group flex flex-col overflow-hidden rounded-xl border bg-surface transition-colors dark:bg-elevated",
            x ? "border-brand ring-2 ring-brand/25 dark:ring-brand/35" : "border-line hover:border-line-strong"
          ),
          children: [
            /* @__PURE__ */ n("div", { className: "relative aspect-[16/10] overflow-hidden border-b border-line bg-subtle/75 tk-dot-grid dark:bg-canvas/75", children: [
              g.preview ?? /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Ye, { className: "h-6 w-6 opacity-35" }) }),
              g.badge && /* @__PURE__ */ e("span", { className: "absolute left-2 top-2 rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-white", children: g.badge }),
              x && /* @__PURE__ */ e("span", { className: "absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white", children: /* @__PURE__ */ e(ge, { className: "h-3 w-3" }) })
            ] }),
            /* @__PURE__ */ n("div", { className: "flex flex-1 flex-col justify-between gap-2.5 p-3", children: [
              /* @__PURE__ */ n("div", { children: [
                /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ e("h5", { className: "truncate text-[13px] font-semibold text-fg", children: g.name }),
                  /* @__PURE__ */ e("span", { className: "shrink-0 text-[10.5px] text-fg-muted", children: g.category })
                ] }),
                g.description && /* @__PURE__ */ e("p", { className: "mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-fg-secondary", children: g.description }),
                g.tags && g.tags.length > 0 && /* @__PURE__ */ e("div", { className: "mt-2 flex flex-wrap gap-1", children: g.tags.map((f) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded border border-line/70 bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-fg-secondary dark:bg-muted/85",
                    children: f
                  },
                  f
                )) })
              ] }),
              /* @__PURE__ */ n("div", { className: "flex items-center gap-1.5 pt-1", children: [
                /* @__PURE__ */ e(
                  Y,
                  {
                    size: "sm",
                    variant: x ? "soft" : "primary",
                    className: "flex-1",
                    onClick: () => a(g),
                    children: x ? "当前使用中" : "使用模板"
                  }
                ),
                s && /* @__PURE__ */ e(Y, { size: "sm", variant: "secondary", onClick: () => s(g), children: "预览" })
              ] })
            ] })
          ]
        },
        g.id
      );
    }) })
  ] });
}
const Xo = {
  neutral: "bg-subtle text-fg-secondary",
  brand: "bg-brand-soft text-brand",
  success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/12 text-amber-500",
  danger: "bg-red-500/12 text-red-600 dark:text-red-400"
};
function Dc({
  columns: t,
  onMoveCard: r,
  onAddCard: a,
  onCardClick: s,
  renderCard: i,
  className: d
}) {
  const [l, u] = $(null), [m, o] = $(null), [p, c] = $(null), [v, w] = $(""), b = (g) => {
    const x = v.trim();
    x && a && a(g, x), w(""), c(null);
  };
  return /* @__PURE__ */ e("div", { className: h("flex gap-3.5 overflow-x-auto pb-2", d), children: t.map((g) => {
    const x = m === g.id && l && l.fromCol !== g.id;
    return /* @__PURE__ */ n(
      "div",
      {
        onDragOver: (f) => {
          !r || !l || (f.preventDefault(), o(g.id));
        },
        onDragLeave: () => {
          m === g.id && o(null);
        },
        onDrop: (f) => {
          f.preventDefault(), r && l && l.fromCol !== g.id && r(l.cardId, l.fromCol, g.id), u(null), o(null);
        },
        className: h(
          "flex w-72 shrink-0 flex-col rounded-2xl border bg-subtle/60 p-2.5 transition-colors dark:bg-canvas/70",
          x ? "border-brand bg-brand-soft/35" : "border-line"
        ),
        children: [
          /* @__PURE__ */ n("div", { className: "mb-2.5 flex items-center justify-between gap-2 px-1", children: [
            /* @__PURE__ */ n("div", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "h-2.5 w-2.5 shrink-0 rounded-full",
                  style: { backgroundColor: g.color ?? "rgb(var(--tkui-brand))" }
                }
              ),
              /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: g.title }),
              /* @__PURE__ */ e("span", { className: "rounded-full border border-line/60 bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-fg-muted dark:bg-muted", children: g.items.length })
            ] }),
            a && g.canAdd !== !1 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `在${g.title}添加卡片`,
                onClick: () => {
                  c(g.id), w("");
                },
                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg",
                children: /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ n("div", { className: "flex flex-1 flex-col gap-2", children: [
            g.items.map((f) => /* @__PURE__ */ e(
              "div",
              {
                draggable: !!r,
                onDragStart: () => u({ cardId: f.id, fromCol: g.id }),
                onDragEnd: () => {
                  u(null), o(null);
                },
                onClick: () => s == null ? void 0 : s(f, g.id),
                className: h(
                  "rounded-xl border border-line bg-surface p-3 transition-colors hover:border-line-strong dark:bg-elevated",
                  r && "cursor-grab active:cursor-grabbing",
                  s && "cursor-pointer",
                  (l == null ? void 0 : l.cardId) === f.id && "opacity-50"
                ),
                children: i ? i(f, g.id) : /* @__PURE__ */ n("div", { className: "space-y-2", children: [
                  f.tag && /* @__PURE__ */ e(
                    "span",
                    {
                      className: h(
                        "inline-block rounded px-1.5 py-0.5 text-[10.5px] font-medium",
                        Xo[f.tagTone ?? "neutral"]
                      ),
                      children: f.tag
                    }
                  ),
                  /* @__PURE__ */ e("div", { className: "text-[13px] font-medium leading-snug text-fg", children: f.title }),
                  f.description && /* @__PURE__ */ e("p", { className: "line-clamp-2 text-[11.5px] text-fg-secondary", children: f.description }),
                  (f.dueText || f.assignee || f.meta) && /* @__PURE__ */ n("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: f.dueText }),
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: f.meta ?? f.assignee })
                  ] })
                ] })
              },
              f.id
            )),
            p === g.id && /* @__PURE__ */ n("div", { className: "rounded-xl border border-brand bg-surface p-2.5", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  autoFocus: !0,
                  type: "text",
                  value: v,
                  onChange: (f) => w(f.target.value),
                  onKeyDown: (f) => {
                    qe(f) || (f.key === "Enter" && b(g.id), f.key === "Escape" && c(null));
                  },
                  placeholder: "输入任务标题，回车创建...",
                  className: "w-full bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none"
                }
              ),
              /* @__PURE__ */ n("div", { className: "mt-2 flex items-center justify-end gap-1.5", children: [
                /* @__PURE__ */ e(Y, { size: "sm", variant: "ghost", onClick: () => c(null), children: "取消" }),
                /* @__PURE__ */ e(Y, { size: "sm", variant: "primary", onClick: () => b(g.id), children: "添加" })
              ] })
            ] }),
            a && g.canAdd !== !1 && p !== g.id && /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: () => {
                  c(g.id), w("");
                },
                className: "flex h-8 items-center justify-center gap-1 rounded-xl border border-dashed border-line text-[12px] text-fg-muted transition-colors hover:border-brand/40 hover:bg-surface hover:text-brand",
                children: [
                  /* @__PURE__ */ e(nt, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ e("span", { children: "新建卡片" })
                ]
              }
            )
          ] })
        ]
      },
      g.id
    );
  }) });
}
const Qo = {
  diagramforge: {
    appId: "diagramforge",
    name: "绘界 DiagramForge",
    slug: "tokeny-diagramforge",
    id: 490,
    versionId: 483,
    mcpUrl: "https://diagram.tokeny-ai.com/mcp",
    marketUrl: "https://tokeny-ai.com/mcp/tokeny-diagramforge"
  },
  inkgrid: {
    appId: "inkgrid",
    name: "墨格报表 InkGrid",
    slug: "tokeny-inkgrid",
    id: 491,
    versionId: 484,
    mcpUrl: "https://inkgrid.tokeny-ai.com/mcp",
    marketUrl: "https://tokeny-ai.com/mcp/tokeny-inkgrid"
  },
  phasegrid: {
    appId: "phasegrid",
    name: "序格 PhaseGrid",
    slug: "tokeny-phasegrid",
    id: 492,
    versionId: 485,
    mcpUrl: "https://phasegrid.tokeny-ai.com/mcp",
    marketUrl: "https://tokeny-ai.com/mcp/tokeny-phasegrid"
  },
  taskgrid: {
    appId: "taskgrid",
    name: "事格 TaskGrid",
    slug: "tokeny-taskgrid",
    id: 494,
    versionId: 487,
    mcpUrl: "https://taskgrid.tokeny-ai.com/mcp",
    marketUrl: "https://tokeny-ai.com/mcp/tokeny-taskgrid"
  }
}, ed = "https://tokeny-ai.com/download";
function td(t, r, a = "mcp") {
  return `tokeny://marketplace/install?${new URLSearchParams({
    kind: a,
    id: String(t),
    versionId: String(r)
  }).toString()}`;
}
function nd(t, r = 2e3) {
  if (typeof window > "u" || typeof document > "u")
    return () => {
    };
  let a = !1;
  const s = () => {
    a = !0;
  }, i = () => {
    document.visibilityState === "hidden" && (a = !0);
  }, d = () => {
    window.clearTimeout(l), window.removeEventListener("blur", s), window.removeEventListener("pagehide", s), document.removeEventListener("visibilitychange", i);
  };
  window.addEventListener("blur", s), window.addEventListener("pagehide", s), document.addEventListener("visibilitychange", i);
  const l = window.setTimeout(() => {
    d(), !a && document.visibilityState === "visible" && document.hasFocus() && t();
  }, r);
  return d;
}
function $c({
  appId: t,
  connectorId: r,
  versionId: a,
  mcpUrl: s,
  variant: i = "pill",
  iconOnly: d = !1,
  label: l,
  downloadUrl: u = ed,
  testId: m = "connect-tokeny-btn",
  className: o
}) {
  const p = Qo[t], c = r ?? p.id, v = a ?? p.versionId, w = s || p.mcpUrl, b = td(c, v, "mcp"), [g, x] = $(!1), [f, k] = $(!1), N = V(null);
  X(() => () => {
    var T;
    return (T = N.current) == null ? void 0 : T.call(N);
  }, []);
  const z = () => {
    var T;
    (T = N.current) == null || T.call(N), N.current = nd(() => {
      x(!0);
    }, 2e3);
  }, j = async () => {
    try {
      await navigator.clipboard.writeText(w), k(!0), window.setTimeout(() => k(!1), 1800);
    } catch {
    }
  }, M = l ?? (i === "card" ? "在 Tokeny 中连接" : "连接 Tokeny"), y = /* @__PURE__ */ e(
    Jt,
    {
      open: g,
      onOpenChange: x,
      size: "sm",
      title: `在 Tokeny 中连接「${p.name}」`,
      description: "如果浏览器没有自动调起 Tokeny 桌面端，请确认已安装 Tokeny 客户端，或点击下方重新调起。",
      footer: /* @__PURE__ */ n("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [
        /* @__PURE__ */ e(Y, { variant: "ghost", size: "sm", onClick: () => x(!1), children: "关闭" }),
        /* @__PURE__ */ n(
          "a",
          {
            href: u,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-fg transition hover:bg-muted",
            children: [
              /* @__PURE__ */ e($t, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "免费下载 Tokeny" })
            ]
          }
        ),
        /* @__PURE__ */ n(
          "a",
          {
            href: b,
            onClick: z,
            className: "inline-flex h-8 items-center gap-1.5 rounded-lg bg-brand px-3 text-xs font-semibold text-white transition hover:bg-brand-hover",
            children: [
              /* @__PURE__ */ e(kn, { size: 13 }),
              /* @__PURE__ */ e("span", { children: "重新调起 Tokeny" })
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ n("div", { className: "flex flex-col gap-3 text-xs text-fg-muted", children: [
        /* @__PURE__ */ n("div", { className: "rounded-xl border border-border bg-subtle p-3", children: [
          /* @__PURE__ */ n("div", { className: "mb-1.5 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("span", { className: "font-medium text-fg", children: "官方 MCP 服务地址（支持 OAuth 2.1 一键授权）" }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: j,
                className: "inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-fg transition hover:bg-muted",
                children: [
                  f ? /* @__PURE__ */ e(ge, { size: 12, className: "text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ e(kt, { size: 12 }),
                  /* @__PURE__ */ e("span", { children: f ? "已复制" : "复制" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ e("code", { className: "block break-all rounded-lg bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg", children: w })
        ] }),
        /* @__PURE__ */ n("div", { className: "flex items-center justify-between text-[11px]", children: [
          /* @__PURE__ */ e("span", { children: "也可在 Tokeny 桌面端「插件 → 市场」中直接搜索连接。" }),
          /* @__PURE__ */ n(
            "a",
            {
              href: p.marketUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex shrink-0 items-center gap-1 font-medium text-brand-text hover:underline",
              children: [
                /* @__PURE__ */ e("span", { children: "插件详情" }),
                /* @__PURE__ */ e(jn, { size: 11 })
              ]
            }
          )
        ] })
      ] })
    }
  );
  return i === "card" ? /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n(
      "div",
      {
        className: h(
          "flex flex-col gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-500/10 sm:flex-row sm:items-center sm:justify-between",
          o
        ),
        children: [
          /* @__PURE__ */ n("div", { className: "min-w-0", children: [
            /* @__PURE__ */ n("div", { className: "flex items-center gap-2 text-sm font-semibold text-fg", children: [
              /* @__PURE__ */ e(kn, { size: 15, className: "shrink-0 text-amber-600 dark:text-amber-400" }),
              /* @__PURE__ */ e("span", { children: "一键连接到 Tokeny 桌面端" })
            ] }),
            /* @__PURE__ */ n("p", { className: "mt-1 text-xs leading-relaxed text-fg-muted", children: [
              "通过 OAuth 2.1 在线授权直接连接当前空间，无需手动复制 API Key，即可在 Tokeny 对话中直接读写并操作「",
              p.name,
              "」。"
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-2", children: /* @__PURE__ */ n(
            "a",
            {
              href: b,
              onClick: z,
              "data-testid": m,
              className: "inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-500 px-3.5 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50",
              children: [
                /* @__PURE__ */ e(kn, { size: 14 }),
                /* @__PURE__ */ e("span", { children: M })
              ]
            }
          ) })
        ]
      }
    ),
    y
  ] }) : i === "button" ? /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n(
      "a",
      {
        href: b,
        onClick: z,
        "data-testid": m,
        title: `在 Tokeny 桌面端一键连接「${p.name}」MCP 服务`,
        className: h(
          "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-500 px-3 text-xs font-semibold text-white transition hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50",
          o
        ),
        children: [
          /* @__PURE__ */ e(kn, { size: 13, className: "shrink-0" }),
          !d && /* @__PURE__ */ e("span", { children: M })
        ]
      }
    ),
    y
  ] }) : /* @__PURE__ */ n(ae, { children: [
    /* @__PURE__ */ n(
      "a",
      {
        href: b,
        onClick: z,
        "data-testid": m,
        title: `在 Tokeny 桌面端一键连接「${p.name}」MCP 服务`,
        className: h(
          "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-border/80 bg-brand-soft/75 px-3 text-xs font-semibold text-brand-text transition hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 dark:border-brand/40 dark:bg-brand/15 dark:text-brand-text dark:hover:bg-brand/25",
          d && "w-8 justify-center px-0",
          o
        ),
        children: [
          /* @__PURE__ */ e(kn, { size: 13, className: "shrink-0" }),
          !d && /* @__PURE__ */ e("span", { children: M })
        ]
      }
    ),
    y
  ] });
}
export {
  dc as AI_BLOCK_CATALOG_SCHEMA,
  ho as AdaptiveNavigationShell,
  Vd as AdaptiveSheet,
  oc as AiApprovalBar,
  cc as AiAssistantShell,
  Eo as AiBlockRenderer,
  wo as AiCopilotHeader,
  sc as AiDraftHighlight,
  ic as AiGhostInput,
  uc as AiImagePanel,
  Fo as AiPanel,
  ac as AiPromptBar,
  No as AiProposalCard,
  lc as AiSelectionToolbar,
  rc as AiSettingsDrawer,
  So as AiThoughtChain,
  Qd as AiWorkspaceProvider,
  Er as Alert,
  ds as AppSwitcher,
  yn as Avatar,
  Dd as AvatarGroup,
  ct as BRAND_PRESETS,
  it as Badge,
  Ud as Banner,
  mo as BottomNavigationBar,
  po as BottomSheet,
  md as Breadcrumb,
  Y as Button,
  dl as ButtonGroup,
  od as CONTROL_HEIGHT,
  rs as Calendar,
  Cr as Card,
  Ar as CardContent,
  Tr as CardDescription,
  as as CardFooter,
  Sr as CardHeader,
  jr as CardTitle,
  Nd as CheckableTag,
  qt as Checkbox,
  jd as CheckboxGroup,
  Kl as CodeBlock,
  Ad as Collapse,
  Od as ColorPicker,
  wd as CommandPalette,
  bd as ConfirmDialog,
  $c as ConnectTokenyButton,
  fc as ContextMenu,
  Pd as CopyableText,
  zd as CountBadge,
  Hr as CreditsPill,
  Oo as DEFAULT_AI_DOCK_WIDTH,
  ca as DEFAULT_POINTS_PER_CREDIT,
  vt as DEFAULT_THEME_CONFIG,
  Go as DEFAULT_ZOOM_PRESETS,
  Wo as DEFAULT_ZOOM_STEPS,
  mn as DENSITY_PRESETS,
  Hd as DataTable,
  Dl as DatePicker,
  Cd as DateRangePicker,
  ao as Descriptions,
  Jt as Dialog,
  Md as Divider,
  or as Drawer,
  Nl as DropdownMenu,
  Xd as EditorShell,
  hc as EditorStatusBar,
  $d as EmptyState,
  mc as ErrorBoundary,
  Zn as FONT_PRESETS,
  vc as FindBar,
  We as FloatingSurface,
  Ut as FormField,
  At as IconButton,
  Kd as ImagePreview,
  ln as Input,
  Tc as InviteLinkPanel,
  Dc as KanbanBoard,
  Ul as Kbd,
  Zd as LandingHeader,
  Nc as LayerTree,
  Bo as MAX_AI_DOCK_WIDTH,
  Ro as MIN_AI_DOCK_WIDTH,
  jc as MemberPicker,
  da as NavigationRail,
  Ac as NotificationCenter,
  Hl as NumberInput,
  _d as OtpInput,
  Ql as Pagination,
  gd as Popconfirm,
  hd as Popover,
  gc as ProSlider,
  Qn as Progress,
  pd as PromptDialog,
  kc as PropertyRow,
  wc as PropertySection,
  Cc as QuotaPromptCard,
  gt as RADIUS_PRESETS,
  Td as RadioGroup,
  Bd as Rate,
  Ec as ResourceCard,
  oo as Result,
  Tt as SURFACE_PRESETS,
  Ve as Segmented,
  Xt as Select,
  yc as ShortcutsModal,
  fn as Skeleton,
  on as Slider,
  zc as SpaceSwitcher,
  Ld as Splitter,
  Sc as SsoLoginGate,
  Wn as Statistic,
  xc as StatusBarItem,
  fd as Steps,
  Ll as Switch,
  Mt as THEME_PRESETS,
  Qo as TOKENY_CONNECTORS,
  ed as TOKENY_DOWNLOAD_URL,
  vo as TOKENY_ECOSYSTEM_APPS,
  xo as TOKENY_MEMBERSHIP_URL,
  Wd as TOKENY_SITE_URL,
  Gd as TOKENY_SSO_URL,
  ud as Tabs,
  aa as Tag,
  Rd as TagInput,
  Ic as TemplateGallery,
  la as Textarea,
  kd as ThemeCustomizer,
  Fd as ThemeEditor,
  cd as ThemeProvider,
  Sd as TimePicker,
  io as Timeline,
  yd as ToastProvider,
  Cl as ToastViewport,
  er as TokenyLogoMark,
  Yd as TokenyUserMenu,
  xd as Tooltip,
  Ed as Tree,
  Id as Upload,
  qd as UserPill,
  na as WINDOW_BREAKPOINTS,
  Jd as WorkspaceShell,
  pc as ZoomControlBar,
  Zt as announceToScreenReader,
  td as buildTokenyConnectURL,
  dn as clampZoom,
  hl as classifyWidth,
  h as cn,
  gn as copyTextToClipboard,
  Zi as downloadThemeFile,
  xt as formatDisplayDate,
  ua as formatDisplayEmail,
  Yt as formatIsoDate,
  Ja as formatThemeCss,
  Fi as formatThemeJson,
  Oi as formatThemeTs,
  go as formatTokenyCredits,
  pn as generateBrandPaletteFromHex,
  hr as getContrastRatio,
  Br as hexToRgbTriplet,
  qe as isImeComposing,
  To as parseAiBlocks,
  Xn as parseFlexibleDate,
  qi as parseThemeConfigFile,
  rn as resolveThemeCssVars,
  _n as rgbTripletToHex,
  Pi as slugifyThemeFilename,
  ga as stepZoom,
  nc as useAiAction,
  tc as useAiContext,
  ec as useAiWorkspace,
  $n as useAiWorkspaceOptional,
  xl as useContainerSizeClass,
  us as useEscapeStack,
  dd as usePersistedTheme,
  vd as useToast,
  ve as useTokenyTheme,
  bc as useWheelZoom,
  vn as useWindowSizeClass,
  nd as watchTokenyClientLaunch
};
