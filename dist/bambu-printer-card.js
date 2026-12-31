function e(e,t,i,n){var a,r=arguments.length,o=r<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,n);else for(var s=e.length-1;s>=0;s--)(a=e[s])&&(o=(r<3?a(o):r>3?a(t,i,o):a(t,i))||o);return r>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),a=new WeakMap;let r=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=a.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(t,e))}return e}toString(){return this.cssText}};const o=e=>new r("string"==typeof e?e:e+"",void 0,n),s=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,n)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[n+1],e[0]);return new r(i,e,n)},l=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return o(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,y=g?g.emptyScript:"",v=f.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?y:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,t);void 0!==n&&d(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){const{get:n,set:a}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:n,set(t){const r=n?.call(this);a?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...m(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,n)=>{if(i)e.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of n){const n=document.createElement("style"),a=t.litNonce;void 0!==a&&n.setAttribute("nonce",a),n.textContent=i.cssText,e.appendChild(n)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,n=i._$Eh.get(e);if(void 0!==n&&this._$Em!==n){const e=i.getPropertyOptions(n),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:x;this._$Em=n;const r=a.fromAttribute(t,e.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(e,t,i,n=!1,a){if(void 0!==e){const r=this.constructor;if(!1===n&&(a=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??w)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:a},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==a||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===n&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,n=this[t];!0!==e||this._$AL.has(t)||void 0===n||this.C(t,void 0,i,n)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[b("elementProperties")]=new Map,k[b("finalized")]=new Map,v?.({ReactiveElement:k}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _=globalThis,z=e=>e,S=_.trustedTypes,C=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,A="?"+M,E=`<${A}>`,P=document,L=()=>P.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,R="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,D=/>/g,U=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,q=/"/g,H=/^(?:script|style|textarea|title)$/i,B=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),W=B(1),G=B(2),V=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),Z=new WeakMap,Y=P.createTreeWalker(P,129);function J(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}class Q{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let a=0,r=0;const o=e.length-1,s=this.parts,[l,c]=((e,t)=>{const i=e.length-1,n=[];let a,r=2===t?"<svg>":3===t?"<math>":"",o=I;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(o.lastIndex=d,l=o.exec(i),null!==l);)d=o.lastIndex,o===I?"!--"===l[1]?o=j:void 0!==l[1]?o=D:void 0!==l[2]?(H.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=U):void 0!==l[3]&&(o=U):o===U?">"===l[0]?(o=a??I,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?U:'"'===l[3]?q:O):o===q||o===O?o=U:o===j||o===D?o=I:(o=U,a=void 0);const h=o===U&&e[t+1].startsWith("/>")?" ":"";r+=o===I?i+E:c>=0?(n.push(s),i.slice(0,c)+T+i.slice(c)+M+h):i+M+(-2===c?t:h)}return[J(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),n]})(e,t);if(this.el=Q.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(n=Y.nextNode())&&s.length<o;){if(1===n.nodeType){if(n.hasAttributes())for(const e of n.getAttributeNames())if(e.endsWith(T)){const t=c[r++],i=n.getAttribute(e).split(M),o=/([.?@])?(.*)/.exec(t);s.push({type:1,index:a,name:o[2],strings:i,ctor:"."===o[1]?ne:"?"===o[1]?ae:"@"===o[1]?re:ie}),n.removeAttribute(e)}else e.startsWith(M)&&(s.push({type:6,index:a}),n.removeAttribute(e));if(H.test(n.tagName)){const e=n.textContent.split(M),t=e.length-1;if(t>0){n.textContent=S?S.emptyScript:"";for(let i=0;i<t;i++)n.append(e[i],L()),Y.nextNode(),s.push({type:2,index:++a});n.append(e[t],L())}}}else if(8===n.nodeType)if(n.data===A)s.push({type:2,index:a});else{let e=-1;for(;-1!==(e=n.data.indexOf(M,e+1));)s.push({type:7,index:a}),e+=M.length-1}a++}}static createElement(e,t){const i=P.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,n){if(t===V)return t;let a=void 0!==n?i._$Co?.[n]:i._$Cl;const r=N(t)?void 0:t._$litDirective$;return a?.constructor!==r&&(a?._$AO?.(!1),void 0===r?a=void 0:(a=new r(e),a._$AT(e,i,n)),void 0!==n?(i._$Co??=[])[n]=a:i._$Cl=a),void 0!==a&&(t=X(e,a._$AS(e,t.values),a,n)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??P).importNode(t,!0);Y.currentNode=n;let a=Y.nextNode(),r=0,o=0,s=i[0];for(;void 0!==s;){if(r===s.index){let t;2===s.type?t=new te(a,a.nextSibling,this,e):1===s.type?t=new s.ctor(a,s.name,s.strings,this,e):6===s.type&&(t=new oe(a,this,e)),this._$AV.push(t),s=i[++o]}r!==s?.index&&(a=Y.nextNode(),r++)}return Y.currentNode=P,n}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),N(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==V&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,n="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Q.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{const e=new ee(n,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=Z.get(e.strings);return void 0===t&&Z.set(e.strings,t=new Q(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,n=0;for(const a of e)n===t.length?t.push(i=new te(this.O(L()),this.O(L()),this,this.options)):i=t[n],i._$AI(a),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=z(e).nextSibling;z(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,a){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,n){const a=this.strings;let r=!1;if(void 0===a)e=X(this,e,t,0),r=!N(e)||e!==this._$AH&&e!==V,r&&(this._$AH=e);else{const n=e;let o,s;for(e=a[0],o=0;o<a.length-1;o++)s=X(this,n[i+o],t,o),s===V&&(s=this._$AH[o]),r||=!N(s)||s!==this._$AH[o],s===K?e=K:e!==K&&(e+=(s??"")+a[o+1]),this._$AH[o]=s}r&&!n&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ne extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ae extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class re extends ie{constructor(e,t,i,n,a){super(e,t,i,n,a),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??K)===V)return;const i=this._$AH,n=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==K&&(i===K||n);n&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const se={I:te},le=_.litHtmlPolyfillSupport;le?.(Q,te),(_.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let de=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const n=i?.renderBefore??t;let a=n._$litPart$;if(void 0===a){const e=i?.renderBefore??null;n._$litPart$=a=new te(t.insertBefore(L(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}};de._$litElement$=!0,de.finalized=!0,ce.litElementHydrateSupport?.({LitElement:de});const he=ce.litElementPolyfillSupport;he?.({LitElement:de}),(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pe=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},me={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},ue=(e=me,t,i)=>{const{kind:n,metadata:a}=i;let r=globalThis.litPropertyMetadata.get(a);if(void 0===r&&globalThis.litPropertyMetadata.set(a,r=new Map),"setter"===n&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===n){const{name:n}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(n,a,e,!0,i)},init(t){return void 0!==t&&this.C(n,void 0,e,t),t}}}if("setter"===n){const{name:n}=i;return function(i){const a=this[n];t.call(this,i),this.requestUpdate(n,a,e,!0,i)}}throw Error("Unsupported decorator location: "+n)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function fe(e){return(t,i)=>"object"==typeof i?ue(e,t,i):((e,t,i)=>{const n=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),n?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ge(e){return fe({...e,state:!0,attribute:!1})}const ye=s`
  ${o("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,ve={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};function be(e){return W`<ha-icon .icon=${ve[e]} aria-hidden="true"></ha-icon>`}const xe=s`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    /* The Space Hub tile faces. Opaque, so a glow shows around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --family-tile: var(--tile-face);
    /* Secondary text on the brighter active face, where the plain secondary colour is too faint. */
    --family-muted-active: color-mix(in srgb, var(--secondary-text-color) 50%, var(--primary-text-color));
    /* Icon discs and status chips at rest, and a dark icon on the amber, green and blue
       fills: white is unreadable there in every theme. */
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    --icon-on-fill: rgba(0, 0, 0, 0.82);
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    /* The same tones as words: at least 4.5:1 on a resting tile face in the owner's theme and in
       Home Assistant's own dark and light themes. */
    --family-accent-text: color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color));
    --family-active-text: color-mix(in srgb, var(--family-active) 55%, var(--primary-text-color));
    --family-heat-text: color-mix(in srgb, var(--status-heat-color, #ff7043) 45%, var(--primary-text-color));
    --family-success-text: color-mix(in srgb, var(--family-success) 60%, var(--primary-text-color));
    --family-caution-text: color-mix(in srgb, var(--family-caution) 40%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 45%, var(--primary-text-color));
    --family-error-text: color-mix(in srgb, var(--family-error) 55%, var(--primary-text-color));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"] {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  /* A large tile whose device is at work: the brighter face of a tile that is on, with its glow. */
  .family-surface.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  /* The fill of an icon disc while on, in a tile and in a row. */
  :is(.family-device-disc, .family-row-disc).on {
    background: var(--switch-on-color, #ffc107);
    color: var(--icon-on-fill);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="power"] {
    background: var(--switch-smart-on-color, #00c853);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="heat"] {
    background: var(--status-heat-color, #ff7043);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="active"] {
    background: var(--family-active);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`,we=s`
  .family-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 4px 4px 4px;
  }
  /* The disc of a room in Space Hub, in its size and place. */
  .family-brand {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: 31%;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-brand ha-icon {
    width: 36px;
    height: 36px;
    --mdc-icon-size: 36px;
  }
  /* The device is at work: the disc lights up, as a room's does with its light. */
  .family-brand.on {
    background: var(--family-brand-fill, var(--family-active));
    color: var(--icon-on-fill);
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  /* The title with its state chip beside it. */
  .family-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-brand { transition: none; }
  }
`;s`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Small readings inside a tile, as in Space Hub's weather: the icon on the left of both lines,
   * and a fainter face of its own instead of a line between them. */
  .family-telemetry.icons {
    gap: 6px;
    padding: 0;
  }
  .family-telemetry.icons .family-telemetry-cell {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-auto-rows: auto;
    align-content: center;
    align-items: center;
    justify-items: start;
    gap: 1px 7px;
    min-height: 44px;
    padding: 5px 8px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 4px);
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .family-telemetry.icons ha-icon {
    grid-row: 1 / span 2;
    display: flex;
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }
  .family-telemetry.icons .on ha-icon {
    color: var(--family-active-text);
  }
  .family-telemetry.icons .on.heat ha-icon {
    color: var(--family-heat-text);
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  /* "Unavailable" stays one word in a third of a phone. */
  .family-telemetry.icons .family-telemetry-value.family-unavailable {
    font-size: 11px;
    font-weight: 400;
  }
  button.family-telemetry-cell {
    cursor: pointer;
  }
  button.family-telemetry-cell:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
    .family-telemetry.icons {
      gap: 4px;
    }
    .family-telemetry.icons .family-telemetry-cell {
      column-gap: 5px;
      padding-inline: 5px;
    }
    .family-telemetry.icons .family-telemetry-value.family-unavailable {
      font-size: 10px;
    }
  }
`;const $e=s`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`,ke=new WeakMap;function _e(e,t={}){if(e.open)return;ke.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let n=!1;const a=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},r=e=>{n=a(e)},o=e=>{const i=n&&a(e);n=!1,i&&t.onBackdrop?.()},s=()=>{n=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",r),e.removeEventListener("pointerup",o),e.removeEventListener("pointercancel",s),ke.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",r),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",s),ke.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function ze(e){e&&(ke.get(e)?.cleanup(),e.open&&e.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Se}=se,Ce=e=>e,Te=e=>void 0===e.strings,Me=()=>document.createComment(""),Ae=(e,t,i)=>{const n=e._$AA.parentNode,a=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=n.insertBefore(Me(),a),r=n.insertBefore(Me(),a);i=new Se(t,r,e,e.options)}else{const t=i._$AB.nextSibling,r=i._$AM,o=r!==e;if(o){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==r._$AU&&i._$AP(t)}if(t!==a||o){let e=i._$AA;for(;e!==t;){const t=Ce(e).nextSibling;Ce(n).insertBefore(e,a),e=t}}}return i},Ee=(e,t,i=e)=>(e._$AI(t,i),e),Pe={},Le=(e,t=Pe)=>e._$AH=t,Ne=e=>{e._$AR(),e._$AA.remove()},Fe=1,Re=2,Ie=3,je=4,De=e=>(...t)=>({_$litDirective$:e,values:t});
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ue=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Oe=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Oe(e,t);return!0},qe=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},He=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ge(t)}};function Be(e){void 0!==this._$AN?(qe(this),this._$AM=e,He(this)):this._$AM=e}function We(e,t=!1,i=0){const n=this._$AH,a=this._$AN;if(void 0!==a&&0!==a.size)if(t)if(Array.isArray(n))for(let e=i;e<n.length;e++)Oe(n[e],!1),qe(n[e]);else null!=n&&(Oe(n,!1),qe(n));else Oe(this,e)}const Ge=e=>{e.type==Re&&(e._$AP??=We,e._$AQ??=Be)};class Ve extends Ue{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),He(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Oe(this,e),qe(this))}setValue(e){if(Te(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ke=new WeakMap,Ze=De(class extends Ve{render(e){return K}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),K}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=Ke.get(t);void 0===i&&(i=new WeakMap,Ke.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?Ke.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class Ye{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&ze(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):ze(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(_e(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){ze(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Je(e,t){return e.active?W`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||K}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||K}
    @cancel=${e.onCancel}
    ${Ze(e.dialogRef)}
  >
    <header class="family-dialog-header">
      ${e.canBack&&!e.confirmation?W`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${e.back}
          >
            ${be("back")}
          </button>`:K}
      <h2 tabindex="-1" data-family-heading>${e.confirmation?"Unsaved changes":t.title}</h2>
      ${i=`Close ${t.title}`,n=e.close,W`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${n}
  >
    ${be("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?W`<p class="family-notice" role="status">${e.notice}</p>`:K}
      ${e.confirmation?W`<section aria-label="Unsaved changes">
            <p class="family-message">${e.confirmation}</p>
          </section>`:K}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${e.confirmation?W`<footer class="family-dialog-footer equal">
          <button class="family-action" type="button" data-family-keep @click=${e.keepEditing}>
            Keep editing
          </button>
          <button class="family-action destructive" type="button" @click=${e.discardAndContinue}>
            Discard changes
          </button>
        </footer>`:null!=t.footer&&t.footer!==K&&!1!==t.footer?W`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`:K}
  </dialog>`:K;var i,n}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qe=e=>e??K,Xe=e=>null!=e&&Number.isFinite(e)?Math.min(100,Math.max(0,e)):void 0;function et(e){const{value:t,target:i,tone:n,valueText:a,range:r}=function(e){const t=Xe(e.value),i=Xe(e.target),n=Xe(e.range?.from),a=Xe(e.range?.to);return{value:t,target:i,range:void 0!==n&&void 0!==a&&a>n?{from:n,width:a-n}:void 0,tone:e.tone||"accent",valueText:e.valueText??(void 0===t?"Unavailable":`${Math.round(t)}%`)}}(e);return W`<div
    class="family-level-meter ${e.className||""}"
    role=${e.role||"meter"}
    aria-label=${e.label}
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Qe(t)}
    aria-valuetext=${a}
  >${void 0===r?K:W`<span class="family-level-range" style=${`left:${r.from}%;width:${r.width}%`}></span>`}<span class="family-level-fill" data-tone=${n} style=${`width:${t??0}%`}></span>${void 0===i?K:W`<span class="family-level-target" style=${`left:clamp(1px, ${i}%, calc(100% - 1px))`}></span>`}</div>`}const tt=s`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,it={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},nt=e=>e?W`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:K;function at(){return W`<span class="family-pending-indicator" aria-hidden="true"></span>`}function rt(e){return e.icon?W`<span
        class=${e.on?"family-row-disc on":"family-row-disc"}
        data-tone=${e.on?"neutral":e.tone||"neutral"}
        data-device-tone=${Qe(e.on?e.activeTone||"on":void 0)}
        >${nt(e.icon)}</span
      >`:K}const ot=(e,t)=>W`<span class="family-control-copy"
  ><strong>${e}</strong>${t?W`<small>${t}</small>`:K}</span
>`;function st(e){const t=W`<span class="family-fact-label">${e.label}</span
    ><strong class=${e.missing?"family-fact-value family-unavailable":"family-fact-value"}
      >${e.value}${e.unit&&!e.missing?W`<small>&nbsp;${e.unit}</small>`:K}</strong
    >`,i=`family-fact ${e.className||""}`.trim();return e.onClick?W`<button
        type="button"
        class=${i}
        aria-label=${Qe(e.ariaLabel)}
        aria-haspopup=${Qe(e.hasPopup)}
        @click=${e.onClick}
      >${t}<ha-icon class="family-row-next" .icon=${ve.next} aria-hidden="true"></ha-icon></button>`:W`<div class=${i}>${t}</div>`}function lt(e){return W`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${Qe(e.ariaLabel)}
    aria-haspopup=${Qe(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?K:e.onClick}
  >
    ${e.pending?at():nt(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function ct(e){const t=e.ariaLabel?[e.ariaLabel,e.secondary].filter(Boolean).join(", "):void 0,i=W`${nt(e.icon)}<span
      class="family-chip-text"
      aria-hidden=${Qe(t?"true":void 0)}
      ><span>${e.label}</span>${e.secondary?W`<span class="family-chip-secondary">${e.secondary}</span>`:K}</span
    >${t&&!e.onClick?W`<span class="family-visually-hidden">${t}</span>`:K}`,n=`family-chip ${e.className||""}`;return e.onClick?W`<button
        type="button"
        class=${n}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        aria-label=${Qe(t)}
        aria-haspopup=${Qe(e.hasPopup)}
        @click=${e.onClick}
      >
        ${i}
      </button>`:W`<span
        class=${n}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        >${i}</span
      >`}function dt(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||it[t],n=[...e.action?[e.action]:[],...e.actions||[]];return W`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?W`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:K}<div class="family-notice-content">
      ${e.title?W`<strong class="family-notice-title">${e.title}</strong>`:K}<span class="family-notice-message">${e.message}</span>${e.body?W`<div class="family-notice-body">${e.body}</div>`:K}
    </div>${n.length?W`<div class="family-notice-actions">${n.map(e=>lt(e))}</div>`:K}
  </div>`}function ht(e){return"loading"===e.state?W`<div class="family-async-state" role="status">
      ${at()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?W`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:dt({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}function pt(e){return W`<section
    class=${`family-disclosure ${!1===e.surface?"":"family-surface"} ${e.className||""}`.replace(/\s+/g," ").trim()}
  >
    <button
      class="family-row family-disclosure-toggle"
      type="button"
      aria-expanded=${String(e.expanded)}
      @click=${e.onToggle}
    >
      ${rt(e)}${ot(e.label,e.secondary)}${e.summary?W`<span class="family-row-trailing">${e.summary}</span>`:K}<ha-icon
        class="family-row-next"
        .icon=${e.expanded?"mdi:chevron-up":"mdi:chevron-down"}
        aria-hidden="true"
      ></ha-icon></button
    >${e.expanded?W`<div class="family-disclosure-content">${e.content}</div>`:K}
  </section>`}const mt=s`
  ${tt}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error-text, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: var(--family-accent-text, var(--primary-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not([aria-disabled="true"]):not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-toggle[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--family-accent-text);
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    /* Over whatever is under the chip: the card surface in a header, a lighter face in a tile. */
    background: color-mix(in srgb, var(--family-tone) 14%, transparent);
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    /* An entity id has no spaces to wrap at. */
    overflow-wrap: anywhere;
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure.family-surface > .family-disclosure-toggle {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  .family-disclosure.family-surface > .family-disclosure-content {
    padding: 0 12px 10px;
  }

  /* A dialog page is a column of these: settings, facts or a note, each group on one tile face. */
  .family-group {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 10px 12px;
  }
  .family-group > :is(h2, h3) {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-facts {
    display: grid;
    min-width: 0;
  }
  /* A group of facts only: their own height is the space above and below. */
  .family-group:has(> .family-facts:only-child) {
    padding-block: 2px;
  }
  .family-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 6px 0;
    border: 0;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    text-align: start;
  }
  .family-fact + .family-fact {
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .family-fact-label {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  /* A number and its unit stay whole, the label wraps instead. Only a word longer than its share breaks. */
  .family-fact-value {
    flex: 0 1 auto;
    min-width: auto;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: break-word;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
  }
  /* Where one fact opens something, the values of the others end on the same line. */
  .family-facts:has(> button.family-fact) > :not(button).family-fact {
    padding-inline-end: 26px;
  }
  button.family-fact {
    cursor: pointer;
    touch-action: manipulation;
  }
  button.family-fact:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An explanation under the group it belongs to. Its own layer: the glow of a lit row stays behind it. */
  .family-hint {
    position: relative;
    z-index: 1;
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  :is(.family-group, .family-disclosure-content, .family-notice-body) > .family-hint {
    padding-inline: 0;
  }
  /* What a dialog asks or explains in a sentence or two. */
  .family-message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  /* The name of a grid of tiles in a dialog, in line with the text of a group. */
  .family-section-title {
    position: relative;
    z-index: 1;
    margin: 0;
    padding: 6px 12px 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  /* A group inside a folded list has that list's face and edges. */
  .family-disclosure-content > .family-group {
    padding: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function ut(e,t){e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ft=De(class extends Ue{constructor(e){if(super(e),e.type!==Ie&&e.type!==Fe&&e.type!==je)throw Error("The `live` directive is not allowed on child or event bindings");if(!Te(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===V||t===K)return t;const i=e.element,n=e.name;if(e.type===Ie){if(t===i[n])return V}else if(e.type===je){if(!!t===i.hasAttribute(n))return V}else if(e.type===Fe&&i.getAttribute(n)===t+"")return V;return Le(e),t}});function gt(e){const{field:t}=e,i=!!e.disabled||!!e.pending,n=(t,n)=>W`<button
    type="button"
    data-step=${t<0?"down":"up"}
    aria-label=${`${t<0?"Decrease":"Increase"} ${e.label}`}
    ?disabled=${i||!n}
    @click=${()=>e.onStep(t)}
  >
    <ha-icon .icon=${t<0?ve.remove:ve.add} aria-hidden="true"></ha-icon>
  </button>`;return W`<div
    class="family-stepper ${e.className||""}"
    role="group"
    aria-label=${e.label}
    aria-busy=${e.pending?"true":"false"}
  >
    ${n(-1,!1!==e.canDecrease)}
    ${t?W`<label class="family-stepper-field"
          ><input
            type="number"
            inputmode="numeric"
            aria-label=${e.unit?`${e.label}, ${e.unit}`:e.label}
            min=${Qe(t.min)}
            max=${Qe(t.max)}
            step=${Qe(t.step)}
            .value=${void 0===t.value?"":String(t.value)}
            ?disabled=${i}
            @input=${e=>{const i=e.target.valueAsNumber;Number.isFinite(i)&&t.onInput?.(i)}}
            @change=${e=>{const i=e.target,n=""===i.value.trim()?NaN:Number(i.value);if(!Number.isFinite(n))return void(i.value=void 0===t.value?"":String(t.value));const a=Math.min(t.max??n,Math.max(t.min??n,n));i.value=String(a),t.onChange(a)}}
          />${e.unit?W`<span aria-hidden="true">${e.unit}</span>`:K}</label
        >`:W`<output
          >${e.value}${e.unit?W`<small>${e.unit}</small>`:K}</output
        >`}
    ${n(1,!1!==e.canIncrease)}
  </div>`}function yt(e){const t=W`${rt(e)}${ot(e.label,e.secondary)}`;return W`<div class="family-control-row ${e.className||""}">
    ${e.for?W`<label class="family-control-label" for=${e.for}>${t}</label>`:t}
    <div class="family-control-end">${e.control}</div>
  </div>`}function vt(e){const{value:t}=e,i=void 0!==e.pending&&!1!==e.pending,n=!0===e.pending?t:e.pending,a=e.options.filter(t=>!e.disabled&&!t.disabled),r=a.find(e=>e.value===t)??a[0],o=n=>{i||n.value===t||e.onChange(n.value)},s=(e,t)=>{for(const i of e)i.tabIndex=i===t?0:-1},l=new Map;for(const{disabled:t,reason:i,label:n}of e.options)t&&i&&l.set(i,[...l.get(i)||[],n]);return W`<div
    class="family-segmented ${e.className||""}"
    role="radiogroup"
    aria-label=${e.label}
    aria-busy=${i?"true":"false"}
    aria-disabled=${e.disabled||i?"true":"false"}
    @keydown=${t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;const n=t.currentTarget,r=["ArrowDown","rtl"===getComputedStyle(n).direction?"ArrowLeft":"ArrowRight"].includes(t.key)?1:["ArrowUp","ArrowLeft","ArrowRight"].includes(t.key)?-1:0;if(!r)return;if(t.preventDefault(),i)return;const l=[...n.querySelectorAll("button:not(:disabled)")],c=(l.indexOf(t.target)+r+l.length)%l.length;l[c].focus(),"manual"===e.activation?s(l,l[c]):o(a[c])}}
    @focusout=${"manual"===e.activation?t=>{const i=t.currentTarget;if(i.contains(t.relatedTarget))return;const n=[...i.querySelectorAll("button")];s(n,n[r?e.options.indexOf(r):0])}:K}
  >
    <div class="family-segmented-track">
      ${e.options.map(a=>{const s=a.disabled?a.reason:a.warning,l=a.ariaLabel||a.label,c=s?`${l}, ${s}`:l;return W`<button
          type="button"
          class="family-segment"
          role="radio"
          aria-checked=${a.value===t?"true":"false"}
          aria-label=${c}
          title=${c}
          tabindex=${a===r?"0":"-1"}
          ?disabled=${!!e.disabled||!!a.disabled}
          @click=${()=>o(a)}
        >
          <span class="family-segment-label">${a.label}</span>${i&&a.value===n?at():!a.disabled&&a.warning?W`<span class="family-segment-warning" aria-hidden="true"></span>`:K}
        </button>`})}
    </div>
    ${[...l].map(([e,t])=>W`<small class="family-segmented-reason" aria-hidden="true">${t.join(", ")}: ${e}</small>`)}
  </div>`}function bt(e){return W`<button
    type="button"
    class="family-row family-switch-row ${e.surface?"family-surface":""} ${e.className||""}"
    role="switch"
    aria-label=${Qe(e.ariaLabel)}
    aria-checked=${e.checked?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    ?disabled=${!!e.disabled}
    @click=${()=>{e.pending||e.onChange(!e.checked)}}
  >
    ${rt({icon:e.icon})}${ot(e.label,e.secondary)}<span class="family-switch" aria-hidden="true"
      >${e.pending?at():K}</span
    >
  </button>`}function xt(e){return W`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    data-nav=${Qe(e.id)}
    aria-label=${Qe(e.ariaLabel)}
    aria-haspopup=${Qe(!1===e.hasPopup?void 0:"dialog")}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${rt(e)}${ot(e.label,e.secondary)}${e.trailing?W`<span class="family-row-trailing">${e.trailing}</span>`:K}<ha-icon class="family-row-next" .icon=${ve.next} aria-hidden="true"></ha-icon>
  </button>`}const wt=s`
  .family-stepper {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    gap: 3px;
    padding: 3px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-stepper button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    color: inherit;
    background: var(--family-surface);
    cursor: pointer;
    /* Quick presses do not zoom the page. */
    touch-action: manipulation;
  }
  .family-stepper button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  .family-stepper output,
  .family-stepper-field {
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    min-width: 49px;
    gap: 2px;
    font-size: 14px;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
  }
  .family-stepper output small,
  .family-stepper-field span {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .family-stepper-field input {
    box-sizing: border-box;
    width: 4ch;
    min-width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: inherit;
    background: transparent;
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    text-align: end;
    appearance: textfield;
    -moz-appearance: textfield;
  }
  .family-stepper-field input::-webkit-inner-spin-button,
  .family-stepper-field input::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
    -webkit-appearance: none;
  }
  .family-stepper button:focus-visible,
  .family-stepper-field input:focus-visible,
  .family-range input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-range {
    display: grid;
    min-width: 0;
    font-size: 13px;
  }
  /* The disc stands beside both lines, as in the rows around it. */
  .family-range.with-disc {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 12px;
  }
  .family-range.with-disc > .family-row-disc {
    grid-row: 1 / span 2;
    align-self: center;
  }
  .family-range-label {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
  }
  .family-range-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 24px;
  }
  .family-range-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-variant-numeric: tabular-nums;
  }
  /* The track and fill of levelMeter with a thumb on it: the browser's own track is nearly black
     in a light theme and brown in a dark one. */
  .family-range input {
    --thumb: 20px;
    --stop: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--family-range-fill, 0));
    --rail: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --fill: var(--family-range-color, var(--primary-color));
    --to: right;
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    height: 44px;
    margin: 0;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
  }
  .family-range input:dir(rtl) {
    --to: left;
  }
  .family-range input::-webkit-slider-runnable-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    /* Forced colours drop the fill. */
    outline: 1px solid transparent;
  }
  .family-range input::-moz-range-track {
    box-sizing: border-box;
    height: 6px;
    border-radius: 999px;
    background: linear-gradient(to var(--to), var(--fill) var(--stop), var(--rail) var(--stop));
    outline: 1px solid transparent;
  }
  .family-range input::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    margin-top: calc((6px - var(--thumb)) / 2);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border: 1px solid transparent;
    border-radius: 50%;
    background: var(--fill);
    background-clip: border-box;
  }
  .family-range input[aria-disabled="true"] {
    cursor: default;
    opacity: 0.45;
  }
  .family-control-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    min-height: 44px;
  }
  .family-control-label {
    display: flex;
    flex: 1 1 124px;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    cursor: pointer;
  }
  /* The name keeps a narrow column before its control moves to the next line. */
  .family-control-copy {
    display: grid;
    flex: 1 1 76px;
    gap: 2px;
    min-width: 0;
  }
  .family-control-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-control-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-control-end {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-inline-start: auto;
  }

  .family-segmented {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  /* Equal columns. One whose longest word does not fit takes what it needs from the others, and
     only a row of words that cannot fit at all scrolls. */
  .family-segmented-track {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(min-content, 1fr);
    overflow-x: auto;
    scrollbar-width: none;
    gap: 4px;
    box-sizing: border-box;
    min-width: 0;
    padding: 3px;
    border-radius: var(--family-segmented-radius, var(--tile-border-radius, 12px));
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .family-segment {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: 44px;
    min-height: 44px;
    margin: 0;
    padding: 4px 8px;
    border: 0;
    border-radius: calc(var(--family-segmented-radius, var(--tile-border-radius, 12px)) - 3px);
    color: var(--secondary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.15;
    text-align: center;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-segment[aria-checked="true"] {
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-segmented-ring, var(--family-accent-text));
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-segmented[aria-busy="true"] .family-segment {
    cursor: progress;
  }
  .family-segment:disabled {
    cursor: default;
    opacity: 0.45;
  }
  /* A narrow segment wraps its label onto a second line before it is cut; the title has it all.
     The clip needs the line height: 1.15 cuts the tail of a "g". */
  .family-segment-label {
    line-height: 1.25;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    min-width: 0;
    overflow: hidden;
  }
  /* In the corner, so neither takes width from the label. */
  .family-segment-warning,
  .family-segment .family-pending-indicator {
    position: absolute;
    top: 4px;
    inset-inline-end: 4px;
  }
  .family-segment-warning {
    top: 6px;
    inset-inline-end: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--family-warning);
  }
  .family-segment .family-pending-indicator {
    width: 10px;
    height: 10px;
  }
  .family-segmented-reason {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  /* Two classes: inside a dialog its own ring lies outside the button, where the scrolling track would cut it. */
  .family-segmented .family-segment:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }

  .family-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-row.family-surface {
    min-height: 48px;
    padding: 10px 12px;
    border-radius: var(--tile-border-radius, 12px);
    background: var(--family-tile);
  }
  .family-row:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-row[aria-busy="true"] {
    cursor: progress;
  }
  /* Only the contents fade, also where the card dims its disabled buttons: a see-through tile
     would show a neighbour's glow, and the second line may say why the row is disabled. */
  .family-row:disabled {
    cursor: default;
    opacity: 1;
  }
  .family-row:disabled > :not(.family-control-copy),
  .family-row:disabled strong {
    opacity: 0.45;
  }
  .family-row-disc {
    display: grid;
    flex: none;
    place-items: center;
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    border-radius: 50%;
    color: var(--secondary-text-color);
    background: var(--disc-rest);
  }
  .family-row-disc[data-tone]:not([data-tone="neutral"]) {
    color: var(--family-tone);
    background: color-mix(in srgb, var(--family-tone) 16%, transparent);
  }
  .family-row-disc ha-icon,
  .family-row-next {
    display: flex;
    flex: none;
    width: var(--family-row-icon-size, 20px);
    height: var(--family-row-icon-size, 20px);
    --mdc-icon-size: var(--family-row-icon-size, 20px);
  }
  .family-row-trailing {
    flex: 0 1 auto;
    min-width: 0;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    text-align: end;
  }
  .family-row-next {
    color: var(--secondary-text-color);
    /* Home Assistant sets -1 for right-to-left languages. */
    transform: scaleX(var(--scale-direction, 1));
  }

  .family-switch {
    --switch-w: var(--family-switch-width, 44px);
    --switch-h: var(--family-switch-height, 26px);
    --thumb: calc(var(--switch-h) - 6px);
    position: relative;
    flex: none;
    width: var(--switch-w);
    height: var(--switch-h);
    border-radius: 999px;
    background: color-mix(in srgb, var(--secondary-text-color) 34%, transparent);
    transition: background-color 0.15s ease;
    forced-color-adjust: none;
  }
  .family-switch::before,
  .family-switch .family-pending-indicator {
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: var(--thumb);
    height: var(--thumb);
  }
  .family-switch::before {
    content: "";
    border-radius: 50%;
    background: var(--text-primary-color, #fff);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.28);
    transition: inset-inline-start 0.15s ease;
  }
  .family-switch .family-pending-indicator {
    color: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch {
    background: var(--primary-color);
  }
  [aria-checked="true"] > .family-switch::before,
  [aria-checked="true"] > .family-switch .family-pending-indicator {
    inset-inline-start: calc(var(--switch-w) - var(--thumb) - 3px);
  }

  @media (hover: hover) {
    .family-segment:not(:disabled):not([aria-checked="true"]):hover {
      background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-switch,
    .family-switch::before {
      transition: none;
    }
  }
`,$t=s`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E")`,kt=s`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.2 20.1 1.6 12.5 4.3 9.8 9.2 14.7 19.8 4.1 22.5 6.8z'/%3E%3C/svg%3E")`,_t=s`
  /* A label above its field, with an optional <small> under it. */
  .family-field {
    display: grid;
    gap: 6px;
    min-width: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-field small,
  .family-check small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
  }
  .family-input {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--family-field-border, var(--divider-color, #8883));
    border-radius: var(--family-field-radius, 12px);
    color: var(--primary-text-color);
    /* Translucent: reads the same on the card and on a tile. */
    background: var(--family-field-background, color-mix(in srgb, var(--primary-text-color) 6%, transparent));
    font: inherit;
    /* 16px keeps iOS from zooming the page when the field takes focus. */
    font-size: 16px;
    font-weight: 400;
    line-height: 1.25;
  }
  input.family-input {
    -webkit-appearance: none;
    appearance: none;
  }
  /* The browser's own arrow sits against the border. Two strokes in the theme's colour. */
  select.family-input {
    --arrow: color-mix(in srgb, var(--secondary-text-color) 80%, var(--primary-text-color));
    -webkit-appearance: none;
    appearance: none;
    padding-inline-end: 38px;
    background-image:
      linear-gradient(45deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%),
      linear-gradient(135deg, transparent 41%, var(--arrow) 42% 58%, transparent 59%);
    background-position: right 18px top 50%, right 12px top 50%;
    background-repeat: no-repeat;
    background-size: 6px 6px;
    text-overflow: ellipsis;
    cursor: pointer;
  }
  select.family-input:dir(rtl) {
    background-position: left 12px top 50%, left 18px top 50%;
  }
  select.family-input:disabled {
    cursor: default;
  }
  /* The open list takes the field's see-through face otherwise: light text on white. */
  select.family-input option {
    color: var(--primary-text-color);
    background: var(--family-surface);
  }
  .family-input::placeholder {
    color: var(--secondary-text-color);
    opacity: 1;
  }
  .family-input:disabled {
    opacity: 0.45;
  }
  .family-input:focus-visible,
  .family-check input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An icon inside the start of the field. */
  .family-search {
    position: relative;
    min-width: 0;
  }
  .family-search > ha-icon {
    position: absolute;
    top: 50%;
    inset-inline-start: 12px;
    display: flex;
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    translate: 0 -50%;
    pointer-events: none;
  }
  .family-search > .family-input {
    padding-inline-start: 38px;
  }
  /* The browser's own clear button is blue and small. */
  .family-search > .family-input::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
    width: 44px;
    height: 44px;
    margin: -12px;
    margin-inline-start: 0;
    background: var(--secondary-text-color);
    -webkit-mask: ${$t} center / 20px no-repeat;
    mask: ${$t} center / 20px no-repeat;
    cursor: pointer;
  }
  /* A <label> around a checkbox and its text: the whole row is the target. */
  .family-check {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    font-size: 14px;
    line-height: 1.4;
    cursor: pointer;
  }
  .family-check input {
    -webkit-appearance: none;
    appearance: none;
    display: grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    margin: 0;
    border: 2px solid color-mix(in srgb, var(--secondary-text-color) 70%, transparent);
    border-radius: 7px;
    background: transparent;
    cursor: inherit;
  }
  .family-check input::before {
    content: "";
    width: 14px;
    height: 14px;
    background: var(--text-primary-color, var(--primary-background-color));
    -webkit-mask: ${kt} center / contain no-repeat;
    mask: ${kt} center / contain no-repeat;
    opacity: 0;
  }
  .family-check input:checked {
    border-color: var(--primary-color);
    background: var(--primary-color);
  }
  .family-check input:checked::before {
    opacity: 1;
  }
  .family-check input:disabled {
    opacity: 0.45;
  }
  /* A field with its unit inside, at the end: <span class="family-unit-field"><input class="family-input"><span>€/kWh</span></span>.
     --unit-length: the unit's number of characters, for one longer than four. */
  .family-unit-field {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: 0;
  }
  .family-unit-field > .family-input {
    padding-inline-end: calc(var(--unit-length, 4) * 0.58em + 18px);
  }
  .family-unit-field > :not(.family-input) {
    position: absolute;
    inset-inline-end: 12px;
    color: var(--secondary-text-color);
    font-size: 13px;
    pointer-events: none;
  }
  /* The browser's step arrows are a light box over the unit; the keys still work. */
  .family-unit-field > input[type="number"] {
    -moz-appearance: textfield;
    appearance: textfield;
  }
  .family-unit-field > input[type="number"]::-webkit-inner-spin-button,
  .family-unit-field > input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  /* High contrast drops drawn arrows, crosses and ticks: the browser's own come back. */
  @media (forced-colors: active) {
    select.family-input {
      -webkit-appearance: auto;
      appearance: auto;
      padding-inline-end: 12px;
      background-image: none;
    }
    .family-search > .family-input::-webkit-search-cancel-button {
      forced-color-adjust: none;
      background: CanvasText;
    }
    .family-check input {
      -webkit-appearance: auto;
      appearance: auto;
    }
    .family-check input::before {
      content: none;
    }
  }
  .family-check small {
    display: block;
  }
  .family-check:has(input:disabled) {
    cursor: default;
  }
`,zt=(e,t,i)=>({weak:`color-mix(in srgb, ${e} ${t}%, transparent)`,strong:`color-mix(in srgb, ${e} ${i}%, transparent)`}),St={on:zt("var(--switch-on-color, #ffc107)",16,30),power:zt("var(--switch-smart-on-color, #00c853)",16,30),alert:zt("var(--switch-lock-unlocked-color, #e53935)",16,30),heat:zt("var(--status-heat-color, #ff7043)",12,26),active:zt("var(--family-active, #42a5f5)",12,26)};function Ct(e,t="static",i=!1){if(!e||"none"===t||!i)return{style:"",overlay:K};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:W`<div class="glow-overlay" aria-hidden="true"></div>`}}const Tt=s`
  .family-tile-group {
    isolation: isolate;
  }
  .tile-wrap,
  .family-tile-wrap {
    position: relative;
  }
  .tile-wrap .glow-under,
  .family-tile-wrap .glow-under {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    display: block;
    border-radius: var(--tile-border-radius, 12px);
  }
  .glow-under .glow-overlay {
    position: absolute;
    inset: -10px -14px -18px -14px;
    border-radius: inherit;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.9;
    -webkit-mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  .family-tile-face {
    position: relative;
    z-index: 1;
  }
  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 10px 20px var(--pulse-weak);
    }
    50% {
      box-shadow: 0 28px 56px var(--pulse-strong);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow-under,
    .glow-overlay {
      animation: none !important;
      transition: none !important;
    }
  }
`;function Mt(e){return W`<div class="glow-under" style=${e.style} aria-hidden="true">
    ${e.overlay}
  </div>`}const At="Unavailable",Et=e=>e?.locale?.language||e?.language||"en";const Pt=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Lt(e){try{return e()}catch{return At}}const Nt=e=>"none"!==e?.locale?.number_format;function Ft(e,t,i={}){const n=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!Pt.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t);if(void 0===n)return At;const a=Lt(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Et(e)}}(e),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:Nt(e)}).format(n));return i.unit&&a!==At?`${a} ${i.unit}`:a}function Rt(e,t,i){const n=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!n)return At;const a="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,r=void 0===a?{}:{hourCycle:a?"h12":"h23"},o=t=>new Intl.DateTimeFormat(Et(e),{...i,...r,timeZone:t}).format(n);return Lt(()=>{try{return o(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return o(void 0)}})}function It(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,n=e.controlUnavailableLabel||"Control unavailable",a=e.unavailable?At:e.state,r=(e.readings||[]).filter(Boolean).slice(0,2),o=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return W`<div
    class=${`family-device-tile ${s?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||K}
  >
    <div class="family-device-layout">
      ${!e.disc||e.pending||e.unavailable?t||e.pending?W`<span class=${o} data-device-tone=${e.tone||"on"} data-tone=${Qe(l)}
            >${e.pending?at():W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:K:e.disc}
      <span class="family-device-text">
        ${e.name?e.shortName?W`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:W`<span class="family-device-name">${e.name}</span>`:K}
        ${e.value&&!e.unavailable?W`<span class="family-device-value"
              >${e.value}${e.unit?W`<small>${e.unit}</small>`:K}</span
            >`:K}
        ${e.body??K}
        ${a||i?W`<span class="family-device-state"
              >${i?W`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${n}
                    aria-hidden=${a?K:"true"}
                    role=${a?"img":K}
                    aria-label=${a?n:K}
                  ></ha-icon>`:K}<span>${a||n}</span></span
            >`:K}
      </span>
      ${r.length?W`<span class="family-device-readings"
            >${r.map(e=>W`<span>${e}</span>`)}</span
          >`:K}
    </div>
  </div>`}function jt(e){return W`<span class=${`family-main-reading ${e.className||""}`.trim()}
    >${e.label?W`<span class="family-main-label">${e.label}</span>`:K}${void 0===e.value?W`<strong class="family-main-value family-unavailable">${e.missing||At}</strong>`:W`<strong class="family-main-value"
          >${e.value}${e.unit?W`<small>${e.unit}</small>`:K}</strong
        >`}</span
  >`}function Dt(e){const t=!1===e.available,i=W`${It({name:e.label,shortName:e.shortLabel,icon:e.icon,disc:e.disc,value:e.value??"",unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?K:W`<span class="family-visually-hidden">${e.status}</span>`}`,n=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?W`<button
        type="button"
        class=${n}
        title=${Qe(t?void 0:e.status)}
        aria-label=${Qe(e.ariaLabel)}
        aria-haspopup=${Qe(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:W`<div class=${n} title=${Qe(t?void 0:e.status)}>${i}</div>`}const Ut=e=>W`<button
  type="button"
  class=${e.on?"family-device-face on":"family-device-face"}
  data-nav=${Qe(e.nav)}
  data-action=${Qe(e.action)}
  title=${Qe(e.title)}
  aria-label=${Qe(e.ariaLabel)}
  aria-pressed=${Qe(void 0===e.pressed?void 0:String(e.pressed))}
  aria-haspopup=${Qe(e.hasPopup)}
  aria-busy=${Qe(e.pending?"true":void 0)}
  aria-disabled=${Qe(e.pending?"true":void 0)}
  ?disabled=${!(!e.disabled&&!e.unavailable||e.pending)}
  @click=${t=>{e.pending||e.onClick(t)}}
>${It({name:e.label,icon:e.icon,state:e.state,on:e.on,tone:e.tone,pending:e.pending,unavailable:e.unavailable})}</button>`;function Ot(e){const t=(e.on??!!e.pressed)&&!e.unavailable,i=e.tone||"on";return W`<div class="family-tile-wrap">
    ${Mt(Ct(St[i],"static",t))}${Ut({...e,on:t,tone:i,state:e.pending?e.pendingLabel??e.state:e.state,action:e.id})}
  </div>`}const qt=e=>Ut({...e,state:e.secondary,hasPopup:!1===e.hasPopup?void 0:"dialog",nav:e.id});function Ht(e){return W`<nav class="family-navigation family-tile-grid" aria-label=${e.label}>
    ${e.items.map(qt)}
  </nav>`}const Bt=s`
  /* Every tile of a card stands in this grid, so their edges line up. Three share a row; one or
   * two left over share theirs in halves, and four are two rows of two. Only a single tile takes
   * the whole width. */
  .family-tile-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--tile-gap, 8px);
    min-width: 0;
  }
  .family-tile-grid > * { grid-column: span 2; min-width: 0; }
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(4),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(3),
  .family-tile-grid > :nth-child(3n + 3):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(1),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(1) { grid-column: span 3; }
  .family-tile-grid > :first-child:last-child:only-child { grid-column: 1 / -1; }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  div.family-device-face { cursor: default; }
  /* The transparent outline shows in high contrast, which drops fills and glows. */
  .family-device-face.on { background: var(--tile-face-active); outline: 1px solid transparent; outline-offset: -1px; }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  /* The one picked out of a few, when nothing is on or at work: the tint and outline of a pressed toggle, and no glow. */
  .family-device-face.chosen {
    background: color-mix(in srgb, var(--primary-color) 16%, var(--tile-face));
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-device-face.chosen .family-device-state,
  .family-device-face.chosen .family-device-readings,
  .family-device-face.chosen .reading .family-device-name,
  .family-device-face.chosen .family-device-value small { color: var(--family-muted-active); }
  /* Only the contents fade: a see-through face would show a neighbour's glow. */
  .family-device-face:disabled { cursor: default; opacity: 1; }
  .family-device-face:disabled:not([aria-busy="true"]) > .family-device-tile:not(:has(.family-device-disc.unavailable)) { opacity: 0.45; }
  /* A command on its way stays fully readable, also where the card dims its disabled buttons. */
  .family-device-face[aria-busy="true"]:disabled { opacity: 1; cursor: progress; }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }
  /* Without readings the text, or a bar in it, goes to the edge, and a long word breaks there. */
  .family-device-layout:has(> .family-device-text:last-child:not(:first-child)) { grid-template-columns: auto minmax(0, 1fr); }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  /* The main tile of a card: one size for its disc everywhere. */
  .family-device-disc.large { --disc: 52px; }
  .family-device-disc.large ha-icon { --glyph: 30px; }
  /* What stands beside it. */
  .family-main-reading { display: grid; gap: 2px; min-width: 0; }
  .family-main-label { font-size: 12px; font-weight: 400; line-height: 1.3; color: var(--secondary-text-color); }
  .family-main-value {
    font-size: 38px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .family-main-value small {
    margin-inline-start: 3px;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: normal;
    color: var(--secondary-text-color);
  }
  /* A missing reading is a word at a calm size, not a number. */
  .family-main-value.family-unavailable { font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: normal; color: var(--secondary-text-color); }
  .family-device-disc[data-tone] {
    background: color-mix(in srgb, var(--family-tone) 18%, transparent);
    color: color-mix(in srgb, var(--family-tone) 70%, var(--primary-text-color));
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-name.short { display: none; }
  /* A reading: its name is the label, and the value is what one looks for. */
  .reading .family-device-name {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-value {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 3px;
    font-size: var(--family-device-value-size, 18px);
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .family-device-value small {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-name.short { display: -webkit-box; }
    .family-device-name.full:not(:last-child) { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    .family-device-value { justify-content: center; }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
    /* "Unavailable" is just wider than the text column. */
    .family-device-disc.unavailable + .family-device-text .family-device-state { font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`;s`
  .family-dialog.media {
    max-width: none;
    height: var(--family-available-height);
  }
  .family-dialog.media .family-dialog-body {
    padding: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    background: black;
  }
  .family-dialog.media .family-dialog-body > div:not([hidden]) {
    display: flex;
    flex: 1;
    min-width: 0;
    min-height: 0;
  }
  .family-dialog.media .family-media-content {
    flex: 1;
    min-width: 0;
    min-height: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
  }
`;function Wt(e,t,i){const n=Math.min(5,Math.max(1,e.scale)),a=Math.max(0,t)*(n-1)/2,r=Math.max(0,i)*(n-1)/2;return{scale:n,x:Math.max(-a,Math.min(a,e.x)),y:Math.max(-r,Math.min(r,e.y))}}const Gt=e=>e.composedPath().some(e=>{const t=e;return"function"==typeof t.matches&&t.matches("button, a, input, select, textarea, [role=button], [data-media-control]")});class Vt{constructor(e,t){this.host=e,this.options=t,this.state={scale:1,x:0,y:0},this.suppressClick=!1,this.reset=()=>{const e=1!==this.state.scale||0!==this.state.x||0!==this.state.y;this.state={scale:1,x:0,y:0},this.gesture=void 0,this.suppressClick=!1,e&&this.host.requestUpdate()},this.dispose=()=>{this.reset()},this.touchStart=Object.assign(e=>{if(!this.options.enabled()||Gt(e))return void(this.gesture=void 0);const t=this.points(e);2===t.length||1===t.length&&this.state.scale>1?(e.preventDefault(),this.suppressClick=!0,this.gesture={points:t,state:this.state}):(this.gesture=void 0,this.suppressClick=!1)},{passive:!1}),this.touchMove=Object.assign(e=>{if(!this.options.enabled()||!this.gesture)return;e.preventDefault();const t=e.currentTarget;this.state=function(e,t,i,n,a){if(!t.length||t.length!==i.length)return e;if(1===t.length)return Wt({...e,x:e.x+i[0].x-t[0].x,y:e.y+i[0].y-t[0].y},n,a);const r=e=>Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y);if(r(t)<1)return e;const o=e=>({x:(e[0].x+e[1].x)/2-n/2,y:(e[0].y+e[1].y)/2-a/2}),s=o(t),l=o(i),c=Math.min(5,Math.max(1,e.scale*r(i)/r(t))),d=c/e.scale;return Wt({scale:c,x:l.x-(s.x-e.x)*d,y:l.y-(s.y-e.y)*d},n,a)}(this.gesture.state,this.gesture.points,this.points(e),t.clientWidth,t.clientHeight),this.host.requestUpdate()},{passive:!1}),this.touchEnd=Object.assign(e=>{this.gesture=void 0,"touchcancel"!==e.type&&e.touches.length&&this.touchStart(e)},{passive:!1}),this.consumeClick=e=>!(Gt(e)||!this.suppressClick)&&(this.suppressClick=!1,e.preventDefault(),e.stopPropagation(),!0),e.addController?.(this)}get transform(){return`translate(${this.state.x}px, ${this.state.y}px) scale(${this.state.scale})`}hostDisconnected(){this.dispose()}points(e){const t=e.currentTarget.getBoundingClientRect();return Array.from(e.touches).slice(0,2).map(e=>({x:e.clientX-t.left,y:e.clientY-t.top}))}}const Kt=new WeakMap;const Zt=(e,t)=>e.isEnabled&&e.isFullscreen&&(e.element===t||function(e){const t=e.getRootNode?.();if(t&&(t.fullscreenElement??t.webkitFullscreenElement)===e)return!0;for(const t of[":fullscreen",":-webkit-full-screen"])try{if(e.matches(t))return!0}catch{}return!1}(t));async function Yt(e,t=600){const i=Date.now();for(;!e();){if(Date.now()-i>=t)return!1;await new Promise(e=>setTimeout(e,30))}return!0}function Jt(e){const t=e,i=e=>e.fullscreenElement??e.webkitFullscreenElement??null;return{get isEnabled(){return!0===t.fullscreenEnabled||!0===t.webkitFullscreenEnabled},get isFullscreen(){return null!==i(t)},get element(){let e=i(t);const n=new Set;for(;e?.shadowRoot&&!n.has(e);){n.add(e);const t=i(e.shadowRoot);if(!t)break;e=t}return e},async request(e){const t=e,i=t.requestFullscreen??t.webkitRequestFullscreen;if(!i)throw new Error("Native fullscreen is not supported.");await i.call(t)},async exit(){const e=t.exitFullscreen??t.webkitExitFullscreen;if(!e)throw new Error("Native fullscreen is not supported.");await e.call(t)}}}const Qt=s`
  :host([data-media-fullscreen]),
  [data-media-fullscreen] {
    position: fixed !important;
    inset: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-sizing: border-box;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-width: none !important;
    max-height: none !important;
    z-index: 10000;
    background: black;
    overflow: hidden;
  }
  :host([data-media-fullscreen])::backdrop,
  [data-media-fullscreen]::backdrop {
    background: black;
  }
`,Xt=Symbol.for("bitosome.ha-card-ui.media-viewport-lock.v1"),ei=e=>({value:e.style.getPropertyValue("overflow"),priority:e.style.getPropertyPriority("overflow")}),ti=(e,t)=>{"hidden"===e.style.getPropertyValue("overflow")&&(t.value?e.style.setProperty("overflow",t.value,t.priority):e.style.removeProperty("overflow"))},ii=e=>{let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof(e.defaultView?.HTMLElement??HTMLElement)?t:void 0},ni=e=>{const t=[],i=e=>{for(const n of Array.from(e.children)){const e=n;if(e.matches("[hidden], [inert], [disabled]"))continue;const a=e.ownerDocument.defaultView?.getComputedStyle(e);"none"!==a?.display&&"hidden"!==a?.visibility&&(e.tabIndex>=0&&e.matches("button, a[href], input, select, textarea, [tabindex]")&&t.push(e),e.shadowRoot?i(e.shadowRoot):i(e))}};return e.shadowRoot?i(e.shadowRoot):i(e),t};class ai{constructor(e,t={}){this.host=e,this.options=t,this.previousPopover=null,this.previousTabIndex=null,this.popoverOpen=!1,this.onToggle=e=>{if("closed"===e.newState&&this.popoverOpen){try{if(this.target?.matches(":popover-open"))return}catch{}this.close()}},this.onKeyDown=e=>{const t=this.target;if(!t)return;const i=t.ownerDocument,n=i[Xt]?.owners;if(n?.[n.length-1]===this)if("Escape"===e.key)e.preventDefault(),e.stopImmediatePropagation(),this.close();else if("Tab"===e.key){const n=ni(t),a=ii(i),r=a?n.indexOf(a):-1,o=n.length?e.shiftKey?n[(r<=0?n.length:r)-1]:n[(r+1)%n.length]:t;e.preventDefault(),e.stopImmediatePropagation(),o.focus({preventScroll:!0})}},e.addController?.(this)}get active(){return!!this.target}open(e,t){if(this.target===e||!e.isConnected)return;this.close(!1),this.target=e,this.opener=t??ii(e.ownerDocument),this.previousPopover=e.getAttribute("popover"),this.previousTabIndex=e.getAttribute("tabindex"),e.setAttribute("data-media-fullscreen",""),null===this.previousTabIndex&&(e.tabIndex=-1);const i=e.ownerDocument;let n=i[Xt];if(n||(n={owners:[],root:ei(i.documentElement),body:i.body?ei(i.body):void 0},i[Xt]=n,i.documentElement.style.setProperty("overflow","hidden"),i.body?.style.setProperty("overflow","hidden")),n.owners.push(this),i.addEventListener("keydown",this.onKeyDown,!0),e.addEventListener("toggle",this.onToggle),"function"==typeof e.showPopover)try{e.setAttribute("popover","manual"),e.showPopover(),this.popoverOpen=!0}catch{this.restorePopover(e)}this.options.onChange?.(!0),this.host.requestUpdate();const a=ni(e);(this.opener&&a.includes(this.opener)?this.opener:a[0]??e).focus({preventScroll:!0})}close(e=!0){const t=this.target;if(!t)return;this.target=void 0;const i=t.ownerDocument;if(i.removeEventListener("keydown",this.onKeyDown,!0),t.removeEventListener("toggle",this.onToggle),this.popoverOpen)try{t.hidePopover()}catch{}this.popoverOpen=!1,this.restorePopover(t),t.removeAttribute("data-media-fullscreen"),null===this.previousTabIndex?t.removeAttribute("tabindex"):t.setAttribute("tabindex",this.previousTabIndex);const n=i[Xt],a=n?.owners[n.owners.length-1]===this;n&&(n.owners=n.owners.filter(e=>e!==this),n.owners.length||(ti(i.documentElement,n.root),i.body&&n.body&&ti(i.body,n.body),delete i[Xt])),this.options.onChange?.(!1),this.host.requestUpdate();const r=this.opener;this.opener=void 0,e&&a&&r?.isConnected&&r.focus({preventScroll:!0})}hostDisconnected(){this.close(!1)}hostUpdated(){this.target&&!this.target.isConnected&&this.close(!1)}restorePopover(e){null===this.previousPopover?e.removeAttribute("popover"):e.setAttribute("popover",this.previousPopover)}}function ri(e){const t=e.active&&e.activeIcon?e.activeIcon:e.icon;return W`<button
    type="button"
    class="family-media-button ${e.active?"active":""} ${e.className||""}"
    title=${e.label}
    aria-label=${e.label}
    aria-pressed=${void 0===e.pressed?K:String(e.pressed)}
    aria-busy=${e.pending?"true":K}
    ?disabled=${e.disabled}
    data-media-control
    @click=${e.onClick}
  >
    ${e.pending?at():W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}
  </button>`}const oi=s`
  --family-media-inset-top: max(8px, var(--safe-area-inset-top, 0px), env(safe-area-inset-top, 0px));
  --family-media-inset-right: max(8px, var(--safe-area-inset-right, 0px), env(safe-area-inset-right, 0px));
  --family-media-inset-bottom: max(8px, var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px));
  --family-media-inset-left: max(8px, var(--safe-area-inset-left, 0px), env(safe-area-inset-left, 0px));
`,si=s`
  .family-media-controls {
    position: absolute;
    top: var(--family-media-inset-top, 8px);
    right: var(--family-media-inset-right, 8px);
    left: var(--family-media-inset-left, 8px);
    z-index: 3;
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    pointer-events: none;
  }
  .family-media-controls > * {
    pointer-events: auto;
  }
  .family-media-button,
  .family-media-zoom-reset,
  .family-media-nav {
    box-sizing: border-box;
    border: 0;
    color: white;
    font: inherit;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-media-button {
    position: relative;
    z-index: 3;
    display: grid;
    place-items: center;
    flex: 0 0 auto;
    width: var(--family-media-button-size, 44px);
    height: var(--family-media-button-size, 44px);
    padding: 0;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.42);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  .family-media-button ha-icon {
    --mdc-icon-size: var(--family-media-icon-size, 24px);
  }
  .family-media-button.active {
    background: var(--primary-color, #03a9f4);
  }
  .family-media-button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  /* The selected item also gets a ring, so it is not shown by colour alone. */
  .family-media-button[aria-pressed="true"] {
    box-shadow:
      inset 0 0 0 2px var(--text-primary-color, white),
      0 1px 3px rgba(0, 0, 0, 0.3);
  }
  .family-media-button[aria-pressed="true"]:focus-visible {
    box-shadow:
      inset 0 0 0 3px var(--text-primary-color, white),
      inset 0 0 0 6px rgba(0, 0, 0, 0.6),
      0 1px 3px rgba(0, 0, 0, 0.3);
  }
  .family-media-button:focus-visible,
  .family-media-zoom-reset:focus-visible,
  .family-media-nav:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  /* The primary fill means "on"; keep the focus ring visible against it. */
  .family-media-button.active:focus-visible {
    outline-color: var(--text-primary-color, white);
  }
  .family-media-zoom-reset {
    position: absolute;
    top: var(--family-media-inset-top, 8px);
    left: var(--family-media-inset-left, 8px);
    z-index: 4;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 44px;
    padding: 0 10px;
    border-radius: var(--tile-border-radius, 12px);
    background: rgba(0, 0, 0, 0.65);
  }
  .family-media-zoom-reset ha-icon {
    --mdc-icon-size: 20px;
  }
  .family-media-nav {
    position: absolute;
    top: 50%;
    z-index: 2;
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    padding: 0;
    transform: translateY(-50%);
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.25);
  }
  .family-media-nav.previous {
    left: var(--family-media-inset-left, 8px);
  }
  .family-media-nav.next {
    right: var(--family-media-inset-right, 8px);
  }
  .family-media-nav ha-icon {
    --mdc-icon-size: 32px;
  }
  .family-media-nav:focus-visible {
    background: rgba(0, 0, 0, 0.55);
  }
  /* Touch devices keep :hover after a tap; a distinct darker scrim keeps a
     switched-off control from looking on. */
  @media (hover: hover) {
    .family-media-button:not(.active):not(:disabled):hover {
      background: rgba(0, 0, 0, 0.62);
    }
    .family-media-nav:hover {
      background: rgba(0, 0, 0, 0.55);
    }
  }
  .family-media-message {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 8px;
    padding: 24px;
    color: var(--secondary-text-color, #bdbdbd);
    text-align: center;
  }
  .family-media-message ha-icon {
    --mdc-icon-size: 32px;
  }
  /* Fullscreen keeps the row and spacing; the insets only grow for notches. */
  .family-media-fullscreen,
  [data-media-fullscreen] {
    ${oi}
  }
  :fullscreen {
    ${oi}
  }
  :-webkit-full-screen {
    ${oi}
  }
`,li=15,ci=24,di=8,hi=36,pi=22,mi=36e5,ui=[9e5,18e5,mi,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],fi=[82,360],gi=.25,yi=(e,t,i)=>Math.min(i,Math.max(t,e)),vi=e=>"number"==typeof e&&Number.isFinite(e),bi=e=>Number(e.toPrecision(12));function xi(e){return yi(Math.round(e)||0,fi[0],fi[1])}function wi(e,t=0){const i=Math.max(0,Math.floor(t)||0);return xi(e)+(i?i*pi+6:0)}function $i(e,t){const[i,n]=e,[a,r]=t,o=n-i,s=e=>0===o?(a+r)/2:a+(e-i)/o*(r-a);return s.invert=e=>r===a||0===o?i:i+(e-a)/(r-a)*o,s.domain=[i,n],s.range=[a,r],s}const ki=[1,2,2.5,3,4,5,6,8];function _i(e,t={}){if(!(e>0&&Number.isFinite(e)))return 1;if(t.integer&&e<=1)return 1;const i=Math.pow(10,Math.floor(Math.log10(e))),n=e/i,a=t.integer&&i<10?ki.filter(e=>2.5!==e):ki,r=a.find(e=>e>=n-1e-9)??10;return bi(r*i)}const zi=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function Si(e){if(!(e>0&&Number.isFinite(e)))return 0;const t=yi(2-Math.floor(Math.log10(e)),0,12);let i=0;for(;i<t;){const t=e*Math.pow(10,i),n=Math.round(t);if(n>0&&Math.abs(t-n)<1e-6*t)break;i++}return i}const Ci=e=>yi(Math.round(e)||5,2,9);function Ti(e,t){const i=Ci(t.lines),n=i-1,a=vi(t.min)?t.min:void 0;let r=vi(t.max)?t.max:void 0;void 0===a||void 0===r||r>a||(r=void 0);const o=(e,t)=>{const a=Array.from({length:i},(i,n)=>{const a=bi(e+t*n);return Math.abs(a)<1e-9*Math.abs(t)?0:a});return{min:a[0],max:a[n],step:bi(t),ticks:a}};if(void 0!==a&&void 0!==r)return o(a,(r-a)/n);const s=e.filter(vi);let l=s.length?Math.min(...s):0,c=s.length?Math.max(...s):0;t.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==a&&(l=a),void 0!==r&&(c=r);const d=vi(t.minSpan)&&t.minSpan>0?t.minSpan:0,h=Math.max(d,c>l?0:1),p=c-l<h;if(p)if(void 0!==a||0===l)c=l+h;else if(void 0!==r||0===c)l=c-h;else{const e=(l+c)/2;l=e-h/2,c=e+h/2}const m=l,u=c,f=p?0:(c-l)*(vi(t.pad)?Math.max(0,t.pad):.04);void 0===r&&0!==c&&(c=c<0?Math.min(0,c+f):c+f),void 0===a&&0!==l&&(l=l>0?Math.max(0,l-f):l-f);const g=_i((u-m)/n,t),y=vi(t.decimals)?yi(Math.round(t.decimals),0,12):0,v=e=>void 0!==r?(m-e.min)/(e.max-e.min):(e.max-u)/(e.max-e.min),b=e=>o(void 0!==r?c-e*n:l,e),x=e=>{if(v(e)<=gi)return e;const i=Math.max(y,Si(e.step)),a=e=>Si(e.step)<=i&&!(void 0!==r?e.min<0&&m>=0:e.max>0&&u<=0);let o=e;const s=b(g);if(g<e.step&&v(s)>=-1e-9&&a(s)){if(v(s)<=gi)return s;o=s}const d=(c-l)/n,h=b(function(e,t,i){if(t)return Math.max(1,Math.ceil(e-1e-9));const n=Math.pow(10,Math.floor(Math.log10(e)));return zi.map(e=>bi(e*n)).find(t=>t>=e-1e-9*n&&Si(t)<=i)??bi(10*n)}(d,t.integer,i));if(h.step<o.step&&v(h)<=gi&&a(h))return h;const p=b(d);return t.integer||!a(p)?o:p};if(void 0!==r){const e=_i((c-l)/n,t);return x(l>=0&&c-e*n<0&&c>0?o(0,c/n):o(c-e*n,e))}if(void 0!==a){const e=_i((c-l)/n,t);return x(o(l,c<=0&&l+e*n>0&&l<0?-l/n:e))}const w=(e,t,i)=>{const a=Math.floor(bi(t/e));return(a+n)*e>=i-1e-9*Math.abs(e)?a:void 0},$=(e,a)=>{for(let r=0;r<40;r++){const r=(a?w(e,l,c):void 0)??w(e,m,u);if(void 0!==r){const t=Array.from({length:i},(t,i)=>bi((r+i)*e));return{min:t[0],max:t[n],step:e,ticks:t}}e=_i(1.000001*e,t)}},k=$(_i((c-l)/n,t),!0);if(k){const e=k.max-k.min;if(e-(u-m)<=gi*e)return k;const t=$(g,!1);return t&&t.step<k.step&&Si(t.step)<=Math.max(y,Si(k.step))?t:k}const _=_i((c-l)/4,t),z=[bi(Math.floor(bi(l/_))*_),bi(Math.ceil(bi(c/_))*_)];return{min:z[0],max:z[1],step:_,ticks:z}}function Mi(e,t=5.8){return e.length*t}const Ai=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,Ei=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Pi={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let Li;function Ni(e){if(/^[\x20-\x7e]*$/.test(e))return e.split("");if(void 0===Li){const e=Intl.Segmenter;Li=e?new e(void 0,{granularity:"grapheme"}):null}return Li?Array.from(Li.segment(e),e=>e.segment):[...e]}function Fi(e,t="reserve"){const i="typical"===t?1:0;let n=0;for(const t of Ni(String(e??""))){const e=1===t.length&&t.charCodeAt(0)<128,a=!e&&Ei.test(t)?"emoji":!e&&Ai.test(t)?"wide":"…"===t?"ellipsis":/^[0-9]/.test(t)?"digit":t.toLowerCase()!==t?/^[MW]/.test(t)?"capsWide":"caps":t.toUpperCase()!==t?/^[mw]/.test(t)?"lowerWide":"lower":"other";n+=Pi[a][i]}return n}const Ri=(e,t)=>`${e.toFixed(2)} ${t.toFixed(2)}`,Ii=e=>`M ${Ri(e.x,e.y)} L ${Ri(e.x,e.y)}`;function ji(e,t,i,n){return e?`${e} L ${Ri(i,n)} L ${Ri(t,n)} Z`:""}function Di(e,t,i,n,a="narrow"){const r=Math.max(0,t-e),o="interval"===a?Math.max(1,r-Math.min(2,.25*r)):yi(.9*r,2,14);return{x:e+Math.max(0,(r-o)/2),y:Math.min(i,n),width:o,height:Math.max(1,Math.abs(n-i))}}function Ui(e){let t,i;for(const n of e)vi(n.v)&&((!t||n.v<t.v)&&(t=n),(!i||n.v>i.v)&&(i=n));return{min:t,max:i}}function Oi(e,t){if(!e.length)return-1;let i=0;for(let n=1;n<e.length&&!(e[n].t>t);n++)i=n;return i}function qi(e,t){let i=-1,n=Number.POSITIVE_INFINITY;return e.forEach((e,a)=>{const r=Math.abs(e.t-t);r<n&&(n=r,i=a)}),i}function Hi(e,t){const{start:i,end:n,bucketMs:a}=t;if(!(n>i))return[];const r=Math.max(1,Math.min(t.maxBuckets??1440,Math.ceil((n-i)/a))),o=(n-i)/r,s=[...e].sort((e,t)=>e.t-t.t),l=[];let c=0,d=null;for(;c<s.length&&s[c].t<=i;)d=s[c++].v;for(let e=0;e<r;e++){const t=i+e*o,n=t+o;for(;c<s.length&&s[c].t<n;)d=s[c++].v;l.push({t:t,v:vi(d)?d:null})}return l}function Bi(e){return String(e).replace(/[^a-z0-9_-]/gi,"-")}function Wi(e,t,i){return`family-chart-${Bi(e)}-${Bi(t)}-${function(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return(t>>>0).toString(36)}(`${e}\0${t}`)}-${i}`}const Gi="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function Vi(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":Gi)}const Ki=`var(--family-chart-period-planned, color-mix(in srgb, ${Gi} 75%, transparent))`,Zi="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",Yi={planned:Ki,active:Zi,done:`var(--family-chart-period-done, color-mix(in srgb, ${Zi} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Ki} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Ji(e,t){return e.muted?"muted":t.tone&&t.tone in Yi?t.tone:"planned"}const Qi=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Xi(e){if("string"!=typeof e)return;const t=e.trim();if(!t||t.length>200||!Qi.test(t)||/url\s*\(/i.test(t))return;let i=0;for(const e of t)if("("===e)i++;else if(")"===e&&--i<0)return;return 0===i?t:void 0}function en(e="planned",t){return Xi(t)||Yi[e]||Yi.planned}function tn(e,t){const i=t.label||Ji({},t),n=e.muted?e.mutedLabel||`${i} (paused)`:i;return`${e.label??""} ${n}`.trim()}const nn=e=>"bar"===e.kind||"step"===e.curve;function an(e,t,i,n=1/0){const a=t.filter(e=>vi(e.v));if(nn(e)){const t=a[Oi(a,i)];return t&&i>=t.t&&i<t.t+e.intervalMs?t:void 0}const r=a[qi(a,i)],o=void 0!==e.maxGapMs||void 0!==e.intervalMs?(e.maxGapMs??e.intervalMs??1/0)/2:n;if(!r||Math.abs(r.t-i)>o)return;const s=Math.abs(r.t-i);return t.some(e=>!vi(e.v)&&Math.abs(e.t-i)<=s)?void 0:r}function rn(e){return t=>function(e,t,i={}){return Rt(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(e,t,{year:!1})}function on(e,t){const i=Math.max(120,Math.round(t.width)||0),n=xi(e.height),a=e.lanes??[],r=wi(e.height,a.length),o=Ci(e.lines??5),s=e.timeLabel??rn(e.hass);for(const t of e.series)if(nn(t)&&!((t.intervalMs??0)>0))throw new Error(`Chart "${e.id}": series "${t.id}" needs intervalMs for a ${"bar"===t.kind?"bar":"step"} series.`);const l=e.series.map(e=>({series:e,points:[...e.points].filter(e=>Number.isFinite(e.t)).sort((e,t)=>e.t-t.t)})),c=Math.min(...l.map(({points:e})=>e.length?e[0].t:1/0)),d=Math.max(...l.map(({series:e,points:t})=>t.length?t[t.length-1].t+(nn(e)?e.intervalMs??0:0):-1/0)),h=Math.max(0,...e.series.map(e=>e.maxGapMs??0))/2||18e5,p=e.domain??(d===c&&Number.isFinite(c)?{start:c-h,end:d+h}:{start:c,end:d}),m=l.map(({series:e,points:t})=>({series:e,points:t.filter(t=>((e,t)=>nn(e)?t.t<p.end&&t.t+e.intervalMs>p.start:t.t>=p.start&&t.t<=p.end)(e,t))})),u=e.axes.secondary,f=e=>!!u&&"secondary"===e.axis,g=e=>m.filter(({series:t})=>f(t)===e).flatMap(({points:e})=>e.map(e=>e.v).filter(vi)),y=g(!1),v=g(!0),b=!(p.end>p.start)||!y.length&&!v.length,x=Ti(y,{...e.axes.primary,lines:o}),w=u&&v.length?Ti(v,{...u,lines:o}):void 0,$=y.length>0||!w,k=$?x.ticks.map(t=>e.axes.primary.format(t,x)):[],_=w&&u?w.ticks.map(e=>u.format(e,w)):void 0,z=e=>Math.max(hi,function(e){return Math.max(0,...e.map(e=>Mi(e)))}(e)+12),S=a.map(e=>function(e){const t=Ni(String(e??""));return t.length>8?`${t.slice(0,7).join("")}…`:t.join("")}(e.label)),C=S.some(Boolean)?Math.max(hi,Math.max(...S.map(e=>Fi(e)))+12):0,T=Math.max($?z(k):di,C),M={left:_?z(_):di,right:i-(b?hi:T),top:li,bottom:n-ci},A=$i(p.end>p.start?[p.start,p.end]:[0,1],[M.left,Math.max(M.left+1,M.right)]),E=$i([x.min,x.max],[M.bottom,M.top]),P=w?$i([w.min,w.max],[M.bottom,M.top]):void 0,L={width:i,height:n,totalHeight:r,plot:M,x:A,y:{primary:E,secondary:P},xPercent:e=>A(e)/i*100};if(b)return{...L,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const N=!$&&w&&P?w.ticks.map(e=>P(e)):x.ticks.map(e=>E(e)),F={primary:$?x.ticks.map((e,t)=>({y:E(e),text:k[t]})):[],secondary:w&&P&&_?w.ticks.map((e,t)=>({y:P(e),text:_[t]})):void 0},R=function(e,t,i,n={}){const{start:a,end:r}=e;if(!(r>a))return Number.isFinite(a)?[a]:[];const o=r-a,s=n.charPx??5.8,l=n.gapPx??8,c=new Map,d=e=>{let t=c.get(e);return void 0===t&&(t=Mi(i(e),s),c.set(e,t)),t},h=[...n.stepsMs??ui].filter(e=>e>0).sort((e,t)=>e-t);for(const e of h){const i=Math.floor(o/e+1e-9)+1;if(i<2)continue;const n=e/o*t;if(n<l+s)continue;const c=Array.from({length:i},(t,i)=>a+i*e),h=c[i-1],p=Math.abs(r-h)<1,m=c.slice(1).every((e,t)=>(0===t?d(c[0]):d(c[t])/2)+(t+1===i-1&&p?d(e):d(e)/2)+l<=n),u=p||d(h)/2<=(r-h)/o*t+hi;if(m&&u)return c}return d(a)+d(r)+l<=t?[a,r]:[a]}(p,M.right-M.left,s,{stepsMs:e.tickStepsMs}),I=R.map((e,t)=>({t:e,x:A(e),text:s(e),anchor:0===t?"start":t===R.length-1&&Math.abs(p.end-e)<1?"end":"middle"})),j=e=>f(e)&&P?P:E,D=(e,t)=>yi(e(t),M.top,M.bottom),U=(e,t)=>Math.min(t.t+e.intervalMs,p.end),O=(e,t)=>nn(e)?A((Math.max(t.t,p.start)+U(e,t))/2):A(t.t);let q=!1;const H=[],B=m.map(({series:e,points:t})=>{const i=j(e),n=nn(e),a=function(e,t={}){const i=[];let n=[];const a=()=>{n.length&&i.push(n),n=[]};for(const i of e){if(!vi(i.v)){a();continue}const e=n[n.length-1];if(e){const n=i.t-e.t,r=void 0!==t.intervalMs&&Math.abs(n-t.intervalMs)>=6e4,o=void 0!==t.maxGapMs&&n>t.maxGapMs;(r||o)&&a()}n.push(i)}return a(),i}(t,{intervalMs:n?e.intervalMs:void 0,maxGapMs:e.maxGapMs});(a.length>1||t.some(e=>!vi(e.v)))&&(q=!0);const r=a.flat(),o={series:e,segments:[]},s=e=>A(Math.max(e.t,p.start));if("bar"===e.kind){const t=i(yi(0,i.domain[0],i.domain[1])),n=Vi(e);o.bars=r.map(a=>({...Di(s(a),A(U(e,a)),D(i,a.v),t,e.barFit),point:a,fill:e.colorAt?.(a)||n}))}else{const t=e.area??"secondary"!==e.emphasis;if(o.segments=a.map(a=>{const r=a.map(t=>({x:s(t),y:D(i,t.v),x1:n?A(U(e,t)):s(t)})),o=n?function(e){return e.map((e,t)=>`${t?"L":"M"} ${Ri(e.x,e.y)} L ${Ri(e.x1,e.y)}`).join(" ")}(r):"smooth"===e.curve?function(e){if(!e.length)return"";if(1===e.length)return Ii(e[0]);let t=`M ${Ri(e[0].x,e[0].y)}`;for(let i=0;i<e.length-1;i++){const n=e[i],a=e[i+1],r=e[i-1]||n,o=e[i+2]||a,s=n.x+(a.x-r.x)/6,l=n.y+(a.y-r.y)/6,c=a.x-(o.x-n.x)/6,d=a.y-(o.y-n.y)/6;t+=` C ${Ri(s,l)}, ${Ri(c,d)}, ${Ri(a.x,a.y)}`}return t}(r):function(e){return 1===e.length?Ii(e[0]):e.map((e,t)=>`${t?"L":"M"} ${Ri(e.x,e.y)}`).join(" ")}(r),l=n?r[r.length-1].x1:r[r.length-1].x;return t?{line:o,area:ji(o,r[0].x,l,M.bottom)}:{line:o}}),e.colorAt){const t=e.colorBlend??(n?"hard":"smooth"),i=Math.max(1,M.right-M.left),a=e=>yi((e-M.left)/i,0,1);o.stops=r.flatMap((i,o)=>{const l=e.colorAt?.(i);if("smooth"===t)return[{offset:a(A(i.t)),color:l}];const c=r[o+1],d=n?A(U(e,i)):c?A(c.t):s(i);return[{offset:a(s(i)),color:l},{offset:a(d),color:l}]})}}if(e.extremes){const{min:t,max:n}=Ui(r);if(t&&n&&t.v<n.v)for(const[a,r]of[[n,"H"],[t,"L"]]){const t=D(i,a.v),n="bar"===e.kind&&t>i(0);H.push({x:O(e,a),y:n?Math.min(t+9,M.bottom+9):Math.max(11,t-9),text:r})}}return o}),W=Math.max(0,M.right-M.left),G=a.map((e,t)=>{const a=n+6+t*pi,r={x:M.left,y:a+6,width:W,height:10},o=(e.periods??[]).flatMap(t=>{const i=Math.max(t.start,p.start),n=Math.min(t.end,p.end);if(!(n>i))return[];const a=Math.min(W,Math.max(3,A(n)-A(i)));return[{period:t,tone:Ji(e,t),x:yi(A(i),M.left,M.left+W-a),width:a}]}),s=e.marker?.t,l=M.right+12-2;return{lane:e,y:a,track:r,label:{x:l,y:a+11,text:S[t],room:Math.max(0,i-l)},periods:o,marker:vi(s)&&s>=p.start&&s<=p.end?{x:A(s)}:void 0}}),V=(e.bands??[]).flatMap(e=>{const t=Math.max(e.start,p.start),i=Math.min(e.end,p.end);if(!(i>t))return[];const n=A(t),a=Math.max(0,Math.min(A(i),M.left+W)-n);return[{band:e,x:n,width:a,label:!!e.label&&a>=Fi(e.label,"typical")+8?{x:n+4,y:M.top+8,text:e.label}:void 0}]}),K=[],Z=(e.markers??[]).map((e,t)=>({marker:e,order:t})).filter(({marker:e})=>vi(e.t)&&e.t>=p.start&&e.t<=p.end).sort((e,t)=>e.marker.t-t.marker.t||e.order-t.order).map(({marker:e,order:t})=>{const i=A(e.t);let n;if(e.label){const t=Fi(e.label),a=i-M.left<=M.right-i?"start":"end";for(const r of[a,"start"===a?"end":"start"]){const a="start"===r?i+4:i-4-t,o=a+t,s=K.every(([e,t])=>o+8<=e||a>=t+8);if(a>=M.left&&o<=M.right&&s){K.push([a,o]),n={x:"start"===r?a:o,y:li-7,text:e.label,anchor:r};break}}}return{order:t,entry:{marker:e,x:i,label:n}}}).sort((e,t)=>e.order-t.order).map(({entry:e})=>e),Y=m.find(({series:e,points:t})=>!f(e)&&t.some(e=>vi(e.v)))??m.find(({points:e})=>e.some(e=>vi(e.v))),J=Y?.series,Q=(Y?.points??[]).filter(e=>vi(e.v)),X=nn(J),ee=!vi(t.selectedT),te=t.now;let ie,ne,ae,re,oe,se,le,ce,de=1/0,he=!1;if(a.length){const e=Y?.points??[],i=ee?te:t.selectedT,n=J.intervalMs;if(X)le=function(e,t,i){const n=[],a=e=>{(!n.length||e>n[n.length-1])&&n.push(e)},r=(i.end-i.start)/t<=1500;let o=i.start;for(const i of e){if(r&&i.t>o)for(let e=Math.ceil((i.t-o)/t-1e-9);e>=1;e--)a(Math.max(o,i.t-e*t));a(i.t),o=Math.max(o,i.t+t)}if(r)for(let e=o;e<i.end;e+=t)a(e);return n}(Q,n,p),de=n/2;else{const e=function(e,t,i){const n=t.end-t.start,a=e.map(e=>e.t),r=a.slice(1).map((e,t)=>e-a[t]).filter(e=>e>0).sort((e,t)=>e-t),o=Math.max(1,n/1500,r.length?r[Math.floor(r.length/2)]:n/24),s=new Set(a),l=(e,t)=>{for(let i=e+o;i<t-o/2;i+=o)s.add(Math.round(i))};if(a.length){for(let e=a[0]-o;e>t.start+o/2;e-=o)s.add(Math.round(e));a.slice(1).forEach((e,t)=>{e-a[t]>1.5*o&&l(a[t],e)}),l(a[a.length-1],t.end)}else l(t.start,t.end);for(const e of[t.start,t.end,...i])Number.isFinite(e)&&e>=t.start&&e<=t.end&&s.add(e);return{steps:[...s].sort((e,t)=>e-t),spacing:o}}(Q,p,G.flatMap(({lane:e,periods:t})=>[...t.flatMap(({period:e})=>[Math.max(e.start,p.start),Math.min(e.end,p.end)]),...vi(e.marker?.t)?[e.marker?.t]:[]]));le=e.steps,de=e.spacing/2}const a=le.length-1,r=i<Math.min(p.start,le[0])||(X?i>=p.end:i>p.end);if(!ee&&r)ie=i<p.start?0:a,ne=i,ae=A(yi(i,p.start,p.end)),oe=se=i,ce={start:i,end:i},he=!0;else if(X){ie=i<le[0]?0:r?a:Oi(le.map(e=>({t:e})),i);const t=le[ie],o=Math.min(t+n,le[ie+1]??1/0,p.end),s=ee&&!r;ne=s?te:t,ae=A(s?te:(Math.max(t,p.start)+o)/2),oe=ne,se=t,ce=s?{start:te,end:te}:{start:t,end:o},re=an(J,e,oe)}else ie=qi(le.map(e=>({t:e})),yi(i,p.start,p.end)),ne=le[ie],ae=A(ne),oe=se=ne,ce={start:ne,end:ne},re=an(J,e,ne,de)}else{let e=!0;if(ee)if(te<p.start||te>p.end)ie=te<p.start?0:Q.length-1,ne=Q[ie].t,ae=O(J,Q[ie]);else if(X){ie=Oi(Q,te);const e=Q[ie],t=te>=e.t&&te<e.t+J.intervalMs;ne=t?te:e.t,ae=t?A(te):O(J,e)}else ie=qi(Q,te),ne=Q[ie].t,ae=A(ne);else{const i=t.selectedT;ie=X?Oi(Q,i):qi(Q,i),an(J,Y?.points??[],i)===Q[ie]?(ne=Q[ie].t,ae=O(J,Q[ie])):(e=!1,ne=i,ae=A(yi(i,p.start,p.end)))}re=e?Q[ie]:void 0,oe=ne,se=re?.t??ne}const pe=e=>{if(!ce||he)return;let t,i=0;for(const{period:n}of e){const e=ce.end>ce.start?Math.min(n.end,ce.end)-Math.max(n.start,ce.start):ce.start>=n.start&&ce.start<n.end?1:0;e>0&&e>=i&&(t=n,i=e)}return t},me={t:ne,x:ae,index:ie,followsNow:ee,values:m.map(({series:e,points:t})=>{let i;return i=e===J?re:an(e,t,nn(e)?oe:se,de),i?{series:e,point:i,y:D(j(e),i.v)}:{series:e}}),periods:G.map(({lane:e,periods:t})=>({lane:e,period:pe(t)})),...ce?{range:ce}:{}},ue=A(te),fe=!1!==e.nowMarker&&te>=p.start&&te<=p.end&&ue>=M.left&&ue<=M.right;return{...L,empty:!1,gridY:N,axisLabels:F,ticks:I,series:B,now:fe?{x:ue}:void 0,extremes:H,lanes:G,bands:V,markers:Z,selection:me,selectable:Q,selectableSeries:J,intervalSelection:X,hasGaps:q,...le?{steps:le}:{}}}const sn="No data";function ln(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return t.periods.flatMap(({lane:e,period:t})=>{const n=[];t&&n.push({laneId:e.id,kind:"period",tone:Ji(e,t),color:e.muted?void 0:t.color,text:tn(e,t)});const a=e.marker;return a?.label&&(i.end>i.start?a.t>=i.start&&a.t<i.end:a.t===i.start)&&n.push({laneId:e.id,kind:"marker",text:`${e.label} ${a.label}`.trim()}),n})}function cn(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return e.bands.flatMap(({band:e})=>e.label&&(e=>i.end>i.start?Math.min(e.end,i.end)>Math.max(e.start,i.start):i.start>=e.start&&i.start<e.end)(e)?[e.label]:[])}const dn="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",hn="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",pn="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function mn(e,t){const i=en(e,t);return"extra"===e?`repeating-linear-gradient(135deg, ${dn} 0 1px, transparent 1px 4px), ${i}`:"warning"===e?`repeating-linear-gradient(90deg, ${dn} 0 1.5px, transparent 1.5px 4px), ${i}`:i}class un{constructor(e,t={}){this.host=e,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=t.fallbackWidth??360,this.clockMs=t.clockMs??3e4,e.addController(this)}width(e){return this.widths.get(e)??this.fallbackWidth}setWidth(e,t){const i=Math.round(t);i>0&&this.widths.get(e)!==i&&(this.widths.set(e,i),this.host.requestUpdate())}selected(e){return this.previews.get(e)??this.selections.get(e)}select(e,t){(this.previews.delete(e)||this.selections.get(e)!==t)&&(void 0===t?this.selections.delete(e):this.selections.set(e,t),this.host.requestUpdate())}preview(e,t){this.previews.get(e)!==t&&(void 0===t?this.previews.delete(e):this.previews.set(e,t),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver(e=>{for(const t of e){const e=this.bodyIds.get(t.target);e&&this.setWidth(e,t.contentRect.width)}}),this.bodies.forEach(e=>this.observer?.observe(e)))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval(()=>this.host.requestUpdate(),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const e of this.bodies.values())for(const t of e.querySelectorAll("text.family-chart-lane-label")){const e=`${t.dataset.room}|${t.textContent}`;if(t.dataset.fit===e||"function"!=typeof t.getComputedTextLength)continue;t.dataset.fit=e,t.removeAttribute("textLength"),t.removeAttribute("lengthAdjust");const i=Number(t.dataset.room);i>0&&t.getComputedTextLength()>i&&(t.setAttribute("textLength",String(i)),t.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(e){let t=this.refs.get(e);return t||(t=t=>{const i=this.bodies.get(e);i!==t&&(i&&this.observer?.unobserve(i),t?(this.bodies.set(e,t),this.bodyIds.set(t,e),this.observer?.observe(t)):this.bodies.delete(e))},this.refs.set(e,t)),t}describe(e,t,i){const[n,a]=t.x.domain,r=`${t.selectable.length} points from ${i(n)} to ${i(a)}.`;if(!t.lanes.length&&!t.markers.length&&!t.bands.length)return r;const o=JSON.stringify([r,t.lanes.map(({lane:e,periods:t,marker:i})=>[e.label,e.muted,e.mutedLabel,i?[e.marker?.t,e.marker?.label]:0,t.map(({period:e})=>[e.start,e.end,e.label,e.tone])]),t.markers.map(({marker:e})=>[e.t,e.label]),t.bands.map(({band:e})=>[e.start,e.end,e.label])]),s=this.descriptions.get(e);if(s?.key===o)return s.text;const l=(e,t)=>`${i(Math.max(e,n))}–${i(Math.min(t,a))}`,c=[r,...t.lanes.map(({lane:e,periods:t,marker:n})=>{const a=t.map(({period:t})=>`${tn({...e,label:""},t)} ${l(t.start,t.end)}`);return n&&e.marker&&a.push(e.marker.label?`${e.marker.label} (${i(e.marker.t)})`:`marker at ${i(e.marker.t)}`),`${e.label}: ${a.join(", ")||"no periods"}.`}),...t.markers.flatMap(({marker:e})=>e.label?[`${e.label}: ${i(e.t)}.`]:[]),...t.bands.map(({band:e})=>`${e.label||"Shaded"}: ${l(e.start,e.end)}.`)].join(" ");return this.descriptions.set(e,{key:o,text:c}),c}render(e){const t=e.id,i=e.selectionGroup??t,n=e.timeLabel??rn(e.hass),a=e.now??Date.now(),r=on(e,{width:this.width(t),selectedT:this.selected(i),now:a}),[o,s]=r.x.domain;(r.now||!r.empty&&r.selection?.followsNow&&a>=o&&a<=s)&&(this.clockWanted=!0);const l=function(e,t={}){const i=e.selection;if(e.empty||!i)return K;const n=t.timeLabel??rn(t.hass);return W`<div class="family-chart-readout">
    <span>${n(i.t)}</span>
    ${[...i.values.map(({series:t,point:i})=>{if(!i){const i=e.steps?function(e){const{min:t,max:i}=Ui(e.points),n=[t,i].map(t=>t?e.format(t.v):"");return n[0].length>n[1].length?n[0]:n[1]}(t):"";return i?W`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${t.id} role="img" aria-label=${sn}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${i}</i></strong>`:W`<strong class="family-chart-no-value" data-series=${t.id} role="img" aria-label=${sn}>–</strong>`}const n=("secondary"===t.emphasis||"secondary"===t.axis)&&!t.colorAt?yn(t):void 0;return W`<strong data-series=${t.id} style=${n?`color:${n}`:K}>${t.format(i.v)}</strong>`}),...t.periods?ln(e).map(gn):[]]}
    ${t.extra??K}
  </div>`}(r,{timeLabel:n}),c=bn(e.series),d=e.lanes?.length?function(e){return W`<div class="family-chart-periods">${ln(e).map(gn)}</div>`}(r):K;return r.empty?{model:r,readout:l,legend:c,periods:d,svg:$n(r.totalHeight,{state:"empty",message:e.emptyMessage||"No data for this period"},this.bodyRef(t))}:{model:r,readout:l,legend:c,periods:d,svg:this.renderSvg(e,r,i,n)}}renderSvg(e,t,i,n){const{id:a}=e,{plot:r,width:o,height:s,totalHeight:l}=t,c=t.selection,{selectable:d,intervalSelection:h}=t,p=t.steps?t.steps.map(e=>({t:e})):d,m=function(e,t){const i=e.selection;if(!i)return"";const n=i.values.length>1;return[t(i.t),...i.values.map(({series:e,point:t})=>{const i=t?e.format(t.v):sn;return n?`${e.label} ${i}`:i}),...ln(e).map(e=>e.text),...cn(e)].join(" · ")}(t,n),u=(e,t)=>Wi(a,e.id,t),f=(e,n=!1)=>{const a=e.currentTarget.getBoundingClientRect();if(!a.width||!p.length)return;const s=(e.clientX-a.left)/a.width*o,l=t.x.invert(Math.min(r.right,Math.max(r.left,s))),c=h?Oi(p,l):qi(p,l);c<0||(n?this.preview(i,p[c].t):this.select(i,p[c].t))},g=e=>{this.dragging.delete(a);try{const t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)}catch{}},y=e=>{"Enter"!==e.key&&" "!==e.key||e.stopPropagation()},v=t.series.map(({series:e,stops:t,segments:i})=>i.some(e=>e.area)||t?G`
        ${t?G`<linearGradient id=${u(e,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${r.left} x2=${r.right} y1="0" y2="0">
              ${t.map(e=>G`<stop offset=${`${(100*e.offset).toFixed(2)}%`} stop-color=${e.color}></stop>`)}
            </linearGradient>`:K}
        ${i.some(e=>e.area)?G`<linearGradient id=${u(e,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${r.top} y2=${r.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${u(e,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${o} height=${s}>
              <rect x="0" y="0" width=${o} height=${s} fill=${`url(#${u(e,"area")})`}></rect>
            </mask>`:K}
      `:K),b=e=>Wi(a,String(e),"band"),x=(e,t)=>Wi(a,e,"warning"===t?"bars":"hatch"),w=[...t.bands.map(({band:e},t)=>{const i=Xi(e.color);return"tint"===e.pattern?K:G`<pattern id=${b(t)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${i?`stroke:${i}`:K}></line>
            </pattern>`}),...t.lanes.flatMap(({lane:e,periods:t})=>[t.some(e=>"extra"===e.tone)?G`<pattern id=${x(e.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:K,t.some(e=>"warning"===e.tone)?G`<pattern id=${x(e.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:K])],$=t.bands.map(({band:e,x:t,width:i,label:n},a)=>{const o="tint"===e.pattern,s=Xi(e.color);return G`<rect class="family-chart-band" data-pattern=${o?"tint":"hatched"}
          x=${t} y=${r.top} width=${i} height=${r.bottom-r.top}
          style=${o?s?`fill:${s}`:K:`fill:url(#${b(a)})`}></rect>
        ${n?G`<text class="family-chart-band-label" x=${n.x} y=${n.y}>${n.text}</text>`:K}`}),k=t.lanes.length?t.lanes[0].y:l,_=t.lanes.length?t.lanes[t.lanes.length-1].y+pi:l,z=(e,i,n)=>t.lanes.length?G`<line class=${e} data-part="lanes" x1=${i} x2=${i} y1=${k} y2=${_}
            style=${n??K}></line>`:K,S=e=>"family-chart-marker"+(e?" family-chart-marker-dash":""),C=e=>{const t=Xi(e);return t?`stroke:${t}`:void 0},T=t.markers.map(({marker:e,x:t,label:i})=>G`<line class=${S(e.dash)} x1=${t} x2=${t} y1=${i?1:r.top} y2=${r.bottom}
          style=${C(e.color)??K}></line>
        ${i?G`<text class=${"family-chart-marker-label"+("end"===i.anchor?" family-chart-marker-label-end":"")}
              x=${i.x} y=${i.y}>${i.text}</text>`:K}`),M=t.lanes.length?t.markers.map(({marker:e,x:t})=>z(S(e.dash),t,C(e.color))):[],A=t.lanes.map(({lane:e,y:t,track:i,label:n,periods:a,marker:r})=>G`<g class="family-chart-lane" data-lane=${e.id} ?data-muted=${!!e.muted}>
        <title>${e.label}</title>
        <rect class="family-chart-lane-track" x=${i.x} y=${i.y} width=${i.width} height=${i.height}
          rx=${i.height/2}></rect>
        ${a.map(({period:t,tone:n,x:a,width:r})=>{const o="active"===n?12:"done"===n?6:i.height,s=i.y-(o-i.height)/2,l=Math.min(o,r)/2,c="muted"===n?void 0:Xi(t.color);return G`<rect class="family-chart-period" data-tone=${n} x=${a} y=${s} width=${r}
              height=${o} rx=${l}
              style=${c?`fill:${c}`:K}></rect>
            ${(e=>"extra"===e||"warning"===e)(n)?G`<rect class="family-chart-period-hatch" data-pattern=${"warning"===n?"bars":"hatch"}
                  x=${a} y=${s} width=${r} height=${o} rx=${l}
                  style=${`fill:url(#${x(e.id,n)})`}></rect>`:K}`})}
        ${r?G`<line class="family-chart-lane-marker" x1=${r.x} x2=${r.x} y1=${t+2} y2=${t+pi-2}>${e.marker?.label?G`<title>${e.marker.label}</title>`:K}</line>`:K}
        <text class="family-chart-lane-label" x=${n.x} y=${n.y} data-room=${n.room.toFixed(1)}>${n.text}</text>
      </g>`),E=t.lanes.length?[t.now?z("family-chart-now",t.now.x):K,c?z("family-chart-cursor",c.x):K]:[],P=e.description??this.describe(a,t,n),L=new Set(c?.values.map(e=>e.point).filter(Boolean)),N=t.series.map(({series:e,segments:t,bars:i,stops:n})=>{if(i)return i.map(t=>G`<rect class=${"family-chart-bar"+(L.has(t.point)?" selected":"")}
            data-series=${e.id} x=${t.x} y=${t.y} width=${t.width} height=${t.height} rx="2.5"
            style=${`fill:${t.fill}`}></rect>`);const a="secondary"===e.emphasis?"secondary":"primary",r=((e,t)=>t?`url(#${u(e,"stroke")})`:Vi(e))(e,n);return G`
        ${t.map(t=>t.area?G`<path class="family-chart-area" data-series=${e.id} d=${t.area}
                mask=${`url(#${u(e,"fade")})`}
                style=${`fill:${e.areaColor||r}`}></path>`:K)}
        ${"primary"===a?t.map(e=>G`<path class="family-chart-shadow" d=${e.line}></path>`):K}
        ${t.map(t=>G`<path class="family-chart-line" data-series=${e.id} data-emphasis=${a}
            d=${t.line} style=${`stroke:${r}`}></path>`)}
      `}),F=t.series.find(({series:e})=>"secondary"===e.axis)?.series,R=e.axes.secondary?.color??(F?yn(F):void 0);return W`<div class="family-chart-body" ${Ze(this.bodyRef(a))}>
      <svg
        class="family-chart"
        data-chart-id=${a}
        viewBox=${`0 0 ${o} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${e.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,p.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&e.valueText?e.valueText(c):m}
        @keydown=${e=>{if(y(e),!c)return;const t=function(e,t,i){if("Escape"===e)return"now";if(i<=0)return;const n=Math.max(1,Math.round(i/8)),a=yi(t,0,i-1);let r;switch(e){case"ArrowLeft":case"ArrowDown":r=a-1;break;case"ArrowRight":case"ArrowUp":r=a+1;break;case"PageDown":r=a-n;break;case"PageUp":r=a+n;break;case"Home":r=0;break;case"End":r=i-1;break;default:return}return yi(r,0,i-1)}(e.key,c.index,p.length);void 0!==t&&("now"===t&&c.followsNow||(e.preventDefault(),this.select(i,"now"===t?void 0:p[t].t)))}}
        @keyup=${y}
        @pointerdown=${e=>{e.stopPropagation(),this.dragging.add(a);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}"touch"!==e.pointerType&&e.preventDefault(),f(e)}}
        @pointermove=${t=>{const i=this.dragging.has(a);("mouse"===t.pointerType&&"press"!==e.selectOn||i)&&("touch"!==t.pointerType&&t.preventDefault(),f(t,!i))}}
        @pointerup=${g}
        @pointercancel=${g}
        @pointerleave=${e=>{g(e),"mouse"===e.pointerType&&this.preview(i,void 0)}}
        @click=${e=>e.stopPropagation()}
      >
        <title>${m}</title>
        <desc>${P}</desc>
        <defs>${[...v,...w]}</defs>
        ${[...$,...t.gridY.map(e=>G`<line class="family-chart-grid" x1=${r.left} x2=${r.right} y1=${e} y2=${e}></line>`)]}
        ${t.ticks.map(e=>G`<line class="family-chart-time-line" x1=${e.x} x2=${e.x} y1=${r.top} y2=${r.bottom}></line>`)}
        ${[...N,...T,...A,...M,...E]}
        ${t.now?G`<line class="family-chart-now" x1=${t.now.x} x2=${t.now.x} y1=${r.top} y2=${r.bottom}></line>`:K}
        ${t.extremes.map(e=>G`<text class="family-chart-extreme" x=${e.x} y=${e.y}>${e.text}</text>`)}
        ${c?G`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${r.top} y2=${r.bottom}></line>
            ${c.values.map(e=>void 0===e.y?K:G`<g class="family-chart-dot" data-series=${e.series.id} transform=${`translate(${c.x.toFixed(2)} ${e.y.toFixed(2)})`}>
                    <circle class="family-chart-dot-halo" r="8.5"></circle>
                    <circle class="family-chart-dot-ring" r="7"></circle>
                    <circle class="family-chart-dot-core" r="3.5"></circle>
                  </g>`)}`:K}
        ${t.axisLabels.primary.map(t=>G`<text class="family-chart-axis" x=${o-2} y=${t.y}
            style=${e.axes.primary.color?`fill:${e.axes.primary.color}`:K}>${t.text}</text>`)}
        ${(t.axisLabels.secondary??[]).map(e=>G`<text class="family-chart-axis family-chart-axis-left" x="2" y=${e.y}
            style=${R?`fill:${R}`:K}>${e.text}</text>`)}
        ${t.ticks.map(e=>G`<text class=${"family-chart-time"+("start"===e.anchor?" family-chart-time-start":"end"===e.anchor?" family-chart-time-end":"")}
            x=${e.x} y=${s-6}>${e.text}</text>`)}
      </svg>
    </div>`}}function fn(e){const t=null!=e.title&&e.title!==K&&""!==e.title,i=null!=e.readout&&e.readout!==K;return W`<div class="family-chart-frame ${e.className||""}">
    ${t||i?W`<div class="family-chart-head">
          ${t?W`<div class="family-chart-title">${e.title}</div>`:K}
          ${i?e.readout:K}
        </div>`:K}
    ${e.legend??K}
    ${e.above??K}
    ${null==e.below||e.below===K?e.body:[e.body,e.below]}
  </div>`}function gn(e){return W`<span class="family-chart-readout-period" data-lane=${e.laneId} data-kind=${e.kind} data-tone=${e.tone??K}><i
    class=${"marker"===e.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===e.kind?K:`background:${mn(e.tone,e.color)}`}></i>${e.text}</span>`}function yn(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, var(--secondary-text-color))":Vi(e))}const vn=6;function bn(e,t={}){return W`<div class="family-chart-legend">
    ${[...e.map(e=>W`<span data-series=${e.id}><i style=${`background:${t.swatches?.[e.id]||function(e){if(!e.colorAt)return Vi(e);const t=[],i=e.points.filter(e=>"number"==typeof e.v&&Number.isFinite(e.v));for(const n of i.sort((e,t)=>e.v-t.v)){const i=e.colorAt(n);i&&!t.includes(i)&&t.push(i)}return t.length<2?t[0]||Vi(e):`linear-gradient(90deg, ${(t.length<=vn?t:Array.from({length:vn},(e,i)=>t[Math.round(i*(t.length-1)/(vn-1))])).join(", ")})`}(e)}`}></i>${e.label}</span>`),...(t.periods??[]).map(e=>W`<span data-period=${e.tone}><i class="family-chart-period-swatch"
          style=${`background:${mn(e.tone,e.color)}`}></i>${e.label}</span>`),...(t.bands??[]).map(e=>W`<span data-band=${"tint"===e.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(e="hatched",t){const i=Xi(t)||hn;return"tint"===e?`color-mix(in srgb, ${i} 55%, transparent)`:`repeating-linear-gradient(135deg, ${i} 0 1.5px, transparent 1.5px 4px)`}(e.pattern,e.color)}`}></i>${e.label}</span>`)]}
    ${t.gapNote&&!1!==t.show?W`<span class="family-chart-gap-note">${t.gapNote}</span>`:K}
  </div>`}function xn(e){return W`<div
    class="family-chart-skeleton"
    role="status"
    aria-label=${e.label}
    style=${`height:${wi(e.height,e.lanes)}px`}
  ></div>`}function wn(e){const{height:t,lanes:i,...n}=e;return $n(wi(t,i),n)}function $n(e,t,i){return W`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${e}px`}
    ${i?Ze(i):K}
  >
    ${ht(t)}
  </div>`}const kn=s`
  .family-chart-frame {
    position: relative;
    display: grid;
    gap: 5px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 7px 8px 6px;
    border-radius: var(--family-chart-radius, var(--tile-border-radius, 12px));
    background: var(
      --family-chart-background,
      var(--family-tile, color-mix(in srgb, var(--card-background-color, #fff) 91%, var(--primary-text-color, #212121)))
    );
    color: var(--secondary-text-color);
    overflow: hidden;
  }
  /* On a narrow card the readout moves to its own row instead of squeezing the title. */
  .family-chart-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 4px 8px;
    min-width: 0;
    min-height: 18px;
  }
  /* The title may hold a launcher button: it wraps rather than truncating, and nothing
     clips a focus ring. */
  .family-chart-title {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
  }
  .family-chart-readout {
    flex: 0 1 auto;
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-end;
    gap: 4px 8px;
    max-width: 100%;
    min-width: 0;
    margin-inline-start: auto;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    text-align: right;
  }
  .family-chart-readout span {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
  }
  .family-chart-readout strong {
    flex-shrink: 0;
    color: var(--primary-text-color);
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .family-chart-readout .family-chart-no-value {
    color: var(--secondary-text-color);
  }
  .family-chart-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.4;
  }
  .family-chart-legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .family-chart-legend i {
    display: inline-block;
    width: 14px;
    height: 3px;
    border-radius: 999px;
  }
  .family-chart-legend i.family-chart-period-swatch,
  .family-chart-legend i.family-chart-band-swatch,
  .family-chart-readout-period .family-chart-period-swatch {
    flex: none;
    display: inline-block;
    box-sizing: border-box;
    width: 12px;
    height: 8px;
    border-radius: 4px;
    border: 1px solid ${o(pn)};
  }
  /* A done period is slimmer than the others, in the lanes and in its swatch. */
  .family-chart-legend [data-period="done"] i.family-chart-period-swatch,
  .family-chart-readout-period[data-tone="done"] .family-chart-period-swatch {
    height: 5px;
    border-radius: 2.5px;
  }
  .family-chart-legend i.family-chart-band-swatch {
    border-radius: 2px;
    border-color: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
  }
  .family-chart-readout-period .family-chart-lane-marker-swatch {
    flex: none;
    display: inline-block;
    width: 2px;
    height: 10px;
    border-radius: 1px;
    background: var(--family-chart-lane-marker, var(--primary-text-color));
  }
  /* Swatches carry the meaning of a tone: keep their paint in forced colours and in print. */
  .family-chart-legend i,
  .family-chart-period-swatch,
  .family-chart-band-swatch,
  .family-chart-lane-marker-swatch {
    forced-color-adjust: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .family-chart-readout .family-chart-readout-period {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  /* A missing value that keeps the width of a value (charts with lanes): the hidden text under
     the dash sizes it, and the dash comes first so the baseline is its own. */
  .family-chart-readout .family-chart-no-value-sized {
    display: inline-grid;
    justify-items: end;
  }
  .family-chart-value-sizer {
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-style: normal;
  }
  .family-chart-no-value-sized b {
    font-weight: inherit;
  }
  /* The period line under a chart with lanes: always one line of the same height, so the
     frame does not move while the selection passes over periods. */
  .family-chart-periods {
    box-sizing: border-box;
    height: 18px;
    min-width: 0;
    overflow: hidden;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .family-chart-periods .family-chart-readout-period + .family-chart-readout-period::before {
    content: "·";
    margin: 0 6px;
  }
  .family-chart-periods .family-chart-period-swatch,
  .family-chart-periods .family-chart-lane-marker-swatch {
    margin-inline-end: 5px;
    vertical-align: -0.5px;
  }
  .family-chart-periods .family-chart-lane-marker-swatch {
    vertical-align: -1.5px;
  }
  .family-chart-legend .family-chart-gap-note {
    margin-inline-start: auto;
    opacity: 0.75;
  }
  .family-chart-body {
    position: relative;
    width: 100%;
    min-width: 0;
  }
  .family-chart-empty {
    display: grid;
    align-content: center;
  }
  .family-chart {
    display: block;
    width: 100%;
    height: auto;
    min-width: 0;
    /* Marks are pinned inside the plot by the layout; this only lets the selection dot's
       halo pass the 8px edge margin. */
    overflow: visible;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) {
    .family-chart {
      cursor: pointer;
    }
  }
  .family-chart:focus {
    outline: none;
  }
  .family-chart:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
    border-radius: 8px;
  }
  .family-chart text {
    fill: var(--family-chart-text, var(--secondary-text-color));
    font-family: var(--family-font);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .family-chart .family-chart-axis {
    text-anchor: end;
  }
  .family-chart .family-chart-axis-left {
    text-anchor: start;
  }
  .family-chart .family-chart-time-start {
    text-anchor: start;
  }
  .family-chart .family-chart-time-end {
    text-anchor: end;
  }
  .family-chart .family-chart-extreme {
    fill: var(--primary-text-color);
    font-weight: 700;
  }
  .family-chart-grid,
  .family-chart-time-line {
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-time-line {
    stroke-dasharray: 3 3;
  }
  .family-chart-area {
    stroke: none;
  }
  .family-chart-shadow,
  .family-chart-line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-shadow {
    stroke: var(--family-chart-shadow, rgba(0, 0, 0, 0.24));
    stroke-width: 7;
  }
  .family-chart-line {
    stroke-width: 4;
  }
  .family-chart-line[data-emphasis="secondary"] {
    stroke-width: 2;
    opacity: 0.9;
  }
  .family-chart-bar {
    opacity: 0.95;
    transition: opacity 120ms ease;
  }
  .family-chart-bar.selected {
    opacity: 1;
    stroke: color-mix(in srgb, var(--primary-text-color) 72%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-now {
    stroke: var(--family-chart-now, var(--family-active, var(--primary-color)));
    stroke-width: 1.5;
    opacity: 0.62;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-cursor {
    stroke: color-mix(in srgb, var(--primary-text-color) 36%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Bands: time ranges without data yet. Hatched by default so they do not read as a value. */
  .family-chart-band {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-band[data-pattern="tint"] {
    fill: ${o(hn)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${o(hn)};
    stroke-width: 1.5;
  }
  .family-chart .family-chart-band-label,
  .family-chart .family-chart-lane-label,
  .family-chart .family-chart-marker-label {
    text-anchor: start;
  }
  .family-chart .family-chart-marker-label-end {
    text-anchor: end;
  }
  .family-chart-marker {
    stroke: ${o("var(--family-chart-marker, color-mix(in srgb, var(--primary-text-color) 55%, transparent))")};
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-marker-dash {
    stroke-dasharray: 3 3;
  }
  /* Lanes: rows of periods under the plot, flat fills on a quiet outlined track. */
  .family-chart-lane-track {
    fill: none;
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Text anchors are laid out left to right, also inside a right-to-left document. */
  svg.family-chart {
    direction: ltr;
  }
  /* Every period has an outline that holds 3:1 against the chart background in light and dark
     themes, so a pale tone is still a visible shape. */
  .family-chart-period {
    fill: ${o(en("planned"))};
    stroke: ${o(pn)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${o(en("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${o(en("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${o(en("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${o(en("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${o(en("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${o(dn)};
    stroke-width: 1;
  }
  .family-chart-period-bars-line {
    stroke-width: 1.5;
  }
  .family-chart-lane-marker {
    stroke: var(--family-chart-lane-marker, var(--primary-text-color));
    stroke-width: 2;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-lane[data-muted] .family-chart-lane-label,
  .family-chart-lane[data-muted] .family-chart-lane-marker {
    opacity: 0.6;
  }
  @keyframes family-chart-period-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
  }
  .family-chart-dot {
    pointer-events: none;
  }
  .family-chart-dot-halo {
    fill: none;
    stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
    stroke-width: 2;
  }
  .family-chart-dot-ring {
    fill: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 60%, transparent);
    stroke: color-mix(in srgb, var(--primary-text-color) 54%, transparent);
    stroke-width: 1;
  }
  .family-chart-dot-core {
    fill: var(--primary-text-color);
    stroke: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 40%, transparent);
    stroke-width: 1;
  }
  .family-chart-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      100deg,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 30%,
      color-mix(in srgb, var(--primary-text-color) 8%, transparent) 50%,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 70%
    );
    background-size: 200% 100%;
    animation: family-chart-shimmer 1.6s ease-in-out infinite;
  }
  @keyframes family-chart-shimmer {
    0% {
      background-position: 130% 0;
    }
    100% {
      background-position: -30% 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-chart-bar {
      transition: none;
    }
    .family-chart-period[data-tone="active"] {
      animation: none;
    }
    .family-chart-skeleton {
      animation: none;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
`;function _n(e){const t=(e&&"object"==typeof e&&"message"in e?String(e.message||""):"").replace(/^Validation error: /,"").trim();return t?"Unauthorized"===t?"Your Home Assistant user may not do this.":/[.!?…]$/.test(t)?t:`${t}.`:"The request could not be completed."}const zn=["printer","light","purifier"];let Sn=class extends de{constructor(){super(...arguments),this.configured=!1,this.pending={},this.errors={},this.flow=new Ye(this,{onClose:()=>{this.confirmationEntity=void 0}}),this.confirmPowerOff=()=>{this.flow.active&&this.confirmationEntity&&this.confirmationEntity===this.entityId("printer")&&"on"===this.switchState("printer")&&!this.pending.printer&&(this.flow.forceClose(),this.send("printer","off"))}}willUpdate(e){this.configured=zn.some(e=>!!this.entityId(e));for(const t of zn){const i="printer"===t?"printerPowerEntity":"light"===t?"lightEntity":"airPurifierEntity";e.has(i)&&(this.clearRequest(t),this.errors={...this.errors,[t]:void 0},"printer"===t&&this.flow.forceClose(!1)),this.finishReportedRequest(t)}this.flow.active&&"off"===this.switchState("printer")&&this.flow.forceClose()}disconnectedCallback(){super.disconnectedCallback();for(const e of zn)this.clearRequest(e);this.confirmationEntity=void 0}entityId(e){const t="printer"===e?this.printerPowerEntity:"light"===e?this.lightEntity:this.airPurifierEntity;return t&&("light"===e?/^light\.[a-z0-9_]+$/:/^switch\.[a-z0-9_]+$/).test(t)?t:void 0}switchState(e){const t=this.entityId(e),i=t?this.hass?.states[t]?.state:void 0;return"on"===i||"off"===i?i:"unavailable"}label(e){return"printer"===e?"Printer power":"light"===e?"Chamber light":"Air purifier"}shortLabel(e){return"printer"===e?"Power":"light"===e?"Light":"Purifier"}clearRequest(e){const t=this.pending[e];t&&(t.timer&&clearTimeout(t.timer),this.pending={...this.pending,[e]:void 0})}finishReportedRequest(e){const t=this.pending[e];t?.acknowledged&&this.entityId(e)===t.entityId&&this.switchState(e)===t.target&&this.clearRequest(e)}toggle(e,t){if(this.pending[e]||!this.isConnected)return;const i=this.switchState(e);if("unavailable"!==i){if(this.errors={...this.errors,[e]:void 0},"printer"===e&&"on"===i)return this.confirmationEntity=this.entityId(e),void this.flow.open("power-off",t);this.send(e,"on"===i?"off":"on")}}async send(e,t){const i=this.entityId(e),n=this.switchState(e);if(!this.isConnected||!this.hass||!i||this.pending[e]||"unavailable"===n||n===t)return;const a={entityId:i,target:t,acknowledged:!1};this.pending={...this.pending,[e]:a},this.errors={...this.errors,[e]:void 0},a.timer=setTimeout(()=>{this.pending[e]===a&&(this.clearRequest(e),this.switchState(e)!==t&&(this.errors={...this.errors,[e]:`${this.label(e)}: Home Assistant has not confirmed the change. Check the switch before trying again.`}))},15e3);try{if(await this.hass.callService("light"===e?"light":"switch","on"===t?"turn_on":"turn_off",{entity_id:i}),!this.isConnected||this.pending[e]!==a)return;a.acknowledged=!0,this.finishReportedRequest(e),this.requestUpdate()}catch(t){if(!this.isConnected||this.pending[e]!==a)return;this.clearRequest(e),this.errors={...this.errors,[e]:`${this.label(e)}: ${_n(t)}`}}}renderControl(e){if(!this.entityId(e))return K;if("purifier"===e&&this.entityId(e)===this.entityId("printer"))return K;const t=this.switchState(e),i=this.pending[e],n="unavailable"===t,a=this.label(e),r="on"===t,o=n?"Unavailable":r?"On":"Off",s="printer"===e&&r&&this.powerReading?`, ${this.powerReading}`:"",l=n?`${a}: unavailable`:`${a}: ${o.toLowerCase()}${s}. Turn ${r?"off":"on"}${"printer"===e&&r?"; confirmation required":""}`;return W`<div class="family-tile-wrap">${Mt(Ct(St.on,"static",r))}<button
      class=${("family-device-face accessory "+(r?"on":"")).trim()}
      type="button"
      data-accessory=${e}
      role=${n?"button":"switch"}
      aria-checked=${n?K:String(r)}
      aria-label=${l}
      aria-busy=${String(!!i)}
      title=${l}
      ?disabled=${n||!!i}
      @click=${t=>this.toggle(e,t.currentTarget)}
    >
      ${It({name:this.shortLabel(e),icon:"printer"===e?"mdi:power":"light"===e?"mdi:lightbulb-outline":"mdi:air-filter",on:r,state:i?"Updating…":"printer"===e&&r?this.powerReading:void 0,pending:!!i,unavailable:n})}
    </button><span class="family-visually-hidden" aria-live="polite">${a}: ${o}${i?", updating":""}</span></div>`}render(){if(!zn.some(e=>this.entityId(e)))return K;const e=["printing","preparing","paused"].includes(this.printerStatus||"");return W`
      <div class="family-tile-grid">${zn.map(e=>this.renderControl(e))}</div>
      <div class="errors">${zn.map(e=>this.errors[e]?dt({message:this.errors[e],tone:"error",action:{label:"Dismiss",onClick:()=>{this.errors={...this.errors,[e]:void 0}}}}):K)}</div>
      ${Je(this.flow,{title:"Turn off printer?",footerLayout:"equal",ariaDescribedBy:"power-off-description",content:W`<p id="power-off-description">This cuts power to the printer.${e?" A job is in progress or paused and will be interrupted.":" Make sure printing and cooling have finished."}</p>
          ${"unavailable"===this.switchState("printer")?W`<p>Printer power is unavailable. Wait for it to reconnect.</p>`:K}`,footer:W`${lt({label:"Cancel",onClick:this.flow.close,initialFocus:!0})}
          ${lt({label:"Turn off printer",icon:"mdi:power",emphasis:"destructive",disabled:"on"!==this.switchState("printer")||!!this.pending.printer,onClick:this.confirmPowerOff})}`})}
    `}};Sn.styles=[xe,mt,$e,Tt,Bt,s`
    :host { display: block; color: var(--primary-text-color); }
    :host([hidden]), :host(:not([configured])) { display: none; }
    .errors { display: grid; gap: 8px; }
    .errors:not(:empty) { margin-top: 8px; }
    .family-notice { margin: 0; }
    .family-dialog-body p { margin: 0; font-size: 14px; line-height: 1.5; }
    .family-dialog-body p + p { margin-top: 12px; }
  `],e([fe({attribute:!1})],Sn.prototype,"hass",void 0),e([fe({attribute:!1})],Sn.prototype,"printerPowerEntity",void 0),e([fe({attribute:!1})],Sn.prototype,"airPurifierEntity",void 0),e([fe({attribute:!1})],Sn.prototype,"lightEntity",void 0),e([fe({attribute:!1})],Sn.prototype,"powerReading",void 0),e([fe({attribute:!1})],Sn.prototype,"printerStatus",void 0),e([fe({type:Boolean,reflect:!0})],Sn.prototype,"configured",void 0),e([ge()],Sn.prototype,"pending",void 0),e([ge()],Sn.prototype,"errors",void 0),Sn=e([pe("printer-accessory-controls")],Sn);const Cn="bambu_control",Tn=new Map;const Mn=e=>"string"==typeof e?e.trim():"",An=e=>{const t="number"==typeof e?e:"string"==typeof e&&e?Number(e):NaN;return Number.isFinite(t)?t:null},En=e=>!!e&&"unavailable"!==e.state&&"unknown"!==e.state;function Pn(e){const t=En(e)?e.attributes:{};return{state:En(e)?e.state:"idle",id:Mn(t.start_id),path:Mn(t.path),plate:An(t.plate),title:Mn(t.title),taskName:Mn(t.task_name),progress:An(t.progress),code:Mn(t.code),message:Mn(t.message),changedAt:Date.parse(Mn(t.changed_at))||null}}function Ln(e){if(!En(e)||"none"===e.state)return null;const{actions:t}=e.attributes;return{code:e.state,message:Mn(e.attributes.message),answers:(Array.isArray(t)?t:[]).filter(e=>e?.action in On).map(e=>({action:e.action,atPrinter:!1!==e.at_printer}))}}function Nn(e,t,i){if(!t?.entities||!i)return null;const n=function({entities:e},t){const i=Tn.get(t);if(i&&i.entities===e)return i.ids;const n={};for(const[i,a]of Object.entries(e??{}))a.platform===Cn&&a.device_id===t&&a.translation_key&&(n[a.translation_key]=i);return Tn.set(t,{entities:e,ids:n}),n}(t,i),a=n.control?e[n.control]:void 0;if(!a)return null;const{attributes:r}=a,o=r.limits??{};return{deviceId:i,state:En(a)?a.state:"unavailable",supports:Array.isArray(r.supports)?r.supports.map(String):[],limits:{nozzle:o.nozzle??0,bed:o.bed??0,chamber:o.chamber??0},nozzles:r.nozzles??{},start:Pn(e[n.print_start??""]),error:Ln(e[n.printer_error??""]),blocked:Array.isArray(r.blocked)?r.blocked.map(String):[]}}const Fn=(e,t)=>!!e?.helper?.supports.includes(t),Rn=(e,t)=>"ready"===e?.helper?.state&&Fn(e,t),In={starting:"Bambu Control is still starting. Wait a moment.",offline:"The printer is offline.",signing_required:"Turn on Developer LAN mode on the printer.",untested_version:"Bambu Control does not know this version of the Bambu Lab integration yet, so it sends nothing. Update Bambu Control.",unavailable_integration:"The Bambu Lab integration is not running in Home Assistant.",unavailable:"Bambu Control is not running in Home Assistant."};function jn(e){return"ready"===e.state?null:In[e.state]??"Bambu Control is not ready."}async function Dn(e,t){try{if(!e.callWS)throw new Error(In.unavailable);return await e.callWS(t)}catch(e){if("unknown_command"===e?.code)throw new Error(In.unavailable);throw new Error(_n(e))}}function Un(e,t){const{feature:i,service:n,data:a,allowed:r,...o}=t,s=e.helper?.deviceId;return s&&Fn(e,i)?{timeoutMs:6e4,...o,domain:Cn,service:n,data:{device_id:s,...a},allowed:e=>e.helper?.deviceId===s&&Rn(e,i)&&(r?.(e)??!0)}:null}const On={resume:"Resume",ignore:"Ignore and continue",retry:"Try again",done:"Filament came out",dismiss:"Clear message"},qn={ignore:"The print goes on although this is not solved.",resume:"The print goes on from where it stopped.",retry:"The printer tries the failed step again. It can move and heat up."};function Hn(e,{action:t,atPrinter:i}){const n=e.message||`The printer reports error ${e.code}.`;if(i)return{title:"Has someone checked the printer?",body:`${n} Answer only when someone has looked at the printer and it is safe to go on.`};const a=qn[t];return a?{title:`${On[t]}?`,body:`${n} ${a}`}:null}const Bn=e=>"checking"===e?.state||"uploading"===e?.state||"starting"===e?.state,Wn=e=>"checking"===e?.state||"uploading"===e?.state;const Gn=36e5,Vn=new Set(["unavailable","unknown","none","null",""]);function Kn(e){return null==e||Vn.has(String(e).trim().toLowerCase())}function Zn(e){if("string"!=typeof e||!e.trim())return null;const t=Date.parse(e);return Number.isFinite(t)?t:null}function Yn(e){if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e)return null;const t=e.trim();if(!t||Vn.has(t.toLowerCase()))return null;const i=Number(t);return Number.isFinite(i)?i:null}function Jn(e){return e?Yn(e.state):null}function Qn(e){return!!e&&!Kn(e.state)}function Xn(e){return String(e?.attributes.unit_of_measurement??"")}function ea(e){const t=Qn(e)?Jn(e):null;return null===t?null:t<=(/F$/.test(Xn(e))?32:0)?0:t}function ta(e){return 0===ea(e)?"heating off":e?"target unavailable":""}function ia(e,t){const i=Yn(e);if(null===i)return null;const n=t.toLowerCase();return"kw"===n||n.includes("kilowatt")?1e3*i:"mw"===n||n.includes("milliwatt")?i/1e3:i}function na(e,t){const i=Yn(e);if(null===i)return null;const n=t.toLowerCase();return"wh"===n||n.includes("watt-hour")||n.includes("watt hour")?i/1e3:"mwh"===n||n.includes("megawatt")?1e3*i:i}function aa(e,t){const i=Yn(e);if(null===i)return null;const n=t.toLowerCase();return n.includes("/mwh")||n.includes("per mwh")?i/1e3:n.includes("c/kwh")||n.includes("cent/kwh")||n.includes("¢/kwh")?i/100:i}function ra(e,t){const i=Yn(e);return null===i?null:"ma"===t.toLowerCase()?i/1e3:i}function oa(e){return e?ia(e.state,Xn(e)):null}function sa(e){return e?aa(e.state,Xn(e)):null}function la(e){return e?ra(e.state,Xn(e)):null}const ca={running:"printing",printing:"printing",print:"printing",prepare:"preparing",preparing:"preparing",slicing:"preparing",init:"preparing",initializing:"preparing",pause:"paused",paused:"paused",finish:"finished",finished:"finished",completed:"finished",complete:"finished",success:"finished",failed:"failed",failure:"failed",error:"failed",idle:"idle",ready:"idle",standby:"idle",offline:"offline",disconnected:"offline",unavailable:"unavailable",unknown:"unknown"};function da(e){const t=String(e??"").trim().toLowerCase();return ca[t]??"unknown"}function ha(e){return"printing"===e||"preparing"===e||"paused"===e}function pa(e){return"idle"===e||"finished"===e||"failed"===e}function ma(e){const t=da(e?.printer.state);return"off"===e?.online?.state&&"unavailable"!==t?"offline":t}function ua(e){return"printing"===e||"preparing"===e}const fa=e=>!!e&&/auto_cali_for_user/i.test(e);function ga(e){const t=[e.printer,e.progress,e.nozzle,e.bed,e.chamber,e.power].map(e=>Zn(e?.last_updated)).filter(e=>null!==e);return t.length?Math.max(...t):null}function ya(e){switch(e){case"printing":return"Printing";case"preparing":return"Preparing";case"paused":return"Paused";case"finished":return"Finished";case"failed":return"Stopped";case"idle":return"Idle";case"offline":return"Offline";case"unavailable":return"Unavailable";default:return"Unknown"}}function va(e){if(!e||Kn(e))return"—";const t=e.replace(/_/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):"—"}function ba(e){return e.length?1===e.length?`background-color:${e[0]}`:`background-image:linear-gradient(135deg,${e.join(",")})`:""}function xa(e){const t=$a(e);if(!t)return"";const[i,n,a]=[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),r=Math.max(i,n,a),o=Math.min(i,n,a),s=(r+o)/2,l=r-o;if(s<.17)return"black";if(s>.93)return"white";if(l<.1)return s>.8?"light gray":"gray";const c=60*(r===i?((n-a)/l+6)%6:r===n?(a-i)/l+2:(i-n)/l+4);return c<45&&s>.75?"beige":c<45&&s<.42&&c>=12?"brown":c<15||c>=345?"red":c<42?"orange":c<68?"yellow":c<170?"green":c<200?"turquoise":c<245?"blue":c<295?"purple":"pink"}function wa(e){switch(e){case"printing":case"preparing":return"accent";case"paused":case"failed":return"warning";case"finished":return"success";default:return"neutral"}}function $a(e){const t="string"==typeof e?e.trim():"";if(!/^#[0-9a-f]{6,8}$/i.test(t))return"";const i=t.slice(0,7).toLowerCase();return"#000000"===i&&9===t.length&&t.endsWith("00")?"":i}function ka(e,t){const i=e.attributes||{},n="?"===e.state.trim()||"?"===String(i.name??"").trim(),a=!0===i.empty||Kn(e.state)||n&&!1!==i.empty,r=n&&!a,o=function(e){const t=Array.isArray(e.cols)?e.cols.map($a).filter(e=>!!e):[],i=$a(e.color);return i&&!t.includes(i)?[i]:t}(i),s=String(i.type||i.filament_id||"").trim();return{name:a?"Empty":r?"Unknown filament":String(i.name||e.state||"Filament"),type:"?"===s?"":s,color:$a(i.color)||o[0]||"",colors:o,empty:a,unknown:r,reported:!Kn(e.state),loaded:"boolean"==typeof i.in_extruder?i.in_extruder:t,nozzleMin:Ca(i.nozzle_temp_min),nozzleMax:Ca(i.nozzle_temp_max),filamentId:String(i.filament_id??""),tagged:(l=i.tag_uid,"string"==typeof l&&/^[0-9a-f]+$/i.test(l)&&!/^0+$/.test(l))};var l}const _a={printer:null,aliases:new Map,keys:new Map};let za;function Sa(e,t){const i=e.attributes||{},n=Yn(i.remain);return{...ka(e,t),id:e.entity_id,slot:Yn(i.slot)??0,remain:null===n||n<0?null:Math.max(0,n),remainEnabled:!1!==i.remain_enabled,active:t,dryTemperature:Ca(i.dry_temp),dryHours:Ca(i.dry_time)}}function Ca(e){const t=Yn(e);return null!==t&&t>0?t:null}function Ta(e,t,i){const n=t.printer_entity?e[t.printer_entity]:void 0;if(!n)return null;const a=function(e,t){if(t)return t.replace(/^(sensor|binary_sensor|camera|image|light)\./,"");const i=/^sensor\.(.+)_print_status$/.exec(e);if(i)return i[1];const n=e.split(".")[1]||"";return n?n.replace(/_(print_)?status$/,""):null}(t.printer_entity,t.entity_prefix);if(!a)return null;const r=function(e,t,i){const n=e?.entities,a=n?.[t]?.device_id;if(!n||!a)return _a;const r=e?.devices,o=`${t}|${i}`;if(za?.entities===n&&za.devices===r&&za.key===o)return za.family;const s={printer:a,aliases:new Map,keys:new Map},l=new RegExp(`^([a-z_]+)\\.(?:.+_)?${c=i,c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}_(.+)$`);var c;for(const[e,t]of Object.entries(n)){const i=t.device_id;if(!i||t.platform&&"bambu_lab"!==t.platform)continue;if(i!==a&&r?.[i]?.via_device_id!==a)continue;const n=e.slice(0,e.indexOf(".")),o=l.exec(e);if(o&&!s.aliases.has(`${n}.${o[2]}`)&&s.aliases.set(`${n}.${o[2]}`,e),t.translation_key){const a=`${i}|${n}|${t.translation_key}`;s.keys.set(a,s.keys.has(a)?null:e)}}return za={entities:n,devices:r,key:o,family:s},s}(i,t.printer_entity,a),o=(t,i,n,o=r.printer)=>{const s=r.aliases.get(`${t}.${i}`),l=n&&o?r.keys.get(`${o}|${t}|${n}`):void 0;return e[`${t}.${a}_${i}`]??(s?e[s]:void 0)??(l?e[l]:void 0)??null},s=(t,i,n)=>(n?e[n]:void 0)??o(t,i),l=e=>{const t=`sensor.${a}_`;return e.startsWith(t)?e.slice(t.length):null},c=new Map;for(const[t,i]of r.aliases)t.startsWith("sensor.")&&e[i]&&c.set(t.slice(7),i);for(const t of Object.keys(e)){const e=l(t);e&&c.set(e,t)}const d=e=>i?.entities?.[e]?.device_id??null,h=e=>String(e&&i?.devices?.[e]?.model||""),p=s("sensor","active_tray"),m=Yn(p?.attributes?.ams_index),u=Yn(p?.attributes?.tray_index),f=/^ams_(\d+)_tray_(\d+)$/,g=new Map;for(const[t,i]of c){const n=f.exec(t);if(!n)continue;const a=Number(n[1]),r=Number(n[2]),o=!0===e[i].attributes?.active||null!==m&&a-1===m&&r-1===u,s=Sa(e[i],o);s.slot=r;const l=g.get(a)??[];l.push(s),g.set(a,l)}const y=[...g.entries()].sort(([e],[t])=>e-t).map(([e,t])=>{const i=`ams_${e}`,n=t.map(e=>d(e.id)).find(e=>!!e)??null,a=(e,t,a)=>o(e,`${i}_${t}`,a,n),r=a("binary_sensor","drying","drying");return{index:e,label:`AMS ${e}`,deviceId:n,model:h(n),active:"on"===a("binary_sensor","active","active_ams")?.state||t.some(e=>e.active),drying:"on"===r?.state,dryingRemaining:gr(a("sensor","remaining_drying_time","remaining_drying_time")),dryingSensor:r,dryingBlocked:a("sensor","drying_blocked_by","drying_blocked"),dryingTemperature:a("sensor","drying_temperature","drying_temperature"),dryingDuration:a("sensor","drying_duration","drying_duration"),dryingFilament:a("sensor","drying_filament","drying_filament"),status:a("sensor","status","ams_status"),connectedNozzle:a("sensor","connected_nozzle","connected_nozzle"),temperature:a("sensor","temperature","ams_temp"),humidity:a("sensor","humidity","humidity"),trays:t.sort((e,t)=>e.slot-t.slot)}}),v=/^externalspool(\d*)_external_spool$/,b=[];for(const[t,i]of[...c].sort(([e],[t])=>e.localeCompare(t))){const n=v.exec(t);if(!n)continue;const a=e[i],r=a.attributes||{},s=n[1]?Number(n[1]):1,l=!0===r.active||"on"===o("binary_sensor",`externalspool${s>1?s:""}_active`)?.state;b.push({...ka(a,l),id:i,index:s,label:s>1?`External spool ${s}`:"External spool",nozzle:null,remain:Yn(r.remain),remainEnabled:!1!==r.remain_enabled,active:l,deviceId:d(i)})}if(b.length>1||b.some(e=>e.index>1)||/^(H2C|H2D|X2D)/i.test(h(r.printer))||!!o("sensor","active_nozzle","active_nozzle")||["left","right"].some(e=>!!s("sensor",`${e}_nozzle_temperature`)||!!o("binary_sensor",`${e}_extruder_filament`,`${e}_extruder_filament_state`))||y.some(e=>!!e.connectedNozzle))for(const e of b)e.nozzle=1===e.index?"left":"right",e.label=1===e.index?"Left external spool":"Right external spool";const x=(e,t,i)=>{const n=o(e,t,i);if(!n||!r.printer)return n;const a=d(n.entity_id);return a&&a!==r.printer?null:n},w=(t,n)=>n.flatMap(([a,o,s])=>{let l=x(t,a,o);const c=l&&i?.entities?.[l.entity_id]?.translation_key;if(c&&c!==o&&n.some(([,e])=>e===c)){const i=r.keys.get(`${r.printer}|${t}|${o}`);l=i&&e[i]||null}return l?[{key:o,label:s,entity:l}]:[]}),$={pause:x("button","pause","pause"),resume:x("button","resume","resume"),stop:x("button","stop","stop"),retryFilament:x("button","retry_loading_filament","retry_load_filament"),doneFilament:x("button","filament_loaded","done_load_filament"),refresh:x("button","force_refresh","refresh"),beep:x("button","buzzer_beeping","buzzer_beeping"),silence:x("button","buzzer_silence","buzzer_silence"),alarm:x("button","buzzer_fire_alarm","buzzer_fire_alarm"),nozzleTarget:x("number","nozzle_target_temperature","target_nozzle_temperature"),bedTarget:x("number","bed_target_temperature","target_bed_temperature"),chamberTarget:x("number","chamber_target_temperature","target_chamber_temperature"),snapshotInterval:x("number","print_snapshot_interval","print_snapshot_interval"),speed:x("select","printing_speed","printing_speed"),airduct:x("select","airduct_mode","airduct_mode"),liveView:x("select","live_view_camera","liveview_camera"),fans:w("fan",[["part_fan","part_fan","Part cooling"],["left_aux_fan","left_aux_fan","Left auxiliary"],["right_aux_fan","right_aux_fan","Right auxiliary"],["exhaust_fan","exhaust_fan","Exhaust"],["chamber_fan","chamber_fan","Chamber"]]),lights:w("light",[["chamber_light","chamber_light","Chamber light"],["camera_light","camera_light","Camera light"],["heatbed_light","heatbed_light","Heatbed light"]]),switches:w("switch",[["enable_camera","camera","Camera"],["image_sensor_camera","imagecamera","Image sensor camera"],["prompt_sound","prompt_sound","Prompt sound"]])},k=s("sensor","printer_name"),_=s("sensor","serial_number");return{prefix:a,deviceId:r.printer,model:h(r.printer),controls:$,helper:Nn(e,i,r.printer),printer:n,name:t.name?.trim()||Qn(k)&&String(k?.state).trim()||"3D printer",serial:Qn(_)?String(_?.state):null,task:s("sensor","task_name"),progress:s("sensor","print_progress"),stage:s("sensor","current_stage"),remaining:s("sensor","remaining_time"),start:s("sensor","start_time"),end:s("sensor","end_time"),currentLayer:s("sensor","current_layer"),totalLayers:s("sensor","total_layer_count"),printWeight:s("sensor","print_weight"),printLength:s("sensor","print_length"),bedType:s("sensor","print_bed_type"),speedProfile:s("sensor","speed_profile"),printType:s("sensor","print_type"),gcodeFile:s("sensor","gcode_file_downloaded"),printableObjects:s("sensor","printable_objects"),bed:s("sensor","bed_temperature"),bedTarget:s("sensor","bed_target_temperature"),chamber:s("sensor","chamber_temperature"),chamberTarget:s("sensor","chamber_target_temperature"),nozzle:s("sensor","nozzle_temperature"),nozzleTarget:s("sensor","nozzle_target_temperature"),leftNozzle:s("sensor","left_nozzle_temperature"),leftNozzleTarget:s("sensor","left_nozzle_target_temperature"),leftNozzleType:s("sensor","left_nozzle_type"),leftNozzleSize:s("sensor","left_nozzle_size"),rightNozzle:s("sensor","right_nozzle_temperature"),rightNozzleTarget:s("sensor","right_nozzle_target_temperature"),rightNozzleType:s("sensor","right_nozzle_type"),rightNozzleSize:s("sensor","right_nozzle_size"),nozzleSize:s("sensor","nozzle_size"),coolingFan:o("sensor","cooling_fan_speed","part_fan_speed"),auxFan:o("sensor","aux_fan_speed","left_aux_fan_speed"),chamberFan:o("sensor","chamber_fan_speed","exhaust_fan_speed"),heatbreakFan:s("sensor","heatbreak_fan_speed"),hms:s("binary_sensor","hms_errors"),printError:s("binary_sensor","print_error"),online:s("binary_sensor","online"),door:o("binary_sensor","enclosure_door","door_open"),filament:o("binary_sensor","extruder_filament_state","extruder_filament_state"),camera:s("camera","camera",t.camera_entity),coverImage:s("image","cover_image"),chamberLight:s("light","chamber_light"),heatbedLight:s("light","heatbed_light"),wifi:s("sensor","wi_fi_signal"),ip:s("sensor","ip_address"),mqttMode:s("sensor","mqtt_connection_mode"),sdCard:s("sensor","sd_card_status"),toolModule:s("sensor","tool_module"),firmware:o("binary_sensor","firmware_update","firmware_update"),lanMode:s("binary_sensor","developer_lan_mode"),activeTray:p,totalUsage:s("sensor","total_usage"),hybridBlocked:o("binary_sensor","hybrid_mqtt_blocks_control","hybrid_mode_blocks_control"),activeNozzle:o("sensor","active_nozzle","active_nozzle"),filamentChange:o("sensor","filament_change_status","filament_change_status"),skippedObjects:o("sensor","skipped_objects","skipped_objects"),elapsed:o("sensor","print_elapsed_time","print_elapsed_time"),topCover:o("binary_sensor","top_cover","top_cover_open"),leftFilament:o("binary_sensor","left_extruder_filament","left_extruder_filament_state"),rightFilament:o("binary_sensor","right_extruder_filament","right_extruder_filament_state"),leftTray:o("sensor","left_extruder_tray","left_extruder_tray"),rightTray:o("sensor","right_extruder_tray","right_extruder_tray"),storageFree:o("sensor","external_storage_free","external_storage_free"),storageTotal:o("sensor","external_storage_total","external_storage_total"),storageUsed:o("sensor","external_storage_used","external_storage_used"),lastTimelapse:o("sensor","last_timelapse","last_timelapse"),printSnapshot:o("image","print_snapshot","print_snapshot"),laserMaterial:o("sensor","laser_cutter_material","processing_material"),laserCheckIn:o("sensor","laser_check_in_remaining","check_in_remaining"),ams:y,external:b,power:t.power_entity?e[t.power_entity]??null:null,energy:t.energy_entity?e[t.energy_entity]??null:null,current:t.current_entity?e[t.current_entity]??null:null,voltage:t.voltage_entity?e[t.voltage_entity]??null:null,price:t.price_entity?e[t.price_entity]??null:null}}const Ma={fatal:0,serious:1,common:3,info:4},Aa=e=>Ma[e.severity]??2;function Ea(e){return"fatal"===e?"error":"common"===e||"info"===e?"neutral":"warning"}const Pa=e=>String(e??"").replace(/\s+/g," ").trim();function La(e){if(!e||"on"!==e.state)return[];const t=e.attributes||{},i=Math.max(0,Yn(t.Count)??0),n=[];for(let e=1;e<=i;e++){const i=Pa(t[`${e}-Error`]);if(!i)continue;const a=Pa(t[`${e}-Wiki`]);n.push({code:Pa(t[`${e}-Code`]),message:i,severity:Pa(t[`${e}-Severity`]).toLowerCase(),url:a.startsWith("https://wiki.bambulab.com/")?a:null})}return n.sort((e,t)=>Aa(e)-Aa(t))}const Na=["0300_400C","0500_400E"],Fa=["07FF_8007","07FE_8007"],Ra=["0300_8044","0300_C056","0500_C059"],Ia="Go to the printer and look at it.";function ja(e){if("on"!==e?.state)return null;const t=Pa(e.attributes?.code);return{code:t,message:Pa(e.attributes?.error),cancelled:Na.includes(t),question:Fa.includes(t)}}function Da(e){const t=ja(e.printError),i=e.helper?.error;return i?{code:i.code,message:Pa(i.message)||t?.message||"",cancelled:Na.includes(i.code),question:Fa.includes(i.code),answers:i.answers}:t}const Ua=e=>[e.helper?.error,ja(e.printError)].some(e=>!!e&&Ra.includes(e.code));function Oa(e,t=!1){const i=[],n=ma(e),a=fa(e.task?.state)?"Calibration":"Print",r=Da(e),o=!r||r.cancelled||t&&r.question?null:r,s=o?.message.toLowerCase(),l=La(e.hms).filter(e=>"neutral"!==Ea(e.severity)&&e.message.toLowerCase()!==s);if(o)i.push({title:"paused"===n?`${a} paused`:"failed"!==n||Ua(e)?"Printer error":`${a} failed`,message:Ua(e)?`${o.message||"The printer reports a fire."} ${Ia}`:o.message||`The printer reports ${o.answers?`error ${o.code}`:"a print error"}. Check the printer display or Bambu Handy.`,tone:"error",details:!0,...o.answers?.length?{error:{code:o.code,message:o.message,answers:o.answers}}:{}});else if("paused"===n&&!t){const t=function(e,t,i){const n=e.stage?.state??"",a=e=>({title:t,message:e,tone:"neutral",icon:"mdi:pause"});return"paused_user"===n?a("Paused on the printer, in an app or from Home Assistant."):"paused_user_gcode"===n?a("Paused by the print file."):n.startsWith("paused_")?{title:t,message:`${va(n.slice(7))}.`,tone:"warning"}:i?null:a("The printer gave no reason. If you did not pause it, check its display.")}(e,`${a} paused`,l.length>0);t&&i.push(t)}if(l.length){const e=l.length>1?` (+${l.length-1} more HMS message${l.length>2?"s":""})`:"";i.push({message:`HMS · ${l[0].message}${e}`,tone:Ea(l[0].severity),details:!0})}const c=e.sdCard?.state;return"offline"===n||"unavailable"===n||"missing"!==c&&"abnormal"!==c||i.push({message:"missing"===c?"The printer does not see its storage.":"The printer reports a problem with its storage.",tone:"warning"}),i}function qa(e,t,i){const n=[`filter_entity_id=${encodeURIComponent(e.join(","))}`,`end_time=${encodeURIComponent(new Date(i).toISOString())}`,"minimal_response","no_attributes"];return`history/period/${encodeURIComponent(new Date(t).toISOString())}?${n.join("&")}`}function Ha(e,t){const i=new Map;return Array.isArray(e)?(e.forEach((e,n)=>{if(!Array.isArray(e)||0===e.length)return;const a=e[0],r="string"==typeof a?.entity_id&&a.entity_id||t[n];if(!r)return;const o=e.filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.state&&"string"==typeof e.last_changed);o.length&&i.set(r,o)}),i):i}function Ba(e){if(!e?.length)return[];const t=[];for(const i of e){const e=Date.parse(i.last_changed);Number.isFinite(e)&&t.push({t:e,state:i.state})}return t.sort((e,t)=>e.t-t.t),t.filter((e,i)=>i===t.length-1||e.t!==t[i+1].t)}function Wa(e,t=e=>Yn(e)){if(!e?.length)return[];const i=[];for(const n of e){const e=Date.parse(n.last_changed);Number.isFinite(e)&&i.push({t:e,v:Kn(n.state)?null:t(n.state)})}return i.sort((e,t)=>e.t-t.t),i.filter((e,t)=>t===i.length-1||e.t!==i[t+1].t)}function Ga(e,{start:t,end:i}){let n,a=-1/0;for(const r of e){if(r.t>Math.min(t+6e5,i))continue;const e=r.state.trim();e&&!Kn(e)&&"?"!==e&&"0"!==e&&(r.t>=a&&(n=e,a=r.t))}return n}function Va(e){return e.pricedEnergy=Math.max(0,e.energy-e.unpricedEnergy),e.averagePrice=e.pricedEnergy>1e-7?e.cost/e.pricedEnergy:null,e.complete=!e.gaps&&e.unpricedEnergy<1e-7,e}function Ka(e,t){let i=0,n=null;return(a,r,o)=>{let s=a;for(;i<t.length&&t[i].t<=s;)n=t[i++].v;for(;s<r;){const a=Math.min(r,t[i]?.t??r),l=o*(a-s);for(e.energy+=l,null!==n&&Number.isFinite(n)?e.cost+=l*n:e.unpricedEnergy+=l,s=a;i<t.length&&t[i].t<=s;)n=t[i++].v}}}function Za(e,t,i,n){return t.length?function(e,t,i){const n={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:a}=e,r=Math.max(a,e.end);if(!(r>a))return Va(n);const o=Ka(n,i);let s=0;for(let e=0;e<t.length;e++){const i=t[e];if(i.t>=r)break;const n=Math.max(a,i.t),l=Math.min(r,t[e+1]?.t??r);if(l<=n)continue;if(null===i.v||!Number.isFinite(i.v)||i.v<0)continue;const c=i.v>2?Math.min(l,i.t+Gn):l;c<=n||(o(n,c,i.v/36e5/1e3),s+=c-n)}return n.gaps=s<r-a,Va(n)}(e,t,n):function(e,t,i){const n={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:a}=e,r=Math.max(a,e.end);if(!(r>a))return Va(n);const o=Ka(n,i);let s=0;for(let e=1;e<t.length;e++){const i=t[e-1],n=t[e];if(i.t>=r)break;const l=Math.max(a,i.t),c=Math.min(r,n.t),d=n.t-i.t;c<=l||d<=0||null===i.v||null===n.v||!Number.isFinite(i.v)||!Number.isFinite(n.v)||i.v<0||n.v<i.v||d>216e5||(o(l,c,(n.v-i.v)/d),s+=c-l)}return n.gaps=s<r-a,Va(n)}(e,i,n)}function Ya(e,t,i,n,a=12e4){const r={...e};if(e.lastAt>0){const i=t-e.lastAt;if(i>0&&i<=a&&null!==e.lastPower&&Number.isFinite(e.lastPower)&&e.lastPower>=0){const t=e.lastPower*i/36e5/1e3;r.energy+=t,null!==e.lastPrice&&Number.isFinite(e.lastPrice)?r.cost+=t*e.lastPrice:r.unpricedEnergy+=t}else i>0&&(r.gaps=!0)}return r.lastAt=t,r.lastPower=i,r.lastPrice=n,r}function Ja(e){return Va({energy:e.energy,cost:e.cost,pricedEnergy:0,unpricedEnergy:e.unpricedEnergy,averagePrice:null,gaps:e.gaps,complete:!1})}function Qa(e,t){const i="none"===e.numberFormat?{...t,useGrouping:!1}:t;try{return new Intl.NumberFormat(function(e){switch(e.numberFormat){case"comma_decimal":return["en-US","en"];case"decimal_comma":return["de","es","it"];case"space_comma":return["fr","sv","cs"];case"quote_decimal":return"de-CH";case"none":return"en-US";case"system":return;default:return e.locale||void 0}}(e),i)}catch{return new Intl.NumberFormat(void 0,i)}}function Xa(e,t={}){if(null==e||!Number.isFinite(e))return"—";if(!t.currency)return Qa(t,{minimumFractionDigits:2,maximumFractionDigits:2}).format(e);const i=Qa(t,{style:"currency",currency:t.currency,minimumFractionDigits:2,maximumFractionDigits:2});return e>0&&e<.005?`<${i.format(.01)}`:i.format(e)}function er(e,t={}){if(null==e||!Number.isFinite(e))return"—";const i=Math.abs(e)<1?3:2;return Qa(t,{minimumFractionDigits:i,maximumFractionDigits:i}).format(e)}function tr(e,t=1,i={}){return null!=e&&Number.isFinite(e)?Qa(i,{minimumFractionDigits:0,maximumFractionDigits:t}).format(e):"—"}function ir(e,t={}){return null!=e&&Number.isFinite(e)?e>0&&e<.01?`<${tr(.01,2,t)} kWh`:`${tr(e,2,t)} kWh`:"—"}function nr(e,t={}){return null!=e&&Number.isFinite(e)?Math.abs(e)>=1e4?`${tr(e/1e3,1,t)} kW`:`${tr(e,0,t)} W`:"—"}function ar(e,t={}){return null!=e&&Number.isFinite(e)?`${tr(e,2,t)} A`:"—"}function rr(e,t={}){return null!=e&&Number.isFinite(e)?`${tr(e,0,t)} V`:"—"}function or(e,t={}){return null!=e&&Number.isFinite(e)?`${tr(e,1,t)} °C`:"—"}function sr(e,t={}){return null!=e&&Number.isFinite(e)?`${tr(e,0,t)}%`:"—"}function lr(e,t=!0){if(null==e||!Number.isFinite(e)||e<0)return"—";const i=Math.round(e/6e4),n=Math.floor(i/1440),a=Math.floor(i%1440/60),r=i%60,o=[];return n&&o.push(`${n} d`),a&&o.push(`${a} h`),(r||!n&&!a)&&o.push(`${r} min`),t?o.slice(0,2).join(" "):o.join(" ")}function cr(e){if(null==e||!Number.isFinite(e)||e<=0)return"—";const t=Math.round(e/6e4);if(t<1)return"<1 min";if(t<60)return`${t} min`;const i=Math.floor(t/60),n=t%60;return n?`${i} h ${n} min`:`${i} h`}function dr(e,t=Date.now()){if(null==e||!Number.isFinite(e))return"—";const i=Math.max(0,t-e);return i<45e3?"just now":i<36e5?`${Math.round(i/6e4)} min ago`:i<864e5?`${Math.round(i/36e5)} h ago`:`${Math.round(i/864e5)} d ago`}function hr(e){if("12"===e.timeFormat)return"h12";if("24"===e.timeFormat)return"h23";try{const t="system"===e.timeFormat?void 0:e.locale,i=new Intl.DateTimeFormat(t,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===i||"h12"===i?"h12":"h23"}catch{return}}function pr(e,t,i){if(!Number.isFinite(e))return"—";const n={...i,timeZone:t.timeZone,...i.hour?{hourCycle:hr(t)}:{}};try{return new Intl.DateTimeFormat(t.locale||void 0,n).format(new Date(e))}catch{try{return new Intl.DateTimeFormat(void 0,n).format(new Date(e))}catch{return new Intl.DateTimeFormat(void 0,i).format(new Date(e))}}}function mr(e,t={}){return null==e?"—":pr(e,t,{hour:"2-digit",minute:"2-digit"})}function ur(e,t={}){return null==e?"—":pr(e,t,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function fr(e){const t=Jn(e);if(null===t||t<0)return null;const i=Xn(e).toLowerCase();return i.includes("min")?6e4*t:i.includes("s")&&!i.includes("h")?1e3*t:36e5*t}function gr(e){const t=fr(e);return null===t?null:t/6e4}function yr(e,t){try{const i=new Intl.DateTimeFormat("en-US",{timeZone:t.timeZone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(e)),n=e=>Number(i.find(t=>t.type===e)?.value),a=Date.UTC(n("year"),n("month")-1,n("day"));return Number.isFinite(a)?Math.round(a/864e5):null}catch{return null}}function vr(e,t=Date.now(),i={}){if(null==e||!Number.isFinite(e))return"";const n=mr(e,i),a=yr(e,i),r=yr(t,i),o=null===a||null===r?null:a-r;return null===o?`Ready ${ur(e,i)}`:o<=0?`Ready at ${n}`:1===o?`Ready tomorrow at ${n}`:o<7?`Ready ${pr(e,i,{weekday:"short"})} at ${n}`:`Ready ${ur(e,i)}`}function br(e,t=Date.now(),i={}){const n=yr(e,i),a=yr(t,i),r=null===n||null===a?null:a-n;return 0===r?`at ${mr(e,i)}`:1===r?"yesterday":`on ${pr(e,i,null!==r&&r<7?{weekday:"long"}:{month:"short",day:"numeric"})}`}function xr(e){if(!e||"object"!=typeof e)throw new Error("This card needs a configuration object.");if(void 0!==e.printer_entity&&"string"!=typeof e.printer_entity)throw new Error("printer_entity must be an entity id.");for(const t of["entity_prefix","name","power_entity","energy_entity","current_entity","voltage_entity","price_entity","camera_entity","printer_power_entity","air_purifier_entity","currency"])if(void 0!==e[t]&&"string"!=typeof e[t])throw new Error(`${t} must be a string.`);if(e.currency&&!/^[A-Za-z]{3}$/.test(e.currency))throw new Error("currency must be a three-letter ISO 4217 code.");for(const t of["printer_power_entity","air_purifier_entity"]){const i=e[t]?.trim();if(i&&!/^switch\.[a-z0-9_]+$/.test(i))throw new Error(`${t} must be a switch entity id.`)}if(e.printer_power_entity?.trim()&&e.printer_power_entity.trim()===e.air_purifier_entity?.trim())throw new Error("Printer power and air purifier must use different switch entities.");return{...e,printer_entity:e.printer_entity?.trim()||"",history_days:wr(e.history_days),show_camera:!1!==e.show_camera,show_ams:!1!==e.show_ams,show_controls:!1!==e.show_controls,printer_power_entity:e.printer_power_entity?.trim()||void 0,air_purifier_entity:e.air_purifier_entity?.trim()||void 0}}function wr(e){const t=Yn(e);return null===t?7:Math.max(1,Math.min(30,Math.round(t)))}function $r(e,t){const i=new WeakMap;Object.defineProperty(e,t,{get(){return i.get(this)},set(e){Object.is(i.get(this),e)||(i.set(this,e),this.host.requestUpdate())}})}class kr{constructor(e,t){this.host=e,this.context=t,this.ready=!1,this.live=!0,this.fullscreen=!1,this.loadError=!1,this.expanding=!1,this.expansion=0,this.nativeFullscreen=!1,this.loadStarted=!1,this.loadKey="",this.generation=0,this.retry=()=>{this.loadStarted=!1,this.ensure()},this.onFullscreenChange=()=>{const e=this.host.shadowRoot?.querySelector(".camera-frame"),t=Jt(document);t.isFullscreen||(this.nativeFullscreen=!1);const i=this.fallback.active||this.nativeFullscreen||!!e&&Zt(t,e);i!==this.fullscreen&&this.zoom.reset(),this.fullscreen=i},e.addController(this),this.zoom=new Vt(e,{enabled:()=>this.fullscreen}),this.fallback=new ai(e,{onChange:e=>{this.fullscreen=e,this.zoom.reset()}})}hostConnected(){document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange)}hostDisconnected(){document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),this.close(),this.fullscreen=!1,this.generation++,this.loadStarted=!1}reset(){this.restart(),this.loadError=!1,this.live=!0}restart(){this.close(),this.generation++,this.loadStarted=!1,this.ready=!1}get usesWebRtc(){const e=this.context.printer()?.camera?.attributes?.frontend_stream_type;return"string"==typeof e&&"web_rtc"===e.toLowerCase()}async ensure(){const e=this.context.printer()?.camera;if(!this.context.config()?.show_camera||!e)return;const t=e.entity_id,i=this.usesWebRtc?"ha-web-rtc-player":"ha-camera-stream",n=`${t}:${i}`;if(this.loadStarted&&this.loadKey===n)return;this.loadKey!==n&&this.zoom.reset(),this.loadKey=n,this.loadStarted=!0,this.ready=!1;const a=++this.generation;this.loadError=!1;try{await function(e,t,i={}){if("undefined"==typeof window||"undefined"==typeof customElements)return Promise.reject(new Error("Home Assistant camera elements require a browser."));const n=customElements;if(n.get(t))return Promise.resolve();let a=Kt.get(n);a||(a=new Map,Kt.set(n,a));const r=a.get(t);if(r)return r;const o=i.timeoutMs,s="number"==typeof o&&Number.isFinite(o)&&o>0?Math.min(6e4,o):1e4;let l;const c=(async()=>{const i=window.loadCardHelpers;if(!i)throw new Error("Home Assistant camera helpers are not available yet.");const a=await i();await a.createCardElement({type:"picture-entity",entity:e,camera_view:"live"}),await n.whenDefined(t)})(),d=Promise.race([c,new Promise((e,t)=>{l=setTimeout(()=>t(new Error("Home Assistant camera elements did not load in time.")),s)})]).finally(()=>{void 0!==l&&clearTimeout(l),a?.get(t)===d&&a.delete(t)});return a.set(t,d),d}(t,i),a===this.generation&&this.host.isConnected&&(this.ready=!0)}catch{a===this.generation&&this.host.isConnected&&(this.loadError=!0)}}close(){this.expansion++,this.expanding=!1,this.fallback.close(!1),this.zoom.reset();const e=this.host.shadowRoot?.querySelector(".camera-frame"),t=Jt(document);(e&&Zt(t,e)||this.nativeFullscreen&&t.isFullscreen)&&t.exit().catch(()=>{}),this.nativeFullscreen=!1}async expand(e){if(this.expanding)return;if(this.fallback.active)return void this.fallback.close();const t=this.context.flow().generation,i=++this.expansion,n=this.host.shadowRoot?.querySelector(".camera-frame");if(!n)return;this.expanding=!0;const a=Jt(document);if(this.fullscreen&&a.isFullscreen)return await a.exit().catch(()=>{}),i===this.expansion&&(this.expanding=!1),void this.onFullscreenChange();const r=a.isFullscreen,o=await async function(e,t){if(!e.isEnabled)return!1;try{return e.isFullscreen?!!Zt(e,t)&&(await e.exit(),Yt(()=>!e.isFullscreen)):(await e.request(t),Yt(()=>Zt(e,t)))}catch{return!1}}(a,n);i===this.expansion&&(this.expanding=!1),this.host.isConnected&&i===this.expansion&&t===this.context.flow().generation?(!r&&a.isFullscreen&&(this.nativeFullscreen=!0),this.onFullscreenChange(),o||a.isFullscreen||this.context.flow().active||this.fallback.open(n,e)):Zt(a,n)&&await a.exit().catch(()=>{})}render(){const e=this.context.printer()?.camera;if(!e)return W``;const t="string"==typeof e.attributes?.entity_picture?e.attributes.entity_picture:"",i=this.usesWebRtc,n=this.live&&this.ready&&Qn(e),a=this.live&&!this.ready&&!this.loadError&&Qn(e),r=this.fullscreen,o=[this.loadError&&this.live?ri({icon:"mdi:reload",label:"Retry live stream",onClick:this.retry}):K,t||n?ri({icon:this.live?"mdi:image-outline":"mdi:video-outline",label:this.live?"Show snapshot":"Show live stream",onClick:()=>{this.live=!this.live,this.zoom.reset(),this.live&&this.loadError&&this.retry()}}):K,ri({icon:"mdi:fullscreen",activeIcon:"mdi:fullscreen-exit",active:r,label:r?"Exit fullscreen":"Enter fullscreen",disabled:this.expanding,onClick:e=>{this.expand(e.currentTarget)}})];return W`<section
      class="camera-tile family-surface"
      aria-label="Printer camera"
    >
      <div class="camera-frame ${r?"family-media-fullscreen":""}">
        <div class="camera-viewport"
          @touchstart=${this.zoom.touchStart}
          @touchmove=${this.zoom.touchMove}
          @touchend=${this.zoom.touchEnd}
          @touchcancel=${this.zoom.touchEnd}
          @click=${{handleEvent:e=>this.zoom.consumeClick(e),capture:!0}}
        >
          <div class="camera-media" style=${`transform:${this.zoom.transform}`}>
            ${n?i?W`<ha-web-rtc-player
                    .hass=${this.context.hass()}
                    .entityid=${e.entity_id}
                    .controls=${!1}
                    .muted=${!0}
                    autoplay
                    playsinline
                  ></ha-web-rtc-player>`:W`<ha-camera-stream
                    .hass=${this.context.hass()}
                    .stateObj=${e}
                    .controls=${!1}
                    .muted=${!0}
                  ></ha-camera-stream>`:t?W`<img
                    class="camera-image"
                    src=${t}
                    alt="Printer camera snapshot"
                  />`:K}
          </div>
          ${n||t?K:function(e,t={}){return W`<div class="family-media-message ${t.className||""}" role=${t.role||"status"}>
    ${t.icon?W`<ha-icon .icon=${t.icon} aria-hidden="true"></ha-icon>`:K}<span>${e}</span>
  </div>`}(a?"Loading camera…":"Camera unavailable",{icon:a?"mdi:camera-outline":"mdi:camera-off-outline"})}
        </div>
        ${function(e,t={}){return W`<div
    class="family-media-controls ${t.className||""}"
    role="toolbar"
    aria-label=${t.label||"Camera controls"}
  >
    ${e}
  </div>`}(o)}
        ${r?function(e){return e.scale>1?W`<button
    type="button"
    class="family-media-zoom-reset"
    aria-label="Reset zoom"
    data-media-control
    @click=${e.onClick}
  >
    ${Ft(e.hass,e.scale,{digits:1})}×
    <ha-icon .icon=${"mdi:magnify-minus-outline"} aria-hidden="true"></ha-icon>
  </button>`:K}({hass:this.context.hass(),scale:this.zoom.state.scale,onClick:()=>this.zoom.reset()}):K}
      </div>
    </section>`}}e([$r],kr.prototype,"ready",void 0),e([$r],kr.prototype,"live",void 0),e([$r],kr.prototype,"fullscreen",void 0),e([$r],kr.prototype,"loadError",void 0),e([$r],kr.prototype,"expanding",void 0);class _r{constructor(e,t){this.host=e,this.source=t,this.requests=new Map,this.outcomes=new Map,this.unconfirmed=new Map,this.outcomeTimers=new Map,this.dismiss=e=>{clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.unconfirmed.delete(e),this.outcomes.delete(e)&&this.host.requestUpdate()},e.addController(this)}hostDisconnected(){this.reset()}reset(){for(const e of this.requests.values())clearTimeout(e.timer);for(const e of this.outcomeTimers.values())clearTimeout(e);this.requests.clear(),this.outcomes.clear(),this.unconfirmed.clear(),this.outcomeTimers.clear()}pending(e){return e.includes(".")?this.requests.has(e):[...this.requests.keys()].some(t=>t.startsWith(`${e}.`))}sectionOutcomes(e){return[...this.outcomes].filter(([t])=>t.startsWith(`${e}.`))}settle(){const{printer:e}=this.source();if(e){for(const[t,i]of this.requests)i.acknowledged&&i.command.confirmed?.(e)&&this.finish(t,i);for(const[t,i]of this.unconfirmed)(i.confirmedLate??i.confirmed)?.(e)&&this.dismiss(t)}}async send(e){const{hass:t,printer:i}=this.source();if(!e||!t||!i||!this.host.isConnected||this.requests.has(e.id))return;if(this.dismiss(e.id),!e.allowed(i))return void this.report(e.id,{tone:"warning",message:`${e.label}: the printer's state changed, so nothing was sent.`});const n={command:e,acknowledged:!1};this.requests.set(e.id,n),this.host.requestUpdate(),n.timer=setTimeout(()=>{this.requests.get(e.id)===n&&(this.finish(e.id,n,{tone:"warning",message:`${e.label}: the printer has not confirmed this. Check the printer before trying again.${e.hint?` ${e.hint}`:""}`}),this.unconfirmed.set(e.id,e))},e.timeoutMs??2e4);try{const i=await t.callService(e.domain,e.service,e.data,void 0,!1,!!e.response);if(this.requests.get(e.id)!==n)return;const a=e.response?function(e){const t=e?.response;return!1===t?.Success?String(t.Error||"The printer refused the command."):null}(i):null;if(a)return void this.finish(e.id,n,{tone:"error",message:`${e.label}: ${a}`});if(n.acknowledged=!0,!e.confirmed)return void this.finish(e.id,n,{tone:"neutral",message:`${e.label}: sent to the printer.`});this.settle()}catch(t){if(this.requests.get(e.id)!==n)return;this.finish(e.id,n,{tone:"error",message:`${e.label}: ${_n(t)}`})}}finish(e,t,i){clearTimeout(t.timer),this.requests.delete(e),i&&this.report(e,i),this.host.requestUpdate()}report(e,t){clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.outcomes.set(e,t),"neutral"===t.tone&&this.outcomeTimers.set(e,setTimeout(()=>this.dismiss(e),6e3)),this.host.requestUpdate()}}function zr(e){return"track_switch"===e.connectedNozzle?.state||!0===e.connectedNozzle?.attributes.track_switch}function Sr(e){const t=e.connectedNozzle?.state;return zr(e)||"left"!==t&&"right"!==t?null:t}function Cr(e,t,i,n){const a="left"===t?e.leftTray:"right"===t?e.rightTray:null,r=Qn(a)?Yn(a?.attributes.ams_index):null,o=Yn(a?.attributes.tray_index),s=null===r?void 0:e.ams.find(e=>e.index===r+1);for(const e of s?[s]:i){const t=e.trays.find(e=>s?e.slot===(o??-1)+1:e.loaded);if(t)return{unit:e,tray:t}}const l=n.find(e=>e.loaded);return l?{spool:l}:t&&"none"!==a?.state?void 0:null}function Tr(e){const t=e=>(ea(e)??0)>0;if(!e.leftNozzle&&!e.rightNozzle){const{nozzle:i,nozzleTarget:n,ams:a,external:r}=e;return{nozzles:i||a.length||r.length?[{side:null,label:"Nozzle",temperature:i,target:n,heated:t(n),selected:!0,units:a,spools:r,loaded:Cr(e,null,a,r)}]:[],units:[],spools:[]}}const i=["left","right"].map(i=>{const n=e.ams.filter(e=>Sr(e)===i),a=e.external.filter(e=>e.nozzle===i),r="left"===i?e.leftNozzleTarget:e.rightNozzleTarget;return{side:i,label:"left"===i?"Left nozzle":"Right nozzle",temperature:"left"===i?e.leftNozzle:e.rightNozzle,target:r,heated:t(r),selected:e.activeNozzle?.state===i,units:n,spools:a,loaded:Cr(e,i,n,a)}});return{nozzles:i,units:e.ams.filter(e=>null===Sr(e)),spools:e.external.filter(e=>!e.nozzle)}}const Mr=[1,10,50],Ar=45;function Er(e){return!!e&&"unavailable"!==e.state}function Pr(e){const{controls:t}=e;if(!t.refresh&&!t.pause&&!t.stop)return"missing";const i=ma(e);return"offline"===i||"unavailable"===i?"offline":"on"===e.hybridBlocked?.state?"blocked":t.refresh&&!Er(t.refresh)?"off"===e.lanMode?.state?"blocked":"offline":"ready"}const Lr=e=>"ready"===Pr(e);function Nr(e){const t=e.filamentChange?.state;return!Kn(t)&&"idle"!==t&&"filament_loaded"!==t}const Fr=["changing_filament","heating_nozzle","cutting_filament","pulling_back_filament","pushing_new_filament","purging_old_filament","checking_position"],Rr=e=>Fr.includes(e.filamentChange?.state??"");function Ir(e){return ha(ma(e))&&Lr(e)&&!(!e.controls.pause&&!e.controls.stop)}function jr(e){return Lr(e)&&Er(e.controls.retryFilament)&&Er(e.controls.doneFilament)}function Dr(e){return!!e.deviceId&&pa(ma(e))&&Ur(e)}const Ur=e=>Lr(e)&&!Ua(e)&&!Nr(e)&&!jr(e)&&!Bn(e.helper?.start);function Or(e){return Dr(e)&&(function(e){const t=Jn(e.nozzle);return null!==t&&/F$/.test(Xn(e.nozzle))?5*(t-32)/9:t}(e)??0)>=170}function qr(e,t,i,n,a={}){const r=i(n);return r?{id:e,label:t,domain:"button",service:"press",data:{entity_id:r.entity_id},allowed:e=>Lr(e)&&Er(i(e))&&i(e)?.entity_id===r.entity_id&&(a.allowed?.(e)??!0),confirmed:a.confirmed,timeoutMs:a.timeoutMs}:null}function Hr(e,t){const i={pause:"Pause",resume:"Resume",stop:"Stop print"}[t],n=e.task?.state,a=e.start?.state;return qr(`job.${t}`,i,e=>e.controls[t],e,{allowed:e=>{const i=ma(e);return e.task?.state===n&&e.start?.state===a&&("pause"===t?"printing"===i||"preparing"===i:"resume"===t?"paused"===i&&!Ua(e):ha(i))},confirmed:e=>{const i=ma(e);return pa(i)||("pause"===t?"paused"===i:"resume"===t&&("printing"===i||"preparing"===i))},timeoutMs:45e3})}function Br(e){return{min:Yn(e.attributes.min)??0,max:Yn(e.attributes.max)??0}}const Wr=e=>/F$/.test(Xn(e??null));function Gr(e,t){const i=Jn(e??null);return null!==i&&Math.abs(i-t)<(Wr(e)?1.01:.5)}function Vr(e,t,i,n,a){const r=a.controls[i];if(!r)return null;const{min:o,max:s}=Br(r);if(!Number.isFinite(n)||n<o||n>s)return null;const l="nozzleTarget"===i?a.activeNozzle?.state:void 0;return{id:e,label:t,domain:"number",service:"set_value",data:{entity_id:r.entity_id,value:n},allowed:e=>Lr(e)&&Er(e.controls[i])&&e.controls[i]?.entity_id===r.entity_id&&("snapshotInterval"===i||function(e,t){return null===t||t<=(Wr(e)?32:0)}(r,n)||!Ua(e))&&("nozzleTarget"!==i||e.activeNozzle?.state===l),confirmed:e=>Gr(e.controls[i],n)&&("nozzleTarget"!==i||e.activeNozzle?.state===l)}}function Kr(e,t,i,n,a){const r=a.controls[i];return r&&Zr(r).includes(n)?{id:e,label:t,domain:"select",service:"select_option",data:{entity_id:r.entity_id,option:n},allowed:e=>Lr(e)&&Er(e.controls[i])&&Zr(e.controls[i]).includes(n),confirmed:e=>e.controls[i]?.state===n}:null}function Zr(e){const t=e?.attributes.options;return Array.isArray(t)?t.filter(e=>"string"==typeof e):[]}function Yr(e){if(!Qn(e))return null;if("off"===e?.state)return 0;const t=Yn(e?.attributes.percentage);return null===t?null:10*Math.round(t/10)}const Jr=(e,t)=>e.find(e=>e.key===t)?.entity??null;function Qr(e,t,i){const n=Qn(t.entity);return{id:`device.${t.key}`,label:t.label,domain:"lights"===e?"light":"switch",service:i?"turn_on":"turn_off",data:{entity_id:t.entity.entity_id},allowed:i=>Er(Jr(i.controls[e],t.key)),confirmed:n?n=>Jr(n.controls[e],t.key)?.state===(i?"on":"off"):void 0}}function Xr(e,t){return qr(`machine.${t}`,{beep:"Beep",silence:"Silence",alarm:"Fire alarm sound",refresh:"Refresh printer data"}[t],e=>e.controls[t],e)}function eo(e,t){return qr(`answer.${t}`,"retry"===t?"Retry loading":"Filament is out",e=>"retry"===t?e.controls.retryFilament:e.controls.doneFilament,e,{confirmed:e=>Lr(e)&&!jr(e),timeoutMs:3e4})}function to(e,t){const i=e.helper?.error?.code;return i?Un(e,{id:`error.${i}.${t.action}`,label:On[t.action],feature:"answer_error",service:"answer_error",data:{code:i,action:t.action,...t.atPrinter?{at_printer:!0}:{}},allowed:e=>e.helper?.error?.code===i&&e.helper.error.answers.some(e=>e.action===t.action)&&(!["resume","ignore"].includes(t.action)||"paused"===ma(e)),confirmed:e=>!!e.helper&&e.helper.error?.code!==i}):null}const io=(e,t,i,n,a)=>({id:e,label:t,domain:"bambu_lab",service:i,data:n,...a});function no(e){return[...e.ams.flatMap(e=>e.trays),...e.external]}const ao=(e,t)=>no(e).find(e=>e.id===t),ro=e=>"X1E"!==e.model,oo="Older printer firmware does not support this from Home Assistant.";function so(e,t){return Tr(e).nozzles.find(({units:e,spools:i})=>i.some(({id:e})=>e===t.id)||e.some(({trays:e})=>e.some(({id:e})=>e===t.id)))??null}function lo(e,t){return Tr(e).nozzles.find(({loaded:e})=>e&&("unit"in e?e.tray:e.spool).id===t.id)??null}const co=(e,t)=>e.ams.find(({trays:e})=>e.some(({id:e})=>e===t.id)),ho=e=>`${e.label} gives and takes no filament while it dries.`;function po(e,t){if(t.empty&&"slot"in t)return"Put a spool in this tray to load it.";if(t.empty||null===t.nozzleMin||null===t.nozzleMax)return"Set the filament first, then load it.";if(!Rn(e,"load_filament"))return null;const i=so(e,t);if(!i)return"The printer does not say which nozzle this feeds. Load it at the printer.";const n=[co(e,t),i.loaded&&"unit"in i.loaded?i.loaded.unit:void 0].find(e=>e?.drying);return n?ho(n):null}function mo(e,t){return Dr(e)&&ro(e)&&!t.loaded&&!po(e,t)}function uo(e,t){return Rn(e,"unload_filament")?(lo(e,t)??so(e,t))?.side??null:null}function fo(e,t){if(uo(e,t)){const i=co(e,t);return i?.drying?ho(i):null}return"nozzle"in t&&"left"===t.nozzle?"Unload this spool on the printer's screen. Home Assistant would unload the right nozzle instead.":null}function go(e,t){return Dr(e)&&ro(e)&&t.loaded&&!fo(e,t)}function yo(e){const t=ma(e);return Rn(e,"select_nozzle")&&(pa(t)||"paused"===t)&&Ur(e)}const vo=["bed_leveling","vibration","motor_noise","nozzle_offset","high_temperature_bed"];function bo(e){return Tr(e).nozzles.some(({loaded:e})=>!!e)||[e.leftFilament,e.rightFilament].some(e=>"on"===e?.state)}function xo(e,t){return Lr(e)&&!t.tagged&&pa(ma(e))&&!Nr(e)}function wo(e){return"AMS 2 Pro"===e.model?65:"AMS HT"===e.model||"AMS 3H"===e.model?85:null}function $o(e){const t=e.dryingBlocked?.attributes.reasons;return(Array.isArray(t)?t.map(String):Kn(e.dryingBlocked?.state)?[]:[String(e.dryingBlocked?.state)]).filter(e=>e&&"none"!==e)}function ko(e,t){return Lr(e)&&!Ua(e)&&!!t.deviceId&&null!==wo(t)&&!t.drying&&!$o(t).length}function _o(e){const t=e.trays.filter(e=>!e.empty),i=t.filter(e=>null!==e.dryTemperature).sort((e,t)=>e.dryTemperature-t.dryTemperature),n=t.map(e=>e.dryHours??0).reduce((e,t)=>Math.max(e,t),0),a=wo(e)??Ar,r=t.filter(e=>null===e.dryTemperature),o=r.length?Ar:i[0]?.dryTemperature??Ar;return{temperature:Math.min(a,Math.max(Ar,o)),hours:Math.min(24,Math.max(1,Math.round(n||8))),rotate:!1,limit:i[0]??null,unadvised:r}}const zo=(e,t)=>e.ams.find(e=>e.index===t.index&&e.deviceId===t.deviceId);function So(e){const t=e.printableObjects?.attributes.objects;if(!t||"object"!=typeof t)return[];const i=e.skippedObjects?.attributes.objects,n=new Set(Array.isArray(i)?i.map(String):[]);return Object.entries(t).filter(([e])=>/^\d+$/.test(e)).map(([e,t])=>({id:e,name:String(t||`Object ${e}`),skipped:n.has(e)}))}function Co(e){const t=ma(e);return Lr(e)&&!!e.deviceId&&("printing"===t||"paused"===t)&&So(e).filter(e=>!e.skipped).length>1}const To="all",Mo="other",Ao="timelapses",Eo=e=>[...new Set(e.filaments.map(({type:e})=>e))];function Po(e){const t=new Map;for(const i of e.flatMap(Eo))t.set(i,(t.get(i)??0)+1);const i=[...t].sort(([e,t],[i,n])=>n-t||e.localeCompare(i)).map(([e])=>e);return i.length>3?i.slice(0,2):i}const Lo=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase(),No=(e,...t)=>{const i=Lo(t.filter(Boolean).join(" "));return Lo(e).split(/\s+/).every(e=>i.includes(e))};const Fo=(e,t)=>t.some(({path:t,plate:i})=>t===e.path&&i!==e.plate),Ro=(e,t)=>e.plate_name||(Fo(e,t)?`Plate ${e.plate}`:""),Io=e=>e.replace(/[<>[\]:/\\|?*"]/g,"").trim().toLowerCase(),jo=({path:e})=>e.replace(/^.*\//,"").replace(/(\.gcode)?\.3mf$/i,""),Do=e=>e.replace(/^\d{5,}-/,""),Uo=/^(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])-/,Oo=new WeakMap;const qo=(e,t)=>function(e){let t=Oo.get(e);if(!t){Oo.set(e,t=new Map);for(const i of[jo,e=>Do(jo(e)),({title:e})=>e])for(const n of e){const e=Io(i(n));e&&!t.has(e)&&t.set(e,n)}}return t}(e).get(Io(t))??null,Ho=e=>ha(ma(e))&&fa(e.task?.state);const Bo=(e,{path:t,plate:i})=>e.path===t&&(null===e.plate||e.plate===i),Wo=(e,t)=>e<1?"<1 g":`${tr(e,0,t)} g`;function Go(e){const{helper:t}=e,i=e=>[e.id,e.reported,e.empty,e.type,e.color,e.remainEnabled?e.remain:null];return JSON.stringify([t?.state,t?.error?.code,t?.blocked,t?.nozzles,Bn(t?.start),ma(e),e.task?.state,e.start?.state,e.filamentChange?.state,e.activeNozzle?.state,e.toolModule?.state,e.sdCard?.state,e.door?.state,e.topCover?.state,e.ams.map(e=>[e.drying,e.connectedNozzle?.state,e.trays.map(i)]),e.external.map(e=>[e.nozzle,...i(e)])])}const Vo=["low_filament","amount_unknown","color_differs"];function Ko(e,t){const i=new Map(e.filaments.map(({filament:e,trays:i})=>[e,i.find(i=>i.entity_id===t.get(e))?.warnings??[]])),n=[...i.values()].flat().map(({message:e})=>e),a=e.filaments.every(({filament:e,suggested:i})=>t.get(e)===i);return{trays:i,other:[...e.warnings.filter(({code:e,message:t})=>!Vo.includes(e)||a&&!n.includes(t)),...a?[]:Zo(e,t,i)]}}function Zo(e,t,i){return[...new Set(t.values())].flatMap(n=>{const a=e.filaments.filter(({filament:e})=>t.get(e)===n),r=a[0]?.trays.find(({entity_id:e})=>e===n);if(a.length<2||!r||null===r.ams||null===r.remain)return[];if(a.some(({grams:e,filament:t})=>null===e||i.get(t)?.some(({code:e})=>"low_filament"===e)))return[];const o=a.reduce((e,{grams:t})=>e+t,0),s=10*r.remain;return o<=s?[]:[{code:"low_filament",message:`AMS ${r.ams} tray ${r.tray} has ${r.remain}% left, about ${s} g if it was a 1 kg spool. These filaments need ${Math.round(o)} g together.`}]})}function Yo(e,t){switch(e?.state){case"uploading":return{text:"Sending the file"+(null===e.progress?"":`, ${sr(e.progress,t)}`),value:e.progress};case"starting":return{text:"Waiting for the printer to begin",value:100};default:return{text:"Checking the printer",value:0}}}const Jo=({state:e,code:t})=>!("failed"!==e&&"unconfirmed"!==e||"wrong_trays"!==t&&"trays_unknown"!==t);function Qo(e,t,i,n=null){const{state:a,changedAt:r}=e;if(!t||e.taskName!==t||null===i||null===r)return!1;const o="started"===a||Jo(e);return!(!o&&"starting"!==a&&"unconfirmed"!==a)&&(i>r-18e4&&i<r+(o?5e3:6e4)&&(null===n||n>r-5e3))}function Xo(e){const t=e.helper?.start;return!!t&&("started"===t.state||ha(ma(e))&&("starting"===t.state||"unconfirmed"===t.state||Jo(t)))}function es(e){const t=e.title?`“${e.title}”`:"The print";if(Jo(e))return{title:`Check ${e.title?t:"the print"} now`,message:e.message,tone:"failed"===e.state?"error":"warning"};switch(e.state){case"failed":return{title:`${t} did not start`,message:e.message||"Home Assistant gave no reason.",tone:"error"};case"unconfirmed":return{title:`${t} may not have started`,message:e.message||"The printer has not confirmed it. Look at the printer before trying again.",tone:"warning"};case"cancelled":return e.message?{title:`${t} did not start`,message:e.message,tone:"warning"}:null;default:return null}}const ts={nozzleTarget:170,bedTarget:40,chamberTarget:40},is=e=>e.replace("Target",""),ns=e=>/F$/.test(e),as=(e,t)=>ns(t)?Math.round(9*e/5+32):e,rs=(e,t)=>Math.round(ns(t)?5*(e-32)/9:e);function os(e){const{controls:t,helper:i}=e,n=[],a=(a,r,o,s,l,c=!1)=>{const d=`${is(o)}_temperature`,h=!!l&&Qn(l)&&Rn(e,d),p=h?l:t[o];if(!p)return;const m=Xn(p)||"°C",u=Jn(p);n.push({zone:a,label:r,key:o,current:s,report:p,unit:m,selected:c,target:null!==u&&Er(p)?Math.round(u):null,off:as(0,m),warm:as(ts[o],m),max:h?as(i.limits[is(o)],m):Br(p).max,feature:h?d:null})},r=Rn(e,"nozzle_temperature")?Tr(e).nozzles.filter(({side:e,target:t})=>e&&Qn(t)):[];for(const e of r)a(`${e.side}_nozzle`,e.label,"nozzleTarget",e.temperature,e.target,e.selected);if(!r.length){const t=e.activeNozzle?.state,i="left"===t||"right"===t;a(i?`${t}_nozzle`:"nozzle",i?("left"===t?"Left":"Right")+" nozzle":"Nozzle","nozzleTarget",e.nozzle,null,!0)}return a("bed","Bed","bedTarget",e.bed,e.bedTarget),a("chamber","Chamber","chamberTarget",e.chamber,e.chamberTarget),n}function ss(e,t){const{off:i,warm:n,max:a}=e,r=Math.min(a,Math.max(i,Math.round(t)));return"chamber"===e.zone&&e.feature&&r>i&&r<n?n:r}const ls=[{name:"PLA",nozzle:220,bed:60,chamber:0},{name:"PETG",nozzle:245,bed:70,chamber:0},{name:"ASA",nozzle:260,bed:90,chamber:60}];const cs=(e,t)=>os(e).filter(e=>t.has(e.zone)).map(e=>({...e,value:ss(e,t.get(e.zone))}));const ds=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`;const hs={print:"mdi:printer-3d-nozzle-outline",nozzle:"mdi:printer-3d-nozzle-heat-outline",bed:"mdi:radiator",chamber:"mdi:thermometer-lines",filament:"mdi:palette-swatch-outline",load:"mdi:arrow-down-bold-outline",unload:"mdi:arrow-up-bold-outline",drying:"mdi:hair-dryer-outline",fan:"mdi:fan",light:"mdi:lightbulb-outline",camera:"mdi:cctv",power:"mdi:lightning-bolt-outline",energy:"mdi:counter",cost:"mdi:cash",price:"mdi:tag-outline",timelapse:"mdi:movie-open-outline",leveling:"mdi:grid",plate:"mdi:layers-outline",reminder:"mdi:wrench-outline"},ps=(e,t)=>us(t)&&Fn(e,"start_print"),ms=()=>dt({message:"Printer data is unavailable. It will return when the entity reconnects.",tone:"warning"}),us=e=>!1!==e?.show_controls;function fs(e){return"on"===e.hybridBlocked?.state?"The hybrid cloud connection blocks commands. Use the local connection in the Bambu Lab integration.":e.deviceId?"Turn on Developer LAN mode on the printer, then reload the Bambu Lab integration in Home Assistant.":"The status entity is not linked to a printer device in Home Assistant, so the card cannot tell which commands belong to it."}function gs(e){const t=Pr(e);return"ready"===t?K:dt("offline"===t?{message:"The printer is offline. Commands return when it reconnects.",tone:"warning"}:{title:"Printer commands are off",message:fs(e),tone:"warning"})}const ys=e=>Ua(e)?`The printer reports a fire. ${Ia}`:null;function vs(e){const t=ma(e),i=ys(e);return i||(Ho(e)?"Available when the calibration is done.":ua(t)||"paused"===t?"Available when no print is running.":Bn(e.helper?.start)?"Wait: a print is being started.":jr(e)?"Answer the printer's filament question first.":Nr(e)?`Wait for the filament change: ${va(e.filamentChange?.state).toLowerCase()}.`:pa(t)?null:"Available when the printer is idle.")}const bs=e=>W`<span
  class="tray-swatch ${e.className??"family-row-disc"} ${e.empty?"empty":e.colors.length?"":"none"}"
  style=${ba(e.empty?[]:e.colors)}
  aria-hidden="true"
></span>`;function xs(e){return W`<label class="family-check check-row">
    ${rt({icon:e.icon})}<span class="check-copy">${e.label}${e.note?W`<small>${e.note}</small>`:""}</span>
    <input
      type="checkbox"
      .checked=${ft(e.checked)}
      ?disabled=${e.disabled}
      @change=${t=>e.onChange(t.target.checked)}
    />
  </label>`}function ws(e,t){if("—"===e)return{note:[At,t].filter(Boolean).join(" · ")};const[,i,n]=/^(.*\d)\s(\D+)$/.exec(e)??[];return i?{value:i,unit:n,note:t}:{value:e,note:t}}const $s={silent:["50%","mdi:speedometer-slow"],standard:["100%","mdi:speedometer-medium"],sport:["124%","mdi:speedometer"],ludicrous:["166%","mdi:rocket-launch-outline"]},ks={nozzleTarget:hs.nozzle,bedTarget:hs.bed,chamberTarget:hs.chamber},_s={heatbed_light:"mdi:led-strip-variant",prompt_sound:"mdi:volume-high",enable_camera:hs.camera,image_sensor_camera:"mdi:camera-outline"},zs={bed_leveling:["Bed levelling","Measures the plate, for an even first layer.",hs.leveling],vibration:["Vibration","Less ripple next to sharp corners. The head shakes and is loud.","mdi:vibrate"],motor_noise:["Motor noise","Quieter motors.","mdi:volume-low"],nozzle_offset:["Nozzle offset","Lines up the left and the right nozzle.","mdi:arrow-left-right"],high_temperature_bed:["High-temperature bed","Measures the plate while it is hot, for materials that need it.",hs.bed]},Ss=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));class Cs{constructor(e,t,i){this.host=e,this.flow=t,this.context=i,this.began=null,this.rested=!1,this.heat=new Map,this.heatSent=new Map,this.pressed="",this.fans=new Map,this.fansSent=new Map,this.jogStep=10,this.calibrations=new Set,this.plateIsEmpty=!1,this.skipIds=new Set,this.commands=new _r(e,()=>({hass:i.hass(),printer:i.printer()}))}reset(){this.commands.reset(),this.closed()}closed(){this.confirmation=void 0,this.heat.clear(),this.heatSent.clear(),this.typing=void 0,this.snapshotDraft=void 0,this.clearCalibration(),this.fans.clear(),this.fansSent.clear(),this.skipIds.clear()}settle(){this.commands.settle();const e=this.context.printer();if(!e)return;const t=os(e);for(const[e,i]of this.heat){const n=t.find(t=>t.zone===e);(!n||n.target===i||this.heatSent.get(e)===i&&Gr(n.report,i))&&(this.heat.delete(e),this.heatSent.delete(e))}Jn(e.controls.snapshotInterval)===this.snapshotDraft&&(this.snapshotDraft=void 0);const i=ma(e);if(pa(i)&&(this.rested=!0),!ha(i))return;this.plateIsEmpty=!1;const n=Zn(e.start?.state);(this.rested||null!==n&&null!==this.began&&n!==this.began)&&this.dismiss("error","job","answer"),this.rested=!1,null!==n&&(this.began=n)}dismiss(...e){for(const[t]of e.flatMap(e=>this.commands.sectionOutcomes(e)))this.commands.dismiss(t)}filamentQuestion(){const e=this.context.printer();return e&&(jr(e)||this.commands.pending("answer"))?this.commands.pending("answer")?dt({title:"Loading filament",message:"Waiting for the printer…",tone:"neutral",icon:hs.load}):dt({title:"Is filament coming out of the nozzle?",message:"The printer is waiting for an answer. Look at the nozzle first.",tone:"warning",action:{label:"Yes, it is out",onClick:()=>{this.commands.send(eo(e,"done"))}},actions:[{label:"No, retry",onClick:()=>{this.commands.send(eo(e,"retry"))}}]}):K}jobRow(e={}){const t=this.context.printer();if(!t)return K;const{controls:i}=t,n=ma(t),a=!1===e.feedback?K:this.feedback("job","answer");if(!Ir(t))return a;const r=["job.pause","job.resume","job.stop"].some(e=>this.commands.pending(e)),o="paused"===n,s=Ho(t),l=e.more&&!s;return W`<div class="job-controls">
        ${lt(o?{label:"Resume",icon:"mdi:play",emphasis:"primary",hasPopup:t.helper?.error?"dialog":void 0,pending:this.commands.pending("job.resume"),pendingLabel:"Resuming…",disabled:r||!Er(i.resume)||Ua(t),onClick:e=>this.resume(e)}:{label:"Pause",icon:"mdi:pause",hasPopup:"dialog",pending:this.commands.pending("job.pause"),pendingLabel:"Pausing…",disabled:r||!Er(i.pause),onClick:e=>this.confirmJob("pause",e)})}
        ${lt({label:"Stop",icon:"mdi:stop",emphasis:"destructive",hasPopup:"dialog",ariaLabel:s?"Stop calibration":"Stop print",pending:this.commands.pending("job.stop"),pendingLabel:"Stopping…",disabled:this.commands.pending("job.stop")||!Er(i.stop),onClick:e=>this.confirmJob("stop",e)})}
        ${l&&i.speed?lt({label:Er(i.speed)?va(i.speed.state):"Speed",ariaLabel:Er(i.speed)?`Print speed: ${va(i.speed.state)}`:"Print speed",icon:"mdi:speedometer",hasPopup:"dialog",pending:this.commands.pending("job.speed"),pendingLabel:"Changing…",disabled:!Er(i.speed),onClick:e=>this.context.open("speed",e?.currentTarget)}):K}
        ${l&&Co(t)?lt({label:"Skip objects",icon:"mdi:layers-remove",hasPopup:"dialog",pending:this.commands.pending("job.skip"),pendingLabel:"Skipping…",disabled:r,onClick:e=>this.openSkip(e)}):K}
      </div>
      ${a}`}openSkip(e){this.skipIds.clear(),this.context.open("skip",e?.currentTarget)}resume(e){const t=this.context.printer(),i=t&&Hr(t,"resume");if(!t||!i)return;const n=t.helper?.error,a=n&&Hn(n,n.answers.find(({action:e})=>"resume"===e)??{action:"resume",atPrinter:!0});a?this.confirm({...a,action:"Resume",icon:"mdi:play",command:{...i,allowed:e=>e.helper?.error?.code===n.code&&i.allowed(e)}},e?.currentTarget):this.commands.send(i)}confirmJob(e,t){const i=this.context.printer(),n=i&&Hr(i,e);if(!i||!n)return;const a=t?.currentTarget;if(Ho(i))return void this.confirm("stop"===e?{title:"Stop calibration?",body:"The calibration ends unfinished. You can start it again.",action:"Stop calibration",icon:"mdi:stop",destructive:!0,command:{...n,label:"Stop calibration"}}:{title:"Pause calibration?",body:"The calibration waits until you resume it.",action:"Pause calibration",icon:"mdi:pause",command:n},a);const r=Qn(i.task)&&this.context.printTitle(i.task.state,Zn(i.start?.state)),o=r?`“${r}”`:"The current print";this.confirm("stop"===e?{title:"Stop print?",body:`${o} will be cancelled. A stopped print cannot be continued.`,action:"Stop print",icon:"mdi:stop",destructive:!0,command:n}:{title:"Pause print?",body:`${o} will pause where it is. A long pause can leave a visible line on the part.`,action:"Pause print",icon:"mdi:pause",command:n},a)}view(e){const t=this.context.printer();if(!t)return{title:"control"===e?"Control":"Printer",content:ms()};switch(e){case"confirm":return this.confirmView(t);case"skip":return this.skipView(t);case"speed":return this.speedView(t);case"device":return{title:"Fans, sound and camera",content:this.deviceContent(t)};case"calibrate":return this.calibrateView(t);default:return{title:"Control",content:this.controlContent(t)}}}confirm(e,t){this.confirmation=e,this.context.open("confirm",t)}leave(e=1){for(let t=0;t<e;t++){if(!this.flow.canBack)return void this.flow.close();this.flow.back()}}confirmView(e){const t=this.confirmation;if(!t)return{title:"Confirm",content:K};const i=[t.command,...t.more??[]],n=i.every(t=>t.allowed(e));return{title:t.title,describedBy:"printer-confirm-description",equalFooter:!0,content:W`<div class="confirm-copy">
        <p id="printer-confirm-description" class="family-message">${t.body}</p>
        ${n?K:dt({message:"The printer's state has changed. This action no longer applies.",tone:"warning"})}
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.leave(),initialFocus:!0})}
        ${lt({label:t.action,icon:t.icon,disabled:!n,emphasis:t.destructive?"destructive":"primary",onClick:()=>{if(this.confirmation===t&&"confirm"===this.flow.current){this.confirmation=void 0,this.leave(t.back??1),t.onSend?.();for(const e of i)this.commands.send(e)}}})}`}}feedback(...e){const t=e.flatMap(e=>this.commands.sectionOutcomes(e));return t.length?W`<div class="feedback">
      ${t.map(([e,t])=>dt({message:t.message,tone:t.tone,icon:"neutral"===t.tone?ve.details:void 0,action:{label:"Dismiss",onClick:()=>this.commands.dismiss(e)}}))}
    </div>`:K}section(e,t){const i=t.filter(e=>e!==K);return i.length?W`<section class="family-surface family-group"><h3>${e}</h3>${i}</section>`:K}choiceRow(e,t,i,n,a,r=e){return yt({label:e,icon:t,className:"choice-row",control:vt({label:r,value:i.state,activation:"manual",pending:this.commands.pending(n)&&this.pressed,disabled:!Er(i),options:Zr(i).map(e=>({value:e,label:va(e)})),onChange:e=>{this.pressed=e,this.commands.send(a(e))}})})}controlContent(e){const t="ready"===Pr(e),{lights:i,switches:n,fans:a}=e.controls,r=this.commands.pending("calibrate"),o=[...t||i.length||n.length||a.length?[{label:"Fans, sound and camera",icon:hs.fan,onClick:e=>this.openPage("device",e)}]:[],...t&&vo.some(t=>Fn(e,`calibrate_${t}`))?[{label:"Calibrate",icon:"mdi:tune-vertical",pending:r,secondary:r?"Starting…":void 0,onClick:e=>{this.clearCalibration(),this.openPage("calibrate",e)}}]:[]],s=t&&e.helper?jn(e.helper):null;return W`<div class="modal-content family-tile-group">
      ${gs(e)}
      ${s?dt({title:"Some commands are off",message:s,tone:"warning"}):K}
      ${this.filamentQuestion()}
      ${t?W`${this.heatSection(e)} ${e.deviceId?this.motionSection(e):K}`:K}
      ${o.length?Ht({label:"More control",items:o}):K}
      ${this.feedback("calibrate")}
    </div>`}openPage(e,t){this.context.open(e,t.currentTarget)}speedView(e){const{speed:t}=e.controls;return{title:"Print speed",content:W`<div class="modal-content family-tile-group">
        ${Er(t)&&"ready"===Pr(e)?W`<div class="family-tile-grid" role="group" aria-label="Print speed">
                ${Zr(t).map(i=>this.speedTile(e,t,i))}
              </div>
              <p class="family-hint">100% is the speed the print was sliced for. Faster is louder and can look rougher.</p>`:dt({message:"Speed can be changed while the printer is printing.",tone:"neutral",icon:"mdi:speedometer"})}
        ${this.feedback("job")}
      </div>`}}speedTile(e,t,i){const[n,a]=$s[i]??["","mdi:speedometer"],r=va(i),o=this.commands.pending("job.speed");return Ot({label:r,icon:a,state:n,tone:"active",ariaLabel:`${r} ${n}`.trim(),title:`${r} ${n}`.trim(),pressed:t.state===i,pending:o&&this.pressed===i,pendingLabel:"Changing…",disabled:o,onClick:()=>{t.state!==i&&(this.pressed=i,this.commands.send(Kr("job.speed",`${r} speed`,"speed",i,e)))}})}degrees(e,t){return`${tr(e,0,this.context.format())} ${t}`}heatChanges(e){return new Map(e.flatMap(e=>{const t=this.heat.get(e.zone);return void 0===t||t===e.target?[]:[[e.zone,t]]}))}heatSection(e){const t=os(e);if(!t.length)return K;const i=this.heatChanges(t),n=this.commands.pending("temperature"),a=function(e){return new Map(e.filter(({target:e,off:t})=>null!==e&&e>t).map(({zone:e,off:t})=>[e,t]))}(t),r=t.find(({key:e,selected:t})=>"nozzleTarget"===e&&t),o=({zone:e,target:t})=>this.heat.get(e)??t,s=t.some(({zone:e,off:t})=>(i.get(e)??t)>t)?ys(e):null;return W`<section class="family-surface family-group" aria-labelledby="heat-heading">
      <div class="group-head">
        <h3 id="heat-heading">Heat</h3>
        ${a.size?lt({label:"All off",ariaLabel:"Turn all heating off",hasPopup:"dialog",disabled:n,onClick:e=>this.setHeat(a,e,!0)}):K}
      </div>
      ${r?W`<div class="heat-presets" role="group" aria-label="Fill in temperatures">
            ${ls.map(e=>{const i=function(e,t){return new Map(e.filter(({key:e,selected:t})=>"nozzleTarget"!==e||t).map(e=>[e.zone,ss(e,as(t[is(e.key)],e.unit))]))}(t,e);return function(e){const t=e.pending?at():nt(e.icon);return W`<button
    type="button"
    class="family-action family-toggle ${e.className||""}"
    aria-pressed=${e.pressed?"true":"false"}
    title=${e.title||e.label}
    aria-label=${Qe(e.ariaLabel)}
    ?disabled=${!!e.disabled&&!e.pending}
    aria-disabled=${e.disabled||e.pending?"true":"false"}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.pending?K:e.onClick}
  >
    ${t}<span>${e.label}</span>
  </button>`}({label:e.name,ariaLabel:`${e.name}: fill in ${t.filter(({zone:e})=>i.has(e)).map(e=>`${e.label.toLowerCase()} ${this.target(e,i.get(e.zone))}`).join(", ")}`,pressed:t.every(e=>!i.has(e.zone)||i.get(e.zone)===o(e)),disabled:n,onClick:()=>{for(const[e,t]of i)this.heat.set(e,t);this.host.requestUpdate()}})})}
          </div>`:K}
      ${t.map(e=>this.heatRow(e,n))}
      ${r&&"nozzle"!==r.zone&&!r.feature?W`<p class="family-hint">Only the active nozzle can be set, now the ${r.label.toLowerCase()}.</p>`:K}
      ${i.size?W`<div class="heat-set">
            <p class="family-hint">${s??"Not sent to the printer yet."}</p>
            ${lt({label:"Set",primary:!0,pending:n,pendingLabel:"Setting…",disabled:!!s,ariaLabel:`Set ${t.filter(({zone:e})=>i.has(e)).map(e=>`${e.label.toLowerCase()} to ${this.target(e,i.get(e.zone))}`).join(", ")}`,onClick:e=>this.setHeat(i,e)})}
          </div>`:K}
      ${this.feedback("temperature")}
    </section>`}target({off:e,unit:t},i){return i<=e?"off":this.degrees(i,t)}heatRow(e,t){const{zone:i,label:n,current:a,target:r,off:o,unit:s,max:l}=e,c=this.heat.get(i)??r??o,d=e=>{this.heat.set(i,e),this.host.requestUpdate()},h=Jn(a),p=null!==r&&r>o,m=null===r?"target unavailable":c!==r?`target ${this.target(e,r)}`:p&&null!==h&&h<r-3?"heating":"",u=c<=o&&this.typing!==i;return yt({label:n,icon:ks[e.key],on:p,activeTone:"heat",secondary:`${null===h?"Temperature unavailable":`Now ${this.degrees(h,Xn(a)||"°C")}`}${m?`, ${m}`:""}`,className:"heat-row",control:gt({label:`${n} target`,value:String(c),unit:u?"Off":s,className:u?"off":"",canDecrease:c>o,canIncrease:c<l,disabled:null===r,pending:t&&this.heatSent.has(i),onStep:t=>d(function(e,t,i){const{off:n,warm:a,max:r}=e;if(i>0)return Math.min(r,t<a?a:5*Math.floor(t/5)+5);const o=5*Math.ceil(t/5)-5;return o<a?n:o}(e,c,t)),field:{value:u?void 0:c,min:o,max:l,step:1,onInput:e=>{this.typing=i,d(e)},onChange:t=>{this.typing=void 0,d(ss(e,t))}}})})}setHeat(e,t,i=!1){const n=this.context.printer();if(!n)return;const a=new Map(e),[r,...o]=function(e,t){const i=cs(e,t),n=i.filter(({feature:e})=>e),a=i.filter(({feature:e})=>!e).map(({key:t,label:i,value:n})=>Vr(`temperature.${t}`,`${i} target`,t,n,e));return n.length&&a.unshift(Un(e,{id:"temperature.set",label:1===n.length?`${n[0].label} target`:"Temperatures",feature:n[0].feature,service:"set_temperatures",data:Object.fromEntries(n.map(({zone:e,value:t,unit:i})=>[e,rs(t,i)])),allowed:e=>n.every(({feature:t})=>Rn(e,t)),confirmed:e=>{const t=os(e);return n.every(({zone:e,value:i})=>Gr(t.find(t=>t.zone===e)?.report,i))}})),a.filter(e=>!!e)}(n,a);if(!r)return;const s=()=>{i&&this.heat.clear(),this.heatSent.clear();for(const e of os(n)){if(!a.has(e.zone))continue;const t=ss(e,a.get(e.zone));this.heat.set(e.zone,t),this.heatSent.set(e.zone,t)}this.typing=void 0},l=function(e,t,i=!1){const n=cs(e,t),a=ha(ma(e))?n.filter(({zone:e,value:t,target:i})=>"chamber"!==e&&t<(i??0)):[],r=n.find(({zone:e,value:t,unit:i})=>"chamber"===e&&rs(t,i)>=40);if(!i&&!a.length&&!r)return null;const o=({value:e,off:t,unit:i})=>e<=t?"off":`${e} ${i}`,s=os(e).map(({zone:e})=>e),l=!i||s.includes("nozzle")?[]:Tr(e).nozzles.filter(({side:e,heated:t})=>e&&t&&!s.includes(`${e}_nozzle`)),[c,...d]=n,h=c?.label.toLowerCase(),p=[a.some(({key:e})=>"nozzleTarget"===e)?"stop filament from flowing":"",a.some(({zone:e})=>"bed"===e)?"make the part come loose":""].filter(Boolean),m=[i?`The ${ds(n.map(({label:e})=>e.toLowerCase()))} cool${d.length?"":"s"} down.`:d.length?`This sets the ${ds(n.map(e=>`${e.label.toLowerCase()} to ${o(e)}`))}.`:"",...l.map(({label:e,target:t})=>`The ${e.toLowerCase()} stays at ${Jn(t)} ${Xn(t)||"°C"}. Turn it off at the printer, or here once it is the active nozzle.`),p.length?Ho(e)?"A calibration is in progress. It can fail with less heat.":`A print is in progress. Less heat can ${ds(p)} and ruin the print.`:"",r?"The chamber stays warm until it is turned off. PLA and PETG can soften and clog a nozzle in a warm chamber.":""].filter(Boolean).join(" "),[u,f]=i?["Turn all heating off?","Turn all off"]:d.length?["Change the temperatures?","Set temperatures"]:r?[`Heat the chamber to ${o(c)}?`,"Heat the chamber"]:"off"===o(c)?[`Turn off ${h} heating?`,"Turn off heating"]:[`Lower ${h} target?`,`Lower to ${o(c)}`];return{title:u,body:m,action:f,destructive:a.length>0}}(n,a,i);if(l)this.confirm({...l,command:r,more:o,onSend:s},t?.currentTarget);else{s();for(const e of[r,...o])this.commands.send(e)}}deviceContent(e){const t="ready"===Pr(e),{lights:i,switches:n}=e.controls,a=[...i.map(e=>({kind:"lights",item:e})),...n.map(e=>({kind:"switches",item:e}))],r=({item:{entity:e}})=>Er(e)&&"on"!==e.state&&"off"!==e.state,o=[...a.filter(e=>!r(e)).map(({kind:e,item:t})=>this.deviceTile(e,t)),...t?this.machineTiles(e):[]];return W`<div class="modal-content family-tile-group">
      ${gs(e)}
      ${o.length?W`<div class="family-tile-grid">${o}</div>`:K}
      ${a.some(r)?W`<section class="family-surface family-group" aria-label="Without a reported state">
            ${a.filter(r).map(({kind:e,item:t})=>this.silentRow(e,t))}
          </section>`:K}
      ${this.feedback("device","machine")}
      ${t?W`${this.airSection(e)} ${this.cameraSection(e)}`:K}
    </div>`}airSection(e){const{airduct:t,fans:i}=e.controls;return this.section("Fans and air",[...i.map(e=>this.fanRow(e)),t?Er(t)?this.choiceRow("Air path","mdi:weather-windy",t,"air.duct",t=>Kr("air.duct",`Air path ${t}`,"airduct",t,e)):yt({label:"Air path",icon:"mdi:weather-windy",secondary:"The printer controls the air path in this mode.",control:K}):K,this.feedback("air")])}fanRow(e){const t=Yr(e.entity),i=`air.${e.key}`,n=this.fans.get(e.key)??(this.commands.pending(i)?this.fansSent.get(e.key):void 0)??t??0,a=()=>{const t=this.fans.get(e.key);void 0!==t&&setTimeout(()=>{this.fans.get(e.key)===t&&(this.fans.delete(e.key),this.host.requestUpdate())},100)};return W`<div @pointerup=${a} @pointercancel=${a} @focusout=${a}>
      ${function(e){const t=e.min??0,i=e.max??100,n=e=>`--family-range-fill: ${i>t?Math.min(1,Math.max(0,(e-t)/(i-t))):0}`,a=(t,i)=>{const a=t.target;e.pending?a.value=String(e.value):i?.(Number(a.value)),a.setAttribute("style",n(Number(a.value)))};return W`<label
    class="family-range ${e.icon?"with-disc":""} ${e.className||""}"
    aria-busy=${e.pending?"true":"false"}
  >
    ${rt(e)}<span class="family-range-head"
      ><span class="family-range-label">${e.label}</span
      ><span class="family-range-value"
        >${e.pending?at():K}<strong>${e.valueText}</strong></span
      ></span
    >
    <input
      type="range"
      aria-label=${e.label}
      aria-valuetext=${e.valueText}
      min=${t}
      max=${i}
      step=${e.step??1}
      .value=${ft(String(e.value))}
      style=${ft(n(e.value))}
      ?disabled=${!!e.disabled}
      aria-disabled=${e.disabled||e.pending?"true":"false"}
      @input=${t=>a(t,e.onInput)}
      @change=${t=>a(t,e.onChange)}
    />
  </label>`}({label:e.label,icon:hs.fan,on:!!n&&Er(e.entity),activeTone:"active",value:n,step:10,valueText:Er(e.entity)?n?`${n}%`:"Off":"Unavailable",disabled:!Er(e.entity),pending:this.commands.pending(i),onInput:i=>{i===t?this.fans.delete(e.key):this.fans.set(e.key,i),this.host.requestUpdate()},onChange:t=>{this.fans.delete(e.key),this.fansSent.set(e.key,t),this.commands.send(function(e,t){const i=Math.min(100,Math.max(0,10*Math.round(t/10)));return{id:`air.${e.key}`,label:`${e.label} fan`,domain:"fan",service:"set_percentage",data:{entity_id:e.entity.entity_id,percentage:i},allowed:t=>Lr(t)&&Er(Jr(t.controls.fans,e.key)),confirmed:t=>Yr(Jr(t.controls.fans,e.key))===i}}(e,t)),this.host.requestUpdate()}})}
    </div>`}deviceIcon(e,{key:t}){return _s[t]??("lights"===e?hs.light:"mdi:toggle-switch-outline")}deviceTile(e,t){const{entity:i,label:n}=t,a="on"===i.state;return Ot({label:n,icon:this.deviceIcon(e,t),pressed:a,unavailable:!Er(i),pending:this.commands.pending(`device.${t.key}`),pendingLabel:"Updating…",title:`Turn ${n.toLowerCase()} ${a?"off":"on"}`,onClick:()=>{this.commands.send(Qr(e,t,!a))}})}silentRow(e,t){const{label:i}=t,n=`device.${t.key}`,a=this.commands.pending(n);return yt({label:i,icon:this.deviceIcon(e,t),secondary:"The printer does not report its state",control:W`${[!0,!1].map(r=>lt({label:r?"On":"Off",ariaLabel:`Turn ${r?"on":"off"} ${i.toLowerCase()}`,pending:a&&this.pressed===`${n} ${r}`,disabled:a,onClick:()=>{this.pressed=`${n} ${r}`,this.commands.send(Qr(e,t,r))}}))}`})}cameraSection(e){const{liveView:t,snapshotInterval:i}=e.controls;return this.section("Camera",[Er(t)?this.choiceRow("Live view",hs.camera,t,"camera.live",t=>Kr("camera.live","Live view","liveView",t,e),"Live view camera"):K,i?this.snapshotRow(e,i):K,this.feedback("camera")])}snapshotRow(e,t){const i=Jn(t)??0,{min:n,max:a}=Br(t),r=this.snapshotDraft??i,o=this.commands.pending("camera.snapshot"),s=e=>{this.snapshotDraft=e,this.host.requestUpdate()},l=e=>s(Ss(e,n,a));return yt({label:"Print snapshots",icon:"mdi:camera-timer",secondary:i?`Every ${lr(1e3*i)} while printing`:"Off. Set the seconds between pictures.",className:"snapshot-row",control:W`${gt({label:"Print snapshot interval",value:String(r),unit:Xn(t)||"s",canDecrease:r>n,canIncrease:r<a,disabled:!Er(t),pending:o,onStep:e=>l(r+30*e),field:{value:r,min:n,max:a,step:1,onInput:s,onChange:l}})}
        ${lt({label:"Set",ariaLabel:`Set print snapshot interval to ${r} seconds`,primary:r!==i,pending:o,pendingLabel:"Setting…",disabled:!Er(t)||r===i,onClick:()=>{this.commands.send(Vr("camera.snapshot","Print snapshot interval","snapshotInterval",Ss(r,n,a),e))}})}`})}motionSection(e){const t=Dr(e),i=this.commands.pending("move"),n=vs(e),a=/^A\d/i.test(e.model)?"nozzle":"bed",r=Math.min(this.jogStep,10),o=(n,a,o,s,l)=>{const c="Z"===n?r:this.jogStep;return W`<button
        type="button"
        class="jog-button"
        style=${`grid-area:${l}`}
        data-jog=${l}
        aria-label=${`${o} ${c} mm`}
        title=${`${o} ${c} mm`}
        ?disabled=${!t}
        aria-disabled=${!t||i?"true":"false"}
        @click=${()=>{this.commands.pending("move")||this.commands.send(function(e,t,i){const n="Z"===t?10:100;return!e.deviceId||!Number.isInteger(i)||!i||Math.abs(i)>n?null:io("move.jog",`Move ${t}`,"move_axis",{device_id:e.deviceId,axis:t,distance:i},{allowed:Dr})}(e,n,a*c))}}
      ><ha-icon .icon=${s} aria-hidden="true"></ha-icon></button>`},s=Or(e),l=e.activeNozzle?.state,c="left"===l||"right"===l?`the ${l} nozzle`:"the nozzle";return W`<section class="family-surface family-group" aria-labelledby="move-heading">
      <div class="group-head">
        <h3 id="move-heading">Move</h3>
        ${vt({label:"Movement step",value:String(this.jogStep),disabled:!t,className:"jog-step",options:Mr.map((e,t)=>({value:String(e),label:t===Mr.length-1?`${e} mm`:String(e)})),onChange:e=>{this.jogStep=Number(e),this.host.requestUpdate()}})}
      </div>
      ${n?W`<p class="family-hint">${n}</p>`:K}
      <div class="jog">
        <div class="jog-pad">
          ${o("Y",1,"Move back","mdi:chevron-up","back")}
          ${o("X",-1,"Move left","mdi:chevron-left","left")}
          <button
            type="button" class="jog-button home" style="grid-area:home" data-jog="home" aria-label="Home all axes" title="Home all axes"
            aria-haspopup="dialog" ?disabled=${!t||i}
            @click=${()=>this.confirmHome(e)}
          ><ha-icon icon="mdi:home-outline" aria-hidden="true"></ha-icon></button>
          ${o("X",1,"Move right","mdi:chevron-right","right")}
          ${o("Y",-1,"Move forward","mdi:chevron-down","front")}
        </div>
        <div class="jog-z" role="group" aria-label=${`Move ${a} up or down`}>
          ${o("Z",-1,`Move ${a} up`,"mdi:chevron-up","up")}
          <span>${va(a)}${r<this.jogStep?W`<small>${r} mm at most</small>`:K}</span>
          ${o("Z",1,`Move ${a} down`,"mdi:chevron-down","down")}
        </div>
      </div>
      ${t?W`<p class="family-hint">Home first if the printer was switched off.</p>`:K}
      <div class="control-part">
        ${this.nozzleChoice(e,l)}
        <div class="equal-actions">
          ${[["Extrude","Push filament",hs.load],["Retract","Pull back",hs.unload]].map(([t,n,a])=>lt({label:n,icon:a,title:`${n}: 10 mm through ${c}`,pending:this.commands.pending(`move.${t.toLowerCase()}`),pendingLabel:"Sending…",disabled:!s||i,onClick:()=>{this.commands.send(function(e,t){return e.deviceId?io(`move.${t.toLowerCase()}`,"Extrude"===t?"Push filament":"Pull back","extrude_retract",{device_id:e.deviceId,type:t},{allowed:Or,response:!0}):null}(e,t))}}))}
        </div>
        <p class="family-hint">${s||!t?`10 mm through ${c}.`:`Heat ${c} to 170 °C or more to move filament.`}</p>
      </div>
      ${this.feedback("move")}
    </section>`}nozzleChoice(e,t){if(!Fn(e,"select_nozzle")||!e.leftNozzle||!e.rightNozzle)return K;const i=["left","right"].find(e=>this.commands.pending(`move.nozzle_${e}`));return yt({label:"Nozzle in use",icon:hs.print,control:vt({label:"Nozzle in use",value:t,pending:i,activation:"manual",disabled:!yo(e)||!i&&this.commands.pending("move"),options:[{value:"left",label:"Left"},{value:"right",label:"Right"}],onChange:t=>{this.commands.send(function(e,t){return Un(e,{id:`move.nozzle_${t}`,label:`Use the ${t} nozzle`,feature:"select_nozzle",service:"select_nozzle",data:{nozzle:t},allowed:yo,confirmed:e=>e.activeNozzle?.state===t,timeoutMs:8e4})}(e,t))}})})}confirmHome(e){const t=function(e){return e.deviceId?io("move.home","Home","move_axis",{device_id:e.deviceId,axis:"Home"},{allowed:Dr}):null}(e);t&&this.confirm({title:"Home the printer?",body:"The head and the bed move, and the plate comes up to the nozzle. Take any finished print off the plate and close the door first.",action:"Home",icon:"mdi:home",command:t})}machineTiles(e){const{beep:t,silence:i,alarm:n,refresh:a}=e.controls,r=(t,i,n,a,r)=>a?[Ot({label:i,icon:n,title:i,hasPopup:r&&"dialog",disabled:!Er(a),pending:this.commands.pending(`machine.${t}`),pendingLabel:"Sending…",onClick:r??(()=>{this.commands.send(Xr(e,t))})})]:[];return[...r("beep","Beep","mdi:bullhorn-outline",t),...r("alarm","Fire alarm sound","mdi:alarm-light-outline",n,()=>{const t=Xr(e,"alarm");t&&this.confirm({title:"Play the fire alarm sound?",body:"The printer sounds its loud fire alarm until you choose Silence. It does not detect or report a fire.",action:"Play alarm",icon:"mdi:alarm-light-outline",command:t})}),...r("silence","Silence","mdi:volume-off",i),...r("refresh","Refresh data","mdi:refresh",a)]}clearCalibration(){this.calibrations.clear(),this.plateIsEmpty=!1}calibrateView(e){const t=vo.filter(t=>Fn(e,`calibrate_${t}`)),i=bo(e),n=e=>"high_temperature_bed"===e&&i,a=t.filter(e=>this.calibrations.has(e)&&!n(e)),r=function(e,t,i){return t.length&&i?Un(e,{id:"calibrate.start",label:"Calibration",feature:`calibrate_${t[0]}`,service:"calibrate",data:{...Object.fromEntries(t.map(e=>[e,!0])),plate_is_empty:!0},allowed:e=>Dr(e)&&t.every(t=>Fn(e,`calibrate_${t}`))&&(!t.includes("high_temperature_bed")||!bo(e)),confirmed:e=>ha(ma(e)),timeoutMs:8e4}):null}(e,a,this.plateIsEmpty),o=(e.helper&&jn(e.helper))??vs(e),s=o??(a.length?this.plateIsEmpty?null:"Look at the plate, then tick the box.":"Choose what to calibrate.");return{title:"Calibrate",equalFooter:!0,content:W`<div class="modal-content family-tile-group">
        ${o?dt({message:o,tone:"warning"}):K}
        <section class="family-surface family-group" role="group" aria-label="What to calibrate">
          ${t.map(e=>{const[t,i,r]=zs[e];return xs({label:t,icon:r,checked:a.includes(e),disabled:!!o||n(e),note:n(e)?"Unload the filament from both nozzles first.":i,onChange:t=>{t?this.calibrations.add(e):this.calibrations.delete(e),this.host.requestUpdate()}})})}
        </section>
        <section class="family-surface family-group">
          ${xs({label:"The build plate is in place and empty",icon:hs.plate,checked:this.plateIsEmpty,disabled:!!o,note:"The printer does not look. Anything left on the plate can damage it.",onChange:e=>{this.plateIsEmpty=e,this.host.requestUpdate()}})}
        </section>
        <p class="family-hint">The printer runs this as a job: it moves and heats, and cannot print until it is done. Stop is on the main view.</p>
        ${s&&!o?W`<p class="family-hint" role="status">${s}</p>`:K}
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.leave()})}
        ${lt({label:"Start",ariaLabel:"Start calibration",primary:!0,disabled:!!s||!r?.allowed(e),onClick:()=>{this.leave(),this.clearCalibration(),this.commands.send(r)}})}`}}skipView(e){const t=So(e),i=Co(e),n=t.filter(e=>!e.skipped),a=n.filter(e=>this.skipIds.has(e.id)),r=a.length>=n.length-1;return{title:"Skip objects",equalFooter:!0,content:W`<div class="modal-content family-tile-group">
        ${i?K:dt({message:"Objects can be skipped while a print with several objects is running.",tone:"warning"})}
        <section class="family-surface family-group" role="group" aria-label="Objects">
          ${t.map(e=>{const t=e.skipped||this.skipIds.has(e.id);return xs({label:e.name,icon:"mdi:cube-outline",note:e.skipped?"Already skipped":`ID ${e.id}`,checked:t,disabled:!i||e.skipped||!t&&r,onChange:t=>{t?this.skipIds.add(e.id):this.skipIds.delete(e.id),this.host.requestUpdate()}})})}
        </section>
        <p class="family-hint">Choose the objects to leave unfinished. At least one must remain; to give up all of them, stop the print.</p>
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.leave()})}
        ${lt({label:a.length>1?`Skip ${a.length} objects`:"Skip object",emphasis:"destructive",hasPopup:"dialog",disabled:!i||!a.length,onClick:()=>{const t=function(e,t){const i=So(e),n=i.filter(e=>t.includes(e.id)&&!e.skipped),a=i.filter(e=>!e.skipped&&!t.includes(e.id));if(!e.deviceId||!n.length||!a.length)return null;const r=e.task?.state,o=e.start?.state,s=i.filter(e=>e.skipped||n.includes(e)).map(e=>e.id);return io("job.skip",1===n.length?"Skip object":"Skip objects","skip_objects",{device_id:e.deviceId,objects:s.join(",")},{allowed:e=>{const t=So(e);return Co(e)&&e.task?.state===r&&e.start?.state===o&&n.every(e=>t.some(t=>t.id===e.id&&t.name===e.name))&&t.some(e=>!e.skipped&&!s.includes(e.id))},confirmed:e=>{const t=So(e);return n.every(e=>t.find(t=>t.id===e.id)?.skipped)},timeoutMs:45e3})}(e,a.map(e=>e.id));t&&this.confirm({title:a.length>1?`Skip ${a.length} objects?`:"Skip this object?",body:`${a.map(e=>e.name).join(", ")} will stay unfinished. This cannot be undone. ${n.length-a.length===1?"One object keeps printing.":n.length-a.length+" objects keep printing."}`,action:a.length>1?"Skip objects":"Skip object",destructive:!0,command:t,back:2})}})}`}}}class Ts{constructor(e,t){this.host=e,this.context=t,this.unfolded=new Set}closed(){this.unfolded.clear()}view(){return{title:"Printer details",content:this.context.printer()?this.content():ms()}}dataRow(e,t,i){const n="—"===t;return n&&(t=At),st({label:e,value:t,missing:n,...i&&this.context.hass()?.states[i]?{hasPopup:"dialog",ariaLabel:`${e}: ${t}. Open entity details`,onClick:()=>this.context.moreInfo(i)}:{}})}problemRow(e){const{label:t,message:i,code:n,tone:a,url:r}=e,o=[i,n].filter(Boolean).join(" · ")||"No text",s=W`${rt({icon:"error"===a?"mdi:alert-octagon-outline":"warning"===a?"mdi:alert-outline":hs.reminder,tone:a})}
      <span class="problem-copy"><small>${t}</small><span>${i||n||"No text"}</span>${i&&n?W`<small>${n}</small>`:K}</span>`;if(r)return W`<a
        class="problem-row"
        href=${r}
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${`${t}: ${o}. Open Bambu Lab help in a new tab`}
      >
        ${s}<ha-icon .icon=${"mdi:open-in-new"} aria-hidden="true"></ha-icon>
      </a>`;const{entityId:l}=e;return l&&this.context.hass()?.states[l]?W`<button
          class="problem-row"
          type="button"
          aria-haspopup="dialog"
          aria-label=${`${t}: ${o}. Open entity details`}
          @click=${()=>this.context.moreInfo(l)}
        >
          ${s}<ha-icon .icon=${ve.next} aria-hidden="true"></ha-icon>
        </button>`:W`<div class="problem-row">${s}</div>`}readingTile(e){const{text:t,entity:i,label:n,icon:a,shortLabel:r,note:o,on:s,activeTone:l}=e,c=["—"===t?At.toLowerCase():t,e.spokenNote??o].filter(Boolean).join(", ");return function(e){return W`<div class="family-tile-wrap">
    ${Mt(Ct(St[e.activeTone??"on"],"static",!!e.on))}${Dt(e)}
  </div>`}({label:n,shortLabel:r,icon:a,on:s,activeTone:l,...ws(t,o),...i?{hasPopup:"dialog",ariaLabel:`${n}: ${c}. Open entity details`,onClick:()=>this.context.moreInfo(i.entity_id)}:{}})}heatTile(e,t,i,n,a){if(!i)return K;const r=this.context.format(),o=ea(n),s=o?or(o,r):"",l=Qn(i);return this.readingTile({label:e,shortLabel:a,icon:t,entity:i,text:or(Jn(i),r),note:s?`${l?"of":"target"} ${s}`:void 0,spokenNote:s?`target ${s}`:ta(n),on:!!s&&l,activeTone:"heat"})}fanTile(e,t){if(!t)return K;const i=Jn(t);return this.readingTile({label:e,icon:hs.fan,entity:t,text:sr(i,this.context.format()),on:!!i,activeTone:"active"})}powerTiles(e,t){const{records:i}=this.context,n=this.context.config(),a=this.context.format(),r=e=>null==e?"—":`${er(e,a)} ${i.priceUnit}`,o=(e,t)=>e?this.readingTile(t):K;return[o(i.costConfigured,{label:"Current print cost",shortLabel:"Print cost",icon:hs.cost,text:t?i.cost(t.cost):"—"}),o(n?.power_entity||n?.energy_entity,{label:"Energy",icon:hs.power,text:t?ir(t.energy,a):"—"}),o(n?.power_entity,{label:"Power",icon:hs.power,entity:e.power,text:nr(oa(e.power),a)}),o(n?.current_entity,{label:"Current",icon:"mdi:current-ac",entity:e.current,text:ar(la(e.current),a)}),o(n?.voltage_entity,{label:"Voltage",icon:"mdi:sine-wave",entity:e.voltage,text:rr(Yn(e.voltage?.state),a)}),o(n?.energy_entity,{label:"Plug energy total",shortLabel:"Plug total",icon:hs.energy,entity:e.energy,text:this.meterText(e.energy)}),o(i.costConfigured,{label:"Average tariff",shortLabel:"Avg tariff",icon:hs.price,text:r(t?.averagePrice)}),o(n?.price_entity,{label:"Tariff now",icon:hs.price,entity:e.price,text:r(e.price&&sa(e.price))})]}meterText(e){const t=(i=e)?na(i.state,Xn(i)):null;var i;const n=this.context.format();return null!==t&&t>=100?`${tr(t,0,n)} kWh`:e?ir(t,n):"—"}tiles(e,t,i=!1){const n=t.filter(e=>e!==K);if(!n.length)return K;const a=i&&n.length%3==0?[n.slice(0,-2),n.slice(-2)]:[n];return W`<section class="tile-section" aria-label=${e}>
      <h3 class="family-section-title">${e}</h3>
      ${a.map(e=>W`<div class="family-tile-grid">${e}</div>`)}
    </section>`}optionalRow(e,t,i=va(t?.state)){return t&&Qn(t)?this.dataRow(e,i,t.entity_id):K}extruderText(e,t){return Qn(e)?String(e?.state):"on"===t?.state?"Filament present":"None"}storageText(e){const t=this.context.format(),i=e=>`${tr(Jn(e),1,t)} ${Xn(e)}`.trim();return Qn(e.storageTotal)?`${i(e.storageFree)} free of ${i(e.storageTotal)}`:`${i(e.storageFree)} free`}group(e,t,i){return t.every(e=>e===K)?K:i?pt({label:e,secondary:i.note,icon:i.icon,expanded:this.unfolded.has(e),onToggle:()=>{this.unfolded.delete(e)||this.unfolded.add(e),this.host.requestUpdate()},content:W`<div class="family-facts">${t}</div>`}):W`<section class="family-surface family-group"><h3>${e}</h3>${t}</section>`}content(){const{records:e}=this.context,t=this.context.format(),i=this.context.printer(),n=e.currentQuote(!0),a=Zn(i.start?.state),r=this.context.printTitle(i.task?.state,a)||"—",o=Jn(i.progress),s=Zn(i.end?.state),l=Date.now(),c=ma(i),d=Ho(i)&&"paused"!==c?"Calibrating":ya(c),h=ha(c),p=h?l:s,m=a&&p?lr(p-a):"—",u=a&&s?lr(s-a):null,f=La(i.hms),g=Da(i),y=i.printableObjects?.attributes?.objects,v=y&&"object"==typeof y?Object.values(y).filter(e=>"string"==typeof e&&!!e):[],b=v.length?v.join(", "):i.printableObjects?.state??"—";return W`<div class="modal-content family-tile-group">
      ${g?this.group("Print error",[this.problemRow({label:g.cancelled?"Cancelled":"Error",message:g.message,code:g.code,tone:g.cancelled?"neutral":"error",entityId:i.printError?.entity_id})]):K}
      ${this.group("Printer messages",f.map(e=>{return this.problemRow({label:(t=e.severity,"common"===t?"Maintenance":t?va(t):"Message"),message:e.message,code:e.code,tone:Ea(e.severity),url:e.url});var t}))}
      ${this.group("Print job",[this.dataRow("State",d,i.printer.entity_id),this.dataRow("Task",r,i.task?.entity_id),this.dataRow("Stage",va(i.stage?.state),i.stage?.entity_id),this.dataRow("Progress",null===o?"—":sr(o,t),i.progress?.entity_id),this.dataRow("Layer",i.currentLayer&&i.totalLayers?`${i.currentLayer.state} / ${i.totalLayers.state}`:"—",i.currentLayer?.entity_id),this.dataRow("Started",ur(a,t),i.start?.entity_id),this.dataRow("Ends",ur(s,t),i.end?.entity_id),this.dataRow("Elapsed",m),this.dataRow("Weight",i.printWeight?`${tr(Jn(i.printWeight),1,t)} ${Xn(i.printWeight)||"g"}`:"—",i.printWeight?.entity_id),this.dataRow("Filament length",i.printLength?`${tr(Jn(i.printLength),1,t)} ${Xn(i.printLength)||"m"}`:"—",i.printLength?.entity_id),this.dataRow("Bed type",va(i.bedType?.state),i.bedType?.entity_id),this.dataRow("Speed profile",va(i.speedProfile?.state),i.speedProfile?.entity_id),this.dataRow("Print source",va(i.printType?.state),i.printType?.entity_id),this.dataRow("File",i.gcodeFile?.state??"—",i.gcodeFile?.entity_id),this.dataRow("Objects",b,i.printableObjects?.entity_id),(Jn(i.skippedObjects)??0)>0?this.dataRow("Skipped objects",String(i.skippedObjects?.state),i.skippedObjects?.entity_id):K,u?this.dataRow(h?"Estimated total":"Total time",u):K],{icon:"mdi:clipboard-text-outline",note:[d,"—"===r?"":r].filter(Boolean).join(" · ")})}
      ${this.tiles("Temperatures",[this.heatTile("Left nozzle",hs.nozzle,i.leftNozzle,i.leftNozzleTarget,"Nozzle L"),this.heatTile("Right nozzle",hs.nozzle,i.rightNozzle,i.rightNozzleTarget,"Nozzle R"),this.heatTile("Bed",hs.bed,i.bed,i.bedTarget),this.heatTile("Chamber",hs.chamber,i.chamber,i.chamberTarget),this.heatTile(i.leftNozzle||i.rightNozzle?"Nozzle (reported)":"Nozzle",hs.nozzle,i.nozzle,i.nozzleTarget,i.leftNozzle||i.rightNozzle?"Reported":void 0),i.nozzleSize?this.readingTile({label:"Nozzle size",icon:hs.print,entity:i.nozzleSize,text:Qn(i.nozzleSize)?`${i.nozzleSize.state} ${Xn(i.nozzleSize)||"mm"}`:"—"}):K])}
      ${this.tiles("Fans",[this.fanTile("Part cooling",i.coolingFan),this.fanTile("Auxiliary",i.auxFan),this.fanTile("Chamber",i.chamberFan),this.fanTile("Heatbreak",i.heatbreakFan)])}
      ${this.tiles("Power & cost",this.powerTiles(i,n),e.costConfigured)}
      ${this.context.powerChart()}
      ${xt({label:"Print history",secondary:"Time and electricity cost of each print",icon:ve.history,onClick:()=>this.context.open("history")})}
      ${this.group("Machine",[f.length?K:this.dataRow("Printer messages",i.hms?"No active messages":"Message sensor not available",i.hms?.entity_id),this.dataRow("Updated",dr(ga(i),l),i.printer.entity_id),this.dataRow("Online",va(i.online?.state),i.online?.entity_id),this.optionalRow("Active nozzle",i.activeNozzle),this.optionalRow("Left nozzle filament",i.leftTray,this.extruderText(i.leftTray,i.leftFilament)),this.optionalRow("Right nozzle filament",i.rightTray,this.extruderText(i.rightTray,i.rightFilament)),this.optionalRow("Filament change",i.filamentChange),this.dataRow("Door","on"===i.door?.state?"Open":"off"===i.door?.state?"Closed":"—",i.door?.entity_id),this.optionalRow("Top cover",i.topCover,"on"===i.topCover?.state?"Open":"Closed"),this.dataRow("Filament sensor","on"===i.filament?.state?"Filament present":"off"===i.filament?.state?"No filament":"—",i.filament?.entity_id),this.dataRow("Firmware update","on"===i.firmware?.state?"Available":"off"===i.firmware?.state?"Up to date":"—",i.firmware?.entity_id),this.dataRow("Wi-Fi signal",i.wifi?`${i.wifi.state} ${Xn(i.wifi)}`:"—",i.wifi?.entity_id),this.dataRow("IP address",i.ip?.state??"—",i.ip?.entity_id),this.dataRow("Serial",i.serial??"—",i.printer.entity_id),this.dataRow("Connection","bambu_cloud"===i.mqttMode?.state?"Bambu Lab cloud":va(i.mqttMode?.state),i.mqttMode?.entity_id),i.helper?this.dataRow("Bambu Control",jn(i.helper)??"Ready"):K,this.dataRow("SD card",va(i.sdCard?.state),i.sdCard?.entity_id),this.optionalRow("Storage",i.storageFree,this.storageText(i)),this.optionalRow("Last timelapse",i.lastTimelapse,i.lastTimelapse?.state),this.optionalRow("Print snapshot",i.printSnapshot,ur(Zn(i.printSnapshot?.state),t)),this.optionalRow("Laser or cutter material",i.laserMaterial,i.laserMaterial?.state),this.optionalRow("Laser check-in remaining",i.laserCheckIn,`${i.laserCheckIn?.state??""} ${Xn(i.laserCheckIn)}`.trim()),this.dataRow("Tool module",va(i.toolModule?.state),i.toolModule?.entity_id),this.dataRow("Developer LAN","on"===i.lanMode?.state?"On":"off"===i.lanMode?.state?"Off":"—",i.lanMode?.entity_id),this.dataRow("Total usage (reported)",i.totalUsage?`${i.totalUsage.state} ${Xn(i.totalUsage)}`:"—",i.totalUsage?.entity_id),this.dataRow("Chamber light",va(i.chamberLight?.state),i.chamberLight?.entity_id),this.dataRow("Heatbed light",va(i.heatbedLight?.state),i.heatbedLight?.entity_id)],{icon:"mdi:printer-3d"})}
      ${this.group("AMS",[...i.ams.map(e=>this.dataRow(e.label,`${e.trays.filter(e=>!e.empty).length} loaded · ${or(Jn(e.temperature),t)} · ${sr(Jn(e.humidity),t)}${e.active?" · active":""}${e.drying?" · drying":""}`)),...i.ams.flatMap(e=>e.drying?[this.optionalRow(`${e.label} drying`,e.dryingTemperature,[Qn(e.dryingFilament)?e.dryingFilament?.state:null,`${e.dryingTemperature?.state} ${Xn(e.dryingTemperature)||"°C"}`,Qn(e.dryingDuration)?`${e.dryingDuration?.state} ${Xn(e.dryingDuration)||"h"}`:null].filter(Boolean).join(" · "))]:[]),...i.external.map(e=>this.dataRow(e.label,e.empty?"Empty":`${e.name}${e.active?" · active":""}`,e.id))],{icon:hs.filament})}
      <p class="family-hint">
        Readings are reported by the Bambu Lab integration. HMS, fan and
        temperature values can lag the printer display. Cost is an estimate from
        recorded power and tariff history, not a billing meter.
      </p>
    </div>`}}const Ms={task_occupied:"a print or another task is running",insufficient_power:"there is not enough power",insufficient_power_need_plugin_power:"the AMS needs its own power adapter",ams_busy:"the AMS is busy",filament_at_ams_outlet:"filament is in the AMS outlet; unload it first",filament_at_ams_outlet_manual_unload:"filament is in the AMS outlet; pull it out by hand",initiating_drying:"drying is already starting",drying_in_progress:"it is already drying",closing_drying:"drying is still stopping",not_supported_in_2d_mode:"drying is not available in 2D mode",upgrading:"a firmware update is running"},As=e=>e.map(e=>Ms[e]??"unknown reason").join("; "),Es=({remain:e,remainEnabled:t})=>t&&null!==e&&e>=0?Math.min(100,e):null,Ps=e=>null===e.nozzleMin||null===e.nozzleMax,Ls=e=>e.unknown||!e.type?e.name:`${xa(e.color)} ${e.type}`.trim().replace(/^./,e=>e.toUpperCase());class Ns{constructor(e,t){this.host=e,this.context=t,this.spoolId="",this.filamentTarget="",this.filamentsLoading=!1,this.filamentsError=""}reset(){this.closed(),this.filaments=void 0,this.filamentsError="",this.filamentsLoading=!1}closed(){this.dryingPlan=void 0,this.filamentDraft=void 0}guard(){return this.filamentDraft?.dirty?{dirty:!0,message:"Discard the filament changes?",discard:()=>{this.filamentDraft=void 0}}:void 0}view(e){const t=this.context.printer();if("ams"===e)return{title:"Filament",content:t?this.filamentPage(t):ms()};if(!t)return{title:"Printer",content:ms()};switch(e){case"tray":return this.spoolView(t);case"drying":return this.dryingView(t);default:return this.filamentView(t)}}filamentPage(e){if(!1===this.context.config()?.show_ams)return W`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;const{nozzles:t,units:i,spools:n}=Tr(e),a=us(this.context.config()),r="ready"===Pr(e),o=e=>e.filter(e=>!e.empty||e.active||a&&r&&!!e.deviceId),s=o(n),l=a&&r?this.changeReason(e):null,c=[...t.map(t=>{const n=o(t.spools);return this.tile(e,{key:t.side??"single",title:t.label,icon:hs.nozzle,units:t.units,spools:n,note:this.nozzleNote(t,i.length+s.length>0),chip:null===t.loaded?ct({label:"Nothing loaded"}):K})}),...i.map(t=>this.tile(e,{key:`ams-${t.index}`,title:zr(t)?`${t.label} · Track switch`:t.label,icon:hs.filament,units:[t],spools:[],note:zr(t)?"Feeds both nozzles":"Nozzle unknown"})),...s.length?[this.tile(e,{key:"external",title:"External spools",icon:hs.filament,units:[],spools:s,note:"Nozzle unknown"})]:[]];return W`<div class="modal-content family-tile-group">
      ${a?gs(e):K} ${a?this.context.question():K}
      ${l?W`<p class="family-hint">${l}</p>`:K}
      ${c.length?W`<div class="feeds">${c}</div>`:W`<div class="empty-state">
        <strong>No AMS detected</strong>
        <span>This printer has not reported an AMS unit or an external spool.</span>
      </div>`}
      ${e.ams.some(({trays:e})=>e.some(e=>!e.empty&&0===Es(e)))?W`<p class="family-hint">The AMS estimates how much is left. 0% does not mean that the tray is empty.</p>`:K}
    </div>`}changeReason(e){if(!ro(e))return"Home Assistant cannot load or unload filament on this printer model. Use the printer's screen.";const t=vs(e);return t&&`Load and unload: ${t.charAt(0).toLowerCase()}${t.slice(1)}`}nozzleNote({units:e,spools:t,loaded:i},n){return i&&"unit"in i&&!e.includes(i.unit)?`Loaded from ${i.unit.label}, tray ${i.tray.slot}`:e.length||t.length||n?"":"No AMS connected"}tile(e,t){const{units:i,spools:n}=t,[a,...r]=i,o=a&&!r.length?a:null,s=o&&!t.title.startsWith(o.label)?`From ${o.label}`:"",l=[t.note,s,...o?this.climate(o):[]].filter(Boolean).join(" · "),c=this.problems(e,[...i.flatMap(({trays:e})=>e),...n]);return W`<section class="feed family-surface family-group" data-feed=${t.key} aria-label=${t.title}>
      <div class="feed-head">
        ${rt({icon:t.icon})}
        <div class="feed-title"><h3>${t.title}</h3>${l?W`<small>${l}</small>`:K}</div>
        ${t.chip??K}
      </div>
      ${c.map(e=>W`<p class="family-hint">${e}</p>`)}
      ${i.map(t=>W`
        ${o?K:W`<small class="feed-unit">${[t.label,...this.climate(t)].join(" · ")}</small>`}
        <div class="spool-list">${t.trays.map(i=>this.spoolRow(e,i,`${t.label} tray ${i.slot}`))}</div>
        ${this.dryingRow(e,t)}`)}
      ${n.length?W`<div class="spool-list ${i.length?"more":""}">${n.map(t=>this.spoolRow(e,t,t.label))}</div>`:K}
      ${d=this.filamentTarget,[...n,...i.flatMap(({trays:e})=>e)].some(e=>e.id===d)?this.context.feedback("filament"):K}
      ${i.some(e=>this.isDryingUnit(e))?this.context.feedback("drying"):K}
    </section>`;var d}climate(e){const t=this.context.format(),i=Jn(e.temperature),n=Jn(e.humidity),a=Qn(e.status)&&"idle"!==e.status?.state?va(e.status?.state):"";return[null===i?"":`${tr(i,0,t)} ${Xn(e.temperature)||"°C"}`,null===n?"":`${sr(n,t)} humidity`,a].filter(Boolean)}problems(e,t){return us(this.context.config())&&Dr(e)&&ro(e)?[...new Set(t.filter(e=>!Ps(e)).map(t=>t.loaded?fo(e,t):po(e,t)).filter(e=>!!e))]:[]}spoolRow(e,t,i){const n=us(this.context.config()),a=n&&"ready"===Pr(e),r=this.context.format(),o=t.empty?null:Es(t),s=t.active&&ua(ma(e))&&!Ho(e),l="slot"in t?`Tray ${t.slot}`:t.nozzle?"External spool":t.label,c=t.empty?l:Ls(t),d=null===o?"Amount unknown":`${sr(o,r)} left`,h=t.empty?"slot"in t||!a?"Empty":"Set its filament before you load it":[s?"Printing":t.loaded?"In the nozzle":"","slot"in t?"":l,a&&Ps(t)?"Set its filament first":d].filter(Boolean).join(" · "),p=this.context.commands.pending("filament"),m=this.filamentTarget===t.id&&(this.context.commands.pending("filament.load")||this.context.commands.pending("filament.unload"));return W`<div class="spool-row ${t.loaded?"loaded":""}">
      <button
        class="spool-open"
        type="button"
        title=${t.empty?i:`${i}: ${t.name}`}
        aria-label=${`${i}: ${t.empty?"empty":`${c}, ${t.name}`}. ${h}. Open filament details`}
        aria-haspopup="dialog"
        @click=${()=>n?this.openSpool(t.id):this.context.moreInfo(t.id)}
      >
        ${bs(t)}
        <span class="tray-copy"><strong>${c}</strong><small>${h}</small></span>
      </button>
      ${!a||!ro(e)||t.empty&&!t.loaded?K:t.loaded?lt({label:"Unload",ariaLabel:`Unload ${i}`,hasPopup:"dialog",pending:m,pendingLabel:"Unloading…",disabled:p||!go(e,t),onClick:()=>this.askUnload(t,i)}):lt({label:"Load",ariaLabel:`Load ${i}`,hasPopup:"dialog",pending:m,pendingLabel:"Loading…",disabled:p||!mo(e,t),onClick:()=>this.askLoad(t,i)})}
    </div>`}isDryingUnit(e){return this.dryingUnit?.index===e.index&&this.dryingUnit.deviceId===e.deviceId}dryingRow(e,t){const i=us(this.context.config())&&!!t.deviceId&&null!==wo(t)&&"ready"===Pr(e);if(!i&&!t.drying)return K;const{commands:n}=this.context,a=Jn(t.dryingTemperature)??Jn(t.temperature),r=t.dryingRemaining&&t.dryingRemaining>0?`${lr(6e4*t.dryingRemaining)} left`:"",o=$o(t),s=t.drying?[null===a?"":`${tr(a,0,this.context.format())} ${Xn(t.dryingTemperature??t.temperature)||"°C"}`,r].filter(Boolean).join(", "):o.length?`Cannot dry: ${As(o)}`:"",l=this.isDryingUnit(t);return yt({label:t.drying?"Drying":"Not drying",icon:hs.drying,on:t.drying,activeTone:"heat",secondary:s,className:"drying-row",control:i?t.drying?lt({label:"Stop drying",ariaLabel:`Stop drying ${t.label}`,pending:l&&n.pending("drying.stop"),pendingLabel:"Stopping…",disabled:n.pending("drying"),onClick:()=>{this.dryingUnit={index:t.index,deviceId:t.deviceId},n.send(function(e){return e.deviceId?io("drying.stop",`Stop drying ${e.label}`,"stop_filament_drying",{device_id:e.deviceId},{allowed:t=>Lr(t)&&!!zo(t,e)?.drying,confirmed:t=>{const i=zo(t,e);return Lr(t)&&!!i&&Qn(i.dryingSensor)&&!i.drying},timeoutMs:6e4}):null}(t))}}):lt({label:"Dry",ariaLabel:`Dry filament in ${t.label}`,hasPopup:"dialog",pending:l&&n.pending("drying.start"),pendingLabel:"Starting…",disabled:n.pending("drying")||!ko(e,t),onClick:()=>this.openDrying(t)}):K})}send(e,t){this.filamentTarget=e.id,this.context.commands.send(t)}askLoad(e,t){const i=this.context.printer(),n=i&&function(e,t,i){const n={allowed:e=>{const i=ao(e,t.id);return!!i&&mo(e,i)&&i.filamentId===t.filamentId},confirmed:e=>Lr(e)&&(Nr(e)||!!ao(e,t.id)?.loaded),confirmedLate:e=>Lr(e)&&!!ao(e,t.id)?.loaded},a={id:"filament.load",label:`Load ${i}`};return Rn(e,"load_filament")?Un(e,{...a,feature:"load_filament",service:"load_filament",data:{tray:t.id},...n}):io(a.id,a.label,"load_filament",{entity_id:t.id},{...n,timeoutMs:45e3,hint:oo})}(i,e,t);if(!i||!n)return;const a=so(i,e),r=a?.loaded;this.context.confirm({title:`Load ${Ls(e)}?`,body:[`The ${(a?.label??"Nozzle").toLowerCase()} heats up, and the filament from ${"slot"in e?t:`the ${t.toLowerCase()}`} goes in. It takes a few minutes.`,r?"unit"in r?`${Ls(r.tray)} from ${r.unit.label} tray ${r.tray.slot} comes out first.`:`${Ls(r.spool)} comes out first. Someone has to pull it out at the printer.`:"","slot"in e?"":"Someone has to be at the printer and feed it in."].filter(Boolean).join(" "),action:"Load",icon:hs.load,command:n,onSend:()=>{this.filamentTarget=e.id}})}askUnload(e,t){const i=this.context.printer(),n=i&&function(e,t,i){const n=uo(e,t),a=e=>{const i=ao(e,t.id);return Lr(e)&&!!i?.reported&&!i.loaded},r={allowed:e=>{const i=ao(e,t.id);return!!i&&go(e,i)&&uo(e,i)===n},confirmed:e=>Lr(e)&&Nr(e)||a(e),confirmedLate:a},o={id:"filament.unload",label:`Unload ${i}`};if(n)return Un(e,{...o,feature:"unload_filament",service:"unload_filament",data:{nozzle:n},...r});const s="deviceId"in t?t.deviceId:co(e,t)?.deviceId;return s?io(o.id,o.label,"unload_filament",{device_id:s},{...r,timeoutMs:45e3,hint:oo}):null}(i,e,t);if(!i||!n)return;const a=lo(i,e)??so(i,e);this.context.confirm({title:`Unload the ${(a?.label??"Nozzle").toLowerCase()}?`,body:`The nozzle heats up, and ${Ls(e)} ${"slot"in e?`goes back to ${t}. It takes a few minutes.`:"comes loose. Someone has to be at the printer and pull it out."}`,action:"Unload",icon:hs.unload,command:n,onSend:()=>{this.filamentTarget=e.id}})}openSpool(e){this.spoolId=e,this.context.open("tray")}spool(){const e=this.context.printer(),t=e&&no(e).find(e=>e.id===this.spoolId);if(!e||!t)return null;const i=e.ams.find(e=>e.trays.some(e=>e.id===t.id));return{spool:t,label:"slot"in t?`${i?.label??"AMS"} tray ${t.slot}`:t.label}}spoolView(e){const t=this.spool();if(!t)return{title:"Filament",content:dt({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:i,label:n}=t,a=this.context.format(),r=Es(i),o="ready"===Pr(e),s=vs(e),l=null===i.nozzleMin||null===i.nozzleMax?null:[i.nozzleMin,i.nozzleMax].map(e=>tr(e,0,a)),c="dryTemperature"in i?i.dryTemperature:null,d=i.empty?[]:[Dt({label:"Type",icon:hs.filament,value:i.type||"Not set"}),...null===l?[]:[Dt({label:"Nozzle temperature",shortLabel:"Nozzle",icon:hs.nozzle,value:l[0],unit:"°C",note:`to ${l[1]} °C`})],...null===c?[]:[Dt({label:"Drying advice",icon:hs.drying,value:tr(c,0,a),unit:"°C",note:"dryHours"in i&&i.dryHours?`for ${i.dryHours} h`:void 0})],Dt({label:"Bambu tag",icon:"mdi:nfc-variant",value:i.tagged?"Yes":"No"})],h=o?s??(ro(e)?i.loaded?fo(e,i):po(e,i):"Home Assistant cannot load or unload filament on this printer model. Use the printer's screen."):"offline"===Pr(e)?"The printer is offline. Commands return when it reconnects.":fs(e);return{title:n,content:W`<div class="modal-content family-tile-group">
        <section class="spool-hero family-surface" aria-label=${n}>
          <div class="spool-head">
            ${bs({colors:i.colors,empty:i.empty,className:"family-device-disc large"})}
            <span class="tray-copy"><strong>${i.empty?"No filament":i.name}</strong>
              ${null!==r?W`<small>${tr(r,0,a)}% left</small>`:K}</span>
            ${i.active?ct({label:"Active",tone:"accent"}):i.loaded?ct({label:"In nozzle",tone:"neutral"}):K}
            <button
              class="family-icon-button" type="button" title="Entity details" aria-label="Entity details"
              @click=${()=>this.context.moreInfo(i.id)}
            ><ha-icon .icon=${ve.details} aria-hidden="true"></ha-icon></button>
          </div>
          ${null!==r?et({value:r,label:"Filament left",valueText:`${r}%`}):K}
          ${o?W`<div class="spool-actions">${this.spoolActions(e,i,n)}</div>`:K}
        </section>
        ${d.length?W`<div class="family-tile-grid">${d}</div>`:K}
        ${h?W`<p class="family-hint">${h}</p>`:K}
        ${!o||i.empty||i.loaded||h?K:W`<p class="family-hint">Loading heats the nozzle${so(e,i)?.loaded?" and swaps out the filament that is in it now":""}. It takes a few minutes.</p>`}
        ${this.context.feedback("filament")}
      </div>`}}spoolActions(e,t,i){const n=this.context.commands.pending("filament"),a=e=>this.filamentTarget===t.id&&this.context.commands.pending(e);return[t.loaded?lt({label:"Unload",icon:hs.unload,hasPopup:"dialog",pending:a("filament.unload"),pendingLabel:"Unloading…",disabled:n||!go(e,t),onClick:()=>this.askUnload(t,i)}):lt({label:"Load",icon:hs.load,emphasis:"primary",hasPopup:"dialog",pending:a("filament.load"),pendingLabel:"Loading…",disabled:n||!mo(e,t),onClick:()=>this.askLoad(t,i)}),"slot"in t&&!t.empty?lt({label:"Read tag",icon:"mdi:nfc-variant",pending:a("filament.tag"),pendingLabel:"Sending…",disabled:n||!Dr(e)||t.loaded,onClick:()=>this.send(t,function(e,t){return io("filament.tag",`Read tag of ${t}`,"read_rfid",{entity_id:e.id},{allowed:t=>Dr(t)&&!ao(t,e.id)?.loaded})}(t,i))}):K,t.tagged||!e.deviceId||"slot"in t&&t.empty?K:lt({label:"Set filament",icon:ve.edit,hasPopup:"dialog",pending:a("filament.set"),pendingLabel:"Saving…",disabled:n||!xo(e,t),onClick:()=>this.openFilament(t)})]}openFilament(e){this.filamentDraft={id:e.filamentId,color:e.color||"#ffffff",dirty:!1},this.context.open("filament"),this.loadFilaments()}async loadFilaments(){const e=this.context.hass(),t=this.context.printer()?.deviceId;if(e&&t&&!this.filaments&&!this.filamentsLoading){this.filamentsLoading=!0,this.filamentsError="",this.host.requestUpdate();try{const n=await e.callService("bambu_lab","get_filament_data",{device_id:t},void 0,!1,!0);if(this.context.printer()?.deviceId!==t)return;const a=(i=n?.response,i&&"object"==typeof i?Object.entries(i).flatMap(([e,t])=>{const i=t&&"object"==typeof t?t:{},n=Yn(i.nozzle_temperature_range_low),a=Yn(i.nozzle_temperature_range_high),r=String(i.filament_type??"").trim(),o=String(i.name??"").trim();return o&&r&&null!==n&&null!==a&&n>0&&a>=n?[{id:e,name:o,type:r,min:n,max:a}]:[]}).sort((e,t)=>e.type.localeCompare(t.type)||e.name.localeCompare(t.name)):[]);a.length?this.filaments=a:this.filamentsError="The Bambu Lab integration returned no filaments."}catch(e){this.filamentsError=_n(e)}finally{this.filamentsLoading=!1,this.host.requestUpdate()}var i}}filamentView(e){const t=this.spool(),i=this.filamentDraft;if(!t||!i)return{title:"Set filament",content:dt({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:n,label:a}=t,r=this.filaments?.find(e=>e.id===i.id),o=[...new Set((this.filaments??[]).map(e=>e.type))],s=xo(e,n),l=e=>{this.filamentDraft={...i,...e,dirty:!0},this.host.requestUpdate()};return{title:`Set filament · ${a}`,equalFooter:!0,content:W`<div class="modal-content family-tile-group">
        ${s?K:dt({message:"Filament can be set when no print or filament change is running.",tone:"warning"})}
        ${this.filamentsError?ht({state:"error",message:this.filamentsError,onRetry:()=>{this.loadFilaments()}}):this.filaments?W`<section class="family-surface family-group" aria-label="Filament in the tray">
                <label class="family-field">Filament
                  <select id="filament-choice" class="family-input"
                    @change=${e=>l({id:e.target.value})}>
                    ${r?K:W`<option value="" selected disabled>Choose a filament</option>`}
                    ${o.map(e=>W`<optgroup label=${e}>
                      ${this.filaments.filter(t=>t.type===e).map(e=>W`<option value=${e.id} ?selected=${e.id===i.id}>${e.name}</option>`)}
                    </optgroup>`)}
                  </select>
                </label>
                <label class="family-field">Colour
                  <input id="filament-color" class="family-input" type="color" .value=${i.color}
                    @input=${e=>l({color:e.target.value})} />
                </label>
              </section>
              ${r?W`<p class="family-hint">${r.type} · nozzle ${r.min}–${r.max} °C</p>`:K}`:ht({state:"loading",message:"Loading filaments…"})}
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.context.leave()})}
        ${lt({label:"Save",icon:ve.check,emphasis:"primary",disabled:!r||!s||!(i.dirty||!n.filamentId),onClick:()=>{const e=r&&function(e,t,i,n){const a=/^#([0-9a-f]{6})$/i.exec(i)?.[1];return a?io("filament.set",`Set filament of ${n}`,"set_filament",{entity_id:e.id,tray_info_idx:t.id,tray_color:`${a.toUpperCase()}FF`,tray_type:t.type,nozzle_temp_min:t.min,nozzle_temp_max:t.max},{allowed:t=>{const i=ao(t,e.id);return!!i&&xo(t,i)},confirmed:n=>{const a=ao(n,e.id);return a?.filamentId===t.id&&a.color.toLowerCase()===i.toLowerCase()},timeoutMs:3e4}):null}(n,r,i.color,a);e&&(this.filamentDraft={...i,dirty:!1},this.context.leave(),this.send(n,e))}})}`}}openDrying(e){this.dryingUnit={index:e.index,deviceId:e.deviceId};const{temperature:t,hours:i,rotate:n}=_o(e);this.dryingPlan={temperature:t,hours:i,rotate:n},this.context.open("drying")}dryingView(e){const t=this.dryingUnit,i=e.ams.find(e=>e.index===t?.index&&e.deviceId===t?.deviceId),n=this.dryingPlan,a=i?wo(i):null;if(!i||!n||null===a)return{title:"Dry filament",content:dt({message:"This AMS is no longer reported by the printer.",tone:"warning"})};const r=$o(i),o=ys(e),{limit:s,unadvised:l}=_o(i),c=null!=s?.dryTemperature&&n.temperature>s.dryTemperature,d=e=>{this.dryingPlan={...n,...e},this.host.requestUpdate()},h=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));return{title:`Dry filament · ${i.label}`,equalFooter:!0,content:W`<div class="modal-content family-tile-group">
        ${o?dt({message:o,tone:"warning"}):i.drying?dt({message:`${i.label} is already drying.`,tone:"neutral",icon:hs.drying}):r.length?dt({title:"Drying cannot start",message:`Reported by the AMS: ${As(r)}.`,tone:"warning"}):K}
        <section class="family-surface family-group" aria-label="Drying">
          ${yt({label:"Temperature",icon:"mdi:thermometer",secondary:`45–${a} °C for this unit`,control:gt({label:"Drying temperature",value:String(n.temperature),unit:"°C",canDecrease:n.temperature>Ar,canIncrease:n.temperature<a,onStep:e=>d({temperature:h(n.temperature+5*e,Ar,a)}),field:{value:n.temperature,min:Ar,max:a,step:1,onChange:e=>d({temperature:h(e,Ar,a)})}})})}
          ${yt({label:"Time",icon:"mdi:timer-outline",secondary:"Up to 24 hours",control:gt({label:"Drying time",value:String(n.hours),unit:"h",canDecrease:n.hours>1,canIncrease:n.hours<24,onStep:e=>d({hours:h(n.hours+e,1,24)})})})}
          ${bt({label:"Turn spools while drying",icon:"mdi:rotate-right",secondary:"Dries more evenly. Spools must be free to turn.",checked:n.rotate,surface:!1,onChange:e=>d({rotate:e})})}
        </section>
        ${c?dt({title:"Hotter than advised",message:`${s.name} in tray ${s.slot} should be dried at ${s.dryTemperature} °C or less. It can soften and stick.`,tone:"warning"}):K}
        ${l.length?W`<p class="family-hint">No drying advice for ${l.map(e=>`${e.name} in tray ${e.slot}`).join(", ")}, so this starts at the lowest temperature. Check the spool label before raising it.</p>`:s&&!c?W`<p class="family-hint">Starts from the loaded spools: ${s.name} in tray ${s.slot} sets the ${s.dryTemperature} °C limit.</p>`:K}
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.context.leave()})}
        ${lt({label:"Start drying",icon:hs.drying,emphasis:"primary",disabled:!ko(e,i)||this.context.commands.pending("drying"),onClick:()=>{const e=function(e,t){const i=wo(e);return!e.deviceId||null===i||t.temperature<Ar||t.temperature>i||t.hours<1||t.hours>24?null:io("drying.start",`Dry ${e.label}`,"start_filament_drying",{device_id:e.deviceId,temp:t.temperature,duration:t.hours,rotate_tray:t.rotate},{allowed:t=>{const i=zo(t,e);return!!i&&ko(t,i)},confirmed:t=>!!zo(t,e)?.drying,timeoutMs:6e4})}(i,n);e&&(this.context.leave(),this.context.commands.send(e))}})}`}}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Fs=(e,t,i)=>{const n=new Map;for(let a=t;a<=i;a++)n.set(e[a],a);return n},Rs=De(class extends Ue{constructor(e){if(super(e),e.type!==Re)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let n;void 0===i?i=t:void 0!==t&&(n=t);const a=[],r=[];let o=0;for(const t of e)a[o]=n?n(t,o):o,r[o]=i(t,o),o++;return{values:r,keys:a}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,n]){const a=(e=>e._$AH)(e),{values:r,keys:o}=this.dt(t,i,n);if(!Array.isArray(a))return this.ut=o,r;const s=this.ut??=[],l=[];let c,d,h=0,p=a.length-1,m=0,u=r.length-1;for(;h<=p&&m<=u;)if(null===a[h])h++;else if(null===a[p])p--;else if(s[h]===o[m])l[m]=Ee(a[h],r[m]),h++,m++;else if(s[p]===o[u])l[u]=Ee(a[p],r[u]),p--,u--;else if(s[h]===o[u])l[u]=Ee(a[h],r[u]),Ae(e,l[u+1],a[h]),h++,u--;else if(s[p]===o[m])l[m]=Ee(a[p],r[m]),Ae(e,a[h],a[p]),p--,m++;else if(void 0===c&&(c=Fs(o,m,u),d=Fs(s,h,p)),c.has(s[h]))if(c.has(s[p])){const t=d.get(o[m]),i=void 0!==t?a[t]:null;if(null===i){const t=Ae(e,a[h]);Ee(t,r[m]),l[m]=t}else l[m]=Ee(i,r[m]),Ae(e,a[h],i),a[t]=null;m++}else Ne(a[p]),p--;else Ne(a[h]),h++;for(;m<=u;){const t=Ae(e,l[u+1]);Ee(t,r[m]),l[m++]=t}for(;h<=p;){const e=a[h++];null!==e&&Ne(e)}return this.ut=o,Le(e,l),V}}),Is=3e5;function js(e){return"overview"===e?120:160}function Ds(e){return`power-${e}`}function Us(e,t,i,n){const a={start:i,end:n,bucketMs:Is};return{chartPower:Hi(e,a),chartCurrent:Hi(t,a)}}function Os(e){return e.map(e=>null!==e.v&&e.v<0?{...e,v:0}:e)}function qs(e){const t=e.map(e=>e.v).filter(e=>null!==e&&Number.isFinite(e));return t.length?Math.max(...t):null}function Hs(e,t,i){const n=Os(e.chartPower),a=Os(e.chartCurrent),r=qs(n),o=qs(a),s=[`Power and current for the last ${Ft(t,(e.chartEnd-e.chartStart)/36e5,{maximumFractionDigits:1})} hours.`,null===r?"Power unavailable.":`Highest plotted power ${Ft(t,r,{digits:0})} watts.`,null===o?"Current unavailable.":`Highest plotted current ${Ft(t,o,{maximumFractionDigits:2})} amps.`].join(" "),l={id:"power",label:"Power",points:n,curve:"step",intervalMs:Is,format:e=>function(e,t){return Math.abs(e)>=1e4?Ft(t,e/1e3,{maximumFractionDigits:1,unit:"kW"}):Ft(t,e,{digits:0,unit:"W"})}(e,t)},c={id:"current",label:"Current",points:a,curve:"step",intervalMs:Is,axis:"secondary",emphasis:"secondary",format:e=>Ft(t,e,{maximumFractionDigits:2,unit:"A"})},d=[...null!==r?[l]:[],...null!==o?[c]:[]];return{id:Ds(i),label:"Power and current",description:s,series:d.length?d:[l,c],domain:{start:e.chartStart,end:e.chartEnd},height:js(i),hass:t,axes:{primary:{includeZero:!0,minSpan:100,format:(e,i)=>function(e,t,i){return Math.max(Math.abs(t.min),Math.abs(t.max))>=1e4?Ft(i,e/1e3,{digits:Si(t.step/1e3),unit:"kW"}):Ft(i,e,{digits:Si(t.step),unit:"W"})}(e,i,t)},secondary:{includeZero:!0,minSpan:1,format:(e,i)=>Ft(t,e,{digits:Si(i.step),unit:"A"})}},nowMarker:!1,emptyMessage:"No recorded power data for this period."}}const Bs={success:"mdi:check",warning:"mdi:close",error:"mdi:close"};class Ws{constructor(e,t){this.host=e,this.context=t,this.unfolded=new Set}closed(){this.unfolded.clear()}view(){return{title:"Print history",content:this.context.printer()?this.content():ms(),footer:this.footer(),wide:!0,long:!0}}powerTile(){const{records:e}=this.context,t=this.context.format(),i=this.context.printer();if(!i.power&&!i.current)return K;const n=oa(i.power),a=la(i.current),r=[null!==n?nr(n,t):null,null!==a?ar(a,t):null].filter(e=>!!e).join(" · "),o=W`<button
      class="chart-head"
      type="button"
      aria-haspopup="dialog"
      aria-label="Open power and current history"
      @click=${e=>this.context.open("history",e.currentTarget)}
    >
      ${rt({icon:hs.power})}
      <span class="chart-head-copy">
        <span class="chart-title">Power · 24 h</span>
        <span class="chart-sub">${r||"Recorded printer load"}</span>
      </span>
    </button>`;if(!e.overview){const t=js("overview");return fn({className:"chart-panel",title:o,body:e.overviewLoading?xn({height:t,label:"Loading power history"}):e.overviewError?wn({height:t,state:"error",message:`Could not load power history. ${e.overviewError}`,onRetry:()=>{e.loadOverview(!0)}}):wn({height:t,state:"empty",message:"No recorded power history yet."})})}return this.powerChart(e.overview,"overview",o)}chartPlaceholder(e){const{records:t}=this.context,i=js("history");return fn({className:"chart-panel history-chart",title:e,body:t.historyLoading||t.overviewLoading?xn({height:i,label:"Loading power history"}):t.historyError?wn({height:i,state:"error",message:"Power history is unavailable."}):wn({height:i,state:"empty",message:"No recorded power history yet."})})}powerChart(e,t,i){const n=Hs(e,this.context.hass(),t),a=this.context.charts.render(n);return fn({className:"overview"===t?"chart-panel":"chart-panel history-chart",title:i,readout:a.readout,legend:a.model.empty?K:bn(n.series,{gapNote:"Gaps mean missing data",show:a.model.hasGaps}),body:a.svg})}footer(){const{records:e}=this.context;return lt({label:e.historyLoading?"Refreshing…":"Refresh",icon:"mdi:refresh",onClick:()=>{e.loadHistory(!0)},pending:e.historyLoading,pendingLabel:"Refreshing…"})}content(){const{records:e}=this.context,t=this.context.format(),i=e.history,n=e.overview,a=[...i?.sessions??n?.sessions??[]].sort((e,t)=>t.start-e.start),r=i?.quotes??n?.quotes,o=t=>t?t.open&&e.live&&null!==e.liveStart&&Math.abs(e.liveStart-t.start)<=9e4?Ja(e.live):r?.get(t.start)??null:null,s=a.map(e=>({session:e,quote:o(e)})),l=s.reduce((e,t)=>e+(t.quote?.cost??0),0),c=s.reduce((e,t)=>e+(t.quote?.energy??0),0),d=s.filter(e=>(e.quote?.pricedEnergy??0)>0),h=d.length?d.reduce((e,t)=>e+(t.quote?.cost??0),0)/d.length:null,p=i?.days??this.context.config()?.history_days??7,m=i??n,u=e.historyLoading&&!i,f=`${a.length} print${1===a.length?"":"s"} in ${p} day${1===p?"":"s"}`,g=i?`Updated ${dr(i.loadedAt)}. `:"";return W`<div class="modal-content family-tile-group">
      <div class="family-tile-grid">
        ${Dt({label:"Total cost",icon:hs.cost,...e.costConfigured?{value:Xa(l,t),note:f}:{note:"Not configured"}})}
        ${Dt({label:"Electricity used",icon:hs.power,...ws(ir(c,t),e.costConfigured?`${p} day recorder window`:f)})}
        ${Dt({label:"Average per print",icon:"mdi:chart-line-variant",...ws(Xa(h,t),`${d.length} priced print${1===d.length?"":"s"}`)})}
        ${Dt({label:"Priced energy",icon:hs.price,...ws(ir(s.reduce((e,t)=>e+(t.quote?.pricedEnergy??0),0),t),s.some(e=>e.quote?.gaps)?"Some periods were not observed":"Recorder samples")})}
      </div>
      ${m?this.powerChart(m,"history","Power and current · 24 h"):this.chartPlaceholder("Power and current · 24 h")}
      <h3 class="family-section-title">Print sessions</h3>
      ${e.historyError?ht({state:"error",message:`Could not load print history. ${e.historyError}`,onRetry:()=>{e.loadHistory(!0)},retrying:e.historyLoading}):u?ht({state:"loading",message:"Reading recorder history…"}):a.length?W`<div class="history-list">
                ${Rs(s,({session:e})=>e.start,({session:e,quote:t})=>this.record(e,t))}
              </div>`:W`${ht({state:"empty",message:"No print sessions in this window"})}
                <p class="family-hint">
                  A session is recorded when the Bambu status moves to prepare
                  or running and ends at finish, failed or idle. The card uses
                  Home Assistant Recorder history only; prints older than the
                  recorder retention are not reconstructed.
                </p>`}
      <p class="family-hint">
        ${g}Estimated from printer power recorded by Home Assistant and the
        electricity price at the time of each print.
        ${this.context.config()?.price_entity?"The tariff sensor is used as recorded; this card adds no fees or VAT.":"No electricity price sensor is configured, so cost cannot be estimated; energy is still shown."}
      </p>
      <p class="family-hint">
        Sessions that started before the recorder window are marked partial.
        Long telemetry gaps are skipped instead of being filled with stale
        power. Home Assistant Recorder retention (10 days by default) determines
        how far back this list can go; the card can request up to
        ${30} days.
      </p>
    </div>`}record(e,t){const{records:i}=this.context,n=this.context.format(),a="paused"===ma(this.context.printer()),r=wa(e.open?a?"paused":"printing":e.status),o=e.open?a?"Paused":"In progress":ya(e.status),s=this.context.printTitle(e.task,e.start,e.open?null:e.end)||"Print",l=t&&t.pricedEnergy>0&&i.costConfigured?i.cost(t.cost):i.costConfigured&&t&&t.energy>0?"Unpriced":"—",c=`${function(e,t={}){return pr(e,t,{weekday:"short",month:"short",day:"numeric"})}(e.start,n)} · ${d=e.start,h=e.end,p=n,`${mr(d,p)}–${mr(h,p)}`}`;var d,h,p;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const m=[t&&t.unpricedEnergy>0?`${ir(t.unpricedEnergy,n)} had no recorded tariff.`:"",t?.gaps?"Some time was not observed. This estimate is partial.":"",e.partialStart?"The print started before the recorder window.":"",e.partialEnd?"The printer stopped reporting before this session ended.":"",i.costConfigured?"":"Select a power (or energy) sensor and a price sensor in the card editor to estimate cost."].filter(Boolean);return pt({label:s,secondary:W`${o} · ${lr(e.end-e.start)}${e.partialStart||e.partialEnd?" · partial":""}<br />${c}`,icon:e.open&&a?"mdi:pause":Bs[r]??hs.print,tone:r,className:"print-record",summary:W`<strong>${l}</strong><small>${t?ir(t.energy,n):"No energy sensor"}</small>`,expanded:this.unfolded.has(e.start),onToggle:()=>{this.unfolded.delete(e.start)||this.unfolded.add(e.start),this.host.requestUpdate()},content:W`<div class="family-facts">
          ${st({label:"Started",value:ur(e.start,n)})}
          ${st({label:"Ended",value:e.open?"Still in progress":ur(e.end,n)})}
          ${t&&null!==t.averagePrice?st({label:"Average tariff",value:er(t.averagePrice,n),unit:i.priceUnit}):K}
        </div>
        ${m.map(e=>W`<p class="family-hint">${e}</p>`)}`})}}const Gs={},Vs=De(class extends Ue{constructor(){super(...arguments),this.ot=Gs}render(e,t){return t()}update(e,[t,i]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return V}else if(this.ot===t)return V;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,i)}}),Ks=e=>e.currentTarget;function Zs(e,t,i){const n=e.usable(i);return W`<span class="print-art">${n?W`<img src=${n} alt="" loading="lazy" decoding="async" @error=${()=>e.failed(n)} />`:W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span>`}class Ys{constructor(e,t){this.host=e,this.context=t,this.query="",this.filter=To,this.missing=null,this.videoId=""}closed(){this.query="",this.filter=To,this.missing=null}lookFor(e,t){this.missing={task:e,began:t}}view(e){const t=this.context.printer();return"timelapse"===e?this.videoView():t?{title:"Prints",content:this.content(t),wide:!0,long:!0}:{title:"Prints",content:ms()}}content(e){const{library:t}=this.context,{list:i,loading:n,error:a}=t,r=ps(e,this.context.config()),o=r&&e.helper?jn(e.helper):null,{missing:s}=this,l=s&&i&&!n&&!t.named(s.task,s.began)?`“${t.title(s.task,s.began)}” ${t.file(s.task)?"has several plates. Choose one.":"is not among the saved prints. Choose another one."}`:null;return W`<div class="modal-content family-tile-group">
      ${r?this.startRow(e):K}
      ${xt({label:"Print history and cost",icon:ve.history,onClick:e=>this.context.open("history",Ks(e))})}
      ${o?dt({title:"No print can start now",message:o,tone:"warning"}):K}
      ${l?dt({message:l,icon:ve.search}):K}
      ${a?ht({state:"error",message:a,onRetry:()=>{t.load()},retrying:n}):K}
      ${i&&(i.prints.length||i.timelapses.length)?this.results(i,r):a?K:ht(n||!i?{state:"loading",message:"Reading saved prints…"}:{state:"empty",message:"No saved prints yet. A print appears here after Home Assistant has seen it once."})}
      ${i?.skipped?W`<p class="family-hint">${1===i.skipped?"One saved file":`${i.skipped} saved files`} could not be read.</p>`:K}
    </div>`}startRow(e){const t=e.helper?.start,i=Bn(t)?this.context.library.started():null;return i?xt({label:`Starting ${this.context.library.startTitle()}`,secondary:Yo(t,this.context.format()).text,icon:"mdi:play",tone:"accent",onClick:e=>this.context.choosePrint(i,Ks(e))}):K}results(e,t){const i=function({prints:e,timelapses:t}){const i=Po(e),n=e.some(e=>Eo(e).some(e=>!i.includes(e))),a=[{value:To,label:"All"},...i.map(e=>({value:`material:${e}`,label:e})),...n?[{value:Mo,label:"Other"}]:[]],r=a.length>2?a:a.slice(0,1);return t.length?[...r,{value:Ao,label:"Timelapses"}]:r.length>1?r:[]}(e),n=i.some(({value:e})=>e===this.filter)?this.filter:e.prints.length?To:Ao,a=n===Ao,r=this.context.format(),o=a?e.timelapses.length:e.prints.length,s=(a?"timelapse":"print")+(1===o?"":"s"),l=a?(c=e.timelapses,d=this.query,c.filter(({title:e})=>No(d,e))):function(e,t,i){const n=i===Mo?Po(e):[];return e.filter(e=>{const a=Eo(e);return(i===Mo?a.some(e=>!n.includes(e)):!i.startsWith("material:")||a.includes(i.slice(9)))&&No(t,e.title,e.plate_name,...a)})}(e.prints,this.query,n);var c,d;return W`<div class="family-search print-search">
        <ha-icon .icon=${ve.search} aria-hidden="true"></ha-icon>
        <input
          class="family-input"
          type="search"
          enterkeyhint="search"
          autocomplete="off"
          placeholder=${`Search ${o} ${s}`}
          aria-label=${`Search ${s}`}
          .value=${this.query}
          @input=${e=>{this.query=e.target.value,this.host.requestUpdate()}}
        />
      </div>
      ${i.length?vt({label:"Show",options:i,value:n,onChange:e=>{this.filter=e,this.host.requestUpdate()}}):K}
      <p class="family-visually-hidden" role="status">${l.length} of ${o} ${s} shown</p>
      ${l.length?Vs([e,this.query,n,t,this.context.library.broken,this.context.library.linked,JSON.stringify(r)],()=>W`<div class="print-grid">${a?Rs(l,({id:e})=>e,e=>this.videoTile(e)):Rs(l,({path:e,plate:t})=>`${t} ${e}`,i=>this.printTile(i,e,t))}</div>`):ht({state:"empty",message:this.query.trim()?`Nothing found for “${this.query.trim()}”.`:"Nothing here yet."})}`}printTile(e,t,i){const n=Ro(e,t.prints),a=i?(({problem:e})=>e&&"not_ready"!==e.code?/^.*?[.!?](?=\s|$)/.exec(e.message)?.[0]??e.message:"")(e):"",r=[...new Set(e.filaments.map(({color:e})=>e).filter(e=>!!e))];return W`<button
      class="print-tile family-surface ${a?"unfit":""}"
      type="button"
      title=${[e.title,n,e.problem?.message].filter(Boolean).join("\n")}
      aria-haspopup="dialog"
      @click=${t=>this.context.choosePrint(e,Ks(t))}
    >
      ${Zs(this.context.library,hs.print,e.picture)}
      <span class="print-copy">
        <strong>${e.title}</strong>
        ${n?W`<small class="print-plate">${n}</small>`:K}
        <small class="print-facts">
          ${e.seconds?W`<span>${lr(1e3*e.seconds)}</span>`:K}
          ${e.grams?W`<span>${Wo(e.grams,this.context.format())}</span>`:K}
          <span>${r.slice(0,4).map(e=>W`<i class="color-dot" style=${ba([e])}></i>`)}${Eo(e).join(", ")}</span>
        </small>
        ${a?W`<small class="print-problem">${a}</small>`:K}
      </span>
    </button>`}videoFacts({saved_at:e,size:t}){const i=this.context.format(),n=Zn(e);return[null===n?"":`Saved ${br(n,Date.now(),i)}`,`${tr(t/1e6,t<1e7?1:0,i)} MB`].filter(Boolean)}videoTile(e){return W`<button
      class="print-tile video family-surface"
      type="button"
      title=${e.title}
      aria-haspopup="dialog"
      @click=${t=>{this.videoId=e.id,this.context.open("timelapse",Ks(t))}}
    >
      ${Zs(this.context.library,hs.timelapse,e.picture)}
      <span class="print-copy">
        <strong>${e.title}</strong>
        <small class="print-facts">${this.videoFacts(e).map(e=>W`<span>${e}</span>`)}</small>
      </span>
    </button>`}videoView(){const{library:e}=this.context,t=e.list?.timelapses.find(({id:e})=>e===this.videoId);if(!t)return{title:"Timelapse",content:dt({message:"This timelapse is no longer saved in Home Assistant.",tone:"warning"})};const i=e.usable(t.url);return{title:t.title,wide:!0,content:W`<div class="modal-content family-tile-group">
        ${i?W`<video
              class="timelapse"
              src=${i}
              poster=${Qe(e.usable(t.picture)||void 0)}
              controls
              autoplay
              playsinline
              .muted=${!0}
              @error=${()=>e.failed(i)}
            ></video>`:e.loading?ht({state:"loading",message:"Opening the video…"}):dt({message:"The video cannot be played here.",tone:"warning",body:W`<a class="video-link" href=${t.url} target="_blank" rel="noreferrer">Open the file</a>`})}
        <p class="family-hint">${this.videoFacts(t).join(" · ")}</p>
      </div>`}}}const Js=[{value:"auto",label:"Auto"},{value:"on",label:"On"},{value:"off",label:"Off"}],Qs="External spool",Xs=e=>e.replace(/^./,e=>e.toUpperCase()),el=({type:e,color:t})=>Xs(`${xa(t)} ${e}`.trim()),tl=({problem:e})=>!!e&&"not_ready"!==e.code,il=e=>W`<p class="start-line warning">
  ${rt({icon:"mdi:alert-outline",tone:"warning"})}<span>${e}</span>
</p>`,nl=e=>e?[e]:[];function al(e,t){const{commands:i}=t,n=Yo(e.helper?.start,t.format()),a=us(t.config())?function(e){const{helper:t}=e;if(!t||!t.start.id||!Wn(t.start))return null;const{id:i}=t.start;return{id:"start.cancel",label:"Cancel",domain:Cn,service:"cancel_start",data:{device_id:t.deviceId,start_id:i},allowed:e=>e.helper?.start.id===i&&Wn(e.helper.start),confirmed:e=>e.helper?.start.id!==i||!Bn(e.helper.start)}}(e):null;return W`${et({value:n.value,label:"Start of the print",valueText:n.text,role:"progressbar",className:"progress-meter"})}
    ${a||i.pending("start.cancel")?W`<div class="hero-actions">${lt({label:"Cancel",ariaLabel:"Cancel the start",pending:i.pending("start.cancel"),pendingLabel:"Cancelling…",onClick:()=>{i.send(a)}})}</div>`:K}`}class rl{constructor(e,t){this.host=e,this.context=t,this.print=null,this.plan=null,this.error="",this.loading=!1,this.generation=0,this.plannedFor="",this.earlierStart="",this.trays=new Map,this.moved=new Set,this.bedLeveling="auto",this.flowCalibration="auto",this.timelapse=!0,this.plateIsEmpty=!1,this.confirmAgain=!1}choose(e){this.closed(),this.context.commands.dismiss("start.print"),this.print=e;const t=this.context.printer(),i=t?.helper?.start;this.earlierStart=!i||Bn(i)&&!Xo(t)?"":i.id}closed(){this.generation++,this.print=null,this.plan=null,this.error="",this.loading=!1,this.plannedFor="",this.trays.clear(),this.moved.clear(),this.bedLeveling="auto",this.flowCalibration="auto",this.timelapse=!0,this.plateIsEmpty=!1,this.confirmAgain=!1}settle(){const e=this.context.printer();if(!e||!this.print)return;if(this.mine(e)&&Xo(e))return void this.context.leave(1/0);if(!ps(e,this.context.config())||this.underWay(e))return;const t=Go(e);t!==this.plannedFor&&this.load(e,t)}mine(e){const t=e.helper?.start;return!!t&&!!this.print&&Bo(t,this.print)&&t.id!==this.earlierStart}underWay(e){return this.context.commands.pending("start.print")||this.mine(e)&&Bn(e.helper?.start)}async load(e,t){const i=this.context.hass(),{print:n}=this;if(!i||!e.helper||!n)return;const a=++this.generation;this.plannedFor=t,this.loading=!0,this.error="",this.plateIsEmpty&&(this.confirmAgain=!0),this.plateIsEmpty=!1,this.host.requestUpdate();try{const t=await((e,t,i)=>Dn(e,{type:`${Cn}/plan`,device_id:t.deviceId,path:i.path,plate:i.plate}))(i,e.helper,n);a===this.generation&&this.apply(t)}catch(e){a===this.generation&&(this.error=_n(e))}a===this.generation&&(this.loading=!1,this.host.requestUpdate())}apply(e){this.plan=e;const t=this.trays;this.trays=function(e,t){return new Map(e.filaments.flatMap(({filament:e,trays:i,suggested:n})=>{const a=[t.get(e),n].find(e=>i.some(t=>t.fits&&t.entity_id===e));return a?[[e,a]]:[]}))}(e,t);for(const[e,i]of t)this.trays.get(e)!==i&&this.moved.add(e)}isCurrent(e){return!!this.plan&&!this.loading&&!this.error&&this.plannedFor===Go(e)}command(e){const{plan:t}=this;if(!t)return null;const{trays:i,bedLeveling:n,flowCalibration:a,timelapse:r,plateIsEmpty:o}=this;return function(e,t,i,n){const a=e.helper?.start.id;return Un(e,{id:"start.print",label:"Start print",feature:"start_print",service:"start_print",data:{path:t.path,plate:t.plate,trays:Object.fromEntries(i.trays),bed_leveling:i.bedLeveling,flow_calibration:i.flowCalibration,timelapse:i.timelapse,plate_is_empty:i.plateIsEmpty},allowed:n,confirmed:e=>!!e.helper&&Bo(e.helper.start,t)&&e.helper.start.id!==a})}(e,t.print,{trays:i,bedLeveling:n,flowCalibration:a,timelapse:r,plateIsEmpty:o},e=>this.isCurrent(e)&&this.plan===t&&!t.blocked.length&&this.plateIsEmpty&&t.filaments.every(({filament:e})=>i.has(e)))}send(){const e=this.context.printer(),t=e&&this.command(e);e&&t?.allowed(e)&&(this.earlierStart=e.helper.start.id,this.context.commands.send(t),this.plateIsEmpty=!1,this.confirmAgain=!1,this.plannedFor="")}view(){const e=this.context.printer();if(!e||!this.print)return{title:"Start print",content:ms()};const t=this.plan?.print??this.print;if(this.underWay(e))return this.progressView(e,t);if(!ps(e,this.context.config()))return this.readOnlyView(e,t);const{plan:i}=this,n=i?tl(t)?[t.problem]:i.blocked:[],a=!!i&&!i.blocked.length,r=n.some(({code:e})=>"not_ready"===e),o=this.command(e);return{title:"Start print",equalFooter:!0,content:W`<div class="modal-content family-tile-group">
        ${this.outcome(e)} ${this.context.feedback("start")}
        ${this.summary(e,t)}
        ${this.error?ht({state:"error",message:this.error,retrying:this.loading,onRetry:()=>{this.plannedFor="",this.host.requestUpdate()}}):K}
        ${n.length?dt({title:tl(t)?"This file cannot be printed here":"It cannot start now",tone:"warning",message:n[0].message,body:n.length>1?W`<ul class="reasons">${n.slice(1).map(({message:e})=>W`<li>${e}</li>`)}</ul>`:void 0}):K}
        ${!i||tl(t)||r?this.filamentList(t):this.trayTiles(e,i)}
        ${i||this.error?K:ht({state:"loading",message:"Checking the printer and its trays…"})}
        ${a?W`${this.options()} ${this.readyTile(e,i)}`:K}
      </div>`,footer:W`${lt({label:"Cancel",onClick:()=>this.context.leave()})}
        ${lt({label:"Start print",icon:"mdi:play",primary:!0,pending:this.loading,pendingLabel:"Checking…",disabled:!o?.allowed(e),onClick:()=>this.send()})}`}}progressView(e,t){return{title:"Starting print",content:W`<div class="modal-content family-tile-group">
        <section class="family-surface family-group" aria-label="Start of the print">
          <div class="start-summary">
            ${this.picture(t)}
            <div class="start-copy">
              ${this.name(t)}
              <small role="status">${Yo(e.helper?.start,this.context.format()).text}</small>
            </div>
          </div>
          ${al(e,this.context)}
        </section>
        ${this.context.feedback("start")}
        <p class="family-hint">You can close this and put the phone away: the start goes on in Home Assistant.</p>
      </div>`}}readOnlyView(e,t){const i=us(this.context.config())&&e.helper?jn(e.helper):null;return{title:"Saved print",content:W`<div class="modal-content family-tile-group">
        ${i?dt({message:i,tone:"warning"}):K}
        ${this.summary(e,t)} ${this.filamentList(t)}
      </div>`}}outcome(e){const t=e.helper?.start;if(!t||!this.mine(e))return K;if("cancelled"===t.state&&!t.message)return dt({message:"The start was cancelled.",icon:ve.close});const i=es(t);return i?dt(i):K}picture(e){const{library:t}=this.context;return Zs(t,hs.print,(t.find(e)??e).picture)}name(e){const t=this.context.library.plate(e);return W`<strong>${e.title}</strong>${t?W`<small>${t}</small>`:K}`}summary(e,t){const i=this.context.format(),n=t.seconds?1e3*t.seconds:0,a=n&&this.plan&&!this.plan.blocked.length?vr(Date.now()+n,Date.now(),i).replace(/^R/,"r"):"",r=[t.plate_type_name,tl(t)?"":this.nozzleSize(e,t)].filter(Boolean).join(", ");return W`<section class="family-surface start-summary" aria-label="Print">
      ${this.picture(t)}
      <div class="start-copy">
        ${this.name(t)}
        ${n?W`<small>${[lr(n),a].filter(Boolean).join(", ")}</small>`:K}
        ${t.grams?W`<small>${Wo(t.grams,i)} of filament</small>`:K}
        ${r?W`<small>${r}</small>`:K}
      </div>
    </section>`}nozzleSize(e,t){const i=e.helper?.nozzles??{},n=[...new Set(t.filaments.map(({nozzle:e})=>e))],a=[...new Set(n.map(e=>e&&i[e]?.diameter))];return 1===a.length&&a[0]?`${tr(a[0],1,this.context.format())} mm nozzle${n.length>1?"s":""}`:""}filamentList(e){return W`<section class="family-surface family-group" aria-label="Filaments">
      ${e.filaments.map(e=>W`<div class="filament-line">
        ${bs({colors:nl(e.color)})}
        <span>${this.filamentTitle(e)}</span>
        ${e.nozzle?W`<small>${va(e.nozzle)} nozzle</small>`:K}
      </div>`)}
    </section>`}filamentTitle(e){return[el(e),e.grams?Wo(e.grams,this.context.format()):""].filter(Boolean).join(", ")}trayTiles(e,t){const i=Ko(t,this.trays).trays;return t.filaments.map(t=>{const n=`filament-${t.filament}`,a=new Map,r=t.trays.filter(e=>null!==e.ams||"empty"!==e.reason);for(const i of r.length?r:t.trays){const t=this.sourceName(e,i);a.set(t,[...a.get(t)??[],i])}const o=[...a.keys()].map(e=>e===Qs?"the external spool":e),s=t.nozzle?"this nozzle":"the nozzle",l=`${new Intl.ListFormat("en").format(o)||"nothing"} ${o.length>1?"feed":"feeds"} ${s}.`;return W`<section class="family-surface family-group" data-filament=${t.filament} aria-labelledby=${n}>
        <div class="feed-head">
          ${bs({colors:nl(t.color)})}
          <div class="feed-title">
            <h3 id=${n}>${this.filamentTitle(t)}</h3>
            <small>${Xs(l)} ${t.trays.some(({fits:e})=>e)?"Choose a tray.":o.length?"No tray fits.":""}</small>
          </div>
          ${t.nozzle?ct({label:`${va(t.nozzle)} nozzle`}):K}
        </div>
        ${[...a].map(([e,i])=>W`
          ${a.size>1?W`<small class="source-title">${e}</small>`:K}
          <div class="family-tile-grid" role="group" aria-label=${`Tray for the ${this.filamentTitle(t)}, ${e}`}>
            ${i.map(i=>this.trayTile(i,t,e))}
          </div>`)}
        ${this.moved.has(t.filament)?il(this.trays.has(t.filament)?"The chosen tray no longer fits, so another one is selected.":"The chosen tray no longer fits."):K}
        ${(i.get(t.filament)??[]).map(({message:e})=>il(e))}
      </section>`})}sourceName(e,t){return null===t.ams?Qs:e.ams.find(({trays:e})=>e.some(({id:e})=>e===t.entity_id))?.label??`AMS ${t.ams}`}trayTile(e,t,i){const n=this.trays.get(t.filament)===e.entity_id,a=null===e.tray?"External":`Tray ${e.tray}`,r="empty"===e.reason,o="unknown_material"===e.reason||!r&&!e.type,s=r?"Empty":o?"Not set":e.type,l="material"===e.reason?e.type?.toLowerCase()===t.type.toLowerCase()?"Not from an AMS":`Not ${t.type}`:"drying"===e.reason?"Drying":e.fits&&null!==e.remain&&e.remain>=0?`${sr(Math.min(100,e.remain),this.context.format())} left`:"",c=[`${i}${null===e.tray?"":`, tray ${e.tray}`}`,r||o?s:[el({type:e.type,color:e.color}),e.name].filter(Boolean).join(", "),l].filter(Boolean).join(": ");return W`<button
      class=${n?"family-device-face chosen tray-choice":"family-device-face tray-choice"}
      type="button"
      data-tray=${e.entity_id}
      aria-pressed=${n?"true":"false"}
      aria-label=${c}
      title=${c}
      ?disabled=${!e.fits}
      @click=${()=>{this.trays=new Map(this.trays).set(t.filament,e.entity_id),this.moved.delete(t.filament),this.host.requestUpdate()}}
    >
      ${It({name:s??"",disc:bs({colors:nl(e.color),empty:r,className:"family-device-disc"}),body:W`<span class="family-device-state tray-place">${a}</span>`,state:l||void 0})}
    </button>`}options(){const e=(e,t,i,n)=>yt({label:e,icon:t,className:"choice-row",control:vt({label:e,options:Js,value:i,className:"start-switch",onChange:e=>{n(e),this.host.requestUpdate()}})});return W`<section class="family-surface family-group start-options" aria-label="Options">
      ${e("Level the bed",hs.leveling,this.bedLeveling,e=>{this.bedLeveling=e})}
      ${e("Calibrate flow","mdi:water-outline",this.flowCalibration,e=>{this.flowCalibration=e})}
      ${bt({label:"Record a timelapse",icon:hs.timelapse,checked:this.timelapse,surface:!1,onChange:e=>{this.timelapse=e,this.host.requestUpdate()}})}
    </section>`}readyTile(e,t){const i=[["door",e.door],["lid",e.topCover]],n=i.filter(([,e])=>"off"===e?.state).map(([e])=>e),a=n.length&&!i.some(([,e])=>"on"===e?.state)?`, ${n.join(" and ")} closed`:"";return W`<section class="family-surface family-group start-ready" aria-label="Before the start">
      <p class="start-line">
        ${rt({icon:"mdi:check",tone:"success"})}<span>Printer is ready${a}</span>
      </p>
      ${Ko(t,this.trays).other.map(({message:e})=>il(e))}
      ${xs({label:"I checked that the plate is empty",icon:hs.plate,checked:this.plateIsEmpty,disabled:!this.isCurrent(e),note:this.confirmAgain?W`<span role="status">Something on the printer has changed. Look through this page and confirm again.</span>`:void 0,onChange:e=>{this.plateIsEmpty=e,this.confirmAgain=!1,this.host.requestUpdate()}})}
    </section>`}}const ol=432e5,sl=e=>e.currentTarget;function ll(e){switch(e){case"paused":case"failed":return"var(--family-warning)";case"finished":return"var(--family-success)";default:return"var(--family-active)"}}class cl{constructor(e,t){this.host=e,this.context=t,this.dismissedStart=""}reset(){this.dismissedStart=""}get printer(){return this.context.printer()}get showControls(){return us(this.context.config())}number(e,t=0){return tr(e,t,this.context.format())}header(){const e=this.context.config(),t=this.context.printer(),i=t?this.chip(t):{label:e?.printer_entity?"Unavailable":"Setup",tone:this.context.hass()?.states[e?.printer_entity??""]?"error":"neutral"},n=t&&ma(t),a=!!t&&(ha(n)||Bn(t.helper?.start));return W`<header class="family-header">
      <div
        class="family-brand ${a?"on":""}"
        style=${a?`--family-brand-fill:${ll(ha(n)?n:"printing")}`:K}
      >
        <ha-icon icon="mdi:printer-3d-nozzle" aria-hidden="true"></ha-icon>
      </div>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${t?.name||e?.name||"3D printer"}</h1>
          ${ct({...i,className:"accent"===i.tone?"in-progress":""})}
        </div>
        <div class="family-subtitle">${t?this.subtitle(t):"Bambu Lab printer"}</div>
      </div>
      ${t?W`<button
            class="family-icon-button"
            type="button"
            data-nav="details"
            title="Details"
            aria-label="Details"
            aria-haspopup="dialog"
            @click=${e=>this.context.open("details",sl(e))}
          >
            <ha-icon .icon=${ve.details} aria-hidden="true"></ha-icon>
          </button>`:K}
    </header>`}chip(e){const t=ma(e);if(Bn(e.helper?.start)&&!ha(t))return{label:"Starting",tone:"accent"};if(Ho(e)&&"paused"!==t)return{label:"Calibrating",tone:"accent"};return Oa(e).some(e=>"error"===e.tone)&&pa(t)?{label:"Check printer",tone:"error"}:pa(t)&&Nr(e)?{label:Rr(e)?"Changing filament":"Busy",tone:"accent"}:"idle"===t||this.resultIsOld(e)?{label:"Ready",tone:"success"}:{label:ya(t),tone:wa(t)}}subtitle(e){const t=Date.now(),i=ma(e),n=function(e,t,i,n=Date.now()){if("printing"!==e)return null;if(t&&!Kn(t.state)){const e=Date.parse(t.state);if(Number.isFinite(e)&&e>=n-6e4)return e}if(!i||Kn(i.state))return null;const a=fr(i);if(null===a||a<=0)return null;const r=Date.parse(i.last_updated??""),o=(Number.isFinite(r)&&r<=n?r:n)+a;return o>=n-6e4?o:null}(i,e.end,e.remaining,t),a=this.context.format();if(null!==n)return W`<time
        class="hero-ready"
        datetime=${new Date(n).toISOString()}
        title=${`Estimated ready ${ur(n,a)}`}
        >${vr(n,t,a)}</time
      >`;if("offline"===i||"unavailable"===i){const i=ga(e);return null===i?"Bambu Lab printer":`Updated ${dr(i,t)}`}const r=e.mqttMode?.state;return"local"===r?"Local connection":"bambu_cloud"===r?"Bambu Lab cloud connection":"Bambu Lab printer"}notices(){const e=this.context.printer();if(!e)return K;const t=ma(e),i=[];"offline"!==t&&"unavailable"!==t||i.push(dt({message:"unavailable"===t?"The printer is unavailable or offline. Readings may be stale and cost tracking is paused.":"The printer is offline. Readings may be stale and cost tracking is paused.",tone:"warning"}));const n=this.showControls?this.context.controls.filamentQuestion():K;i.push(n);for(const{details:t,error:a,...r}of Oa(e,n!==K)){const n=a&&this.showControls?this.answers(e,a):[];i.push(dt({...r,actions:[...n,...t&&!n.length?[{label:"Details",hasPopup:"dialog",onClick:()=>this.context.open("details")}]:[]]}))}i.push(this.context.feedback("error"),this.startNotice(e)),"on"===e.door?.state&&ua(t)&&i.push(dt({message:`The enclosure door is open${Ho(e)?"":" while printing"}.`,tone:"warning"}));const a=i.filter(e=>e!==K);return a.length?W`<div class="notices">${a}</div>`:K}answers(e,t){const{commands:i}=this.context;if("ready"!==e.helper?.state)return[];const n="paused"===ma(e)&&Ir(e)&&Er(e.controls.resume);return t.answers.flatMap(a=>{if("resume"===a.action&&n)return[];const r=to(e,a);return r?.allowed(e)?[{label:r.label,hasPopup:Hn(t,a)?"dialog":void 0,pending:i.pending(r.id),pendingLabel:"Waiting for the printer…",disabled:i.pending("error"),onClick:e=>this.answer(a,t,e)}]:[]})}answer(e,t,i){const n=this.context.printer(),a=n&&to(n,e);if(!n||!a||n.helper?.error?.code!==t.code)return;const{commands:r}=this.context,o=()=>r.sectionOutcomes("error").forEach(([e])=>r.dismiss(e)),s=Hn(t,e);s?this.context.confirm({...s,action:a.label,command:a,onSend:o},i?sl(i):void 0):(o(),r.send(a))}startNotice(e){const t=e.helper?.start,i=t&&es(t);if(!i||t.id===this.dismissedStart)return K;if(ha(ma(e))!==Jo(t))return K;const n=Zn(e.start?.state)??0,a="unconfirmed"!==t.state||Jo(t)?0:this.lastPrint(e)?.end??0;return t.changedAt&&Math.max(n,a)>t.changedAt||Date.now()-(t.changedAt??Date.now())>ol?K:dt({...i,action:{label:"Dismiss",onClick:()=>{this.dismissedStart=t.id,this.host.requestUpdate()}}})}body(e){const t=this.context.config()?.show_camera&&this.printer.camera?this.context.camera():K;return W`<main class="panel" aria-label="overview panel">
        <div class="overview-grid ${t===K?"":"with-camera"}">${this.jobTile()} ${t}</div>
        ${this.readings()} ${e} ${this.maintenance()}
      </main>
      ${this.navigation()}`}jobTile(){const{printer:e}=this;return ha(ma(e))?this.activeTile(e):Bn(e.helper?.start)?this.startTile(e):this.lastTile(e)}hero(e){const t=function(e){switch(e){case"printing":return{mode:"pulse",active:!0,color:"var(--family-active)"};case"preparing":return{mode:"static",active:!0,color:"var(--family-active)"};case"paused":case"failed":return{mode:"static",active:!0,color:"var(--family-warning)"};case"finished":return{mode:"static",active:!0,color:"var(--family-success)"};default:return{mode:"none",active:!1,color:"transparent"}}}(e.status),i=e.glows&&t.active,n=Ct({weak:`color-mix(in srgb, ${t.color} 12%, transparent)`,strong:`color-mix(in srgb, ${t.color} 26%, transparent)`},t.mode,i);return W`<div class="hero-wrap family-tile-wrap">
      ${Mt(n)}
      <section
        class="hero family-surface family-tile-face ${i?"on":""}"
        style=${`--hero-accent:${ll(e.status)}`}
        aria-label=${e.label}
      >
        ${e.content}
      </section>
    </div>`}activeTile(e){const t=ma(e),i=function(e){if(null!==e&&Number.isFinite(e))return Math.max(0,Math.min(100,e))}(Jn(e.progress)),n=fr(e.remaining),a=Jn(e.printWeight),r=this.taskTitle(e),o=Ho(e),s=o?[]:["preparing"===t&&Qn(e.stage)?va(e.stage?.state):Qn(e.currentLayer)&&Qn(e.totalLayers)?`Layer ${e.currentLayer?.state} of ${e.totalLayers?.state}`:null,a?`${this.number(a,1)} g`:null].filter(e=>!!e);return this.hero({status:t,glows:!0,label:o&&"paused"!==t?r:`${ya(t)}: ${r}`,content:W`<div class="hero-top">
          ${this.picture(null,this.coverUrl(e))}
          <div class="hero-copy">
            <h2 class="hero-task">${r}</h2>
            <div class="hero-progress-row">
              ${jt({value:void 0===i?void 0:this.number(i),unit:"%",className:"hero-percent"})}
              <span class="hero-remaining">${null!==n&&n>0?`${cr(n)} left`:"Time left unknown"}</span>
            </div>
          </div>
        </div>
        ${et({value:i,label:"Print progress",role:"progressbar",className:"progress-meter"})}
        <div class="hero-meta">${s.map(e=>W`<span>${e}</span>`)}${this.cost(" so far")}</div>
        ${this.showControls?this.context.controls.jobRow({more:!0}):K}`})}taskTitle(e){return Qn(e.task)&&this.context.printTitle(e.task.state,Zn(e.start?.state))||"Current print"}startTile(e){const t=e.helper.start,i=this.context.library.startTitle()||"Print";return this.hero({status:"preparing",glows:!0,label:`Starting: ${i}`,content:W`<div class="hero-top">
          ${this.picture(this.context.library.started()?.picture)}
          <div class="hero-copy">
            <span class="eyebrow">Starting a print</span>
            <h2 class="hero-task">${i}</h2>
            <span class="hero-note" role="status">${Yo(t,this.context.format()).text}</span>
          </div>
        </div>
        ${al(e,this.context)} ${this.context.feedback("start")}`})}lastTile(e){const t=this.lastPrint(e),i=this.context.format(),n=ma(e),a="offline"===n||"unavailable"===n,r=!!t&&t.task===e.task?.state,o=t?`Last print ${t.outcome??(t.end?"ended":"")} ${t.end?br(t.end,Date.now(),i):""}`.trim():a?"Printer offline":"Ready to print",s=t?this.context.printTitle(t.task,t.began)||"Print":"No active print",l=t?.print?.grams??(r?Jn(e.printWeight):null),c=t?[null!==t.start&&null!==t.end?lr(t.end-t.start):null,l?`${this.number(l)} g`:null,dl(t.print),t.connectionLost?"connection lost":null].filter(e=>!!e):[a?"Last known readings":"Waiting for a print"];return this.hero({status:n,glows:"failed"===n&&!this.resultIsOld(e),label:`${o}: ${s}`,content:W`<div class="hero-top">
          ${this.picture(t?.print?.picture,!t||r?this.coverUrl(e):"")}
          <div class="hero-copy">
            <span class="eyebrow">${o}</span>
            <h2 class="hero-task ${t?"":"muted"}">${s}</h2>
            <div class="hero-facts">${c.map(e=>W`<span>${e}</span>`)}${t?.recorded?this.cost():K}</div>
          </div>
        </div>
        ${this.printActions(e,t)}
        ${this.context.feedback("job","answer","start")}`})}printActions(e,t){const{library:i}=this.context;return t&&e.helper&&ps(e,this.context.config())?W`<div class="hero-actions">
      ${lt({label:"Print again",icon:"mdi:play",hasPopup:"dialog",primary:"ready"===e.helper.state,disabled:i.loading&&!i.list,onClick:e=>{t.print?this.context.choosePrint(t.print,e&&sl(e)):(this.context.prints.lookFor(t.task,t.began),this.context.open("prints",e&&sl(e)))}})}
    </div>`:K}lastPrint(e){const{records:t,library:i}=this.context,n=t.lastCompletedSession(),a=this.ownLastPrint(e);if(!n||a&&(a.began??0)>n.end-6e4)return a;const r=n.task??"";return{task:r,began:n.start,start:n.partialStart?null:n.start,end:n.end,outcome:"finished"===n.status?"finished":"failed"===n.status?"stopped":null,connectionLost:n.partialEnd,recorded:!0,print:i.named(r,n.start)}}ownLastPrint(e){const t=Qn(e.task)?String(e.task?.state).trim():"";if(!t||fa(t))return null;const i=ma(e),n=Zn(e.end?.state),a=null!==n&&n<=Date.now(),r=Zn(e.start?.state);return{task:t,began:r,start:a?r:null,end:a?n:null,outcome:"finished"===i?"finished":"failed"===i?"stopped":null,connectionLost:!1,recorded:!1,print:this.context.library.named(t,r)}}resultIsOld(e){const t=ma(e);if("finished"!==t&&"failed"!==t)return!1;if(fa(e.task?.state))return!0;const i=this.lastPrint(e)?.end;return!!i&&Date.now()-i>ol}cost(e=""){const{records:t}=this.context;if(!t.costConfigured)return K;const i=this.context.format(),n=t.currentQuote(),a=n?n.energy<=0&&n.gaps?"No cost estimate":n.pricedEnergy<=0&&n.unpricedEnergy>0?"Cost unpriced":null:e?"Estimating cost…":null;if(!n&&!a)return K;const r=a??t.cost(n.cost),o=n?`${ir(n.energy,i)} · ${null!==n.averagePrice?`avg ${er(n.averagePrice,i)} ${t.priceUnit}`:"no priced energy"}${function(e){return e.gaps?" · partial":e.unpricedEnergy>0?" · unpriced period":""}(n)}`:"Reading recorder history for this print";return W`<button
      class="cost-button"
      type="button"
      aria-haspopup="dialog"
      title=${o}
      aria-label=${`Electricity cost: ${r}${a?"":e}. ${o}. Open print history.`}
      @click=${e=>this.context.open("history",sl(e))}
    ><span class="cost-value">${r}</span>${a?K:e}</button>`}coverUrl({coverImage:e}){const t=e?.attributes?.entity_picture;return Qn(e)&&"string"==typeof t&&t?`${t}${t.includes("?")?"&":"?"}state=${encodeURIComponent(e.state)}`:""}picture(e,t=""){const i=this.context.library.usable(e,t);return i?W`<button
      class="hero-art"
      type="button"
      title="Open print preview"
      aria-label="Open print preview"
      aria-haspopup="dialog"
      @click=${e=>this.context.open("preview",sl(e))}
    >
      <img src=${i} alt="" loading="lazy" @error=${()=>this.context.library.failed(i,i===e)} />
    </button>`:W`<div class="hero-art" aria-hidden="true">
        <ha-icon .icon=${hs.print}></ha-icon>
      </div>`}previewView(){const e=this.context.printer();if(!e)return{title:"Print preview",content:ms(),wide:!0};const t=e.helper?.start,i=ha(ma(e)),n=i?null:this.lastPrint(e),a=!i&&Bn(t),{library:r}=this.context,o=a?r.started()?.picture:n?.print?.picture,s=r.usable(o,a?"":this.coverUrl(e)),l=i?this.taskTitle(e):a?r.startTitle():n&&this.context.printTitle(n.task,n.began);return{title:"Print preview",wide:!0,content:W`<div class="preview-dialog">
        ${s?W`<img class="preview-large" src=${s} alt="Print preview" @error=${()=>r.failed(s,s===o)} />`:W`<div class="empty-state">
              <strong>Print preview unavailable</strong>
              <span>The Bambu cover image is not available for this print.</span>
            </div>`}
        <p class="family-hint">${l||"Print preview"}</p>
      </div>`}}readings(){const{printer:e}=this,t=Tr(e),i=[...[...t.nozzles.map(t=>this.heatTile({name:t.label,shortName:t.side?"Nozzle "+("left"===t.side?"L":"R"):void 0,icon:hs.nozzle,reading:t.side?`${t.side}-nozzle`:"nozzle",entity:t.temperature,target:t.target,unused:ha(ma(e))&&null!==t.side&&!t.selected})),this.heatTile({name:"Bed",icon:hs.bed,reading:"bed",entity:e.bed,target:e.bedTarget}),this.heatTile({name:"Chamber",icon:hs.chamber,reading:"chamber",entity:e.chamber,target:e.chamberTarget})],...!1===this.context.config()?.show_ams?[]:this.sourceTiles(t,e)].filter(e=>e!==K);return i.length?W`<div class="readings family-tile-grid">${i}</div>`:K}readingAction(e){return this.showControls?{hint:"Open printer control",dialog:!0,run:e=>this.context.open("control",sl(e))}:{hint:"Open entity details",dialog:!1,run:()=>this.context.moreInfo(e.entity_id)}}heatTile(e){const{name:t,entity:i,target:n}=e;if(!i)return K;const a=Qn(i)?Jn(i):null,r=ea(n),o=null!==a&&!!r,s=Xn(i)||"°C",l=o?`${this.number(r)} ${Xn(n)||s}`:"",c=null===a?At.toLowerCase():[`${this.number(a)} ${s}`,l?`target ${l}`:e.unused?"not used":ta(n)].filter(Boolean).join(", "),d=this.readingAction(i);return W`<div class="family-tile-wrap" data-reading=${e.reading}>
      ${Mt(Ct(St.heat,"static",o))}
      ${Dt({label:t,shortLabel:e.shortName,icon:e.icon,value:this.number(a),unit:s,available:null!==a,note:l?`of ${l}`:void 0,on:o,activeTone:"heat",ariaLabel:`${t}: ${c}. ${d.hint}`,hasPopup:d.dialog?"dialog":void 0,onClick:d.run})}
    </div>`}sourceTiles(e,t){const i=[...e.nozzles.flatMap(e=>e.units.map(t=>({unit:t,feeds:e.side?e.label:""}))),...e.units.map(e=>({unit:e,feeds:zr(e)?"Track switch":""}))].sort((e,t)=>e.unit.index-t.unit.index),n=[...e.nozzles.flatMap(e=>e.spools.map(t=>({spool:t,feeds:e.side?e.label:""}))),...e.spools.map(e=>({spool:e,feeds:""}))],a=i.length?n.filter(({spool:e})=>!e.empty||e.active):n;return[...i.map(({unit:e,feeds:i})=>this.unitTile(e,i,t)),...a.map(({spool:e,feeds:i})=>this.spoolTile(e,i,a.length>1,t))]}feeding(e){return"printing"===ma(e)&&!Ho(e)}unitTile(e,t,i){const n=this.feeding(i)?e.trays.find(e=>e.active):void 0,a=e.trays.find(e=>e.loaded),r=Jn(e.humidity),o=null===r?"":sr(r,this.context.format()),s=e.drying&&e.dryingRemaining?lr(6e4*e.dryingRemaining):"",l=[t,n?`printing from tray ${n.slot}`:a?`tray ${a.slot} loaded`:"",e.drying?"drying"+(s?`, ${s} left`:""):"",o&&`${o} humidity`,...e.trays.map(e=>`tray ${e.slot} ${e.empty?"empty":`${xa(e.color)} ${e.name}`}`)];return this.sourceTile({name:e.label,spoken:l,spools:e.trays,feeding:!!n,drying:e.drying,state:e.drying?"Drying":void 0,humidity:e.drying?"":o})}spoolTile(e,t,i,n){const a=this.feeding(n)&&e.active,r=e.remainEnabled&&null!==e.remain&&e.remain>=0?sr(Math.min(100,e.remain),this.context.format()):null,o=e.empty?"Empty":[e.type||e.name,r].filter(Boolean).join(" · ");return this.sourceTile({name:i&&e.nozzle?"External "+("left"===e.nozzle?"L":"R"):"External",spoken:["external spool",t,a?"printing from this spool":"",e.empty?"":xa(e.color),e.empty?"empty":o],spools:[e],feeding:a,drying:!1,state:o})}sourceTile(e){const t=e.drying?"heat":"active",i=e.drying||e.feeding;return W`<div class="family-tile-wrap" data-source=${e.name}>
      ${Mt(Ct(St[t],"static",i))}
      <button
        class="family-device-face ${i?"on":""}"
        type="button"
        aria-haspopup="dialog"
        aria-label=${`${e.name}: ${e.spoken.filter(Boolean).join(", ")}. Open filament`}
        @click=${e=>this.context.open("ams",sl(e))}
      >
        ${It({name:e.name,icon:hs.filament,on:i,tone:t,state:e.state,body:W`<span class="spool-dots">${e.spools.map(t=>W`<span
              class="spool-dot ${t.empty?"empty":t.colors.length?"":"none"} ${e.feeding&&t.active?"active":""}"
              style=${ba(t.empty?[]:t.colors)}
            ></span>`)}</span>
            ${e.humidity?W`<span class="humidity"><ha-icon icon="mdi:water-percent" aria-hidden="true"></ha-icon>${e.humidity}</span>`:K}`})}
      </button>
    </div>`}maintenance(){const e=function(e){const t=Da(e)?.message.toLowerCase();return La(e.hms).filter(e=>"neutral"===Ea(e.severity)&&e.message.toLowerCase()!==t)}(this.printer);return e.length?xt({label:1===e.length?"1 maintenance reminder":`${e.length} maintenance reminders`,secondary:e[0].message,icon:hs.reminder,tone:"warning",className:"maintenance",onClick:e=>this.context.open("details",sl(e))}):K}navigation(){return Ht({label:"Printer sections",items:[{page:"prints",label:"Prints",icon:"mdi:view-grid-outline",show:!!this.printer.helper},{page:"control",label:"Control",icon:"mdi:tune",show:this.showControls},{page:"ams",label:"Filament",icon:hs.filament,show:!1!==this.context.config()?.show_ams}].filter(e=>e.show).map(e=>({id:e.page,label:e.label,icon:e.icon,onClick:t=>this.context.open(e.page,sl(t))}))})}}function dl(e){if(!e?.filaments.length)return null;const[t,...i]=e.filaments;return i.length?[...new Set(e.filaments.map(e=>e.type))].join(" and "):`${xa(t.color)} ${t.type}`.trim()}const hl=36e5,pl=hl;class ml{constructor(e,t){this.host=e,this.context=t,this.list=null,this.loading=!1,this.error="",this.broken=new Set,this.generation=0,this.readFor="",this.triedAt=0,this.renewedAt=0,this.linkedAt=0,e.addController(this)}hostDisconnected(){this.generation++,this.loading=!1,this.readFor=""}reset(){this.hostDisconnected(),this.list=null,this.error="",this.renewedAt=0,this.linkedAt=0,this.broken=new Set}settle(){const e=this.context.printer();if(!e?.helper||!Fn(e,"start_print"))return this.readFor="",void(this.linkedAt=0);const t=!ha(ma(e))||!this.list&&Qo(e.helper.start,e.task?.state??"",Zn(e.start?.state));if(!1===this.context.hass()?.connected||!t)return void(this.readFor="");const{deviceId:i,state:n,nozzles:a}=e.helper,r=JSON.stringify([i,n,a,e.task?.state]),o=Date.now(),s=!!this.list&&o-this.linkedAt>36e6&&o-this.triedAt>pl;r===this.readFor&&!s||this.loading||(this.readFor=r,this.load())}async load(){const e=this.context.hass(),t=this.context.printer()?.helper;if(!e||!t||this.loading)return;const i=++this.generation;this.loading=!0,this.error="",this.triedAt=Date.now();try{const n=await((e,t)=>Dn(e,{type:`${Cn}/prints`,device_id:t.deviceId}))(e,t);if(i!==this.generation)return;this.list=n,this.linkedAt=Date.now(),this.broken=new Set}catch(e){i===this.generation&&(this.error=_n(e))}finally{i===this.generation&&(this.loading=!1)}}get linked(){return Date.now()-this.linkedAt<432e5}usable(e,t=""){return[this.linked?e:"",t].find(e=>!!e&&!this.broken.has(e))??""}failed(e,t=!0){this.broken=new Set(this.broken).add(e),!t||this.loading||Date.now()-this.renewedAt<pl||(this.renewedAt=Date.now(),this.load())}find({path:e,plate:t}){return this.list?.prints.find(i=>i.path===e&&i.plate===t)??null}started(){const e=this.context.printer()?.helper?.start;return e?.path&&this.list?.prints.find(t=>Bo(e,t))||null}file(e){return qo(this.list?.prints??[],e??"")}named(e,t,i){const n=this.context.printer()?.helper?.start,a=n&&null!==n.plate&&Qo(n,e??"",t,i)?this.started():null,r=a??this.file(e);return!r||!a&&Fo(r,this.list.prints)?null:r}plate(e){return Ro(e,this.list?.prints??[])}name(e){return[e.title,this.plate(e)].filter(Boolean).join(", ")}title(e,t,i){const n=this.named(e,t,i);if(n)return this.name(n);const a=this.context.printer()?.helper;return e&&a?.start.title&&a.start.taskName===e?a.start.title:this.file(e)?.title||function(e,t){if(fa(e))return"Calibration";const i=e.trim();return t&&!Uo.test(i)?Do(i):i}(e??"",!!a)}startTitle(){const e=this.context.printer()?.helper?.start,t=this.started();return t&&null!==e?.plate?this.name(t):e?.title??""}}e([$r],ml.prototype,"list",void 0),e([$r],ml.prototype,"loading",void 0),e([$r],ml.prototype,"error",void 0),e([$r],ml.prototype,"broken",void 0);const ul=864e5,fl=12e4;class gl{constructor(e,t){this.host=e,this.context=t,this.overview=null,this.overviewLoading=!1,this.overviewError="",this.history=null,this.historyLoading=!1,this.historyError="",this.live=null,this.liveStart=null,this.liveReady=!1,this.overviewRequested=!1,this.overviewGeneration=0,this.liveGeneration=0,this.historyGeneration=0,this.lastStatus=null,this.lastHistoryLoad=0,this.onVisibility=()=>{!document.hidden&&this.host.isConnected&&(ha(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))},e.addController(this)}hostConnected(){document.addEventListener("visibilitychange",this.onVisibility),this.startRefreshTimer()}hostDisconnected(){document.removeEventListener("visibilitychange",this.onVisibility),this.stopRefreshTimer(),this.clearFinishTimer(),this.abandon()}reset(){this.forget(),this.overviewError="",this.historyError="",this.lastStatus=null,this.clearFinishTimer()}forget(){this.abandon(),this.overview=null,this.history=null}abandon(){this.overviewGeneration++,this.liveGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.overviewRequested=!1,this.live=null,this.liveStart=null,this.liveReady=!1}settle(){const{printer:e}=this;e&&(this.overviewRequested||(this.overviewRequested=!0,this.loadOverview()),this.handleLive(e))}get hass(){return this.context.hass()}get config(){return this.context.config()}get printer(){return this.context.printer()}get status(){return ma(this.printer)}get costConfigured(){return!(!this.config?.price_entity||!this.config?.power_entity&&!this.config?.energy_entity)}get priceUnit(){const e=function(e){switch(e){case"EUR":return"€";case"USD":return"$";case"GBP":return"£";case"SEK":case"NOK":case"DKK":return"kr";case"PLN":return"zł";default:return e||""}}(this.context.format().currency);return e?`${e}/kWh`:"/kWh"}cost(e){return`≈ ${Xa(e,this.context.format())}`}sensorStart(e){const t=Zn(e.start?.state),i=Date.now();return null!==t&&t<=i+6e4&&t>i-2592e6?t:null}printStart(e){const t=this.sensorStart(e);if(null!==t)return t;const i=this.overview?.sessions.find(e=>e.open);return i?.start??null}handleLive(e){const t=ma(e),i=null!==this.lastStatus&&ha(this.lastStatus);if(this.lastStatus=t,ha(t)){const t=this.printStart(e)??(null!==this.liveStart?this.liveStart:Date.now());(null===this.liveStart||Math.abs(this.liveStart-t)>9e4)&&this.startLive(t);const i=oa(e.power),n=sa(e.price),a=Date.now();return void(this.live&&!this.live.lastAt?this.live={...this.live,lastAt:a,lastPower:i,lastPrice:n}:this.live&&this.live.lastAt>0&&(a-this.live.lastAt>=5e3||i!==this.live.lastPower||n!==this.live.lastPrice)&&this.advanceLive(a,e))}null!==this.liveStart?(this.liveGeneration++,this.liveStart=null,this.live=null,this.liveReady=!1,this.scheduleOverviewRefresh(8e3)):!i||"finished"!==t&&"failed"!==t&&"idle"!==t||this.scheduleOverviewRefresh(8e3)}startLive(e){this.liveGeneration++,this.liveStart=e,this.liveReady=!1,this.live={energy:0,cost:0,unpricedEnergy:0,lastAt:Date.now(),lastPower:oa(this.printer?.power),lastPrice:sa(this.printer?.price),gaps:!1};const t=this.overview?.sessions.find(t=>t.open&&Math.abs(t.start-e)<=9e4);t&&this.overview&&this.overview.chartStart<=e+3e5&&this.overview.chartEnd>=e?this.seedFromHistory(t,this.overview):this.overviewLoading||this.seedLive(e)}advanceLive(e,t){if(!this.live||e<this.live.lastAt)return;const i=oa(t.power),n=Zn(t.power?.last_updated)??Zn(t.power?.last_changed),a=null!==i&&i>2&&null!==n&&e-n>Gn?null:i,r=sa(t.price),o=this.live.lastAt;if(e-o>fl)return void(this.live=Ya(this.live,e,a,r,fl));const s=[],l=i=>{const n=Zn(i?.last_changed)??Zn(i?.last_updated),a=Zn(i?.last_updated);return i===t.power&&null===this.live?.lastPower&&(null===n||n<o)&&null!==a&&a>o?Math.min(e,a):null===n?e:Math.max(o,Math.min(e,n))};a!==this.live.lastPower&&s.push({t:l(t.power),kind:"power",value:a}),r!==this.live.lastPrice&&s.push({t:l(t.price),kind:"price",value:r});for(const e of s.sort((e,t)=>e.t-t.t))this.live=Ya(this.live,e.t,"power"===e.kind?e.value:this.live.lastPower,"price"===e.kind?e.value:this.live.lastPrice,fl);this.live=Ya(this.live,e,a,r,fl)}installLiveSeed(e,t,i,n){const a=(e,i=!1)=>{let n;for(const i of e){if(i.t>t)break;n=i}return i&&null!=n?.v&&n.v>2&&t-n.t>Gn?null:n?.v??null};if(this.live={energy:e.energy,cost:e.cost,unpricedEnergy:e.unpricedEnergy,lastAt:t,lastPower:a(i,!0),lastPrice:a(n),gaps:e.gaps},this.printer){const e=oa(this.printer.power)!==this.live.lastPower||sa(this.printer.price)!==this.live.lastPrice,i=[this.printer.power,this.printer.price].some(e=>(Zn(e?.last_changed)??Zn(e?.last_updated)??t)>t);this.advanceLive(Date.now(),this.printer),(e||i)&&this.live&&(this.live={...this.live,gaps:!0})}this.liveReady=!0}seedFromHistory(e,t){const i=Za(e,t.powerSeries,t.energySeries,t.priceSeries);this.installLiveSeed(i,t.chartEnd,t.powerSeries,t.priceSeries)}async seedLive(e){if(!this.hass||!this.config||!this.printer)return;const t=++this.liveGeneration,i=this.printer.power?.entity_id,n=this.printer.price?.entity_id,a=this.printer.energy?.entity_id,r=[i,n,a].filter(e=>!!e);if(!r.length)return this.liveReady=!0,void(this.live&&(this.live={...this.live,gaps:!0}));const o=Date.now(),s=e-3e5;try{const l=await this.hass.callApi("GET",qa(r,s,o));if(t!==this.liveGeneration||this.liveStart!==e||!ha(this.status))return;const c=Ha(l,r),d=i?Wa(c.get(i),e=>ia(e,Xn(this.printer?.power))):[],h=n?Wa(c.get(n),e=>aa(e,Xn(this.printer?.price))):[],p=Za({start:e,end:o},d,a?Wa(c.get(a),e=>na(e,Xn(this.printer?.energy))):[],h);this.installLiveSeed(p,o,d,h)}catch{if(t!==this.liveGeneration)return;this.liveReady=!0,this.live&&(this.live={...this.live,gaps:!0})}}scheduleOverviewRefresh(e){this.clearFinishTimer(),this.overviewGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.lastHistoryLoad=0,this.finishTimer=setTimeout(()=>{this.finishTimer=void 0,this.host.isConnected&&(this.loadOverview(!0),this.context.historyOpen()&&this.loadHistory(!0))},e)}clearFinishTimer(){void 0!==this.finishTimer&&(clearTimeout(this.finishTimer),this.finishTimer=void 0)}startRefreshTimer(){void 0===this.refreshTimer&&(this.refreshTimer=setInterval(()=>this.onTick(),3e5))}stopRefreshTimer(){void 0!==this.refreshTimer&&(clearInterval(this.refreshTimer),this.refreshTimer=void 0)}onTick(){this.host.isConnected&&!document.hidden&&(ha(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))}historyIds(){const e=this.printer;if(!e||!this.config)return{ids:[],status:""};return{ids:[[e.printer.entity_id,"status"],[e.task?.entity_id,"task"],[e.power?.entity_id,"power"],[e.current?.entity_id,"current"],[e.price?.entity_id,"price"],[e.energy?.entity_id,"energy"]].map(([e])=>e).filter(e=>"string"==typeof e&&!!e),status:e.printer.entity_id,task:e.task?.entity_id}}seriesFromHistory(e,t){const i=this.printer,n=Xn(i?.power),a=Xn(i?.current),r=Xn(i?.price),o=Xn(i?.energy);return{statusPoints:Ba(e.get(t.status)),taskPoints:t.task?Ba(e.get(t.task)):[],powerSeries:i?.power?Wa(e.get(i.power.entity_id),e=>ia(e,n)):[],currentSeries:i?.current?Wa(e.get(i.current.entity_id),e=>ra(e,a)):[],priceSeries:i?.price?Wa(e.get(i.price.entity_id),e=>aa(e,r)):[],energySeries:i?.energy?Wa(e.get(i.energy.entity_id),e=>na(e,o)):[]}}sessionsFor(e,t,i,n){const a=function(e,t,i,n){if(!e.length)return[];const a=[];let r;const o=(e,t,i=!1)=>{r&&(r.end=Math.max(r.start,e),r.status=t,r.open=!1,r.partialEnd=i,(r.end-r.start>=6e4||"failed"===t)&&a.push(r),r=void 0)};for(let t=0;t<e.length;t++){const a=e[t],s=da(a.state);if(r)if("printing"!==s&&"preparing"!==s&&"paused"!==s)if("finished"!==s&&"failed"!==s&&"idle"!==s){if("offline"===s||"unavailable"===s||"unknown"===s){const i=e[t+1],n=i?da(i.state):null;if(i&&i.t-a.t<=12e4&&n&&("printing"===n||"preparing"===n||"paused"===n||"finished"===n||"failed"===n))continue;o(a.t,s,!0);continue}}else o(a.t,s);else r.status=s;else"printing"!==s&&"preparing"!==s||(r={start:a.t,end:i,status:s,open:!0,partialStart:a.t<=n+1e3,partialEnd:!1})}r&&(r.end=Math.max(r.start,i),r.open=!0,a.push(r),r=void 0);for(const e of a)e.task=Ga(t,e);return a}(e,t,n,i),r=this.status;if(!ha(r))return a;const o=null!==this.printer?this.sensorStart(this.printer):null,s=a.find(e=>e.open);if(s)null!==o&&o<s.start-9e4&&(s.start=o,s.partialStart=!1);else{const e=o??this.liveStart??n-36e5,t=this.printer?.task?String(this.printer.task.state):void 0;a.push(function(e,t,i,n){return{start:e,end:Math.max(e,t),status:i,task:n,open:ha(i),partialStart:!0,partialEnd:!1}}(e,n,r,t))}return a}async loadOverview(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.overviewLoading)return;if(!e&&this.overview&&Date.now()-this.overview.loadedAt<6e4)return;const t=++this.overviewGeneration,{ids:i,status:n,task:a}=this.historyIds();if(!i.length)return;this.overviewLoading=!0,this.overviewError="";const r=Date.now(),o=r-ul;try{const e=await this.hass.callApi("GET",qa(i,o,r));if(t!==this.overviewGeneration)return;const s=Ha(e,i),l=this.seriesFromHistory(s,{status:n,task:a}),c=l.statusPoints.length?l.statusPoints:[{t:r,state:ma(this.printer)}],d=l.taskPoints.length?l.taskPoints:this.printer.task?[{t:r,state:this.printer.task.state}]:[],h=this.sessionsFor(c,d,o,r),p={loadedAt:Date.now(),chartStart:o,chartEnd:r,...Us(l.powerSeries,l.currentSeries,o,r),sessions:h,quotes:new Map,powerSeries:l.powerSeries,priceSeries:l.priceSeries,energySeries:l.energySeries};for(const e of h)p.quotes.set(e.start,Za(e,p.powerSeries,p.energySeries,p.priceSeries));this.overview=p,this.context.loaded("overview"),this.syncLiveFromOverview()}catch(e){if(t!==this.overviewGeneration)return;this.overviewError=e instanceof Error?e.message:"Home Assistant history is unavailable.",ha(this.status)&&null!==this.liveStart&&this.seedLive(this.liveStart)}finally{t===this.overviewGeneration&&(this.overviewLoading=!1)}}syncLiveFromOverview(){if(this.overview&&this.printer){if(ha(this.status)&&null!==this.liveStart){const e=this.overview.sessions.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);return void(!(e&&this.overview.chartStart<=this.liveStart+3e5)||this.liveReady&&this.live?.energy?this.liveReady||this.seedLive(this.liveStart):this.seedFromHistory(e,this.overview))}null!==this.liveStart&&(this.liveStart=null,this.live=null,this.liveReady=!1)}}ensureHistory(){this.history||this.historyLoading||this.historyError||this.loadHistory()}async loadHistory(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.historyLoading)return;if(!e&&this.history&&Date.now()-this.lastHistoryLoad<6e4)return;const t=++this.historyGeneration,{ids:i,status:n,task:a}=this.historyIds();if(!i.length)return void(this.historyError="No recorder entities are configured for this card.");this.historyLoading=!0,this.historyError="";const r=wr(this.config.history_days),o=Date.now(),s=o-864e5*r;try{const e=await this.hass.callApi("GET",qa(i,s,o));if(t!==this.historyGeneration)return;const l=Ha(e,i),c=this.seriesFromHistory(l,{status:n,task:a}),d=c.statusPoints.length?c.statusPoints:[{t:o,state:ma(this.printer)}],h=c.taskPoints.length?c.taskPoints:this.printer.task?[{t:o,state:this.printer.task.state}]:[],p=this.sessionsFor(d,h,s,o),m=new Map;let u=0,f=0,g=0;for(const e of p){const t=Za(e,c.powerSeries,c.energySeries,c.priceSeries);m.set(e.start,t);const i=e.open&&this.live&&this.liveStart===e.start?this.live:null,n=i?Ja(i).cost:t.cost,a=i?Ja(i).energy:t.energy;u+=n,f+=a,t.pricedEnergy>0&&g++}const y={loadedAt:Date.now(),chartStart:Math.max(s,o-ul),chartEnd:o,...Us(c.powerSeries,c.currentSeries,Math.max(s,o-ul),o),sessions:p,quotes:m,powerSeries:c.powerSeries,priceSeries:c.priceSeries,energySeries:c.energySeries,days:r,totalCost:u,totalEnergy:f,pricedSessions:g};if(this.history=y,this.context.loaded("history"),this.lastHistoryLoad=Date.now(),ha(this.status)&&null!==this.liveStart&&!this.liveReady){const e=p.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);e&&this.seedFromHistory(e,y)}}catch(e){if(t!==this.historyGeneration)return;this.historyError=e instanceof Error?e.message:"Home Assistant history is unavailable."}finally{t===this.historyGeneration&&(this.historyLoading=!1)}}lastCompletedSession(e=!1){const t=this.overview?.sessions;if(!t?.length)return null;const i=[...t].filter(t=>!t.open&&(e||!fa(t.task))).sort((e,t)=>e.start-t.start);return i[i.length-1]??null}quoteFor(e){if(!e)return null;if(e.open&&this.live&&null!==this.liveStart&&Math.abs(this.liveStart-e.start)<=9e4)return Ja(this.live);const t=[this.overview,this.history].filter(t=>!!t&&t.quotes.has(e.start)).sort((e,t)=>t.chartEnd-e.chartEnd||t.loadedAt-e.loadedAt);return t[0]?.quotes.get(e.start)??null}currentQuote(e=!1){return ha(this.status)?this.liveReady&&this.live?Ja(this.live):null:this.quoteFor(this.lastCompletedSession(e))}}e([$r],gl.prototype,"overview",void 0),e([$r],gl.prototype,"overviewLoading",void 0),e([$r],gl.prototype,"overviewError",void 0),e([$r],gl.prototype,"history",void 0),e([$r],gl.prototype,"historyLoading",void 0),e([$r],gl.prototype,"historyError",void 0),e([$r],gl.prototype,"live",void 0),e([$r],gl.prototype,"liveStart",void 0),e([$r],gl.prototype,"liveReady",void 0);const yl=[xe,we,$e,Qt,Tt,mt,wt,_t,Bt,kn,si,s`
  :host {
    display: block;
    color: var(--primary-text-color, #1b1b1b);
    font-family: var(--family-font);
    scroll-margin-top: 56px;
  }
  :host([hidden]) {
    display: none;
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    padding: 12px;
    background: var(--family-surface);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.08));
    border-radius: var(--ha-card-border-radius, 24px);
    /* Bound the activation halo at the dashboard card, never at a tile. */
    overflow: clip;
  }
  .outer {
    container-type: inline-size;
    min-width: 0;
  }
  .root {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .panel {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    cursor: default;
    opacity: 0.45;
  }
  button:focus-visible,
  a.problem-row:focus-visible {
    outline: 3px solid var(--primary-color, var(--family-active));
    outline-offset: 3px;
  }
  /* Pictures of prints. Light in both themes: they are transparent, and dark filament must stay visible. */
  .hero-art,
  .print-art {
    background: linear-gradient(160deg, #b7bdd6, #8088a8);
    color: #3b415a;
  }
  ha-icon {
    display: inline-flex;
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }

  /* Notices ------------------------------------------------------------- */
  .notices {
    display: grid;
    gap: 8px;
  }

  /* Empty and setup states ---------------------------------------------- */
  .empty-state {
    display: grid;
    gap: 8px;
    padding: 18px;
    border-radius: var(--tile-border-radius, 16px);
    text-align: center;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 3%,
      transparent
    );
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.6;
  }
  .empty-state strong {
    color: var(--primary-text-color);
    font-size: 13px;
    font-weight: 650;
  }
  .setup {
    display: grid;
    gap: 10px;
    padding: 24px 18px;
    text-align: center;
    justify-items: center;
  }
  .setup ha-icon {
    width: 34px;
    height: 34px;
    --mdc-icon-size: 34px;
    color: var(--secondary-text-color);
  }
  .setup h2 {
    margin: 0;
    font-size: 18px;
    letter-spacing: -0.02em;
  }
  .setup p {
    margin: 0;
    max-width: 44ch;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.65;
  }
  .setup code {
    font-size: 11px;
    padding: 2px 5px;
    border-radius: 5px;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 7%,
      transparent
    );
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
`,s`
  /* Image preview ------------------------------------------------------- */
  .preview-dialog {
    display: grid;
    gap: 10px;
    min-width: 0;
  }
  .preview-large {
    display: block;
    width: 100%;
    height: auto;
    max-height: 70vh;
    object-fit: contain;
    border-radius: 12px;
    background: color-mix(
      in srgb,
      var(--primary-text-color) 4%,
      transparent
    );
  }
  .preview-dialog > .family-hint { overflow-wrap: anywhere; }

  /* Dialog -------------------------------------------------------------- */
  .family-dialog-body {
    container-type: inline-size;
  }
  .modal-content {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .tile-section { display: grid; gap: var(--tile-gap); min-width: 0; }
  .problem-row {
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
    padding: 4px 0;
    color: inherit;
    background: transparent;
    font-size: 14px;
    line-height: 1.4;
    text-align: start;
    text-decoration: none;
  }
  .problem-copy { display: grid; flex: 1; gap: 1px; min-width: 0; overflow-wrap: anywhere; }
  .problem-copy small { color: var(--secondary-text-color); font-size: 12px; }
  .problem-row > ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
    color: var(--secondary-text-color);
  }
  .family-dialog-header h2 {
    overflow-wrap: anywhere;
  }
  .family-dialog-header h2:focus,
  .family-dialog-header h2:focus-visible {
    outline: none;
  }
`,s`
  /* Work in progress is blue, like its glow and progress bar. */
  .family-chip.in-progress {
    --family-tone: var(--family-active);
  }

  /* The print ----------------------------------------------------------- */
  .overview-grid {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .hero-wrap {
    min-width: 0;
  }
  /* Not a stacking context: its tile faces (z-index 1) and glows share the root's one. */
  printer-accessory-controls {
    min-width: 0;
  }
  .hero {
    display: grid;
    gap: 12px;
    align-content: space-between;
    height: 100%;
    padding: 12px;
  }
  .hero-top {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .hero-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .hero-task {
    margin: 0;
    font-size: 16px;
    font-weight: 650;
    line-height: 1.25;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .hero-task.muted {
    color: var(--secondary-text-color);
  }
  .eyebrow,
  .hero-note,
  .hero-facts,
  .hero-meta,
  .hero-remaining {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .hero-progress-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0 8px;
  }
  .progress-meter {
    height: 7px;
    --family-level-color: var(--hero-accent, var(--family-active));
  }
  .hero-meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2px 12px;
  }
  .hero-facts > *:not(:last-child)::after {
    content: " · ";
  }
  .hero-actions {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 8px;
  }
  .hero .job-controls {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hero .job-controls > :last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
  .hero .family-action {
    padding-inline: 8px;
  }
  /* The active tile is tinted; the plain error text would be too faint on it. */
  .hero.on .family-action.destructive {
    color: color-mix(in srgb, var(--family-error-text) 30%, var(--primary-text-color));
  }
  /* Reads as text in its line; the touch area is larger than the words. */
  .cost-button {
    position: relative;
    padding: 0;
    background: none;
    font-variant-numeric: tabular-nums;
    text-align: start;
  }
  .cost-button::after {
    content: "";
    position: absolute;
    inset: -14px -8px;
  }
  .hero-art {
    flex: 0 0 76px;
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    padding: 0;
    border-radius: 12px;
    overflow: hidden;
  }
  .hero-art img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;
  }
  .hero-art ha-icon {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 28px;
  }
  @media (hover: hover) {
    button.hero-art:hover img {
      transform: scale(1.04);
    }
    .cost-button:hover {
      color: var(--primary-text-color);
    }
  }

  /* What feeds the nozzles: one small disc per tray, as a room's devices in Space Hub. */
  .spool-dots {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    padding: 2px 0;
  }
  .spool-dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 28%, transparent);
    background-color: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }
  .spool-dot.none {
    background-image: repeating-linear-gradient(45deg, transparent 0 3px, rgba(127, 127, 127, 0.3) 3px 5px);
  }
  .spool-dot.empty {
    background-color: transparent;
  }
  .spool-dot.active {
    outline: 2px solid var(--family-active);
    outline-offset: 1px;
  }
  .humidity {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 16px;
    font-variant-numeric: tabular-nums;
  }
  .family-device-face.on .humidity {
    color: var(--family-muted-active);
  }
  .humidity ha-icon {
    width: 13px;
    height: 13px;
    --mdc-icon-size: 13px;
    flex: 0 0 13px;
  }
  @container family-device-tile (max-width: 135px) {
    .spool-dots {
      gap: 4px;
      justify-content: center;
    }
    .spool-dot {
      width: 12px;
      height: 12px;
    }
  }
  /* Four trays stay on one line, also on the narrowest phone. */
  @container family-device-tile (max-width: 104px) {
    .spool-dots {
      gap: 3px;
    }
    .spool-dot {
      width: 10px;
      height: 10px;
    }
    .spool-dot.active {
      outline-offset: 0;
    }
  }
  @media (hover: hover) {
    .readings button.family-device-face:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--family-tile));
    }
    .readings button.family-device-face.on:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, var(--tile-face-active));
    }
  }

  /* Wide: the print beside the camera. */
  @container (min-width: 560px) {
    .overview-grid.with-camera {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
`,s`
  .camera-tile {
    position: relative;
    z-index: 1;
    display: grid;
    align-items: center;
    min-width: 0;
    border-radius: var(--tile-border-radius, 16px);
    overflow: hidden;
    /* Beside a taller print tile, the room above and below the picture. */
    background: black;
  }
  .camera-frame {
    position: relative;
    aspect-ratio: 16 / 9;
    width: 100%;
    overflow: hidden;
    background: black;
    color: white;
  }
  .camera-frame:is(:fullscreen, :-webkit-full-screen, [data-media-fullscreen]) {
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    aspect-ratio: auto;
  }
  .camera-viewport,
  .camera-media {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  .camera-media {
    transform-origin: center;
  }
  .family-media-fullscreen .camera-viewport {
    touch-action: none;
  }
  .camera-frame ha-camera-stream,
  .camera-frame ha-web-rtc-player {
    display: block;
    width: 100%;
    height: 100%;
  }
  .camera-frame .camera-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 0;
  }
  .family-media-fullscreen .camera-image {
    object-fit: contain;
  }
  /* Undo the card-wide 22px icon box so the shared 24px media icons are not clipped. */
  .camera-frame ha-icon {
    width: var(--mdc-icon-size);
    height: var(--mdc-icon-size);
    flex: 0 0 auto;
  }
`,s`
  /* Chart --------------------------------------------------------------- */
  /* The shared chart frame draws the panel; it stays above the glows around it, with the inset of the other groups. */
  .chart-panel {
    z-index: 1;
    padding: 8px 12px;
  }
  /* The history launcher sits in the frame's title slot. The shared head wraps
     the readout onto its own row on a narrow card and never clips the focus
     ring; only the launcher's own title stays on one line. */
  .chart-title {
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }
  .chart-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 44px;
    padding: 0;
    border-radius: 8px;
    background: transparent;
    text-align: start;
  }
  .chart-head-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .chart-sub {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  /* Print history page -------------------------------------------------- */
  .history-list {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  /* In progress is blue, as on the main view. */
  .print-record [data-tone="accent"] { --family-tone: var(--family-active); }
  .print-record .family-row-trailing > * { display: block; font-size: 14px; line-height: 1.35; }
  .print-record .family-row-trailing > strong { font-weight: 600; }
  .print-record .family-row-trailing > small { color: var(--secondary-text-color); font-size: 12px; line-height: 1.5; }
  .print-record .family-hint { padding: 4px 0 0; }
`,s`
  .feeds {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .feed { align-content: start; }
  .feed-head {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .feed-title { display: grid; flex: 1; min-width: 0; }
  .feed-title h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }
  .feed-title small,
  .feed-unit {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .feed-unit { margin-top: 4px; }
  .feed-head .family-chip { flex: none; }
  .spool-list { display: grid; gap: 4px; }
  .spool-list.more,
  .drying-row {
    padding-top: 8px;
    border-top: 1px solid var(--divider-color);
  }
  .spool-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-width: 0;
  }
  .spool-row > .family-action { flex: none; }
  .spool-open {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 48px;
    padding: 2px 4px 2px 0;
    border: 0;
    border-radius: 12px;
    color: inherit;
    background: transparent;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .spool-open:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .tray-swatch {
    box-sizing: border-box;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 22%, transparent);
  }
  .tray-swatch.none {
    background-image: repeating-linear-gradient(45deg, transparent 0 4px, rgba(127, 127, 127, 0.35) 4px 6px);
  }
  .tray-swatch.empty { border-style: dashed; }
  /* The filament that is in the nozzle; the row says it in words too. */
  .spool-row.loaded .tray-swatch {
    outline: 2px solid var(--family-active-text);
    outline-offset: 2px;
  }
  .tray-copy { display: grid; gap: 1px; min-width: 0; }
  .tray-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .tray-copy small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  /* One spool: what it is, how much is left and what to do with it. */
  .spool-hero {
    display: grid;
    gap: 12px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .spool-hero .tray-copy strong { font-size: 16px; }
  .spool-head { display: flex; align-items: center; gap: 12px; }
  .spool-head .tray-copy { flex: 1; }
  .spool-head > .family-chip,
  .spool-head > .family-icon-button { flex: none; }
  .spool-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }
  .spool-actions > :last-child:nth-child(odd) { grid-column: 1 / -1; }
  .spool-actions .family-action { padding-inline: 8px; }

  @media (hover: hover) {
    .spool-open:hover { background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
  }
  @container (min-width: 600px) {
    .feeds {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }
  }
`,s`
  .job-controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .job-controls > * { flex: 1 1 120px; }
  .feedback { display: grid; gap: 8px; }
  .feedback .family-notice { margin: 0; }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 32px;
  }
  .group-head h3 { margin: 0; font-size: 13px; font-weight: 600; line-height: 1.4; }
  /* The button keeps its size without making the heading line taller. */
  .group-head > .family-action { margin-block: -6px; }

  /* A tick row has the disc and the bold name of the rows around it. */
  .check-copy { flex: 1; min-width: 0; font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
  .check-row:has(input:disabled) .check-copy { color: var(--secondary-text-color); }

  /* Heat ---------------------------------------------------------------- */
  .heat-presets,
  .equal-actions {
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: 8px;
  }
  .heat-presets .family-action,
  .equal-actions .family-action { justify-content: center; padding-inline: 8px; }
  /* Disc, name and stepper share one line, also on a phone. */
  .heat-row .family-stepper-field { min-width: 56px; }
  .heat-row .family-stepper-field input { width: 3.2ch; min-width: 0; }
  /* As wide as the number, so that number and unit are centred together. */
  @supports (field-sizing: content) {
    .family-stepper .family-stepper-field input { width: auto; min-width: 1ch; field-sizing: content; }
  }
  /* "Off" takes the place of the number; the field stays under it, for typing one. */
  .family-stepper.off .family-stepper-field { position: relative; align-items: center; min-height: 44px; }
  .family-stepper.off .family-stepper-field input { position: absolute; inset: 0; width: 100%; text-align: center; }
  .family-stepper.off .family-stepper-field span {
    color: var(--primary-text-color);
    font-size: 14px;
    font-weight: 650;
    pointer-events: none;
  }
  .heat-set {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .heat-set .family-action { flex: none; min-width: 96px; justify-content: center; }

  /* Move ---------------------------------------------------------------- */
  .jog-step { flex: 0 1 200px; }
  .jog-step .family-segment-label { white-space: nowrap; }
  .control-part {
    display: grid;
    gap: 12px;
    padding-top: 14px;
    border-top: 1px solid var(--divider-color);
  }
  /* The group already has the inset. */
  :is(.control-part, .heat-set) > .family-hint { padding: 0; }
  .confirm-copy { display: grid; gap: 12px; }
  .confirm-copy .family-notice { margin: 0; }
  .jog {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-evenly;
    gap: 16px;
  }
  /* Left and right are the printer's, in every language. */
  .jog-pad {
    direction: ltr;
    display: grid;
    grid-template-areas: ". back ." "left home right" ". front .";
    grid-template-columns: repeat(3, 48px);
    gap: 6px;
  }
  .jog-z {
    display: grid;
    grid-template-areas: "up" "." "down";
    grid-template-rows: 48px 48px 48px;
    align-items: center;
    justify-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  }
  .jog-z small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
  }
  .jog-button {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    padding: 0;
    border: 0;
    border-radius: 14px;
    color: inherit;
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    cursor: pointer;
  }
  .jog-button.home { background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
  .jog-button[aria-disabled="true"], .jog-button:disabled { cursor: default; opacity: 0.45; }
  .snapshot-row .family-control-end { justify-content: flex-end; }
  .jog-button:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-input[type="color"] { width: 72px; padding: 4px; cursor: pointer; }
`,s`
  /* Saved prints ---------------------------------------------------------- */
  .print-search {
    --family-field-radius: 999px;
    --family-field-background: var(--family-tile);
    --family-field-border: transparent;
  }
  .print-search > .family-input { font-size: 16px; }
  .print-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--tile-gap);
    min-width: 0;
  }
  .print-tile {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 8px;
    padding: 8px;
    min-width: 0;
    border-radius: var(--tile-border-radius, 16px);
    text-align: start;
    /* Several hundred of them: only those near the screen are laid out. */
    content-visibility: auto;
    contain-intrinsic-size: auto 172px auto 220px;
  }
  .print-art {
    display: grid;
    place-items: center;
    aspect-ratio: 4 / 3;
    border-radius: 12px;
    overflow: hidden;
  }
  .print-art img {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 0;
    object-fit: contain;
  }
  .print-tile.video .print-art img { object-fit: cover; }
  .print-art ha-icon {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 28px;
  }
  .print-copy {
    display: grid;
    align-content: start;
    gap: 2px;
    min-width: 0;
    padding: 0 4px 4px;
  }
  .print-copy strong {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .print-copy small,
  .start-copy small,
  .filament-line small,
  .source-title {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .print-plate {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* Each fact brings its own dot; at the start of a line that dot is cut off. The same on both sides, for either text direction. */
  .print-facts {
    display: flex;
    flex-wrap: wrap;
    margin-inline: -10px;
    padding-inline-end: 10px;
    overflow: hidden;
    clip-path: inset(0 10px);
  }
  .print-facts > span { display: flex; align-items: center; min-width: 0; }
  .print-facts > span::before {
    flex: none;
    content: "·";
    width: 10px;
    text-align: center;
  }
  .print-problem { margin-top: 2px; }
  .print-tile.unfit .print-art { opacity: 0.55; }
  .color-dot {
    display: inline-block;
    box-sizing: border-box;
    width: 10px;
    height: 10px;
    margin-inline-end: 4px;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 30%, transparent);
    border-radius: 50%;
    vertical-align: -1px;
    flex: none;
  }
  .timelapse {
    display: block;
    width: 100%;
    max-height: 70vh;
    border-radius: 12px;
    background: #000;
  }
  .video-link { color: var(--primary-text-color); }

  /* Starting one ---------------------------------------------------------- */
  .start-summary.family-surface { padding: 12px; }
  .start-summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
  .start-summary .print-art {
    flex: none;
    width: 96px;
    aspect-ratio: 1;
  }
  .start-copy {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .start-copy strong {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .filament-line {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    font-size: 14px;
    line-height: 1.4;
  }
  .filament-line small { margin-inline-start: auto; }
  .source-title { margin-bottom: -6px; }
  /* The library's tile with the colour of the spool as its disc, chosen or not.
     It stands on the face of a group, so its own is a shade apart. */
  .tray-choice:not(.chosen) { background: color-mix(in srgb, var(--primary-text-color) 5%, var(--tile-face)); }
  /* The reason stays readable; the rest fades. */
  .tray-choice:disabled > .family-device-tile { opacity: 1 !important; }
  .tray-choice:disabled :is(.tray-swatch, .family-device-name, .tray-place) { opacity: 0.45; }
  .start-line {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
  }
  .start-line.warning { color: var(--family-warning-text); }
  .start-options .start-switch { width: auto; min-width: 146px; }
  .reasons {
    display: grid;
    gap: 4px;
    margin: 0;
    padding-inline-start: 18px;
  }

  @media (hover: hover) {
    .print-tile:hover .print-art img { transform: scale(1.03); }
    .print-tile .print-art img { transition: transform 0.2s ease; }
    .tray-choice[aria-pressed="false"]:enabled:hover { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 24%, transparent); }
  }
  @media (prefers-reduced-motion: reduce) {
    .print-tile .print-art img { transition: none; }
  }
  @container (min-width: 520px) {
    .print-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @container (min-width: 660px) {
    .print-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`],vl="bambu-printer-card";let bl=class extends de{constructor(){super(...arguments),this.printer=null,this.context={hass:()=>this.hass,config:()=>this.config,printer:()=>this.printer,format:()=>this.formatContext,printTitle:(e,t,i)=>this.library.title(e,t,i),open:(e,t)=>this.openDialog(e,t??this.focusedElement),moreInfo:e=>this.moreInfo(e)},this.camera=new kr(this,{...this.context,flow:()=>this.flow}),this.flow=new Ye(this,{guard:(e,t)=>"filament"===t?this.filamentPanel.guard():void 0,onClose:()=>{this.controlPanel.closed(),this.filamentPanel.closed(),this.printsPanel.closed(),this.startPanel.closed(),this.historyPanel.closed(),this.detailsPanel.closed()}}),this.controlPanel=new Cs(this,this.flow,this.context),this.commandContext={...this.context,commands:this.controlPanel.commands,confirm:(e,t)=>this.controlPanel.confirm(e,t),leave:e=>this.controlPanel.leave(e),feedback:(...e)=>this.controlPanel.feedback(...e)},this.filamentPanel=new Ns(this,{...this.commandContext,question:()=>this.controlPanel.filamentQuestion()}),this.charts=new un(this),this.records=new gl(this,{...this.context,historyOpen:()=>"history"===this.flow.current,loaded:e=>this.charts.select(Ds(e),void 0)}),this.library=new ml(this,this.context),this.printContext={...this.commandContext,library:this.library,choosePrint:(e,t)=>{this.startPanel.choose(e),this.openDialog("start",t??this.focusedElement)}},this.printsPanel=new Ys(this,this.printContext),this.startPanel=new rl(this,this.printContext),this.historyPanel=new Ws(this,{...this.context,records:this.records,charts:this.charts}),this.detailsPanel=new Ts(this,{...this.context,records:this.records,powerChart:()=>this.historyPanel.powerTile()}),this.overview=new cl(this,{...this.printContext,records:this.records,controls:this.controlPanel,prints:this.printsPanel,camera:()=>this.camera.render()})}setConfig(e){const t=xr(e),i=JSON.stringify(this.config);this.config=t,i!==JSON.stringify(t)&&(this.flow.forceClose(!1),this.controlPanel.reset(),this.filamentPanel.reset(),this.camera.reset(),this.records.reset(),this.library.reset(),this.overview.reset(),this.printer=null,this.hass&&this.isConnected&&this.handleHass(),this.requestUpdate())}getCardSize(){return 14}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static async getConfigElement(){return await Promise.resolve().then(function(){return wl}),document.createElement("bambu-printer-card-editor")}static getStubConfig(){return{type:`custom:${vl}`,printer_entity:"",history_days:7,show_camera:!0}}connectedCallback(){super.connectedCallback(),this.handleHass()}firstUpdated(){this.camera.ensure()}willUpdate(){const e=this.focusedElement;this.focusBefore=e&&{element:e,section:e.closest("section")}}updated(e){this.isConnected&&(this.keepFocus(),(e.has("hass")||e.has("config"))&&this.handleHass(),"history"===this.flow.current&&this.records.ensureHistory(),"start"===this.flow.current&&this.startPanel.settle())}get formatContext(){return function(e,t,i){const n=e?.locale?.time_zone;return{locale:e?.locale?.language||e?.language,numberFormat:e?.locale?.number_format,timeFormat:e?.locale?.time_format,timeZone:"local"===n?void 0:n&&"server"!==n?n:"string"==typeof e?.config?.time_zone?e.config.time_zone:void 0,currency:t?.currency||i}}(this.hass,this.config,function(e,t){if(t)return t.toUpperCase();const i=Xn(e),n=i.match(/\b([A-Z]{3})\b/);return n?n[1]:i.includes("€")?"EUR":i.includes("$")?"USD":i.includes("£")?"GBP":i.toLowerCase().includes("kr")?"SEK":void 0}(this.printer?.price,this.config?.currency))}get focusedElement(){const e=this.shadowRoot?.activeElement;return e instanceof HTMLElement?e:void 0}keepFocus(){const e=this.focusBefore;if(!e||e.element.isConnected||this.focusedElement)return;const t=e.section?.isConnected?e.section.querySelector("h2, h3, .family-disclosure-toggle"):this.renderRoot.querySelector("dialog [data-family-heading]")??this.renderRoot.querySelector(".hero-task");t&&("button"!==t.localName&&(t.tabIndex=-1),t.focus({preventScroll:!0}))}handleHass(){if(!this.isConnected||!this.hass||!this.config)return;if(!this.config.printer_entity)return void(this.printer=null);const e=Ta(this.hass.states,this.config,this.hass);if(e?.camera?.entity_id!==this.printer?.camera?.entity_id&&this.camera.restart(),!e)return this.printer&&this.records.forget(),void(this.printer=null);this.printer=e,this.controlPanel.settle(),this.camera.ensure(),this.records.settle(),this.library.settle()}openDialog(e,t){this.flow.current!==e&&(this.flow.active?this.flow.push(e):this.flow.open(e,t),"history"===e&&this.records.loadHistory(),"prints"===e&&this.library.load())}moreInfo(e){e&&this.hass?.states[e]&&(this.flow.active?this.flow.handoff(()=>ut(this,e)):ut(this,e))}view(e){switch(e){case"history":return this.historyPanel.view();case"details":return this.detailsPanel.view();case"preview":return this.overview.previewView();case"prints":case"timelapse":return this.printsPanel.view(e);case"start":return this.startPanel.view();case"ams":case"tray":case"drying":case"filament":return this.filamentPanel.view(e);default:return this.controlPanel.view(e)}}renderDialog(){const e=this.flow.current;if(!e)return K;const{equalFooter:t,describedBy:i,...n}=this.view(e);return Je(this.flow,{...n,footerLayout:t?"equal":void 0,ariaDescribedBy:i})}render(){return this.config?W`
      <ha-card>
        <div class="outer">
          <div class="root family-tile-group">
            ${this.overview.header()} ${this.overview.notices()}
            ${this.renderBody()}
          </div>
        </div>
      </ha-card>
      ${this.renderDialog()}
    `:K}renderBody(){if(!this.config?.printer_entity)return this.renderSetup("Connect a printer","Select the Bambu Lab print status sensor in the card editor. The card discovers temperatures, AMS units, camera, images and power entities from the same entity prefix.",!1);if(!this.printer){const e=!!this.hass?.states[this.config.printer_entity];return W`${this.renderAccessories()}${e?this.renderSetup("Entity prefix not recognised",`The entity ${this.config.printer_entity} exists, but the related Bambu entities could not be derived. Set entity_prefix to the part before _print_status, for example h2d_0123456789abcdef.`,!0):this.renderSetup("Printer entity not found",`Home Assistant does not currently expose ${this.config.printer_entity}. Check the Bambu Lab integration, or select another print status sensor in the editor.`,!0)}`}return this.overview.body(this.renderAccessories())}renderAccessories(){const e=oa(this.printer?.power??null);return W`<printer-accessory-controls
      .hass=${this.hass}
      .printerPowerEntity=${this.config?.printer_power_entity}
      .airPurifierEntity=${this.config?.air_purifier_entity}
      .powerReading=${null===e?void 0:nr(e,this.formatContext)}
      .lightEntity=${us(this.config)?this.printer?.controls.lights.find(e=>"chamber_light"===e.key)?.entity.entity_id:void 0}
      .printerStatus=${ma(this.printer)}
    ></printer-accessory-controls>`}renderSetup(e,t,i){return W`<section class="setup">
      <ha-icon
        .icon=${i?"mdi:alert-circle-outline":"mdi:printer-3d-nozzle-outline"}
        aria-hidden="true"
      ></ha-icon>
      <h2>${e}</h2>
      <p>${t}</p>
      <p>
        Configure it in Home Assistant's card editor, or use
        <code>printer_entity</code> in YAML.
      </p>
    </section>`}};bl.styles=[ye,yl],e([fe({attribute:!1})],bl.prototype,"hass",void 0),e([ge()],bl.prototype,"config",void 0),e([ge()],bl.prototype,"printer",void 0),bl=e([pe(vl)],bl);let xl=class extends de{setConfig(e){this.config={...e}}patchConfig(e){if(!this.config)return;let t;try{t=xr({...this.config,...e})}catch{return}this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}picker(e,t,i,n){return this.config?W`<div class="field">
      <label for=${`picker-${t}`}>${e}</label>
      <ha-entity-picker
        id=${`picker-${t}`}
        .hass=${this.hass}
        .value=${String(this.config[t]??"")}
        .label=${e}
        .includeDomains=${i}
        .allowCustomEntity=${!0}
        @value-changed=${e=>this.patchConfig({[t]:e.detail.value})}
      ></ha-entity-picker>
      ${n?W`<small>${n}</small>`:K}
    </div>`:K}toggle(e,t,i){return this.config?W`<div class="row">
      <div class="row-copy">
        <strong>${e}</strong>
        <small id=${`toggle-help-${i}`}>${t}</small>
      </div>
      <ha-switch
        aria-label=${e}
        aria-describedby=${`toggle-help-${i}`}
        .checked=${!1!==this.config[i]}
        @change=${e=>this.patchConfig({[i]:e.target.checked})}
      ></ha-switch>
    </div>`:K}render(){if(!this.config)return K;const e=this.config.history_days??7;return W`<div class="editor">
      <p class="intro">
        The printer sensor is the Bambu Lab print status entity. Temperatures,
        AMS units, camera and print images are discovered from the same entity
        prefix.
      </p>
      ${this.picker("Printer status entity","printer_entity",["sensor"],"Usually sensor.<printer>_print_status.")}
      ${this.picker("Printer power sensor","power_entity",["sensor"],"Preferred cost basis. The card integrates recorded power against the tariff.")}
      ${this.picker("Printer energy sensor","energy_entity",["sensor"],"Used as a fallback when no power sensor is selected.")}
      ${this.picker("Current sensor","current_entity",["sensor"])}
      ${this.picker("Voltage sensor","voltage_entity",["sensor"])}
      ${this.picker("Electricity price sensor","price_entity",["sensor"],"A currency/kWh sensor, for example Real Electricity Price.")}
      ${this.picker("Camera entity","camera_entity",["camera"],"Leave empty to use camera.<prefix>_camera.")}
      ${this.picker("Printer power switch","printer_power_entity",["switch"],"Optional smart plug. Turning the printer off always asks for confirmation.")}
      ${this.picker("External air purifier switch","air_purifier_entity",["switch"],"Optional smart plug for an external purifier.")}
      <div class="divider"></div>
      <div class="field">
        <label for="editor-name">Display name</label>
        <input
          id="editor-name"
          type="text"
          .value=${this.config.name??""}
          placeholder="Use the printer name from Home Assistant"
          @change=${e=>this.patchConfig({name:e.target.value.trim()})}
        />
        <small>Optional. Falls back to the Bambu printer name sensor.</small>
      </div>
      <div class="field">
        <label for="editor-prefix">Entity prefix</label>
        <input
          id="editor-prefix"
          type="text"
          .value=${this.config.entity_prefix??""}
          placeholder="e.g. h2d_0123456789abcdef"
          @change=${e=>this.patchConfig({entity_prefix:e.target.value.trim()})}
        />
        <small>
          Optional. Only needed when the printer status entity does not end in
          _print_status.
        </small>
      </div>
      <div class="field">
        <label for="editor-history">History window</label>
        <div class="number-row">
          <input
            id="editor-history"
            type="number"
            min="1"
            max=${30}
            step="1"
            .value=${String(e)}
            @change=${e=>this.patchConfig({history_days:wr(e.target.value)})}
          />
          <small>
            Days of print cost history to request from Recorder (1–${30}).
            Home Assistant Recorder retention still applies.
          </small>
        </div>
      </div>
      <div class="field">
        <label for="editor-currency">Currency</label>
        <input
          id="editor-currency"
          type="text"
          maxlength="3"
          .value=${this.config.currency??""}
          placeholder="Derived from the price sensor"
          @change=${e=>this.patchConfig({currency:e.target.value.trim().toUpperCase()})}
        />
        <small>Optional ISO 4217 code, for example EUR or SEK.</small>
      </div>
      <div class="divider"></div>
      ${this.toggle("Show live camera","Keep the camera stream on the card. Turn off to save bandwidth.","show_camera")}
      ${this.toggle("Show AMS","Show AMS units, tray colours and remaining filament.","show_ams")}
      ${this.toggle("Show printer controls","Start, pause, stop, temperatures, fans, movement and filament. They work when the printer is in Developer LAN mode.","show_controls")}
      <p class="note">
        Starting saved prints needs the Bambu Control integration. The card never
        starts one by itself. Costs are estimates from Recorder history, not a
        billing meter.
      </p>
    </div>`}};xl.styles=s`
    :host {
      display: block;
      font-family: var(--ha-font-family-body, sans-serif);
      color: var(--primary-text-color);
    }
    .editor {
      display: grid;
      gap: 16px;
      padding: 4px 0 10px;
    }
    .intro,
    .note {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 1.55;
    }
    .field {
      display: grid;
      gap: 6px;
      min-width: 0;
    }
    .field > label,
    .field-label {
      font-size: 13px;
      font-weight: 600;
      line-height: 1.35;
    }
    .field small {
      color: var(--secondary-text-color);
      font-size: 11px;
      line-height: 1.5;
    }
    ha-entity-picker {
      display: block;
      width: 100%;
    }
    input[type="text"],
    input[type="number"] {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      padding: 9px 12px;
      border: 1px solid var(--divider-color, #8883);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 16px;
    }
    input:focus-visible {
      outline: 3px solid var(--primary-color);
      outline-offset: 1px;
    }
    .row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      min-height: 44px;
    }
    .row-copy {
      display: grid;
      gap: 3px;
      min-width: 0;
    }
    .row-copy strong {
      font-size: 13px;
      font-weight: 600;
    }
    .row-copy small {
      color: var(--secondary-text-color);
      font-size: 11px;
      line-height: 1.5;
    }
    .number-row {
      display: grid;
      grid-template-columns: 110px minmax(0, 1fr);
      align-items: center;
      gap: 12px;
    }
    .divider {
      height: 1px;
      background: var(--divider-color, #8883);
    }
  `,e([fe({attribute:!1})],xl.prototype,"hass",void 0),e([fe({attribute:!1})],xl.prototype,"config",void 0),xl=e([pe("bambu-printer-card-editor")],xl);var wl=Object.freeze({__proto__:null,get BambuPrinterCardEditor(){return xl}});export{bl as BambuPrinterCard};
