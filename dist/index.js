var Jn = Object.defineProperty;
var es = (t, s, n) => s in t ? Jn(t, s, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[s] = n;
var hr = (t, s, n) => es(t, typeof s != "symbol" ? s + "" : s, n);
import { jsx as e, jsxs as r, Fragment as oe } from "react/jsx-runtime";
import { createContext as ln, useContext as on, useEffect as se, forwardRef as Kt, useState as C, useRef as W, useId as Me, useLayoutEffect as Ht, useMemo as be, Fragment as ts, useCallback as Kr, Component as rs } from "react";
import { LoaderCircle as Ye, X as le, Check as ke, Copy as nr, GripVertical as dn, GripHorizontal as ns, EyeOff as cn, Eye as jr, Minus as Sr, Plus as Pe, ChevronDown as Ke, Search as ut, Pipette as ss, Star as yr, ChevronsLeft as un, ChevronLeft as Dr, ChevronRight as qe, ChevronsRight as mn, CalendarDays as fn, ArrowRight as as, Clock as Cr, Columns3 as ls, RotateCcw as Ft, ArrowUp as bn, ArrowDown as is, Download as wr, RefreshCw as sr, Minimize2 as pn, Maximize2 as xn, Filter as Hr, ChevronUp as Er, ArrowUpDown as os, Pencil as hn, MoreHorizontal as gn, UploadCloud as ds, Trash2 as Ot, File as vn, AlertCircle as yn, TriangleAlert as cs, CheckCircle2 as ar, Info as Jt, FolderOpen as wn, Folder as kn, ZoomOut as us, ZoomIn as ms, RotateCw as fs, Sparkles as Be, ShieldAlert as bs, AlertTriangle as Ir, XCircle as Tr, Menu as Wr, Grid2x2 as ps, Zap as Ut, ArrowLeft as xs, LogIn as kr, Settings as hs, Crown as gs, ExternalLink as er, LogOut as vs, ThumbsUp as ys, ThumbsDown as ws, Square as ks, WandSparkles as Gr, Eraser as Nn, ImagePlus as Ns, SlidersHorizontal as zs, Dices as js, AlertOctagon as Ss, Keyboard as Ds, Lock as zn, Unlock as Cs, Link2 as Es, UserPlus as jn, Bell as Is, CheckCheck as Ts, Inbox as Ls, KeyRound as Sn, User as Yr, Users as Zr, ChevronsUpDown as Ms, Sun as As, Moon as _s, Settings2 as $s, PictureInPicture2 as Ps, PanelRight as Bs, MessageSquare as Rs, GitPullRequestArrow as Fs } from "lucide-react";
import { createPortal as xe } from "react-dom";
function Dn(t) {
  var s, n, a = "";
  if (typeof t == "string" || typeof t == "number") a += t;
  else if (typeof t == "object") if (Array.isArray(t)) {
    var i = t.length;
    for (s = 0; s < i; s++) t[s] && (n = Dn(t[s])) && (a && (a += " "), a += n);
  } else for (n in t) t[n] && (a && (a += " "), a += n);
  return a;
}
function Os() {
  for (var t, s, n = 0, a = "", i = arguments.length; n < i; n++) (t = arguments[n]) && (s = Dn(t)) && (a && (a += " "), a += s);
  return a;
}
const Lr = "-", Us = (t) => {
  const s = Hs(t), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: a
  } = t;
  return {
    getClassGroupId: (d) => {
      const l = d.split(Lr);
      return l[0] === "" && l.length !== 1 && l.shift(), Cn(l, s) || Ks(d);
    },
    getConflictingClassGroupIds: (d, l) => {
      const u = n[d] || [];
      return l && a[d] ? [...u, ...a[d]] : u;
    }
  };
}, Cn = (t, s) => {
  var d;
  if (t.length === 0)
    return s.classGroupId;
  const n = t[0], a = s.nextPart.get(n), i = a ? Cn(t.slice(1), a) : void 0;
  if (i)
    return i;
  if (s.validators.length === 0)
    return;
  const o = t.join(Lr);
  return (d = s.validators.find(({
    validator: l
  }) => l(o))) == null ? void 0 : d.classGroupId;
}, qr = /^\[(.+)\]$/, Ks = (t) => {
  if (qr.test(t)) {
    const s = qr.exec(t)[1], n = s == null ? void 0 : s.substring(0, s.indexOf(":"));
    if (n)
      return "arbitrary.." + n;
  }
}, Hs = (t) => {
  const {
    theme: s,
    prefix: n
  } = t, a = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Gs(Object.entries(t.classGroups), n).forEach(([o, d]) => {
    Nr(d, a, o, s);
  }), a;
}, Nr = (t, s, n, a) => {
  t.forEach((i) => {
    if (typeof i == "string") {
      const o = i === "" ? s : Vr(s, i);
      o.classGroupId = n;
      return;
    }
    if (typeof i == "function") {
      if (Ws(i)) {
        Nr(i(a), s, n, a);
        return;
      }
      s.validators.push({
        validator: i,
        classGroupId: n
      });
      return;
    }
    Object.entries(i).forEach(([o, d]) => {
      Nr(d, Vr(s, o), n, a);
    });
  });
}, Vr = (t, s) => {
  let n = t;
  return s.split(Lr).forEach((a) => {
    n.nextPart.has(a) || n.nextPart.set(a, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), n = n.nextPart.get(a);
  }), n;
}, Ws = (t) => t.isThemeGetter, Gs = (t, s) => s ? t.map(([n, a]) => {
  const i = a.map((o) => typeof o == "string" ? s + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([d, l]) => [s + d, l])) : o);
  return [n, i];
}) : t, Ys = (t) => {
  if (t < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let s = 0, n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  const i = (o, d) => {
    n.set(o, d), s++, s > t && (s = 0, a = n, n = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let d = n.get(o);
      if (d !== void 0)
        return d;
      if ((d = a.get(o)) !== void 0)
        return i(o, d), d;
    },
    set(o, d) {
      n.has(o) ? n.set(o, d) : i(o, d);
    }
  };
}, En = "!", Zs = (t) => {
  const {
    separator: s,
    experimentalParseClassName: n
  } = t, a = s.length === 1, i = s[0], o = s.length, d = (l) => {
    const u = [];
    let f = 0, p = 0, m;
    for (let g = 0; g < l.length; g++) {
      let x = l[g];
      if (f === 0) {
        if (x === i && (a || l.slice(g, g + o) === s)) {
          u.push(l.slice(p, g)), p = g + o;
          continue;
        }
        if (x === "/") {
          m = g;
          continue;
        }
      }
      x === "[" ? f++ : x === "]" && f--;
    }
    const b = u.length === 0 ? l : l.substring(p), v = b.startsWith(En), w = v ? b.substring(1) : b, h = m && m > p ? m - p : void 0;
    return {
      modifiers: u,
      hasImportantModifier: v,
      baseClassName: w,
      maybePostfixModifierPosition: h
    };
  };
  return n ? (l) => n({
    className: l,
    parseClassName: d
  }) : d;
}, qs = (t) => {
  if (t.length <= 1)
    return t;
  const s = [];
  let n = [];
  return t.forEach((a) => {
    a[0] === "[" ? (s.push(...n.sort(), a), n = []) : n.push(a);
  }), s.push(...n.sort()), s;
}, Vs = (t) => ({
  cache: Ys(t.cacheSize),
  parseClassName: Zs(t),
  ...Us(t)
}), Xs = /\s+/, Qs = (t, s) => {
  const {
    parseClassName: n,
    getClassGroupId: a,
    getConflictingClassGroupIds: i
  } = s, o = [], d = t.trim().split(Xs);
  let l = "";
  for (let u = d.length - 1; u >= 0; u -= 1) {
    const f = d[u], {
      modifiers: p,
      hasImportantModifier: m,
      baseClassName: b,
      maybePostfixModifierPosition: v
    } = n(f);
    let w = !!v, h = a(w ? b.substring(0, v) : b);
    if (!h) {
      if (!w) {
        l = f + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (h = a(b), !h) {
        l = f + (l.length > 0 ? " " + l : l);
        continue;
      }
      w = !1;
    }
    const g = qs(p).join(":"), x = m ? g + En : g, y = x + h;
    if (o.includes(y))
      continue;
    o.push(y);
    const D = i(h, w);
    for (let N = 0; N < D.length; ++N) {
      const z = D[N];
      o.push(x + z);
    }
    l = f + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function Js() {
  let t = 0, s, n, a = "";
  for (; t < arguments.length; )
    (s = arguments[t++]) && (n = In(s)) && (a && (a += " "), a += n);
  return a;
}
const In = (t) => {
  if (typeof t == "string")
    return t;
  let s, n = "";
  for (let a = 0; a < t.length; a++)
    t[a] && (s = In(t[a])) && (n && (n += " "), n += s);
  return n;
};
function ea(t, ...s) {
  let n, a, i, o = d;
  function d(u) {
    const f = s.reduce((p, m) => m(p), t());
    return n = Vs(f), a = n.cache.get, i = n.cache.set, o = l, l(u);
  }
  function l(u) {
    const f = a(u);
    if (f)
      return f;
    const p = Qs(u, n);
    return i(u, p), p;
  }
  return function() {
    return o(Js.apply(null, arguments));
  };
}
const me = (t) => {
  const s = (n) => n[t] || [];
  return s.isThemeGetter = !0, s;
}, Tn = /^\[(?:([a-z-]+):)?(.+)\]$/i, ta = /^\d+\/\d+$/, ra = /* @__PURE__ */ new Set(["px", "full", "screen"]), na = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, sa = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, aa = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, la = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ia = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, et = (t) => St(t) || ra.has(t) || ta.test(t), ot = (t) => Ct(t, "length", pa), St = (t) => !!t && !Number.isNaN(Number(t)), gr = (t) => Ct(t, "number", St), Bt = (t) => !!t && Number.isInteger(Number(t)), oa = (t) => t.endsWith("%") && St(t.slice(0, -1)), J = (t) => Tn.test(t), dt = (t) => na.test(t), da = /* @__PURE__ */ new Set(["length", "size", "percentage"]), ca = (t) => Ct(t, da, Ln), ua = (t) => Ct(t, "position", Ln), ma = /* @__PURE__ */ new Set(["image", "url"]), fa = (t) => Ct(t, ma, ha), ba = (t) => Ct(t, "", xa), Rt = () => !0, Ct = (t, s, n) => {
  const a = Tn.exec(t);
  return a ? a[1] ? typeof s == "string" ? a[1] === s : s.has(a[1]) : n(a[2]) : !1;
}, pa = (t) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  sa.test(t) && !aa.test(t)
), Ln = () => !1, xa = (t) => la.test(t), ha = (t) => ia.test(t), ga = () => {
  const t = me("colors"), s = me("spacing"), n = me("blur"), a = me("brightness"), i = me("borderColor"), o = me("borderRadius"), d = me("borderSpacing"), l = me("borderWidth"), u = me("contrast"), f = me("grayscale"), p = me("hueRotate"), m = me("invert"), b = me("gap"), v = me("gradientColorStops"), w = me("gradientColorStopPositions"), h = me("inset"), g = me("margin"), x = me("opacity"), y = me("padding"), D = me("saturate"), N = me("scale"), z = me("sepia"), E = me("skew"), T = me("space"), L = me("translate"), A = () => ["auto", "contain", "none"], I = () => ["auto", "hidden", "clip", "visible", "scroll"], k = () => ["auto", J, s], M = () => [J, s], U = () => ["", et, ot], B = () => ["auto", St, J], H = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], _ = () => ["solid", "dashed", "dotted", "double", "none"], j = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], F = () => ["", "0", J], Z = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], K = () => [St, J];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [Rt],
      spacing: [et, ot],
      blur: ["none", "", dt, J],
      brightness: K(),
      borderColor: [t],
      borderRadius: ["none", "", "full", dt, J],
      borderSpacing: M(),
      borderWidth: U(),
      contrast: K(),
      grayscale: F(),
      hueRotate: K(),
      invert: F(),
      gap: M(),
      gradientColorStops: [t],
      gradientColorStopPositions: [oa, ot],
      inset: k(),
      margin: k(),
      opacity: K(),
      padding: M(),
      saturate: K(),
      scale: K(),
      sepia: F(),
      skew: K(),
      space: M(),
      translate: M()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", J]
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
        columns: [dt]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Z()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Z()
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
        object: [...H(), J]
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
        overscroll: A()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": A()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": A()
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
        z: ["auto", Bt, J]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: k()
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
        flex: ["1", "auto", "initial", "none", J]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: F()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: F()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", Bt, J]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [Rt]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Bt, J]
        }, J]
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
        "grid-rows": [Rt]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Bt, J]
        }, J]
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
        "auto-cols": ["auto", "min", "max", "fr", J]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", J]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [b]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [b]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [b]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...P()]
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
        content: ["normal", ...P(), "baseline"]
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
        "place-content": [...P(), "baseline"]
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
        p: [y]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [y]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [y]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [y]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [y]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [y]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [y]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [y]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [y]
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
        "space-x": [T]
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
        "space-y": [T]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", J, s]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [J, s, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [J, s, "none", "full", "min", "max", "fit", "prose", {
          screen: [dt]
        }, dt]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [J, s, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [J, s, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [J, s, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [J, s, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", dt, ot]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", gr]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Rt]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", J]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", St, gr]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", et, J]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", J]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", J]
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
        "placeholder-opacity": [x]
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
        "text-opacity": [x]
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
        decoration: [..._(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", et, ot]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", et, J]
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
        indent: M()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", J]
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
        content: ["none", J]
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
        "bg-opacity": [x]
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
        bg: [...H(), ua]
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
        bg: ["auto", "cover", "contain", ca]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, fa]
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
        from: [w]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [w]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [w]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [v]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [v]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [v]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [o]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [o]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [o]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [o]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [o]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [o]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [o]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [o]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [o]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [o]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [o]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [o]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [o]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [o]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [o]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [l]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [l]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [l]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [l]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [l]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [l]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [l]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [l]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [l]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [x]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [..._(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [l]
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
        "divide-y": [l]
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
        "divide-opacity": [x]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: _()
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
        outline: ["", ..._()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [et, J]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [et, ot]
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
        ring: U()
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
        "ring-opacity": [x]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [et, ot]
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
        shadow: ["", "inner", "none", dt, ba]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [Rt]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [x]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...j(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": j()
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
        blur: [n]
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
        contrast: [u]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", dt, J]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [f]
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
        invert: [m]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [D]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [z]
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
        "backdrop-blur": [n]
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
        "backdrop-contrast": [u]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [f]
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
        "backdrop-invert": [m]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [x]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [D]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [z]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", J]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: K()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", J]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: K()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", J]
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
        scale: [N]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [N]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [N]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [Bt, J]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [L]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [L]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [E]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [E]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", J]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", J]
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
        "scroll-m": M()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": M()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": M()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": M()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": M()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": M()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": M()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": M()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": M()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": M()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": M()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": M()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": M()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": M()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": M()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": M()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": M()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": M()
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
        "will-change": ["auto", "scroll", "contents", "transform", J]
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
        stroke: [et, ot, gr]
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
}, va = /* @__PURE__ */ ea(ga);
function c(...t) {
  return va(Os(t));
}
const ya = {
  indigo: {
    label: "电弧靛蓝",
    brand: "79 70 229",
    brandHover: "67 56 202",
    brandDeep: "55 48 163",
    brandSoft: "238 242 255",
    brandBorder: "199 210 254"
  },
  amber: {
    label: "熔金琥珀",
    brand: "217 119 6",
    brandHover: "180 83 9",
    brandDeep: "146 64 14",
    brandSoft: "255 251 235",
    brandBorder: "253 230 138"
  },
  teal: {
    label: "棱镜翡翠",
    brand: "13 148 136",
    brandHover: "15 118 110",
    brandDeep: "17 94 89",
    brandSoft: "240 253 250",
    brandBorder: "153 246 228"
  },
  violet: {
    label: "量子紫晶",
    brand: "124 58 237",
    brandHover: "109 40 217",
    brandDeep: "91 33 182",
    brandSoft: "245 243 255",
    brandBorder: "221 214 254"
  },
  rose: {
    label: "绯红激光",
    brand: "225 29 72",
    brandHover: "190 18 60",
    brandDeep: "159 18 57",
    brandSoft: "255 241 242",
    brandBorder: "254 205 211"
  }
}, Ol = {
  sm: "h-8 text-xs",
  md: "h-9 text-[13px]",
  lg: "h-[42px] text-sm"
}, Mn = ln({ theme: "light", size: "md" });
function ae() {
  return on(Mn);
}
function Ul({
  theme: t = "light",
  size: s = "md",
  brandPreset: n,
  brandTokens: a,
  viewportOverride: i,
  syncDocument: o = !1,
  className: d,
  style: l,
  children: u,
  ...f
}) {
  const p = n ? ya[n] : void 0, m = {
    brand: (a == null ? void 0 : a.brand) ?? (p == null ? void 0 : p.brand),
    brandHover: (a == null ? void 0 : a.brandHover) ?? (p == null ? void 0 : p.brandHover),
    brandDeep: (a == null ? void 0 : a.brandDeep) ?? (p == null ? void 0 : p.brandDeep),
    brandSoft: (a == null ? void 0 : a.brandSoft) ?? (p == null ? void 0 : p.brandSoft),
    brandBorder: (a == null ? void 0 : a.brandBorder) ?? (p == null ? void 0 : p.brandBorder)
  };
  se(() => {
    if (!o) return;
    const v = document.documentElement;
    v.classList.toggle("dark", t === "dark"), v.dataset.theme = t;
    const w = [
      ["--tkui-brand", m.brand],
      ["--tkui-brand-hover", m.brandHover],
      ["--tkui-brand-deep", m.brandDeep],
      ["--tkui-brand-soft", m.brandSoft],
      ["--tkui-brand-border", m.brandBorder]
    ];
    for (const [h, g] of w)
      g ? v.style.setProperty(h, g) : v.style.removeProperty(h);
  }, [m.brand, m.brandBorder, m.brandDeep, m.brandHover, m.brandSoft, o, t]);
  const b = {
    ...l,
    ...m.brand ? { "--tkui-brand": m.brand } : {},
    ...m.brandHover ? { "--tkui-brand-hover": m.brandHover } : {},
    ...m.brandDeep ? { "--tkui-brand-deep": m.brandDeep } : {},
    ...m.brandSoft ? { "--tkui-brand-soft": m.brandSoft } : {},
    ...m.brandBorder ? { "--tkui-brand-border": m.brandBorder } : {}
  };
  return /* @__PURE__ */ e(Mn.Provider, { value: { theme: t, size: s, brandPreset: n, viewportOverride: i }, children: /* @__PURE__ */ e(
    "div",
    {
      "data-theme": t,
      className: c(
        t === "dark" && "dark",
        "bg-canvas text-fg antialiased transition-colors duration-200",
        d
      ),
      style: b,
      ...f,
      children: u
    }
  ) });
}
const An = {
  primary: "border border-transparent bg-brand text-brand-foreground hover:bg-brand-hover active:bg-brand-deep active:scale-[0.985]",
  secondary: "border border-line-strong bg-surface text-fg hover:border-fg-dim hover:bg-subtle active:bg-muted/70 active:scale-[0.985]",
  outline: "border border-brand/45 bg-transparent text-brand hover:bg-brand-soft/75 dark:hover:bg-brand/15 active:scale-[0.985]",
  soft: "border border-brand-border/80 bg-brand-soft text-brand-hover hover:bg-brand/15 dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200 dark:hover:bg-brand/25 active:scale-[0.985]",
  ghost: "border border-transparent text-fg-secondary hover:bg-muted/90 hover:text-fg active:scale-[0.985]",
  danger: "border border-transparent bg-red-600 text-white hover:bg-red-700 active:bg-red-800 active:scale-[0.985]",
  link: "h-auto border-transparent px-0 text-brand hover:text-brand-hover hover:underline underline-offset-4"
}, wa = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9 px-3.5 text-[13px] gap-2",
  lg: "h-[42px] px-5 text-sm gap-2"
}, _n = {
  default: { sm: "rounded-lg", md: "rounded-[9px]", lg: "rounded-[11px]" },
  pill: { sm: "rounded-full", md: "rounded-full", lg: "rounded-full" },
  square: { sm: "rounded-[4px]", md: "rounded-[5px]", lg: "rounded-[6px]" }
}, X = Kt(function({
  variant: s = "secondary",
  size: n,
  shape: a = "default",
  loading: i = !1,
  loadingText: o,
  block: d = !1,
  leadingIcon: l,
  trailingIcon: u,
  disabled: f,
  type: p = "button",
  className: m,
  children: b,
  ...v
}, w) {
  const h = ae(), g = n ?? h.size;
  return /* @__PURE__ */ r(
    "button",
    {
      ref: w,
      type: p,
      disabled: f || i,
      className: c(
        "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-semibold tracking-[-0.01em] transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-1 focus-visible:ring-offset-canvas",
        "disabled:pointer-events-none disabled:opacity-45",
        wa[g],
        _n[a][g],
        An[s],
        d && "w-full",
        m
      ),
      ...v,
      children: [
        i ? /* @__PURE__ */ e(Ye, { className: "animate-spin shrink-0", size: g === "sm" ? 13 : 15 }) : l && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: l }),
        i && o ? o : b,
        !i && u && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center", children: u })
      ]
    }
  );
}), ka = {
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-[42px] w-[42px]"
}, Ze = Kt(function({
  label: s,
  variant: n = "ghost",
  size: a,
  shape: i = "default",
  loading: o = !1,
  disabled: d,
  type: l = "button",
  className: u,
  children: f,
  ...p
}, m) {
  const b = ae(), v = a ?? b.size;
  return /* @__PURE__ */ e(
    "button",
    {
      ref: m,
      type: l,
      disabled: d || o,
      "aria-label": s,
      title: s,
      className: c(
        "inline-flex shrink-0 select-none items-center justify-center p-0 transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
        "disabled:pointer-events-none disabled:opacity-45",
        ka[v],
        _n[i][v],
        An[n],
        u
      ),
      ...p,
      children: o ? /* @__PURE__ */ e(Ye, { className: "animate-spin", size: v === "sm" ? 13 : 15 }) : f
    }
  );
}), Na = {
  sm: "[&>*:first-child]:rounded-l-lg [&>*:first-child_button]:rounded-l-lg",
  md: "[&>*:first-child]:rounded-l-[9px] [&>*:first-child_button]:rounded-l-[9px]",
  lg: "[&>*:first-child]:rounded-l-[11px] [&>*:first-child_button]:rounded-l-[11px]"
}, za = {
  sm: "[&>*:last-child]:rounded-r-lg [&>*:last-child_button]:rounded-r-lg",
  md: "[&>*:last-child]:rounded-r-[9px] [&>*:last-child_button]:rounded-r-[9px]",
  lg: "[&>*:last-child]:rounded-r-[11px] [&>*:last-child_button]:rounded-r-[11px]"
};
function Kl({
  attached: t = !0,
  size: s,
  className: n,
  children: a,
  ...i
}) {
  const o = ae(), d = s ?? o.size;
  return /* @__PURE__ */ e(
    "div",
    {
      role: "group",
      className: c(
        "inline-flex items-center",
        t ? c(
          "[&>*]:rounded-none [&>*_button]:rounded-none",
          "[&>*:not(:first-child)]:-ml-px",
          "[&>*:hover]:relative [&>*:hover]:z-10 [&>*:focus-within]:relative [&>*:focus-within]:z-10",
          Na[d],
          za[d]
        ) : "gap-2",
        n
      ),
      ...i,
      children: a
    }
  );
}
const ja = {
  neutral: "border-line bg-muted/90 text-fg-secondary",
  brand: "border-brand-border bg-brand-soft text-brand-hover dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200",
  success: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300",
  warning: "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "border-red-200 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-300",
  info: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300"
}, zr = {
  neutral: "border-transparent bg-fg text-surface",
  brand: "border-transparent bg-brand text-brand-foreground shadow-tk-brand",
  success: "border-transparent bg-emerald-600 text-white",
  warning: "border-transparent bg-amber-500 text-slate-950",
  danger: "border-transparent bg-red-600 text-white",
  info: "border-transparent bg-sky-600 text-white"
}, Sa = {
  neutral: "border-line-strong bg-transparent text-fg-secondary",
  brand: "border-brand/60 bg-transparent text-brand",
  success: "border-emerald-500/60 bg-transparent text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500/60 bg-transparent text-amber-700 dark:text-amber-300",
  danger: "border-red-500/60 bg-transparent text-red-600 dark:text-red-400",
  info: "border-sky-500/60 bg-transparent text-sky-600 dark:text-sky-400"
}, Da = {
  neutral: "border-line/70 bg-surface/75 text-fg-secondary backdrop-blur-md",
  brand: "border-brand/30 bg-brand/10 text-brand backdrop-blur-md",
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 backdrop-blur-md",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 backdrop-blur-md",
  danger: "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300 backdrop-blur-md",
  info: "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-300 backdrop-blur-md"
}, $n = {
  sm: "h-5 px-2 text-[11px] gap-1",
  md: "h-6 px-2.5 text-xs gap-1.5",
  lg: "h-7 px-3 text-[13px] gap-1.5"
};
function Wt({
  tone: t = "neutral",
  variant: s = "soft",
  size: n,
  dot: a = !1,
  pulse: i = !1,
  icon: o,
  closable: d = !1,
  onClose: l,
  className: u,
  children: f,
  ...p
}) {
  const m = ae(), b = n ?? m.size, v = s === "solid" ? zr[t] : s === "outline" ? Sa[t] : s === "glass" ? Da[t] : ja[t];
  return /* @__PURE__ */ r(
    "span",
    {
      className: c(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-semibold leading-none tracking-[-0.01em] tabular-nums transition-colors",
        $n[b],
        v,
        u
      ),
      ...p,
      children: [
        (a || i) && /* @__PURE__ */ r("span", { className: "relative inline-flex h-1.5 w-1.5 shrink-0", children: [
          i && /* @__PURE__ */ e("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-65" }),
          /* @__PURE__ */ e("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-current" })
        ] }),
        o && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: o }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: f }),
        d && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: (w) => {
              w.stopPropagation(), l == null || l();
            },
            "aria-label": "移除标签",
            className: "-mr-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full opacity-70 transition hover:bg-black/10 hover:opacity-100 dark:hover:bg-white/15",
            children: /* @__PURE__ */ e(le, { size: 10 })
          }
        )
      ]
    }
  );
}
function Hl({ className: t, ...s }) {
  return /* @__PURE__ */ e(Wt, { className: c("rounded-md", t), ...s });
}
function Wl({
  checked: t,
  onChange: s,
  size: n,
  showCheckIcon: a = !1,
  className: i,
  children: o,
  ...d
}) {
  const l = ae(), u = n ?? l.size;
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      "aria-pressed": t,
      onClick: () => s == null ? void 0 : s(!t),
      className: c(
        "inline-flex shrink-0 select-none items-center whitespace-nowrap rounded-lg border font-semibold leading-none transition-all duration-150 active:scale-[0.97]",
        $n[u],
        t ? "border-brand/50 bg-brand text-brand-foreground shadow-tk-brand" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg",
        i
      ),
      ...d,
      children: [
        t && a && /* @__PURE__ */ e(ke, { size: 11, strokeWidth: 2.6 }),
        /* @__PURE__ */ e("span", { className: "inline-flex min-w-0 items-center gap-1", children: o })
      ]
    }
  );
}
function Gl({
  count: t = 0,
  maxCount: s = 99,
  dot: n = !1,
  showZero: a = !1,
  tone: i = "danger",
  children: o,
  className: d
}) {
  const l = n || t > 0 || a, u = t > s ? `${s}+` : String(t);
  return o ? /* @__PURE__ */ r("span", { className: c("relative inline-flex shrink-0", d), children: [
    o,
    l && /* @__PURE__ */ e(
      "span",
      {
        className: c(
          "pointer-events-none absolute -right-1.5 -top-1.5 inline-flex items-center justify-center rounded-full font-bold tabular-nums ring-2 ring-surface",
          n ? "h-2.5 w-2.5" : "h-[18px] min-w-[18px] px-1 text-[10px] leading-none",
          zr[i]
        ),
        children: !n && u
      }
    )
  ] }) : l ? /* @__PURE__ */ e(
    "span",
    {
      className: c(
        "inline-flex items-center justify-center rounded-full font-bold tabular-nums",
        n ? "h-2 w-2" : "h-[18px] min-w-[18px] px-1 text-[10px]",
        zr[i],
        d
      ),
      children: !n && u
    }
  ) : null;
}
function Yl({
  orientation: t = "horizontal",
  dashed: s = !1,
  gradient: n = !1,
  label: a,
  labelAlign: i = "center",
  className: o,
  ...d
}) {
  return t === "vertical" ? /* @__PURE__ */ e(
    "div",
    {
      role: "separator",
      "aria-orientation": "vertical",
      className: c(
        "mx-1 inline-block h-4 self-center border-l",
        s ? "border-dashed border-line-strong" : "border-line",
        o
      ),
      ...d
    }
  ) : a ? /* @__PURE__ */ r(
    "div",
    {
      role: "separator",
      "aria-orientation": "horizontal",
      className: c("my-3 flex w-full items-center gap-3", o),
      ...d,
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            className: c(
              "h-px border-t",
              s ? "border-dashed border-line-strong" : "border-line",
              i === "left" ? "w-6 shrink-0" : "flex-1"
            )
          }
        ),
        /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-semibold text-fg-muted", children: a }),
        /* @__PURE__ */ e(
          "span",
          {
            className: c(
              "h-px border-t",
              s ? "border-dashed border-line-strong" : "border-line",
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
      className: c(
        "my-3 w-full",
        n ? "h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" : c("border-t", s ? "border-dashed border-line-strong" : "border-line"),
        o
      ),
      ...d
    }
  );
}
function Zl({
  direction: t = "horizontal",
  defaultRatio: s = 42,
  minRatio: n = 18,
  maxRatio: a = 82,
  primary: i,
  secondary: o,
  onRatioChange: d,
  className: l
}) {
  const u = W(null), [f, p] = C(s), [m, b] = C(!1);
  se(() => {
    if (!m) return;
    const w = (g) => {
      var N;
      const x = (N = u.current) == null ? void 0 : N.getBoundingClientRect();
      if (!x) return;
      const y = t === "horizontal" ? (g.clientX - x.left) / x.width * 100 : (g.clientY - x.top) / x.height * 100, D = Math.min(a, Math.max(n, Math.round(y * 10) / 10));
      p(D), d == null || d(D);
    }, h = () => b(!1);
    return document.addEventListener("mousemove", w), document.addEventListener("mouseup", h), document.body.style.userSelect = "none", document.body.style.cursor = t === "horizontal" ? "col-resize" : "row-resize", () => {
      document.removeEventListener("mousemove", w), document.removeEventListener("mouseup", h), document.body.style.userSelect = "", document.body.style.cursor = "";
    };
  }, [t, m, a, n, d]);
  const v = t === "horizontal";
  return /* @__PURE__ */ r(
    "div",
    {
      ref: u,
      className: c(
        "tk-surface relative flex overflow-hidden rounded-2xl",
        v ? "flex-row" : "flex-col",
        l
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            style: v ? { width: `${f}%` } : { height: `${f}%` },
            className: "min-h-0 min-w-0 shrink-0 overflow-auto tk-scrollbar",
            children: i
          }
        ),
        /* @__PURE__ */ r(
          "div",
          {
            role: "separator",
            tabIndex: 0,
            "aria-orientation": v ? "vertical" : "horizontal",
            "aria-valuenow": Math.round(f),
            "aria-valuemin": n,
            "aria-valuemax": a,
            title: "拖拽调节面板比例，双击重置",
            onMouseDown: () => b(!0),
            onDoubleClick: () => {
              p(s), d == null || d(s);
            },
            onKeyDown: (w) => {
              const h = w.shiftKey ? 10 : 2;
              if (v && w.key === "ArrowLeft" || !v && w.key === "ArrowUp") {
                w.preventDefault();
                const g = Math.max(n, f - h);
                p(g), d == null || d(g);
              } else if (v && w.key === "ArrowRight" || !v && w.key === "ArrowDown") {
                w.preventDefault();
                const g = Math.min(a, f + h);
                p(g), d == null || d(g);
              }
            },
            className: c(
              "group relative z-10 flex shrink-0 select-none items-center justify-center bg-subtle transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              v ? "w-2 cursor-col-resize border-x border-line hover:bg-brand/10" : "h-2 cursor-row-resize border-y border-line hover:bg-brand/10",
              m && "bg-brand/15"
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: c(
                    "inline-flex items-center justify-center text-fg-dim transition group-hover:text-brand",
                    m && "text-brand"
                  ),
                  children: v ? /* @__PURE__ */ e(dn, { size: 12 }) : /* @__PURE__ */ e(ns, { size: 12 })
                }
              ),
              m && /* @__PURE__ */ r("span", { className: "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold text-brand-foreground shadow-tk-brand", children: [
                Math.round(f),
                "%"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: "min-h-0 min-w-0 flex-1 overflow-auto tk-scrollbar", children: o })
      ]
    }
  );
}
function Ca({
  children: t,
  className: s
}) {
  return /* @__PURE__ */ e(
    "kbd",
    {
      className: c(
        "inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-line-strong bg-surface px-1.5 font-mono text-[11px] font-semibold text-fg-secondary",
        "shadow-[0_1.5px_0_rgb(var(--tkui-border-strong)),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[0_1.5px_0_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]",
        s
      ),
      children: t
    }
  );
}
function ql({
  text: t,
  displayText: s,
  mono: n = !0,
  className: a
}) {
  const [i, o] = C(!1), d = () => {
    var l;
    (l = navigator.clipboard) == null || l.writeText(t), o(!0), window.setTimeout(() => o(!1), 1600);
  };
  return /* @__PURE__ */ r(
    "span",
    {
      className: c(
        "inline-flex max-w-full items-center gap-1.5 rounded-lg border border-line bg-subtle px-2.5 py-1 text-xs text-fg",
        n && "font-mono",
        a
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "truncate", children: s ?? t }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: d,
            "aria-label": "复制内容",
            className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-muted transition hover:bg-muted hover:text-fg",
            children: i ? /* @__PURE__ */ e(ke, { size: 12, className: "text-emerald-500" }) : /* @__PURE__ */ e(nr, { size: 12 })
          }
        )
      ]
    }
  );
}
function Vl({
  code: t,
  language: s = "tsx",
  filename: n,
  showLineNumbers: a = !0,
  highlightLines: i = [],
  className: o
}) {
  const [d, l] = C(!1), u = t.replace(/\n$/, "").split(`
`);
  return /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "overflow-hidden rounded-xl border border-line bg-slate-950 text-slate-100 shadow-tk-sm dark:shadow-tk-dark-bevel",
        o
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/90 px-3.5 py-2", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-red-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-500/75" }),
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-500/75" })
            ] }),
            /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[11px] font-semibold text-slate-300", children: n ?? s })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: () => {
                var f;
                (f = navigator.clipboard) == null || f.writeText(t), l(!0), window.setTimeout(() => l(!1), 1600);
              },
              className: "inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white",
              children: [
                d ? /* @__PURE__ */ e(ke, { size: 11, className: "text-emerald-400" }) : /* @__PURE__ */ e(nr, { size: 11 }),
                /* @__PURE__ */ e("span", { children: d ? "已复制" : "复制" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("pre", { className: "tk-scrollbar m-0 overflow-x-auto py-3 font-mono text-[12px] leading-6", children: /* @__PURE__ */ e("code", { children: u.map((f, p) => {
          const m = p + 1, b = i.includes(m);
          return /* @__PURE__ */ r(
            "div",
            {
              className: c(
                "flex px-4",
                b && "bg-indigo-500/15 border-l-2 border-indigo-400 pl-[14px]"
              ),
              children: [
                a && /* @__PURE__ */ e("span", { className: "mr-4 inline-block w-7 shrink-0 select-none text-right text-slate-600 tabular-nums", children: m }),
                /* @__PURE__ */ e("span", { className: "whitespace-pre text-slate-200", children: f || " " })
              ]
            },
            m
          );
        }) }) })
      ]
    }
  );
}
function rt({
  label: t,
  htmlFor: s,
  required: n = !1,
  hint: a,
  error: i,
  messageId: o,
  className: d,
  children: l
}) {
  const u = i ?? a;
  return /* @__PURE__ */ r("div", { className: c("flex min-w-0 flex-col self-start", d), children: [
    t != null && /* @__PURE__ */ r(
      "label",
      {
        htmlFor: s,
        className: "mb-1.5 flex min-h-[18px] items-center gap-1 text-xs font-semibold text-fg-secondary",
        children: [
          /* @__PURE__ */ e("span", { children: t }),
          n && /* @__PURE__ */ e("span", { className: "text-red-500", "aria-hidden": "true", children: "*" })
        ]
      }
    ),
    l,
    u && /* @__PURE__ */ e(
      "p",
      {
        id: o,
        className: c(
          "mt-1.5 text-[11.5px] leading-4",
          i ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: u
      }
    )
  ] });
}
const Ea = {
  sm: "h-8 px-2.5 text-xs gap-1.5 rounded-lg",
  md: "h-9 px-3 text-[13px] gap-2 rounded-[9px]",
  lg: "h-[42px] px-3.5 text-sm gap-2 rounded-[11px]"
}, Ia = {
  default: "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
  error: "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18 dark:border-red-500/70",
  warning: "border-amber-400 focus-within:border-amber-500 focus-within:ring-[3px] focus-within:ring-amber-500/18 dark:border-amber-500/70",
  success: "border-emerald-400 focus-within:border-emerald-500 focus-within:ring-[3px] focus-within:ring-emerald-500/18 dark:border-emerald-500/70"
}, Xl = Kt(function({
  id: s,
  label: n,
  required: a,
  size: i,
  hint: o,
  error: d,
  status: l,
  leadingIcon: u,
  trailingIcon: f,
  addonBefore: p,
  addonAfter: m,
  clearable: b = !1,
  passwordToggle: v = !1,
  showCount: w = !1,
  onClear: h,
  disabled: g,
  type: x = "text",
  value: y,
  defaultValue: D,
  maxLength: N,
  onChange: z,
  className: E,
  wrapperClassName: T,
  ...L
}, A) {
  const I = ae(), k = i ?? I.size, M = Me(), U = s ?? M, B = `${U}-msg`, [H, _] = C(String(D ?? "")), [j, P] = C(!1), F = y !== void 0, Z = F ? String(y ?? "") : H, K = d ? "error" : l ?? "default", q = b && !g && Z.length > 0, te = x === "password" || v, de = te ? j ? "text" : "password" : x, ie = /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "flex w-full min-w-0 items-center border bg-surface shadow-tk-inset transition-all duration-150",
        Ea[k],
        Ia[K],
        p && "rounded-l-none border-l-0",
        m && "rounded-r-none border-r-0",
        g && "cursor-not-allowed bg-muted/65 opacity-60",
        E
      ),
      children: [
        u && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: u }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: A,
            id: U,
            type: de,
            disabled: g,
            maxLength: N,
            value: F ? y : H,
            "aria-invalid": !!d,
            "aria-describedby": d || o ? B : void 0,
            onChange: (Re) => {
              F || _(Re.target.value), z == null || z(Re);
            },
            className: "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
            ...L
          }
        ),
        w && /* @__PURE__ */ r(
          "span",
          {
            className: c(
              "shrink-0 font-mono text-[11px] tabular-nums",
              N && Z.length >= N ? "text-red-500" : "text-fg-dim"
            ),
            children: [
              Z.length,
              N ? `/${N}` : ""
            ]
          }
        ),
        q && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            tabIndex: -1,
            "aria-label": "清空输入",
            onClick: () => {
              F || _(""), h == null || h();
            },
            className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(le, { size: 12 })
          }
        ),
        te && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            tabIndex: -1,
            disabled: g,
            "aria-label": j ? "隐藏密码" : "显示密码",
            onClick: () => P((Re) => !Re),
            className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: j ? /* @__PURE__ */ e(cn, { size: 13 }) : /* @__PURE__ */ e(jr, { size: 13 })
          }
        ),
        f && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center justify-center text-fg-muted", children: f })
      ]
    }
  ), ce = !!(p || m), Se = k === "sm" ? "h-8 text-xs px-2.5" : k === "lg" ? "h-[42px] text-sm px-3.5" : "h-9 text-[13px] px-3", Y = k === "sm" ? "rounded-l-lg" : k === "lg" ? "rounded-l-[11px]" : "rounded-l-[9px]", ye = k === "sm" ? "rounded-r-lg" : k === "lg" ? "rounded-r-[11px]" : "rounded-r-[9px]";
  return /* @__PURE__ */ e(
    rt,
    {
      label: n,
      htmlFor: U,
      required: a,
      hint: o,
      error: d,
      messageId: B,
      className: T,
      children: ce ? /* @__PURE__ */ r("div", { className: "flex w-full min-w-0 items-stretch", children: [
        p && /* @__PURE__ */ e(
          "span",
          {
            className: c(
              "inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted",
              Y,
              Se
            ),
            children: p
          }
        ),
        ie,
        m && /* @__PURE__ */ e(
          "span",
          {
            className: c(
              "inline-flex shrink-0 items-center border border-line-strong bg-subtle font-medium text-fg-muted",
              ye,
              Se
            ),
            children: m
          }
        )
      ] }) : ie
    }
  );
}), Ta = {
  sm: "px-2.5 py-2 text-xs rounded-lg",
  md: "px-3 py-2.5 text-[13px] rounded-[9px]",
  lg: "px-3.5 py-3 text-sm rounded-[11px]"
}, Ql = Kt(function({
  id: s,
  label: n,
  required: a,
  size: i,
  hint: o,
  error: d,
  disabled: l,
  autoSize: u = !1,
  showCount: f = !1,
  clearable: p = !1,
  onClear: m,
  value: b,
  defaultValue: v,
  maxLength: w,
  onChange: h,
  rows: g = 3,
  className: x,
  wrapperClassName: y,
  ...D
}, N) {
  const z = ae(), E = i ?? z.size, T = Me(), L = s ?? T, A = `${L}-msg`, I = W(null), [k, M] = C(String(v ?? "")), U = b !== void 0, B = U ? String(b ?? "") : k;
  return se(() => {
    if (!u || !I.current) return;
    const _ = I.current;
    _.style.height = "auto";
    const j = typeof u == "object" ? u.maxRows : void 0, F = j ? j * 20 + 22 : 1 / 0;
    _.style.height = `${Math.min(_.scrollHeight, F)}px`;
  }, [u, B]), /* @__PURE__ */ e(
    rt,
    {
      label: n,
      htmlFor: L,
      required: a,
      hint: o,
      error: d,
      messageId: A,
      className: y,
      children: /* @__PURE__ */ r("div", { className: "relative w-full", children: [
        /* @__PURE__ */ e(
          "textarea",
          {
            ref: (_) => {
              I.current = _, typeof N == "function" ? N(_) : N && (N.current = _);
            },
            id: L,
            rows: typeof u == "object" && u.minRows ? u.minRows : g,
            disabled: l,
            maxLength: w,
            value: U ? b : k,
            "aria-invalid": !!d,
            "aria-describedby": d || o ? A : void 0,
            onChange: (_) => {
              U || M(_.target.value), h == null || h(_);
            },
            className: c(
              "tk-scrollbar w-full min-h-[82px] resize-y border bg-surface text-fg shadow-tk-inset outline-none transition-all duration-150 placeholder:text-fg-dim",
              Ta[E],
              d ? "border-red-400 focus:border-red-500 focus:ring-[3px] focus:ring-red-500/18" : "border-line-strong focus:border-brand focus:ring-[3px] focus:ring-brand/15",
              f && "pb-7",
              l && "cursor-not-allowed bg-muted/65 opacity-60",
              x
            ),
            ...D
          }
        ),
        p && !l && B.length > 0 && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空内容",
            onClick: () => {
              U || M(""), m == null || m();
            },
            className: "absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-md bg-subtle text-fg-muted hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(le, { size: 12 })
          }
        ),
        f && /* @__PURE__ */ r(
          "span",
          {
            className: c(
              "pointer-events-none absolute bottom-2 right-2.5 font-mono text-[11px] tabular-nums",
              w && B.length >= w ? "text-red-500" : "text-fg-dim"
            ),
            children: [
              B.length,
              w ? `/${w}` : ""
            ]
          }
        )
      ] })
    }
  );
}), La = {
  sm: { box: "h-8 rounded-lg text-xs", btn: "w-7", input: "text-xs" },
  md: { box: "h-9 rounded-[9px] text-[13px]", btn: "w-8", input: "text-[13px]" },
  lg: { box: "h-[42px] rounded-[11px] text-sm", btn: "w-9", input: "text-sm" }
};
function Jl({
  label: t,
  value: s,
  defaultValue: n = 0,
  min: a = -1 / 0,
  max: i = 1 / 0,
  step: o = 1,
  precision: d,
  size: l,
  disabled: u = !1,
  hint: f,
  error: p,
  prefix: m,
  suffix: b,
  onChange: v,
  className: w
}) {
  const h = ae(), g = l ?? h.size, x = Me(), [y, D] = C(n), N = s ?? y, z = (T) => {
    const L = Math.min(i, Math.max(a, T)), A = d !== void 0 ? Number(L.toFixed(d)) : L;
    s === void 0 && D(A), v == null || v(A);
  }, E = La[g];
  return /* @__PURE__ */ e(rt, { label: t, htmlFor: x, hint: f, error: p, className: w, children: /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "inline-flex w-full items-center overflow-hidden border bg-surface shadow-tk-inset transition-all duration-150",
        E.box,
        p ? "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18" : "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
        u && "opacity-60"
      ),
      children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u || N <= a,
            onClick: () => z(N - o),
            "aria-label": "减少",
            className: c(
              "inline-flex h-full shrink-0 items-center justify-center border-r border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              E.btn
            ),
            children: /* @__PURE__ */ e(Sr, { size: 13 })
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 items-center justify-center gap-1 px-2", children: [
          m && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs font-medium text-fg-muted", children: m }),
          /* @__PURE__ */ e(
            "input",
            {
              id: x,
              type: "number",
              disabled: u,
              value: d !== void 0 ? N.toFixed(d) : N,
              min: Number.isFinite(a) ? a : void 0,
              max: Number.isFinite(i) ? i : void 0,
              step: o,
              onKeyDown: (T) => {
                T.key === "ArrowUp" ? (T.preventDefault(), z(N + o)) : T.key === "ArrowDown" && (T.preventDefault(), z(N - o));
              },
              onChange: (T) => {
                const L = Number(T.target.value);
                Number.isNaN(L) || z(L);
              },
              className: c(
                "w-full min-w-0 border-0 bg-transparent text-center font-mono font-semibold tabular-nums text-fg outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                E.input
              )
            }
          ),
          b && /* @__PURE__ */ e("span", { className: "shrink-0 text-xs text-fg-muted", children: b })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u || N >= i,
            onClick: () => z(N + o),
            "aria-label": "增加",
            className: c(
              "inline-flex h-full shrink-0 items-center justify-center border-l border-line text-fg-muted transition hover:bg-subtle hover:text-fg disabled:opacity-40",
              E.btn
            ),
            children: /* @__PURE__ */ e(Pe, { size: 13 })
          }
        )
      ]
    }
  ) });
}
function Ie({
  open: t,
  triggerRef: s,
  floatingRef: n,
  onClose: a,
  placement: i = "bottom",
  align: o = "start",
  matchWidth: d = !1,
  offset: l = 6,
  estimatedHeight: u = 280,
  minWidth: f
}) {
  const [p, m] = C({
    top: 0,
    left: 0,
    maxHeight: 320,
    placement: i,
    ready: !1
  });
  return Ht(() => {
    if (!t) {
      m((w) => w.ready ? { ...w, ready: !1 } : w);
      return;
    }
    const b = () => {
      const w = s.current;
      if (!w) return;
      const h = w.getBoundingClientRect(), g = n.current, x = window.innerWidth, y = window.innerHeight, D = 10, N = (g == null ? void 0 : g.offsetHeight) || u, z = d ? Math.max(h.width, f ?? 0) : void 0, E = (g == null ? void 0 : g.offsetWidth) || z || f || 240;
      if (i === "left" || i === "right") {
        const B = x - h.right - l - D, H = h.left - l - D;
        let _ = i;
        i === "right" && B < E && H > B ? _ = "left" : i === "left" && H < E && B > H && (_ = "right");
        const j = _ === "right" ? h.right + l : h.left - l - E, P = Math.max(D, Math.min(j, x - E - D));
        let F = h.top + (h.height - N) / 2;
        o === "start" ? F = h.top : o === "end" && (F = h.bottom - N), F = Math.max(D, Math.min(F, y - N - D)), m({
          top: F,
          left: P,
          width: z,
          maxHeight: Math.min(y - D * 2, 420),
          placement: _,
          ready: !0
        });
        return;
      }
      const T = y - h.bottom - l - D, L = h.top - l - D;
      let A = i;
      i === "bottom" && T < Math.min(N, 220) && L > T ? A = "top" : i === "top" && L < Math.min(N, 220) && T > L && (A = "bottom");
      const I = Math.max(140, A === "bottom" ? T : L);
      let k = h.left;
      o === "end" ? k = h.right - E : o === "center" && (k = h.left + (h.width - E) / 2), k = Math.max(D, Math.min(k, x - E - D));
      const M = Math.min(N, I), U = A === "bottom" ? Math.min(h.bottom + l, y - D - 40) : Math.max(D, h.top - l - M);
      m({
        top: U,
        left: k,
        width: z,
        maxHeight: Math.min(I, 420),
        placement: A,
        ready: !0
      });
    };
    b();
    const v = requestAnimationFrame(b);
    return window.addEventListener("resize", b), window.addEventListener("scroll", b, !0), () => {
      cancelAnimationFrame(v), window.removeEventListener("resize", b), window.removeEventListener("scroll", b, !0);
    };
  }, [o, u, n, d, f, l, t, i, s]), se(() => {
    if (!t || !a) return;
    const b = (w) => {
      var g, x;
      const h = w.target;
      (g = s.current) != null && g.contains(h) || (x = n.current) != null && x.contains(h) || a();
    }, v = (w) => {
      w.key === "Escape" && (w.stopPropagation(), a());
    };
    return document.addEventListener("mousedown", b), document.addEventListener("keydown", v), () => {
      document.removeEventListener("mousedown", b), document.removeEventListener("keydown", v);
    };
  }, [n, a, t, s]), p;
}
function ge(t) {
  if (typeof document > "u")
    return { isDark: !1, themeStyle: {} };
  const s = t ?? document.documentElement, n = s.closest("[data-theme], .dark") ?? document.documentElement, a = n.classList.contains("dark") || n.getAttribute("data-theme") === "dark" || document.documentElement.classList.contains("dark"), i = getComputedStyle(s), o = ["--tkui-brand", "--tkui-brand-hover", "--tkui-brand-deep", "--tkui-brand-soft", "--tkui-brand-border"], d = {};
  for (const l of o) {
    const u = i.getPropertyValue(l).trim();
    u && (d[l] = u);
  }
  return { isDark: a, themeStyle: d };
}
const Ma = {
  xs: "min-h-[26px] px-2 text-[11px] rounded-md",
  sm: "min-h-8 px-2.5 text-xs rounded-lg",
  md: "min-h-9 px-3 text-[13px] rounded-[9px]",
  lg: "min-h-[42px] px-3.5 text-sm rounded-[11px]"
}, Aa = {
  default: "border bg-surface shadow-tk-inset",
  ghost: "border border-transparent bg-transparent shadow-none hover:bg-subtle",
  pill: "border bg-surface rounded-full shadow-tk-inset"
}, Dt = Kt(function({
  id: s,
  label: n,
  required: a,
  hint: i,
  error: o,
  options: d = [],
  groups: l = [],
  value: u,
  defaultValue: f = null,
  onValueChange: p,
  multiple: m = !1,
  values: b,
  defaultValues: v = [],
  onValuesChange: w,
  maxTagCount: h = 3,
  placeholder: g = "请选择",
  searchable: x = !1,
  clearable: y = !1,
  creatable: D = !1,
  onCreateOption: N,
  loading: z = !1,
  menuTitle: E,
  footer: T,
  disabled: L = !1,
  size: A,
  variant: I = "default",
  leadingIcon: k,
  align: M = "start",
  minMenuWidth: U = 180,
  emptyText: B = "暂无匹配项",
  name: H,
  title: _,
  "aria-label": j,
  "data-testid": P,
  className: F,
  wrapperClassName: Z
}, K) {
  const q = ae(), te = A ?? q.size, de = Me(), ie = s ?? `tk-select-${de}`, ce = `${ie}-msg`, Se = `${ie}-list`, Y = W(null), ye = W(null), Re = W(null), [De, He] = C(!1), [Te, mt] = C(f), [Ve, Ae] = C(v), [Xe, Qe] = C([]), [Fe, nt] = C(""), [ft, ze] = C(-1), Oe = u === void 0 ? Te : u, pe = b === void 0 ? Ve : b, R = be(
    () => [...d, ...Xe],
    [Xe, d]
  ), he = be(
    () => [...R, ...l.flatMap(($) => $.options)],
    [R, l]
  ), we = be(
    () => he.find(($) => $.value === Oe),
    [he, Oe]
  ), _e = be(
    () => pe.map(($) => he.find((ee) => ee.value === $)).filter(($) => !!$),
    [he, pe]
  ), We = Fe.trim().toLowerCase(), It = ($) => !We || `${String($.label ?? "")} ${String($.description ?? "")}`.toLowerCase().includes(We), ht = be(() => R.filter(It), [R, We]), Je = be(
    () => l.map(($) => ({ ...$, options: $.options.filter(It) })).filter(($) => $.options.length > 0),
    [l, We]
  ), gt = be(
    () => [...ht, ...Je.flatMap(($) => $.options)],
    [Je, ht]
  ), Tt = D && Fe.trim().length > 0 && !he.some(($) => String($.label).toLowerCase() === We), st = () => {
    He(!1), nt(""), ze(-1);
  }, at = Ie({
    open: De,
    triggerRef: Y,
    floatingRef: ye,
    onClose: st,
    align: M,
    matchWidth: !0,
    estimatedHeight: 280,
    minWidth: U
  });
  se(() => {
    if (De && (x || D)) {
      const $ = window.setTimeout(() => {
        var ee;
        return (ee = Re.current) == null ? void 0 : ee.focus();
      }, 16);
      return () => window.clearTimeout($);
    }
  }, [D, De, x]);
  const je = ($, ee) => {
    u === void 0 && mt($), p == null || p($, ee), st();
  }, Lt = ($) => {
    const fe = pe.includes($.value) ? pe.filter((Ne) => Ne !== $.value) : [...pe, $.value];
    b === void 0 && Ae(fe);
    const kt = fe.map((Ne) => he.find((it) => it.value === Ne) ?? /* @__PURE__ */ ((it) => it)($)).filter(Boolean);
    w == null || w(fe, kt);
  }, Ee = ($) => {
    $.disabled || (m ? Lt($) : je($.value, $));
  }, lt = () => {
    const $ = Fe.trim();
    if (!$) return;
    const ee = { value: $, label: $ };
    if (Qe((fe) => [...fe, ee]), N == null || N($), m) {
      const fe = [...pe, ee.value];
      b === void 0 && Ae(fe), w == null || w(fe, [..._e, ee]), nt("");
    } else
      je(ee.value, ee);
  }, vt = ($) => {
    if (!L) {
      if (!De && ($.key === "ArrowDown" || $.key === "Enter" || $.key === " ")) {
        $.preventDefault(), He(!0), ze(0);
        return;
      }
      if (De)
        if ($.key === "ArrowDown")
          $.preventDefault(), ze((ee) => Math.min(gt.length - 1, ee + 1));
        else if ($.key === "ArrowUp")
          $.preventDefault(), ze((ee) => Math.max(0, ee - 1));
        else if ($.key === "Enter") {
          if ($.preventDefault(), Tt && gt.length === 0) {
            lt();
            return;
          }
          const ee = gt[ft];
          ee && !ee.disabled && Ee(ee);
        } else $.key === "Escape" && ($.preventDefault(), st());
    }
  }, Mt = m ? _e.length > 0 : !!we, Yt = y && !L && Mt, yt = ($) => {
    Y.current = $, typeof K == "function" ? K($) : K && (K.current = $);
  }, Ge = De ? ge(Y.current) : null, wt = ($, ee) => {
    const fe = m ? pe.includes($.value) : $.value === Oe, kt = ee === ft;
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": fe,
        disabled: $.disabled,
        onMouseEnter: () => ze(ee),
        onClick: () => Ee($),
        className: c(
          "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]",
          $.disabled && "cursor-not-allowed opacity-45",
          fe ? "bg-brand-soft font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200" : kt ? "bg-subtle text-fg" : "text-fg-secondary hover:bg-subtle hover:text-fg"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex min-w-0 items-center gap-2", children: [
            m && /* @__PURE__ */ e(
              "span",
              {
                className: c(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                  fe ? "border-brand bg-brand text-brand-foreground" : "border-line-strong bg-surface"
                ),
                children: fe && /* @__PURE__ */ e(ke, { size: 11, strokeWidth: 2.8, className: "animate-tk-check-pop" })
              }
            ),
            $.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-fg-muted", children: $.icon }),
            /* @__PURE__ */ r("span", { className: "min-w-0", children: [
              /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 leading-snug", children: [
                /* @__PURE__ */ e("span", { className: "truncate", children: $.label }),
                $.badges && $.badges.length > 0 && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: $.badges.map((Ne) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded border border-brand-border/70 bg-brand-soft px-1 py-px text-[9.5px] font-semibold text-brand dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200",
                    children: Ne
                  },
                  Ne
                )) })
              ] }),
              $.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] font-normal text-fg-muted", children: $.description })
            ] })
          ] }),
          !m && fe && /* @__PURE__ */ e(ke, { size: 14, className: "shrink-0 text-brand animate-tk-check-pop" })
        ]
      },
      $.value
    );
  };
  let Zt = 0;
  return /* @__PURE__ */ r(
    rt,
    {
      label: n,
      htmlFor: ie,
      required: a,
      hint: i,
      error: o,
      messageId: ce,
      className: Z,
      children: [
        H && /* @__PURE__ */ e(
          "input",
          {
            type: "hidden",
            name: H,
            value: m ? pe.join(",") : Oe ?? ""
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            ref: yt,
            id: ie,
            type: "button",
            role: "combobox",
            "aria-expanded": De,
            "aria-controls": De ? Se : void 0,
            "aria-invalid": !!o,
            "aria-describedby": o || i ? ce : void 0,
            "aria-label": j,
            "data-testid": P,
            title: _,
            disabled: L,
            onClick: () => He(($) => !$),
            onKeyDown: vt,
            className: c(
              "flex w-full min-w-0 items-center justify-between gap-1.5 py-0.5 text-left transition-all duration-150",
              "focus-visible:outline-none",
              Ma[te],
              Aa[I],
              o ? "border-red-400 focus-visible:border-red-500 focus-visible:ring-[3px] focus-visible:ring-red-500/18" : De ? "border-brand ring-[3px] ring-brand/15" : I === "ghost" ? "focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/15" : "border-line-strong hover:border-fg-dim focus-visible:border-brand focus-visible:ring-[3px] focus-visible:ring-brand/15",
              L && "cursor-not-allowed bg-muted/65 opacity-60",
              F
            ),
            children: [
              m ? /* @__PURE__ */ e("span", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-1", children: _e.length === 0 ? /* @__PURE__ */ e("span", { className: "truncate text-fg-dim", children: g }) : /* @__PURE__ */ r(oe, { children: [
                _e.slice(0, h).map(($) => /* @__PURE__ */ r(
                  "span",
                  {
                    className: "inline-flex max-w-[140px] items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-1.5 py-0.5 text-[11px] font-semibold text-brand-hover dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200",
                    children: [
                      /* @__PURE__ */ e("span", { className: "truncate", children: $.label }),
                      /* @__PURE__ */ e(
                        "span",
                        {
                          role: "button",
                          tabIndex: -1,
                          "aria-label": `移除 ${String($.label)}`,
                          onClick: (ee) => {
                            ee.stopPropagation(), Lt($);
                          },
                          className: "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded hover:bg-brand/20",
                          children: /* @__PURE__ */ e(le, { size: 10 })
                        }
                      )
                    ]
                  },
                  $.value
                )),
                _e.length > h && /* @__PURE__ */ r("span", { className: "inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-fg-muted", children: [
                  "+",
                  _e.length - h
                ] })
              ] }) }) : /* @__PURE__ */ r(
                "span",
                {
                  className: c(
                    "flex min-w-0 flex-1 items-center gap-1.5 truncate",
                    we ? "text-fg" : "text-fg-dim"
                  ),
                  children: [
                    (k ?? (we == null ? void 0 : we.icon)) && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-fg-muted", children: k ?? (we == null ? void 0 : we.icon) }),
                    /* @__PURE__ */ e("span", { className: "truncate", children: (we == null ? void 0 : we.label) ?? g })
                  ]
                }
              ),
              /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-1", children: [
                z && /* @__PURE__ */ e(Ye, { size: 13, className: "animate-spin text-fg-muted" }),
                Yt && /* @__PURE__ */ e(
                  "span",
                  {
                    role: "button",
                    tabIndex: -1,
                    "aria-label": "清空选择",
                    onClick: ($) => {
                      $.stopPropagation(), m ? (b === void 0 && Ae([]), w == null || w([], [])) : je(null, void 0);
                    },
                    className: "inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(le, { size: 12 })
                  }
                ),
                /* @__PURE__ */ e(
                  Ke,
                  {
                    size: 14,
                    className: c(
                      "text-fg-muted transition-transform duration-200 ease-out",
                      De && "rotate-180 text-brand"
                    )
                  }
                )
              ] })
            ]
          }
        ),
        De && Ge && xe(
          /* @__PURE__ */ e(
            "div",
            {
              "data-theme": Ge.isDark ? "dark" : "light",
              style: {
                ...Ge.themeStyle,
                position: "fixed",
                top: at.top,
                left: at.left,
                width: at.width,
                zIndex: 9999
              },
              className: c(Ge.isDark && "dark"),
              children: /* @__PURE__ */ r(
                "div",
                {
                  ref: ye,
                  id: Se,
                  role: "listbox",
                  "aria-multiselectable": m || void 0,
                  onKeyDown: vt,
                  className: c(
                    "overflow-hidden rounded-xl border border-line bg-elevated p-1.5 text-fg",
                    at.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in",
                    Ge.isDark ? "shadow-tk-dark-md" : "shadow-tk-md"
                  ),
                  children: [
                    E && /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-0.5 text-[10.5px] font-semibold text-fg-muted", children: E }),
                    (x || D) && /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center gap-2 rounded-lg border border-line bg-subtle px-2.5 py-1.5", children: [
                      /* @__PURE__ */ e(ut, { size: 13, className: "shrink-0 text-fg-muted" }),
                      /* @__PURE__ */ e(
                        "input",
                        {
                          ref: Re,
                          value: Fe,
                          onChange: ($) => {
                            nt($.target.value), ze(0);
                          },
                          placeholder: D ? "搜索或输入新选项后回车..." : "搜索选项...",
                          className: "w-full min-w-0 border-0 bg-transparent text-xs text-fg outline-none placeholder:text-fg-dim"
                        }
                      ),
                      Fe && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: () => nt(""),
                          "aria-label": "清空搜索",
                          className: "text-fg-muted hover:text-fg",
                          children: /* @__PURE__ */ e(le, { size: 12 })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e(
                      "div",
                      {
                        className: "tk-scrollbar tk-menu-stagger overflow-y-auto overscroll-contain",
                        style: { maxHeight: Math.min(at.maxHeight - 16, 260) },
                        children: z ? /* @__PURE__ */ r("div", { className: "flex items-center justify-center gap-2 py-6 text-xs text-fg-muted", children: [
                          /* @__PURE__ */ e(Ye, { size: 14, className: "animate-spin text-brand" }),
                          "加载选项中..."
                        ] }) : gt.length === 0 && !Tt ? /* @__PURE__ */ e("div", { className: "py-6 text-center text-xs text-fg-muted", children: B }) : /* @__PURE__ */ r(oe, { children: [
                          ht.map(($) => {
                            const ee = Zt++;
                            return wt($, ee);
                          }),
                          Je.map(($, ee) => /* @__PURE__ */ r("div", { className: c(ee > 0 || ht.length > 0 ? "mt-1.5 pt-1.5 border-t border-line" : ""), children: [
                            /* @__PURE__ */ e("div", { className: "px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-fg-dim", children: $.label }),
                            $.options.map((fe) => {
                              const kt = Zt++;
                              return wt(fe, kt);
                            })
                          ] }, ee)),
                          Tt && /* @__PURE__ */ r(
                            "button",
                            {
                              type: "button",
                              onClick: lt,
                              className: "mt-1 flex w-full items-center gap-2 rounded-lg border border-dashed border-brand/40 bg-brand-soft/60 px-2.5 py-2 text-left text-xs font-semibold text-brand-hover hover:bg-brand-soft dark:bg-brand/15 dark:text-indigo-200",
                              children: [
                                /* @__PURE__ */ e(Pe, { size: 13 }),
                                /* @__PURE__ */ r("span", { children: [
                                  "创建并选中 “",
                                  Fe.trim(),
                                  "”"
                                ] })
                              ]
                            }
                          )
                        ] })
                      }
                    ),
                    T && /* @__PURE__ */ e("div", { className: "mt-1.5 border-t border-line pt-1.5", children: typeof T == "function" ? T(st) : T })
                  ]
                }
              )
            }
          ),
          document.body
        )
      ]
    }
  );
}), _a = {
  sm: { track: "h-5 min-w-[36px]", thumb: "h-3.5 w-3.5", translate: "translate-x-4" },
  md: { track: "h-6 min-w-[44px]", thumb: "h-[18px] w-[18px]", translate: "translate-x-5" },
  lg: { track: "h-7 min-w-[52px]", thumb: "h-[22px] w-[22px]", translate: "translate-x-6" }
};
function ei({
  checked: t,
  defaultChecked: s = !1,
  onChange: n,
  label: a,
  description: i,
  checkedChildren: o,
  uncheckedChildren: d,
  loading: l = !1,
  size: u,
  disabled: f = !1,
  className: p
}) {
  const m = ae(), b = u ?? m.size, v = Me(), [w, h] = C(s), g = t ?? w, x = _a[b], y = f || l, D = () => {
    if (y) return;
    const z = !g;
    t === void 0 && h(z), n == null || n(z);
  }, N = !!(o || d);
  return /* @__PURE__ */ r("div", { className: c("inline-flex items-start gap-2.5", y && "opacity-55", p), children: [
    /* @__PURE__ */ r(
      "button",
      {
        id: v,
        type: "button",
        role: "switch",
        "aria-checked": g,
        disabled: y,
        onClick: D,
        className: c(
          "relative inline-flex shrink-0 items-center rounded-full p-[3px] transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          y ? "cursor-not-allowed" : "cursor-pointer",
          g ? "bg-brand shadow-[inset_0_1px_2px_rgba(0,0,0,0.16)]" : "bg-line-strong dark:bg-slate-700 shadow-tk-inset",
          x.track,
          N && (b === "sm" ? "min-w-[48px]" : b === "lg" ? "min-w-[66px]" : "min-w-[56px]")
        ),
        children: [
          N && /* @__PURE__ */ e(
            "span",
            {
              className: c(
                "pointer-events-none select-none px-1.5 text-[10px] font-bold tracking-tight transition-all",
                g ? "mr-auto pl-1.5 pr-5 text-white" : "ml-auto pl-5 pr-1.5 text-fg-secondary"
              ),
              children: g ? o : d
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              className: c(
                "pointer-events-none inline-flex items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                N && "absolute left-[3px]",
                x.thumb,
                g ? N ? b === "sm" ? "translate-x-[28px]" : b === "lg" ? "translate-x-[38px]" : "translate-x-[32px]" : x.translate : "translate-x-0"
              ),
              children: l && /* @__PURE__ */ e(
                Ye,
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
        htmlFor: v,
        className: c("select-none", y ? "cursor-not-allowed" : "cursor-pointer"),
        children: [
          a && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: a }),
          i && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: i })
        ]
      }
    )
  ] });
}
const $a = {
  sm: { box: "h-4 w-4 rounded-[4px]", icon: 11 },
  md: { box: "h-[18px] w-[18px] rounded-[5px]", icon: 12 },
  lg: { box: "h-5 w-5 rounded-[6px]", icon: 14 }
};
function xt({
  checked: t,
  defaultChecked: s = !1,
  indeterminate: n = !1,
  onChange: a,
  label: i,
  description: o,
  size: d,
  disabled: l = !1,
  className: u,
  ariaLabel: f
}) {
  const p = ae(), m = d ?? p.size, b = Me(), [v, w] = C(s), h = t ?? v, g = h || n, x = $a[m], y = () => {
    if (l) return;
    const D = !h;
    t === void 0 && w(D), a == null || a(D);
  };
  return /* @__PURE__ */ r("div", { className: c("inline-flex items-start gap-2.5", l && "opacity-50", u), children: [
    /* @__PURE__ */ e(
      "button",
      {
        id: b,
        type: "button",
        role: "checkbox",
        "aria-label": f,
        "aria-checked": n ? "mixed" : h,
        disabled: l,
        onClick: y,
        className: c(
          "mt-[1px] inline-flex shrink-0 items-center justify-center border transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
          l ? "cursor-not-allowed" : "cursor-pointer",
          g ? "border-brand bg-brand text-brand-foreground shadow-[0_2px_6px_-1px_rgb(var(--tkui-brand)/0.4)]" : "border-line-strong bg-surface shadow-tk-inset hover:border-brand/70",
          x.box
        ),
        children: n ? /* @__PURE__ */ e(Sr, { size: x.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : h ? /* @__PURE__ */ e(ke, { size: x.icon, strokeWidth: 3, className: "animate-tk-check-pop" }) : null
      }
    ),
    (i || o) && /* @__PURE__ */ r(
      "label",
      {
        htmlFor: b,
        className: c("select-none", l ? "cursor-not-allowed" : "cursor-pointer"),
        children: [
          i && /* @__PURE__ */ e("span", { className: "block text-[13px] font-medium leading-tight text-fg", children: i }),
          o && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: o })
        ]
      }
    )
  ] });
}
function ti({
  options: t,
  value: s,
  defaultValue: n = [],
  onChange: a,
  orientation: i = "vertical",
  showSelectAll: o = !1,
  selectAllLabel: d = "全选",
  size: l,
  className: u
}) {
  const f = ae(), p = l ?? f.size, [m, b] = C(n), v = s ?? m, w = t.filter((y) => !y.disabled).map((y) => y.value), h = w.length > 0 && w.every((y) => v.includes(y)), g = w.some((y) => v.includes(y)) && !h, x = (y) => {
    s === void 0 && b(y), a == null || a(y);
  };
  return /* @__PURE__ */ r("div", { className: c("space-y-2.5", u), children: [
    o && /* @__PURE__ */ e("div", { className: "border-b border-line pb-2", children: /* @__PURE__ */ e(
      xt,
      {
        size: p,
        checked: h,
        indeterminate: g,
        label: /* @__PURE__ */ e("span", { className: "font-semibold", children: d }),
        onChange: (y) => x(y ? w : [])
      }
    ) }),
    /* @__PURE__ */ e(
      "div",
      {
        role: "group",
        className: c(
          "flex gap-3",
          i === "horizontal" ? "flex-row flex-wrap items-center" : "flex-col"
        ),
        children: t.map((y) => /* @__PURE__ */ e(
          xt,
          {
            size: l,
            checked: v.includes(y.value),
            disabled: y.disabled,
            label: y.label,
            description: y.description,
            onChange: (D) => {
              const N = D ? [...v, y.value] : v.filter((z) => z !== y.value);
              x(N);
            }
          },
          y.value
        ))
      }
    )
  ] });
}
function ri({
  options: t,
  value: s,
  defaultValue: n,
  onChange: a,
  orientation: i = "vertical",
  variant: o = "default",
  size: d,
  className: l
}) {
  var w;
  const u = ae(), f = d ?? u.size, [p, m] = C(n ?? ((w = t[0]) == null ? void 0 : w.value) ?? ""), b = s ?? p, v = (h) => {
    s === void 0 && m(h), a == null || a(h);
  };
  return /* @__PURE__ */ e(
    "div",
    {
      role: "radiogroup",
      className: c(
        "flex gap-2.5",
        i === "horizontal" ? "flex-row flex-wrap" : "flex-col",
        l
      ),
      children: t.map((h) => {
        const g = b === h.value;
        return /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": g,
            disabled: h.disabled,
            onClick: () => v(h.value),
            className: c(
              "flex items-start gap-2.5 text-left transition-all duration-150",
              h.disabled && "cursor-not-allowed opacity-50",
              o === "cards" && c(
                "rounded-xl border",
                f === "sm" ? "px-3 py-2" : f === "lg" ? "px-4 py-3" : "px-3.5 py-2.5",
                g ? "border-brand bg-brand-soft/65 shadow-[0_0_0_1px_rgb(var(--tkui-brand)/0.25)] dark:bg-brand/15" : "border-line bg-surface hover:border-line-strong hover:bg-subtle"
              )
            ),
            children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: c(
                    "mt-0.5 inline-flex shrink-0 items-center justify-center rounded-full border transition-all",
                    f === "sm" ? "h-4 w-4" : f === "lg" ? "h-5 w-5" : "h-[18px] w-[18px]",
                    g ? "border-brand bg-brand/10" : "border-line-strong bg-surface"
                  ),
                  children: /* @__PURE__ */ e(
                    "span",
                    {
                      className: c(
                        "rounded-full bg-brand transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                        f === "sm" ? "h-1.5 w-1.5" : f === "lg" ? "h-2.5 w-2.5" : "h-2 w-2",
                        g ? "scale-100" : "scale-0"
                      )
                    }
                  )
                }
              ),
              /* @__PURE__ */ r("span", { className: "min-w-0", children: [
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: c(
                      "block font-medium leading-tight text-fg",
                      f === "sm" ? "text-xs" : f === "lg" ? "text-sm" : "text-[13px]"
                    ),
                    children: h.label
                  }
                ),
                h.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-xs text-fg-muted", children: h.description })
              ] })
            ]
          },
          h.value
        );
      })
    }
  );
}
function Xr({
  label: t,
  value: s,
  defaultValue: n = 50,
  range: a = !1,
  rangeValue: i,
  defaultRangeValue: o = [20, 75],
  onRangeChange: d,
  min: l = 0,
  max: u = 100,
  step: f = 1,
  unit: p = "",
  marks: m,
  disabled: b = !1,
  onChange: v,
  className: w
}) {
  const [h, g] = C(n), [x, y] = C(o), D = s ?? h, [N, z] = i ?? x, E = (k) => Math.min(100, Math.max(0, (k - l) / (u - l || 1) * 100)), T = E(D), L = E(N), A = E(z), I = (k) => {
    const M = k[0] <= k[1] ? k : [k[1], k[0]];
    i === void 0 && y(M), d == null || d(M);
  };
  return /* @__PURE__ */ r("div", { className: c("w-full", b && "opacity-55", w), children: [
    t !== void 0 && /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between gap-2 text-xs", children: [
      /* @__PURE__ */ e("span", { className: "font-semibold text-fg-secondary", children: t }),
      /* @__PURE__ */ e("span", { className: "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-fg", children: a ? `${N}${p} – ${z}${p}` : `${D}${p}` })
    ] }),
    /* @__PURE__ */ r("div", { className: "relative flex h-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "h-1.5 w-full overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ e(
        "div",
        {
          className: "h-full rounded-full bg-gradient-to-r from-brand to-brand-hover",
          style: a ? { marginLeft: `${L}%`, width: `${Math.max(0, A - L)}%` } : { width: `${T}%` }
        }
      ) }),
      a ? /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: l,
            max: u,
            step: f,
            disabled: b,
            value: N,
            "aria-label": "区间起点",
            onChange: (k) => I([Math.min(Number(k.target.value), z), z]),
            className: "pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto"
          }
        ),
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: l,
            max: u,
            step: f,
            disabled: b,
            value: z,
            "aria-label": "区间终点",
            onChange: (k) => I([N, Math.max(Number(k.target.value), N)]),
            className: "pointer-events-none absolute inset-0 h-full w-full cursor-pointer opacity-0 [&::-webkit-slider-thumb]:pointer-events-auto"
          }
        ),
        [L, A].map((k, M) => /* @__PURE__ */ e(
          "span",
          {
            className: "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm",
            style: { left: `${k}%` }
          },
          M
        ))
      ] }) : /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "range",
            min: l,
            max: u,
            step: f,
            disabled: b,
            value: D,
            onChange: (k) => {
              const M = Number(k.target.value);
              s === void 0 && g(M), v == null || v(M);
            },
            className: "absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          }
        ),
        /* @__PURE__ */ e(
          "span",
          {
            className: "pointer-events-none absolute h-4 w-4 -translate-x-1/2 rounded-full border-2 border-brand bg-surface shadow-tk-sm transition-transform",
            style: { left: `${T}%` }
          }
        )
      ] })
    ] }),
    m && m.length > 0 && /* @__PURE__ */ e("div", { className: "relative mt-1 h-4", children: m.map((k) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        disabled: b,
        onClick: () => {
          a || (s === void 0 && g(k.value), v == null || v(k.value));
        },
        style: { left: `${E(k.value)}%` },
        className: "absolute -translate-x-1/2 text-[10.5px] font-medium tabular-nums text-fg-muted hover:text-brand",
        children: k.label
      },
      k.value
    )) })
  ] });
}
const Pa = [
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
], Ba = {
  sm: "h-8 px-2.5 text-xs rounded-lg",
  md: "h-9 px-3 text-[13px] rounded-[9px]",
  lg: "h-[42px] px-3.5 text-sm rounded-[11px]"
};
function ni({
  label: t,
  value: s,
  defaultValue: n = "#4F46E5",
  onChange: a,
  swatches: i = Pa,
  showInput: o = !0,
  size: d,
  disabled: l = !1,
  hint: u,
  error: f,
  className: p
}) {
  const m = ae(), b = d ?? m.size, v = Me(), [w, h] = C(n), g = (s ?? w).toUpperCase(), [x, y] = C(g), [D, N] = C(!1), z = W(null), E = W(null);
  se(() => {
    y(g);
  }, [g]);
  const T = Ie({
    open: D,
    triggerRef: z,
    floatingRef: E,
    onClose: () => N(!1),
    minWidth: 248,
    estimatedHeight: 240
  }), L = (I) => {
    const k = I.startsWith("#") ? I.toUpperCase() : `#${I.toUpperCase()}`;
    if (!/^#[0-9A-F]{6}$/.test(k)) {
      y(g);
      return;
    }
    s === void 0 && h(k), y(k), a == null || a(k);
  }, A = D ? ge(z.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(rt, { label: t, htmlFor: v, hint: u, error: f, className: p, children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: z,
        id: v,
        type: "button",
        disabled: l,
        onClick: () => N((I) => !I),
        className: c(
          "inline-flex w-full min-w-[144px] items-center justify-between gap-2.5 border bg-surface shadow-tk-inset transition-all",
          Ba[b],
          D ? "border-brand ring-[3px] ring-brand/15" : f ? "border-red-400" : "border-line-strong hover:border-fg-dim",
          l && "cursor-not-allowed opacity-55"
        ),
        children: [
          /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              "span",
              {
                className: "h-4 w-4 shrink-0 rounded-[5px] border border-black/15 shadow-inner dark:border-white/20",
                style: { backgroundColor: g }
              }
            ),
            /* @__PURE__ */ e("span", { className: "font-mono font-semibold tabular-nums text-fg", children: g })
          ] }),
          /* @__PURE__ */ e(ss, { size: 13, className: "text-fg-muted" })
        ]
      }
    ),
    D && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: E,
          "data-theme": A.isDark ? "dark" : "light",
          style: {
            ...A.themeStyle,
            position: "fixed",
            top: T.top,
            left: T.left,
            visibility: T.ready ? "visible" : "hidden"
          },
          className: c(
            A.isDark && "dark",
            "z-[9999] w-[264px] rounded-2xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            T.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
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
                    onChange: (I) => L(I.target.value),
                    className: "h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-6 gap-2", children: i.map((I) => {
              const k = I.toUpperCase(), M = k === g;
              return /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": `选择颜色 ${k}`,
                  onClick: () => L(k),
                  style: { backgroundColor: k },
                  className: c(
                    "relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/15 transition hover:scale-105 dark:border-white/15",
                    M && "ring-2 ring-brand ring-offset-2 ring-offset-elevated"
                  ),
                  children: M && /* @__PURE__ */ e(
                    ke,
                    {
                      size: 13,
                      strokeWidth: 3,
                      className: k === "#FFFFFF" ? "text-slate-900" : "text-white"
                    }
                  )
                },
                k
              );
            }) }),
            o && /* @__PURE__ */ r("div", { className: "mt-3 flex items-center gap-2 border-t border-line pt-3", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: "h-7 w-7 shrink-0 rounded-lg border border-black/15 dark:border-white/15",
                  style: { backgroundColor: g }
                }
              ),
              /* @__PURE__ */ e(
                "input",
                {
                  value: x,
                  onChange: (I) => y(I.target.value),
                  onBlur: () => L(x),
                  onKeyDown: (I) => I.key === "Enter" && L(x),
                  placeholder: "#4F46E5",
                  className: "h-7 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-2 font-mono text-xs font-semibold uppercase text-fg outline-none focus:border-brand"
                }
              )
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
function si({
  label: t,
  value: s,
  defaultValue: n = [],
  onChange: a,
  placeholder: i = "输入标签后按回车添加...",
  maxTags: o,
  allowDuplicates: d = !1,
  disabled: l = !1,
  size: u,
  hint: f,
  error: p,
  className: m
}) {
  const b = ae(), v = u ?? b.size, w = Me(), [h, g] = C(n), [x, y] = C(""), D = s ?? h, N = (T) => {
    s === void 0 && g(T), a == null || a(T);
  }, z = (T) => {
    const L = T.trim();
    if (L) {
      if (!d && D.includes(L)) {
        y("");
        return;
      }
      o && D.length >= o || (N([...D, L]), y(""));
    }
  }, E = (T) => {
    N(D.filter((L, A) => A !== T));
  };
  return /* @__PURE__ */ e(rt, { label: t, htmlFor: w, hint: f, error: p, className: m, children: /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "flex w-full flex-wrap items-center gap-1.5 border bg-surface shadow-tk-inset transition-all",
        v === "sm" ? "min-h-8 rounded-lg px-2 py-1" : v === "lg" ? "min-h-[42px] rounded-[11px] px-3 py-2" : "min-h-9 rounded-[9px] px-2.5 py-1.5",
        p ? "border-red-400 focus-within:border-red-500 focus-within:ring-[3px] focus-within:ring-red-500/18" : "border-line-strong focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15",
        l && "cursor-not-allowed bg-muted/65 opacity-60"
      ),
      children: [
        D.map((T, L) => /* @__PURE__ */ r(
          "span",
          {
            className: "inline-flex items-center gap-1 rounded-md border border-brand-border/80 bg-brand-soft/80 px-2 py-0.5 text-xs font-semibold text-brand-hover dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200",
            children: [
              /* @__PURE__ */ e("span", { children: T }),
              !l && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": `移除 ${T}`,
                  onClick: () => E(L),
                  className: "inline-flex h-3.5 w-3.5 items-center justify-center rounded hover:bg-brand/20",
                  children: /* @__PURE__ */ e(le, { size: 10 })
                }
              )
            ]
          },
          `${T}-${L}`
        )),
        /* @__PURE__ */ e(
          "input",
          {
            id: w,
            disabled: l || o !== void 0 && D.length >= o,
            value: x,
            onChange: (T) => y(T.target.value),
            onKeyDown: (T) => {
              T.key === "Enter" || T.key === "," ? (T.preventDefault(), z(x)) : T.key === "Backspace" && !x && D.length > 0 && E(D.length - 1);
            },
            onBlur: () => x.trim() && z(x),
            placeholder: D.length === 0 ? i : "",
            className: c(
              "min-w-[110px] flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim",
              v === "sm" ? "text-xs" : v === "lg" ? "text-sm" : "text-[13px]"
            )
          }
        )
      ]
    }
  ) });
}
function ai({
  value: t,
  defaultValue: s = 0,
  count: n = 5,
  allowHalf: a = !1,
  readonly: i = !1,
  size: o,
  tooltips: d,
  onChange: l,
  className: u
}) {
  const f = ae(), p = o ?? f.size, [m, b] = C(s), [v, w] = C(null), g = v ?? (t ?? m), x = p === "sm" ? 16 : p === "lg" ? 24 : 20, y = (N) => {
    i || (t === void 0 && b(N), l == null || l(N));
  }, D = d && g > 0 ? d[Math.min(d.length - 1, Math.ceil(g) - 1)] : void 0;
  return /* @__PURE__ */ r("div", { className: c("inline-flex items-center gap-2", u), children: [
    /* @__PURE__ */ e(
      "div",
      {
        role: "radiogroup",
        "aria-label": "评分",
        onMouseLeave: () => w(null),
        className: "inline-flex items-center gap-1",
        children: Array.from({ length: n }, (N, z) => {
          const E = z + 1, T = z + 0.5, L = g >= E, A = !L && a && g >= T;
          return /* @__PURE__ */ r("span", { className: "relative inline-flex", children: [
            a && !i && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `${T} 星`,
                onMouseEnter: () => w(T),
                onClick: () => y(T),
                className: "absolute inset-y-0 left-0 z-10 w-1/2 cursor-pointer"
              }
            ),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                disabled: i,
                "aria-label": `${E} 星`,
                onMouseEnter: () => !i && w(E),
                onClick: () => y(E),
                className: c(
                  "relative inline-flex items-center justify-center transition-transform",
                  !i && "cursor-pointer hover:scale-110"
                ),
                children: [
                  /* @__PURE__ */ e(
                    yr,
                    {
                      size: x,
                      className: c(
                        "transition-colors",
                        L ? "fill-amber-400 text-amber-400" : "fill-transparent text-line-strong dark:text-slate-600"
                      )
                    }
                  ),
                  A && /* @__PURE__ */ e("span", { className: "pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden", children: /* @__PURE__ */ e(yr, { size: x, className: "fill-amber-400 text-amber-400" }) })
                ]
              }
            )
          ] }, z);
        })
      }
    ),
    D && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: D })
  ] });
}
function li({
  length: t = 6,
  value: s,
  defaultValue: n = "",
  onChange: a,
  onComplete: i,
  masked: o = !1,
  error: d = !1,
  disabled: l = !1,
  size: u,
  className: f
}) {
  const p = ae(), m = u ?? p.size, [b, v] = C(n.slice(0, t)), w = W([]), h = (s ?? b).slice(0, t), g = (N) => {
    const z = N.replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    s === void 0 && v(z), a == null || a(z), z.length === t && (i == null || i(z));
  }, x = (N, z) => {
    var L;
    const E = Array.from({ length: t }, (A, I) => h[I] ?? "");
    E[N] = z.slice(-1);
    const T = E.join("");
    g(T), z && N < t - 1 && ((L = w.current[N + 1]) == null || L.focus());
  }, y = (N, z) => {
    var E, T, L;
    z.key === "Backspace" && !h[N] && N > 0 ? (E = w.current[N - 1]) == null || E.focus() : z.key === "ArrowLeft" && N > 0 ? (T = w.current[N - 1]) == null || T.focus() : z.key === "ArrowRight" && N < t - 1 && ((L = w.current[N + 1]) == null || L.focus());
  }, D = (N) => {
    var E;
    N.preventDefault();
    const z = N.clipboardData.getData("text").replace(/[^a-zA-Z0-9]/g, "").slice(0, t);
    z && (g(z), (E = w.current[Math.min(t - 1, z.length)]) == null || E.focus());
  };
  return /* @__PURE__ */ e("div", { className: c("inline-flex items-center gap-2", d && "animate-tk-shake", f), children: Array.from({ length: t }, (N, z) => /* @__PURE__ */ e(
    "input",
    {
      ref: (E) => {
        w.current[z] = E;
      },
      type: o ? "password" : "text",
      inputMode: "numeric",
      maxLength: 1,
      disabled: l,
      value: h[z] ?? "",
      "aria-label": `第 ${z + 1} 位验证码`,
      onChange: (E) => x(z, E.target.value),
      onKeyDown: (E) => y(z, E),
      onPaste: D,
      className: c(
        "border bg-surface text-center font-mono font-bold tabular-nums text-fg shadow-tk-inset outline-none transition-all",
        m === "sm" ? "h-9 w-8 rounded-lg text-sm" : m === "lg" ? "h-12 w-11 rounded-xl text-lg" : "h-11 w-10 rounded-[10px] text-base",
        d ? "border-red-400 focus:border-red-500 focus:ring-[3px] focus:ring-red-500/20" : "border-line-strong focus:border-brand focus:ring-[3px] focus:ring-brand/15",
        l && "cursor-not-allowed opacity-55"
      )
    },
    z
  )) });
}
const Ue = (t) => String(t).padStart(2, "0");
function ct(t) {
  return `${t.getFullYear()}-${Ue(t.getMonth() + 1)}-${Ue(t.getDate())}`;
}
function Le(t) {
  return t ? t.replace(/-/g, "/") : "";
}
function tr(t) {
  const s = t.trim().replace(/[./]/g, "-"), n = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (!n) return null;
  const a = Number(n[1]), i = Number(n[2]), o = Number(n[3]);
  if (a < 1900 || a > 2200 || i < 1 || i > 12 || o < 1 || o > 31) return null;
  const d = new Date(a, i - 1, o);
  return d.getFullYear() !== a || d.getMonth() !== i - 1 || d.getDate() !== o ? null : `${a}-${Ue(i)}-${Ue(o)}`;
}
function Qr(t) {
  if (t) {
    const s = tr(t);
    if (s) {
      const [n, a, i] = s.split("-").map(Number);
      return new Date(n, a - 1, i);
    }
  }
  return /* @__PURE__ */ new Date();
}
const Ra = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"], Fa = {
  neutral: "text-fg-muted",
  brand: "text-brand",
  success: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  danger: "text-red-500 dark:text-red-400",
  info: "text-sky-600 dark:text-sky-400"
};
function Pn({
  value: t,
  rangeStart: s,
  rangeEnd: n,
  hoverDate: a,
  onHoverDate: i,
  onSelect: o,
  monthCursor: d,
  onMonthCursorChange: l,
  minDate: u,
  maxDate: f,
  disabledDate: p,
  dateMeta: m,
  weekStartsOn: b = 1,
  className: v
}) {
  const [w, h] = C(() => Qr(t ?? s)), [g, x] = C("days"), [y, D] = C(null), N = d ?? w, z = (_) => {
    d || h(_), l == null || l(_);
  };
  se(() => {
    const _ = t ?? s;
    _ && !d && h(Qr(_));
  }, [d, s, t]);
  const E = N.getFullYear(), T = N.getMonth(), L = Math.floor(E / 10) * 10 - 1, A = be(() => ct(/* @__PURE__ */ new Date()), []), I = a !== void 0 ? a : y, [k, M] = be(() => s && n ? s <= n ? [s, n] : [n, s] : s && I ? s <= I ? [s, I] : [I, s] : [s ?? null, n ?? null], [I, n, s]), U = b === 1 ? ["一", "二", "三", "四", "五", "六", "日"] : ["日", "一", "二", "三", "四", "五", "六"], B = be(() => {
    const _ = new Date(E, T, 1).getDay(), j = b === 1 ? (_ + 6) % 7 : _, P = new Date(E, T + 1, 0).getDate(), F = new Date(E, T, 0).getDate(), Z = Math.ceil((j + P) / 7) * 7;
    return Array.from({ length: Z }, (K, q) => {
      const te = q - j + 1;
      if (te <= 0) {
        const ie = new Date(E, T - 1, F + te);
        return { iso: ct(ie), day: ie.getDate(), outside: !0 };
      }
      if (te > P) {
        const ie = new Date(E, T + 1, te - P);
        return { iso: ct(ie), day: ie.getDate(), outside: !0 };
      }
      const de = new Date(E, T, te);
      return { iso: ct(de), day: te, outside: !1 };
    });
  }, [T, b, E]), H = (_) => !!(u && _ < u || f && _ > f || p != null && p(_));
  return /* @__PURE__ */ r("div", { className: c("w-[280px] select-none", v), children: [
    /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center justify-between gap-1", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-0.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": g === "years" ? "前十年" : "上一年",
            onClick: () => z(new Date(E - (g === "years" ? 10 : 1), T, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(un, { size: 14 })
          }
        ),
        g === "days" && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "上个月",
            onClick: () => z(new Date(E, T - 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(Dr, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => x((_) => _ === "years" ? "days" : "years"),
            className: c(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              g === "years" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: g === "years" ? `${L + 1} – ${L + 10}` : `${E}年`
          }
        ),
        g !== "years" && /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: () => x((_) => _ === "months" ? "days" : "months"),
            className: c(
              "rounded-md px-2 py-1 text-[13px] font-semibold transition hover:bg-muted",
              g === "months" ? "bg-brand-soft text-brand" : "text-fg"
            ),
            children: [
              T + 1,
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
            onClick: () => z(new Date(E, T + 1, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(qe, { size: 14 })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": g === "years" ? "后十年" : "下一年",
            onClick: () => z(new Date(E + (g === "years" ? 10 : 1), T, 1)),
            className: "inline-flex h-7 w-7 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
            children: /* @__PURE__ */ e(mn, { size: 14 })
          }
        )
      ] })
    ] }),
    g === "years" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: Array.from({ length: 12 }, (_, j) => {
      const P = L + j;
      return /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => {
            z(new Date(P, T, 1)), x("months");
          },
          className: c(
            "h-9 rounded-lg text-xs font-semibold tabular-nums transition",
            P === E ? "bg-brand text-brand-foreground shadow-tk-xs" : j === 0 || j === 11 ? "text-fg-dim hover:bg-muted hover:text-fg" : "text-fg-secondary hover:bg-muted hover:text-fg"
          ),
          children: [
            P,
            "年"
          ]
        },
        P
      );
    }) }, `years-${L}`),
    g === "months" && /* @__PURE__ */ e("div", { className: "grid grid-cols-3 gap-1.5 py-1 animate-tk-panel-zoom", children: Ra.map((_, j) => /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        onClick: () => {
          z(new Date(E, j, 1)), x("days");
        },
        className: c(
          "h-9 rounded-lg text-xs font-semibold transition",
          j === T ? "bg-brand text-brand-foreground shadow-tk-xs" : "text-fg-secondary hover:bg-muted hover:text-fg"
        ),
        children: _
      },
      _
    )) }, `months-${E}`),
    g === "days" && /* @__PURE__ */ r(oe, { children: [
      /* @__PURE__ */ e("div", { className: "mb-1 grid grid-cols-7 text-center", children: U.map((_) => /* @__PURE__ */ e("span", { className: "py-1 text-[11px] font-semibold text-fg-dim", children: _ }, _)) }),
      /* @__PURE__ */ e(
        "div",
        {
          role: "grid",
          className: "grid grid-cols-7 gap-y-0.5 animate-tk-panel-zoom",
          onMouseLeave: () => {
            D(null), i == null || i(null);
          },
          children: B.map(({ iso: _, day: j, outside: P }) => {
            const F = H(_), Z = t === _, K = k === _, q = M === _, te = Z || K || q, de = !!(k && M && _ > k && _ < M), ie = _ === A, ce = m == null ? void 0 : m(_);
            return /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "gridcell",
                "aria-label": _,
                "aria-selected": te,
                disabled: F,
                title: ce == null ? void 0 : ce.tooltip,
                onMouseEnter: () => {
                  F || (D(_), i == null || i(_));
                },
                onClick: () => !F && o(_),
                className: c(
                  "relative flex h-9 w-full flex-col items-center justify-center text-xs font-medium tabular-nums transition-all duration-150 active:scale-90",
                  de && "bg-brand-soft/75 text-brand-hover dark:bg-brand/20 dark:text-indigo-200",
                  K && M && k !== M && "rounded-l-lg",
                  q && k && k !== M && "rounded-r-lg",
                  !de && !K && !q && "rounded-lg",
                  te ? "bg-brand text-brand-foreground font-semibold shadow-tk-xs hover:bg-brand-hover rounded-lg z-10" : P ? "text-fg-dim/60 hover:bg-muted/70" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  ie && !te && "ring-1 ring-inset ring-brand/60 font-semibold text-brand",
                  F && "pointer-events-none opacity-30 line-through"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "leading-none", children: j }),
                  (ce == null ? void 0 : ce.badge) && /* @__PURE__ */ e(
                    "span",
                    {
                      className: c(
                        "mt-0.5 text-[9px] font-bold leading-none",
                        te ? "text-brand-foreground/85" : Fa[ce.tone ?? "neutral"]
                      ),
                      children: ce.badge
                    }
                  )
                ]
              },
              _
            );
          })
        },
        `days-${E}-${T}`
      )
    ] })
  ] });
}
const Mr = {
  sm: "h-8 px-2.5 text-xs gap-1.5 rounded-lg shadow-tk-inset",
  md: "h-9 px-3 text-[13px] gap-2 rounded-[9px] shadow-tk-inset",
  lg: "h-[42px] px-3.5 text-sm gap-2 rounded-[11px] shadow-tk-inset"
};
function ii({
  label: t,
  value: s,
  defaultValue: n = null,
  onChange: a,
  placeholder: i = "YYYY/MM/DD",
  size: o,
  clearable: d = !0,
  disabled: l = !1,
  hint: u,
  error: f,
  minDate: p,
  maxDate: m,
  disabledDate: b,
  dateMeta: v,
  weekStartsOn: w = 1,
  className: h
}) {
  const g = ae(), x = o ?? g.size, D = `tk-date-${Me()}`, [N, z] = C(n), E = s === void 0 ? N : s, [T, L] = C(() => Le(E)), [A, I] = C(!1), k = W(null), M = W(null);
  se(() => {
    L(Le(E));
  }, [E]);
  const U = Ie({
    open: A,
    triggerRef: k,
    floatingRef: M,
    onClose: () => I(!1),
    estimatedHeight: 350,
    minWidth: 304
  }), B = (j) => {
    s === void 0 && z(j), a == null || a(j), L(Le(j));
  }, H = () => {
    if (!T.trim()) {
      B(null);
      return;
    }
    const j = tr(T);
    j && !(p && j < p) && !(m && j > m) && !(b != null && b(j)) ? B(j) : L(Le(E));
  }, _ = A ? ge(k.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(rt, { label: t, htmlFor: D, hint: u, error: f, className: h, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: k,
        className: c(
          "flex w-full min-w-[170px] items-center border bg-surface text-fg transition-all duration-150",
          A ? "border-brand ring-2 ring-brand/20" : f ? "border-red-400 dark:border-red-500/70" : "border-line-strong hover:border-fg-dim",
          l && "cursor-not-allowed bg-subtle opacity-55",
          Mr[x]
        ),
        children: [
          /* @__PURE__ */ e(fn, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: D,
              type: "text",
              disabled: l,
              value: T,
              placeholder: i,
              onFocus: () => !l && I(!0),
              onClick: () => !l && I(!0),
              onChange: (j) => L(j.target.value),
              onBlur: H,
              onKeyDown: (j) => {
                j.key === "Enter" && (j.preventDefault(), H(), I(!1));
              },
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums text-inherit outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          d && E && !l && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": "清除日期",
              onClick: (j) => {
                j.stopPropagation(), B(null);
              },
              className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg",
              children: /* @__PURE__ */ e(le, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": "展开日历",
              disabled: l,
              onClick: () => !l && I((j) => !j),
              className: "inline-flex shrink-0 items-center justify-center text-fg-muted",
              children: /* @__PURE__ */ e(Ke, { size: 14, className: c("transition-transform duration-200", A && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    A && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: M,
          "data-theme": _.isDark ? "dark" : "light",
          style: {
            ..._.themeStyle,
            position: "fixed",
            top: U.top,
            left: U.left,
            visibility: U.ready ? "visible" : "hidden"
          },
          className: c(
            _.isDark && "dark",
            "z-[9999] rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            U.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: [
            /* @__PURE__ */ e(
              Pn,
              {
                value: E,
                onSelect: (j) => {
                  B(j), I(!1);
                },
                minDate: p,
                maxDate: m,
                disabledDate: b,
                dateMeta: v,
                weekStartsOn: w
              }
            ),
            /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2.5", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    B(ct(/* @__PURE__ */ new Date())), I(!1);
                  },
                  className: "rounded-md px-2 py-1 text-xs font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                  children: "今天"
                }
              ),
              E && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    B(null), I(!1);
                  },
                  className: "rounded-md px-2 py-1 text-xs font-medium text-fg-muted transition hover:bg-muted hover:text-fg",
                  children: "清除"
                }
              )
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
function Oa() {
  const t = /* @__PURE__ */ new Date(), s = ct(t), n = (o) => {
    const d = new Date(t);
    return d.setDate(d.getDate() + o), ct(d);
  }, a = `${t.getFullYear()}-${Ue(t.getMonth() + 1)}-01`, i = ct(new Date(t.getFullYear(), t.getMonth() + 1, 0));
  return [
    { label: "今天", value: [s, s] },
    { label: "近 7 天", value: [n(-6), s] },
    { label: "近 30 天", value: [n(-29), s] },
    { label: "本月", value: [a, i] }
  ];
}
function oi({
  label: t,
  value: s,
  defaultValue: n = [null, null],
  onChange: a,
  startPlaceholder: i = "开始日期",
  endPlaceholder: o = "结束日期",
  size: d,
  clearable: l = !0,
  disabled: u = !1,
  hint: f,
  error: p,
  minDate: m,
  maxDate: b,
  disabledDate: v,
  dateMeta: w,
  presets: h,
  weekStartsOn: g = 1,
  className: x
}) {
  const y = ae(), D = d ?? y.size, z = `tk-range-start-${Me()}`, [E, T] = C(n), L = s ?? E, [A, I] = C(() => Le(L[0])), [k, M] = C(() => Le(L[1])), [U, B] = C(null), [H, _] = C(null), [j, P] = C(!1), F = W(null), Z = W(null), K = be(() => h ?? Oa(), [h]);
  se(() => {
    I(Le(L[0])), M(Le(L[1]));
  }, [L]);
  const q = Ie({
    open: j,
    triggerRef: F,
    floatingRef: Z,
    onClose: () => {
      B(null), _(null), P(!1);
    },
    estimatedHeight: 360,
    minWidth: 410
  }), te = (Y) => {
    s === void 0 && T(Y), a == null || a(Y), I(Le(Y[0])), M(Le(Y[1]));
  }, de = () => {
    const Y = A.trim() ? tr(A) : null, ye = k.trim() ? tr(k) : null;
    if (A.trim() && !Y) {
      I(Le(L[0]));
      return;
    }
    if (k.trim() && !ye) {
      M(Le(L[1]));
      return;
    }
    te(Y && ye ? Y <= ye ? [Y, ye] : [ye, Y] : [Y, ye]);
  }, ie = (Y) => {
    if (!U) {
      B(Y);
      return;
    }
    const ye = U <= Y ? [U, Y] : [Y, U];
    B(null), _(null), te(ye), P(!1);
  }, ce = !!(L[0] || L[1]), Se = j ? ge(F.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(rt, { label: t, htmlFor: z, hint: f, error: p, className: x, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: F,
        className: c(
          "flex w-full min-w-[260px] items-center border bg-surface text-fg transition-all duration-150",
          j ? "border-brand ring-2 ring-brand/20" : p ? "border-red-400 dark:border-red-500/70" : "border-line-strong hover:border-fg-dim",
          u && "cursor-not-allowed bg-subtle opacity-55",
          Mr[D]
        ),
        children: [
          /* @__PURE__ */ e(fn, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: z,
              type: "text",
              disabled: u,
              value: A,
              placeholder: i,
              onFocus: () => !u && P(!0),
              onClick: () => !u && P(!0),
              onChange: (Y) => I(Y.target.value),
              onBlur: de,
              onKeyDown: (Y) => Y.key === "Enter" && de(),
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ e(as, { size: 12, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              "aria-label": "结束日期",
              disabled: u,
              value: k,
              placeholder: o,
              onFocus: () => !u && P(!0),
              onClick: () => !u && P(!0),
              onChange: (Y) => M(Y.target.value),
              onBlur: de,
              onKeyDown: (Y) => Y.key === "Enter" && de(),
              className: "h-full w-full min-w-0 flex-1 bg-transparent text-center font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          l && ce && !u && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": "清除日期范围",
              onClick: (Y) => {
                Y.stopPropagation(), B(null), te([null, null]);
              },
              className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg",
              children: /* @__PURE__ */ e(le, { size: 13 })
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": "展开日期范围日历",
              disabled: u,
              onClick: () => !u && P((Y) => !Y),
              className: "inline-flex shrink-0 items-center justify-center text-fg-muted",
              children: /* @__PURE__ */ e(Ke, { size: 14, className: c("transition-transform duration-200", j && "rotate-180 text-brand") })
            }
          )
        ]
      }
    ),
    j && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: Z,
          "data-theme": Se.isDark ? "dark" : "light",
          style: {
            ...Se.themeStyle,
            position: "fixed",
            top: q.top,
            left: q.left,
            visibility: q.ready ? "visible" : "hidden"
          },
          className: c(
            Se.isDark && "dark",
            "z-[9999] flex flex-col overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md sm:flex-row",
            q.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: [
            K.length > 0 && /* @__PURE__ */ r("div", { className: "flex flex-row gap-1 border-b border-line bg-subtle p-2 sm:w-28 sm:flex-col sm:border-b-0 sm:border-r", children: [
              /* @__PURE__ */ e("span", { className: "hidden px-2 py-1 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim sm:block", children: "快捷区间" }),
              K.map((Y) => /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    B(null), te(Y.value), P(!1);
                  },
                  className: "rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-fg-secondary transition hover:bg-muted hover:text-fg",
                  children: Y.label
                },
                Y.label
              ))
            ] }),
            /* @__PURE__ */ r("div", { className: "p-3", children: [
              /* @__PURE__ */ e(
                Pn,
                {
                  rangeStart: U ?? L[0],
                  rangeEnd: U ? null : L[1],
                  hoverDate: U ? H : null,
                  onHoverDate: _,
                  onSelect: ie,
                  minDate: m,
                  maxDate: b,
                  disabledDate: v,
                  dateMeta: w,
                  weekStartsOn: g
                }
              ),
              /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center justify-between border-t border-line pt-2 text-[11px] text-fg-muted", children: [
                /* @__PURE__ */ e("span", { children: U ? `已选开始：${Le(U)}，请选择结束日期` : "点选或直接输入起止日期" }),
                ce && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      B(null), te([null, null]);
                    },
                    className: "font-semibold text-brand hover:underline",
                    children: "重置"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
function di({
  label: t,
  value: s,
  defaultValue: n = null,
  onChange: a,
  minuteStep: i = 5,
  size: o,
  clearable: d = !0,
  disabled: l = !1,
  hint: u,
  error: f,
  placeholder: p = "HH:mm",
  className: m
}) {
  const b = ae(), v = o ?? b.size, h = `tk-time-${Me()}`, [g, x] = C(n), y = s === void 0 ? g : s, [D, N] = C(y ?? ""), [z, E] = C(!1), T = W(null), L = W(null), A = W(null), I = W(null);
  se(() => {
    N(y ?? "");
  }, [y]);
  const k = Ie({
    open: z,
    triggerRef: T,
    floatingRef: L,
    onClose: () => E(!1),
    matchWidth: !0,
    estimatedHeight: 280,
    minWidth: 224
  });
  se(() => {
    if (!z) return;
    const F = window.requestAnimationFrame(() => {
      var Z, K, q, te;
      (K = (Z = A.current) == null ? void 0 : Z.querySelector('[data-selected="true"]')) == null || K.scrollIntoView({ block: "center" }), (te = (q = I.current) == null ? void 0 : q.querySelector('[data-selected="true"]')) == null || te.scrollIntoView({ block: "center" });
    });
    return () => window.cancelAnimationFrame(F);
  }, [z]);
  const [M, U] = (y ?? "09:00").split(":"), B = be(() => Array.from({ length: 24 }, (F, Z) => Ue(Z)), []), H = be(
    () => Array.from({ length: Math.ceil(60 / i) }, (F, Z) => Ue(Z * i)).filter((F) => Number(F) < 60),
    [i]
  ), _ = (F) => {
    s === void 0 && x(F), a == null || a(F), N(F ?? "");
  }, j = () => {
    const F = D.trim();
    if (!F) {
      _(null);
      return;
    }
    const Z = /^(\d{1,2}):(\d{1,2})$/.exec(F);
    if (Z) {
      const K = Number(Z[1]), q = Number(Z[2]);
      if (K >= 0 && K <= 23 && q >= 0 && q <= 59) {
        _(`${Ue(K)}:${Ue(q)}`);
        return;
      }
    }
    N(y ?? "");
  }, P = z ? ge(T.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(rt, { label: t, htmlFor: h, hint: u, error: f, className: m, children: [
    /* @__PURE__ */ r(
      "div",
      {
        ref: T,
        className: c(
          "flex w-full min-w-[140px] items-center border bg-surface text-fg transition-all duration-150",
          z ? "border-brand ring-2 ring-brand/20" : f ? "border-red-400" : "border-line-strong hover:border-fg-dim",
          l && "cursor-not-allowed bg-subtle opacity-55",
          Mr[v]
        ),
        children: [
          /* @__PURE__ */ e(Cr, { size: 15, className: "shrink-0 text-fg-dim", "aria-hidden": "true" }),
          /* @__PURE__ */ e(
            "input",
            {
              id: h,
              type: "text",
              disabled: l,
              value: D,
              placeholder: p,
              onFocus: () => !l && E(!0),
              onClick: () => !l && E(!0),
              onChange: (F) => N(F.target.value),
              onBlur: j,
              onKeyDown: (F) => F.key === "Enter" && (j(), E(!1)),
              className: "h-full w-full min-w-0 flex-1 bg-transparent font-medium tabular-nums outline-none placeholder:font-normal placeholder:text-fg-dim"
            }
          ),
          d && y && !l && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              tabIndex: -1,
              "aria-label": "清除时间",
              onClick: (F) => {
                F.stopPropagation(), _(null);
              },
              className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-muted hover:text-fg",
              children: /* @__PURE__ */ e(le, { size: 13 })
            }
          )
        ]
      }
    ),
    z && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: L,
          "data-theme": P.isDark ? "dark" : "light",
          style: {
            ...P.themeStyle,
            position: "fixed",
            top: k.top,
            left: k.left,
            width: k.width ? Math.max(224, Math.min(k.width, 340)) : 240,
            visibility: k.ready ? "visible" : "hidden"
          },
          className: c(
            P.isDark && "dark",
            "z-[9999] overflow-hidden rounded-xl border border-line bg-elevated text-fg shadow-tk-md dark:shadow-tk-dark-md",
            k.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: [
            /* @__PURE__ */ r("div", { className: "grid grid-cols-2 divide-x divide-line border-b border-line bg-subtle/75 text-center text-[11px] font-bold tracking-wider text-fg-dim", children: [
              /* @__PURE__ */ e("div", { className: "py-1.5", children: "时 (H)" }),
              /* @__PURE__ */ e("div", { className: "py-1.5", children: "分 (M)" })
            ] }),
            /* @__PURE__ */ r("div", { className: "grid grid-cols-2 divide-x divide-line", children: [
              /* @__PURE__ */ e("div", { ref: A, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: B.map((F) => {
                const Z = F === M && !!y;
                return /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "data-selected": Z || void 0,
                    onClick: () => _(`${F}:${U ?? "00"}`),
                    className: c(
                      "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                      Z ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                    ),
                    children: F
                  },
                  F
                );
              }) }),
              /* @__PURE__ */ e("div", { ref: I, className: "h-[204px] overflow-y-auto p-1.5 tk-scrollbar", children: H.map((F) => {
                const Z = F === U && !!y;
                return /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "data-selected": Z || void 0,
                    onClick: () => {
                      _(`${M ?? "09"}:${F}`), E(!1);
                    },
                    className: c(
                      "mb-0.5 flex h-8 w-full items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-all duration-150 active:scale-95",
                      Z ? "bg-brand font-semibold text-brand-foreground shadow-tk-brand" : "text-fg-secondary hover:bg-muted hover:text-fg"
                    ),
                    children: F
                  },
                  F
                );
              }) })
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between border-t border-line bg-subtle/40 px-3 py-2", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    const F = /* @__PURE__ */ new Date();
                    _(`${Ue(F.getHours())}:${Ue(F.getMinutes())}`), E(!1);
                  },
                  className: "text-xs font-semibold text-brand hover:underline",
                  children: "此刻"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => E(!1),
                  className: "rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-brand-foreground hover:bg-brand-hover",
                  children: "确定"
                }
              )
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
const Jr = {
  medium: 600,
  expanded: 840
};
function Ua(t) {
  return t < Jr.medium ? "compact" : t < Jr.expanded ? "medium" : "expanded";
}
function Bn(t, s) {
  const n = s ?? Ua(t);
  return {
    width: t,
    widthClass: n,
    isCompact: n === "compact",
    isMedium: n === "medium",
    isExpanded: n === "expanded"
  };
}
function lr() {
  const { viewportOverride: t } = ae(), [s, n] = C(
    () => typeof window < "u" ? window.innerWidth : 1280
  );
  return se(() => {
    if (typeof window > "u") return;
    let a = 0;
    const i = () => {
      cancelAnimationFrame(a), a = requestAnimationFrame(() => n(window.innerWidth));
    };
    return n(window.innerWidth), window.addEventListener("resize", i, { passive: !0 }), () => {
      cancelAnimationFrame(a), window.removeEventListener("resize", i);
    };
  }, []), Bn(s, t);
}
function Ka(t, s = !0) {
  const { viewportOverride: n } = ae(), [a, i] = C(
    () => typeof window < "u" && s ? window.innerWidth : 1280
  );
  return se(() => {
    const o = t.current;
    if (!o || typeof ResizeObserver > "u") return;
    (() => {
      const u = Math.round(o.getBoundingClientRect().width);
      u > 0 && i(u);
    })();
    const l = new ResizeObserver((u) => {
      for (const f of u) {
        const p = Math.round(f.contentRect.width);
        p > 0 && i(p);
      }
    });
    return l.observe(o), () => l.disconnect();
  }, [t]), Bn(a, n);
}
const Ha = {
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
}, Wa = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between"
};
function Ga({
  page: t,
  pageCount: s,
  onPageChange: n,
  variant: a = "pages",
  size: i,
  showTotal: o = !1,
  total: d,
  totalRender: l,
  pageSize: u,
  pageSizeOptions: f,
  onPageSizeChange: p,
  showQuickJumper: m = !1,
  showFirstLast: b = !1,
  disabled: v = !1,
  align: w = "between",
  className: h
}) {
  const g = Math.max(1, s), x = Math.min(Math.max(1, t), g), [y, D] = C(String(x)), N = W(x), [z, E] = C("up"), T = W({}), [L, A] = C({
    left: 0,
    width: 0,
    ready: !1
  });
  se(() => {
    D(String(x)), x !== N.current && (E(x > N.current ? "up" : "down"), N.current = x);
  }, [x]);
  const I = [x - 1, x, x + 1].filter((K) => K > 1 && K < g), k = g <= 7 ? Array.from({ length: g }, (K, q) => q + 1) : [
    1,
    ...x > 3 ? ["left"] : [],
    ...I,
    ...x < g - 2 ? ["right"] : [],
    g
  ], M = () => {
    if (v) return;
    const K = Number.parseInt(y, 10);
    if (Number.isNaN(K)) {
      D(String(x));
      return;
    }
    const q = Math.min(g, Math.max(1, K));
    D(String(q)), q !== x && n(q);
  }, U = ae(), { isCompact: B } = lr(), H = B && (a === "pages" || a === "pills") ? "simple" : a, _ = i ?? U.size, j = Ha[_], P = H === "pills", F = d && u ? Math.min(d, (x - 1) * u + 1) : 0, Z = d && u ? Math.min(d, x * u) : 0;
  return Ht(() => {
    if (H === "simple" || H === "compact") return;
    const K = T.current[x];
    if (!K) {
      A((q) => q.ready ? { ...q, ready: !1 } : q);
      return;
    }
    A({ left: K.offsetLeft, width: K.offsetWidth, ready: !0 });
  }, [x, g, _, H]), /* @__PURE__ */ r(
    "nav",
    {
      "aria-label": "分页导航",
      className: c(
        "flex flex-wrap items-center gap-3",
        Wa[w],
        v && "pointer-events-none opacity-55",
        h
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
          o && d !== void 0 && /* @__PURE__ */ e("span", { className: c("mr-1.5 font-medium tabular-nums text-fg-muted", j.text), children: l ? l(d, [F, Z]) : /* @__PURE__ */ r(oe, { children: [
            "共 ",
            /* @__PURE__ */ e("strong", { className: "font-mono font-semibold text-fg", children: d }),
            " 条"
          ] }) }),
          b && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: v || x <= 1,
              onClick: () => n(1),
              "aria-label": "第一页",
              className: c(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                j.item,
                P && "rounded-full"
              ),
              children: /* @__PURE__ */ e(un, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: v || x <= 1,
              onClick: () => n(x - 1),
              "aria-label": "上一页",
              className: c(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                H === "compact" ? j.item : j.btn,
                P && "rounded-full"
              ),
              children: [
                /* @__PURE__ */ e(Dr, { size: 14, className: "transition-transform duration-150 group-hover:-translate-x-0.5" }),
                H !== "compact" && /* @__PURE__ */ e("span", { children: "上一页" })
              ]
            }
          ),
          H === "simple" || H === "compact" ? /* @__PURE__ */ r(
            "span",
            {
              className: c(
                "inline-flex items-center gap-1.5 overflow-hidden px-2 font-mono font-semibold tabular-nums text-fg-secondary",
                j.text
              ),
              children: [
                /* @__PURE__ */ e(
                  "strong",
                  {
                    className: c(
                      "inline-block text-fg",
                      z === "up" ? "animate-tk-num-up" : "animate-tk-num-down"
                    ),
                    children: x
                  },
                  x
                ),
                /* @__PURE__ */ e("span", { className: "text-fg-dim", children: "/" }),
                /* @__PURE__ */ e("span", { children: g })
              ]
            }
          ) : /* @__PURE__ */ r("div", { className: "relative flex items-center gap-1", children: [
            L.ready && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                style: { transform: `translateX(${L.left}px)`, width: L.width },
                className: c(
                  "pointer-events-none absolute inset-y-0 left-0 bg-brand shadow-tk-brand transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.35,0.64,1)]",
                  P ? "rounded-full" : _ === "sm" ? "rounded-lg" : _ === "lg" ? "rounded-[11px]" : "rounded-[9px]"
                )
              }
            ),
            k.map(
              (K) => typeof K == "number" ? /* @__PURE__ */ e(
                "button",
                {
                  ref: (q) => {
                    T.current[K] = q;
                  },
                  type: "button",
                  disabled: v,
                  "aria-current": K === x ? "page" : void 0,
                  onClick: () => n(K),
                  className: c(
                    "relative z-10 inline-flex items-center justify-center border font-mono font-semibold tabular-nums transition-colors duration-150 active:scale-95",
                    j.item,
                    P && "rounded-full",
                    K === x ? L.ready ? "border-transparent bg-transparent text-brand-foreground" : "border-brand bg-brand text-brand-foreground shadow-tk-brand" : "border-transparent bg-transparent text-fg-secondary hover:border-line hover:bg-subtle/80 hover:text-fg"
                  ),
                  children: K
                },
                K
              ) : /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  disabled: v,
                  onClick: () => n(
                    K === "left" ? Math.max(1, x - 5) : Math.min(g, x + 5)
                  ),
                  title: K === "left" ? "向前 5 页" : "向后 5 页",
                  className: c(
                    "relative z-10 inline-flex items-center justify-center text-fg-dim transition-all duration-150 hover:scale-110 hover:text-brand",
                    j.item
                  ),
                  children: "···"
                },
                K
              )
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: v || x >= g,
              onClick: () => n(x + 1),
              "aria-label": "下一页",
              className: c(
                "group inline-flex items-center justify-center gap-1 border border-line bg-surface font-medium text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100",
                H === "compact" ? j.item : j.btn,
                P && "rounded-full"
              ),
              children: [
                H !== "compact" && /* @__PURE__ */ e("span", { children: "下一页" }),
                /* @__PURE__ */ e(qe, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
              ]
            }
          ),
          b && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              disabled: v || x >= g,
              onClick: () => n(g),
              "aria-label": "最后一页",
              className: c(
                "group inline-flex items-center justify-center border border-line bg-surface text-fg-secondary shadow-tk-xs transition-all duration-150 hover:border-line-strong hover:bg-subtle hover:text-fg active:scale-95 disabled:opacity-40 disabled:active:scale-100",
                j.item,
                P && "rounded-full"
              ),
              children: /* @__PURE__ */ e(mn, { size: 14, className: "transition-transform duration-150 group-hover:translate-x-0.5" })
            }
          )
        ] }),
        !B && (m || f && f.length > 0 && p) && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2.5", children: [
          f && f.length > 0 && p && /* @__PURE__ */ r("label", { className: c("inline-flex items-center gap-1.5 text-fg-muted", j.text), children: [
            /* @__PURE__ */ e("span", { children: "每页" }),
            /* @__PURE__ */ e(
              "select",
              {
                disabled: v,
                value: u ?? f[0],
                onChange: (K) => p(Number(K.target.value)),
                className: c(
                  "border border-line-strong bg-surface px-2 font-mono font-medium text-fg outline-none transition focus:border-brand",
                  j.btn
                ),
                children: f.map((K) => /* @__PURE__ */ r("option", { value: K, children: [
                  K,
                  " 条"
                ] }, K))
              }
            )
          ] }),
          m && /* @__PURE__ */ r("div", { className: c("inline-flex items-center gap-1.5 text-fg-muted", j.text), children: [
            /* @__PURE__ */ e("span", { children: "跳至" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "number",
                disabled: v,
                min: 1,
                max: g,
                value: y,
                "aria-label": "跳转到页码",
                onChange: (K) => D(K.target.value),
                onKeyDown: (K) => {
                  K.key === "Enter" && M();
                },
                className: c(
                  "border border-line-strong bg-surface px-1.5 text-center font-mono font-semibold tabular-nums text-fg outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  j.input
                )
              }
            ),
            /* @__PURE__ */ e("span", { children: "页" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: v,
                onClick: M,
                className: c(
                  "inline-flex items-center justify-center border border-line bg-subtle font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-soft dark:hover:bg-brand/15",
                  j.btn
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
const Ya = {
  compact: { th: "h-9 py-1.5 px-3", td: "py-2 px-3" },
  default: { th: "h-10 py-2 px-3.5", td: "py-3 px-3.5" },
  comfortable: { th: "h-11 py-2.5 px-4", td: "py-4 px-4" }
}, Za = {
  sm: "h-8 rounded-lg text-xs",
  md: "h-9 rounded-[9px] text-[13px]",
  lg: "h-[42px] rounded-[11px] text-sm"
};
function qa(t, s) {
  const n = s.trim();
  if (!n) return t;
  const i = t.toLowerCase().indexOf(n.toLowerCase());
  return i === -1 ? t : /* @__PURE__ */ r(oe, { children: [
    t.slice(0, i),
    /* @__PURE__ */ e("mark", { className: "rounded bg-brand/15 px-0.5 font-semibold text-brand dark:bg-brand/30 dark:text-indigo-200", children: t.slice(i, i + n.length) }),
    t.slice(i + n.length)
  ] });
}
function en(t) {
  const s = String(t ?? "");
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function ci({
  columns: t,
  data: s,
  rowKey: n,
  size: a,
  loading: i = !1,
  searchable: o = !0,
  searchPlaceholder: d = "搜索当前表格...",
  highlightSearch: l = !0,
  columnSettings: u = !1,
  densitySwitch: f = !1,
  density: p,
  onDensityChange: m,
  resizable: b = !1,
  exportable: v = !1,
  onExport: w,
  fullscreenable: h = !1,
  onRefresh: g,
  showIndex: x = !1,
  indexHeader: y = "#",
  striped: D = !1,
  bordered: N = !1,
  stickyHeader: z = !1,
  toolbar: E,
  batchActions: T,
  empty: L,
  rowSelection: A,
  pagination: I,
  actions: k,
  actionsHeader: M = "操作",
  actionsWidth: U = 156,
  stickyActions: B = !1,
  expandable: H,
  summary: _,
  onCellEdit: j,
  onRowClick: P,
  onRowDoubleClick: F,
  rowClassName: Z,
  className: K
}) {
  var Fr;
  const q = ae(), te = a ?? q.size, [de, ie] = C(""), [ce, Se] = C(null), [Y, ye] = C("asc"), [Re, De] = C("default"), [He, Te] = C(
    () => t.filter((S) => S.defaultHidden).map((S) => S.key)
  ), [mt, Ve] = C(() => t.map((S) => S.key)), [Ae, Xe] = C({}), [Qe, Fe] = C(null), [nt, ft] = C(
    () => (H == null ? void 0 : H.defaultExpandedRowKeys) ?? []
  ), [ze, Oe] = C({}), [pe, R] = C(null), he = W({}), we = W(null), _e = W(null), [We, It] = C([]), [ht, Je] = C(1), [gt, Tt] = C((I == null ? void 0 : I.pageSize) ?? 10), [st, at] = C(!1), [je, Lt] = C(!1), [Ee, lt] = C(null);
  se(() => {
    Ve((S) => {
      const O = S.filter((G) => t.some((Q) => Q.key === G)), ne = t.map((G) => G.key).filter((G) => !O.includes(G));
      return ne.length === 0 && O.length === S.length ? S : [...O, ...ne];
    });
  }, [t]), se(() => {
    if (!je) return;
    const S = (O) => {
      O.key === "Escape" && Lt(!1);
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, [je]);
  const vt = W(null), Mt = W(null), Yt = W(null), yt = Ie({
    open: st,
    triggerRef: Mt,
    floatingRef: Yt,
    onClose: () => at(!1),
    align: "end",
    minWidth: 224,
    estimatedHeight: 280
  });
  we.current = pe ? he.current[pe] ?? null : null;
  const Ge = Ie({
    open: !!pe,
    triggerRef: we,
    floatingRef: _e,
    onClose: () => R(null),
    align: "start",
    minWidth: 180,
    estimatedHeight: 220
  }), wt = p ?? Re, Zt = (S) => {
    p === void 0 && De(S), m == null || m(S);
  }, $ = be(() => {
    const S = new Map(t.map((O) => [O.key, O]));
    return mt.map((O) => S.get(O)).filter((O) => !!O);
  }, [mt, t]), ee = be(
    () => $.filter((S) => !He.includes(S.key)),
    [$, He]
  ), fe = !!A, Ne = (typeof A == "object" ? A.selectedRowKeys : void 0) ?? We, it = (S, O) => (n == null ? void 0 : n(S, O)) ?? S.id ?? O, Nt = (S, O) => O.accessor ? O.accessor(S) : S[O.key], or = be(() => {
    var O;
    const S = [];
    for (const [ne, G] of Object.entries(ze)) {
      if (!G || G.length === 0) continue;
      const Q = t.find((re) => re.key === ne);
      if (Q)
        for (const re of G) {
          const ve = (O = Q.filters) == null ? void 0 : O.find((ue) => ue.value === re);
          S.push({
            colKey: ne,
            colLabel: Q.header,
            value: re,
            valueLabel: (ve == null ? void 0 : ve.label) ?? re
          });
        }
    }
    return S;
  }, [ze, t]), At = be(() => {
    const S = de.trim().toLowerCase();
    let O = s.map((Q, re) => ({ row: Q, index: re }));
    S && (O = O.filter(
      ({ row: Q }) => t.filter((re) => re.searchable !== !1).some((re) => String(Nt(Q, re) ?? "").toLowerCase().includes(S))
    ));
    const ne = Object.entries(ze).filter(([, Q]) => Q && Q.length > 0);
    if (ne.length > 0 && (O = O.filter(
      ({ row: Q }) => ne.every(([re, ve]) => {
        const ue = t.find((V) => V.key === re);
        return !ue || ve.length === 0 ? !0 : ve.some(
          (V) => ue.onFilter ? ue.onFilter(V, Q) : String(Nt(Q, ue) ?? "") === V
        );
      })
    )), !ce) return O;
    const G = t.find((Q) => Q.key === ce);
    return G ? [...O].sort((Q, re) => {
      const ve = Nt(Q.row, G), ue = Nt(re.row, G), V = typeof ve == "number" && typeof ue == "number" ? ve - ue : String(ve ?? "").localeCompare(String(ue ?? ""), "zh-CN", { numeric: !0, sensitivity: "base" });
      return Y === "asc" ? V : -V;
    }) : O;
  }, [ze, t, s, de, Y, ce]), bt = (I == null ? void 0 : I.pageSize) ?? gt, _r = I != null && I.serverSide ? I.total ?? s.length : At.length, $r = Math.max(1, Math.ceil(_r / bt)), qt = Math.min((I == null ? void 0 : I.page) ?? ht, $r), _t = I ? I.serverSide ? At : At.slice((qt - 1) * bt, qt * bt) : At, $t = _t.map(({ row: S, index: O }) => it(S, O)), dr = fe && $t.length > 0 && $t.every((S) => Ne.includes(S)), Wn = fe && !dr && $t.some((S) => Ne.includes(S)), Gn = be(
    () => s.filter((S, O) => Ne.includes(it(S, O))),
    [s, Ne]
  ), Vt = (S) => {
    var O;
    typeof A == "object" ? (A.selectedRowKeys === void 0 && It(S), (O = A.onChange) == null || O.call(A, S, s.filter((ne, G) => S.includes(it(ne, G))))) : It(S);
  }, Yn = (S) => {
    S.sortable && (ce !== S.key ? (Se(S.key), ye("asc")) : Y === "asc" ? ye("desc") : Se(null));
  }, Pr = (S, O) => {
    Oe((ne) => {
      const G = ne[S] ?? [], Q = G.includes(O) ? G.filter((re) => re !== O) : [...G, O];
      return { ...ne, [S]: Q };
    }), Je(1);
  }, Br = (S, O) => {
    Ve((ne) => {
      const G = ne.indexOf(S), Q = G + O;
      if (G === -1 || Q < 0 || Q >= ne.length) return ne;
      const re = [...ne];
      return [re[G], re[Q]] = [re[Q], re[G]], re;
    });
  }, Zn = () => {
    Te(t.filter((S) => S.defaultHidden).map((S) => S.key)), Ve(t.map((S) => S.key)), Xe({});
  }, qn = (S, O) => {
    O.preventDefault(), O.stopPropagation();
    const ne = O.currentTarget.closest("th"), G = O.clientX, Q = ne ? ne.getBoundingClientRect().width : 160;
    Fe(S);
    const re = (ue) => {
      const V = Math.max(88, Math.round(Q + (ue.clientX - G)));
      Xe((pr) => ({ ...pr, [S]: V }));
    }, ve = () => {
      Fe(null), window.removeEventListener("mousemove", re), window.removeEventListener("mouseup", ve);
    };
    window.addEventListener("mousemove", re), window.addEventListener("mouseup", ve);
  }, Vn = () => {
    const S = At.map((ue) => ue.row);
    if (w) {
      w(S, ee);
      return;
    }
    const G = `\uFEFF${[
      ee.map(
        (ue) => en(typeof ue.header == "string" || typeof ue.header == "number" ? ue.header : ue.key)
      ).join(","),
      ...S.map(
        (ue) => ee.map((V) => en(Nt(ue, V))).join(",")
      )
    ].join(`\r
`)}`, Q = new Blob([G], { type: "text/csv;charset=utf-8;" }), re = URL.createObjectURL(Q), ve = document.createElement("a");
    ve.href = re, ve.download = typeof v == "object" && v.filename ? v.filename : "tokeny-table-export.csv", document.body.appendChild(ve), ve.click(), document.body.removeChild(ve), URL.revokeObjectURL(re);
  }, cr = () => {
    Ee && (j == null || j(Ee.row, Ee.colKey, Ee.value, Ee.index), lt(null));
  }, Ce = Ya[wt], zt = Za[te], ur = st ? ge(Mt.current) : { isDark: !1, themeStyle: {} }, mr = pe ? ge(we.current) : { isDark: !1, themeStyle: {} }, Pt = pe ? t.find((S) => S.key === pe) : void 0, fr = ee.length + (fe ? 1 : 0) + (H ? 1 : 0) + (x ? 1 : 0) + (k ? 1 : 0), Xn = (S) => {
    ft((O) => O.includes(S) ? O.filter((ne) => ne !== S) : [...O, S]);
  }, Qn = o || E || f || u || v || h || g, br = je ? ge(vt.current) : { isDark: !1, themeStyle: {} }, Rr = /* @__PURE__ */ r(
    "div",
    {
      ref: je ? void 0 : vt,
      "data-theme": je ? br.isDark ? "dark" : "light" : void 0,
      style: je ? br.themeStyle : void 0,
      className: c(
        "flex min-w-0 flex-col gap-3",
        je && c(br.isDark && "dark", "fixed inset-0 z-[9990] bg-canvas p-5 text-fg shadow-tk-lg"),
        K
      ),
      children: [
        Qn && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            o && /* @__PURE__ */ r(
              "div",
              {
                className: c(
                  "flex w-full min-w-[210px] max-w-xs items-center gap-2 border border-line-strong bg-surface px-3 shadow-tk-inset transition focus-within:border-brand focus-within:ring-[3px] focus-within:ring-brand/15 sm:w-64",
                  zt
                ),
                children: [
                  /* @__PURE__ */ e(ut, { size: 14, className: "shrink-0 text-fg-dim" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      value: de,
                      onChange: (S) => {
                        ie(S.target.value), Je(1);
                      },
                      placeholder: d,
                      className: "h-full w-full min-w-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
                    }
                  ),
                  de && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "aria-label": "清空搜索",
                      onClick: () => ie(""),
                      className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-dim hover:bg-muted hover:text-fg",
                      children: /* @__PURE__ */ e(le, { size: 12 })
                    }
                  )
                ]
              }
            ),
            fe && Ne.length > 0 && /* @__PURE__ */ r(
              "div",
              {
                className: c(
                  "inline-flex items-center gap-2 border border-brand-border bg-brand-soft/65 px-2.5 font-medium text-brand-hover dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200",
                  zt
                ),
                children: [
                  /* @__PURE__ */ r("span", { className: "font-mono font-semibold tabular-nums", children: [
                    "已选 ",
                    Ne.length,
                    " 项"
                  ] }),
                  T == null ? void 0 : T(Gn, () => Vt([])),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => Vt([]),
                      className: "ml-0.5 text-xs opacity-75 hover:underline hover:opacity-100",
                      children: "取消"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2", children: [
            f && /* @__PURE__ */ e(
              "div",
              {
                role: "tablist",
                "aria-label": "表格密度",
                className: c(
                  "inline-flex items-center border border-line bg-muted/85 p-[3px] shadow-tk-inset",
                  te === "sm" ? "h-8 rounded-lg" : te === "lg" ? "h-[42px] rounded-xl" : "h-9 rounded-[10px]"
                ),
                children: [
                  ["compact", "紧凑"],
                  ["default", "标准"],
                  ["comfortable", "舒适"]
                ].map(([S, O]) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": wt === S,
                    onClick: () => Zt(S),
                    className: c(
                      "inline-flex items-center justify-center font-semibold transition-all duration-150",
                      te === "sm" ? "h-6 rounded-[6px] px-2 text-xs" : te === "lg" ? "h-[34px] rounded-[9px] px-3 text-sm" : "h-7 rounded-[7px] px-2.5 text-xs",
                      wt === S ? "bg-surface text-fg shadow-tk-bevel dark:shadow-tk-dark-bevel" : "text-fg-muted hover:text-fg"
                    ),
                    children: O
                  },
                  S
                ))
              }
            ),
            u && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ r(
                "button",
                {
                  ref: Mt,
                  type: "button",
                  onClick: () => at((S) => !S),
                  className: c(
                    "inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary shadow-tk-bevel transition hover:border-fg-dim hover:bg-subtle hover:text-fg dark:shadow-tk-dark-bevel",
                    zt
                  ),
                  children: [
                    /* @__PURE__ */ e(ls, { size: 14 }),
                    /* @__PURE__ */ e("span", { children: "列设置" })
                  ]
                }
              ),
              st && typeof document < "u" && xe(
                /* @__PURE__ */ r(
                  "div",
                  {
                    ref: Yt,
                    "data-theme": ur.isDark ? "dark" : "light",
                    style: {
                      ...ur.themeStyle,
                      position: "fixed",
                      top: yt.top,
                      left: yt.left,
                      visibility: yt.ready ? "visible" : "hidden"
                    },
                    className: c(
                      ur.isDark && "dark",
                      "z-[9999] w-60 rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                      yt.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
                    ),
                    children: [
                      /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center justify-between px-2 py-1", children: [
                        /* @__PURE__ */ e("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: "列显示与排序" }),
                        /* @__PURE__ */ r(
                          "button",
                          {
                            type: "button",
                            onClick: Zn,
                            className: "inline-flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline",
                            children: [
                              /* @__PURE__ */ e(Ft, { size: 11 }),
                              "重置"
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e("div", { className: "max-h-64 space-y-0.5 overflow-y-auto tk-scrollbar", children: $.map((S, O) => {
                        const ne = !He.includes(S.key);
                        return /* @__PURE__ */ r(
                          "div",
                          {
                            className: "flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-muted",
                            children: [
                              /* @__PURE__ */ e(
                                xt,
                                {
                                  size: "sm",
                                  checked: ne,
                                  label: S.header,
                                  onChange: (G) => {
                                    !G && ee.length <= 1 || Te(
                                      (Q) => G ? Q.filter((re) => re !== S.key) : [...Q, S.key]
                                    );
                                  }
                                }
                              ),
                              /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-0.5", children: [
                                /* @__PURE__ */ e(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: O === 0,
                                    "aria-label": `上移 ${String(S.header)}`,
                                    onClick: () => Br(S.key, -1),
                                    className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                    children: /* @__PURE__ */ e(bn, { size: 11 })
                                  }
                                ),
                                /* @__PURE__ */ e(
                                  "button",
                                  {
                                    type: "button",
                                    disabled: O === $.length - 1,
                                    "aria-label": `下移 ${String(S.header)}`,
                                    onClick: () => Br(S.key, 1),
                                    className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-dim hover:bg-surface hover:text-fg disabled:opacity-30",
                                    children: /* @__PURE__ */ e(is, { size: 11 })
                                  }
                                )
                              ] })
                            ]
                          },
                          S.key
                        );
                      }) })
                    ]
                  }
                ),
                document.body
              )
            ] }),
            v && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: Vn,
                className: c(
                  "inline-flex items-center gap-1.5 border border-line-strong bg-surface px-3 font-semibold text-fg-secondary shadow-tk-bevel transition hover:border-fg-dim hover:bg-subtle hover:text-fg dark:shadow-tk-dark-bevel",
                  zt
                ),
                children: [
                  /* @__PURE__ */ e(wr, { size: 14 }),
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
                className: c(
                  "inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary shadow-tk-bevel transition hover:border-fg-dim hover:bg-subtle hover:text-fg dark:shadow-tk-dark-bevel",
                  zt
                ),
                children: /* @__PURE__ */ e(sr, { size: 14, className: c(i && "animate-spin text-brand") })
              }
            ),
            h && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": je ? "退出全屏" : "全屏查看表格",
                title: je ? "退出全屏 (Esc)" : "全屏查看",
                onClick: () => Lt((S) => !S),
                className: c(
                  "inline-flex items-center justify-center border border-line-strong bg-surface px-2.5 text-fg-secondary shadow-tk-bevel transition hover:border-fg-dim hover:bg-subtle hover:text-fg dark:shadow-tk-dark-bevel",
                  zt
                ),
                children: je ? /* @__PURE__ */ e(pn, { size: 14 }) : /* @__PURE__ */ e(xn, { size: 14 })
              }
            ),
            E
          ] })
        ] }),
        or.length > 0 && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-2 rounded-xl border border-line bg-subtle/60 px-3 py-2 text-xs animate-tk-fade-in", children: [
          /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-semibold text-fg-muted", children: [
            /* @__PURE__ */ e(Hr, { size: 12, className: "text-brand" }),
            "已筛选："
          ] }),
          or.map((S) => /* @__PURE__ */ r(
            "span",
            {
              className: "inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft/80 px-2.5 py-0.5 text-[11px] font-semibold text-brand-hover dark:border-brand/35 dark:bg-brand/20 dark:text-indigo-200",
              children: [
                /* @__PURE__ */ r("span", { className: "opacity-75", children: [
                  S.colLabel,
                  ":"
                ] }),
                /* @__PURE__ */ e("span", { children: S.valueLabel }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": `移除筛选 ${S.valueLabel}`,
                    onClick: () => Pr(S.colKey, S.value),
                    className: "ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full hover:bg-brand/20",
                    children: /* @__PURE__ */ e(le, { size: 10 })
                  }
                )
              ]
            },
            `${S.colKey}-${S.value}`
          )),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => {
                Oe({}), Je(1);
              },
              className: "ml-auto text-[11px] font-semibold text-fg-muted transition hover:text-brand",
              children: "清空全部筛选"
            }
          )
        ] }),
        /* @__PURE__ */ e(
          "div",
          {
            className: c(
              "w-full overflow-x-auto rounded-xl border border-line bg-surface shadow-tk-xs tk-scrollbar",
              je ? "min-h-0 flex-1 overflow-y-auto" : z && "max-h-[480px] overflow-y-auto",
              Qe && "select-none"
            ),
            children: /* @__PURE__ */ r("table", { className: "w-full min-w-[680px] border-collapse text-left text-[13px]", children: [
              /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ r(
                "tr",
                {
                  className: c(
                    "border-b border-line bg-subtle text-xs font-semibold text-fg-muted",
                    (z || je) && "sticky top-0 z-20"
                  ),
                  children: [
                    H && /* @__PURE__ */ e("th", { className: c("w-10 text-center", Ce.th, N && "border-r border-line") }),
                    fe && /* @__PURE__ */ e("th", { className: c("w-11 text-center", Ce.th, N && "border-r border-line"), children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                      xt,
                      {
                        size: "sm",
                        ariaLabel: "全选当前页",
                        checked: dr,
                        indeterminate: Wn,
                        onChange: () => Vt(
                          dr ? Ne.filter((S) => !$t.includes(S)) : [.../* @__PURE__ */ new Set([...Ne, ...$t])]
                        )
                      }
                    ) }) }),
                    x && /* @__PURE__ */ e(
                      "th",
                      {
                        className: c(
                          "w-12 text-center font-mono text-[11px] text-fg-dim",
                          Ce.th,
                          N && "border-r border-line"
                        ),
                        children: y
                      }
                    ),
                    ee.map((S) => {
                      const O = ze[S.key] ?? [], ne = Ae[S.key] ?? S.width;
                      return /* @__PURE__ */ r(
                        "th",
                        {
                          style: { width: ne, minWidth: S.minWidth ?? (b ? 88 : void 0) },
                          className: c(
                            "group/th relative whitespace-nowrap font-semibold",
                            Ce.th,
                            S.align === "center" && "text-center",
                            S.align === "right" && "text-right",
                            S.fixed === "left" && "sticky left-0 z-20 bg-subtle shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            S.fixed === "right" && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                            N && "border-r border-line last:border-r-0",
                            S.headerClassName
                          ),
                          children: [
                            /* @__PURE__ */ r(
                              "div",
                              {
                                className: c(
                                  "inline-flex items-center gap-1.5",
                                  S.align === "right" && "justify-end",
                                  S.align === "center" && "justify-center"
                                ),
                                children: [
                                  S.sortable ? /* @__PURE__ */ r(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => Yn(S),
                                      className: c(
                                        "inline-flex items-center gap-1.5 font-semibold transition hover:text-fg",
                                        ce === S.key && "text-brand"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e("span", { children: S.header }),
                                        ce === S.key ? Y === "asc" ? /* @__PURE__ */ e(Er, { size: 13 }) : /* @__PURE__ */ e(Ke, { size: 13 }) : /* @__PURE__ */ e(os, { size: 12, className: "opacity-55" })
                                      ]
                                    }
                                  ) : /* @__PURE__ */ e("span", { children: S.header }),
                                  S.filters && S.filters.length > 0 && /* @__PURE__ */ r(
                                    "button",
                                    {
                                      ref: (G) => {
                                        he.current[S.key] = G;
                                      },
                                      type: "button",
                                      "aria-label": `筛选 ${String(S.header)}`,
                                      onClick: () => R((G) => G === S.key ? null : S.key),
                                      className: c(
                                        "inline-flex h-5 min-w-[20px] items-center justify-center gap-0.5 rounded px-1 transition hover:bg-muted",
                                        O.length > 0 ? "bg-brand-soft text-brand dark:bg-brand/25 dark:text-indigo-200" : "text-fg-dim hover:text-fg"
                                      ),
                                      children: [
                                        /* @__PURE__ */ e(Hr, { size: 11 }),
                                        O.length > 0 && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold", children: O.length })
                                      ]
                                    }
                                  )
                                ]
                              }
                            ),
                            b && /* @__PURE__ */ e(
                              "span",
                              {
                                role: "separator",
                                "aria-orientation": "vertical",
                                title: "拖拽调整列宽，双击恢复默认",
                                onMouseDown: (G) => qn(S.key, G),
                                onDoubleClick: () => Xe((G) => {
                                  const Q = { ...G };
                                  return delete Q[S.key], Q;
                                }),
                                className: c(
                                  "absolute right-0 top-1.5 bottom-1.5 w-1.5 cursor-col-resize rounded-full transition-colors",
                                  Qe === S.key ? "bg-brand" : "bg-transparent group-hover/th:bg-line-strong hover:!bg-brand"
                                )
                              }
                            )
                          ]
                        },
                        S.key
                      );
                    }),
                    k && /* @__PURE__ */ e(
                      "th",
                      {
                        style: { width: U, minWidth: U },
                        className: c(
                          "whitespace-nowrap text-right font-semibold",
                          Ce.th,
                          B && "sticky right-0 z-20 bg-subtle shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                          N && "border-l border-line"
                        ),
                        children: M
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ e("tbody", { className: "divide-y divide-line", children: i ? Array.from({ length: Math.min(bt, 5) }, (S, O) => /* @__PURE__ */ r("tr", { children: [
                H && /* @__PURE__ */ e("td", { className: Ce.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                fe && /* @__PURE__ */ e("td", { className: Ce.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-4 w-4 animate-pulse rounded bg-muted" }) }),
                x && /* @__PURE__ */ e("td", { className: Ce.td, children: /* @__PURE__ */ e("div", { className: "mx-auto h-3.5 w-5 animate-pulse rounded bg-muted" }) }),
                ee.map((ne) => /* @__PURE__ */ e("td", { className: Ce.td, children: /* @__PURE__ */ e("div", { className: "h-3.5 w-3/4 animate-pulse rounded bg-muted" }) }, ne.key)),
                k && /* @__PURE__ */ e("td", { className: Ce.td, children: /* @__PURE__ */ e("div", { className: "ml-auto h-3.5 w-20 animate-pulse rounded bg-muted" }) })
              ] }, `skeleton-${O}`)) : _t.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: fr, className: "py-14 text-center text-sm text-fg-muted", children: L ?? (de || or.length > 0 ? "没有匹配当前筛选条件的数据" : "暂无数据") }) }) : _t.map(({ row: S, index: O }, ne) => {
                const G = it(S, O), Q = Ne.includes(G), re = nt.includes(G), ve = Q ? "bg-brand-soft/45 dark:bg-brand/10" : D && ne % 2 === 1 ? "bg-subtle/60 hover:bg-muted/60" : "hover:bg-subtle", ue = Q ? "bg-surface" : D && ne % 2 === 1 ? "bg-subtle" : "bg-surface";
                return /* @__PURE__ */ r(ts, { children: [
                  /* @__PURE__ */ r(
                    "tr",
                    {
                      onClick: () => P == null ? void 0 : P(S),
                      onDoubleClick: () => F == null ? void 0 : F(S),
                      className: c(
                        "group/row transition-colors",
                        P && "cursor-pointer",
                        ve,
                        Z == null ? void 0 : Z(S, O)
                      ),
                      children: [
                        H && /* @__PURE__ */ e(
                          "td",
                          {
                            className: c("w-10 text-center", Ce.td, N && "border-r border-line"),
                            onClick: (V) => V.stopPropagation(),
                            children: /* @__PURE__ */ e(
                              "button",
                              {
                                type: "button",
                                "aria-expanded": re,
                                "aria-label": re ? "收起行详情" : "展开行详情",
                                onClick: () => Xn(G),
                                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition hover:bg-muted hover:text-fg",
                                children: /* @__PURE__ */ e(
                                  qe,
                                  {
                                    size: 14,
                                    className: c("transition-transform duration-150", re && "rotate-90 text-brand")
                                  }
                                )
                              }
                            )
                          }
                        ),
                        fe && /* @__PURE__ */ e(
                          "td",
                          {
                            className: c("w-11 text-center", Ce.td, N && "border-r border-line"),
                            onClick: (V) => V.stopPropagation(),
                            children: /* @__PURE__ */ e("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ e(
                              xt,
                              {
                                size: "sm",
                                ariaLabel: `选择第 ${ne + 1} 行`,
                                checked: Q,
                                onChange: () => Vt(
                                  Q ? Ne.filter((V) => V !== G) : [...Ne, G]
                                )
                              }
                            ) })
                          }
                        ),
                        x && /* @__PURE__ */ e(
                          "td",
                          {
                            className: c(
                              "w-12 text-center font-mono text-xs tabular-nums text-fg-dim",
                              Ce.td,
                              N && "border-r border-line"
                            ),
                            children: (qt - 1) * bt + ne + 1
                          }
                        ),
                        ee.map((V) => {
                          var Or;
                          const pr = (Ee == null ? void 0 : Ee.rowKey) === G && (Ee == null ? void 0 : Ee.colKey) === V.key, pt = (Or = V.marker) == null ? void 0 : Or.call(V, S, O), Xt = String(Nt(S, V) ?? ""), xr = V.render ? V.render(S, O) : pt ? null : l && de ? qa(Xt, de) : Xt;
                          return /* @__PURE__ */ e(
                            "td",
                            {
                              onDoubleClick: ($e) => {
                                !V.editable || !j || ($e.stopPropagation(), lt({
                                  rowKey: G,
                                  colKey: V.key,
                                  value: Xt,
                                  row: S,
                                  index: O
                                }));
                              },
                              className: c(
                                "group/cell text-fg",
                                Ce.td,
                                V.align === "center" && "text-center",
                                V.align === "right" && "text-right",
                                V.ellipsis && "max-w-[240px] truncate",
                                V.fixed === "left" && c("sticky left-0 z-10 shadow-[4px_0_8px_-4px_rgba(15,23,42,0.12)]", ue),
                                V.fixed === "right" && c("sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]", ue),
                                N && "border-r border-line last:border-r-0",
                                typeof V.cellClassName == "function" ? V.cellClassName(S, O) : V.cellClassName
                              ),
                              children: pr ? /* @__PURE__ */ r(
                                "div",
                                {
                                  className: "flex items-center gap-1",
                                  onClick: ($e) => $e.stopPropagation(),
                                  children: [
                                    /* @__PURE__ */ e(
                                      "input",
                                      {
                                        autoFocus: !0,
                                        value: Ee.value,
                                        onChange: ($e) => lt(
                                          (Ur) => Ur ? { ...Ur, value: $e.target.value } : null
                                        ),
                                        onKeyDown: ($e) => {
                                          $e.key === "Enter" ? cr() : $e.key === "Escape" && lt(null);
                                        },
                                        onBlur: cr,
                                        className: "h-7 min-w-[96px] flex-1 rounded-md border border-brand bg-surface px-2 text-xs text-fg outline-none ring-2 ring-brand/15"
                                      }
                                    ),
                                    /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": "保存单元格",
                                        onMouseDown: ($e) => $e.preventDefault(),
                                        onClick: cr,
                                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground",
                                        children: /* @__PURE__ */ e(ke, { size: 12 })
                                      }
                                    )
                                  ]
                                }
                              ) : /* @__PURE__ */ r(
                                "div",
                                {
                                  className: c(
                                    "flex items-center gap-2",
                                    V.align === "right" && "justify-end",
                                    V.align === "center" && "justify-center"
                                  ),
                                  children: [
                                    pt && /* @__PURE__ */ e(
                                      Wt,
                                      {
                                        size: "sm",
                                        tone: pt.tone ?? "neutral",
                                        variant: pt.variant ?? "soft",
                                        dot: pt.dot,
                                        icon: pt.icon,
                                        children: pt.label
                                      }
                                    ),
                                    xr != null && /* @__PURE__ */ e("span", { className: c(V.ellipsis && "truncate"), children: xr }),
                                    V.editable && j && /* @__PURE__ */ e(
                                      "button",
                                      {
                                        type: "button",
                                        "aria-label": `编辑 ${String(V.header)}`,
                                        onClick: ($e) => {
                                          $e.stopPropagation(), lt({
                                            rowKey: G,
                                            colKey: V.key,
                                            value: Xt,
                                            row: S,
                                            index: O
                                          });
                                        },
                                        className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-dim opacity-0 transition hover:bg-muted hover:text-brand group-hover/cell:opacity-100",
                                        children: /* @__PURE__ */ e(hn, { size: 11 })
                                      }
                                    )
                                  ]
                                }
                              )
                            },
                            V.key
                          );
                        }),
                        k && /* @__PURE__ */ e(
                          "td",
                          {
                            style: { width: U, minWidth: U },
                            onClick: (V) => V.stopPropagation(),
                            className: c(
                              "whitespace-nowrap text-right",
                              Ce.td,
                              B && c(
                                "sticky right-0 z-10 shadow-[-4px_0_8px_-4px_rgba(15,23,42,0.12)]",
                                ue
                              ),
                              N && "border-l border-line"
                            ),
                            children: /* @__PURE__ */ e("div", { className: "inline-flex items-center justify-end gap-2", children: k(S, O) })
                          }
                        )
                      ]
                    }
                  ),
                  H && re && /* @__PURE__ */ e("tr", { className: "bg-subtle/40", children: /* @__PURE__ */ e("td", { colSpan: fr, className: "px-6 py-3.5 text-xs text-fg-secondary", children: /* @__PURE__ */ e("div", { className: "animate-tk-row-expand", children: H.expandedRowRender(S, O) }) }) })
                ] }, G);
              }) }),
              _ && _t.length > 0 && /* @__PURE__ */ e("tfoot", { children: /* @__PURE__ */ e("tr", { className: "border-t-2 border-line bg-subtle/70 text-xs font-semibold text-fg", children: /* @__PURE__ */ e("td", { colSpan: fr, className: Ce.td, children: _(_t.map((S) => S.row)) }) }) })
            ] })
          }
        ),
        pe && (Pt == null ? void 0 : Pt.filters) && typeof document < "u" && xe(
          /* @__PURE__ */ r(
            "div",
            {
              ref: _e,
              "data-theme": mr.isDark ? "dark" : "light",
              style: {
                ...mr.themeStyle,
                position: "fixed",
                top: Ge.top,
                left: Ge.left,
                visibility: Ge.ready ? "visible" : "hidden"
              },
              className: c(
                mr.isDark && "dark",
                "z-[9999] min-w-[184px] rounded-xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md",
                Ge.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
              ),
              children: [
                /* @__PURE__ */ r("div", { className: "mb-1 flex items-center justify-between px-2 py-1", children: [
                  /* @__PURE__ */ r("span", { className: "text-[11px] font-bold uppercase tracking-wider text-fg-dim", children: [
                    "按 ",
                    Pt.header,
                    " 筛选"
                  ] }),
                  (((Fr = ze[pe]) == null ? void 0 : Fr.length) ?? 0) > 0 && /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => Oe((S) => ({ ...S, [pe]: [] })),
                      className: "text-[11px] font-semibold text-brand hover:underline",
                      children: "重置"
                    }
                  )
                ] }),
                /* @__PURE__ */ e("div", { className: "space-y-0.5 tk-menu-stagger", children: Pt.filters.map((S) => {
                  const O = (ze[pe] ?? []).includes(S.value);
                  return /* @__PURE__ */ e(
                    "div",
                    {
                      className: "flex items-center rounded-lg px-2 py-1.5 hover:bg-muted",
                      children: /* @__PURE__ */ e(
                        xt,
                        {
                          size: "sm",
                          checked: O,
                          label: S.label,
                          onChange: () => Pr(pe, S.value)
                        }
                      )
                    },
                    S.value
                  );
                }) })
              ]
            }
          ),
          document.body
        ),
        I && /* @__PURE__ */ e(
          Ga,
          {
            page: qt,
            pageCount: $r,
            variant: I.variant ?? "pages",
            size: I.size ?? "sm",
            showTotal: I.showTotal,
            total: _r,
            pageSize: bt,
            pageSizeOptions: I.pageSizeOptions,
            showQuickJumper: I.showQuickJumper,
            onPageChange: (S) => {
              var O;
              I.page === void 0 && Je(S), (O = I.onChange) == null || O.call(I, S, bt);
            },
            onPageSizeChange: (S) => {
              var O;
              I.pageSize === void 0 && Tt(S), I.page === void 0 && Je(1), (O = I.onChange) == null || O.call(I, 1, S);
            }
          }
        )
      ]
    }
  );
  return je && typeof document < "u" ? /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("div", { ref: vt, className: "hidden" }),
    xe(Rr, document.body)
  ] }) : Rr;
}
const Va = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-9 px-3.5 text-[13px]",
  lg: "h-[42px] px-4 text-sm"
}, Xa = {
  sm: "h-6 px-2.5 text-xs",
  md: "h-7 px-3 text-[13px]",
  lg: "h-[34px] px-4 text-sm"
}, Qa = {
  sm: "h-8 rounded-lg p-[3px]",
  md: "h-9 rounded-[10px] p-[3px]",
  lg: "h-[42px] rounded-xl p-[3px]"
};
function ui({
  items: t,
  value: s,
  defaultValue: n,
  onValueChange: a,
  variant: i = "line",
  size: o,
  extra: d,
  addable: l = !1,
  onAdd: u,
  onClose: f,
  className: p
}) {
  var I;
  const m = ae(), b = o ?? m.size, [v, w] = C(n ?? ((I = t[0]) == null ? void 0 : I.value) ?? ""), h = s ?? v, g = W(
    Math.max(0, t.findIndex((k) => {
      var M;
      return k.value === (s ?? n ?? ((M = t[0]) == null ? void 0 : M.value));
    }))
  ), [x, y] = C("right"), D = W(null), N = W({}), [z, E] = C({
    left: 0,
    width: 0,
    ready: !1
  }), T = () => {
    const k = N.current[h];
    k && E({ left: k.offsetLeft, width: k.offsetWidth, ready: !0 });
  };
  Ht(() => {
    T();
    const k = t.findIndex((M) => M.value === h);
    k !== -1 && k !== g.current && (y(k > g.current ? "right" : "left"), g.current = k);
  }, [h, t, i, b]), se(() => (window.addEventListener("resize", T), () => window.removeEventListener("resize", T)), [h]);
  const L = (k) => {
    s === void 0 && w(k), a == null || a(k);
  }, A = t.find((k) => k.value === h);
  return /* @__PURE__ */ r("div", { className: c("w-full", p), children: [
    /* @__PURE__ */ r(
      "div",
      {
        className: c(
          "flex items-center justify-between gap-3",
          (i === "line" || i === "card") && "border-b border-line"
        ),
        children: [
          /* @__PURE__ */ r(
            "div",
            {
              ref: D,
              role: "tablist",
              className: c(
                "relative inline-flex items-center",
                i === "line" && "gap-1",
                i === "pills" && c("gap-0.5 border border-line bg-muted/90 shadow-tk-inset", Qa[b]),
                i === "card" && "gap-1 -mb-px"
              ),
              children: [
                z.ready && i !== "card" && /* @__PURE__ */ e(
                  "span",
                  {
                    "aria-hidden": "true",
                    style: { transform: `translateX(${z.left}px)`, width: z.width },
                    className: c(
                      "pointer-events-none absolute left-0 transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.32,0.64,1)]",
                      i === "line" ? "bottom-[-1px] h-[2px] rounded-full bg-brand shadow-[0_0_8px_rgb(var(--tkui-brand)/0.55)]" : c(
                        "bottom-[3px] top-[3px] bg-surface shadow-tk-bevel dark:shadow-tk-dark-bevel",
                        b === "sm" ? "rounded-[6px]" : b === "lg" ? "rounded-[9px]" : "rounded-[7px]"
                      )
                    )
                  }
                ),
                t.map((k) => {
                  const M = k.value === h, U = typeof k.badge == "string" || typeof k.badge == "number";
                  return /* @__PURE__ */ r(
                    "button",
                    {
                      ref: (B) => {
                        N.current[k.value] = B;
                      },
                      type: "button",
                      role: "tab",
                      "aria-selected": M,
                      disabled: k.disabled,
                      onClick: () => L(k.value),
                      className: c(
                        "relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap font-semibold transition-all duration-150 active:scale-[0.97]",
                        "disabled:cursor-not-allowed disabled:opacity-45",
                        i === "pills" ? Xa[b] : Va[b],
                        i === "pills" && (b === "sm" ? "rounded-[6px]" : b === "lg" ? "rounded-[9px]" : "rounded-[7px]"),
                        i === "card" && c(
                          "rounded-t-lg border border-b-0",
                          M ? "border-line bg-surface text-brand" : "border-transparent bg-subtle/70 text-fg-muted hover:text-fg"
                        ),
                        i !== "card" && (M ? i === "line" ? "text-brand" : "text-fg" : "text-fg-muted hover:text-fg")
                      ),
                      children: [
                        k.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: k.icon }),
                        /* @__PURE__ */ e("span", { children: k.label }),
                        k.badge !== void 0 && (U ? /* @__PURE__ */ e(
                          "span",
                          {
                            className: c(
                              "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold leading-none tabular-nums",
                              M ? "bg-brand/15 text-brand dark:bg-brand/25 dark:text-indigo-200" : "bg-muted text-fg-muted"
                            ),
                            children: k.badge
                          }
                        ) : /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: k.badge })),
                        k.closable && f && /* @__PURE__ */ e(
                          "span",
                          {
                            role: "button",
                            tabIndex: -1,
                            "aria-label": "关闭页签",
                            onClick: (B) => {
                              B.stopPropagation(), f(k.value);
                            },
                            className: "-mr-1 inline-flex h-4 w-4 items-center justify-center rounded hover:bg-muted hover:text-fg",
                            children: /* @__PURE__ */ e(le, { size: 11 })
                          }
                        )
                      ]
                    },
                    k.value
                  );
                }),
                l && u && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: u,
                    "aria-label": "新增页签",
                    className: "ml-1 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-fg-muted transition hover:border-brand/50 hover:text-brand",
                    children: /* @__PURE__ */ e(Pe, { size: 13 })
                  }
                )
              ]
            }
          ),
          d && /* @__PURE__ */ e("div", { className: "shrink-0 pb-1", children: d })
        ]
      }
    ),
    (A == null ? void 0 : A.content) !== void 0 && /* @__PURE__ */ e(
      "div",
      {
        role: "tabpanel",
        className: c(
          "pt-4",
          x === "right" ? "animate-tk-tab-panel-right" : "animate-tk-tab-panel-left"
        ),
        children: A.content
      },
      A.value
    )
  ] });
}
const Ja = {
  sm: "h-8 rounded-lg p-[3px]",
  md: "h-9 rounded-[10px] p-[3px]",
  lg: "h-[42px] rounded-xl p-[3px]"
}, el = {
  sm: "h-6 px-2.5 text-xs rounded-[6px]",
  md: "h-7 px-3 text-[13px] rounded-[7px]",
  lg: "h-[34px] px-4 text-sm rounded-[9px]"
};
function mi({
  options: t,
  value: s,
  defaultValue: n,
  onValueChange: a,
  size: i,
  block: o = !1,
  className: d
}) {
  var x;
  const l = ae(), u = i ?? l.size, [f, p] = C(n ?? ((x = t[0]) == null ? void 0 : x.value) ?? ""), m = s ?? f, b = W({}), [v, w] = C({
    left: 0,
    width: 0,
    ready: !1
  }), h = () => {
    const y = b.current[m];
    y && w({ left: y.offsetLeft, width: y.offsetWidth, ready: !0 });
  };
  Ht(() => {
    h();
  }, [m, t.length, u, o]), se(() => (window.addEventListener("resize", h), () => window.removeEventListener("resize", h)), [m]);
  const g = (y) => {
    s === void 0 && p(y), a == null || a(y);
  };
  return /* @__PURE__ */ r(
    "div",
    {
      role: "radiogroup",
      className: c(
        "relative inline-flex items-center border border-line bg-muted/90 shadow-tk-inset",
        Ja[u],
        o && "flex w-full",
        d
      ),
      children: [
        v.ready && /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            style: { transform: `translateX(${v.left - 3}px)`, width: v.width },
            className: c(
              "pointer-events-none absolute bottom-[3px] left-[3px] top-[3px] bg-surface shadow-tk-bevel dark:shadow-tk-dark-bevel transition-all duration-[260ms] ease-[cubic-bezier(0.34,1.32,0.64,1)]",
              u === "sm" ? "rounded-[6px]" : u === "lg" ? "rounded-[9px]" : "rounded-[7px]"
            )
          }
        ),
        t.map((y) => {
          const D = y.value === m;
          return /* @__PURE__ */ r(
            "button",
            {
              ref: (N) => {
                b.current[y.value] = N;
              },
              type: "button",
              role: "radio",
              "aria-checked": D,
              disabled: y.disabled,
              onClick: () => g(y.value),
              className: c(
                "relative z-10 inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition-all duration-150 active:scale-[0.96]",
                el[u],
                o && "flex-1",
                D ? "text-fg" : "text-fg-muted hover:text-fg",
                y.disabled && "cursor-not-allowed opacity-45"
              ),
              children: [
                y.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center", children: y.icon }),
                /* @__PURE__ */ e("span", { children: y.label })
              ]
            },
            y.value
          );
        })
      ]
    }
  );
}
function fi({
  items: t,
  separator: s,
  maxItems: n,
  size: a,
  className: i
}) {
  const o = ae(), d = a ?? o.size, [l, u] = C(!1), p = !l && n !== void 0 && n >= 3 && t.length > n ? [
    { item: t[0], key: "0" },
    { ellipsis: !0, key: "ellipsis" },
    ...t.slice(-(n - 1)).map((m, b) => ({ item: m, key: `tail-${b}` }))
  ] : t.map((m, b) => ({ item: m, key: String(b) }));
  return /* @__PURE__ */ e(
    "nav",
    {
      "aria-label": "面包屑导航",
      className: c(
        "flex flex-wrap items-center gap-1.5",
        d === "sm" ? "text-xs" : d === "lg" ? "text-sm" : "text-[13px]",
        i
      ),
      children: p.map((m, b) => {
        const v = b === p.length - 1;
        return /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
          b > 0 && /* @__PURE__ */ e("span", { className: "text-fg-dim", children: s ?? /* @__PURE__ */ e(qe, { size: 13 }) }),
          m.ellipsis ? /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: () => u(!0),
              title: "展开全部路径",
              className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg",
              children: /* @__PURE__ */ e(gn, { size: 13 })
            }
          ) : m.item ? v ? /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-semibold text-fg", children: [
            m.item.icon,
            m.item.label
          ] }) : m.item.href ? /* @__PURE__ */ r(
            "a",
            {
              href: m.item.href,
              onClick: m.item.onClick,
              className: "inline-flex items-center gap-1 text-fg-muted transition hover:text-fg",
              children: [
                m.item.icon,
                m.item.label
              ]
            }
          ) : /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: m.item.onClick,
              className: "inline-flex items-center gap-1 text-fg-muted transition hover:text-fg",
              children: [
                m.item.icon,
                m.item.label
              ]
            }
          ) : null
        ] }, m.key);
      })
    }
  );
}
function bi({
  items: t,
  current: s,
  size: n,
  orientation: a = "horizontal",
  onStepClick: i,
  className: o
}) {
  const d = ae(), l = n ?? d.size, u = l === "sm" ? "h-6 w-6 text-[11px]" : l === "lg" ? "h-9 w-9 text-sm" : "h-7 w-7 text-xs";
  return a === "vertical" ? /* @__PURE__ */ e("ol", { className: c("flex flex-col", o), children: t.map((f, p) => {
    const m = f.status ?? (p < s ? "finish" : p === s ? "process" : "wait"), b = p === t.length - 1;
    return /* @__PURE__ */ r("li", { className: "flex gap-3", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: c(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              u,
              m === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              m === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              m === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              m === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: m === "finish" ? /* @__PURE__ */ e(
              ke,
              {
                size: l === "sm" ? 12 : l === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `v-check-${p}`
            ) : m === "error" ? /* @__PURE__ */ e(
              le,
              {
                size: l === "sm" ? 12 : l === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `v-err-${p}`
            ) : p + 1
          }
        ),
        !b && /* @__PURE__ */ e("div", { className: "relative my-1.5 min-h-[24px] w-[2px] flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: c(
              "absolute inset-0 origin-top rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              m === "finish" ? "scale-y-100" : "scale-y-0"
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ r("div", { className: c("min-w-0 flex-1", !b && "pb-5"), children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: c(
              "font-semibold",
              l === "sm" ? "text-xs leading-6" : l === "lg" ? "text-sm leading-9" : "text-[13px] leading-7",
              m === "process" ? "text-fg" : m === "error" ? "text-red-600 dark:text-red-400" : m === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: f.title
          }
        ),
        f.description && /* @__PURE__ */ e("p", { className: "text-xs leading-relaxed text-fg-muted", children: f.description })
      ] })
    ] }, p);
  }) }) : /* @__PURE__ */ e("ol", { className: c("flex w-full items-start gap-2", o), children: t.map((f, p) => {
    const m = f.status ?? (p < s ? "finish" : p === s ? "process" : "wait"), b = p === t.length - 1;
    return /* @__PURE__ */ e("li", { className: c("flex items-start", b ? "shrink-0" : "min-w-0 flex-1"), children: /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: !i,
            onClick: () => i == null ? void 0 : i(p),
            className: c(
              "inline-flex shrink-0 items-center justify-center rounded-full border font-mono font-bold tabular-nums transition-all",
              i ? "cursor-pointer hover:scale-105" : "cursor-default",
              u,
              m === "finish" && "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
              m === "process" && "scale-105 border-brand bg-brand text-brand-foreground shadow-tk-brand animate-tk-step-pulse",
              m === "error" && "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
              m === "wait" && "border-line-strong bg-surface text-fg-muted"
            ),
            children: m === "finish" ? /* @__PURE__ */ e(
              ke,
              {
                size: l === "sm" ? 12 : l === "lg" ? 16 : 14,
                strokeWidth: 2.5,
                className: "animate-tk-check-pop"
              },
              `h-check-${p}`
            ) : m === "error" ? /* @__PURE__ */ e(
              le,
              {
                size: l === "sm" ? 12 : l === "lg" ? 16 : 14,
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
            className: c(
              "whitespace-nowrap font-semibold leading-none transition-colors duration-200",
              l === "sm" ? "text-xs" : l === "lg" ? "text-sm" : "text-[13px]",
              m === "process" ? "text-fg" : m === "error" ? "text-red-600 dark:text-red-400" : m === "finish" ? "text-fg-secondary" : "text-fg-muted"
            ),
            children: f.title
          }
        ),
        !b && /* @__PURE__ */ e("div", { className: "relative mx-1.5 h-[2px] flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: c(
              "absolute inset-0 origin-left rounded-full bg-emerald-500/80 transition-transform duration-300 ease-out",
              m === "finish" ? "scale-x-100" : "scale-x-0"
            )
          }
        ) })
      ] }),
      f.description && /* @__PURE__ */ e(
        "p",
        {
          className: c(
            "mt-1.5 pr-3 text-xs leading-relaxed text-fg-muted",
            l === "sm" ? "pl-[34px]" : l === "lg" ? "pl-[46px]" : "pl-[38px]"
          ),
          children: f.description
        }
      )
    ] }) }, p);
  }) });
}
function pi({
  className: t,
  interactive: s = !1,
  variant: n = "default",
  loading: a = !1,
  children: i,
  ...o
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: c(
        "rounded-2xl text-fg transition-all duration-150",
        n === "default" && "tk-surface",
        n === "elevated" && "border border-line bg-elevated shadow-tk-sm dark:shadow-tk-dark-bevel",
        n === "glass" && "border border-line/70 bg-surface/75 backdrop-blur-md shadow-tk-sm",
        n === "bordered" && "border-2 border-line-strong bg-surface",
        s && "cursor-pointer hover:-translate-y-0.5 hover:border-brand/45 hover:shadow-tk-sm",
        t
      ),
      ...o,
      children: a ? /* @__PURE__ */ r("div", { className: "space-y-3 p-5", children: [
        /* @__PURE__ */ e(vr, { className: "h-4 w-1/3" }),
        /* @__PURE__ */ e(vr, { className: "h-3 w-full" }),
        /* @__PURE__ */ e(vr, { className: "h-3 w-4/5" })
      ] }) : i
    }
  );
}
function xi({ className: t, ...s }) {
  return /* @__PURE__ */ e("div", { className: c("flex items-start justify-between gap-3 p-5 pb-3", t), ...s });
}
function hi({ className: t, ...s }) {
  return /* @__PURE__ */ e("h3", { className: c("text-sm font-bold text-fg", t), ...s });
}
function gi({ className: t, ...s }) {
  return /* @__PURE__ */ e("p", { className: c("mt-1 text-xs text-fg-muted", t), ...s });
}
function vi({ className: t, ...s }) {
  return /* @__PURE__ */ e("div", { className: c("p-5 pt-0", t), ...s });
}
function yi({ className: t, ...s }) {
  return /* @__PURE__ */ e(
    "div",
    {
      className: c("flex items-center justify-end gap-2 border-t border-line px-5 py-3.5", t),
      ...s
    }
  );
}
function wi({
  items: t,
  defaultActiveKeys: s = [],
  accordion: n = !1,
  className: a
}) {
  const [i, o] = C(s), d = (l) => {
    o((u) => {
      const f = u.includes(l);
      return n ? f ? [] : [l] : f ? u.filter((p) => p !== l) : [...u, l];
    });
  };
  return /* @__PURE__ */ e("div", { className: c("divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface", a), children: t.map((l) => {
    const u = i.includes(l.key);
    return /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          "aria-expanded": u,
          onClick: () => d(l.key),
          className: "flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-semibold text-fg transition hover:bg-subtle",
          children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e(
                qe,
                {
                  size: 15,
                  className: c("shrink-0 text-fg-muted transition-transform duration-200", u && "rotate-90 text-brand")
                }
              ),
              /* @__PURE__ */ e("span", { children: l.title })
            ] }),
            l.extra
          ]
        }
      ),
      /* @__PURE__ */ e(
        "div",
        {
          className: c(
            "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
            u ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          ),
          children: /* @__PURE__ */ e("div", { className: "overflow-hidden", children: /* @__PURE__ */ e("div", { className: "border-t border-line/60 px-4 py-3 pl-9 text-xs leading-relaxed text-fg-secondary", children: l.content }) })
        }
      )
    ] }, l.key);
  }) });
}
function ki({
  data: t,
  checkable: s = !1,
  searchable: n = !1,
  searchPlaceholder: a = "搜索目录节点...",
  defaultExpandedKeys: i = [],
  selectedKey: o,
  onSelect: d,
  checkedKeys: l,
  onCheck: u,
  className: f
}) {
  const [p, m] = C(i), [b, v] = C(o), [w, h] = C(l ?? []), [g, x] = C(""), y = g.trim().toLowerCase(), D = (I) => {
    if (!y) return I;
    const k = [];
    for (const M of I) {
      const U = M.children ? D(M.children) : [];
      (String(M.title ?? "").toLowerCase().includes(y) || U.length > 0) && k.push({ ...M, children: U.length > 0 ? U : M.children });
    }
    return k;
  }, N = D(t), z = o ?? b, E = l ?? w, T = (I) => m((k) => k.includes(I) ? k.filter((M) => M !== I) : [...k, I]), L = (I) => {
    const k = E.includes(I) ? E.filter((M) => M !== I) : [...E, I];
    l === void 0 && h(k), u == null || u(k);
  }, A = (I, k = 0) => /* @__PURE__ */ e("ul", { className: c(k > 0 && "ml-3.5 border-l border-line pl-2.5", "space-y-0.5"), children: I.map((M) => {
    var _;
    const U = !!((_ = M.children) != null && _.length), B = !!y || p.includes(M.key), H = z === M.key;
    return /* @__PURE__ */ r("li", { children: [
      /* @__PURE__ */ r(
        "div",
        {
          onClick: () => {
            o === void 0 && v(M.key), d == null || d(M);
          },
          className: c(
            "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-[13px] transition-colors",
            H ? "bg-brand-soft/75 font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200" : "text-fg-secondary hover:bg-muted hover:text-fg"
          ),
          children: [
            U ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": B ? "收起" : "展开",
                onClick: (j) => {
                  j.stopPropagation(), T(M.key);
                },
                className: "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-fg-dim hover:bg-black/5 hover:text-fg dark:hover:bg-white/10",
                children: /* @__PURE__ */ e(
                  qe,
                  {
                    size: 13,
                    className: c("transition-transform duration-150", B && "rotate-90")
                  }
                )
              }
            ) : /* @__PURE__ */ e("span", { className: "inline-block h-5 w-5 shrink-0" }),
            s && /* @__PURE__ */ e("span", { onClick: (j) => j.stopPropagation(), className: "inline-flex items-center", children: /* @__PURE__ */ e(
              xt,
              {
                size: "sm",
                checked: E.includes(M.key),
                onChange: () => L(M.key)
              }
            ) }),
            /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 text-fg-muted", children: M.icon ?? (U ? B ? /* @__PURE__ */ e(wn, { size: 15 }) : /* @__PURE__ */ e(kn, { size: 15 }) : /* @__PURE__ */ e(vn, { size: 14 })) }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: M.title }),
            M.extra && /* @__PURE__ */ e(
              "span",
              {
                onClick: (j) => j.stopPropagation(),
                className: "ml-auto inline-flex shrink-0 items-center opacity-0 transition group-hover:opacity-100",
                children: M.extra
              }
            )
          ]
        }
      ),
      U && B && A(M.children, k + 1)
    ] }, M.key);
  }) });
  return /* @__PURE__ */ r("div", { className: c("select-none space-y-2", f), children: [
    n && /* @__PURE__ */ r("div", { className: "flex h-8 items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 text-xs shadow-tk-inset focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15", children: [
      /* @__PURE__ */ e(ut, { size: 13, className: "shrink-0 text-fg-muted" }),
      /* @__PURE__ */ e(
        "input",
        {
          value: g,
          onChange: (I) => x(I.target.value),
          placeholder: a,
          className: "w-full min-w-0 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim"
        }
      ),
      g && /* @__PURE__ */ e("button", { type: "button", onClick: () => x(""), "aria-label": "清空过滤", className: "text-fg-muted hover:text-fg", children: /* @__PURE__ */ e(le, { size: 12 }) })
    ] }),
    N.length === 0 ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-xs text-fg-muted", children: "无匹配目录节点" }) : A(N)
  ] });
}
function Ni({
  multiple: t = !1,
  accept: s,
  maxSizeMB: n,
  maxCount: a,
  disabled: i = !1,
  listType: o = "text",
  hint: d = "支持拖拽或点击选择文件",
  onChange: l,
  onError: u,
  className: f
}) {
  const p = W(null), [m, b] = C([]), [v, w] = C(!1), [h, g] = C(null), x = W(m);
  x.current = m, se(() => () => {
    x.current.forEach((z) => {
      z.isBlobUrl && z.previewUrl && URL.revokeObjectURL(z.previewUrl);
    });
  }, []);
  const y = (z) => {
    if (i || !z || z.length === 0) return;
    g(null);
    const T = Array.from(z).filter((A) => {
      if (n && A.size > n * 1024 * 1024) {
        const I = `${A.name} 超过最大限制 ${n}MB`;
        return g(I), u == null || u(I), !1;
      }
      return !0;
    });
    if (T.length === 0) return;
    const L = T.map((A) => {
      const I = A.type.startsWith("image/");
      return {
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        name: A.name,
        size: A.size,
        previewUrl: I ? URL.createObjectURL(A) : void 0,
        isBlobUrl: I
      };
    });
    b((A) => {
      if (!t) {
        A.forEach((M) => M.isBlobUrl && M.previewUrl && URL.revokeObjectURL(M.previewUrl));
        const k = L.slice(0, 1);
        return l == null || l(k), k;
      }
      let I = [...A, ...L];
      if (a && I.length > a) {
        const k = `最多上传 ${a} 个文件`;
        g(k), u == null || u(k), I = I.slice(0, a);
      }
      return l == null || l(I), I;
    });
  }, D = (z) => {
    b((E) => {
      const T = E.find((A) => A.uid === z);
      T != null && T.isBlobUrl && T.previewUrl && URL.revokeObjectURL(T.previewUrl);
      const L = E.filter((A) => A.uid !== z);
      return l == null || l(L), L;
    });
  }, N = (z) => z < 1024 ? `${z} B` : z < 1024 * 1024 ? `${(z / 1024).toFixed(1)} KB` : `${(z / 1024 / 1024).toFixed(1)} MB`;
  return /* @__PURE__ */ r("div", { className: c("flex flex-col gap-3", f), children: [
    /* @__PURE__ */ r(
      "div",
      {
        role: "button",
        tabIndex: 0,
        onClick: () => {
          var z;
          return !i && ((z = p.current) == null ? void 0 : z.click());
        },
        onKeyDown: (z) => {
          var E;
          return !i && (z.key === "Enter" || z.key === " ") && ((E = p.current) == null ? void 0 : E.click());
        },
        onDragOver: (z) => {
          i || (z.preventDefault(), w(!0));
        },
        onDragLeave: () => w(!1),
        onDrop: (z) => {
          i || (z.preventDefault(), w(!1), y(z.dataTransfer.files));
        },
        className: c(
          "flex min-h-[116px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-5 text-center transition-all",
          i ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          v ? "border-brand bg-brand-soft/60 dark:bg-brand/15" : "border-line-strong bg-subtle/60 hover:border-brand/70 hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand shadow-tk-xs", children: /* @__PURE__ */ e(ds, { size: 19 }) }),
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: "点击或拖拽文件到此区域上传" }),
          /* @__PURE__ */ e("div", { className: "text-xs text-fg-muted", children: d }),
          (n || a) && /* @__PURE__ */ r("div", { className: "font-mono text-[11px] text-fg-dim", children: [
            n ? `单文件 ≤ ${n}MB` : "",
            n && a ? " · " : "",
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
              accept: s,
              onChange: (z) => {
                y(z.target.files), z.target.value = "";
              }
            }
          )
        ]
      }
    ),
    h && /* @__PURE__ */ e("p", { className: "text-xs font-medium text-red-600 dark:text-red-400", children: h }),
    m.length > 0 && /* @__PURE__ */ e("div", { className: c(o === "picture" ? "grid grid-cols-3 gap-2.5 sm:grid-cols-4" : "space-y-1.5"), children: m.map(
      (z) => o === "picture" && z.previewUrl ? /* @__PURE__ */ r(
        "div",
        {
          className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
          children: [
            /* @__PURE__ */ e("img", { src: z.previewUrl, alt: z.name, className: "h-full w-full object-cover" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${z.name}`,
                onClick: () => D(z.uid),
                className: "absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/65 text-white opacity-0 transition group-hover:opacity-100",
                children: /* @__PURE__ */ e(Ot, { size: 12 })
              }
            )
          ]
        },
        z.uid
      ) : /* @__PURE__ */ r(
        "div",
        {
          className: "flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs",
          children: [
            /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e(vn, { size: 14, className: "shrink-0 text-fg-muted" }),
              /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg", children: z.name }),
              /* @__PURE__ */ e("span", { className: "shrink-0 tabular-nums text-fg-dim", children: N(z.size) })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `移除 ${z.name}`,
                onClick: () => D(z.uid),
                className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-fg-dim transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/15 dark:hover:text-red-400",
                children: /* @__PURE__ */ e(Ot, { size: 13 })
              }
            )
          ]
        },
        z.uid
      )
    ) })
  ] });
}
const Rn = {
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm"
};
function Gt({
  name: t,
  src: s,
  size: n,
  status: a,
  className: i
}) {
  const o = ae(), d = n ?? o.size;
  return /* @__PURE__ */ r(
    "span",
    {
      className: c(
        "relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-surface bg-brand font-bold text-brand-foreground select-none",
        Rn[d],
        i
      ),
      children: [
        s ? /* @__PURE__ */ e("img", { src: s, alt: t, className: "h-full w-full rounded-full object-cover" }) : /* @__PURE__ */ e("span", { children: t.slice(0, 1).toUpperCase() }),
        a && /* @__PURE__ */ e(
          "span",
          {
            "aria-label": a,
            className: c(
              "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface",
              a === "online" ? "bg-emerald-500" : a === "busy" ? "bg-amber-500" : "bg-slate-400"
            )
          }
        )
      ]
    }
  );
}
function zi({
  people: t,
  max: s = 4,
  size: n
}) {
  const a = ae(), i = n ?? a.size, o = t.slice(0, s), d = t.length - o.length;
  return /* @__PURE__ */ r("div", { className: "flex items-center -space-x-2", children: [
    o.map((l) => /* @__PURE__ */ e(Gt, { name: l.name, src: l.src, size: i }, l.name)),
    d > 0 && /* @__PURE__ */ r(
      "span",
      {
        className: c(
          "inline-flex items-center justify-center rounded-full border-2 border-surface bg-muted font-bold text-fg-secondary",
          Rn[i]
        ),
        children: [
          "+",
          d
        ]
      }
    )
  ] });
}
function ji({
  label: t,
  value: s,
  prefix: n,
  suffix: a,
  delta: i,
  deltaTone: o = "success",
  icon: d,
  sparkline: l,
  className: u
}) {
  const f = (() => {
    if (!l || l.length < 2) return null;
    const m = 88, b = 32, v = Math.min(...l), h = Math.max(...l) - v || 1, x = l.map((D, N) => {
      const z = N / (l.length - 1) * m, E = b - 4 - (D - v) / h * (b - 8);
      return [z, E];
    }).map(([D, N], z) => `${z === 0 ? "M" : "L"}${D.toFixed(1)},${N.toFixed(1)}`).join(" "), y = `${x} L${m},${b} L0,${b} Z`;
    return { line: x, area: y, w: m, h: b };
  })(), p = o === "danger" ? "text-red-500" : o === "neutral" ? "text-fg-muted" : "text-brand";
  return /* @__PURE__ */ r("div", { className: c("tk-surface rounded-2xl p-4 transition-colors", u), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-xs font-semibold text-fg-muted", children: [
      /* @__PURE__ */ e("span", { children: t }),
      d && /* @__PURE__ */ e("span", { className: "inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-soft/80 text-brand dark:bg-brand/15", children: d })
    ] }),
    /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ r("div", { className: "flex items-baseline gap-1 font-mono text-2xl font-bold tracking-tight tabular-nums text-fg", children: [
        n && /* @__PURE__ */ e("span", { className: "text-sm font-semibold text-fg-muted", children: n }),
        /* @__PURE__ */ e("span", { children: s }),
        a && /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: a })
      ] }),
      f && /* @__PURE__ */ r(
        "svg",
        {
          width: f.w,
          height: f.h,
          viewBox: `0 0 ${f.w} ${f.h}`,
          className: c("shrink-0 overflow-visible", p),
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ e("path", { d: f.area, fill: "currentColor", fillOpacity: 0.12 }),
            /* @__PURE__ */ e("path", { d: f.line, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" })
          ]
        }
      )
    ] }),
    i && /* @__PURE__ */ e(
      "div",
      {
        className: c(
          "mt-1.5 text-xs font-semibold",
          o === "success" ? "text-emerald-600 dark:text-emerald-400" : o === "danger" ? "text-red-600 dark:text-red-400" : "text-fg-muted"
        ),
        children: i
      }
    )
  ] });
}
function tl({
  value: t,
  label: s,
  tone: n = "brand",
  size: a,
  variant: i = "line",
  striped: o = !1,
  className: d
}) {
  const l = ae(), u = a ?? l.size, f = Math.min(100, Math.max(0, t)), p = {
    brand: "bg-brand",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-red-500"
  }[n], m = {
    brand: "text-brand",
    success: "text-emerald-500",
    warning: "text-amber-500",
    danger: "text-red-500"
  }[n];
  if (i === "circle") {
    const v = u === "sm" ? 56 : u === "lg" ? 96 : 74, w = u === "sm" ? 5 : u === "lg" ? 7 : 6, h = (v - w) / 2, g = 2 * Math.PI * h, x = g * (1 - f / 100);
    return /* @__PURE__ */ r("div", { className: c("inline-flex flex-col items-center gap-1.5", d), children: [
      /* @__PURE__ */ r("div", { className: "relative inline-flex items-center justify-center", style: { width: v, height: v }, children: [
        /* @__PURE__ */ r("svg", { width: v, height: v, className: "-rotate-90", children: [
          /* @__PURE__ */ e(
            "circle",
            {
              cx: v / 2,
              cy: v / 2,
              r: h,
              fill: "none",
              strokeWidth: w,
              className: "stroke-muted"
            }
          ),
          /* @__PURE__ */ e(
            "circle",
            {
              cx: v / 2,
              cy: v / 2,
              r: h,
              fill: "none",
              strokeWidth: w,
              strokeDasharray: g,
              strokeDashoffset: x,
              strokeLinecap: "round",
              className: c("stroke-current transition-all duration-300", m)
            }
          )
        ] }),
        /* @__PURE__ */ r("span", { className: "absolute font-mono text-xs font-bold tabular-nums text-fg", children: [
          f,
          "%"
        ] })
      ] }),
      s && /* @__PURE__ */ e("span", { className: "text-xs font-medium text-fg-muted", children: s })
    ] });
  }
  const b = u === "sm" ? "h-1.5" : u === "lg" ? "h-3" : "h-2";
  return /* @__PURE__ */ r("div", { className: c("flex flex-col gap-1.5", d), children: [
    s !== void 0 && /* @__PURE__ */ r("div", { className: "flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ e("span", { className: "font-medium text-fg-secondary", children: s }),
      /* @__PURE__ */ r("span", { className: "font-mono font-semibold tabular-nums text-fg-muted", children: [
        f,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: c("w-full overflow-hidden rounded-full bg-muted", b), children: /* @__PURE__ */ e(
      "div",
      {
        className: c(
          "h-full rounded-full transition-all duration-300",
          p,
          o && "tk-progress-striped animate-tk-stripe"
        ),
        style: { width: `${f}%` }
      }
    ) })
  ] });
}
function vr({
  className: t
}) {
  return /* @__PURE__ */ e("div", { className: c("tk-skeleton-shimmer animate-tk-shimmer rounded-lg", t) });
}
function Si({
  icon: t,
  title: s,
  description: n,
  action: a,
  className: i
}) {
  return /* @__PURE__ */ r("div", { className: c("flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-subtle/40 px-6 py-10 text-center", i), children: [
    t && /* @__PURE__ */ e("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-surface text-fg-muted shadow-tk-xs", children: t }),
    /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-fg", children: s }),
    n && /* @__PURE__ */ e("p", { className: "mt-1 max-w-sm text-xs leading-relaxed text-fg-muted", children: n }),
    a && /* @__PURE__ */ e("div", { className: "mt-4", children: a })
  ] });
}
const rl = {
  neutral: {
    box: "border-line bg-subtle text-fg",
    icon: /* @__PURE__ */ e(Jt, { size: 16, className: "text-fg-muted" })
  },
  brand: {
    box: "border-brand-border bg-brand-soft/60 text-brand-hover dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200",
    icon: /* @__PURE__ */ e(Jt, { size: 16, className: "text-brand" })
  },
  info: {
    box: "border-sky-200 bg-sky-50/80 text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200",
    icon: /* @__PURE__ */ e(Jt, { size: 16, className: "text-sky-600 dark:text-sky-400" })
  },
  success: {
    box: "border-emerald-200 bg-emerald-50/80 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200",
    icon: /* @__PURE__ */ e(ar, { size: 16, className: "text-emerald-600 dark:text-emerald-400" })
  },
  warning: {
    box: "border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200",
    icon: /* @__PURE__ */ e(cs, { size: 16, className: "text-amber-600 dark:text-amber-400" })
  },
  danger: {
    box: "border-red-200 bg-red-50/80 text-red-900 dark:border-red-500/30 dark:bg-red-500/15 dark:text-red-200",
    icon: /* @__PURE__ */ e(yn, { size: 16, className: "text-red-600 dark:text-red-400" })
  }
};
function Di({
  tone: t = "info",
  title: s,
  description: n,
  action: a,
  closable: i = !1,
  onClose: o,
  banner: d = !1,
  className: l
}) {
  const [u, f] = C(!1);
  if (u) return null;
  const p = rl[t];
  return /* @__PURE__ */ r(
    "div",
    {
      role: "alert",
      className: c(
        "flex items-start gap-3 border px-4 py-3",
        d ? "rounded-none border-x-0" : "rounded-xl",
        p.box,
        l
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "mt-0.5 shrink-0", children: p.icon }),
        /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold leading-snug", children: s }),
          n && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs leading-relaxed opacity-85", children: n })
        ] }),
        a && /* @__PURE__ */ e("div", { className: "shrink-0", children: a }),
        i && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "关闭提示",
            onClick: () => {
              f(!0), o == null || o();
            },
            className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10",
            children: /* @__PURE__ */ e(le, { size: 14 })
          }
        )
      ]
    }
  );
}
function Ci({
  title: t,
  extra: s,
  items: n,
  columns: a = 2,
  bordered: i = !0,
  className: o
}) {
  const d = a === 1 ? "grid-cols-1" : a === 3 ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2";
  return /* @__PURE__ */ r("div", { className: c("w-full", o), children: [
    (t || s) && /* @__PURE__ */ r("div", { className: "mb-3 flex items-center justify-between gap-3", children: [
      t && /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-fg", children: t }),
      s
    ] }),
    /* @__PURE__ */ e(
      "dl",
      {
        className: c(
          "grid",
          d,
          i ? "overflow-hidden rounded-xl border border-line bg-surface shadow-tk-xs" : "gap-x-6 gap-y-4"
        ),
        children: n.map((l) => {
          const u = l.span === 3 ? "md:col-span-3" : l.span === 2 ? "md:col-span-2" : "";
          return i ? /* @__PURE__ */ r(
            "div",
            {
              className: c(
                "flex border-b border-r border-line last:border-b-0",
                u
              ),
              children: [
                /* @__PURE__ */ e("dt", { className: "w-[120px] shrink-0 bg-subtle/80 px-3.5 py-2.5 text-xs font-semibold text-fg-muted", children: l.label }),
                /* @__PURE__ */ e("dd", { className: "min-w-0 flex-1 px-3.5 py-2.5 text-[13px] font-medium text-fg", children: l.value })
              ]
            },
            l.key
          ) : /* @__PURE__ */ r("div", { className: c("min-w-0", u), children: [
            /* @__PURE__ */ e("dt", { className: "text-xs font-medium text-fg-muted", children: l.label }),
            /* @__PURE__ */ e("dd", { className: "mt-1 text-[13px] font-semibold text-fg", children: l.value })
          ] }, l.key);
        })
      }
    )
  ] });
}
const nl = {
  neutral: "border-line-strong bg-surface text-fg-muted",
  brand: "border-brand bg-brand-soft text-brand dark:bg-brand/20",
  success: "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  warning: "border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400",
  danger: "border-red-500 bg-red-500/15 text-red-600 dark:text-red-400",
  info: "border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400"
};
function Ei({
  items: t,
  className: s
}) {
  return /* @__PURE__ */ e("ol", { className: c("relative flex flex-col", s), children: t.map((n, a) => {
    const i = a === t.length - 1, o = n.tone ?? "brand";
    return /* @__PURE__ */ r("li", { className: "flex gap-3.5", children: [
      /* @__PURE__ */ r("div", { className: "flex flex-col items-center", children: [
        /* @__PURE__ */ r(
          "span",
          {
            className: c(
              "relative mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
              nl[o]
            ),
            children: [
              n.active && /* @__PURE__ */ e("span", { className: "absolute inset-0 animate-ping rounded-full bg-brand/35" }),
              n.icon ?? /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-current" })
            ]
          }
        ),
        !i && /* @__PURE__ */ e("span", { className: "my-1 w-[2px] flex-1 min-h-[24px] rounded-full bg-line" })
      ] }),
      /* @__PURE__ */ r("div", { className: c("min-w-0 flex-1", !i && "pb-5"), children: [
        /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
          /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: n.title }),
          n.time && /* @__PURE__ */ e("time", { className: "font-mono text-[11px] tabular-nums text-fg-dim", children: n.time })
        ] }),
        n.description && /* @__PURE__ */ e("p", { className: "mt-1 text-xs leading-relaxed text-fg-muted", children: n.description }),
        n.extra && /* @__PURE__ */ e("div", { className: "mt-2", children: n.extra })
      ] })
    ] }, n.id);
  }) });
}
const sl = {
  success: {
    ring: "bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
    icon: /* @__PURE__ */ e(ar, { size: 28 })
  },
  error: {
    ring: "bg-red-500/12 text-red-600 ring-red-500/20 dark:text-red-400",
    icon: /* @__PURE__ */ e(Tr, { size: 28 })
  },
  warning: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(Ir, { size: 28 })
  },
  info: {
    ring: "bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400",
    icon: /* @__PURE__ */ e(Jt, { size: 28 })
  },
  403: {
    ring: "bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400",
    icon: /* @__PURE__ */ e(bs, { size: 28 })
  },
  404: {
    ring: "bg-muted text-fg-muted ring-line",
    icon: /* @__PURE__ */ e("span", { className: "font-mono text-lg font-extrabold", children: "404" })
  },
  credits: {
    ring: "bg-brand/12 text-brand ring-brand/25",
    icon: /* @__PURE__ */ e(Be, { size: 28 })
  }
};
function al({
  status: t = "success",
  title: s,
  subtitle: n,
  icon: a,
  extra: i,
  children: o,
  className: d
}) {
  const l = sl[t];
  return /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "tk-surface flex flex-col items-center justify-center rounded-2xl px-6 py-10 text-center",
        d
      ),
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            className: c(
              "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-8",
              l.ring
            ),
            children: a ?? l.icon
          }
        ),
        /* @__PURE__ */ e("h3", { className: "text-base font-bold tracking-tight text-fg", children: s }),
        n && /* @__PURE__ */ e("p", { className: "mt-1.5 max-w-md text-xs leading-relaxed text-fg-muted", children: n }),
        i && /* @__PURE__ */ e("div", { className: "mt-5 flex flex-wrap items-center justify-center gap-2.5", children: i }),
        o && /* @__PURE__ */ e("div", { className: "mt-6 w-full max-w-lg rounded-xl border border-line bg-subtle/70 p-4 text-left text-xs text-fg-secondary", children: o })
      ]
    }
  );
}
const ll = {
  brand: "bg-gradient-to-r from-brand via-brand-hover to-brand-deep text-white",
  info: "bg-sky-600 text-white",
  warning: "bg-amber-500 text-slate-950",
  danger: "bg-red-600 text-white",
  success: "bg-emerald-600 text-white"
};
function Ii({
  tone: t = "brand",
  icon: s,
  children: n,
  action: a,
  closable: i = !0,
  onClose: o,
  className: d
}) {
  const [l, u] = C(!1);
  return l ? null : /* @__PURE__ */ r(
    "div",
    {
      role: "status",
      className: c(
        "flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-medium shadow-tk-sm",
        ll[t],
        d
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
          s && /* @__PURE__ */ e("span", { className: "shrink-0 opacity-90", children: s }),
          /* @__PURE__ */ e("span", { className: "truncate", children: n })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2", children: [
          a,
          i && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭公告",
              onClick: () => {
                u(!0), o == null || o();
              },
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md opacity-85 transition hover:bg-black/15 hover:opacity-100",
              children: /* @__PURE__ */ e(le, { size: 13 })
            }
          )
        ] })
      ]
    }
  );
}
function Ti({
  open: t,
  onClose: s,
  images: n,
  initialIndex: a = 0
}) {
  const [i, o] = C(a), [d, l] = C(1), [u, f] = C(0);
  if (se(() => {
    t && (o(a), l(1), f(0));
  }, [a, t]), se(() => {
    if (!t) return;
    const b = (v) => {
      v.key === "Escape" ? s() : v.key === "ArrowLeft" && n.length > 1 ? (o((w) => (w - 1 + n.length) % n.length), l(1), f(0)) : v.key === "ArrowRight" && n.length > 1 && (o((w) => (w + 1) % n.length), l(1), f(0));
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [n.length, s, t]), !t || n.length === 0 || typeof document > "u") return null;
  const p = n[i] ?? n[0], m = ge(null);
  return xe(
    /* @__PURE__ */ r(
      "div",
      {
        "data-theme": m.isDark ? "dark" : "light",
        style: m.themeStyle,
        className: c(
          m.isDark && "dark",
          "fixed inset-0 z-[9500] flex flex-col items-center justify-center bg-slate-950/88 p-6 backdrop-blur-md animate-tk-fade-in"
        ),
        children: [
          /* @__PURE__ */ r("div", { className: "fixed right-5 top-5 z-20 flex items-center gap-2", children: [
            /* @__PURE__ */ r("span", { className: "rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white/90", children: [
              i + 1,
              " / ",
              n.length
            ] }),
            /* @__PURE__ */ e(
              Ze,
              {
                label: "关闭预览",
                variant: "secondary",
                size: "sm",
                onClick: s,
                className: "border-white/15 bg-white/10 text-white hover:bg-white/20",
                children: /* @__PURE__ */ e(le, { size: 15 })
              }
            )
          ] }),
          n.length > 1 && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "上一张",
                onClick: () => {
                  o((b) => (b - 1 + n.length) % n.length), l(1), f(0);
                },
                className: "fixed left-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20",
                children: /* @__PURE__ */ e(Dr, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "下一张",
                onClick: () => {
                  o((b) => (b + 1) % n.length), l(1), f(0);
                },
                className: "fixed right-5 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20",
                children: /* @__PURE__ */ e(qe, { size: 20 })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "flex max-h-[78vh] max-w-[88vw] items-center justify-center overflow-hidden", children: /* @__PURE__ */ e(
            "img",
            {
              src: p.src,
              alt: p.alt ?? "图片预览",
              style: { transform: `scale(${d}) rotate(${u}deg)` },
              className: "max-h-[76vh] max-w-[84vw] rounded-xl object-contain shadow-2xl transition-transform duration-200"
            }
          ) }),
          p.caption && /* @__PURE__ */ e("div", { className: "mt-3 text-xs font-medium text-white/80", children: p.caption }),
          /* @__PURE__ */ r("div", { className: "fixed bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-slate-900/90 px-3 py-1.5 text-white shadow-xl backdrop-blur", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "缩小",
                onClick: () => l((b) => Math.max(0.5, Number((b - 0.25).toFixed(2)))),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15",
                children: /* @__PURE__ */ e(us, { size: 15 })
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
                onClick: () => l((b) => Math.min(3, Number((b + 0.25).toFixed(2)))),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15",
                children: /* @__PURE__ */ e(ms, { size: 15 })
              }
            ),
            /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-white/20" }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "旋转 90 度",
                onClick: () => f((b) => b + 90),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15",
                children: /* @__PURE__ */ e(fs, { size: 15 })
              }
            )
          ] })
        ]
      }
    ),
    document.body
  );
}
const il = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-[1060px]"
};
function ir({
  open: t,
  onOpenChange: s,
  title: n,
  description: a,
  headerExtra: i,
  hideHeader: o = !1,
  size: d = "md",
  tone: l = "default",
  closeOnBackdrop: u = !0,
  closeOnEsc: f = !0,
  mobileSheet: p = !0,
  footer: m,
  children: b,
  className: v,
  bodyClassName: w,
  testId: h
}) {
  const g = Me(), { isCompact: x } = lr(), y = p && x;
  if (se(() => {
    if (!t || !f) return;
    const N = (z) => {
      z.key === "Escape" && s(!1);
    };
    return document.addEventListener("keydown", N), () => document.removeEventListener("keydown", N);
  }, [f, t, s]), !t || typeof document > "u") return null;
  const D = ge(null);
  return xe(
    /* @__PURE__ */ r(
      "div",
      {
        "data-theme": D.isDark ? "dark" : "light",
        style: D.themeStyle,
        className: c(
          D.isDark && "dark",
          "fixed inset-0 z-[5000] flex",
          y ? "items-end justify-center p-0" : "items-center justify-center p-4"
        ),
        children: [
          /* @__PURE__ */ e(
            "div",
            {
              "aria-hidden": "true",
              onClick: () => u && s(!1),
              className: "fixed inset-0 bg-slate-950/55 backdrop-blur-[3px] animate-tk-fade-in"
            }
          ),
          /* @__PURE__ */ r(
            "div",
            {
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": !o && n ? g : void 0,
              "data-testid": h,
              "data-presentation": y ? "sheet" : "dialog",
              className: c(
                "relative z-10 flex w-full flex-col overflow-hidden border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
                y ? "max-h-[88dvh] rounded-t-[22px] rounded-b-none border-b-0 animate-tk-slide-up" : c("rounded-2xl animate-tk-dialog-in", il[d]),
                v
              ),
              children: [
                y && /* @__PURE__ */ e("div", { className: "flex shrink-0 justify-center pt-2.5 pb-1", children: /* @__PURE__ */ e("span", { className: "h-1 w-9 rounded-full bg-line-strong" }) }),
                !o && /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-4 border-b border-line px-5 py-4", children: [
                  /* @__PURE__ */ r("div", { className: "flex min-w-0 items-start gap-3", children: [
                    l !== "default" && /* @__PURE__ */ e(
                      "span",
                      {
                        className: c(
                          "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                          l === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                        ),
                        children: /* @__PURE__ */ e(Ir, { size: 16 })
                      }
                    ),
                    /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ e("h2", { id: g, className: "text-base font-bold text-fg", children: n }),
                      a && /* @__PURE__ */ e("p", { className: "mt-1 text-xs text-fg-muted", children: a })
                    ] })
                  ] }),
                  /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-2", children: [
                    i,
                    /* @__PURE__ */ e(Ze, { label: "关闭对话框", size: "sm", onClick: () => s(!1), children: /* @__PURE__ */ e(le, { size: 16 }) })
                  ] })
                ] }),
                /* @__PURE__ */ e("div", { className: c("max-h-[78vh] overflow-y-auto px-5 py-5 tk-scrollbar", w), children: b }),
                m && /* @__PURE__ */ e(
                  "div",
                  {
                    className: c(
                      "flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3.5",
                      y && "pb-[max(0.85rem,env(safe-area-inset-bottom))]"
                    ),
                    children: m
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    document.body
  );
}
function Li({
  open: t = !0,
  title: s,
  message: n,
  confirmLabel: a = "确认",
  cancelLabel: i = "取消",
  danger: o = !1,
  onConfirm: d,
  onClose: l,
  testId: u
}) {
  const [f, p] = C(!1);
  return /* @__PURE__ */ e(
    ir,
    {
      open: t,
      onOpenChange: (b) => !b && !f && l(),
      title: s,
      size: "sm",
      tone: o ? "danger" : "default",
      testId: u,
      footer: /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(X, { variant: "secondary", size: "sm", disabled: f, onClick: l, children: i }),
        /* @__PURE__ */ e(
          X,
          {
            variant: o ? "danger" : "primary",
            size: "sm",
            loading: f,
            onClick: async () => {
              if (!f) {
                p(!0);
                try {
                  await d(), l();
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
      children: /* @__PURE__ */ e("div", { className: "text-[13px] leading-relaxed text-fg-secondary", children: n })
    }
  );
}
function Mi({
  open: t = !0,
  title: s,
  label: n,
  initialValue: a = "",
  placeholder: i,
  confirmLabel: o = "确认",
  cancelLabel: d = "取消",
  maxLength: l = 60,
  onSubmit: u,
  onClose: f,
  testId: p
}) {
  const [m, b] = C(a), [v, w] = C(!1), h = W(null);
  se(() => {
    t && (b(a), window.setTimeout(() => {
      var x, y;
      (x = h.current) == null || x.focus(), (y = h.current) == null || y.select();
    }, 20));
  }, [a, t]);
  const g = async (x) => {
    x.preventDefault();
    const y = m.trim();
    if (!(!y || v)) {
      w(!0);
      try {
        await u(y), f();
      } catch {
      } finally {
        w(!1);
      }
    }
  };
  return /* @__PURE__ */ e(
    ir,
    {
      open: t,
      onOpenChange: (x) => !x && !v && f(),
      title: s,
      size: "sm",
      testId: p,
      footer: /* @__PURE__ */ r(oe, { children: [
        /* @__PURE__ */ e(X, { variant: "secondary", size: "sm", disabled: v, onClick: f, children: d }),
        /* @__PURE__ */ e(
          X,
          {
            variant: "primary",
            size: "sm",
            loading: v,
            disabled: !m.trim(),
            onClick: (x) => void g(x),
            children: o
          }
        )
      ] }),
      children: /* @__PURE__ */ r("form", { onSubmit: g, className: "space-y-2", children: [
        /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-fg-secondary", children: n }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: h,
            type: "text",
            value: m,
            maxLength: l,
            placeholder: i,
            onChange: (x) => b(x.target.value),
            className: "h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-[13px] text-fg shadow-tk-inset transition-all placeholder:text-fg-dim focus:border-brand focus:outline-none focus:ring-[3px] focus:ring-brand/15"
          }
        )
      ] })
    }
  );
}
const ol = {
  sm: "max-w-[min(20rem,calc(100vw-24px))]",
  md: "max-w-[min(28rem,calc(100vw-24px))]",
  lg: "max-w-[min(36rem,calc(100vw-24px))]"
};
function Fn({
  open: t,
  onClose: s,
  title: n,
  description: a,
  side: i = "right",
  size: o = "md",
  maskClosable: d = !0,
  footer: l,
  children: u
}) {
  if (se(() => {
    if (!t) return;
    const b = (v) => {
      v.key === "Escape" && s();
    };
    return document.addEventListener("keydown", b), () => document.removeEventListener("keydown", b);
  }, [t, s]), !t || typeof document > "u") return null;
  const f = ge(null), p = i === "top" || i === "bottom", m = o === "sm" ? "max-h-[36vh]" : o === "lg" ? "max-h-[76vh]" : "max-h-[54vh]";
  return xe(
    /* @__PURE__ */ r(
      "div",
      {
        "data-theme": f.isDark ? "dark" : "light",
        style: f.themeStyle,
        className: c(
          f.isDark && "dark",
          "fixed inset-0 z-[5000] flex",
          p && "flex-col"
        ),
        children: [
          /* @__PURE__ */ e(
            "div",
            {
              "aria-hidden": "true",
              onClick: () => d && s(),
              className: "fixed inset-0 bg-slate-950/55 backdrop-blur-[3px] animate-tk-fade-in"
            }
          ),
          /* @__PURE__ */ r(
            "aside",
            {
              role: "dialog",
              "aria-modal": "true",
              className: c(
                "relative z-10 flex flex-col border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
                p ? c("w-full", m) : c("h-full w-full", ol[o]),
                i === "right" && "ml-auto border-l animate-tk-slide-right",
                i === "left" && "mr-auto border-r animate-tk-slide-left",
                i === "top" && "mb-auto border-b animate-tk-slide-down",
                i === "bottom" && "mt-auto border-t animate-tk-slide-up"
              ),
              children: [
                /* @__PURE__ */ r("header", { className: "flex items-start justify-between gap-3 border-b border-line px-5 py-4", children: [
                  /* @__PURE__ */ r("div", { children: [
                    /* @__PURE__ */ e("h2", { className: "text-base font-bold text-fg", children: n }),
                    a && /* @__PURE__ */ e("p", { className: "mt-0.5 text-xs text-fg-muted", children: a })
                  ] }),
                  /* @__PURE__ */ e(Ze, { label: "关闭抽屉", size: "sm", onClick: s, children: /* @__PURE__ */ e(le, { size: 16 }) })
                ] }),
                /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto px-5 py-5 tk-scrollbar", children: u }),
                l && /* @__PURE__ */ e("footer", { className: "flex items-center justify-end gap-2 border-t border-line px-5 py-3.5", children: l })
              ]
            }
          )
        ]
      }
    ),
    document.body
  );
}
const On = {
  bottom: "origin-top animate-tk-menu-in",
  top: "origin-bottom animate-tk-menu-in-up",
  left: "origin-right animate-tk-menu-in-left",
  right: "origin-left animate-tk-menu-in-right"
}, dl = {
  bottom: "origin-top animate-tk-tooltip-in",
  top: "origin-bottom animate-tk-tooltip-in-up",
  left: "origin-right animate-tk-tooltip-in-left",
  right: "origin-left animate-tk-tooltip-in-right"
}, cl = {
  bottom: "-top-[5px] left-1/2 -translate-x-1/2 border-l border-t",
  top: "-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r",
  right: "-left-[5px] top-1/2 -translate-y-1/2 border-b border-l",
  left: "-right-[5px] top-1/2 -translate-y-1/2 border-r border-t"
};
function Ai({
  trigger: t,
  title: s,
  content: n,
  placement: a = "bottom",
  align: i = "center",
  showArrow: o = !0,
  className: d
}) {
  const [l, u] = C(!1), f = W(null), p = W(null), m = Ie({
    open: l,
    triggerRef: f,
    floatingRef: p,
    onClose: () => u(!1),
    placement: a,
    align: i,
    offset: o ? 10 : 6,
    minWidth: 240,
    estimatedHeight: 160
  }), b = l ? ge(f.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("span", { ref: f, className: "inline-flex", onClick: () => u((v) => !v), children: t }),
    l && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: p,
          "data-theme": b.isDark ? "dark" : "light",
          "data-placement": m.placement,
          style: {
            ...b.themeStyle,
            position: "fixed",
            top: m.top,
            left: m.left,
            visibility: m.ready ? "visible" : "hidden"
          },
          className: c(
            b.isDark && "dark",
            "z-[9999] w-72 rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            On[m.placement],
            d
          ),
          children: [
            o && /* @__PURE__ */ e(
              "span",
              {
                "aria-hidden": "true",
                className: c(
                  "pointer-events-none absolute h-2.5 w-2.5 rotate-45 border-line bg-elevated",
                  cl[m.placement]
                )
              }
            ),
            s && /* @__PURE__ */ e("div", { className: "mb-1.5 text-[13px] font-bold text-fg", children: s }),
            /* @__PURE__ */ e("div", { className: "text-xs leading-relaxed text-fg-secondary", children: n })
          ]
        }
      ),
      document.body
    )
  ] });
}
function ul({
  trigger: t,
  items: s,
  align: n = "end"
}) {
  const [a, i] = C(!1), o = W(null), d = W(null), l = Ie({
    open: a,
    triggerRef: o,
    floatingRef: d,
    onClose: () => i(!1),
    align: n,
    minWidth: 210,
    estimatedHeight: 200
  }), u = a ? ge(o.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("span", { ref: o, className: "inline-flex", onClick: () => i((f) => !f), children: t }),
    a && typeof document < "u" && xe(
      /* @__PURE__ */ e(
        "div",
        {
          ref: d,
          role: "menu",
          "data-theme": u.isDark ? "dark" : "light",
          style: {
            ...u.themeStyle,
            position: "fixed",
            top: l.top,
            left: l.left,
            visibility: l.ready ? "visible" : "hidden"
          },
          className: c(
            u.isDark && "dark",
            "z-[9999] min-w-[210px] rounded-xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md tk-menu-stagger",
            l.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: s.map((f) => /* @__PURE__ */ r("div", { children: [
            f.dividerBefore && /* @__PURE__ */ e("div", { className: "my-1 border-t border-line" }),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                role: "menuitem",
                "data-testid": f.testId,
                disabled: f.disabled,
                onClick: () => {
                  var p;
                  f.disabled || ((p = f.onSelect) == null || p.call(f), i(!1));
                },
                className: c(
                  "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-all duration-150 active:scale-[0.985]",
                  f.danger ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/15" : "text-fg-secondary hover:bg-muted hover:text-fg",
                  f.disabled && "cursor-not-allowed opacity-45"
                ),
                children: [
                  f.checked !== void 0 ? /* @__PURE__ */ e("span", { className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-brand", children: f.checked && /* @__PURE__ */ e(ke, { size: 13, strokeWidth: 2.5, className: "animate-tk-check-pop" }) }) : f.icon && /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 opacity-80 transition-transform duration-150 group-hover:scale-105", children: f.icon }),
                  /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ e("span", { className: "block font-medium leading-tight", children: f.label }),
                    f.description && /* @__PURE__ */ e("span", { className: "mt-0.5 block text-[11px] text-fg-muted", children: f.description })
                  ] }),
                  f.shortcut && /* @__PURE__ */ e("kbd", { className: "rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted", children: f.shortcut })
                ]
              }
            )
          ] }, f.id))
        }
      ),
      document.body
    )
  ] });
}
function _i({
  label: t,
  shortcut: s,
  placement: n = "top",
  children: a
}) {
  const [i, o] = C(!1), d = W(null), l = W(null), u = Ie({
    open: i,
    triggerRef: d,
    floatingRef: l,
    placement: n,
    align: "center",
    offset: 8,
    estimatedHeight: 32
  });
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: d,
        className: "inline-flex",
        onMouseEnter: () => o(!0),
        onMouseLeave: () => o(!1),
        onFocus: () => o(!0),
        onBlur: () => o(!1),
        children: a
      }
    ),
    i && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: l,
          role: "tooltip",
          style: {
            position: "fixed",
            top: u.top,
            left: u.left,
            visibility: u.ready ? "visible" : "hidden"
          },
          className: c(
            "pointer-events-none z-[9999] inline-flex max-w-xs items-center gap-2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-tk-sm dark:bg-slate-100 dark:text-slate-900",
            dl[u.placement]
          ),
          children: [
            /* @__PURE__ */ e("span", { children: t }),
            s && /* @__PURE__ */ e("kbd", { className: "rounded bg-white/15 px-1 py-0.5 font-mono text-[10px] text-white/90 dark:bg-slate-900/15 dark:text-slate-900", children: s })
          ]
        }
      ),
      document.body
    )
  ] });
}
function $i({
  title: t,
  description: s,
  confirmText: n = "确认",
  cancelText: a = "取消",
  tone: i = "danger",
  onConfirm: o,
  onCancel: d,
  placement: l = "bottom",
  align: u = "end",
  children: f
}) {
  const [p, m] = C(!1), b = W(null), v = W(null), w = Ie({
    open: p,
    triggerRef: b,
    floatingRef: v,
    onClose: () => m(!1),
    placement: l,
    align: u,
    minWidth: 260,
    estimatedHeight: 130
  }), h = p ? ge(b.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e("span", { ref: b, className: "inline-flex", onClick: () => m((g) => !g), children: f }),
    p && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: v,
          role: "alertdialog",
          "data-theme": h.isDark ? "dark" : "light",
          style: {
            ...h.themeStyle,
            position: "fixed",
            top: w.top,
            left: w.left,
            visibility: w.ready ? "visible" : "hidden"
          },
          className: c(
            h.isDark && "dark",
            "z-[9999] w-[280px] rounded-xl border border-line bg-elevated p-3.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            On[w.placement]
          ),
          children: [
            /* @__PURE__ */ r("div", { className: "flex items-start gap-2.5", children: [
              /* @__PURE__ */ e(
                "span",
                {
                  className: c(
                    "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg",
                    i === "danger" ? "bg-red-500/15 text-red-600 dark:text-red-400" : i === "warning" ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-brand-soft text-brand"
                  ),
                  children: /* @__PURE__ */ e(Ir, { size: 13 })
                }
              ),
              /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: t }),
                s && /* @__PURE__ */ e("p", { className: "mt-1 text-xs leading-relaxed text-fg-muted", children: s })
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "mt-3 flex items-center justify-end gap-2", children: [
              /* @__PURE__ */ e(
                X,
                {
                  size: "sm",
                  variant: "ghost",
                  onClick: () => {
                    d == null || d(), m(!1);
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
                    o == null || o(), m(!1);
                  },
                  children: n
                }
              )
            ] })
          ]
        }
      ),
      document.body
    )
  ] });
}
const Un = ln(null);
function Pi() {
  const t = on(Un);
  if (!t) throw new Error("useToast must be used within ToastProvider");
  return t;
}
const ml = {
  neutral: "bg-slate-400",
  brand: "bg-brand",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500"
};
function fl({ items: t, onDismiss: s, className: n }) {
  if (typeof document > "u" || t.length === 0) return null;
  const a = ge(null);
  return xe(
    /* @__PURE__ */ e(
      "div",
      {
        "aria-live": "polite",
        className: c(
          "pointer-events-none fixed right-4 top-14 z-[9999] flex w-80 max-w-[calc(100vw-32px)] flex-col gap-2",
          n
        ),
        children: t.map((i) => /* @__PURE__ */ r(
          "div",
          {
            "data-theme": a.isDark ? "dark" : "light",
            style: a.themeStyle,
            className: c(
              a.isDark && "dark",
              "pointer-events-auto flex items-start gap-2.5 rounded-xl border border-line bg-elevated p-3 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-toast-in"
            ),
            children: [
              /* @__PURE__ */ e("span", { className: c("mt-1.5 h-2 w-2 shrink-0 rounded-full", ml[i.tone ?? "brand"]) }),
              /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ e("div", { className: "text-[13px] font-semibold text-fg", children: i.title }),
                i.description && /* @__PURE__ */ e("div", { className: "mt-0.5 text-xs text-fg-muted", children: i.description }),
                i.action && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var o;
                      (o = i.action) == null || o.onClick(), s(i.id);
                    },
                    className: "mt-1.5 inline-flex items-center rounded-md bg-brand px-2 py-0.5 text-[11px] font-semibold text-brand-foreground transition hover:bg-brand-hover",
                    children: i.action.label
                  }
                )
              ] }),
              /* @__PURE__ */ e(Ze, { label: "关闭通知", size: "sm", onClick: () => s(i.id), children: /* @__PURE__ */ e(le, { size: 13 }) })
            ]
          },
          i.id
        ))
      }
    ),
    document.body
  );
}
function Bi({ children: t }) {
  const [s, n] = C([]), a = Kr((o) => {
    n((d) => d.filter((l) => l.id !== o));
  }, []), i = Kr(
    (o) => {
      const d = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      n((u) => [...u, { ...o, id: d }]);
      const l = o.duration ?? 3800;
      l > 0 && window.setTimeout(() => a(d), l);
    },
    [a]
  );
  return /* @__PURE__ */ r(Un.Provider, { value: { push: i, dismiss: a }, children: [
    t,
    /* @__PURE__ */ e(fl, { items: s, onDismiss: a, className: "top-4" })
  ] });
}
function Ri({
  open: t,
  onClose: s,
  items: n,
  placeholder: a = "搜索组件、命令或页面..."
}) {
  const [i, o] = C(""), d = W(null);
  if (se(() => {
    if (!t) {
      o("");
      return;
    }
    requestAnimationFrame(() => {
      var m;
      return (m = d.current) == null ? void 0 : m.focus();
    });
    const p = (m) => {
      m.key === "Escape" && s();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, [t, s]), !t || typeof document > "u") return null;
  const l = i.trim().toLowerCase(), u = l ? n.filter((p) => `${p.label} ${p.description ?? ""} ${p.group ?? ""}`.toLowerCase().includes(l)) : n, f = ge(null);
  return xe(
    /* @__PURE__ */ r(
      "div",
      {
        "data-theme": f.isDark ? "dark" : "light",
        style: f.themeStyle,
        className: c(
          f.isDark && "dark",
          "fixed inset-0 z-[6000] flex items-start justify-center px-4 pt-[12vh]"
        ),
        children: [
          /* @__PURE__ */ e(
            "div",
            {
              "aria-hidden": "true",
              onClick: s,
              className: "fixed inset-0 bg-slate-950/50 backdrop-blur-[2px] animate-tk-fade-in"
            }
          ),
          /* @__PURE__ */ r(
            "div",
            {
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "命令面板",
              className: "relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg animate-tk-dialog-in",
              children: [
                /* @__PURE__ */ r("div", { className: "flex h-12 items-center gap-2.5 border-b border-line px-4", children: [
                  /* @__PURE__ */ e(ut, { size: 16, className: "shrink-0 text-fg-dim" }),
                  /* @__PURE__ */ e(
                    "input",
                    {
                      ref: d,
                      value: i,
                      onChange: (p) => o(p.target.value),
                      placeholder: a,
                      className: "h-full w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-dim"
                    }
                  ),
                  /* @__PURE__ */ e("kbd", { className: "rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-muted", children: "ESC" })
                ] }),
                /* @__PURE__ */ e("div", { className: "max-h-[360px] overflow-y-auto p-2 tk-scrollbar", children: u.length === 0 ? /* @__PURE__ */ e("div", { className: "py-10 text-center text-xs text-fg-muted", children: "没有找到匹配项" }) : u.map((p) => /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var m;
                      (m = p.onSelect) == null || m.call(p), s();
                    },
                    className: "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-muted",
                    children: [
                      /* @__PURE__ */ e("span", { className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-subtle text-fg-muted", children: p.icon ?? /* @__PURE__ */ e(qe, { size: 14 }) }),
                      /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
                        /* @__PURE__ */ e("span", { className: "block truncate text-[13px] font-semibold text-fg", children: p.label }),
                        p.description && /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: p.description })
                      ] }),
                      p.group && /* @__PURE__ */ e("span", { className: "rounded-md bg-subtle px-2 py-0.5 text-[10px] font-medium text-fg-dim", children: p.group })
                    ]
                  },
                  p.id
                )) })
              ]
            }
          )
        ]
      }
    ),
    document.body
  );
}
const tt = [];
let bl = 1, Qt = !1;
function tn(t) {
  if (t.key !== "Escape" || tt.length === 0) return;
  let s = tt[0];
  for (let n = 1; n < tt.length; n += 1) {
    const a = tt[n];
    (a.priority > s.priority || a.priority === s.priority && a.id > s.id) && (s = a);
  }
  t.preventDefault(), t.stopImmediatePropagation(), t.stopPropagation(), s.handler();
}
function rn() {
  typeof window > "u" || (tt.length > 0 && !Qt ? (window.addEventListener("keydown", tn, !0), Qt = !0) : tt.length === 0 && Qt && (window.removeEventListener("keydown", tn, !0), Qt = !1));
}
function Et(t, s, n = 50) {
  const a = W(s);
  a.current = s, se(() => {
    if (!t) return;
    const i = bl++, o = {
      id: i,
      priority: n,
      handler: () => a.current()
    };
    return tt.push(o), rn(), () => {
      const d = tt.findIndex((l) => l.id === i);
      d >= 0 && tt.splice(d, 1), rn();
    };
  }, [t, n]);
}
function pl({
  items: t,
  activeId: s,
  onChange: n,
  className: a
}) {
  const i = t.filter((o) => o.showInBottomBar !== !1).slice(0, 5);
  return /* @__PURE__ */ e(
    "nav",
    {
      "aria-label": "底部主导航",
      "data-testid": "bottom-nav-bar",
      className: c(
        "flex shrink-0 items-center justify-around border-t border-line bg-surface/95 px-1.5 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] backdrop-blur-md",
        a
      ),
      children: i.map((o) => {
        const d = o.id === s;
        return /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            disabled: o.disabled,
            "data-testid": o.testId,
            "aria-current": d ? "page" : void 0,
            onClick: () => n(o.id),
            className: c(
              "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors",
              o.disabled && "cursor-not-allowed opacity-40"
            ),
            children: [
              /* @__PURE__ */ r(
                "span",
                {
                  className: c(
                    "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200",
                    d ? "bg-brand-soft text-brand dark:bg-brand/25 dark:text-indigo-200" : "text-fg-muted group-hover:bg-subtle group-hover:text-fg"
                  ),
                  children: [
                    o.icon,
                    o.badge !== void 0 && o.badge !== null && o.badge !== 0 && /* @__PURE__ */ e("span", { style: { color: "#ffffff" }, className: "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9.5px] font-bold leading-none text-white", children: o.badge })
                  ]
                }
              ),
              /* @__PURE__ */ e(
                "span",
                {
                  className: c(
                    "max-w-full truncate px-1 text-[10.5px] leading-tight transition-colors",
                    d ? "font-semibold text-brand dark:text-indigo-200" : "font-medium text-fg-muted"
                  ),
                  children: o.shortLabel ?? o.label
                }
              )
            ]
          },
          o.id
        );
      })
    }
  );
}
function xl({
  items: t,
  activeId: s,
  onChange: n,
  header: a,
  fab: i,
  footer: o,
  className: d
}) {
  return /* @__PURE__ */ r(
    "aside",
    {
      "aria-label": "平板导航轨",
      "data-testid": "navigation-rail",
      className: c(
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
        i && /* @__PURE__ */ e("div", { className: "mt-3 mb-2.5", children: i }),
        /* @__PURE__ */ e("nav", { className: "flex w-full flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5 tk-scrollbar", children: t.map((l) => {
          const u = l.id === s;
          return /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              disabled: l.disabled,
              title: l.label,
              "data-testid": l.testId,
              "aria-current": u ? "page" : void 0,
              onClick: () => n(l.id),
              className: c(
                "group flex w-full flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors",
                l.disabled && "cursor-not-allowed opacity-40"
              ),
              children: [
                /* @__PURE__ */ r(
                  "span",
                  {
                    className: c(
                      "relative inline-flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200",
                      u ? "bg-brand-soft text-brand dark:bg-brand/25 dark:text-indigo-200" : "text-fg-muted group-hover:bg-muted group-hover:text-fg"
                    ),
                    children: [
                      l.icon,
                      l.badge !== void 0 && l.badge !== null && l.badge !== 0 && /* @__PURE__ */ e("span", { style: { color: "#ffffff" }, className: "absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand px-1 text-[9.5px] font-bold leading-none text-white", children: l.badge })
                    ]
                  }
                ),
                /* @__PURE__ */ e(
                  "span",
                  {
                    className: c(
                      "max-w-full truncate px-0.5 text-[10.5px] leading-tight",
                      u ? "font-semibold text-brand dark:text-indigo-200" : "font-medium text-fg-muted"
                    ),
                    children: l.shortLabel ?? l.label
                  }
                )
              ]
            },
            l.id
          );
        }) }),
        o && /* @__PURE__ */ e("div", { className: "mt-2 flex w-full flex-col items-center border-t border-line px-1.5 pt-2", children: o })
      ]
    }
  );
}
function hl({
  open: t,
  onOpenChange: s,
  title: n,
  description: a,
  footer: i,
  children: o,
  dismissible: d = !0,
  bodyClassName: l,
  className: u,
  testId: f
}) {
  const [p, m] = C(0), b = W(null);
  if (Et(t && d, () => s(!1), 65), !t || typeof document > "u") return null;
  const v = ge(null), w = (x) => {
    d && (b.current = x.clientY, x.currentTarget.setPointerCapture(x.pointerId));
  }, h = (x) => {
    if (b.current === null) return;
    const y = Math.max(0, x.clientY - b.current);
    m(y);
  }, g = () => {
    if (b.current === null) return;
    const x = p > 88;
    b.current = null, m(0), x && s(!1);
  };
  return xe(
    /* @__PURE__ */ r(
      "div",
      {
        "data-theme": v.isDark ? "dark" : "light",
        style: v.themeStyle,
        className: c(
          v.isDark && "dark",
          "fixed inset-0 z-[5200] flex items-end justify-center"
        ),
        children: [
          /* @__PURE__ */ e(
            "div",
            {
              "aria-hidden": "true",
              onClick: () => d && s(!1),
              className: "fixed inset-0 bg-slate-950/55 backdrop-blur-[2px] animate-tk-fade-in"
            }
          ),
          /* @__PURE__ */ r(
            "div",
            {
              role: "dialog",
              "aria-modal": "true",
              "data-testid": f,
              style: p > 0 ? { transform: `translateY(${p}px)` } : void 0,
              className: c(
                "relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[22px] border-x border-t border-line bg-elevated text-fg shadow-tk-lg dark:shadow-tk-dark-lg",
                p === 0 && "animate-tk-slide-up transition-transform duration-200",
                u
              ),
              children: [
                /* @__PURE__ */ e(
                  "div",
                  {
                    onPointerDown: w,
                    onPointerMove: h,
                    onPointerUp: g,
                    onPointerCancel: g,
                    className: "flex shrink-0 cursor-grab touch-none flex-col items-center pt-2.5 pb-1 active:cursor-grabbing",
                    children: /* @__PURE__ */ e("span", { className: "h-1 w-9 rounded-full bg-line-strong" })
                  }
                ),
                (n || a) && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-start justify-between gap-3 border-b border-line px-4 pt-1 pb-3", children: [
                  /* @__PURE__ */ r("div", { className: "min-w-0", children: [
                    n && /* @__PURE__ */ e("h2", { className: "text-[15px] font-bold text-fg", children: n }),
                    a && /* @__PURE__ */ e("p", { className: "mt-0.5 text-xs text-fg-muted", children: a })
                  ] }),
                  d && /* @__PURE__ */ e(Ze, { label: "关闭", size: "sm", onClick: () => s(!1), children: /* @__PURE__ */ e(le, { size: 16 }) })
                ] }),
                /* @__PURE__ */ e("div", { className: c("min-h-0 flex-1 overflow-y-auto px-4 py-4 tk-scrollbar", l), children: o }),
                i && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center justify-end gap-2 border-t border-line px-4 pt-3 pb-[max(0.85rem,env(safe-area-inset-bottom))]", children: i })
              ]
            }
          )
        ]
      }
    ),
    document.body
  );
}
function Fi({
  open: t,
  onOpenChange: s,
  title: n,
  description: a,
  size: i = "md",
  footer: o,
  children: d,
  bodyClassName: l,
  className: u,
  testId: f
}) {
  const { isCompact: p } = lr();
  return p ? /* @__PURE__ */ e(
    hl,
    {
      open: t,
      onOpenChange: s,
      title: n,
      description: a,
      footer: o,
      bodyClassName: l,
      className: u,
      testId: f,
      children: d
    }
  ) : /* @__PURE__ */ e(
    ir,
    {
      open: t,
      onOpenChange: s,
      title: n,
      description: a,
      size: i,
      footer: o,
      bodyClassName: l,
      className: u,
      testId: f,
      children: d
    }
  );
}
function gl({
  brand: t,
  compactBrand: s,
  items: n,
  activeId: a,
  onChange: i,
  createLabel: o = "新建",
  onCreate: d,
  topbarLeft: l,
  topbarRight: u,
  sidebarExtra: f,
  sidebarFooter: p,
  forceWidthClass: m,
  children: b,
  className: v
}) {
  const w = W(null), h = Ka(w), g = m ?? h.widthClass, [x, y] = C(!1), D = (z) => {
    i(z), y(!1);
  }, N = /* @__PURE__ */ r("div", { className: "flex h-full flex-col", children: [
    d && /* @__PURE__ */ e("div", { className: "p-3", children: /* @__PURE__ */ e(
      X,
      {
        variant: "primary",
        size: "sm",
        block: !0,
        leadingIcon: /* @__PURE__ */ e(Pe, { size: 14 }),
        onClick: () => {
          y(!1), d();
        },
        children: o
      }
    ) }),
    /* @__PURE__ */ r("nav", { className: "flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3 tk-scrollbar", "aria-label": "主导航", children: [
      n.map((z) => {
        const E = z.id === a;
        return /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            disabled: z.disabled,
            "data-testid": z.testId,
            "aria-current": E ? "page" : void 0,
            onClick: () => D(z.id),
            className: c(
              "flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[13px] font-medium transition",
              E ? "bg-brand-soft/80 font-semibold text-brand-hover dark:bg-brand/20 dark:text-indigo-200" : "text-fg-secondary hover:bg-muted hover:text-fg",
              z.disabled && "cursor-not-allowed opacity-45"
            ),
            children: [
              /* @__PURE__ */ r("span", { className: "flex min-w-0 items-center gap-2.5", children: [
                /* @__PURE__ */ e("span", { className: "shrink-0 opacity-85", children: z.icon }),
                /* @__PURE__ */ e("span", { className: "truncate", children: z.label })
              ] }),
              z.badge !== void 0 && /* @__PURE__ */ e(
                "span",
                {
                  className: c(
                    "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium leading-none tabular-nums",
                    E ? "bg-brand text-brand-foreground" : "bg-muted text-fg-muted"
                  ),
                  children: z.badge
                }
              )
            ]
          },
          z.id
        );
      }),
      f && /* @__PURE__ */ e("div", { className: "mt-3 border-t border-line pt-3", children: f })
    ] }),
    p && /* @__PURE__ */ e("div", { className: "shrink-0 border-t border-line", children: p })
  ] });
  return /* @__PURE__ */ r(
    "div",
    {
      ref: w,
      "data-width-class": g,
      className: c(
        "relative flex h-full min-h-[420px] w-full overflow-hidden bg-canvas text-fg",
        v
      ),
      children: [
        g === "expanded" && /* @__PURE__ */ r("aside", { className: "flex w-[240px] shrink-0 flex-col border-r border-line bg-surface", children: [
          /* @__PURE__ */ e("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b border-line px-3.5", children: t }),
          /* @__PURE__ */ e("div", { className: "min-h-0 flex-1", children: N })
        ] }),
        g === "medium" && /* @__PURE__ */ e(
          xl,
          {
            items: n,
            activeId: a,
            onChange: D,
            header: /* @__PURE__ */ e(Ze, { label: "展开导航抽屉", size: "sm", onClick: () => y(!0), children: /* @__PURE__ */ e(Wr, { size: 16 }) }),
            fab: d ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: o,
                "aria-label": o,
                onClick: d,
                className: "inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-foreground shadow-tk-sm transition-colors tk-btn-primary",
                children: /* @__PURE__ */ e(Pe, { size: 18 })
              }
            ) : void 0
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ r(
            "header",
            {
              className: c(
                "flex shrink-0 items-center justify-between gap-2 border-b border-line bg-surface",
                g === "compact" ? "h-[52px] px-3" : "h-14 px-5"
              ),
              children: [
                /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
                  g === "compact" && /* @__PURE__ */ e(Ze, { label: "打开导航菜单", size: "sm", onClick: () => y(!0), children: /* @__PURE__ */ e(Wr, { size: 16 }) }),
                  g === "compact" && s,
                  l
                ] }),
                /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1.5", children: u })
              ]
            }
          ),
          /* @__PURE__ */ e("main", { className: "relative min-h-0 flex-1 overflow-y-auto tk-scrollbar", children: b }),
          g === "compact" && /* @__PURE__ */ r(oe, { children: [
            d && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: o,
                "aria-label": o,
                onClick: d,
                className: "absolute right-4 bottom-[74px] z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-brand-foreground shadow-tk-md transition-transform active:scale-95 tk-btn-primary",
                children: /* @__PURE__ */ e(Pe, { size: 20 })
              }
            ),
            /* @__PURE__ */ e(pl, { items: n, activeId: a, onChange: D })
          ] })
        ] }),
        g !== "expanded" && /* @__PURE__ */ e(
          Fn,
          {
            open: x,
            onClose: () => y(!1),
            side: "left",
            size: "sm",
            title: t,
            children: /* @__PURE__ */ e("div", { className: "-mx-5 -my-5 h-[calc(100%+40px)]", children: N })
          }
        )
      ]
    }
  );
}
function rr({ size: t = 28, className: s }) {
  const a = `tk-logo-${Me().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return /* @__PURE__ */ r(
    "svg",
    {
      className: c("shrink-0", s),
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
const vl = "https://tokeny-ai.com/membership", Oi = "https://tokeny-ai.com", Ui = "https://tokeny-ai.com/auth/sso", nn = 100;
function sn(t, s = "Tokeny 统一账号") {
  const n = (t ?? "").trim();
  return !n || n.toLowerCase().endsWith("@sso.tokeny.local") ? s : n;
}
function yl(t, s = nn) {
  if (typeof t != "number" || !Number.isFinite(t)) return "--";
  const n = s && s > 0 ? s : nn, a = t / n;
  return Number.isInteger(a) ? a.toLocaleString("zh-CN") : a.toLocaleString("zh-CN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
}
const wl = [
  { id: "lumagrid", name: "光格", nameEn: "LumaGrid", description: "AI 视觉工作流与高清图像修图台", href: "https://luma.tokeny-ai.com" },
  { id: "inkgrid", name: "墨格", nameEn: "InkGrid", description: "专业打印报表与可视化模板设计器", href: "https://ink.tokeny-ai.com" },
  { id: "phasegrid", name: "序格", nameEn: "PhaseGrid", description: "甘特图排期与 AI 项目进度管家", href: "https://phase.tokeny-ai.com" },
  { id: "diagramforge", name: "绘界", nameEn: "DiagramForge", description: "架构图、思维导图与可视化协作画布", href: "https://diagram.tokeny-ai.com" },
  { id: "taskgrid", name: "任务格", nameEn: "TaskGrid", description: "多视图敏捷任务、看板与团队协同", href: "https://task.tokeny-ai.com" }
];
function Kn({
  current: t = "diagramforge",
  apps: s = wl,
  align: n = "start",
  className: a,
  onSelect: i
}) {
  const [o, d] = C(!1), l = W(null), u = W(null), f = Ie({
    open: o,
    triggerRef: l,
    floatingRef: u,
    onClose: () => d(!1),
    align: n,
    minWidth: 276,
    estimatedHeight: 280
  }), p = o ? ge(l.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ e(
      "button",
      {
        ref: l,
        type: "button",
        title: "切换 Tokeny 产品矩阵",
        "aria-label": "切换 Tokeny 产品",
        "aria-expanded": o,
        onClick: () => d((m) => !m),
        className: c(
          "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition hover:bg-muted hover:text-fg",
          a
        ),
        children: /* @__PURE__ */ e(ps, { size: 16 })
      }
    ),
    o && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: u,
          role: "menu",
          "data-theme": p.isDark ? "dark" : "light",
          style: {
            ...p.themeStyle,
            position: "fixed",
            top: f.top,
            left: f.left,
            visibility: f.ready ? "visible" : "hidden"
          },
          className: c(
            p.isDark && "dark",
            "z-[9999] w-[276px] rounded-2xl border border-line bg-elevated p-2 text-fg shadow-tk-md dark:shadow-tk-dark-md animate-tk-pop-in"
          ),
          children: [
            /* @__PURE__ */ e("div", { className: "px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-fg-dim", children: "Tokeny 产品矩阵" }),
            /* @__PURE__ */ e("div", { className: "space-y-1", children: s.map((m) => {
              const b = m.id === t;
              return /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    i ? i(m) : !b && m.href && window.open(m.href, "_blank", "noopener,noreferrer"), d(!1);
                  },
                  className: c(
                    "flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition",
                    b ? "bg-brand-soft/70 text-brand-hover dark:bg-brand/20 dark:text-indigo-200" : "hover:bg-muted"
                  ),
                  children: [
                    /* @__PURE__ */ r("span", { className: "min-w-0", children: [
                      /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 text-[13px] font-semibold text-fg", children: [
                        /* @__PURE__ */ e("span", { children: m.name }),
                        m.nameEn && /* @__PURE__ */ e("span", { className: "text-[11px] font-normal text-fg-dim", children: m.nameEn })
                      ] }),
                      /* @__PURE__ */ e("span", { className: "mt-0.5 block truncate text-[11px] text-fg-muted", children: m.description })
                    ] }),
                    b && /* @__PURE__ */ e(Wt, { size: "sm", tone: "brand", children: "当前" })
                  ]
                },
                m.id
              );
            }) })
          ]
        }
      ),
      document.body
    )
  ] });
}
function Ar({
  points: t,
  pointsPerCredit: s = 1,
  lowThreshold: n = 50,
  href: a,
  onClick: i,
  testId: o,
  className: d
}) {
  const l = typeof t == "number" && Number.isFinite(t), u = l ? t / (s > 0 ? s : 1) : 0, f = l && u <= n, p = l ? `${yl(t, s)} 积分` : "领取积分", m = c(
    "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold tabular-nums transition",
    f ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300" : "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-300",
    d
  );
  return a && !i ? /* @__PURE__ */ r(
    "a",
    {
      href: a,
      target: "_blank",
      rel: "noopener noreferrer",
      "data-testid": o,
      className: m,
      title: "查看或充值 Tokeny 积分",
      children: [
        /* @__PURE__ */ e(Ut, { size: 13, className: "shrink-0" }),
        /* @__PURE__ */ e("span", { children: p })
      ]
    }
  ) : /* @__PURE__ */ r("button", { type: "button", "data-testid": o, onClick: i, className: m, children: [
    /* @__PURE__ */ e(Ut, { size: 13, className: "shrink-0" }),
    /* @__PURE__ */ e("span", { children: p })
  ] });
}
function Ki({
  user: t,
  isGuest: s = !1,
  loginHref: n,
  membershipUrl: a = vl,
  onLogin: i,
  onOpenAdmin: o,
  onLogout: d,
  extraItems: l = [],
  testId: u = "account-menu-btn",
  className: f
}) {
  var y;
  const [p, m] = C(!1), b = W(null), v = W(null), w = Ie({
    open: p,
    triggerRef: b,
    floatingRef: v,
    onClose: () => m(!1),
    align: "end",
    minWidth: 224,
    estimatedHeight: 220
  });
  if (!t || s)
    return /* @__PURE__ */ e(
      X,
      {
        variant: "primary",
        size: "sm",
        "data-testid": u,
        leadingIcon: /* @__PURE__ */ e(kr, { size: 13 }),
        onClick: () => {
          i ? i() : n && (window.location.href = n);
        },
        className: f,
        children: "登录"
      }
    );
  const h = ((y = t.displayName) == null ? void 0 : y.trim()) || sn(t.email, "Tokeny 用户"), g = sn(t.email, "Tokeny 统一账号"), x = p ? ge(b.current) : { isDark: !1, themeStyle: {} };
  return /* @__PURE__ */ r(oe, { children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: b,
        type: "button",
        "data-testid": u,
        "aria-haspopup": "menu",
        "aria-expanded": p,
        onClick: () => m((D) => !D),
        className: c(
          "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle",
          f
        ),
        children: [
          /* @__PURE__ */ e(Gt, { name: h, src: t.avatarUrl ?? void 0, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
          /* @__PURE__ */ e("span", { className: "hidden max-w-[96px] truncate sm:inline", children: h }),
          /* @__PURE__ */ e(Ke, { size: 13, className: c("text-fg-dim transition-transform duration-150", p && "rotate-180") })
        ]
      }
    ),
    p && typeof document < "u" && xe(
      /* @__PURE__ */ r(
        "div",
        {
          ref: v,
          role: "menu",
          "data-theme": x.isDark ? "dark" : "light",
          style: {
            ...x.themeStyle,
            position: "fixed",
            top: w.top,
            left: w.left,
            visibility: w.ready ? "visible" : "hidden"
          },
          className: c(
            x.isDark && "dark",
            "z-[9999] w-60 rounded-2xl border border-line bg-elevated p-1.5 text-fg shadow-tk-md dark:shadow-tk-dark-md",
            w.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: [
            /* @__PURE__ */ r("div", { className: "border-b border-line px-3 py-2.5", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-semibold text-fg", children: h }),
              /* @__PURE__ */ e("div", { className: "mt-0.5 truncate text-[11px] text-fg-muted", children: g })
            ] }),
            /* @__PURE__ */ r("div", { className: "py-1", children: [
              l.map((D) => /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    m(!1), D.onClick();
                  },
                  className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg",
                  children: [
                    D.icon,
                    /* @__PURE__ */ e("span", { children: D.label })
                  ]
                },
                D.key
              )),
              o && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  role: "menuitem",
                  onClick: () => {
                    m(!1), o();
                  },
                  className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg",
                  children: [
                    /* @__PURE__ */ e(hs, { size: 14, className: "text-fg-muted" }),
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
                  onClick: () => m(!1),
                  className: "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-fg-secondary transition hover:bg-subtle hover:text-fg",
                  children: [
                    /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-2", children: [
                      /* @__PURE__ */ e(gs, { size: 14, className: "text-amber-500" }),
                      /* @__PURE__ */ e("span", { children: "Tokeny 会员与积分" })
                    ] }),
                    /* @__PURE__ */ e(er, { size: 12, className: "text-fg-dim" })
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
                  m(!1), d();
                },
                className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium text-red-600 transition hover:bg-red-500/10 dark:text-red-400",
                children: [
                  /* @__PURE__ */ e(vs, { size: 14 }),
                  /* @__PURE__ */ e("span", { children: "退出登录" })
                ]
              }
            ) })
          ]
        }
      ),
      document.body
    )
  ] });
}
function Hi({
  name: t,
  email: s,
  avatarSrc: n,
  onClick: a
}) {
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: a,
      className: "inline-flex h-8 items-center gap-2 rounded-full border border-line bg-surface pl-1 pr-2.5 text-xs font-semibold text-fg transition hover:border-line-strong hover:bg-subtle",
      children: [
        /* @__PURE__ */ e(Gt, { name: t, src: n, size: "sm", className: "h-6 w-6 border-0 text-[10px]" }),
        /* @__PURE__ */ e("span", { className: "max-w-[96px] truncate", children: t }),
        s && /* @__PURE__ */ e("span", { className: "hidden text-[11px] font-normal text-fg-dim md:inline", children: s }),
        /* @__PURE__ */ e(Ke, { size: 13, className: "text-fg-dim" })
      ]
    }
  );
}
function Wi({
  productName: t,
  productNameEn: s,
  currentApp: n,
  nav: a = [],
  onLogin: i,
  onPrimaryAction: o,
  primaryLabel: d = "开始使用"
}) {
  return /* @__PURE__ */ e("header", { className: "flex h-16 w-full items-center border-b border-line bg-surface/95 px-5 backdrop-blur", children: /* @__PURE__ */ r("div", { className: "mx-auto flex w-full max-w-6xl items-center justify-between gap-4", children: [
    /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ e(Kn, { current: n }),
      /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
      /* @__PURE__ */ e(rr, { size: 26 }),
      /* @__PURE__ */ e("span", { className: "text-sm font-bold text-fg", children: t }),
      s && /* @__PURE__ */ e("span", { className: "hidden text-xs text-fg-dim sm:inline", children: s })
    ] }),
    /* @__PURE__ */ e("nav", { className: "hidden items-center gap-6 md:flex", "aria-label": "主导航", children: a.map((l, u) => /* @__PURE__ */ e(
      "a",
      {
        href: l.href,
        className: "text-[13px] font-medium text-fg-secondary transition hover:text-fg",
        children: l.label
      },
      `${l.href}-${u}`
    )) }),
    /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", onClick: i, children: "登录" }),
      /* @__PURE__ */ e(X, { variant: "primary", size: "sm", onClick: o, children: d })
    ] })
  ] }) });
}
function Gi({
  productName: t,
  currentApp: s,
  createLabel: n = "新建项目",
  onCreate: a,
  nav: i,
  activeNavId: o,
  onNavChange: d,
  topbarLeft: l,
  topbarRight: u,
  railFooter: f,
  children: p,
  className: m
}) {
  return /* @__PURE__ */ e(
    gl,
    {
      brand: /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(Kn, { current: s }),
        /* @__PURE__ */ e(rr, { size: 22 }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-bold text-fg", children: t })
      ] }),
      compactBrand: /* @__PURE__ */ e(rr, { size: 22 }),
      items: i.map((b) => ({
        id: b.id,
        label: b.label,
        icon: b.icon ?? /* @__PURE__ */ e(Be, { size: 15 }),
        badge: b.badge,
        disabled: b.disabled
      })),
      activeId: o,
      onChange: (b) => d == null ? void 0 : d(b),
      createLabel: n,
      onCreate: a,
      topbarLeft: l,
      topbarRight: u,
      sidebarFooter: f ? /* @__PURE__ */ e("div", { className: "p-3 text-xs text-fg-muted", children: f }) : void 0,
      className: c("rounded-2xl border border-line", m),
      children: /* @__PURE__ */ e("div", { className: "p-4 sm:p-5", children: p })
    }
  );
}
function Yi({
  documentTitle: t,
  onBack: s,
  toolbar: n,
  aiOpen: a = !1,
  onToggleAi: i,
  aiPanel: o,
  points: d,
  userName: l = "林一",
  statusLeft: u,
  statusRight: f,
  canvasDark: p = !1,
  children: m,
  className: b
}) {
  return /* @__PURE__ */ r("div", { className: c("flex min-h-[460px] w-full flex-col overflow-hidden rounded-2xl border border-line bg-canvas text-fg", b), children: [
    /* @__PURE__ */ r("header", { className: "flex h-12 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-3", children: [
      /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2", children: [
        /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", leadingIcon: /* @__PURE__ */ e(xs, { size: 14 }), onClick: s, children: "工作台" }),
        /* @__PURE__ */ e("span", { className: "h-4 w-px bg-line" }),
        /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: t })
      ] }),
      /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        n,
        i && /* @__PURE__ */ e(
          X,
          {
            variant: a ? "soft" : "secondary",
            size: "sm",
            leadingIcon: /* @__PURE__ */ e(Be, { size: 13 }),
            onClick: i,
            children: "AI 助手"
          }
        ),
        d !== void 0 && /* @__PURE__ */ r(oe, { children: [
          /* @__PURE__ */ e("span", { className: "mx-1 h-4 w-px bg-line" }),
          /* @__PURE__ */ e(Ar, { points: d })
        ] }),
        /* @__PURE__ */ e(Ze, { label: l, size: "sm", className: "rounded-full", children: /* @__PURE__ */ e(Gt, { name: l, size: "sm", className: "h-7 w-7 border-0" }) })
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "flex min-h-0 flex-1 overflow-hidden", children: [
      /* @__PURE__ */ e(
        "div",
        {
          className: c(
            "relative flex-1 overflow-auto p-4 tk-scrollbar",
            p ? "bg-[#181b22] text-slate-100" : "bg-canvas"
          ),
          children: m
        }
      ),
      a && o && /* @__PURE__ */ e("aside", { className: "w-[380px] shrink-0 overflow-hidden border-l border-line bg-surface", children: o })
    ] }),
    /* @__PURE__ */ r("footer", { className: "flex h-7 shrink-0 items-center justify-between border-t border-line bg-surface px-3 text-[11px] text-fg-muted", children: [
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: u }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-3", children: f })
    ] })
  ] });
}
const kl = [
  { value: "tokeny-pro", label: "Tokeny Pro", description: "通用推理与结构化编辑" },
  { value: "tokeny-fast", label: "Tokeny Flash", description: "高速响应，适合高频问答" },
  { value: "tokeny-reasoner", label: "Tokeny Deep", description: "复杂架构与深度分析" }
];
function Zi({
  theme: t,
  title: s = "Tokeny AI",
  subtitle: n = "Workspace intelligence",
  status: a = "ready",
  points: i = 1280,
  quotaExhausted: o = !1,
  onRecharge: d,
  contextItems: l = [],
  model: u,
  modelOptions: f = kl,
  onModelChange: p,
  messages: m = [],
  prompts: b = [],
  busy: v = !1,
  onSend: w,
  onStop: h,
  onClear: g,
  onRegenerate: x,
  onFeedback: y,
  onConfirm: D,
  onReject: N,
  className: z
}) {
  var _;
  const [E, T] = C(""), [L, A] = C(((_ = f[0]) == null ? void 0 : _.value) ?? "tokeny-pro"), [I, k] = C(null), [M, U] = C({}), B = u ?? L, H = () => {
    const j = E.trim();
    !j || v || o || (w == null || w(j), T(""));
  };
  return /* @__PURE__ */ r(
    "section",
    {
      "data-theme": t,
      className: c(
        t === "dark" && "dark",
        "flex h-full min-h-[540px] flex-col overflow-hidden rounded-2xl border border-line bg-surface text-fg",
        z
      ),
      children: [
        /* @__PURE__ */ r("header", { className: "flex shrink-0 items-center justify-between gap-2 border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
            /* @__PURE__ */ e("span", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-tk-xs", children: /* @__PURE__ */ e(Be, { size: 15 }) }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-bold leading-tight text-fg", children: s }),
              /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: n })
            ] })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-1.5", children: [
            /* @__PURE__ */ e(
              Wt,
              {
                size: "sm",
                dot: !0,
                tone: a === "ready" ? "success" : a === "thinking" ? "brand" : "neutral",
                children: a === "ready" ? "READY" : a === "thinking" ? "思考中" : "离线"
              }
            ),
            g && m.length > 0 && /* @__PURE__ */ e(Ze, { label: "清空对话", size: "sm", onClick: g, children: /* @__PURE__ */ e(Ot, { size: 14 }) })
          ] })
        ] }),
        (l.length > 0 || i !== void 0) && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/75 px-4 py-2.5", children: [
          /* @__PURE__ */ e("div", { className: "flex min-w-0 items-center gap-4 overflow-x-auto tk-scrollbar", children: l.map((j) => /* @__PURE__ */ r("div", { className: "min-w-0 shrink-0", children: [
            /* @__PURE__ */ e("div", { className: "text-[10px] font-semibold uppercase tracking-wider text-fg-dim", children: j.label }),
            /* @__PURE__ */ e("div", { className: "truncate text-xs font-semibold text-fg-secondary", children: j.value })
          ] }, j.label)) }),
          /* @__PURE__ */ e(Ar, { points: i, onClick: d })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-2", children: [
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: "模型" }),
          /* @__PURE__ */ e("div", { className: "w-48", children: /* @__PURE__ */ e(
            Dt,
            {
              size: "sm",
              value: B,
              options: f,
              onValueChange: (j) => {
                j && (u === void 0 && A(j), p == null || p(j));
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ e("div", { className: "flex-1 space-y-4 overflow-y-auto px-4 py-4 tk-scrollbar", children: m.length === 0 ? /* @__PURE__ */ r("div", { className: "flex h-full flex-col items-center justify-center py-8 text-center", children: [
          /* @__PURE__ */ e("div", { className: "mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand dark:bg-brand/20", children: /* @__PURE__ */ e(Be, { size: 20 }) }),
          /* @__PURE__ */ e("div", { className: "text-sm font-bold text-fg", children: "有什么可以帮您？" }),
          /* @__PURE__ */ e("p", { className: "mt-1 max-w-[260px] text-xs leading-relaxed text-fg-muted", children: "描述你想完成的任务，AI 会结合当前工作区上下文给出建议并执行操作。" })
        ] }) : m.map((j) => /* @__PURE__ */ r(
          "div",
          {
            className: c("flex flex-col gap-1.5", j.role === "user" ? "items-end" : "items-start"),
            children: [
              /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-[11px] text-fg-dim", children: [
                /* @__PURE__ */ e("span", { className: "font-semibold", children: j.role === "user" ? "你" : j.role === "assistant" ? "Tokeny AI" : "系统" }),
                j.timestamp && /* @__PURE__ */ e("time", { className: "tabular-nums", children: j.timestamp })
              ] }),
              /* @__PURE__ */ e(
                "div",
                {
                  className: c(
                    "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                    j.role === "user" ? "rounded-br-md tk-btn-primary text-brand-foreground" : "rounded-bl-md border border-line bg-subtle text-fg"
                  ),
                  children: j.content
                }
              ),
              j.role === "assistant" && /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-fg-dim", children: [
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    title: "复制回复",
                    onClick: () => {
                      var P;
                      (P = navigator.clipboard) == null || P.writeText(typeof j.content == "string" ? j.content : ""), k(j.id), window.setTimeout(() => k((F) => F === j.id ? null : F), 1500);
                    },
                    className: "inline-flex h-6 items-center gap-1 rounded-md px-1.5 text-[11px] transition hover:bg-muted hover:text-fg",
                    children: [
                      I === j.id ? /* @__PURE__ */ e(ke, { size: 11, className: "text-emerald-500" }) : /* @__PURE__ */ e(nr, { size: 11 }),
                      /* @__PURE__ */ e("span", { children: I === j.id ? "已复制" : "复制" })
                    ]
                  }
                ),
                x && /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "重新生成",
                    onClick: () => x(j),
                    className: "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg",
                    children: /* @__PURE__ */ e(sr, { size: 11 })
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "有帮助",
                    onClick: () => {
                      U((P) => ({ ...P, [j.id]: "up" })), y == null || y(j, "up");
                    },
                    className: c(
                      "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg",
                      M[j.id] === "up" && "text-emerald-500"
                    ),
                    children: /* @__PURE__ */ e(ys, { size: 11 })
                  }
                ),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    title: "待改进",
                    onClick: () => {
                      U((P) => ({ ...P, [j.id]: "down" })), y == null || y(j, "down");
                    },
                    className: c(
                      "inline-flex h-6 w-6 items-center justify-center rounded-md transition hover:bg-muted hover:text-fg",
                      M[j.id] === "down" && "text-red-500"
                    ),
                    children: /* @__PURE__ */ e(ws, { size: 11 })
                  }
                )
              ] }),
              j.steps && j.steps.length > 0 && /* @__PURE__ */ e("div", { className: "w-full space-y-1.5 rounded-xl border border-line bg-surface p-2.5 text-xs", children: j.steps.map((P) => /* @__PURE__ */ r("div", { className: "flex items-center gap-2 text-fg-secondary", children: [
                P.status === "running" ? /* @__PURE__ */ e(Ye, { size: 13, className: "shrink-0 animate-spin text-brand" }) : P.status === "done" ? /* @__PURE__ */ e(ke, { size: 13, className: "shrink-0 text-emerald-500" }) : P.status === "error" ? /* @__PURE__ */ e(yn, { size: 13, className: "shrink-0 text-red-500" }) : /* @__PURE__ */ e("span", { className: "h-2 w-2 shrink-0 rounded-full bg-fg-dim" }),
                /* @__PURE__ */ e("span", { className: "font-medium", children: P.label }),
                P.detail && /* @__PURE__ */ e("span", { className: "truncate text-[11px] text-fg-dim", children: P.detail })
              ] }, P.id)) }),
              j.references && j.references.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: j.references.map((P) => /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: P.onClick,
                  className: "inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-soft/60 px-2.5 py-1 text-[11.5px] font-semibold text-brand-hover transition hover:bg-brand-soft dark:border-brand/35 dark:bg-brand/15 dark:text-indigo-200",
                  children: [
                    /* @__PURE__ */ e(er, { size: 11 }),
                    /* @__PURE__ */ e("span", { children: P.label })
                  ]
                },
                P.id
              )) }),
              j.confirmation && /* @__PURE__ */ r("div", { className: "w-full rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-bold text-fg", children: j.confirmation.title }),
                j.confirmation.description && /* @__PURE__ */ e("p", { className: "mt-0.5 text-[11.5px] text-fg-muted", children: j.confirmation.description }),
                /* @__PURE__ */ r("div", { className: "mt-2.5 flex items-center gap-2", children: [
                  /* @__PURE__ */ e(
                    X,
                    {
                      size: "sm",
                      variant: "primary",
                      disabled: j.confirmation.confirmed,
                      onClick: () => D == null ? void 0 : D(j),
                      children: j.confirmation.confirmed ? "已应用" : j.confirmation.confirmLabel ?? "确认执行"
                    }
                  ),
                  !j.confirmation.confirmed && /* @__PURE__ */ e(X, { size: "sm", variant: "ghost", onClick: () => N == null ? void 0 : N(j), children: j.confirmation.cancelLabel ?? "取消" })
                ] })
              ] })
            ]
          },
          j.id
        )) }),
        o && /* @__PURE__ */ r("div", { className: "mx-4 mb-2 flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200", children: [
          /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 font-medium", children: [
            /* @__PURE__ */ e(Ut, { size: 14, className: "shrink-0" }),
            "AI 积分不足，请充值后继续"
          ] }),
          /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: d, children: "立即充值" })
        ] }),
        b.length > 0 && /* @__PURE__ */ e("div", { className: "flex shrink-0 flex-wrap gap-1.5 px-4 pb-2.5", children: b.map((j) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: v || o,
            onClick: () => w == null ? void 0 : w(j),
            className: "rounded-lg border border-line bg-subtle px-2.5 py-1 text-[11.5px] font-medium text-fg-secondary transition hover:border-brand/50 hover:bg-brand-soft/50 hover:text-fg disabled:opacity-45",
            children: j
          },
          j
        )) }),
        /* @__PURE__ */ e("footer", { className: "shrink-0 border-t border-line p-3", children: /* @__PURE__ */ r("div", { className: "rounded-xl border border-line-strong bg-subtle/60 p-2.5 transition focus-within:border-brand focus-within:bg-surface focus-within:ring-2 focus-within:ring-brand/20", children: [
          /* @__PURE__ */ e(
            "textarea",
            {
              rows: 2,
              value: E,
              disabled: o,
              onChange: (j) => T(j.target.value),
              onKeyDown: (j) => {
                j.key === "Enter" && !j.shiftKey && (j.preventDefault(), H());
              },
              placeholder: "输入你的问题...",
              className: "w-full resize-none bg-transparent text-[13px] leading-relaxed text-fg outline-none placeholder:text-fg-dim"
            }
          ),
          /* @__PURE__ */ r("div", { className: "mt-1.5 flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: "Enter 发送 · Shift + Enter 换行" }),
            v ? /* @__PURE__ */ e(X, { size: "sm", variant: "secondary", leadingIcon: /* @__PURE__ */ e(ks, { size: 12 }), onClick: h, children: "停止" }) : /* @__PURE__ */ e(
              Ze,
              {
                label: "发送消息",
                size: "sm",
                variant: "primary",
                disabled: !E.trim() || o,
                onClick: H,
                children: /* @__PURE__ */ e(bn, { size: 15 })
              }
            )
          ] })
        ] }) })
      ]
    }
  );
}
const Nl = [
  { value: "1:1", label: "1:1", boxClass: "h-4 w-4" },
  { value: "4:3", label: "4:3", boxClass: "h-3.5 w-[18px]" },
  { value: "3:4", label: "3:4", boxClass: "h-[18px] w-3.5" },
  { value: "16:9", label: "16:9", boxClass: "h-3 w-5" },
  { value: "9:16", label: "9:16", boxClass: "h-5 w-3" }
], zl = ["极简扁平", "3D 玻璃质感", "产品架构图", "科技发布海报", "手绘线稿"], jl = [
  { value: "tokeny-image-pro", label: "Tokeny Image Pro", description: "高细节商业级出图 · 4 积分/次" },
  { value: "tokeny-image-flash", label: "Tokeny Image Flash", description: "极速草图与方案探索 · 2 积分/次" },
  { value: "tokeny-vector", label: "Tokeny Vector", description: "纯净图标与扁平插画 · 3 积分/次" }
];
function qi({
  theme: t,
  title: s = "AI 绘画创作",
  subtitle: n = "描述画面或上传参考图，生成可直接编辑的视觉资产",
  points: a = 1280,
  costPerRun: i = 4,
  quotaExhausted: o = !1,
  onRecharge: d,
  model: l,
  modelOptions: u = jl,
  onModelChange: f,
  prompt: p,
  defaultPrompt: m = "",
  onPromptChange: b,
  onEnhancePrompt: v,
  aspectRatio: w,
  aspectOptions: h = Nl,
  onAspectRatioChange: g,
  stylePresets: x = zl,
  references: y,
  onReferencesChange: D,
  results: N = [],
  onSelectResult: z,
  onApplyResult: E,
  onDownloadResult: T,
  busy: L = !1,
  progress: A,
  onGenerate: I,
  className: k
}) {
  var Oe, pe;
  const M = W(null), [U, B] = C(m), [H, _] = C(((Oe = u[0]) == null ? void 0 : Oe.value) ?? "tokeny-image-pro"), [j, P] = C(((pe = h[0]) == null ? void 0 : pe.value) ?? "1:1"), [F, Z] = C(x[0] ?? ""), [K, q] = C([]), [te, de] = C(!1), [ie, ce] = C(2), [Se, Y] = C(28), [ye, Re] = C(7.5), [De, He] = C(() => Math.floor(1e5 + Math.random() * 899999)), Te = p ?? U, mt = l ?? H, Ve = w ?? j, Ae = y ?? K, Xe = W(K);
  Xe.current = K, se(() => () => {
    Xe.current.forEach((R) => R.isBlobUrl && URL.revokeObjectURL(R.src));
  }, []);
  const Qe = (R) => {
    p === void 0 && B(R), b == null || b(R);
  }, Fe = (R) => {
    if (!R || R.length === 0) return;
    const he = Math.max(0, 4 - Ae.length), we = Array.from(R).slice(0, he).map((We) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      src: URL.createObjectURL(We),
      label: We.name,
      isBlobUrl: !0
    })), _e = [...Ae, ...we];
    y === void 0 && q(_e), D == null || D(_e);
  }, nt = (R) => {
    R.isBlobUrl && URL.revokeObjectURL(R.src);
    const he = Ae.filter((we) => we.id !== R.id);
    y === void 0 && q(he), D == null || D(he);
  }, ft = () => {
    const R = Te.trim();
    !R || L || o || I == null || I({
      prompt: R,
      aspectRatio: Ve,
      style: F,
      model: mt,
      count: ie,
      steps: Se,
      guidance: ye,
      seed: De
    });
  }, ze = N.find((R) => R.selected) ?? N[0];
  return /* @__PURE__ */ r(
    "section",
    {
      "data-theme": t,
      className: c(
        t === "dark" && "dark",
        "flex h-full min-h-[640px] flex-col overflow-hidden rounded-2xl border border-line bg-surface text-fg",
        k
      ),
      children: [
        /* @__PURE__ */ r("header", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
            /* @__PURE__ */ e("span", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-purple-600 text-white shadow-tk-xs", children: /* @__PURE__ */ e(Gr, { size: 15 }) }),
            /* @__PURE__ */ r("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "truncate text-[13px] font-bold text-fg", children: s }),
              /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: n })
            ] })
          ] }),
          /* @__PURE__ */ e(Ar, { points: a, onClick: d })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-subtle/60 px-4 py-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-muted", children: "模型" }),
            /* @__PURE__ */ r(Wt, { size: "sm", tone: "brand", children: [
              i * ie,
              " 积分 / 次"
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "w-52", children: /* @__PURE__ */ e(
            Dt,
            {
              size: "sm",
              value: mt,
              options: u,
              onValueChange: (R) => {
                R && (l === void 0 && _(R), f == null || f(R));
              }
            }
          ) })
        ] }),
        /* @__PURE__ */ r("div", { className: "flex-1 space-y-5 overflow-y-auto px-4 py-4 tk-scrollbar", children: [
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-1.5 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "画面描述" }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    disabled: L,
                    onClick: () => {
                      const R = v == null ? void 0 : v(Te);
                      typeof R == "string" ? Qe(R) : Te.trim() && Qe(`${Te.trim()}，柔和漫射光，高细节质感，干净构图，商业级视觉呈现`);
                    },
                    className: "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-brand transition hover:bg-brand-soft dark:hover:bg-brand/15",
                    children: [
                      /* @__PURE__ */ e(Be, { size: 11 }),
                      "润色"
                    ]
                  }
                ),
                Te && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    disabled: L,
                    onClick: () => Qe(""),
                    className: "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-fg-muted transition hover:bg-muted hover:text-fg",
                    children: [
                      /* @__PURE__ */ e(Nn, { size: 11 }),
                      "清空"
                    ]
                  }
                ),
                /* @__PURE__ */ r("span", { className: "ml-1 font-mono text-[10.5px] tabular-nums text-fg-dim", children: [
                  Te.length,
                  "/2000"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e(
              "textarea",
              {
                rows: 4,
                maxLength: 2e3,
                value: Te,
                disabled: L || o,
                onChange: (R) => Qe(R.target.value),
                onKeyDown: (R) => {
                  (R.metaKey || R.ctrlKey) && R.key === "Enter" && (R.preventDefault(), ft());
                },
                placeholder: "描述主体、构图、材质、光影与留白区域，例如：极简 SaaS 产品发布主视觉海报，蓝紫色渐层玻璃卡片，顶部留出标题空间...",
                className: "w-full resize-none rounded-xl border border-line-strong bg-subtle/50 p-3 text-[13px] leading-relaxed text-fg outline-none transition placeholder:text-fg-dim focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/20"
              }
            )
          ] }),
          x.length > 0 && /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "视觉风格" }),
              /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-dim", children: F })
            ] }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: x.map((R) => /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                disabled: L,
                onClick: () => Z(R),
                className: c(
                  "rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all duration-150",
                  F === R ? "border-brand bg-brand-soft text-brand-hover shadow-tk-xs dark:border-brand/60 dark:bg-brand/20 dark:text-indigo-200" : "border-line bg-surface text-fg-secondary hover:border-line-strong hover:bg-subtle hover:text-fg"
                ),
                children: R
              },
              R
            )) })
          ] }),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "画面比例" }),
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold text-fg-muted", children: Ve })
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-5 gap-2", children: h.map((R) => {
              const he = Ve === R.value;
              return /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  disabled: L,
                  onClick: () => {
                    w === void 0 && P(R.value), g == null || g(R.value);
                  },
                  className: c(
                    "flex flex-col items-center justify-center gap-1.5 rounded-xl border py-2.5 transition-all duration-150",
                    he ? "border-brand bg-brand-soft/80 text-brand-hover shadow-tk-xs dark:border-brand/70 dark:bg-brand/20 dark:text-indigo-200" : "border-line bg-surface text-fg-muted hover:border-line-strong hover:bg-subtle hover:text-fg"
                  ),
                  children: [
                    /* @__PURE__ */ e("span", { className: "flex h-6 items-center justify-center", children: /* @__PURE__ */ e(
                      "span",
                      {
                        className: c(
                          "block rounded-[3px] border-[1.75px] transition-colors",
                          R.boxClass,
                          he ? "border-brand bg-brand/15" : "border-current opacity-65"
                        )
                      }
                    ) }),
                    /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-semibold leading-none", children: R.label })
                  ]
                },
                R.value
              );
            }) })
          ] }),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "参考图（垫图 / 风格参考）" }),
              /* @__PURE__ */ r("span", { className: "font-mono text-[11px] text-fg-dim", children: [
                Ae.length,
                "/4"
              ] })
            ] }),
            /* @__PURE__ */ r("div", { className: "grid grid-cols-4 gap-2", children: [
              Ae.map((R) => /* @__PURE__ */ r(
                "div",
                {
                  className: "group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle",
                  children: [
                    /* @__PURE__ */ e("img", { src: R.src, alt: R.label ?? "参考图", className: "h-full w-full object-cover" }),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "aria-label": `移除 ${R.label ?? "参考图"}`,
                        onClick: () => nt(R),
                        className: "absolute right-1 top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition group-hover:opacity-100",
                        children: /* @__PURE__ */ e(le, { size: 11 })
                      }
                    )
                  ]
                },
                R.id
              )),
              Ae.length < 4 && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  disabled: L,
                  onClick: () => {
                    var R;
                    return (R = M.current) == null ? void 0 : R.click();
                  },
                  className: "flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line-strong bg-subtle/50 text-fg-muted transition hover:border-brand hover:bg-brand-soft/40 hover:text-brand",
                  children: [
                    /* @__PURE__ */ e(Ns, { size: 17 }),
                    /* @__PURE__ */ e("span", { className: "text-[10.5px] font-medium", children: "添加参考图" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e(
              "input",
              {
                ref: M,
                type: "file",
                hidden: !0,
                multiple: !0,
                accept: "image/*",
                onChange: (R) => {
                  Fe(R.target.files), R.target.value = "";
                }
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "overflow-hidden rounded-xl border border-line bg-subtle/45", children: [
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                "aria-expanded": te,
                onClick: () => de((R) => !R),
                className: "flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-fg-secondary transition hover:text-fg",
                children: [
                  /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
                    /* @__PURE__ */ e(zs, { size: 13, className: "text-fg-muted" }),
                    "高级参数",
                    /* @__PURE__ */ r("span", { className: "font-normal text-fg-dim", children: [
                      "（",
                      ie,
                      " 张 · ",
                      Se,
                      " 步 · CFG ",
                      ye,
                      "）"
                    ] })
                  ] }),
                  /* @__PURE__ */ e(
                    Ke,
                    {
                      size: 14,
                      className: c("text-fg-muted transition-transform duration-200", te && "rotate-180")
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ e(
              "div",
              {
                className: c(
                  "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                  te ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                ),
                children: /* @__PURE__ */ e("div", { className: "overflow-hidden", children: /* @__PURE__ */ r("div", { className: "space-y-3.5 border-t border-line px-3.5 py-3", children: [
                  /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "生成数量" }),
                    /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1", children: [1, 2, 3, 4].map((R) => /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: () => ce(R),
                        className: c(
                          "h-7 w-7 rounded-lg text-xs font-semibold transition",
                          ie === R ? "bg-brand text-brand-foreground shadow-tk-xs" : "border border-line bg-surface text-fg-secondary hover:bg-muted"
                        ),
                        children: R
                      },
                      R
                    )) })
                  ] }),
                  /* @__PURE__ */ e(Xr, { label: "采样步数 (Steps)", value: Se, min: 10, max: 50, step: 2, onChange: Y }),
                  /* @__PURE__ */ e(Xr, { label: "提示词引导 (CFG)", value: ye, min: 1, max: 15, step: 0.5, onChange: Re }),
                  /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
                    /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "随机种子 (Seed)" }),
                    /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ e(
                        "input",
                        {
                          type: "number",
                          value: De,
                          onChange: (R) => He(Number(R.target.value) || 0),
                          className: "h-7 w-24 rounded-lg border border-line-strong bg-surface px-2 text-right font-mono text-xs text-fg outline-none focus:border-brand"
                        }
                      ),
                      /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "aria-label": "随机生成种子",
                          title: "随机种子",
                          onClick: () => He(Math.floor(1e5 + Math.random() * 899999)),
                          className: "inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line-strong bg-surface text-fg-muted transition hover:text-fg",
                          children: /* @__PURE__ */ e(js, { size: 13 })
                        }
                      )
                    ] })
                  ] })
                ] }) })
              }
            )
          ] }),
          L && /* @__PURE__ */ e("div", { className: "rounded-xl border border-brand-border bg-brand-soft/40 p-3 dark:border-brand/35 dark:bg-brand/10", children: /* @__PURE__ */ e(tl, { value: A ?? 64, label: "正在渲染画面..." }) }),
          o && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-500/35 dark:bg-amber-500/15 dark:text-amber-200", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 font-medium", children: [
              /* @__PURE__ */ e(Ut, { size: 14 }),
              "积分不足，无法继续生成"
            ] }),
            /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: d, children: "立即充值" })
          ] }),
          N.length > 0 && /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-fg-secondary", children: "最近生成" }),
              ze && /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => T == null ? void 0 : T(ze),
                  className: "inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline",
                  children: [
                    /* @__PURE__ */ e(wr, { size: 12 }),
                    "下载选中"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-2.5", children: N.map((R) => /* @__PURE__ */ r(
              "div",
              {
                onClick: () => z == null ? void 0 : z(R),
                className: c(
                  "group relative cursor-pointer overflow-hidden rounded-xl border bg-subtle transition-all",
                  R.selected ? "border-brand ring-2 ring-brand/25" : "border-line hover:border-line-strong"
                ),
                children: [
                  /* @__PURE__ */ e("div", { className: "aspect-[4/3] w-full overflow-hidden", children: /* @__PURE__ */ e(
                    "img",
                    {
                      src: R.src,
                      alt: R.prompt ?? "生成结果",
                      className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    }
                  ) }),
                  /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-1 px-2.5 py-2 text-[11px]", children: [
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: R.selected ? "已选中" : R.aspectRatio ?? "候选图" }),
                    /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
                      E && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          onClick: (he) => {
                            he.stopPropagation(), E(R);
                          },
                          className: "rounded-md bg-brand-soft px-1.5 py-0.5 text-[10.5px] font-semibold text-brand-hover hover:bg-brand hover:text-white dark:bg-brand/20 dark:text-indigo-200",
                          children: "应用"
                        }
                      ),
                      T && /* @__PURE__ */ e(
                        "button",
                        {
                          type: "button",
                          "aria-label": "下载此图",
                          onClick: (he) => {
                            he.stopPropagation(), T(R);
                          },
                          className: "inline-flex h-5 w-5 items-center justify-center rounded text-fg-muted hover:bg-muted hover:text-fg",
                          children: /* @__PURE__ */ e(wr, { size: 11 })
                        }
                      )
                    ] })
                  ] })
                ]
              },
              R.id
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
              disabled: !Te.trim() || L || o,
              leadingIcon: L ? /* @__PURE__ */ e(Ye, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ e(Gr, { size: 14 }),
              onClick: ft,
              children: L ? "生成中..." : `生成 ${ie} 张图片`
            }
          )
        ] })
      ]
    }
  );
}
class Vi extends rs {
  constructor() {
    super(...arguments);
    hr(this, "state", { error: null, detailsOpen: !1 });
    hr(this, "reset", () => {
      var n, a;
      this.setState({ error: null, detailsOpen: !1 }), (a = (n = this.props).onReset) == null || a.call(n);
    });
  }
  static getDerivedStateFromError(n) {
    return { error: n };
  }
  componentDidCatch(n, a) {
    var i, o;
    (o = (i = this.props).onError) == null || o.call(i, n, a);
  }
  render() {
    const { error: n, detailsOpen: a } = this.state, {
      children: i,
      variant: o = "card",
      panelName: d,
      title: l = d ? `${d} 暂时不可用` : "当前视图遇到异常",
      description: u = "您的本地草稿与数据不会被清除，可以尝试重新加载该区域。",
      resetLabel: f = "重新加载",
      showDetails: p = !0,
      extraActions: m,
      fallback: b,
      className: v
    } = this.props;
    if (!n) return i;
    if (b) return b({ error: n, reset: this.reset });
    const w = typeof m == "function" ? m({ error: n, reset: this.reset }) : m;
    if (o === "panel")
      return /* @__PURE__ */ r(
        "div",
        {
          role: "alert",
          className: c(
            "flex h-full flex-col items-center justify-center gap-2.5 p-4 text-center text-xs",
            v
          ),
          children: [
            /* @__PURE__ */ e("span", { className: "inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/12 text-rose-500", children: /* @__PURE__ */ e(Ss, { className: "h-4.5 w-4.5" }) }),
            /* @__PURE__ */ e("div", { className: "font-semibold text-fg", children: l }),
            /* @__PURE__ */ e("div", { className: "max-w-[240px] break-words text-[11px] text-fg-muted", children: n.message || u }),
            /* @__PURE__ */ r("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-2", children: [
              /* @__PURE__ */ e(
                X,
                {
                  variant: "secondary",
                  size: "sm",
                  leadingIcon: /* @__PURE__ */ e(Ft, { className: "h-3.5 w-3.5" }),
                  onClick: this.reset,
                  children: f
                }
              ),
              w
            ] })
          ]
        }
      );
    const h = /* @__PURE__ */ r(
      "div",
      {
        role: "alert",
        className: c(
          "w-full rounded-2xl border border-line bg-surface p-6 shadow-tk-sm",
          o === "page" && "max-w-lg shadow-tk-lg",
          v
        ),
        children: [
          /* @__PURE__ */ e(
            al,
            {
              status: "error",
              title: l,
              subtitle: u,
              extra: /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-center gap-2", children: [
                /* @__PURE__ */ e(X, { variant: "primary", size: "sm", leadingIcon: /* @__PURE__ */ e(Ft, { className: "h-3.5 w-3.5" }), onClick: this.reset, children: f }),
                w,
                p && /* @__PURE__ */ e(
                  X,
                  {
                    variant: "secondary",
                    size: "sm",
                    trailingIcon: a ? /* @__PURE__ */ e(Er, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Ke, { className: "h-3.5 w-3.5" }),
                    onClick: () => this.setState((g) => ({ detailsOpen: !g.detailsOpen })),
                    children: a ? "收起详情" : "查看错误详情"
                  }
                )
              ] })
            }
          ),
          p && a && /* @__PURE__ */ r("pre", { className: "mt-4 max-h-44 overflow-auto rounded-xl border border-line bg-subtle p-3 font-mono text-[11px] leading-relaxed text-rose-600 dark:text-rose-400", children: [
            n.message,
            n.stack ? `

${n.stack}` : ""
          ] })
        ]
      }
    );
    return o === "page" ? /* @__PURE__ */ e("div", { className: "flex min-h-screen w-screen items-center justify-center bg-canvas p-6 text-fg", children: h }) : h;
  }
}
function Xi({
  open: t,
  x: s,
  y: n,
  items: a,
  onClose: i,
  minWidth: o = 208,
  className: d
}) {
  const l = W(null), [u, f] = C({ left: s, top: n, openUp: !1 });
  if (Et(t, i, 85), Ht(() => {
    if (!t) return;
    const b = 10, v = l.current, w = Math.max(o, (v == null ? void 0 : v.offsetWidth) ?? o), h = (v == null ? void 0 : v.offsetHeight) ?? Math.min(360, a.length * 32 + 16), g = Math.min(Math.max(b, s), Math.max(b, window.innerWidth - w - b)), x = n + h > window.innerHeight - b && n - h >= b, y = x ? Math.max(b, n - h) : Math.min(Math.max(b, n), Math.max(b, window.innerHeight - h - b));
    f({ left: g, top: y, openUp: x });
  }, [t, s, n, a.length, o]), se(() => {
    if (!t) return;
    const b = (w) => {
      var h;
      (h = l.current) != null && h.contains(w.target) || i();
    }, v = () => i();
    return window.addEventListener("mousedown", b, !0), window.addEventListener("resize", v), window.addEventListener("scroll", v, !0), () => {
      window.removeEventListener("mousedown", b, !0), window.removeEventListener("resize", v), window.removeEventListener("scroll", v, !0);
    };
  }, [t, i]), !t || typeof document > "u") return null;
  const { isDark: p, themeStyle: m } = ge(null);
  return xe(
    /* @__PURE__ */ e("div", { className: c(p && "dark"), style: m, children: /* @__PURE__ */ e(
      "div",
      {
        ref: l,
        role: "menu",
        onContextMenu: (b) => b.preventDefault(),
        style: {
          position: "fixed",
          left: u.left,
          top: u.top,
          minWidth: o,
          zIndex: 1300
        },
        className: c(
          "max-h-[75vh] overflow-y-auto rounded-xl border border-line bg-elevated/95 p-1.5 shadow-tk-lg backdrop-blur-md",
          u.openUp ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in",
          d
        ),
        children: a.map((b) => b.divider ? /* @__PURE__ */ e("div", { className: "my-1 h-px bg-line", role: "separator" }, b.key) : b.groupTitle ? /* @__PURE__ */ e(
          "div",
          {
            className: "px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-fg-muted",
            children: b.groupTitle
          },
          b.key
        ) : /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            role: "menuitem",
            disabled: b.disabled,
            onClick: () => {
              var v;
              b.disabled || ((v = b.onSelect) == null || v.call(b), i());
            },
            className: c(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] transition-colors",
              b.danger ? "text-rose-600 dark:text-rose-400 hover:bg-rose-500/10" : "text-fg hover:bg-muted",
              b.disabled && "cursor-not-allowed opacity-45 hover:bg-transparent"
            ),
            children: [
              /* @__PURE__ */ e("span", { className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted", children: b.checked ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5 text-brand" }) : b.icon }),
              /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: b.label }),
              b.shortcut && /* @__PURE__ */ e("span", { className: "ml-3 shrink-0 font-mono text-[10.5px] text-fg-muted", children: b.shortcut })
            ]
          },
          b.key
        ))
      }
    ) }),
    document.body
  );
}
const Sl = [0.25, 0.35, 0.5, 0.65, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2, 2.5, 3], Dl = [0.5, 0.75, 1, 1.25, 1.5, 2];
function jt(t, s = 0.25, n = 3) {
  return Number.isFinite(t) ? Math.min(n, Math.max(s, Math.round(t * 100) / 100)) : 1;
}
function an(t, s, n = Sl) {
  const a = jt(t, n[0], n[n.length - 1]);
  if (s > 0) return n.find((i) => i > a + 0.015) ?? n[n.length - 1];
  for (let i = n.length - 1; i >= 0; i -= 1)
    if (n[i] < a - 0.015) return n[i];
  return n[0];
}
function Qi(t, s, n = {}) {
  const { min: a = 0.25, max: i = 3, enabled: o = !0 } = n;
  se(() => {
    const d = t.current;
    if (!d || !o) return;
    const l = (u) => {
      if (!u.ctrlKey && !u.metaKey) return;
      u.preventDefault(), u.stopPropagation();
      const f = d.getBoundingClientRect(), p = u.clientX - f.left, m = u.clientY - f.top, b = d.scrollLeft, v = d.scrollTop, w = Math.max(-120, Math.min(120, u.deltaY)), h = Math.exp(-w * 45e-4);
      s((g) => {
        const x = jt(g * h, a, i);
        if (Math.abs(x - g) > 1e-3 && g > 0) {
          const y = x / g;
          window.requestAnimationFrame(() => {
            d.scrollLeft = Math.max(0, (b + p) * y - p), d.scrollTop = Math.max(0, (v + m) * y - m);
          });
        }
        return x;
      });
    };
    return d.addEventListener("wheel", l, { passive: !1 }), () => d.removeEventListener("wheel", l);
  }, [t, s, a, i, o]);
}
function Ji({
  zoom: t,
  onChange: s,
  min: n = 0.25,
  max: a = 3,
  presets: i = Dl,
  onFitWidth: o,
  onFitPage: d,
  compact: l = !1,
  className: u
}) {
  const [f, p] = C(!1), m = W(null), b = W(null), v = Ie({
    open: f,
    triggerRef: m,
    floatingRef: b,
    onClose: () => p(!1),
    placement: "top",
    align: "center",
    minWidth: 168,
    offset: 8,
    estimatedHeight: 240
  }), w = f ? ge(m.current) : { isDark: !1, themeStyle: {} };
  Et(f, () => p(!1), 75);
  const h = Math.round(jt(t, n, a) * 100), g = c(
    "inline-flex items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
    l ? "h-5 w-5" : "h-7 w-7"
  );
  return /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface px-1 text-fg",
        l ? "h-6 text-[11px]" : "h-8 text-[12px] shadow-tk-xs",
        u
      ),
      children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "缩小",
            "aria-label": "缩小",
            disabled: t <= n + 5e-3,
            onClick: () => s(jt(an(t, -1), n, a)),
            className: g,
            children: /* @__PURE__ */ e(Sr, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            ref: m,
            type: "button",
            "aria-expanded": f,
            "aria-label": "缩放比例预设",
            onClick: () => p((x) => !x),
            className: c(
              "inline-flex items-center justify-center gap-1 rounded-md px-1.5 font-mono font-medium tabular-nums text-fg transition-colors hover:bg-subtle",
              l ? "h-5 min-w-[46px] text-[11px]" : "h-7 min-w-[56px] text-[12px]"
            ),
            children: [
              /* @__PURE__ */ r("span", { children: [
                h,
                "%"
              ] }),
              /* @__PURE__ */ e(Ke, { className: c("h-3 w-3 text-fg-muted transition-transform", f && "rotate-180") })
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
            onClick: () => s(jt(an(t, 1), n, a)),
            className: g,
            children: /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" })
          }
        ),
        (d || o) && /* @__PURE__ */ r(oe, { children: [
          /* @__PURE__ */ e("span", { className: "mx-0.5 h-3.5 w-px bg-line" }),
          o && /* @__PURE__ */ e("button", { type: "button", title: "适应宽度", "aria-label": "适应宽度", onClick: o, className: g, children: /* @__PURE__ */ e(pn, { className: "h-3.5 w-3.5" }) }),
          d && /* @__PURE__ */ e("button", { type: "button", title: "适应整页", "aria-label": "适应整页", onClick: d, className: g, children: /* @__PURE__ */ e(xn, { className: "h-3.5 w-3.5" }) })
        ] }),
        f && typeof document < "u" && xe(
          /* @__PURE__ */ e("div", { className: c(w.isDark && "dark"), style: w.themeStyle, children: /* @__PURE__ */ r(
            "div",
            {
              ref: b,
              style: {
                position: "fixed",
                top: v.top,
                left: v.left,
                minWidth: 168,
                zIndex: 1200,
                visibility: v.ready ? "visible" : "hidden"
              },
              className: c(
                "rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg",
                v.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
              ),
              children: [
                i.map((x) => {
                  const y = Math.abs(x - t) < 0.02;
                  return /* @__PURE__ */ r(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        s(jt(x, n, a)), p(!1);
                      },
                      className: c(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 font-mono text-[12px] transition-colors",
                        y ? "bg-brand-soft font-semibold text-brand" : "text-fg hover:bg-subtle"
                      ),
                      children: [
                        /* @__PURE__ */ r("span", { children: [
                          Math.round(x * 100),
                          "%"
                        ] }),
                        x === 1 && /* @__PURE__ */ e("span", { className: "font-sans text-[10.5px] text-fg-muted", children: "原始大小" })
                      ]
                    },
                    x
                  );
                }),
                (o || d) && /* @__PURE__ */ e("div", { className: "my-1 h-px bg-line" }),
                o && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      o(), p(!1);
                    },
                    className: "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle",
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
                    onClick: () => {
                      d(), p(!1);
                    },
                    className: "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-fg hover:bg-subtle",
                    children: [
                      /* @__PURE__ */ e("span", { children: "适应整页" }),
                      /* @__PURE__ */ e("span", { className: "font-mono text-[10px] text-fg-muted", children: "Ctrl+0" })
                    ]
                  }
                )
              ]
            }
          ) }),
          document.body
        )
      ]
    }
  );
}
function eo({ left: t, center: s, right: n, className: a }) {
  return /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "flex h-7 w-full shrink-0 items-center justify-between gap-2 overflow-hidden border-t border-line bg-surface px-2.5 text-[11px] text-fg-secondary select-none sm:gap-3 sm:px-3",
        a
      ),
      children: [
        /* @__PURE__ */ e("div", { className: "flex min-w-0 flex-1 items-center gap-2 overflow-hidden sm:gap-2.5", children: t }),
        s && /* @__PURE__ */ e("div", { className: "hidden min-w-0 items-center gap-2 md:flex", children: s }),
        /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1.5 sm:gap-2", children: n })
      ]
    }
  );
}
function to({ icon: t, children: s, active: n, onClick: a, title: i, className: o }) {
  const d = c(
    "inline-flex h-5 items-center gap-1 rounded px-1.5 text-[11px] tabular-nums transition-colors",
    n ? "bg-brand-soft font-medium text-brand" : "text-fg-secondary",
    a && !n && "cursor-pointer hover:bg-subtle hover:text-fg",
    o
  );
  return a ? /* @__PURE__ */ r("button", { type: "button", title: i, onClick: a, className: d, children: [
    t,
    /* @__PURE__ */ e("span", { children: s })
  ] }) : /* @__PURE__ */ r("span", { title: i, className: d, children: [
    t,
    /* @__PURE__ */ e("span", { children: s })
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
function ro({
  label: t,
  value: s,
  min: n,
  max: a,
  step: i = 1,
  defaultValue: o = 0,
  unit: d = "",
  decimals: l,
  trackStyle: u = "default",
  disabled: f = !1,
  formatValue: p,
  onChange: m,
  onCommit: b,
  className: v
}) {
  const [w, h] = C(!1), [g, x] = C(""), y = W(null), D = W(null), N = Math.max(n, Math.min(a, Number.isFinite(s) ? s : o)), z = Math.max(1e-6, a - n), E = (N - n) / z * 100, T = n < 0 && a > 0, L = T ? (0 - n) / z * 100 : 0, A = l ?? (i < 0.1 ? 2 : i < 1 ? 1 : 0), I = p ? p(N) : `${T && N > 0 ? "+" : ""}${N.toFixed(A)}${d}`, k = (j) => {
    const P = Math.max(n, Math.min(a, j));
    return Number((Math.round(P / i) * i).toFixed(4));
  };
  se(() => {
    w && y.current && (y.current.focus(), y.current.select());
  }, [w]);
  const M = () => {
    h(!1);
    const j = Number.parseFloat(g.replace(/[^\d.+-]/g, ""));
    if (Number.isFinite(j)) {
      const P = k(j);
      m(P), b == null || b(P);
    }
  }, U = () => {
    if (f) return;
    const j = k(o);
    m(j), b == null || b(j);
  }, B = (j) => {
    if (f) return;
    j.currentTarget.setPointerCapture(j.pointerId), D.current = { startX: j.clientX, startVal: N, moved: !1 };
    const F = (K) => {
      const q = D.current;
      if (!q) return;
      const te = K.clientX - q.startX;
      if (Math.abs(te) > 2 && (q.moved = !0), !q.moved) return;
      const de = K.shiftKey ? 0.25 : 1, ie = k(q.startVal + te / 160 * z * de);
      m(ie);
    }, Z = () => {
      const K = D.current;
      D.current = null, window.removeEventListener("pointermove", F), window.removeEventListener("pointerup", Z), K != null && K.moved && (b == null || b(N));
    };
    window.addEventListener("pointermove", F), window.addEventListener("pointerup", Z);
  }, H = Cl[u], _ = Math.abs(N - o) > i / 10;
  return /* @__PURE__ */ r("div", { className: c("flex flex-col gap-1.5 select-none", f && "opacity-50", v), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 text-[12px]", children: [
      /* @__PURE__ */ e(
        "span",
        {
          onPointerDown: B,
          onDoubleClick: U,
          title: "左右拖拽微调（按住 Shift 精细调节），双击恢复默认",
          className: c(
            "truncate font-medium text-fg-secondary transition-colors",
            !f && "cursor-ew-resize hover:text-fg"
          ),
          children: t
        }
      ),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
        _ && !f && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "恢复默认值",
            "aria-label": `重置${t}`,
            onClick: U,
            className: "inline-flex h-4 w-4 items-center justify-center rounded text-fg-muted transition-colors hover:bg-subtle hover:text-brand",
            children: /* @__PURE__ */ e(Ft, { className: "h-2.5 w-2.5" })
          }
        ),
        w ? /* @__PURE__ */ e(
          "input",
          {
            ref: y,
            value: g,
            onChange: (j) => x(j.target.value),
            onBlur: M,
            onKeyDown: (j) => {
              j.key === "Enter" && M(), j.key === "Escape" && h(!1);
            },
            className: "h-5 w-16 rounded border border-brand bg-surface px-1.5 text-right font-mono text-[11px] text-fg outline-none"
          }
        ) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: f,
            onClick: () => {
              x(String(N)), h(!0);
            },
            onDoubleClick: U,
            className: "rounded px-1 py-0.5 font-mono text-[11px] tabular-nums text-fg transition-colors hover:bg-subtle",
            children: I
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "relative flex h-4 items-center", children: [
      /* @__PURE__ */ r(
        "div",
        {
          className: "relative h-1.5 w-full overflow-hidden rounded-full bg-subtle",
          style: H ? { background: H } : void 0,
          children: [
            !H && /* @__PURE__ */ e(
              "div",
              {
                className: "absolute top-0 bottom-0 rounded-full bg-brand",
                style: T ? { left: `${Math.min(L, E)}%`, width: `${Math.abs(E - L)}%` } : { left: 0, width: `${E}%` }
              }
            ),
            T && /* @__PURE__ */ e(
              "span",
              {
                className: "pointer-events-none absolute top-0 bottom-0 w-px bg-fg/40",
                style: { left: `${L}%` }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ e(
        "span",
        {
          className: "pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand bg-white shadow-tk-xs transition-transform",
          style: { left: `${E}%` }
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          type: "range",
          "aria-label": t,
          disabled: f,
          min: n,
          max: a,
          step: i,
          value: N,
          onChange: (j) => m(Number(j.target.value)),
          onMouseUp: (j) => b == null ? void 0 : b(Number(j.currentTarget.value)),
          onTouchEnd: (j) => b == null ? void 0 : b(Number(j.currentTarget.value)),
          onDoubleClick: U,
          className: "absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        }
      )
    ] })
  ] });
}
function no({
  open: t,
  query: s,
  onQueryChange: n,
  totalMatches: a,
  activeIndex: i,
  onPrev: o,
  onNext: d,
  onClose: l,
  placeholder: u = "查找节点、文本或属性...",
  caseSensitive: f,
  onToggleCaseSensitive: p,
  testId: m,
  inputTestId: b,
  counterTestId: v,
  className: w
}) {
  const h = W(null);
  if (Et(t, l, 70), se(() => {
    t && window.requestAnimationFrame(() => {
      var y, D;
      (y = h.current) == null || y.focus(), (D = h.current) == null || D.select();
    });
  }, [t]), !t) return null;
  const x = s.trim().length > 0 ? a === 0 ? "无结果" : `${Math.min(i + 1, a)} / ${a}` : "";
  return /* @__PURE__ */ r(
    "div",
    {
      role: "search",
      "data-testid": m,
      onPointerDown: (y) => y.stopPropagation(),
      onDoubleClick: (y) => y.stopPropagation(),
      className: c(
        "inline-flex items-center gap-1 rounded-xl border border-line bg-elevated/95 px-2.5 py-1.5 shadow-tk-lg backdrop-blur-md animate-tk-menu-in",
        w
      ),
      children: [
        /* @__PURE__ */ e(ut, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: h,
            type: "text",
            "data-testid": b,
            value: s,
            onChange: (y) => n(y.target.value),
            onKeyDown: (y) => {
              y.nativeEvent.isComposing || (y.key === "Enter" ? (y.preventDefault(), y.shiftKey ? o() : d()) : y.key === "ArrowDown" ? (y.preventDefault(), d()) : y.key === "ArrowUp" && (y.preventDefault(), o()));
            },
            placeholder: u,
            className: "w-44 bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none sm:w-52"
          }
        ),
        x && /* @__PURE__ */ e(
          "span",
          {
            "data-testid": v,
            className: c(
              "shrink-0 px-1 font-mono text-[11px] tabular-nums",
              a === 0 ? "text-rose-600 dark:text-rose-400" : "text-fg-muted"
            ),
            children: x
          }
        ),
        p && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "区分大小写",
            "aria-pressed": f,
            onClick: p,
            className: c(
              "inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-semibold transition-colors",
              f ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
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
            onClick: o,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-secondary transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40",
            children: /* @__PURE__ */ e(Er, { className: "h-3.5 w-3.5" })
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
            children: /* @__PURE__ */ e(Ke, { className: "h-3.5 w-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            title: "关闭 (Esc)",
            "aria-label": "关闭查找栏",
            onClick: l,
            className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
            children: /* @__PURE__ */ e(le, { className: "h-3.5 w-3.5" })
          }
        )
      ]
    }
  );
}
function so({
  open: t,
  onClose: s,
  title: n = "快捷键速查表",
  description: a = "掌握高频键盘操作，大幅提升画布与工作台编辑效率。",
  categories: i,
  headerExtra: o
}) {
  return /* @__PURE__ */ e(ir, { open: t, onOpenChange: (d) => {
    d || s();
  }, title: n, description: a, size: "lg", children: /* @__PURE__ */ r("div", { className: "space-y-4", children: [
    o && /* @__PURE__ */ e("div", { className: "rounded-xl border border-line bg-subtle/60 px-3.5 py-2.5", children: o }),
    /* @__PURE__ */ e("div", { className: "grid gap-4 md:grid-cols-2", children: i.map((d) => /* @__PURE__ */ r(
      "div",
      {
        className: "rounded-xl border border-line bg-surface p-3.5",
        children: [
          /* @__PURE__ */ r("div", { className: "mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-brand", children: [
            /* @__PURE__ */ e(Ds, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ e("span", { children: d.title })
          ] }),
          /* @__PURE__ */ e("div", { className: "space-y-1.5", children: d.items.map((l) => /* @__PURE__ */ r(
            "div",
            {
              className: "flex items-center justify-between gap-3 rounded-lg px-1.5 py-1 text-[12.5px] transition-colors hover:bg-subtle/70",
              children: [
                /* @__PURE__ */ e("span", { className: "text-fg-secondary", children: l.label }),
                /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center gap-1", children: l.keys.map((u, f) => /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1", children: [
                  f > 0 && /* @__PURE__ */ e("span", { className: "text-[10px] text-fg-muted", children: l.separator ?? "+" }),
                  /* @__PURE__ */ e(Ca, { children: u })
                ] }, `${u}-${f}`)) })
              ]
            },
            `${d.title}-${l.label}`
          )) })
        ]
      },
      d.title
    )) })
  ] }) });
}
function ao({
  title: t,
  icon: s,
  extra: n,
  defaultOpen: a = !0,
  collapsible: i = !0,
  children: o,
  className: d
}) {
  const [l, u] = C(a);
  return /* @__PURE__ */ r("section", { className: c("border-b border-line last:border-b-0", d), children: [
    /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 px-3 py-2", children: [
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          disabled: !i,
          onClick: () => i && u((f) => !f),
          className: c(
            "flex min-w-0 flex-1 items-center gap-1.5 text-left text-[12px] font-semibold text-fg",
            i ? "cursor-pointer" : "cursor-default"
          ),
          children: [
            i && /* @__PURE__ */ e(
              qe,
              {
                className: c("h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform duration-200", l && "rotate-90")
              }
            ),
            s && /* @__PURE__ */ e("span", { className: "shrink-0 text-fg-muted", children: s }),
            /* @__PURE__ */ e("span", { className: "truncate", children: t })
          ]
        }
      ),
      n && /* @__PURE__ */ e("div", { className: "flex shrink-0 items-center gap-1", children: n })
    ] }),
    l && /* @__PURE__ */ e("div", { className: "space-y-2.5 px-3 pb-3 pt-0.5", children: o })
  ] });
}
function lo({ label: t, children: s, className: n }) {
  return /* @__PURE__ */ r("div", { className: c("grid grid-cols-[76px_minmax(0,1fr)] items-center gap-2", n), children: [
    /* @__PURE__ */ e("span", { className: "truncate text-[12px] text-fg-secondary", children: t }),
    /* @__PURE__ */ e("div", { className: "min-w-0", children: s })
  ] });
}
function El(t, s, n) {
  const a = s.trim().toLowerCase(), i = (o) => {
    var l;
    const d = [];
    for (const u of o) {
      const f = u.children ? i(u.children) : void 0, p = !a || u.name.toLowerCase().includes(a) || (((l = u.meta) == null ? void 0 : l.toLowerCase().includes(a)) ?? !1), m = n === "all" || u.type === n;
      (p && m || f && f.length > 0) && d.push({ ...u, children: f });
    }
    return d;
  };
  return i(t);
}
function io({
  items: t,
  selectedIds: s,
  onSelect: n,
  onToggleVisible: a,
  onToggleLock: i,
  onReorder: o,
  onContextMenu: d,
  searchable: l = !0,
  filterOptions: u,
  emptyText: f = "暂无图层",
  className: p
}) {
  const [m, b] = C(""), [v, w] = C("all"), [h, g] = C(() => {
    const A = {}, I = (k) => {
      var M;
      for (const U of k)
        (M = U.children) != null && M.length && (A[U.id] = !0, I(U.children));
    };
    return I(t), A;
  }), [x, y] = C(null), [D, N] = C(null), z = be(
    () => El(t, m, v),
    [t, m, v]
  ), E = be(() => new Set(s), [s]), T = (A, I) => {
    if (A.metaKey || A.ctrlKey) {
      const k = E.has(I) ? s.filter((M) => M !== I) : [...s, I];
      n(k);
    } else
      n([I]);
  }, L = (A, I = 0) => A.map((k) => {
    var j;
    const M = !!((j = k.children) != null && j.length), U = h[k.id] ?? !0, B = E.has(k.id), H = k.visible === !1, _ = k.locked === !0;
    return /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ r(
        "div",
        {
          role: "treeitem",
          "aria-selected": B,
          draggable: !!o,
          onDragStart: () => y(k.id),
          onDragOver: (P) => {
            !o || !x || x === k.id || (P.preventDefault(), N(k.id));
          },
          onDragLeave: () => {
            D === k.id && N(null);
          },
          onDrop: (P) => {
            P.preventDefault(), o && x && x !== k.id && o(x, k.id), y(null), N(null);
          },
          onDragEnd: () => {
            y(null), N(null);
          },
          onClick: (P) => T(P, k.id),
          onContextMenu: (P) => d == null ? void 0 : d(P, k),
          style: { paddingLeft: 8 + I * 14 },
          className: c(
            "group flex h-8 cursor-pointer items-center gap-1.5 rounded-lg pr-1.5 text-[12px] transition-colors select-none",
            B ? "bg-brand-soft font-medium text-brand" : "text-fg hover:bg-subtle",
            H && "opacity-50",
            D === k.id && "ring-1 ring-brand"
          ),
          children: [
            o && /* @__PURE__ */ e(dn, { className: "h-3 w-3 shrink-0 text-fg-muted opacity-0 transition-opacity group-hover:opacity-70" }),
            M ? /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": U ? "折叠图层组" : "展开图层组",
                onClick: (P) => {
                  P.stopPropagation(), g((F) => ({ ...F, [k.id]: !U }));
                },
                className: "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-fg-muted hover:text-fg",
                children: /* @__PURE__ */ e(qe, { className: c("h-3 w-3 transition-transform", U && "rotate-90") })
              }
            ) : /* @__PURE__ */ e("span", { className: "h-4 w-4 shrink-0" }),
            k.thumbnail ? /* @__PURE__ */ e("span", { className: "inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-subtle", children: k.thumbnail }) : /* @__PURE__ */ e("span", { className: "inline-flex h-4 w-4 shrink-0 items-center justify-center text-fg-muted", children: k.icon ?? (M ? U ? /* @__PURE__ */ e(wn, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(kn, { className: "h-3.5 w-3.5" }) : null) }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 truncate", children: k.name }),
            k.meta && /* @__PURE__ */ e("span", { className: "hidden shrink-0 font-mono text-[10px] text-fg-muted group-hover:hidden sm:inline", children: k.meta }),
            /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-0.5", children: [
              i && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: _ ? "解锁图层" : "锁定图层",
                  "aria-label": _ ? "解锁图层" : "锁定图层",
                  onClick: (P) => {
                    P.stopPropagation(), i(k.id);
                  },
                  className: c(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    _ ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: _ ? /* @__PURE__ */ e(zn, { className: "h-3 w-3" }) : /* @__PURE__ */ e(Cs, { className: "h-3 w-3" })
                }
              ),
              a && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: H ? "显示图层" : "隐藏图层",
                  "aria-label": H ? "显示图层" : "隐藏图层",
                  onClick: (P) => {
                    P.stopPropagation(), a(k.id);
                  },
                  className: c(
                    "inline-flex h-5 w-5 items-center justify-center rounded transition-opacity hover:bg-surface",
                    H ? "text-fg-muted opacity-100" : "text-fg-muted opacity-0 group-hover:opacity-100"
                  ),
                  children: H ? /* @__PURE__ */ e(cn, { className: "h-3 w-3" }) : /* @__PURE__ */ e(jr, { className: "h-3 w-3" })
                }
              )
            ] })
          ]
        }
      ),
      M && U && L(k.children, I + 1)
    ] }, k.id);
  });
  return /* @__PURE__ */ r("div", { className: c("flex flex-col rounded-xl border border-line bg-surface", p), children: [
    (l || (u == null ? void 0 : u.length)) && /* @__PURE__ */ r("div", { className: "space-y-2 border-b border-line p-2", children: [
      l && /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(ut, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: m,
            onChange: (A) => b(A.target.value),
            placeholder: "搜索图层或节点...",
            className: "h-7 w-full rounded-lg border border-line bg-canvas pl-7 pr-2 text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        )
      ] }),
      u && u.length > 0 && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1", children: u.map((A) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => w(A.value),
          className: c(
            "rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors",
            v === A.value ? "bg-brand-soft text-brand" : "text-fg-muted hover:bg-subtle hover:text-fg"
          ),
          children: A.label
        },
        A.value
      )) })
    ] }),
    /* @__PURE__ */ e("div", { role: "tree", className: "max-h-72 space-y-0.5 overflow-y-auto p-1.5", children: z.length > 0 ? L(z) : /* @__PURE__ */ e("div", { className: "py-6 text-center text-[12px] text-fg-muted", children: f }) })
  ] });
}
function oo({
  spaces: t,
  activeId: s,
  onSelect: n,
  onCreateTeam: a,
  compact: i = !1,
  className: o
}) {
  const [d, l] = C(!1), u = W(null), f = W(null), p = Ie({
    open: d,
    triggerRef: u,
    floatingRef: f,
    onClose: () => l(!1),
    placement: "top",
    align: "start",
    minWidth: 256,
    offset: 8,
    estimatedHeight: 280
  }), m = d ? ge(u.current) : { isDark: !1, themeStyle: {} };
  Et(d, () => l(!1), 75);
  const b = t.find((y) => y.id === s) ?? t[0], v = t.filter((y) => y.kind === "personal"), w = t.filter((y) => y.kind === "team");
  if (!b) return null;
  const h = b.kind === "personal", g = h ? "私有空间 · 仅自己可见" : ["团队空间", b.roleLabel, typeof b.memberCount == "number" ? `${b.memberCount}人` : ""].filter(Boolean).join(" · "), x = (y) => {
    const D = y.id === b.id, N = y.kind === "personal";
    return /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": D,
        onClick: () => {
          l(!1), D || n(y.id);
        },
        className: c(
          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors",
          D ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: c(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                N ? "bg-subtle text-fg-secondary" : "bg-brand-soft text-brand"
              ),
              children: N ? /* @__PURE__ */ e(Yr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Zr, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ r("span", { className: "flex items-center gap-1.5 text-[12.5px] font-semibold", children: [
              /* @__PURE__ */ e("span", { className: "truncate", children: y.name }),
              N && /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-0.5 rounded bg-subtle px-1 py-0.5 text-[10px] font-medium text-fg-muted", children: [
                /* @__PURE__ */ e(zn, { className: "h-2.5 w-2.5" }),
                "私有"
              ] })
            ] }),
            /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: N ? "仅自己可见 · 私有工作空间" : [y.roleLabel ?? "团队成员", typeof y.memberCount == "number" ? `${y.memberCount}人` : ""].filter(Boolean).join(" · ") })
          ] }),
          D && /* @__PURE__ */ e(ke, { className: "h-4 w-4 shrink-0 text-brand" })
        ]
      },
      y.id
    );
  };
  return /* @__PURE__ */ r("div", { className: c("relative", o), children: [
    /* @__PURE__ */ r(
      "button",
      {
        ref: u,
        type: "button",
        "aria-haspopup": "listbox",
        "aria-expanded": d,
        onClick: () => l((y) => !y),
        className: c(
          "flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-2.5 py-2 text-left transition-colors hover:border-line-strong hover:bg-subtle/60",
          i && "w-auto justify-center p-1.5"
        ),
        children: [
          /* @__PURE__ */ e(
            "span",
            {
              className: c(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                h ? "bg-subtle text-fg-secondary" : "bg-brand text-white"
              ),
              children: h ? /* @__PURE__ */ e(Yr, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Zr, { className: "h-3.5 w-3.5" })
            }
          ),
          !i && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ r("span", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ e("span", { className: "block truncate text-[12.5px] font-semibold text-fg", children: b.name }),
              /* @__PURE__ */ e("span", { className: "block truncate text-[11px] text-fg-muted", children: g })
            ] }),
            /* @__PURE__ */ e(Ms, { className: "h-3.5 w-3.5 shrink-0 text-fg-muted" })
          ] })
        ]
      }
    ),
    d && typeof document < "u" && xe(
      /* @__PURE__ */ e("div", { className: c(m.isDark && "dark"), style: m.themeStyle, children: /* @__PURE__ */ r(
        "div",
        {
          ref: f,
          role: "listbox",
          "aria-label": "切换个人或团队空间",
          style: {
            position: "fixed",
            top: p.top,
            left: p.left,
            minWidth: 256,
            zIndex: 1200,
            visibility: p.ready ? "visible" : "hidden"
          },
          className: c(
            "rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg",
            p.placement === "top" ? "origin-bottom animate-tk-menu-in-up" : "origin-top animate-tk-menu-in"
          ),
          children: [
            v.length > 0 && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ e("div", { className: "px-2.5 pb-1 pt-1 text-[10.5px] font-semibold text-fg-muted", children: "个人空间" }),
              /* @__PURE__ */ e("div", { className: "space-y-0.5", children: v.map(x) }),
              /* @__PURE__ */ e("div", { className: "my-1.5 h-px bg-line" })
            ] }),
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-2.5 pb-1 text-[10.5px] font-semibold text-fg-muted", children: [
              /* @__PURE__ */ e("span", { children: "团队空间" }),
              w.length > 0 && /* @__PURE__ */ e("span", { children: w.length })
            ] }),
            /* @__PURE__ */ e("div", { className: "max-h-52 space-y-0.5 overflow-y-auto", children: w.length > 0 ? w.map(x) : /* @__PURE__ */ e("p", { className: "px-2.5 py-2 text-[11.5px] leading-relaxed text-fg-muted", children: "暂无团队空间。创建团队后可邀请成员协作。" }) }),
            a && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ e("div", { className: "my-1.5 h-px bg-line" }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    l(!1), a();
                  },
                  className: "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-brand transition-colors hover:bg-brand-soft",
                  children: [
                    /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ e("span", { children: "新建团队空间" })
                  ]
                }
              )
            ] })
          ]
        }
      ) }),
      document.body
    )
  ] });
}
function co({
  open: t,
  communityEdition: s = !1,
  title: n = "Tokeny 积分余额不足",
  message: a,
  rechargeUrl: i,
  onRecharge: o,
  onConfigureByok: d,
  onSwitchOffline: l,
  onClose: u,
  testId: f = "quota-prompt-card",
  rechargeTestId: p = "quota-recharge-cta",
  className: m
}) {
  return !t || s ? null : /* @__PURE__ */ r(
    "div",
    {
      role: "alert",
      "data-testid": f,
      className: c(
        "w-80 rounded-2xl border border-amber-500/35 bg-elevated p-4 text-[12px] shadow-tk-lg animate-tk-menu-in-up",
        m
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400", children: [
            /* @__PURE__ */ e(Ut, { className: "h-4 w-4 shrink-0" }),
            /* @__PURE__ */ e("span", { children: n })
          ] }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭",
              onClick: u,
              className: "inline-flex h-5 w-5 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(le, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ e("p", { className: "mt-1.5 leading-relaxed text-fg-secondary", children: a }),
        /* @__PURE__ */ r("div", { className: "mt-3 flex flex-col gap-1.5", children: [
          (i || o) && (i ? /* @__PURE__ */ r(
            "a",
            {
              href: i,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-testid": p,
              onClick: u,
              className: "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-brand px-3 font-medium text-white transition-colors hover:bg-brand-hover",
              children: [
                /* @__PURE__ */ e("span", { children: "前往 Tokeny 充值 / 领取积分" }),
                /* @__PURE__ */ e(er, { className: "h-3.5 w-3.5" })
              ]
            }
          ) : /* @__PURE__ */ e(
            X,
            {
              variant: "primary",
              size: "sm",
              trailingIcon: /* @__PURE__ */ e(er, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                o == null || o(), u();
              },
              children: "前往 Tokeny 充值 / 领取积分"
            }
          )),
          d && /* @__PURE__ */ e(
            X,
            {
              variant: "secondary",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Sn, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                d(), u();
              },
              children: "配置自有 API Key / 本地 Ollama (BYOK)"
            }
          ),
          l && /* @__PURE__ */ e(
            X,
            {
              variant: "soft",
              size: "sm",
              leadingIcon: /* @__PURE__ */ e(Be, { className: "h-3.5 w-3.5" }),
              onClick: () => {
                l(), u();
              },
              children: "切换离线基础规则模式"
            }
          )
        ] })
      ]
    }
  );
}
function uo({
  productName: t,
  tagline: s = "一个 Tokeny 账号，畅通矩阵全线云端空间与 AI 积分网关。",
  benefits: n = [
    "本地单二进制与云端团队空间无缝切换，草稿实时保存不丢失",
    "内置多模型 AI 助手与统一 Tokeny 积分计量，支持 BYOK 逃生",
    "企业级权限隔离、多人协作分享与高清无损多格式导出"
  ],
  ssoEnabled: a = !0,
  providerName: i = "Tokeny",
  onSsoLogin: o,
  onLocalSubmit: d,
  onAutoLogin: l,
  autoLoginLabel: u = "一键快速进入体验空间",
  onBackHome: f,
  themeMode: p,
  onToggleTheme: m,
  testId: b = "sso-login-gate",
  className: v
}) {
  const [w, h] = C("login"), [g, x] = C(""), [y, D] = C(""), [N, z] = C(""), [E, T] = C(!1), [L, A] = C(null), I = async (k) => {
    if (k.preventDefault(), !(E || !d)) {
      if (!g.trim() || !y.trim()) {
        A("请输入完整的邮箱与密码");
        return;
      }
      T(!0), A(null);
      try {
        await d({
          mode: w,
          email: g.trim(),
          password: y,
          displayName: w === "register" ? N.trim() : void 0
        });
      } catch (M) {
        A(M instanceof Error ? M.message : "认证失败，请重试");
      } finally {
        T(!1);
      }
    }
  };
  return /* @__PURE__ */ r(
    "div",
    {
      "data-testid": b,
      className: c(
        "overflow-hidden rounded-2xl border border-line bg-surface shadow-tk-md",
        v
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between border-b border-line px-5 py-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ e(rr, { size: 26 }),
            /* @__PURE__ */ e("span", { className: "text-[14px] font-semibold text-fg", children: t })
          ] }),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
            f && /* @__PURE__ */ e(X, { variant: "ghost", size: "sm", onClick: f, children: "返回首页" }),
            m && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "切换主题",
                onClick: m,
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg-secondary hover:bg-subtle hover:text-fg",
                children: p === "dark" ? /* @__PURE__ */ e(As, { className: "h-4 w-4" }) : /* @__PURE__ */ e(_s, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ r("div", { className: "grid gap-6 p-6 md:grid-cols-[1.1fr_1fr]", children: [
          /* @__PURE__ */ r("div", { className: "flex flex-col justify-between gap-5", children: [
            /* @__PURE__ */ r("div", { children: [
              /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand", children: [
                /* @__PURE__ */ e(Be, { className: "h-3 w-3" }),
                i,
                " 统一通行证"
              ] }),
              /* @__PURE__ */ r("h3", { className: "mt-3 text-[20px] font-bold tracking-tight text-fg", children: [
                "欢迎使用 ",
                t
              ] }),
              /* @__PURE__ */ e("p", { className: "mt-1.5 text-[13px] leading-relaxed text-fg-secondary", children: s })
            ] }),
            /* @__PURE__ */ e("ul", { className: "space-y-2.5", children: n.map((k) => /* @__PURE__ */ r("li", { className: "flex items-start gap-2 text-[12.5px] leading-relaxed text-fg-secondary", children: [
              /* @__PURE__ */ e(ar, { className: "mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" }),
              /* @__PURE__ */ e("span", { children: k })
            ] }, k)) })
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
                leadingIcon: /* @__PURE__ */ e(kr, { className: "h-4 w-4" }),
                onClick: o,
                children: [
                  "使用 ",
                  i,
                  " 账号一键登录"
                ]
              }
            ),
            d && /* @__PURE__ */ e("div", { className: "text-center text-[11.5px] text-fg-muted", children: "私有化部署环境可使用管理员分配的本地账号登录" })
          ] }) : /* @__PURE__ */ r("form", { onSubmit: I, className: "space-y-3", children: [
            /* @__PURE__ */ r("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ e("span", { className: "text-[15px] font-semibold text-fg", children: w === "login" ? "本地账号登录" : "注册本地账号" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    h((k) => k === "login" ? "register" : "login"), A(null);
                  },
                  className: "text-[12px] font-medium text-brand hover:underline",
                  children: w === "login" ? "去注册" : "已有账号？登录"
                }
              )
            ] }),
            w === "register" && /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                value: N,
                onChange: (k) => z(k.target.value),
                placeholder: "显示昵称（可选）",
                className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            ),
            /* @__PURE__ */ e(
              "input",
              {
                type: "email",
                value: g,
                onChange: (k) => x(k.target.value),
                placeholder: "工作邮箱",
                className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            ),
            /* @__PURE__ */ e(
              "input",
              {
                type: "password",
                value: y,
                onChange: (k) => D(k.target.value),
                placeholder: "密码",
                className: "h-9 w-full rounded-lg border border-line bg-surface px-3 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            ),
            L && /* @__PURE__ */ e("p", { className: "text-[12px] text-rose-600 dark:text-rose-400", children: L }),
            /* @__PURE__ */ e(
              X,
              {
                type: "submit",
                variant: "primary",
                className: "w-full",
                loading: E,
                leadingIcon: w === "login" ? /* @__PURE__ */ e(kr, { className: "h-4 w-4" }) : /* @__PURE__ */ e(jn, { className: "h-4 w-4" }),
                children: w === "login" ? "立即登录" : "创建账号并进入"
              }
            ),
            l && /* @__PURE__ */ e(
              X,
              {
                type: "button",
                variant: "soft",
                size: "sm",
                className: "w-full",
                disabled: E,
                onClick: () => void l(),
                children: u
              }
            )
          ] }) })
        ] })
      ]
    }
  );
}
const Hn = [
  { value: "member", label: "协同成员" },
  { value: "admin", label: "管理员" },
  { value: "viewer", label: "只读访客" }
];
function mo({
  onSearch: t,
  onAdd: s,
  roleOptions: n = Hn,
  defaultRole: a = "member",
  title: i = "搜索组织内成员直接加入",
  placeholder: o = "输入姓名或邮箱搜索...",
  className: d
}) {
  const [l, u] = C(""), [f, p] = C(a), [m, b] = C([]), [v, w] = C(!1), [h, g] = C(null), [x, y] = C({});
  se(() => {
    const N = l.trim();
    if (!N) {
      b([]), w(!1);
      return;
    }
    let z = !1;
    w(!0);
    const E = window.setTimeout(async () => {
      try {
        const T = await t(N);
        z || b(T);
      } finally {
        z || w(!1);
      }
    }, 220);
    return () => {
      z = !0, window.clearTimeout(E);
    };
  }, [l, t]);
  const D = async (N) => {
    var z;
    if (!h) {
      g(N.id);
      try {
        if (await s(N, f) !== !1) {
          const T = ((z = n.find((L) => L.value === f)) == null ? void 0 : z.label) ?? f;
          y((L) => ({ ...L, [N.id]: T }));
        }
      } finally {
        g(null);
      }
    }
  };
  return /* @__PURE__ */ r("div", { className: c("space-y-3 rounded-xl border border-line bg-subtle/40 p-3.5", d), children: [
    /* @__PURE__ */ e("div", { className: "flex items-center justify-between gap-2 text-[12.5px] font-semibold text-fg", children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ e(jn, { className: "h-3.5 w-3.5 text-brand" }),
      /* @__PURE__ */ e("span", { children: i })
    ] }) }),
    /* @__PURE__ */ r("div", { className: "grid gap-2 sm:grid-cols-[1fr_132px]", children: [
      /* @__PURE__ */ r("div", { className: "relative", children: [
        /* @__PURE__ */ e(ut, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: l,
            onChange: (N) => u(N.target.value),
            placeholder: o,
            className: "h-9 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        ),
        v && /* @__PURE__ */ e(Ye, { className: "absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-fg-muted" })
      ] }),
      /* @__PURE__ */ e(Dt, { value: f, onValueChange: (N) => N && p(N), options: n, size: "md" })
    ] }),
    l.trim().length > 0 && /* @__PURE__ */ e("div", { className: "max-h-48 divide-y divide-tk-border overflow-y-auto rounded-lg border border-line bg-surface", children: m.length === 0 && !v ? /* @__PURE__ */ e("div", { className: "py-5 text-center text-[12px] text-fg-muted", children: "未找到匹配的组织成员" }) : m.map((N) => {
      const z = x[N.id] ?? N.currentRole;
      return /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2.5 px-3 py-2", children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-2.5", children: [
          /* @__PURE__ */ e(Gt, { name: N.name, src: N.avatarUrl, size: "sm" }),
          /* @__PURE__ */ r("div", { className: "min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "truncate text-[12.5px] font-medium text-fg", children: N.name }),
            N.email && /* @__PURE__ */ e("div", { className: "truncate text-[11px] text-fg-muted", children: N.email })
          ] })
        ] }),
        z ? /* @__PURE__ */ r("span", { className: "inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400", children: [
          /* @__PURE__ */ e(ke, { className: "h-3 w-3" }),
          z
        ] }) : /* @__PURE__ */ e(
          X,
          {
            size: "sm",
            variant: "soft",
            loading: h === N.id,
            onClick: () => void D(N),
            children: "添加"
          }
        )
      ] }, N.id);
    }) })
  ] });
}
function fo({
  links: t,
  onCreateLink: s,
  onRevokeLink: n,
  roleOptions: a = Hn,
  className: i
}) {
  var b;
  const [o, d] = C(((b = a[0]) == null ? void 0 : b.value) ?? "member"), [l, u] = C("7"), [f, p] = C(null), m = async (v) => {
    var w;
    try {
      await ((w = navigator.clipboard) == null ? void 0 : w.writeText(v.url));
    } catch {
    }
    p(v.id), window.setTimeout(() => p((h) => h === v.id ? null : h), 1600);
  };
  return /* @__PURE__ */ r("div", { className: c("space-y-3 rounded-xl border border-line bg-surface p-3.5", i), children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
      /* @__PURE__ */ r("div", { className: "inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-fg", children: [
        /* @__PURE__ */ e(Es, { className: "h-3.5 w-3.5 text-brand" }),
        /* @__PURE__ */ e("span", { children: "团队邀请链接" })
      ] }),
      s && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ e(Dt, { value: o, onValueChange: (v) => v && d(v), options: a, size: "sm", className: "w-28" }),
        /* @__PURE__ */ e(
          Dt,
          {
            value: l,
            onValueChange: (v) => v && u(v),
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
            leadingIcon: /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" }),
            onClick: () => s({ role: o, expiresInDays: Number(l) }),
            children: "生成链接"
          }
        )
      ] })
    ] }),
    t.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-lg border border-dashed border-line py-5 text-center text-[12px] text-fg-muted", children: "暂无有效邀请链接，点击上方按钮即可生成" }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: t.map((v) => /* @__PURE__ */ r(
      "div",
      {
        className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-subtle/40 px-3 py-2",
        children: [
          /* @__PURE__ */ r("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e("div", { className: "truncate font-mono text-[12px] text-fg", children: v.url }),
            /* @__PURE__ */ r("div", { className: "mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted", children: [
              /* @__PURE__ */ e("span", { className: "rounded bg-brand-soft px-1.5 py-0.5 font-medium text-brand", children: v.roleLabel }),
              /* @__PURE__ */ e("span", { children: v.expiresLabel }),
              typeof v.usedCount == "number" && /* @__PURE__ */ r("span", { children: [
                "已加入 ",
                v.usedCount,
                v.maxUses ? `/${v.maxUses}` : "",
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
                leadingIcon: f === v.id ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ e(nr, { className: "h-3.5 w-3.5" }),
                onClick: () => void m(v),
                children: f === v.id ? "已复制" : "复制"
              }
            ),
            n && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                title: "撤销该邀请链接",
                "aria-label": "撤销链接",
                onClick: () => n(v.id),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-rose-600-soft hover:text-rose-600 dark:text-rose-400",
                children: /* @__PURE__ */ e(Ot, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ]
      },
      v.id
    )) })
  ] });
}
const Il = [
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
function bo({
  items: t,
  onToggleRead: s,
  onMarkAllRead: n,
  onUndoMarkAllRead: a,
  onItemClick: i,
  onRefresh: o,
  className: d
}) {
  const [l, u] = C(!1), [f, p] = C("all"), [m, b] = C(null), v = be(() => t.filter((x) => !x.read), [t]), w = v.length, h = be(() => f === "unread" ? t.filter((x) => !x.read) : f === "mention" ? t.filter((x) => x.category === "mention") : f === "approval" ? t.filter((x) => x.category === "approval") : t, [t, f]), g = () => {
    const x = v.map((y) => y.id);
    x.length !== 0 && (n == null || n(), a && b(x));
  };
  return /* @__PURE__ */ r("div", { className: c("inline-flex", d), children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        "aria-label": `通知中心${w > 0 ? `，${w} 条未读` : ""}`,
        onClick: () => u(!0),
        className: "relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg-secondary transition-colors hover:bg-subtle hover:text-fg",
        children: [
          /* @__PURE__ */ e(Is, { className: "h-4 w-4" }),
          w > 0 && /* @__PURE__ */ e("span", { className: "absolute -right-1 -top-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white", children: w > 99 ? "99+" : w })
        ]
      }
    ),
    /* @__PURE__ */ e(
      Fn,
      {
        open: l,
        onClose: () => u(!1),
        title: "通知中心",
        description: w > 0 ? `当前有 ${w} 条未读消息` : "全部消息均已读",
        size: "md",
        children: /* @__PURE__ */ r("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ e("div", { className: "inline-flex items-center gap-1 rounded-lg bg-subtle p-1", children: Il.map((x) => /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => p(x.id),
                className: c(
                  "rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                  f === x.id ? "bg-surface text-fg shadow-tk-xs" : "text-fg-secondary hover:text-fg"
                ),
                children: [
                  x.label,
                  x.id === "unread" && w > 0 && /* @__PURE__ */ e("span", { className: "ml-1 font-mono text-[10.5px] text-brand", children: w })
                ]
              },
              x.id
            )) }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-1", children: [
              o && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: "刷新",
                  "aria-label": "刷新通知",
                  onClick: o,
                  className: "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted hover:bg-subtle hover:text-fg",
                  children: /* @__PURE__ */ e(sr, { className: "h-3.5 w-3.5" })
                }
              ),
              n && w > 0 && /* @__PURE__ */ e(
                X,
                {
                  size: "sm",
                  variant: "ghost",
                  leadingIcon: /* @__PURE__ */ e(Ts, { className: "h-3.5 w-3.5" }),
                  onClick: g,
                  children: "全部已读"
                }
              )
            ] })
          ] }),
          m && m.length > 0 && a && /* @__PURE__ */ r("div", { className: "flex items-center justify-between rounded-xl border border-brand/25 bg-brand-soft px-3 py-2 text-[12px] text-brand", children: [
            /* @__PURE__ */ r("span", { children: [
              "已将 ",
              m.length,
              " 条通知标为已读"
            ] }),
            /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => {
                  a(m), b(null);
                },
                className: "inline-flex items-center gap-1 font-semibold hover:underline",
                children: [
                  /* @__PURE__ */ e(Ft, { className: "h-3 w-3" }),
                  "撤销"
                ]
              }
            )
          ] }),
          h.length === 0 ? /* @__PURE__ */ r("div", { className: "flex flex-col items-center justify-center py-12 text-center text-fg-muted", children: [
            /* @__PURE__ */ e(Ls, { className: "h-8 w-8 opacity-40" }),
            /* @__PURE__ */ e("p", { className: "mt-2 text-[12.5px]", children: "当前分组暂无通知" })
          ] }) : /* @__PURE__ */ e("div", { className: "space-y-2", children: h.map((x) => {
            const y = Tl[x.category];
            return /* @__PURE__ */ r(
              "div",
              {
                onClick: () => i == null ? void 0 : i(x),
                className: c(
                  "group relative rounded-xl border p-3 transition-colors",
                  x.read ? "border-line bg-surface hover:bg-subtle/50" : "border-brand/25 bg-brand-soft/30 hover:bg-brand-soft/50",
                  i && "cursor-pointer"
                ),
                children: [
                  /* @__PURE__ */ r("div", { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
                      !x.read && /* @__PURE__ */ e("span", { className: "h-2 w-2 shrink-0 rounded-full bg-brand" }),
                      /* @__PURE__ */ e("span", { className: c("rounded px-1.5 py-0.5 text-[10.5px] font-medium", y.cls), children: y.label }),
                      /* @__PURE__ */ e("span", { className: "text-[13px] font-semibold text-fg", children: x.title })
                    ] }),
                    /* @__PURE__ */ e("span", { className: "shrink-0 text-[11px] text-fg-muted", children: x.time })
                  ] }),
                  x.description && /* @__PURE__ */ e("p", { className: "mt-1.5 text-[12px] leading-relaxed text-fg-secondary", children: x.description }),
                  /* @__PURE__ */ r("div", { className: "mt-2 flex items-center justify-between text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: x.actor ?? "Tokeny 通知" }),
                    s && /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        onClick: (D) => {
                          D.stopPropagation(), s(x.id, !x.read);
                        },
                        className: "font-medium text-brand opacity-0 transition-opacity hover:underline group-hover:opacity-100",
                        children: x.read ? "标为未读" : "标为已读"
                      }
                    )
                  ] })
                ]
              },
              x.id
            );
          }) })
        ] })
      }
    )
  ] });
}
function po({
  title: t,
  subtitle: s,
  updatedAt: n,
  badge: a,
  thumbnail: i,
  starred: o,
  onToggleStar: d,
  onOpen: l,
  menuItems: u,
  footerExtra: f,
  selected: p = !1,
  className: m
}) {
  return /* @__PURE__ */ r(
    "article",
    {
      className: c(
        "group flex flex-col overflow-hidden rounded-2xl border bg-surface transition-all duration-150",
        p ? "border-brand ring-2 ring-brand-soft" : "border-line hover:border-line-strong hover:shadow-tk-md",
        m
      ),
      children: [
        /* @__PURE__ */ r(
          "div",
          {
            onClick: l,
            className: c(
              "relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-subtle/60",
              l && "cursor-pointer"
            ),
            children: [
              i ? /* @__PURE__ */ e("div", { className: "h-full w-full transition-transform duration-300 group-hover:scale-[1.02]", children: i }) : /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Be, { className: "h-7 w-7 opacity-35" }) }),
              a && /* @__PURE__ */ e("div", { className: "absolute left-2.5 top-2.5 z-10", children: a }),
              d && /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  title: o ? "取消收藏" : "收藏",
                  "aria-label": o ? "取消收藏" : "收藏",
                  onClick: (b) => {
                    b.stopPropagation(), d();
                  },
                  className: c(
                    "absolute right-2.5 top-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface/90 backdrop-blur-sm transition-all",
                    o ? "text-amber-500 opacity-100" : "text-fg-muted opacity-0 hover:text-fg group-hover:opacity-100"
                  ),
                  children: /* @__PURE__ */ e(yr, { className: c("h-3.5 w-3.5", o && "fill-current") })
                }
              ),
              l && /* @__PURE__ */ e("div", { className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-150 group-hover:bg-black/15 group-hover:opacity-100", children: /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 rounded-lg bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-fg shadow-tk-sm", children: [
                /* @__PURE__ */ e(jr, { className: "h-3.5 w-3.5 text-brand" }),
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
                  onClick: l,
                  className: c(
                    "truncate text-[13.5px] font-semibold text-fg",
                    l && "cursor-pointer hover:text-brand"
                  ),
                  children: t
                }
              ),
              s && /* @__PURE__ */ e("p", { className: "mt-0.5 truncate text-[12px] text-fg-secondary", children: s })
            ] }),
            u && u.length > 0 && /* @__PURE__ */ e(
              ul,
              {
                align: "end",
                items: u,
                trigger: /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    "aria-label": "更多操作",
                    className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg",
                    children: /* @__PURE__ */ e(gn, { className: "h-4 w-4" })
                  }
                )
              }
            )
          ] }),
          (n || f) && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
            /* @__PURE__ */ e("span", { className: "inline-flex items-center gap-1 truncate", children: n && /* @__PURE__ */ r(oe, { children: [
              /* @__PURE__ */ e(Cr, { className: "h-3 w-3 shrink-0" }),
              /* @__PURE__ */ e("span", { children: n })
            ] }) }),
            f && /* @__PURE__ */ e("div", { className: "shrink-0", children: f })
          ] })
        ] })
      ]
    }
  );
}
function xo({
  templates: t,
  activeId: s,
  onSelect: n,
  onPreview: a,
  searchable: i = !0,
  columns: o = 3,
  emptyText: d = "没有找到匹配的模板",
  className: l
}) {
  const [u, f] = C(""), [p, m] = C("全部"), b = be(() => {
    const h = /* @__PURE__ */ new Set(["全部"]);
    for (const g of t) h.add(g.category);
    return Array.from(h);
  }, [t]), v = be(() => {
    const h = u.trim().toLowerCase();
    return t.filter((g) => {
      var x, y;
      return p !== "全部" && g.category !== p ? !1 : h ? g.name.toLowerCase().includes(h) || g.category.toLowerCase().includes(h) || (((x = g.description) == null ? void 0 : x.toLowerCase().includes(h)) ?? !1) || (((y = g.tags) == null ? void 0 : y.some((D) => D.toLowerCase().includes(h))) ?? !1) : !0;
    });
  }, [t, u, p]), w = o === 2 ? "sm:grid-cols-2" : o === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return /* @__PURE__ */ r("div", { className: c("space-y-4", l), children: [
    /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
      /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-1.5", children: b.map((h) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => m(h),
          className: c(
            "rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors",
            h === p ? "bg-brand text-white" : "bg-subtle text-fg-secondary hover:text-fg"
          ),
          children: h
        },
        h
      )) }),
      i && /* @__PURE__ */ r("div", { className: "relative w-full sm:w-56", children: [
        /* @__PURE__ */ e(ut, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-muted" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: u,
            onChange: (h) => f(h.target.value),
            placeholder: "搜索模板名称或标签...",
            className: "h-8 w-full rounded-lg border border-line bg-surface pl-8 pr-2.5 text-[12.5px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
          }
        )
      ] })
    ] }),
    v.length === 0 ? /* @__PURE__ */ e("div", { className: "rounded-xl border border-dashed border-line py-10 text-center text-[12.5px] text-fg-muted", children: d }) : /* @__PURE__ */ e("div", { className: c("grid gap-3.5", w), children: v.map((h) => {
      const g = h.id === s;
      return /* @__PURE__ */ r(
        "div",
        {
          className: c(
            "group flex flex-col overflow-hidden rounded-xl border bg-surface transition-all",
            g ? "border-brand ring-2 ring-brand-soft" : "border-line hover:border-line-strong hover:shadow-tk-md"
          ),
          children: [
            /* @__PURE__ */ r("div", { className: "relative aspect-[16/10] overflow-hidden border-b border-line bg-subtle/60", children: [
              h.preview ?? /* @__PURE__ */ e("div", { className: "flex h-full w-full items-center justify-center text-fg-muted", children: /* @__PURE__ */ e(Be, { className: "h-6 w-6 opacity-35" }) }),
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
                h.tags && h.tags.length > 0 && /* @__PURE__ */ e("div", { className: "mt-2 flex flex-wrap gap-1", children: h.tags.map((x) => /* @__PURE__ */ e(
                  "span",
                  {
                    className: "rounded bg-subtle px-1.5 py-0.5 text-[10px] text-fg-muted",
                    children: x
                  },
                  x
                )) })
              ] }),
              /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5 pt-1", children: [
                /* @__PURE__ */ e(
                  X,
                  {
                    size: "sm",
                    variant: g ? "soft" : "primary",
                    className: "flex-1",
                    onClick: () => n(h),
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
const Ll = {
  neutral: "bg-subtle text-fg-secondary",
  brand: "bg-brand-soft text-brand",
  success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/12 text-amber-500",
  danger: "bg-rose-500/12 text-rose-600 dark:text-rose-400"
};
function ho({
  columns: t,
  onMoveCard: s,
  onAddCard: n,
  onCardClick: a,
  renderCard: i,
  className: o
}) {
  const [d, l] = C(null), [u, f] = C(null), [p, m] = C(null), [b, v] = C(""), w = (h) => {
    const g = b.trim();
    g && n && n(h, g), v(""), m(null);
  };
  return /* @__PURE__ */ e("div", { className: c("flex gap-3.5 overflow-x-auto pb-2", o), children: t.map((h) => {
    const g = u === h.id && d && d.fromCol !== h.id;
    return /* @__PURE__ */ r(
      "div",
      {
        onDragOver: (x) => {
          !s || !d || (x.preventDefault(), f(h.id));
        },
        onDragLeave: () => {
          u === h.id && f(null);
        },
        onDrop: (x) => {
          x.preventDefault(), s && d && d.fromCol !== h.id && s(d.cardId, d.fromCol, h.id), l(null), f(null);
        },
        className: c(
          "flex w-72 shrink-0 flex-col rounded-2xl border bg-subtle/50 p-2.5 transition-colors",
          g ? "border-brand bg-brand-soft/30" : "border-line"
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
              /* @__PURE__ */ e("span", { className: "rounded-full bg-surface px-1.5 py-0.5 font-mono text-[11px] font-medium text-fg-muted", children: h.items.length })
            ] }),
            n && h.canAdd !== !1 && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": `在${h.title}添加卡片`,
                onClick: () => {
                  m(h.id), v("");
                },
                className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg",
                children: /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ r("div", { className: "flex flex-1 flex-col gap-2", children: [
            h.items.map((x) => /* @__PURE__ */ e(
              "div",
              {
                draggable: !!s,
                onDragStart: () => l({ cardId: x.id, fromCol: h.id }),
                onDragEnd: () => {
                  l(null), f(null);
                },
                onClick: () => a == null ? void 0 : a(x, h.id),
                className: c(
                  "rounded-xl border border-line bg-surface p-3 shadow-tk-xs transition-all hover:border-line-strong",
                  s && "cursor-grab active:cursor-grabbing",
                  a && "cursor-pointer",
                  (d == null ? void 0 : d.cardId) === x.id && "opacity-50"
                ),
                children: i ? i(x, h.id) : /* @__PURE__ */ r("div", { className: "space-y-2", children: [
                  x.tag && /* @__PURE__ */ e(
                    "span",
                    {
                      className: c(
                        "inline-block rounded px-1.5 py-0.5 text-[10.5px] font-medium",
                        Ll[x.tagTone ?? "neutral"]
                      ),
                      children: x.tag
                    }
                  ),
                  /* @__PURE__ */ e("div", { className: "text-[13px] font-medium leading-snug text-fg", children: x.title }),
                  x.description && /* @__PURE__ */ e("p", { className: "line-clamp-2 text-[11.5px] text-fg-secondary", children: x.description }),
                  (x.dueText || x.assignee || x.meta) && /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1 text-[11px] text-fg-muted", children: [
                    /* @__PURE__ */ e("span", { children: x.dueText }),
                    /* @__PURE__ */ e("span", { className: "truncate font-medium text-fg-secondary", children: x.meta ?? x.assignee })
                  ] })
                ] })
              },
              x.id
            )),
            p === h.id && /* @__PURE__ */ r("div", { className: "rounded-xl border border-brand bg-surface p-2.5 shadow-tk-sm", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  autoFocus: !0,
                  type: "text",
                  value: b,
                  onChange: (x) => v(x.target.value),
                  onKeyDown: (x) => {
                    x.key === "Enter" && w(h.id), x.key === "Escape" && m(null);
                  },
                  placeholder: "输入任务标题，回车创建...",
                  className: "w-full bg-transparent text-[12.5px] text-fg placeholder:text-fg-muted focus:outline-none"
                }
              ),
              /* @__PURE__ */ r("div", { className: "mt-2 flex items-center justify-end gap-1.5", children: [
                /* @__PURE__ */ e(X, { size: "sm", variant: "ghost", onClick: () => m(null), children: "取消" }),
                /* @__PURE__ */ e(X, { size: "sm", variant: "primary", onClick: () => w(h.id), children: "添加" })
              ] })
            ] }),
            n && h.canAdd !== !1 && p !== h.id && /* @__PURE__ */ r(
              "button",
              {
                type: "button",
                onClick: () => {
                  m(h.id), v("");
                },
                className: "flex h-8 items-center justify-center gap-1 rounded-xl border border-dashed border-line text-[12px] text-fg-muted transition-colors hover:border-brand/40 hover:bg-surface hover:text-brand",
                children: [
                  /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" }),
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
function go({
  title: t = "Tokeny AI",
  sessions: s,
  activeSessionId: n,
  streaming: a = !1,
  docked: i = !0,
  hideDockToggle: o,
  showSettings: d = !1,
  settingsOpen: l = !1,
  needsSetup: u = !1,
  onSwitchSession: f,
  onCreateSession: p,
  onRenameSession: m,
  onDeleteSession: b,
  onClearMessages: v,
  onToggleDock: w,
  onToggleSettings: h,
  onClose: g,
  className: x
}) {
  const { isCompact: y } = lr(), [D, N] = C(!1), [z, E] = C(null), [T, L] = C(""), A = W(null), I = !!w && !(o ?? y);
  Et(D, () => {
    N(!1), E(null);
  }, 75), se(() => {
    if (!D) return;
    const B = (H) => {
      var _;
      (_ = A.current) != null && _.contains(H.target) || (N(!1), E(null));
    };
    return window.addEventListener("mousedown", B), () => window.removeEventListener("mousedown", B);
  }, [D]);
  const k = s.find((B) => B.id === n) ?? s[0], M = (B) => {
    const H = T.trim();
    H && m && m(B, H), E(null);
  }, U = "inline-flex h-7 w-7 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-subtle hover:text-fg disabled:cursor-not-allowed disabled:opacity-40";
  return /* @__PURE__ */ r(
    "div",
    {
      ref: A,
      className: c(
        "relative flex h-11 shrink-0 items-center justify-between gap-2 border-b border-line bg-surface px-3",
        x
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex min-w-0 items-center gap-1.5", children: [
          /* @__PURE__ */ r("span", { className: "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand text-white", children: [
            /* @__PURE__ */ e(Be, { className: "h-3.5 w-3.5" }),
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
              onClick: () => N((B) => !B),
              className: "flex min-w-0 items-center gap-1 rounded-lg px-1.5 py-1 text-left transition-colors hover:bg-subtle",
              children: [
                /* @__PURE__ */ e("span", { className: "truncate text-[13px] font-semibold text-fg", children: (k == null ? void 0 : k.title) || t }),
                /* @__PURE__ */ e(
                  Ke,
                  {
                    className: c(
                      "h-3.5 w-3.5 shrink-0 text-fg-muted transition-transform",
                      D && "rotate-180"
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
                N(!1), p();
              },
              className: U,
              children: /* @__PURE__ */ e(Pe, { className: "h-3.5 w-3.5" })
            }
          ),
          v && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: "清空当前对话",
              "aria-label": "清空当前对话",
              disabled: a,
              onClick: v,
              className: U,
              children: /* @__PURE__ */ e(Nn, { className: "h-3.5 w-3.5" })
            }
          ),
          d && h && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              title: "模型与 API Key 设置",
              "aria-label": "模型设置",
              onClick: h,
              className: c(
                U,
                "relative",
                l && "bg-brand-soft text-brand"
              ),
              children: [
                /* @__PURE__ */ e($s, { className: "h-3.5 w-3.5" }),
                u && /* @__PURE__ */ e("span", { className: "absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" })
              ]
            }
          ),
          I && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              title: i ? "切换为浮窗" : "停靠到右侧",
              "aria-label": i ? "切换为浮窗" : "停靠到右侧",
              onClick: w,
              className: U,
              children: i ? /* @__PURE__ */ e(Ps, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Bs, { className: "h-3.5 w-3.5" })
            }
          ),
          g && /* @__PURE__ */ e("button", { type: "button", title: "关闭面板", "aria-label": "关闭面板", onClick: g, className: U, children: /* @__PURE__ */ e(le, { className: "h-3.5 w-3.5" }) })
        ] }),
        D && /* @__PURE__ */ r("div", { className: "absolute left-3 right-3 top-12 z-30 rounded-xl border border-line bg-elevated p-1.5 shadow-tk-lg animate-tk-menu-in", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center justify-between px-2 py-1 text-[10.5px] font-semibold text-fg-muted", children: [
            /* @__PURE__ */ r("span", { children: [
              "历史会话（",
              s.length,
              "）"
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => {
                  N(!1), p();
                },
                className: "text-brand hover:underline",
                children: "+ 新建"
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "max-h-56 space-y-0.5 overflow-y-auto", children: s.map((B) => {
            const H = B.id === n, _ = z === B.id;
            return /* @__PURE__ */ r(
              "div",
              {
                onClick: () => {
                  _ || (f(B.id), N(!1));
                },
                className: c(
                  "group flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] transition-colors",
                  H ? "bg-brand-soft text-brand" : "text-fg hover:bg-subtle"
                ),
                children: [
                  /* @__PURE__ */ e(Rs, { className: "h-3.5 w-3.5 shrink-0 opacity-70" }),
                  /* @__PURE__ */ e("div", { className: "min-w-0 flex-1", children: _ ? /* @__PURE__ */ e(
                    "input",
                    {
                      autoFocus: !0,
                      value: T,
                      onClick: (j) => j.stopPropagation(),
                      onChange: (j) => L(j.target.value),
                      onBlur: () => M(B.id),
                      onKeyDown: (j) => {
                        j.key === "Enter" && M(B.id), j.key === "Escape" && E(null);
                      },
                      className: "h-6 w-full rounded border border-brand bg-surface px-1.5 text-[12px] text-fg outline-none"
                    }
                  ) : /* @__PURE__ */ r(oe, { children: [
                    /* @__PURE__ */ e("div", { className: "truncate font-medium", children: B.title }),
                    B.updatedAt && /* @__PURE__ */ r("div", { className: "flex items-center gap-1 text-[10.5px] text-fg-muted", children: [
                      /* @__PURE__ */ e(Cr, { className: "h-2.5 w-2.5" }),
                      /* @__PURE__ */ e("span", { children: B.updatedAt })
                    ] })
                  ] }) }),
                  !_ && /* @__PURE__ */ r("div", { className: "flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100", children: [
                    m && /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "aria-label": "重命名会话",
                        onClick: (j) => {
                          j.stopPropagation(), E(B.id), L(B.title);
                        },
                        className: "inline-flex h-6 w-6 items-center justify-center rounded hover:bg-surface",
                        children: /* @__PURE__ */ e(hn, { className: "h-3 w-3" })
                      }
                    ),
                    b && s.length > 1 && /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "aria-label": "删除会话",
                        onClick: (j) => {
                          j.stopPropagation(), b(B.id);
                        },
                        className: "inline-flex h-6 w-6 items-center justify-center rounded text-rose-600 dark:text-rose-400 hover:bg-rose-500/12",
                        children: /* @__PURE__ */ e(Ot, { className: "h-3 w-3" })
                      }
                    )
                  ] })
                ]
              },
              B.id
            );
          }) })
        ] })
      ]
    }
  );
}
const Ml = {
  add: { label: "新增", cls: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" },
  update: { label: "调整", cls: "bg-brand-soft text-brand" },
  delete: { label: "删除", cls: "bg-rose-500/12 text-rose-600 dark:text-rose-400" },
  link: { label: "依赖", cls: "bg-sky-500/12 text-sky-600 dark:text-sky-400" },
  milestone: { label: "里程碑", cls: "bg-amber-500/12 text-amber-600 dark:text-amber-400" }
};
function vo({
  title: t = "AI 变更提案",
  baseRevision: s,
  impactSummary: n,
  changes: a,
  status: i,
  busy: o = null,
  onApply: d,
  onReject: l,
  onRegenerate: u,
  className: f
}) {
  return /* @__PURE__ */ r(
    "div",
    {
      className: c(
        "space-y-2.5 rounded-2xl border p-3.5 text-[12px] transition-colors",
        i === "pending" ? "border-brand/35 bg-brand-soft/25" : "border-line bg-subtle/50",
        f
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1.5 font-semibold text-fg", children: [
            /* @__PURE__ */ e(Fs, { className: "h-3.5 w-3.5 text-brand" }),
            /* @__PURE__ */ e("span", { children: t })
          ] }),
          s && /* @__PURE__ */ e("span", { className: "font-mono text-[10.5px] text-fg-muted", children: s })
        ] }),
        n && /* @__PURE__ */ e("p", { className: "text-[12px] leading-relaxed text-fg-secondary", children: n }),
        /* @__PURE__ */ e("ul", { className: "max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-line bg-surface p-2.5", children: a.map((p, m) => {
          const b = Ml[p.op];
          return /* @__PURE__ */ r("li", { className: "flex items-start gap-2 leading-snug text-fg", children: [
            /* @__PURE__ */ e("span", { className: c("mt-px shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold", b.cls), children: b.label }),
            /* @__PURE__ */ e("span", { className: "min-w-0 flex-1 break-words text-fg-secondary", children: p.summary })
          ] }, `${p.op}-${m}`);
        }) }),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-0.5", children: [
          i === "pending" && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] text-fg-muted", children: "确认后将原子写入当前文档" }),
            /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
              l && /* @__PURE__ */ e(X, { size: "sm", variant: "secondary", loading: o === "reject", disabled: o !== null, onClick: l, children: "放弃" }),
              d && /* @__PURE__ */ e(X, { size: "sm", variant: "primary", loading: o === "apply", disabled: o !== null, onClick: d, children: "应用变更" })
            ] })
          ] }),
          i === "applied" && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400", children: [
            /* @__PURE__ */ e(ar, { className: "h-3.5 w-3.5" }),
            "已应用到当前工作区"
          ] }),
          i === "rejected" && /* @__PURE__ */ r("span", { className: "inline-flex items-center gap-1 font-medium text-fg-muted", children: [
            /* @__PURE__ */ e(Tr, { className: "h-3.5 w-3.5" }),
            "已放弃此提案"
          ] }),
          i === "expired" && /* @__PURE__ */ r(oe, { children: [
            /* @__PURE__ */ e("span", { className: "text-[11.5px] font-medium text-amber-600 dark:text-amber-400", children: "文档版本已变更，该提案已过期" }),
            u && /* @__PURE__ */ e(
              X,
              {
                size: "sm",
                variant: "soft",
                leadingIcon: /* @__PURE__ */ e(sr, { className: "h-3 w-3" }),
                onClick: u,
                children: "基于最新版重算"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const Al = [
  { value: "openai", label: "OpenAI 兼容接口" },
  { value: "deepseek", label: "DeepSeek" },
  { value: "anthropic", label: "Anthropic Claude" },
  { value: "ollama", label: "本地 Ollama" }
];
function yo({
  value: t,
  onSave: s,
  onTestConnection: n,
  onClose: a,
  providerOptions: i = Al,
  className: o
}) {
  const [d, l] = C(t), [u, f] = C(!1), [p, m] = C(!1), [b, v] = C("idle"), w = async () => {
    if (!(!n || p)) {
      m(!0), v("idle");
      try {
        const g = await n(d);
        v(g ? "ok" : "fail");
      } catch {
        v("fail");
      } finally {
        m(!1);
      }
    }
  };
  return /* @__PURE__ */ r(
    "form",
    {
      onSubmit: async (g) => {
        if (g.preventDefault(), !u) {
          f(!0);
          try {
            await s(d);
          } finally {
            f(!1);
          }
        }
      },
      className: c(
        "space-y-3.5 rounded-2xl border border-line bg-surface p-4 shadow-tk-sm",
        o
      ),
      children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 border-b border-line pb-2.5", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(Sn, { className: "h-4 w-4 text-brand" }),
            /* @__PURE__ */ e("span", { className: "text-[13.5px] font-semibold text-fg", children: "自定义模型配置 (BYOK)" })
          ] }),
          a && /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              "aria-label": "关闭设置",
              onClick: a,
              className: "inline-flex h-6 w-6 items-center justify-center rounded-md text-fg-muted hover:bg-subtle hover:text-fg",
              children: /* @__PURE__ */ e(le, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ r("div", { className: "space-y-2.5", children: [
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "模型服务商" }),
            /* @__PURE__ */ e(
              Dt,
              {
                value: d.provider,
                onValueChange: (g) => g && l((x) => ({ ...x, provider: g })),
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
                onChange: (g) => l((x) => ({ ...x, baseUrl: g.target.value })),
                placeholder: "https://api.openai.com/v1",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "API Key（仅保存在本地环境）" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "password",
                value: d.apiKey,
                onChange: (g) => l((x) => ({ ...x, apiKey: g.target.value })),
                placeholder: "sk-...",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ r("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ e("span", { className: "text-[12px] font-medium text-fg-secondary", children: "默认模型名称" }),
            /* @__PURE__ */ e(
              "input",
              {
                type: "text",
                value: d.model,
                onChange: (g) => l((x) => ({ ...x, model: g.target.value })),
                placeholder: "gpt-4o-mini / deepseek-chat / qwen2.5",
                className: "h-8 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-[12px] text-fg placeholder:text-fg-muted focus:border-brand focus:outline-none"
              }
            )
          ] })
        ] }),
        b !== "idle" && /* @__PURE__ */ r(
          "div",
          {
            className: c(
              "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px]",
              b === "ok" ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/12 text-rose-600 dark:text-rose-400"
            ),
            children: [
              b === "ok" ? /* @__PURE__ */ e(ke, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e(Tr, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ e("span", { children: b === "ok" ? "接口连通性测试通过" : "连接失败，请核对 Base URL 或 Key" })
            ]
          }
        ),
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          n ? /* @__PURE__ */ e(
            X,
            {
              type: "button",
              size: "sm",
              variant: "secondary",
              loading: p,
              leadingIcon: p ? void 0 : /* @__PURE__ */ e(Ye, { className: "hidden" }),
              onClick: () => void w(),
              children: "测试连通性"
            }
          ) : /* @__PURE__ */ e("span", {}),
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: [
            a && /* @__PURE__ */ e(X, { type: "button", size: "sm", variant: "ghost", onClick: a, children: "取消" }),
            /* @__PURE__ */ e(X, { type: "submit", size: "sm", variant: "primary", loading: u, children: "保存配置" })
          ] })
        ] })
      ]
    }
  );
}
const _l = {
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
function wo({
  value: t,
  defaultValue: s = "",
  onChange: n,
  onSubmit: a,
  placeholder: i = "一句话描述需求，回车由 AI 生成...",
  actionLabel: o = "AI 生成",
  leadingIcon: d,
  size: l,
  loading: u = !1,
  disabled: f = !1,
  clearable: p = !0,
  inputRef: m,
  testId: b,
  inputTestId: v,
  submitTestId: w,
  className: h
}) {
  const g = ae(), x = l ?? g.size, y = _l[x], [D, N] = C(s), z = t !== void 0 ? t : D, E = (L) => {
    t === void 0 && N(L), n == null || n(L);
  };
  return /* @__PURE__ */ r(
    "form",
    {
      "data-testid": b,
      onSubmit: (L) => {
        L.preventDefault(), !(f || u) && (a == null || a(z));
      },
      className: c(
        "group flex w-full min-w-0 max-w-full items-center overflow-hidden border border-brand-border/80 bg-subtle shadow-tk-inset transition-all duration-150",
        "hover:border-brand/60 focus-within:border-brand focus-within:bg-surface focus-within:ring-[3px] focus-within:ring-brand/15",
        f && "cursor-not-allowed opacity-60",
        y.shell,
        h
      ),
      children: [
        /* @__PURE__ */ e("span", { className: "inline-flex shrink-0 items-center text-brand", children: d ?? /* @__PURE__ */ e(Be, { className: y.icon }) }),
        /* @__PURE__ */ e(
          "input",
          {
            ref: m,
            type: "text",
            "data-testid": v,
            value: z,
            disabled: f || u,
            onChange: (L) => E(L.target.value),
            placeholder: i,
            className: c(
              "h-full min-w-0 flex-1 border-0 bg-transparent text-fg outline-none placeholder:text-fg-dim disabled:cursor-not-allowed",
              y.input
            )
          }
        ),
        p && z.length > 0 && !f && !u && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-label": "清空输入",
            onClick: () => E(""),
            className: c(
              "inline-flex shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-muted hover:text-fg",
              y.clear
            ),
            children: /* @__PURE__ */ e(le, { className: "h-3 w-3" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "submit",
            "data-testid": w,
            disabled: f || u,
            className: c(
              "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-semibold text-brand-foreground transition-colors tk-btn-primary",
              "disabled:cursor-not-allowed disabled:opacity-55",
              y.button
            ),
            children: u ? /* @__PURE__ */ e(Ye, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ e("span", { children: o })
          }
        )
      ]
    }
  );
}
export {
  gl as AdaptiveNavigationShell,
  Fi as AdaptiveSheet,
  go as AiCopilotHeader,
  qi as AiImagePanel,
  Zi as AiPanel,
  wo as AiPromptBar,
  vo as AiProposalCard,
  yo as AiSettingsDrawer,
  Di as Alert,
  Kn as AppSwitcher,
  Gt as Avatar,
  zi as AvatarGroup,
  ya as BRAND_PRESETS,
  Wt as Badge,
  Ii as Banner,
  pl as BottomNavigationBar,
  hl as BottomSheet,
  fi as Breadcrumb,
  X as Button,
  Kl as ButtonGroup,
  Ol as CONTROL_HEIGHT,
  Pn as Calendar,
  pi as Card,
  vi as CardContent,
  gi as CardDescription,
  yi as CardFooter,
  xi as CardHeader,
  hi as CardTitle,
  Wl as CheckableTag,
  xt as Checkbox,
  ti as CheckboxGroup,
  Vl as CodeBlock,
  wi as Collapse,
  ni as ColorPicker,
  Ri as CommandPalette,
  Li as ConfirmDialog,
  Xi as ContextMenu,
  ql as CopyableText,
  Gl as CountBadge,
  Ar as CreditsPill,
  nn as DEFAULT_POINTS_PER_CREDIT,
  Dl as DEFAULT_ZOOM_PRESETS,
  Sl as DEFAULT_ZOOM_STEPS,
  ci as DataTable,
  ii as DatePicker,
  oi as DateRangePicker,
  Ci as Descriptions,
  ir as Dialog,
  Yl as Divider,
  Fn as Drawer,
  ul as DropdownMenu,
  Yi as EditorShell,
  eo as EditorStatusBar,
  Si as EmptyState,
  Vi as ErrorBoundary,
  no as FindBar,
  rt as FormField,
  Ze as IconButton,
  Ti as ImagePreview,
  Xl as Input,
  fo as InviteLinkPanel,
  ho as KanbanBoard,
  Ca as Kbd,
  Wi as LandingHeader,
  io as LayerTree,
  mo as MemberPicker,
  xl as NavigationRail,
  bo as NotificationCenter,
  Jl as NumberInput,
  li as OtpInput,
  Ga as Pagination,
  $i as Popconfirm,
  Ai as Popover,
  ro as ProSlider,
  tl as Progress,
  Mi as PromptDialog,
  lo as PropertyRow,
  ao as PropertySection,
  co as QuotaPromptCard,
  ri as RadioGroup,
  ai as Rate,
  po as ResourceCard,
  al as Result,
  mi as Segmented,
  Dt as Select,
  so as ShortcutsModal,
  vr as Skeleton,
  Xr as Slider,
  oo as SpaceSwitcher,
  Zl as Splitter,
  uo as SsoLoginGate,
  ji as Statistic,
  to as StatusBarItem,
  bi as Steps,
  ei as Switch,
  wl as TOKENY_ECOSYSTEM_APPS,
  vl as TOKENY_MEMBERSHIP_URL,
  Oi as TOKENY_SITE_URL,
  Ui as TOKENY_SSO_URL,
  ui as Tabs,
  Hl as Tag,
  si as TagInput,
  xo as TemplateGallery,
  Ql as Textarea,
  Ul as ThemeProvider,
  di as TimePicker,
  Ei as Timeline,
  Bi as ToastProvider,
  fl as ToastViewport,
  rr as TokenyLogoMark,
  Ki as TokenyUserMenu,
  _i as Tooltip,
  ki as Tree,
  Ni as Upload,
  Hi as UserPill,
  Jr as WINDOW_BREAKPOINTS,
  Gi as WorkspaceShell,
  Ji as ZoomControlBar,
  jt as clampZoom,
  Ua as classifyWidth,
  c as cn,
  Le as formatDisplayDate,
  sn as formatDisplayEmail,
  ct as formatIsoDate,
  yl as formatTokenyCredits,
  tr as parseFlexibleDate,
  an as stepZoom,
  Ka as useContainerSizeClass,
  Et as useEscapeStack,
  Pi as useToast,
  ae as useTokenyTheme,
  Qi as useWheelZoom,
  lr as useWindowSizeClass
};
