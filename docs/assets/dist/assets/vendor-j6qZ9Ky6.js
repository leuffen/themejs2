const breakpoints = [
  { name: "xs", minWidth: 0 },
  { name: "sm", minWidth: 576 },
  { name: "md", minWidth: 768 },
  { name: "lg", minWidth: 992 },
  { name: "xl", minWidth: 1200 },
  { name: "xxl", minWidth: 1400 }
];
const breakpointMap = breakpoints.reduce(
  (map, bp) => {
    map[bp.name] = bp.minWidth;
    return map;
  },
  {}
);
function getBreakpointMinWidth(breakpoint) {
  if (!(breakpoint in breakpointMap)) {
    throw new Error(`Unknown breakpoint: ${breakpoint}`);
  }
  return breakpointMap[breakpoint];
}
function getViewportWidth() {
  if (window.visualViewport) {
    return window.visualViewport.width;
  } else {
    return window.innerWidth;
  }
}
function getCurrentBreakpoint(width) {
  if (width === void 0) {
    width = getViewportWidth();
  }
  for (let i4 = breakpoints.length - 1; i4 >= 0; i4--) {
    if (width >= breakpoints[i4].minWidth) {
      return breakpoints[i4].name;
    }
  }
  return "xs";
}
function create_element(tag, attrs = {}, children = []) {
  if (!Array.isArray(children)) {
    children = [children];
  }
  const el = document.createElement(tag);
  for (const k2 in attrs) {
    if (attrs[k2] !== null && attrs[k2] !== void 0) {
      el.setAttribute(k2, attrs[k2] !== true ? attrs[k2] : "");
    }
  }
  for (const c2 of children)
    el.append(typeof c2 === "string" ? document.createTextNode(c2) : c2);
  return el;
}
const t$3 = globalThis, e$6 = t$3.ShadowRoot && (void 0 === t$3.ShadyCSS || t$3.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s$2 = /* @__PURE__ */ Symbol(), o$7 = /* @__PURE__ */ new WeakMap();
let n$3 = class n {
  constructor(t2, e4, o2) {
    if (this._$cssResult$ = true, o2 !== s$2) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t2, this.t = e4;
  }
  get styleSheet() {
    let t2 = this.o;
    const s2 = this.t;
    if (e$6 && void 0 === t2) {
      const e4 = void 0 !== s2 && 1 === s2.length;
      e4 && (t2 = o$7.get(s2)), void 0 === t2 && ((this.o = t2 = new CSSStyleSheet()).replaceSync(this.cssText), e4 && o$7.set(s2, t2));
    }
    return t2;
  }
  toString() {
    return this.cssText;
  }
};
const r$6 = (t2) => new n$3("string" == typeof t2 ? t2 : t2 + "", void 0, s$2), i$5 = (t2, ...e4) => {
  const o2 = 1 === t2.length ? t2[0] : e4.reduce((e5, s2, o3) => e5 + ((t3) => {
    if (true === t3._$cssResult$) return t3.cssText;
    if ("number" == typeof t3) return t3;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t3 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s2) + t2[o3 + 1], t2[0]);
  return new n$3(o2, t2, s$2);
}, S$1 = (s2, o2) => {
  if (e$6) s2.adoptedStyleSheets = o2.map((t2) => t2 instanceof CSSStyleSheet ? t2 : t2.styleSheet);
  else for (const e4 of o2) {
    const o3 = document.createElement("style"), n3 = t$3.litNonce;
    void 0 !== n3 && o3.setAttribute("nonce", n3), o3.textContent = e4.cssText, s2.appendChild(o3);
  }
}, c$2 = e$6 ? (t2) => t2 : (t2) => t2 instanceof CSSStyleSheet ? ((t3) => {
  let e4 = "";
  for (const s2 of t3.cssRules) e4 += s2.cssText;
  return r$6(e4);
})(t2) : t2;
const { is: i$4, defineProperty: e$5, getOwnPropertyDescriptor: h$2, getOwnPropertyNames: r$5, getOwnPropertySymbols: o$6, getPrototypeOf: n$2 } = Object, a$1 = globalThis, c$1 = a$1.trustedTypes, l$3 = c$1 ? c$1.emptyScript : "", p$3 = a$1.reactiveElementPolyfillSupport, d$1 = (t2, s2) => t2, u$1 = { toAttribute(t2, s2) {
  switch (s2) {
    case Boolean:
      t2 = t2 ? l$3 : null;
      break;
    case Object:
    case Array:
      t2 = null == t2 ? t2 : JSON.stringify(t2);
  }
  return t2;
}, fromAttribute(t2, s2) {
  let i4 = t2;
  switch (s2) {
    case Boolean:
      i4 = null !== t2;
      break;
    case Number:
      i4 = null === t2 ? null : Number(t2);
      break;
    case Object:
    case Array:
      try {
        i4 = JSON.parse(t2);
      } catch (t3) {
        i4 = null;
      }
  }
  return i4;
} }, f$2 = (t2, s2) => !i$4(t2, s2), b$1 = { attribute: true, type: String, converter: u$1, reflect: false, useDefault: false, hasChanged: f$2 };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a$1.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let y$1 = class y extends HTMLElement {
  static addInitializer(t2) {
    this._$Ei(), (this.l ??= []).push(t2);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t2, s2 = b$1) {
    if (s2.state && (s2.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t2) && ((s2 = Object.create(s2)).wrapped = true), this.elementProperties.set(t2, s2), !s2.noAccessor) {
      const i4 = /* @__PURE__ */ Symbol(), h2 = this.getPropertyDescriptor(t2, i4, s2);
      void 0 !== h2 && e$5(this.prototype, t2, h2);
    }
  }
  static getPropertyDescriptor(t2, s2, i4) {
    const { get: e4, set: r2 } = h$2(this.prototype, t2) ?? { get() {
      return this[s2];
    }, set(t3) {
      this[s2] = t3;
    } };
    return { get: e4, set(s3) {
      const h2 = e4?.call(this);
      r2?.call(this, s3), this.requestUpdate(t2, h2, i4);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t2) {
    return this.elementProperties.get(t2) ?? b$1;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d$1("elementProperties"))) return;
    const t2 = n$2(this);
    t2.finalize(), void 0 !== t2.l && (this.l = [...t2.l]), this.elementProperties = new Map(t2.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d$1("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d$1("properties"))) {
      const t3 = this.properties, s2 = [...r$5(t3), ...o$6(t3)];
      for (const i4 of s2) this.createProperty(i4, t3[i4]);
    }
    const t2 = this[Symbol.metadata];
    if (null !== t2) {
      const s2 = litPropertyMetadata.get(t2);
      if (void 0 !== s2) for (const [t3, i4] of s2) this.elementProperties.set(t3, i4);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t3, s2] of this.elementProperties) {
      const i4 = this._$Eu(t3, s2);
      void 0 !== i4 && this._$Eh.set(i4, t3);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s2) {
    const i4 = [];
    if (Array.isArray(s2)) {
      const e4 = new Set(s2.flat(1 / 0).reverse());
      for (const s3 of e4) i4.unshift(c$2(s3));
    } else void 0 !== s2 && i4.push(c$2(s2));
    return i4;
  }
  static _$Eu(t2, s2) {
    const i4 = s2.attribute;
    return false === i4 ? void 0 : "string" == typeof i4 ? i4 : "string" == typeof t2 ? t2.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t2) => this.enableUpdating = t2), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t2) => t2(this));
  }
  addController(t2) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t2), void 0 !== this.renderRoot && this.isConnected && t2.hostConnected?.();
  }
  removeController(t2) {
    this._$EO?.delete(t2);
  }
  _$E_() {
    const t2 = /* @__PURE__ */ new Map(), s2 = this.constructor.elementProperties;
    for (const i4 of s2.keys()) this.hasOwnProperty(i4) && (t2.set(i4, this[i4]), delete this[i4]);
    t2.size > 0 && (this._$Ep = t2);
  }
  createRenderRoot() {
    const t2 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S$1(t2, this.constructor.elementStyles), t2;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t2) => t2.hostConnected?.());
  }
  enableUpdating(t2) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t2) => t2.hostDisconnected?.());
  }
  attributeChangedCallback(t2, s2, i4) {
    this._$AK(t2, i4);
  }
  _$ET(t2, s2) {
    const i4 = this.constructor.elementProperties.get(t2), e4 = this.constructor._$Eu(t2, i4);
    if (void 0 !== e4 && true === i4.reflect) {
      const h2 = (void 0 !== i4.converter?.toAttribute ? i4.converter : u$1).toAttribute(s2, i4.type);
      this._$Em = t2, null == h2 ? this.removeAttribute(e4) : this.setAttribute(e4, h2), this._$Em = null;
    }
  }
  _$AK(t2, s2) {
    const i4 = this.constructor, e4 = i4._$Eh.get(t2);
    if (void 0 !== e4 && this._$Em !== e4) {
      const t3 = i4.getPropertyOptions(e4), h2 = "function" == typeof t3.converter ? { fromAttribute: t3.converter } : void 0 !== t3.converter?.fromAttribute ? t3.converter : u$1;
      this._$Em = e4;
      const r2 = h2.fromAttribute(s2, t3.type);
      this[e4] = r2 ?? this._$Ej?.get(e4) ?? r2, this._$Em = null;
    }
  }
  requestUpdate(t2, s2, i4, e4 = false, h2) {
    if (void 0 !== t2) {
      const r2 = this.constructor;
      if (false === e4 && (h2 = this[t2]), i4 ??= r2.getPropertyOptions(t2), !((i4.hasChanged ?? f$2)(h2, s2) || i4.useDefault && i4.reflect && h2 === this._$Ej?.get(t2) && !this.hasAttribute(r2._$Eu(t2, i4)))) return;
      this.C(t2, s2, i4);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t2, s2, { useDefault: i4, reflect: e4, wrapped: h2 }, r2) {
    i4 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t2) && (this._$Ej.set(t2, r2 ?? s2 ?? this[t2]), true !== h2 || void 0 !== r2) || (this._$AL.has(t2) || (this.hasUpdated || i4 || (s2 = void 0), this._$AL.set(t2, s2)), true === e4 && this._$Em !== t2 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t2));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t3) {
      Promise.reject(t3);
    }
    const t2 = this.scheduleUpdate();
    return null != t2 && await t2, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [t4, s3] of this._$Ep) this[t4] = s3;
        this._$Ep = void 0;
      }
      const t3 = this.constructor.elementProperties;
      if (t3.size > 0) for (const [s3, i4] of t3) {
        const { wrapped: t4 } = i4, e4 = this[s3];
        true !== t4 || this._$AL.has(s3) || void 0 === e4 || this.C(s3, void 0, i4, e4);
      }
    }
    let t2 = false;
    const s2 = this._$AL;
    try {
      t2 = this.shouldUpdate(s2), t2 ? (this.willUpdate(s2), this._$EO?.forEach((t3) => t3.hostUpdate?.()), this.update(s2)) : this._$EM();
    } catch (s3) {
      throw t2 = false, this._$EM(), s3;
    }
    t2 && this._$AE(s2);
  }
  willUpdate(t2) {
  }
  _$AE(t2) {
    this._$EO?.forEach((t3) => t3.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t2)), this.updated(t2);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t2) {
    return true;
  }
  update(t2) {
    this._$Eq &&= this._$Eq.forEach((t3) => this._$ET(t3, this[t3])), this._$EM();
  }
  updated(t2) {
  }
  firstUpdated(t2) {
  }
};
y$1.elementStyles = [], y$1.shadowRootOptions = { mode: "open" }, y$1[d$1("elementProperties")] = /* @__PURE__ */ new Map(), y$1[d$1("finalized")] = /* @__PURE__ */ new Map(), p$3?.({ ReactiveElement: y$1 }), (a$1.reactiveElementVersions ??= []).push("2.1.2");
const t$2 = globalThis, i$3 = (t2) => t2, s$1 = t$2.trustedTypes, e$4 = s$1 ? s$1.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0, h$1 = "$lit$", o$5 = `lit$${Math.random().toFixed(9).slice(2)}$`, n$1 = "?" + o$5, r$4 = `<${n$1}>`, l$2 = document, c = () => l$2.createComment(""), a = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2, u = Array.isArray, d = (t2) => u(t2) || "function" == typeof t2?.[Symbol.iterator], f$1 = "[ 	\n\f\r]", v$1 = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _$1 = /-->/g, m$2 = />/g, p$2 = RegExp(`>|${f$1}(?:([^\\s"'>=/]+)(${f$1}*=${f$1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), g$1 = /'/g, $ = /"/g, y2 = /^(?:script|style|textarea|title)$/i, x = (t2) => (i4, ...s2) => ({ _$litType$: t2, strings: i4, values: s2 }), b = x(1), E = /* @__PURE__ */ Symbol.for("lit-noChange"), A = /* @__PURE__ */ Symbol.for("lit-nothing"), C = /* @__PURE__ */ new WeakMap(), P = l$2.createTreeWalker(l$2, 129);
function V(t2, i4) {
  if (!u(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e$4 ? e$4.createHTML(i4) : i4;
}
const N = (t2, i4) => {
  const s2 = t2.length - 1, e4 = [];
  let n3, l2 = 2 === i4 ? "<svg>" : 3 === i4 ? "<math>" : "", c2 = v$1;
  for (let i5 = 0; i5 < s2; i5++) {
    const s3 = t2[i5];
    let a2, u2, d2 = -1, f2 = 0;
    for (; f2 < s3.length && (c2.lastIndex = f2, u2 = c2.exec(s3), null !== u2); ) f2 = c2.lastIndex, c2 === v$1 ? "!--" === u2[1] ? c2 = _$1 : void 0 !== u2[1] ? c2 = m$2 : void 0 !== u2[2] ? (y2.test(u2[2]) && (n3 = RegExp("</" + u2[2], "g")), c2 = p$2) : void 0 !== u2[3] && (c2 = p$2) : c2 === p$2 ? ">" === u2[0] ? (c2 = n3 ?? v$1, d2 = -1) : void 0 === u2[1] ? d2 = -2 : (d2 = c2.lastIndex - u2[2].length, a2 = u2[1], c2 = void 0 === u2[3] ? p$2 : '"' === u2[3] ? $ : g$1) : c2 === $ || c2 === g$1 ? c2 = p$2 : c2 === _$1 || c2 === m$2 ? c2 = v$1 : (c2 = p$2, n3 = void 0);
    const x2 = c2 === p$2 && t2[i5 + 1].startsWith("/>") ? " " : "";
    l2 += c2 === v$1 ? s3 + r$4 : d2 >= 0 ? (e4.push(a2), s3.slice(0, d2) + h$1 + s3.slice(d2) + o$5 + x2) : s3 + o$5 + (-2 === d2 ? i5 : x2);
  }
  return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i4 ? "</svg>" : 3 === i4 ? "</math>" : "")), e4];
};
class S {
  constructor({ strings: t2, _$litType$: i4 }, e4) {
    let r2;
    this.parts = [];
    let l2 = 0, a2 = 0;
    const u2 = t2.length - 1, d2 = this.parts, [f2, v2] = N(t2, i4);
    if (this.el = S.createElement(f2, e4), P.currentNode = this.el.content, 2 === i4 || 3 === i4) {
      const t3 = this.el.content.firstChild;
      t3.replaceWith(...t3.childNodes);
    }
    for (; null !== (r2 = P.nextNode()) && d2.length < u2; ) {
      if (1 === r2.nodeType) {
        if (r2.hasAttributes()) for (const t3 of r2.getAttributeNames()) if (t3.endsWith(h$1)) {
          const i5 = v2[a2++], s2 = r2.getAttribute(t3).split(o$5), e5 = /([.?@])?(.*)/.exec(i5);
          d2.push({ type: 1, index: l2, name: e5[2], strings: s2, ctor: "." === e5[1] ? I : "?" === e5[1] ? L : "@" === e5[1] ? z : H }), r2.removeAttribute(t3);
        } else t3.startsWith(o$5) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
        if (y2.test(r2.tagName)) {
          const t3 = r2.textContent.split(o$5), i5 = t3.length - 1;
          if (i5 > 0) {
            r2.textContent = s$1 ? s$1.emptyScript : "";
            for (let s2 = 0; s2 < i5; s2++) r2.append(t3[s2], c()), P.nextNode(), d2.push({ type: 2, index: ++l2 });
            r2.append(t3[i5], c());
          }
        }
      } else if (8 === r2.nodeType) if (r2.data === n$1) d2.push({ type: 2, index: l2 });
      else {
        let t3 = -1;
        for (; -1 !== (t3 = r2.data.indexOf(o$5, t3 + 1)); ) d2.push({ type: 7, index: l2 }), t3 += o$5.length - 1;
      }
      l2++;
    }
  }
  static createElement(t2, i4) {
    const s2 = l$2.createElement("template");
    return s2.innerHTML = t2, s2;
  }
}
function M(t2, i4, s2 = t2, e4) {
  if (i4 === E) return i4;
  let h2 = void 0 !== e4 ? s2._$Co?.[e4] : s2._$Cl;
  const o2 = a(i4) ? void 0 : i4._$litDirective$;
  return h2?.constructor !== o2 && (h2?._$AO?.(false), void 0 === o2 ? h2 = void 0 : (h2 = new o2(t2), h2._$AT(t2, s2, e4)), void 0 !== e4 ? (s2._$Co ??= [])[e4] = h2 : s2._$Cl = h2), void 0 !== h2 && (i4 = M(t2, h2._$AS(t2, i4.values), h2, e4)), i4;
}
class R {
  constructor(t2, i4) {
    this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i4;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t2) {
    const { el: { content: i4 }, parts: s2 } = this._$AD, e4 = (t2?.creationScope ?? l$2).importNode(i4, true);
    P.currentNode = e4;
    let h2 = P.nextNode(), o2 = 0, n3 = 0, r2 = s2[0];
    for (; void 0 !== r2; ) {
      if (o2 === r2.index) {
        let i5;
        2 === r2.type ? i5 = new k(h2, h2.nextSibling, this, t2) : 1 === r2.type ? i5 = new r2.ctor(h2, r2.name, r2.strings, this, t2) : 6 === r2.type && (i5 = new Z(h2, this, t2)), this._$AV.push(i5), r2 = s2[++n3];
      }
      o2 !== r2?.index && (h2 = P.nextNode(), o2++);
    }
    return P.currentNode = l$2, e4;
  }
  p(t2) {
    let i4 = 0;
    for (const s2 of this._$AV) void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i4), i4 += s2.strings.length - 2) : s2._$AI(t2[i4])), i4++;
  }
}
class k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t2, i4, s2, e4) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i4, this._$AM = s2, this.options = e4, this._$Cv = e4?.isConnected ?? true;
  }
  get parentNode() {
    let t2 = this._$AA.parentNode;
    const i4 = this._$AM;
    return void 0 !== i4 && 11 === t2?.nodeType && (t2 = i4.parentNode), t2;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t2, i4 = this) {
    t2 = M(this, t2, i4), a(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== E && this._(t2) : void 0 !== t2._$litType$ ? this.$(t2) : void 0 !== t2.nodeType ? this.T(t2) : d(t2) ? this.k(t2) : this._(t2);
  }
  O(t2) {
    return this._$AA.parentNode.insertBefore(t2, this._$AB);
  }
  T(t2) {
    this._$AH !== t2 && (this._$AR(), this._$AH = this.O(t2));
  }
  _(t2) {
    this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t2 : this.T(l$2.createTextNode(t2)), this._$AH = t2;
  }
  $(t2) {
    const { values: i4, _$litType$: s2 } = t2, e4 = "number" == typeof s2 ? this._$AC(t2) : (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
    if (this._$AH?._$AD === e4) this._$AH.p(i4);
    else {
      const t3 = new R(e4, this), s3 = t3.u(this.options);
      t3.p(i4), this.T(s3), this._$AH = t3;
    }
  }
  _$AC(t2) {
    let i4 = C.get(t2.strings);
    return void 0 === i4 && C.set(t2.strings, i4 = new S(t2)), i4;
  }
  k(t2) {
    u(this._$AH) || (this._$AH = [], this._$AR());
    const i4 = this._$AH;
    let s2, e4 = 0;
    for (const h2 of t2) e4 === i4.length ? i4.push(s2 = new k(this.O(c()), this.O(c()), this, this.options)) : s2 = i4[e4], s2._$AI(h2), e4++;
    e4 < i4.length && (this._$AR(s2 && s2._$AB.nextSibling, e4), i4.length = e4);
  }
  _$AR(t2 = this._$AA.nextSibling, s2) {
    for (this._$AP?.(false, true, s2); t2 !== this._$AB; ) {
      const s3 = i$3(t2).nextSibling;
      i$3(t2).remove(), t2 = s3;
    }
  }
  setConnected(t2) {
    void 0 === this._$AM && (this._$Cv = t2, this._$AP?.(t2));
  }
}
class H {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t2, i4, s2, e4, h2) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i4, this._$AM = e4, this.options = h2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
  }
  _$AI(t2, i4 = this, s2, e4) {
    const h2 = this.strings;
    let o2 = false;
    if (void 0 === h2) t2 = M(this, t2, i4, 0), o2 = !a(t2) || t2 !== this._$AH && t2 !== E, o2 && (this._$AH = t2);
    else {
      const e5 = t2;
      let n3, r2;
      for (t2 = h2[0], n3 = 0; n3 < h2.length - 1; n3++) r2 = M(this, e5[s2 + n3], i4, n3), r2 === E && (r2 = this._$AH[n3]), o2 ||= !a(r2) || r2 !== this._$AH[n3], r2 === A ? t2 = A : t2 !== A && (t2 += (r2 ?? "") + h2[n3 + 1]), this._$AH[n3] = r2;
    }
    o2 && !e4 && this.j(t2);
  }
  j(t2) {
    t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t2 ?? "");
  }
}
class I extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t2) {
    this.element[this.name] = t2 === A ? void 0 : t2;
  }
}
class L extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t2) {
    this.element.toggleAttribute(this.name, !!t2 && t2 !== A);
  }
}
class z extends H {
  constructor(t2, i4, s2, e4, h2) {
    super(t2, i4, s2, e4, h2), this.type = 5;
  }
  _$AI(t2, i4 = this) {
    if ((t2 = M(this, t2, i4, 0) ?? A) === E) return;
    const s2 = this._$AH, e4 = t2 === A && s2 !== A || t2.capture !== s2.capture || t2.once !== s2.once || t2.passive !== s2.passive, h2 = t2 !== A && (s2 === A || e4);
    e4 && this.element.removeEventListener(this.name, this, s2), h2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
  }
  handleEvent(t2) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t2) : this._$AH.handleEvent(t2);
  }
}
class Z {
  constructor(t2, i4, s2) {
    this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i4, this.options = s2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2) {
    M(this, t2);
  }
}
const B = t$2.litHtmlPolyfillSupport;
B?.(S, k), (t$2.litHtmlVersions ??= []).push("3.3.3");
const D = (t2, i4, s2) => {
  const e4 = s2?.renderBefore ?? i4;
  let h2 = e4._$litPart$;
  if (void 0 === h2) {
    const t3 = s2?.renderBefore ?? null;
    e4._$litPart$ = h2 = new k(i4.insertBefore(c(), t3), t3, void 0, s2 ?? {});
  }
  return h2._$AI(t2), h2;
};
const s = globalThis;
let i$2 = class i extends y$1 {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t2 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t2.firstChild, t2;
  }
  update(t2) {
    const r2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t2), this._$Do = D(r2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i$2._$litElement$ = true, i$2["finalized"] = true, s.litElementHydrateSupport?.({ LitElement: i$2 });
const o$4 = s.litElementPolyfillSupport;
o$4?.({ LitElement: i$2 });
(s.litElementVersions ??= []).push("4.2.2");
class Debouncer {
  /**
   *
   * @param delay     Debounce delay in milliseconds
   * @param max_delay Maximum delay in milliseconds, if false then no maximum delay is applied
   */
  constructor(delay, max_delay = false) {
    this.delay = delay;
    this.max_delay = max_delay;
  }
  delay;
  max_delay;
  timeout = null;
  startTimeWithMs = 0;
  maxTimeout = null;
  async wait() {
    if (this.startTimeWithMs === 0) {
      this.startTimeWithMs = Date.now();
    }
    if (this.timeout) {
      if (this.max_delay === false || this.startTimeWithMs + this.max_delay > Date.now()) {
        clearTimeout(this.timeout);
        this.timeout = null;
      }
    }
    return new Promise((resolve) => {
      if (this.timeout) return;
      this.timeout = setTimeout(() => {
        this.timeout = null;
        this.startTimeWithMs = 0;
        resolve(true);
      }, this.delay);
    });
  }
  /**
   * @deprecated Use wait() instead and handle the callback logic in the caller function for better control and flexibility.
   * @param callback
   */
  debounce(callback) {
    const now = Date.now();
    if (this.startTimeWithMs === 0) {
      this.startTimeWithMs = now;
    }
    const fire = () => {
      if (this.timeout) {
        clearTimeout(this.timeout);
        this.timeout = null;
      }
      if (this.maxTimeout) {
        clearTimeout(this.maxTimeout);
        this.maxTimeout = null;
      }
      this.startTimeWithMs = 0;
      callback();
    };
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    this.timeout = setTimeout(fire, this.delay);
    if (this.max_delay !== false && !this.maxTimeout) {
      const elapsed = now - this.startTimeWithMs;
      const remaining = Math.max(0, this.max_delay - elapsed);
      this.maxTimeout = setTimeout(fire, remaining);
    }
  }
}
const ignoredInputTypes = /* @__PURE__ */ new Set(["button", "image", "reset", "submit"]);
function normalizedName(name) {
  return name.endsWith("[]") ? name.slice(0, -2) : name;
}
function nativeInputType(element) {
  return element instanceof HTMLInputElement ? element.type.toLowerCase() : "";
}
function readValue(element) {
  if (element instanceof HTMLSelectElement && element.multiple) {
    return Array.from(element.selectedOptions, (option) => option.value);
  }
  if (element instanceof HTMLInputElement) {
    if (element.type === "file") {
      return Array.from(element.files ?? []);
    }
    if (element.type === "checkbox") {
      return element.checked;
    }
    if (element.type === "radio") {
      return element.checked ? element.value : void 0;
    }
  }
  return element.value;
}
function writeValue(element, value) {
  if (element instanceof HTMLSelectElement && element.multiple) {
    const selectedValues = new Set(Array.isArray(value) ? value.map(String) : value == null ? [] : [String(value)]);
    for (const option of Array.from(element.options)) {
      option.selected = selectedValues.has(option.value);
    }
    return;
  }
  if (element instanceof HTMLInputElement) {
    if (element.type === "file") {
      if (value == null || Array.isArray(value) && value.length === 0) {
        element.value = "";
      }
      return;
    }
    if (element.type === "checkbox") {
      element.checked = Boolean(value);
      return;
    }
    if (element.type === "radio") {
      element.checked = typeof value === "boolean" ? value : element.value === String(value);
      return;
    }
  }
  element.value = value;
}
function appendFormDataValue(formData, name, value) {
  if (value == null || value === false) {
    return;
  }
  if (value instanceof FormData) {
    value.forEach((entryValue, entryName) => formData.append(entryName, entryValue));
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => appendFormDataValue(formData, name, item));
    return;
  }
  if (value instanceof Blob) {
    formData.append(name, value);
    return;
  }
  formData.append(name, String(value));
}
class FormDataAccessor {
  constructor(root) {
    this.root = root;
  }
  root;
  get entries() {
    const entries = [];
    for (const element of Array.from(this.root.querySelectorAll("[name]"))) {
      const name = this.getName(element);
      if (!name || !this.isValueElement(element) || this.hasValueElementParent(element)) {
        continue;
      }
      entries.push({
        name,
        element,
        get value() {
          return readValue(element);
        },
        set value(value) {
          writeValue(element, value);
        }
      });
    }
    return entries;
  }
  get data() {
    const data = {};
    for (const [name, entries] of this.groupedEntries) {
      const value = this.readGroup(entries);
      if (value !== void 0) {
        data[name] = value;
      }
    }
    return data;
  }
  set data(data) {
    for (const [name, entries] of this.groupedEntries) {
      if (Object.prototype.hasOwnProperty.call(data, name)) {
        this.writeGroup(entries, data[name]);
      }
    }
  }
  get formData() {
    const formData = new FormData();
    for (const entry of this.entries) {
      if (this.isDisabled(entry.element)) {
        continue;
      }
      const type = nativeInputType(entry.element);
      if (type === "checkbox" || type === "radio") {
        const input = entry.element;
        if (input.checked) {
          appendFormDataValue(formData, entry.name, input.value);
        }
        continue;
      }
      appendFormDataValue(formData, entry.name, entry.value);
    }
    return formData;
  }
  get groupedEntries() {
    const groups = /* @__PURE__ */ new Map();
    for (const entry of this.entries) {
      const name = normalizedName(entry.name);
      const group = groups.get(name) ?? [];
      group.push(entry);
      groups.set(name, group);
    }
    return groups;
  }
  getName(element) {
    const propertyName = "name" in element && typeof element.name === "string" ? element.name : null;
    return propertyName?.trim() || element.getAttribute("name")?.trim() || null;
  }
  isValueElement(element) {
    if (!("value" in element) || element instanceof HTMLButtonElement) {
      return false;
    }
    return !(element instanceof HTMLInputElement && ignoredInputTypes.has(element.type.toLowerCase()));
  }
  /** A named value element owns its value, so its descendants are not collected twice. */
  hasValueElementParent(element) {
    let parent = element.parentElement;
    while (parent && parent !== this.root) {
      if (this.getName(parent) && this.isValueElement(parent)) {
        return true;
      }
      parent = parent.parentElement;
    }
    return false;
  }
  isDisabled(element) {
    return Boolean(element.disabled) || element.hasAttribute("disabled") || element.matches(":disabled");
  }
  readGroup(entries) {
    const types = new Set(entries.map((entry) => nativeInputType(entry.element)));
    const isArray = entries.some((entry) => entry.name.endsWith("[]"));
    if (types.size === 1 && types.has("radio")) {
      return entries.find((entry) => entry.element.checked)?.element.value;
    }
    if (types.size === 1 && types.has("checkbox")) {
      if (entries.length === 1 && !isArray) {
        return entries[0].element.checked;
      }
      return entries.filter((entry) => entry.element.checked).map((entry) => entry.element.value);
    }
    if (isArray) {
      return entries.flatMap((entry) => {
        const value = entry.value;
        return value === void 0 ? [] : Array.isArray(value) ? value : [value];
      });
    }
    return entries.length === 1 ? entries[0].value : entries.map((entry) => entry.value).at(-1);
  }
  writeGroup(entries, value) {
    const types = new Set(entries.map((entry) => nativeInputType(entry.element)));
    const isArray = entries.some((entry) => entry.name.endsWith("[]"));
    if (types.size === 1 && types.has("radio")) {
      entries.forEach((entry) => {
        const input = entry.element;
        input.checked = input.value === String(value);
      });
      return;
    }
    if (types.size === 1 && types.has("checkbox")) {
      if (entries.length === 1 && !isArray && typeof value === "boolean") {
        entries[0].element.checked = value;
        return;
      }
      const selectedValues = new Set((Array.isArray(value) ? value : value == null ? [] : [value]).map(String));
      entries.forEach((entry) => {
        const input = entry.element;
        input.checked = selectedValues.has(input.value);
      });
      return;
    }
    if (isArray && Array.isArray(value) && entries.length > 1) {
      entries.forEach((entry, index) => {
        entry.value = value[index];
      });
      return;
    }
    entries.forEach((entry) => {
      entry.value = value;
    });
  }
}
class Logger {
  constructor(_debug, myTag, myElementId, instanceId = "main") {
    this._debug = _debug;
    this.myTag = myTag;
    this.myElementId = myElementId;
    this.instanceId = instanceId;
  }
  _debug;
  myTag;
  myElementId;
  instanceId;
  debug(...args) {
    if (this._debug) console.debug(`[DEBUG][${this.myTag}:${this.myElementId}:${this.instanceId}]`, ...args);
  }
  log(...args) {
    console.log(`[LOG][${this.myTag}:${this.myElementId}:${this.instanceId}]`, ...args);
  }
  warn(...args) {
    console.warn(`[WARN][${this.myTag}:${this.myElementId}:${this.instanceId}]`, ...args);
  }
  error(...args) {
    console.error(`[ERROR][${this.myTag}:${this.myElementId}:${this.instanceId}]`, ...args);
  }
  throwError(...args) {
    const message = `[ERROR][${this.myTag}:${this.myElementId}:${this.instanceId}] ${args.join(" ")}`;
    this.error(...args);
    throw new Error(message);
  }
}
class Stopwatch {
  label;
  last;
  startTime;
  running = false;
  enabled;
  constructor(label, enabled = true) {
    this.label = label;
    this.enabled = enabled;
    this.startTime = this.last = performance.now();
    this.running = true;
  }
  lap(msg = "") {
    if (!this.enabled) return;
    const now = performance.now();
    const diff = (now - this.last) / 1e3;
    this.last = now;
    console.debug(`[${this.label}] ${msg} +${diff.toFixed(3)}s`);
  }
  elapsed() {
    return performance.now() - this.startTime;
  }
  reset() {
    this.startTime = this.last = performance.now();
  }
  stop() {
    this.running = false;
    return this.elapsed();
  }
  start() {
    this.running = true;
    this.reset();
  }
  isRunning() {
    return this.running;
  }
}
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function safeParse(raw) {
  if (raw == null) return void 0;
  try {
    return JSON.parse(raw);
  } catch {
    return void 0;
  }
}
function safeStringify(value) {
  const s2 = JSON.stringify(value);
  return s2 === void 0 ? "null" : s2;
}
function normalizeWithInitial(parsed, initialValue) {
  const out = { ...initialValue };
  if (isObject(parsed)) {
    for (const k2 of Object.keys(initialValue)) {
      if (k2 in parsed) out[k2] = parsed[k2];
    }
  }
  return out;
}
class StorageProxy {
  constructor(backend, storageKey, initialValue) {
    this.backend = backend;
    this.storageKey = storageKey;
    this.initialValue = initialValue;
  }
  backend;
  storageKey;
  initialValue;
  cache;
  read() {
    if (this.cache) return this.cache;
    const parsed = this.backend ? safeParse(this.backend.getItem(this.storageKey)) : void 0;
    const normalized = normalizeWithInitial(parsed, this.initialValue);
    if (this.backend) {
      const existing = this.backend.getItem(this.storageKey);
      if (existing == null) {
        try {
          this.backend.setItem(this.storageKey, safeStringify(normalized));
        } catch {
        }
      }
    }
    this.cache = normalized;
    return normalized;
  }
  write(next) {
    this.cache = next;
    if (!this.backend) return;
    try {
      this.backend.setItem(this.storageKey, safeStringify(next));
    } catch {
    }
  }
  asProxy() {
    const handler = {
      get: (_target, prop) => {
        if (typeof prop === "symbol") {
          if (prop === Symbol.toStringTag) return "Storage";
          return void 0;
        }
        const data = this.read();
        if (prop === "toJSON") return () => ({ ...data });
        return data[prop];
      },
      set: (_target, prop, value) => {
        if (typeof prop !== "string") return false;
        const data = this.read();
        const next = { ...data };
        next[prop] = value;
        this.write(next);
        return true;
      },
      deleteProperty: (_target, prop) => {
        if (typeof prop !== "string") return false;
        const data = this.read();
        if (!(prop in data)) return true;
        const next = { ...data };
        delete next[prop];
        this.write(next);
        return true;
      },
      has: (_target, prop) => {
        if (typeof prop !== "string") return false;
        const data = this.read();
        return prop in data;
      },
      ownKeys: () => {
        const data = this.read();
        return Reflect.ownKeys(data);
      },
      getOwnPropertyDescriptor: (_target, prop) => {
        if (typeof prop !== "string") return void 0;
        const data = this.read();
        if (!(prop in data)) return void 0;
        return {
          enumerable: true,
          configurable: true,
          writable: true,
          value: data[prop]
        };
      }
    };
    return new Proxy({}, handler);
  }
}
function getBackend(kind) {
  const w = globalThis.window;
  const storage = kind === "session" ? w?.sessionStorage : w?.localStorage;
  return storage ?? void 0;
}
function session_storage(storageKey, initialValue) {
  return new StorageProxy(getBackend("session"), storageKey, initialValue).asProxy();
}
function waitFor(target, eventName, options) {
  return new Promise((resolve, reject) => {
    const handler = (event) => {
      target.removeEventListener(eventName, handler, options);
      resolve(event);
    };
    target.addEventListener(eventName, handler, options);
  });
}
function waitForDomContentLoaded() {
  if (document.readyState === "loading") {
    return new Promise((resolve) => {
      document.addEventListener("DOMContentLoaded", () => resolve());
    });
  }
  return Promise.resolve();
}
function waitForReady() {
  if (!window.tj_loader_state)
    return waitForLoad();
  if (window.tj_loader_state !== "loading")
    return Promise.resolve();
  return waitFor(window, "loader:ready");
}
function waitForPreVisual() {
  if (!window.tj_loader_state)
    return waitForLoad();
  if (window.tj_loader_state === "pre-visual" || window.tj_loader_state === "visual")
    return Promise.resolve();
  return waitFor(window, "loader:pre-visual");
}
function waitForLoad(el = window) {
  if (!el) el = window;
  if (el === window) {
    if (document.readyState === "complete") return Promise.resolve();
    return new Promise((res) => window.addEventListener("load", () => res(), { once: true }));
  }
  if (el instanceof HTMLImageElement) {
    if (el.complete && el.naturalWidth !== 0) return Promise.resolve();
    return new Promise((res, rej) => {
      el.addEventListener("load", () => res(), { once: true });
      el.addEventListener("error", () => rej(new Error("image error")), { once: true });
    });
  }
  if (el instanceof HTMLMediaElement) {
    if (el.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) return Promise.resolve();
    return new Promise((res) => el.addEventListener("loadeddata", () => res(), { once: true }));
  }
  return new Promise((res) => el.addEventListener("load", () => res(), { once: true }));
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function BreakPointMixin(Base) {
  class BreakPoint extends Base {
    #debouncer = new Debouncer(200, 5e3);
    currentBreakPoint = null;
    #updateBreakPoint = async () => {
      await this.#debouncer.wait();
      await waitForDomContentLoaded();
      const self = this;
      const width = window.innerWidth;
      let breaksAt = getComputedStyle(self).getPropertyValue("--breakpoint");
      if (!breaksAt || breaksAt === "") {
        return;
      }
      breaksAt = breaksAt.trim().replace(/^['"]|['"]$/g, "");
      const breaksAtArray = breaksAt.split(",");
      const breaksAtMobile = breaksAtArray[0].trim();
      const breaksAtTablet = breaksAtArray[1]?.trim() ?? breaksAtMobile;
      const newBreakPoint = getCurrentBreakpoint(width);
      if (this.currentBreakPoint !== newBreakPoint) {
        if (getBreakpointMinWidth(breaksAtTablet) <= getBreakpointMinWidth(newBreakPoint)) {
          self.setAttribute("mode", "desktop");
        } else if (getBreakpointMinWidth(breaksAtMobile) > getBreakpointMinWidth(newBreakPoint)) {
          self.setAttribute("mode", "mobile");
        } else {
          self.setAttribute("mode", "tablet");
        }
      }
    };
    connectedCallback() {
      super.connectedCallback();
      try {
        this.#updateBreakPoint();
        window.addEventListener("resize", this.#updateBreakPoint);
        this.#updateBreakPoint();
      } catch (error) {
        console.error("Error in BreakPointMixin:", error, "in element", this);
        throw error;
      }
    }
    disconnectedCallback() {
      super.disconnectedCallback();
      window.removeEventListener("resize", this.#updateBreakPoint);
    }
  }
  return BreakPoint;
}
const LISTENER_DEFS = /* @__PURE__ */ Symbol("listenerDefs");
const LEGACY_LISTENER_DEFS = /* @__PURE__ */ Symbol("legacyListenerDefs");
const MIXIN_FLAG = /* @__PURE__ */ Symbol("withEventBindings");
function Listen(type, opts) {
  const evts = Array.isArray(type) ? type : [type];
  function decorate(valueOrTarget, contextOrMethod, descriptor) {
    if (descriptor) {
      const target = valueOrTarget;
      const value2 = descriptor.value;
      if (typeof value2 !== "function") throw new Error("@Listen nur für Methoden");
      if (!Object.prototype.hasOwnProperty.call(target, LEGACY_LISTENER_DEFS)) {
        target[LEGACY_LISTENER_DEFS] = [];
      }
      target[LEGACY_LISTENER_DEFS].push({ method: contextOrMethod, events: [...evts], opts });
      descriptor.value = guarded(value2);
      return descriptor;
    }
    const value = valueOrTarget;
    const context = contextOrMethod;
    if (context.kind !== "method") throw new Error("@Listen nur für Methoden");
    context.addInitializer(function() {
      if (!Object.prototype.hasOwnProperty.call(this, LISTENER_DEFS)) this[LISTENER_DEFS] = [];
      this[LISTENER_DEFS].push({ method: context.name, events: [...evts], opts });
    });
    return guarded(value);
  }
  return decorate;
}
function guarded(value) {
  return function(...args) {
    if (!this[MIXIN_FLAG]) {
      throw new Error("[EventBindings] @Listen - decorator requires EventBindingMixin.");
    }
    return value.apply(this, args);
  };
}
function resolveTarget(host, spec) {
  if (!spec || spec === "host") return host;
  if (spec === "document") return host.ownerDocument ?? document;
  if (spec === "window") return host.ownerDocument?.defaultView ?? window;
  if (spec === "shadowRoot") return host.shadowRoot ?? host;
  if (typeof spec === "function") return spec(host);
  return spec;
}
function EventBindingsMixin(Base) {
  class EventBindings extends Base {
    #ac;
    #callbacks = /* @__PURE__ */ new Set();
    constructor(...args) {
      super(...args);
      this[MIXIN_FLAG] = true;
    }
    on(type, callback, opts) {
      const entry = { type, callback, opts };
      this.#callbacks.add(entry);
      if (this.#ac && !this.#ac.signal.aborted) this.#attach(entry);
      return () => {
        if (!this.#callbacks.delete(entry)) return;
        entry.target?.removeEventListener(type, callback, opts?.options?.capture);
        entry.target = void 0;
      };
    }
    connectedCallback() {
      super.connectedCallback?.();
      this.#bindEventListeners();
    }
    disconnectedCallback() {
      this.#ac?.abort();
      this.#ac = void 0;
      for (const entry of this.#callbacks) entry.target = void 0;
      super.disconnectedCallback?.();
    }
    #attach(entry) {
      const target = resolveTarget(this, entry.opts?.target);
      target.addEventListener(entry.type, entry.callback, { ...entry.opts?.options, signal: this.#ac.signal });
      entry.target = target;
    }
    #bindEventListeners() {
      this.#ac?.abort();
      this.#ac = new AbortController();
      const defs = [...this[LISTENER_DEFS] || []];
      for (let prototype = Object.getPrototypeOf(this); prototype; prototype = Object.getPrototypeOf(prototype)) {
        if (Object.prototype.hasOwnProperty.call(prototype, LEGACY_LISTENER_DEFS)) {
          defs.push(...prototype[LEGACY_LISTENER_DEFS]);
        }
      }
      for (const def of defs) {
        const target = resolveTarget(this, def.opts?.target);
        const handler = this[def.method].bind(this);
        for (const evt of def.events) {
          target.addEventListener(evt, handler, { ...def.opts?.options, signal: this.#ac.signal });
        }
      }
      for (const entry of this.#callbacks) this.#attach(entry);
    }
  }
  return EventBindings;
}
let elementId = 1;
function LoggingMixin(Base) {
  class LoggingClass extends Base {
    #debugCached = null;
    #myElementId = elementId++;
    /**
     * Clears the cached debug flag so the attribute will be checked again
     * on the next log/warn/error call.
     */
    invalidateDebugCache() {
      this.#debugCached = null;
    }
    #myLoggerInstance = null;
    get _debug() {
      if (this.#debugCached !== null) return this.#debugCached;
      if (this instanceof HTMLElement) {
        this.#debugCached = this.hasAttribute("debug") && !["false", "0", "off", "no"].includes(this.getAttribute("debug") || "");
      }
      if (this.#debugCached === true) {
        console.info(
          // @ts-expect-error - it says tagName is not defined -whatever
          `[DEBUG][ID:${this.#myElementId}] LoggingMixin: Debug mode is enabled for <${this.tagName}>`,
          this
        );
      }
      return this.#debugCached ?? false;
    }
    getLogger(instanceId = "main") {
      const tagName = "<" + (this.tagName || this.constructor.name || "UnknownElement") + ">";
      if (!this.#myLoggerInstance) {
        this.#myLoggerInstance = new Logger(this._debug, tagName, `${this.#myElementId}`, instanceId);
      }
      return this.#myLoggerInstance;
    }
    debug(...args) {
      this.getLogger().debug(...args);
    }
    log(...args) {
      this.getLogger().log(...args);
    }
    warn(...args) {
      this.getLogger().warn(...args);
    }
    error(...args) {
      this.getLogger().error(...args);
    }
    throwError(...args) {
      return this.getLogger().throwError(...args);
    }
  }
  return LoggingClass;
}
function LoaderMixin(Base) {
  class LoaderClass extends Base {
    connectedCallback() {
      this.dispatchEvent(
        new CustomEvent("init:child-waitreq", {
          detail: {
            element: this,
            state: "connected"
          },
          bubbles: true,
          composed: true
        })
      );
      super.connectedCallback();
    }
    firstUpdated(changedProperties) {
      super.firstUpdated?.(changedProperties);
      this.dispatchEvent(
        new CustomEvent("init:child-ready", {
          detail: {
            element: this,
            state: "ready"
          },
          bubbles: true,
          composed: true
        })
      );
    }
    disconnectedCallback() {
      window.dispatchEvent(
        new CustomEvent("init:child-ready", {
          detail: {
            element: this,
            state: "disconnected"
          },
          bubbles: true,
          composed: true
        })
      );
      super.disconnectedCallback();
    }
  }
  return LoaderClass;
}
function SlotVisibilityMixin(Base) {
  class SlotVisibility extends Base {
    // Slots können bei Lit-Updates neu entstehen; die WeakMap verhindert doppelte Listener auf bestehenden Slots.
    #slotHandlers = /* @__PURE__ */ new WeakMap();
    firstUpdated(changedProperties) {
      super.firstUpdated?.(changedProperties);
      this.#initializeSlots();
    }
    updated(changedProperties) {
      super.updated?.(changedProperties);
      this.#initializeSlots();
    }
    #initializeSlots() {
      const slots = this.shadowRoot?.querySelectorAll("slot");
      slots?.forEach((slot) => {
        this.#updateSlotState(slot);
        if (!this.#slotHandlers.has(slot)) {
          const handler = (event) => this.#onSlotChange(event);
          this.#slotHandlers.set(slot, handler);
          slot.addEventListener("slotchange", handler);
        }
      });
    }
    #updateSlotState(slot) {
      const hasAssignedContent = this.#hasRenderableNodes(slot.assignedNodes({ flatten: true }));
      const hasDefaultContent = this.#hasRenderableNodes(slot.childNodes);
      if (hasAssignedContent || hasDefaultContent) {
        slot.classList.remove("slot-empty");
      } else {
        slot.classList.add("slot-empty");
      }
    }
    #onSlotChange = (e4) => {
      this.#updateSlotState(e4.target);
    };
    #hasRenderableNodes(nodes) {
      return Array.from(nodes).some((n3) => this.#isRenderableNode(n3));
    }
    #isRenderableNode(n3) {
      if (n3.nodeType === Node.TEXT_NODE) {
        return (n3.textContent || "").trim().length > 0;
      }
      return n3.nodeType === Node.ELEMENT_NODE;
    }
  }
  return SlotVisibility;
}
const t$1 = (t2) => (e4, o2) => {
  void 0 !== o2 ? o2.addInitializer(() => {
    customElements.define(t2, e4);
  }) : customElements.define(t2, e4);
};
const o$3 = { attribute: true, type: String, converter: u$1, reflect: false, hasChanged: f$2 }, r$3 = (t2 = o$3, e4, r2) => {
  const { kind: n3, metadata: i4 } = r2;
  let s2 = globalThis.litPropertyMetadata.get(i4);
  if (void 0 === s2 && globalThis.litPropertyMetadata.set(i4, s2 = /* @__PURE__ */ new Map()), "setter" === n3 && ((t2 = Object.create(t2)).wrapped = true), s2.set(r2.name, t2), "accessor" === n3) {
    const { name: o2 } = r2;
    return { set(r3) {
      const n4 = e4.get.call(this);
      e4.set.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    }, init(e5) {
      return void 0 !== e5 && this.C(o2, void 0, t2, e5), e5;
    } };
  }
  if ("setter" === n3) {
    const { name: o2 } = r2;
    return function(r3) {
      const n4 = this[o2];
      e4.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    };
  }
  throw Error("Unsupported decorator location: " + n3);
};
function n2(t2) {
  return (e4, o2) => "object" == typeof o2 ? r$3(t2, e4, o2) : ((t3, e5, o3) => {
    const r2 = e5.hasOwnProperty(o3);
    return e5.constructor.createProperty(o3, t3), r2 ? Object.getOwnPropertyDescriptor(e5, o3) : void 0;
  })(t2, e4, o2);
}
function r$2(r2) {
  return n2({ ...r2, state: true, attribute: false });
}
const e$3 = (e4, t2, c2) => (c2.configurable = true, c2.enumerable = true, Reflect.decorate && "object" != typeof t2 && Object.defineProperty(e4, t2, c2), c2);
function e$2(e4, r2) {
  return (n3, s2, i4) => {
    const o2 = (t2) => t2.renderRoot?.querySelector(e4) ?? null;
    return e$3(n3, s2, { get() {
      return o2(this);
    } });
  };
}
function o$2(o2) {
  return (e4, n3) => {
    const { slot: r2, selector: s2 } = {}, c2 = "slot" + (r2 ? `[name=${r2}]` : ":not([name])");
    return e$3(e4, n3, { get() {
      const t2 = this.renderRoot?.querySelector(c2), e5 = t2?.assignedElements(o2) ?? [];
      return void 0 === s2 ? e5 : e5.filter((t3) => t3.matches(s2));
    } });
  };
}
const o$1 = (o2) => o2 ?? A;
const t = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, e$1 = (t2) => (...e4) => ({ _$litDirective$: t2, values: e4 });
let i$1 = class i2 {
  constructor(t2) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t2, e4, i4) {
    this._$Ct = t2, this._$AM = e4, this._$Ci = i4;
  }
  _$AS(t2, e4) {
    return this.update(t2, e4);
  }
  update(t2, e4) {
    return this.render(...e4);
  }
};
const r$1 = (o2) => void 0 === o2.strings, m$1 = {}, p$1 = (o2, t2 = m$1) => o2._$AH = t2;
const i3 = e$1(class extends i$1 {
  constructor() {
    super(...arguments), this.key = A;
  }
  render(r2, t2) {
    return this.key = r2, t2;
  }
  update(r2, [t2, e4]) {
    return t2 !== this.key && (p$1(r2), this.key = t2), e4;
  }
});
class e extends i$1 {
  constructor(i4) {
    if (super(i4), this.it = A, i4.type !== t.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(r2) {
    if (r2 === A || null == r2) return this._t = void 0, this.it = r2;
    if (r2 === E) return r2;
    if ("string" != typeof r2) throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (r2 === this.it) return this._t;
    this.it = r2;
    const s2 = [r2];
    return s2.raw = s2, this._t = { _$litType$: this.constructor.resultType, strings: s2, values: [] };
  }
}
e.directiveName = "unsafeHTML", e.resultType = 1;
const o = e$1(e);
var r = class {
  constructor(e4, t2) {
    this.subscription_id = e4, this.endpoint_url = t2, console.log("MicxFormmailer constructor");
  }
  async sendData(e4, t2 = "default") {
    console.log("MicxFormmailer send data", e4), e4.__sending_hostname = window.location.href, e4.__micxlib_rev = v, e4.__debug_info = JSON.stringify({
      userAgent: navigator.userAgent,
      webdriver: navigator.webdriver,
      window_chrome: !!window.chrome
    });
    let n3 = {};
    for (let t3 in e4) {
      let r3 = t3.toLowerCase().replace(/[\s]/g, "_").replace(/-/g, "");
      n3[r3] = e4[t3];
    }
    e4 = n3;
    let r2 = await fetch(this.endpoint_url + `?&subscription_id=${this.subscription_id}&preset=${t2}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(e4),
      cache: "no-cache"
    });
    if (!r2.ok) {
      let e5 = await r2.text();
      throw console.error("Formmail Server Error", e5), "Cannot send mail: " + e5;
    }
    await r2.json();
  }
};
async function l$1(e4) {
  return new Promise((t2) => {
    window.setTimeout(() => t2(), e4);
  });
}
var f = class e2 {
  static RATIO_SHORTCUTS = {
    a: "1-1",
    b: "4-3",
    c: "3-2",
    d: "16-9",
    e: "21-9",
    B: "3-4",
    C: "2-3",
    D: "9-16",
    E: "9-21"
  };
  static WIDTH_SHORTCUTS = {
    a: "260",
    b: "414",
    c: "896",
    d: "1280",
    e: "1440",
    f: "1920",
    g: "2560"
  };
  static CDN_V2_REGEX = /(?:^|\/)v2\/[^\/]+\/[^\/]+_[^\/]+\/[^\/]+\.[a-z0-9_]+(?:$|[?#])/i;
  static isCdnImage(t2) {
    return typeof t2 != "string" || t2.length === 0 ? false : e2.CDN_V2_REGEX.test(t2);
  }
  static decode(t2) {
    let n3 = t2.split("/");
    if (n3.length < 4) throw Error("Invalid url format" + this.url);
    let r2 = n3[1], [i4, a2] = n3[2].split("_"), [o2, s2] = n3[3].split(".");
    if (!i4 || !a2 || !o2 || !s2) throw Error("Invalid url format: " + this.url);
    return a2 = a2.replaceAll(/([a-zA-Z])/g, (t3) => "-" + (e2.WIDTH_SHORTCUTS[t3] ?? t3) + "-"), i4 = i4.replaceAll(/([a-zA-Z])/g, (t3) => e2.RATIO_SHORTCUTS[t3] ?? t3), {
      id: r2,
      aspectRatio: i4.split("-").join("/"),
      widths: a2.split("-").filter((e4) => e4.trim() !== ""),
      filename: o2,
      extensions: s2.split("_")
    };
  }
}, p = class {
  rules;
  constructor(e4) {
    let t2 = (e4 ?? "").trim();
    if (!t2) {
      this.rules = [];
      return;
    }
    if (/^[0-9]+(?:\.[0-9]+)?$/.test(t2)) {
      let e5 = parseFloat(t2);
      if (!(e5 > 0)) throw Error("Scale must be a positive number");
      this.rules = [{
        minScreen: 0,
        scale: e5
      }];
      return;
    }
    let n3 = t2.split(";").map((e5) => e5.trim()).filter(Boolean);
    if (n3.length === 0) throw Error("Invalid adjust-sizes input");
    let r2 = /* @__PURE__ */ new Map();
    for (let e5 of n3) {
      let t3;
      if (t3 = e5.match(/^:([0-9]+(?:\.[0-9]+)?)$/), t3) {
        let n4 = parseFloat(t3[1]);
        if (!(n4 > 0)) throw Error(`Invalid scale in entry "${e5}"`);
        r2.set(0, n4);
        continue;
      }
      if (t3 = e5.match(/^([0-9]+):([0-9]+(?:\.[0-9]+)?)$/), t3) {
        let n4 = parseInt(t3[1], 10), i4 = parseFloat(t3[2]);
        if (!(i4 > 0)) throw Error(`Invalid scale in entry "${e5}"`);
        r2.set(n4, i4);
        continue;
      }
      throw Error(`Invalid adjust-sizes entry: "${e5}"`);
    }
    this.rules = Array.from(r2.entries()).sort((e5, t3) => e5[0] - t3[0]).map(([e5, t3]) => ({
      minScreen: e5,
      scale: t3
    }));
  }
  getSizeAdjustment(e4 = void 0) {
    e4 === void 0 && (e4 = window.innerWidth || document.documentElement.clientWidth || 0);
    let t2 = this.rules.length > 0 ? this.rules[this.rules.length - 1].scale : 1;
    for (let n3 of this.rules) if (e4 >= n3.minScreen) t2 = n3.scale;
    else break;
    return t2;
  }
}, m = class e3 {
  static RATIO_SHORTCUTS = {
    "1-1": "a",
    "4-3": "b",
    "3-2": "c",
    "16-9": "d",
    "21-9": "e",
    "3-4": "B",
    "2-3": "C",
    "9-16": "D",
    "9-21": "E"
  };
  static WIDTH_SHORTCUTS = {
    260: "a",
    414: "b",
    896: "c",
    1280: "d",
    1440: "e",
    1920: "f",
    2560: "g"
  };
  widths;
  ratio;
  extensions;
  constructor(e4, t2) {
    this.id = e4, this.filename = t2, this.widths = [], this.extensions = [], this.ratio = "";
  }
  setAspectRatio(e4, t2) {
    this.ratio = `${e4}-${t2}`;
  }
  setReatio(e4) {
    e4 = e4.replaceAll("/", "-"), this.ratio = e4;
  }
  setWidths(e4) {
    return console.log("set widths", e4), this.widths = e4.map((e5) => e5.toString()), this;
  }
  addWidth(e4) {
    this.widths.push(e4.toString());
  }
  setExtensions(e4) {
    return this.extensions = e4, this;
  }
  toString() {
    let t2 = this.widths.join("-"), n3 = this.extensions.join("_"), r2 = this.ratio;
    return r2 = r2.replace(/([0-9\-]+)/, (t3) => e3.RATIO_SHORTCUTS[t3] ?? t3), t2 = t2.replace(/([0-9]+)/g, (t3) => e3.WIDTH_SHORTCUTS[t3] ?? t3), `v2/${this.id}/${r2}_${t2}/${this.filename}.${n3}`;
  }
}, h = /* @__PURE__ */ new WeakMap(), g = class {
  base;
  suffix;
  source;
  origUri;
  dimensions;
  widths;
  loadListeners;
  sizeAdjustment;
  constructor(e4, t2, n3) {
    this.image = e4, this.logger = n3, this.source = e4.getAttribute("data-src") || e4.src, this.origUri = new URL(this.source, e4.baseURI).href;
    let r2 = this.origUri.match(/^(.*?\/)(v2\/[^?#]+)([?#].*)?$/);
    if (!r2) throw Error("Invalid CDN image URL: " + this.origUri);
    if (this.base = r2[1], this.suffix = r2[3] || "", this.dimensions = f.decode(r2[2]), this.widths = this.dimensions.widths.map(Number).filter((e5) => Number.isFinite(e5) && e5 > 0).sort((e5, t3) => e5 - t3), !this.widths.length) throw Error("No valid CDN image widths: " + this.origUri);
    let i4 = e4.getAttribute("data-size-adjust");
    if (i4) try {
      t2 = new p(i4).getSizeAdjustment();
    } catch (t3) {
      n3.error(`Failed to parse attribute 'data-size-adjust="${i4}"' for image`, e4, t3);
    }
    this.sizeAdjustment = t2, h.get(e4)?.dispose(), h.set(e4, this), this.setOptimalImageDimensions(this.dimensions), !this.dimensions.extensions.includes("svg") && (e4.getAttribute("loading") === "eager" ? this.loadHiRes() : e4.decode().catch(() => {
    }).then(() => this.loadHiRes()));
  }
  static cancel(e4) {
    let t2 = h.get(e4);
    t2 && (t2.dispose(), h.delete(e4), e4.style.backgroundImage = "none", e4.classList.remove("micx-image-loader", "loaded"));
  }
  dispose() {
    this.loadListeners?.abort();
  }
  isCurrent() {
    return this.image.isConnected && h.get(this.image) === this && (this.image.getAttribute("data-src") || this.image.src) === this.source;
  }
  reload() {
    this.loadHiRes();
  }
  bestWidth(e4) {
    return this.widths.find((t2) => t2 >= e4) ?? this.widths[this.widths.length - 1];
  }
  async loadHiRes() {
    if (await l$1(40), !this.isCurrent() || this.dimensions.extensions.includes("svg")) return;
    let e4 = window.innerWidth || document.documentElement.clientWidth, t2 = this.image.getBoundingClientRect().width || e4, n3 = this.bestWidth(Math.round(t2 * this.sizeAdjustment));
    this.logger.debug("MicxCdnImgElement: Best fitting width for " + this.dimensions.filename + " is " + n3 + "px (renderedWidth=" + t2 + ", sizeAdjustment=" + this.sizeAdjustment + ")");
    let r2 = new m(this.dimensions.id, this.dimensions.filename);
    r2.setReatio(this.dimensions.aspectRatio), r2.addWidth(n3), r2.setExtensions(this.dimensions.extensions);
    let i4 = this.base + r2.toString() + this.suffix;
    if (this.loadListeners?.abort(), this.image.src === i4 && this.image.complete && this.image.naturalWidth > 0) {
      this.image.style.backgroundImage = "none", this.image.classList.add("loaded");
      return;
    }
    let a2 = new AbortController();
    this.loadListeners = a2;
    let o2 = {
      signal: a2.signal,
      once: true
    };
    this.image.addEventListener("load", () => {
      this.isCurrent() && this.image.src === i4 && (this.image.style.backgroundImage = "none", this.image.classList.add("loaded")), a2.abort();
    }, o2), this.image.addEventListener("error", () => {
      a2.abort();
    }, o2), this.image.classList.remove("loaded"), this.image.style.backgroundSize = "cover", this.image.style.backgroundImage = 'url("' + this.origUri.replace(/["\\]/g, "\\$&") + '")', this.image.src !== i4 && (this.image.src = i4);
  }
  setOptimalImageDimensions(e4) {
    let [t2, n3] = e4.aspectRatio.split("/").map(Number), r2 = t2 / n3, i4 = this.bestWidth(window.innerWidth);
    this.image.setAttribute("width", i4.toString()), this.image.setAttribute("height", Math.round(i4 / r2).toString()), this.image.classList.add("micx-image-loader"), this.image.hasAttribute("alt") || this.image.setAttribute("alt", e4.filename);
  }
}, _ = class extends LoggingMixin(HTMLElement) {
  static get observedAttributes() {
    return ["default-size-adjust"];
  }
  _observer;
  _sources = /* @__PURE__ */ new WeakMap();
  _debounceResize = new Debouncer(500, 1e3);
  _imageDefaultSizeAdjustment = 1;
  _windowWidth = window.innerWidth;
  onResize = async () => {
    await this._debounceResize.wait(), !(!this.isConnected || this._windowWidth === window.innerWidth) && (this._windowWidth = window.innerWidth, this.updateDefaultSizeAdjustment(), this.log("Resize event detected, reprocessing images"), this.querySelectorAll("img").forEach((e4) => this.processImage(e4, true)));
  };
  async connectedCallback() {
    this.debug("MicxCdnImageLoader connected to DOM"), await waitForDomContentLoaded(), this.isConnected && (this._windowWidth = window.innerWidth, this.updateDefaultSizeAdjustment(), this.startObserving(), window.addEventListener("resize", this.onResize));
  }
  disconnectedCallback() {
    this.stopObserving(), window.removeEventListener("resize", this.onResize);
  }
  startObserving() {
    this._observer || (this._observer = new MutationObserver((e4) => {
      let t2 = /* @__PURE__ */ new Set(), n3 = /* @__PURE__ */ new Map();
      for (let r2 of e4) {
        if (r2.type === "attributes") {
          if (r2.target instanceof HTMLImageElement) {
            let e5 = r2.attributeName === "data-src" && r2.oldValue === r2.target.getAttribute("data-src");
            n3.set(r2.target, e5 || n3.get(r2.target) === true);
          }
          continue;
        }
        for (let e5 of r2.addedNodes) e5 instanceof Element && (e5 instanceof HTMLImageElement ? t2.add(e5) : e5.querySelectorAll("img").forEach((e6) => t2.add(e6)));
      }
      for (let e5 of t2) this.contains(e5) && this.processImage(e5, true);
      for (let [e5, r2] of n3) !t2.has(e5) && this.contains(e5) && this.processImage(e5, r2);
    }), this._observer.observe(this, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeOldValue: true,
      attributeFilter: ["data-src", "src"]
    }), this.querySelectorAll("img").forEach((e4) => this.processImage(e4, true)));
  }
  stopObserving() {
    this._observer?.disconnect(), this._observer = void 0;
  }
  updateDefaultSizeAdjustment() {
    let e4 = this.getAttribute("default-size-adjust");
    if (!e4) {
      this._imageDefaultSizeAdjustment = 1;
      return;
    }
    try {
      this._imageDefaultSizeAdjustment = new p(e4).getSizeAdjustment();
    } catch (t2) {
      this.error("Failed to parse default-size-adjust=", e4, t2), this._imageDefaultSizeAdjustment = 1;
    }
  }
  attributeChangedCallback(e4, t2, n3) {
    this.debug("Properties changed:", e4), e4 === "default-size-adjust" && this.updateDefaultSizeAdjustment();
  }
  processImage(e4, t2 = false) {
    let n3 = e4.getAttribute("data-src") || e4.src || "", r2 = this._sources.get(e4);
    if (!f.isCdnImage(n3)) {
      this._sources.delete(e4), g.cancel(e4);
      return;
    }
    if (!(!t2 && r2 === n3)) try {
      let t3 = new URL(n3, e4.baseURI).href;
      e4.hasAttribute("loading") || e4.setAttribute("loading", "lazy"), e4.getAttribute("data-src") !== n3 && e4.setAttribute("data-src", n3), r2 !== n3 && (g.cancel(e4), e4.src !== t3 && (e4.src = t3)), this._sources.set(e4, n3), new g(e4, this._imageDefaultSizeAdjustment, this.getLogger());
    } catch (t3) {
      g.cancel(e4), this.error("Failed to process CDN image:", n3, e4, t3);
    }
  }
};
customElements.define("micx-cdn-image-loader", _);
var v = "2.0.0";
const l = e$1(class extends i$1 {
  constructor(r2) {
    if (super(r2), r2.type !== t.PROPERTY && r2.type !== t.ATTRIBUTE && r2.type !== t.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!r$1(r2)) throw Error("`live` bindings can only contain a single expression");
  }
  render(r2) {
    return r2;
  }
  update(i4, [t$12]) {
    if (t$12 === E || t$12 === A) return t$12;
    const o2 = i4.element, l2 = i4.name;
    if (i4.type === t.PROPERTY) {
      if (t$12 === o2[l2]) return E;
    } else if (i4.type === t.BOOLEAN_ATTRIBUTE) {
      if (!!t$12 === o2.hasAttribute(l2)) return E;
    } else if (i4.type === t.ATTRIBUTE && o2.getAttribute(l2) === t$12 + "") return E;
    return p$1(i4), t$12;
  }
});
export {
  A,
  BreakPointMixin as B,
  l as C,
  Debouncer as D,
  EventBindingsMixin as E,
  FormDataAccessor as F,
  sleep as G,
  r as H,
  LoggingMixin as L,
  Stopwatch as S,
  LoaderMixin as a,
  b,
  create_element as c,
  breakpoints as d,
  getCurrentBreakpoint as e,
  breakpointMap as f,
  getBreakpointMinWidth as g,
  Listen as h,
  i$2 as i,
  SlotVisibilityMixin as j,
  r$2 as k,
  n$3 as l,
  waitForReady as m,
  n2 as n,
  o$1 as o,
  i3 as p,
  o as q,
  r$6 as r,
  session_storage as s,
  t$1 as t,
  e$2 as u,
  waitForPreVisual as v,
  waitForDomContentLoaded as w,
  i$5 as x,
  y$1 as y,
  o$2 as z
};
//# sourceMappingURL=vendor-j6qZ9Ky6.js.map
