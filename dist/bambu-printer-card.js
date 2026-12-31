function e(e,t,i,r){var n,a=arguments.length,o=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,r);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(o=(a<3?n(o):a>3?n(t,i,o):n(t,i))||o);return a>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),n=new WeakMap;let a=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=n.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(t,e))}return e}toString(){return this.cssText}};const o=e=>new a("string"==typeof e?e:e+"",void 0,r),s=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new a(i,e,r)},l=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return o(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,y=g?g.emptyScript:"",v=f.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?y:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let k=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:n}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);n?.call(this,t),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...m(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),n=t.litNonce;void 0!==n&&r.setAttribute("nonce",n),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(t,i.type);this._$Em=e,null==n?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),n="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:x;this._$Em=r;const a=n.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,i,r=!1,n){if(void 0!==e){const a=this.constructor;if(!1===r&&(n=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??w)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:n},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==n||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};k.elementStyles=[],k.shadowRootOptions={mode:"open"},k[b("elementProperties")]=new Map,k[b("finalized")]=new Map,v?.({ReactiveElement:k}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _=globalThis,z=e=>e,S=_.trustedTypes,C=S?S.createPolicy("lit-html",{createHTML:e=>e}):void 0,T="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,A="?"+M,E=`<${A}>`,P=document,L=()=>P.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,R="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,D=/>/g,U=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,q=/"/g,H=/^(?:script|style|textarea|title)$/i,B=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),W=B(1),G=B(2),V=Symbol.for("lit-noChange"),K=Symbol.for("lit-nothing"),Z=new WeakMap,Y=P.createTreeWalker(P,129);function J(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}class Q{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let n=0,a=0;const o=e.length-1,s=this.parts,[l,c]=((e,t)=>{const i=e.length-1,r=[];let n,a=2===t?"<svg>":3===t?"<math>":"",o=j;for(let t=0;t<i;t++){const i=e[t];let s,l,c=-1,d=0;for(;d<i.length&&(o.lastIndex=d,l=o.exec(i),null!==l);)d=o.lastIndex,o===j?"!--"===l[1]?o=I:void 0!==l[1]?o=D:void 0!==l[2]?(H.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=U):void 0!==l[3]&&(o=U):o===U?">"===l[0]?(o=n??j,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?U:'"'===l[3]?q:O):o===q||o===O?o=U:o===I||o===D?o=j:(o=U,n=void 0);const h=o===U&&e[t+1].startsWith("/>")?" ":"";a+=o===j?i+E:c>=0?(r.push(s),i.slice(0,c)+T+i.slice(c)+M+h):i+M+(-2===c?t:h)}return[J(e,a+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]})(e,t);if(this.el=Q.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=Y.nextNode())&&s.length<o;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(T)){const t=c[a++],i=r.getAttribute(e).split(M),o=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:o[2],strings:i,ctor:"."===o[1]?re:"?"===o[1]?ne:"@"===o[1]?ae:ie}),r.removeAttribute(e)}else e.startsWith(M)&&(s.push({type:6,index:n}),r.removeAttribute(e));if(H.test(r.tagName)){const e=r.textContent.split(M),t=e.length-1;if(t>0){r.textContent=S?S.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],L()),Y.nextNode(),s.push({type:2,index:++n});r.append(e[t],L())}}}else if(8===r.nodeType)if(r.data===A)s.push({type:2,index:n});else{let e=-1;for(;-1!==(e=r.data.indexOf(M,e+1));)s.push({type:7,index:n}),e+=M.length-1}n++}}static createElement(e,t){const i=P.createElement("template");return i.innerHTML=e,i}}function X(e,t,i=e,r){if(t===V)return t;let n=void 0!==r?i._$Co?.[r]:i._$Cl;const a=N(t)?void 0:t._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(e),n._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=n:i._$Cl=n),void 0!==n&&(t=X(e,n._$AS(e,t.values),n,r)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??P).importNode(t,!0);Y.currentNode=r;let n=Y.nextNode(),a=0,o=0,s=i[0];for(;void 0!==s;){if(a===s.index){let t;2===s.type?t=new te(n,n.nextSibling,this,e):1===s.type?t=new s.ctor(n,s.name,s.strings,this,e):6===s.type&&(t=new oe(n,this,e)),this._$AV.push(t),s=i[++o]}a!==s?.index&&(n=Y.nextNode(),a++)}return Y.currentNode=P,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),N(e)?e===K||null==e||""===e?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==V&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Q.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new ee(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=Z.get(e.strings);return void 0===t&&Z.set(e.strings,t=new Q(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const n of e)r===t.length?t.push(i=new te(this.O(L()),this.O(L()),this,this.options)):i=t[r],i._$AI(n),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=z(e).nextSibling;z(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,n){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=K}_$AI(e,t=this,i,r){const n=this.strings;let a=!1;if(void 0===n)e=X(this,e,t,0),a=!N(e)||e!==this._$AH&&e!==V,a&&(this._$AH=e);else{const r=e;let o,s;for(e=n[0],o=0;o<n.length-1;o++)s=X(this,r[i+o],t,o),s===V&&(s=this._$AH[o]),a||=!N(s)||s!==this._$AH[o],s===K?e=K:e!==K&&(e+=(s??"")+n[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class re extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}}class ne extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}}class ae extends ie{constructor(e,t,i,r,n){super(e,t,i,r,n),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??K)===V)return;const i=this._$AH,r=e===K&&i!==K||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==K&&(i===K||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class oe{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const se={I:te},le=_.litHtmlPolyfillSupport;le?.(Q,te),(_.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let de=class extends k{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let n=r._$litPart$;if(void 0===n){const e=i?.renderBefore??null;r._$litPart$=n=new te(t.insertBefore(L(),e),e,void 0,i??{})}return n._$AI(e),n})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}};de._$litElement$=!0,de.finalized=!0,ce.litElementHydrateSupport?.({LitElement:de});const he=ce.litElementPolyfillSupport;he?.({LitElement:de}),(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pe=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},me={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},ue=(e=me,t,i)=>{const{kind:r,metadata:n}=i;let a=globalThis.litPropertyMetadata.get(n);if(void 0===a&&globalThis.litPropertyMetadata.set(n,a=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),a.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const n=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,n,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const n=this[r];t.call(this,i),this.requestUpdate(r,n,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function fe(e){return(t,i)=>"object"==typeof i?ue(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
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
    --family-caution-text: color-mix(in srgb, var(--family-caution) 45%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 50%, var(--primary-text-color));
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
`,ke=new WeakMap;function _e(e,t={}){if(e.open)return;ke.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let r=!1;const n=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},a=e=>{r=n(e)},o=e=>{const i=r&&n(e);r=!1,i&&t.onBackdrop?.()},s=()=>{r=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",a),e.removeEventListener("pointerup",o),e.removeEventListener("pointercancel",s),ke.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",a),e.addEventListener("pointerup",o),e.addEventListener("pointercancel",s),ke.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function ze(e){e&&(ke.get(e)?.cleanup(),e.open&&e.close())}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Se}=se,Ce=e=>e,Te=e=>void 0===e.strings,Me=()=>document.createComment(""),Ae=(e,t,i)=>{const r=e._$AA.parentNode,n=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=r.insertBefore(Me(),n),a=r.insertBefore(Me(),n);i=new Se(t,a,e,e.options)}else{const t=i._$AB.nextSibling,a=i._$AM,o=a!==e;if(o){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==a._$AU&&i._$AP(t)}if(t!==n||o){let e=i._$AA;for(;e!==t;){const t=Ce(e).nextSibling;Ce(r).insertBefore(e,n),e=t}}}return i},Ee=(e,t,i=e)=>(e._$AI(t,i),e),Pe={},Le=(e,t=Pe)=>e._$AH=t,Ne=e=>{e._$AR(),e._$AA.remove()},Fe=1,Re=2,je=3,Ie=4,De=e=>(...t)=>({_$litDirective$:e,values:t});
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ue=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Oe=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Oe(e,t);return!0},qe=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},He=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ge(t)}};function Be(e){void 0!==this._$AN?(qe(this),this._$AM=e,He(this)):this._$AM=e}function We(e,t=!1,i=0){const r=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(t)if(Array.isArray(r))for(let e=i;e<r.length;e++)Oe(r[e],!1),qe(r[e]);else null!=r&&(Oe(r,!1),qe(r));else Oe(this,e)}const Ge=e=>{e.type==Re&&(e._$AP??=We,e._$AQ??=Be)};class Ve extends Ue{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),He(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Oe(this,e),qe(this))}setValue(e){if(Te(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Ke=new WeakMap,Ze=De(class extends Ve{render(e){return K}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),K}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=Ke.get(t);void 0===i&&(i=new WeakMap,Ke.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?Ke.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class Ye{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&ze(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):ze(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(_e(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){ze(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function Je(e,t){return e.active?W`<dialog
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
      <h2 tabindex="-1" data-family-heading>${t.title}</h2>
      ${i=`Close ${t.title}`,r=e.close,W`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${r}
  >
    ${be("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?W`<p class="family-notice" role="status">${e.notice}</p>`:K}
      ${e.confirmation?W`<section aria-label="Unsaved changes">
            <p>${e.confirmation}</p>
            <div class="family-actions">
              <button
                class="family-action"
                type="button"
                data-family-keep
                @click=${e.keepEditing}
              >
                Keep editing
              </button>
              <button
                class="family-action destructive"
                type="button"
                @click=${e.discardAndContinue}
              >
                Discard changes
              </button>
            </div>
          </section>`:K}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${null==t.footer||t.footer===K||!1===t.footer||e.confirmation?K:W`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`}
  </dialog>`:K;var i,r}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qe=e=>e??K,Xe=e=>null!=e&&Number.isFinite(e)?Math.min(100,Math.max(0,e)):void 0;function et(e){const{value:t,target:i,tone:r,valueText:n,range:a}=function(e){const t=Xe(e.value),i=Xe(e.target),r=Xe(e.range?.from),n=Xe(e.range?.to);return{value:t,target:i,range:void 0!==r&&void 0!==n&&n>r?{from:r,width:n-r}:void 0,tone:e.tone||"accent",valueText:e.valueText??(void 0===t?"Unavailable":`${Math.round(t)}%`)}}(e);return W`<div
    class="family-level-meter ${e.className||""}"
    role=${e.role||"meter"}
    aria-label=${e.label}
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${Qe(t)}
    aria-valuetext=${n}
  >${void 0===a?K:W`<span class="family-level-range" style=${`left:${a.from}%;width:${a.width}%`}></span>`}<span class="family-level-fill" data-tone=${r} style=${`width:${t??0}%`}></span>${void 0===i?K:W`<span class="family-level-target" style=${`left:clamp(1px, ${i}%, calc(100% - 1px))`}></span>`}</div>`}const tt=s`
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
`,it={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},rt=e=>e?W`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:K;function nt(){return W`<span class="family-pending-indicator" aria-hidden="true"></span>`}function at(e){return e.icon?W`<span
        class=${e.on?"family-row-disc on":"family-row-disc"}
        data-tone=${e.on?"neutral":e.tone||"neutral"}
        data-device-tone=${Qe(e.on?e.activeTone||"on":void 0)}
        >${rt(e.icon)}</span
      >`:K}const ot=(e,t)=>W`<span class="family-control-copy"
  ><strong>${e}</strong>${t?W`<small>${t}</small>`:K}</span
>`;function st(e){return W`<button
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
    ${e.pending?nt():rt(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function lt(e){const t=e.ariaLabel?[e.ariaLabel,e.secondary].filter(Boolean).join(", "):void 0,i=W`${rt(e.icon)}<span
      class="family-chip-text"
      aria-hidden=${Qe(t?"true":void 0)}
      ><span>${e.label}</span>${e.secondary?W`<span class="family-chip-secondary">${e.secondary}</span>`:K}</span
    >${t&&!e.onClick?W`<span class="family-visually-hidden">${t}</span>`:K}`,r=`family-chip ${e.className||""}`;return e.onClick?W`<button
        type="button"
        class=${r}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        aria-label=${Qe(t)}
        aria-haspopup=${Qe(e.hasPopup)}
        @click=${e.onClick}
      >
        ${i}
      </button>`:W`<span
        class=${r}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        >${i}</span
      >`}function ct(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||it[t],r=[...e.action?[e.action]:[],...e.actions||[]];return W`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?W`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:K}<div class="family-notice-content">
      ${e.title?W`<strong class="family-notice-title">${e.title}</strong>`:K}<span class="family-notice-message">${e.message}</span>${e.body?W`<div class="family-notice-body">${e.body}</div>`:K}
    </div>${r.length?W`<div class="family-notice-actions">${r.map(e=>st(e))}</div>`:K}
  </div>`}function dt(e){return"loading"===e.state?W`<div class="family-async-state" role="status">
      ${nt()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?W`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:ct({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const ht=s`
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
  .family-fact-value {
    flex: 0 1 auto;
    min-width: 0;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: anywhere;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    margin-inline-start: 3px;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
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
  /* An explanation under the group it belongs to. */
  .family-hint {
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .family-group > .family-hint {
    padding-inline: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function pt(e,t){e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const mt=De(class extends Ue{constructor(e){if(super(e),e.type!==je&&e.type!==Fe&&e.type!==Ie)throw Error("The `live` directive is not allowed on child or event bindings");if(!Te(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===V||t===K)return t;const i=e.element,r=e.name;if(e.type===je){if(t===i[r])return V}else if(e.type===Ie){if(!!t===i.hasAttribute(r))return V}else if(e.type===Fe&&i.getAttribute(r)===t+"")return V;return Le(e),t}});function ut(e){const{field:t}=e,i=!!e.disabled||!!e.pending,r=(t,r)=>W`<button
    type="button"
    data-step=${t<0?"down":"up"}
    aria-label=${`${t<0?"Decrease":"Increase"} ${e.label}`}
    ?disabled=${i||!r}
    @click=${()=>e.onStep(t)}
  >
    <ha-icon .icon=${t<0?ve.remove:ve.add} aria-hidden="true"></ha-icon>
  </button>`;return W`<div
    class="family-stepper ${e.className||""}"
    role="group"
    aria-label=${e.label}
    aria-busy=${e.pending?"true":"false"}
  >
    ${r(-1,!1!==e.canDecrease)}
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
            @change=${e=>{const i=e.target,r=""===i.value.trim()?NaN:Number(i.value);if(!Number.isFinite(r))return void(i.value=void 0===t.value?"":String(t.value));const n=Math.min(t.max??r,Math.max(t.min??r,r));i.value=String(n),t.onChange(n)}}
          />${e.unit?W`<span aria-hidden="true">${e.unit}</span>`:K}</label
        >`:W`<output
          >${e.value}${e.unit?W`<small>${e.unit}</small>`:K}</output
        >`}
    ${r(1,!1!==e.canIncrease)}
  </div>`}function ft(e){const t=W`${at(e)}${ot(e.label,e.secondary)}`;return W`<div class="family-control-row ${e.className||""}">
    ${e.for?W`<label class="family-control-label" for=${e.for}>${t}</label>`:t}
    <div class="family-control-end">${e.control}</div>
  </div>`}function gt(e){const{value:t}=e,i=void 0!==e.pending&&!1!==e.pending,r=!0===e.pending?t:e.pending,n=e.options.filter(t=>!e.disabled&&!t.disabled),a=n.find(e=>e.value===t)??n[0],o=r=>{i||r.value===t||e.onChange(r.value)},s=new Map;for(const{disabled:t,reason:i,label:r}of e.options)t&&i&&s.set(i,[...s.get(i)||[],r]);return W`<div
    class="family-segmented ${e.className||""}"
    role="radiogroup"
    aria-label=${e.label}
    aria-busy=${i?"true":"false"}
    aria-disabled=${e.disabled||i?"true":"false"}
    @keydown=${t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;const r=t.currentTarget,a=["ArrowDown","rtl"===getComputedStyle(r).direction?"ArrowLeft":"ArrowRight"].includes(t.key)?1:["ArrowUp","ArrowLeft","ArrowRight"].includes(t.key)?-1:0;if(!a)return;if(t.preventDefault(),i)return;const s=[...r.querySelectorAll("button:not(:disabled)")],l=(s.indexOf(t.target)+a+s.length)%s.length;s[l].focus(),"manual"!==e.activation&&o(n[l])}}
  >
    <div class="family-segmented-track">
      ${e.options.map(n=>{const s=n.disabled?n.reason:n.warning,l=s?`${n.label}, ${s}`:n.label;return W`<button
          type="button"
          class="family-segment"
          role="radio"
          aria-checked=${n.value===t?"true":"false"}
          aria-label=${l}
          title=${l}
          tabindex=${n===a?"0":"-1"}
          ?disabled=${!!e.disabled||!!n.disabled}
          @click=${()=>o(n)}
        >
          <span class="family-segment-label">${n.label}</span>${i&&n.value===r?nt():!n.disabled&&n.warning?W`<span class="family-segment-warning" aria-hidden="true"></span>`:K}
        </button>`})}
    </div>
    ${[...s].map(([e,t])=>W`<small class="family-segmented-reason" aria-hidden="true">${t.join(", ")}: ${e}</small>`)}
  </div>`}function yt(e){return W`<button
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
    ${at({icon:e.icon})}${ot(e.label,e.secondary)}<span class="family-switch" aria-hidden="true"
      >${e.pending?nt():K}</span
    >
  </button>`}function vt(e){return W`<button
    type="button"
    class="family-row family-navigation-row ${!1===e.surface?"":"family-surface"} ${e.className||""}"
    data-nav=${Qe(e.id)}
    aria-label=${Qe(e.ariaLabel)}
    aria-haspopup=${Qe(!1===e.hasPopup?void 0:"dialog")}
    ?disabled=${!!e.disabled}
    @click=${e.onClick}
  >
    ${at(e)}${ot(e.label,e.secondary)}${e.trailing?W`<span class="family-row-trailing">${e.trailing}</span>`:K}<ha-icon class="family-row-next" .icon=${ve.next} aria-hidden="true"></ha-icon>
  </button>`}const bt=s`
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
  .family-segment:focus-visible {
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
`,xt=s`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'/%3E%3C/svg%3E")`,wt=s`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9.2 20.1 1.6 12.5 4.3 9.8 9.2 14.7 19.8 4.1 22.5 6.8z'/%3E%3C/svg%3E")`,$t=s`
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
    -webkit-mask: ${xt} center / 20px no-repeat;
    mask: ${xt} center / 20px no-repeat;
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
    -webkit-mask: ${wt} center / contain no-repeat;
    mask: ${wt} center / contain no-repeat;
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
  @media (forced-colors: active) {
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
`,kt=(e,t,i)=>({weak:`color-mix(in srgb, ${e} ${t}%, transparent)`,strong:`color-mix(in srgb, ${e} ${i}%, transparent)`}),_t={on:kt("var(--switch-on-color, #ffc107)",16,30),power:kt("var(--switch-smart-on-color, #00c853)",16,30),alert:kt("var(--switch-lock-unlocked-color, #e53935)",16,30),heat:kt("var(--status-heat-color, #ff7043)",12,26),active:kt("var(--family-active, #42a5f5)",12,26)};function zt(e,t="static",i=!1){if(!e||"none"===t||!i)return{style:"",overlay:K};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:W`<div class="glow-overlay" aria-hidden="true"></div>`}}const St=s`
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
`;function Ct(e){return W`<div class="glow-under" style=${e.style} aria-hidden="true">
    ${e.overlay}
  </div>`}const Tt="Unavailable",Mt=e=>e?.locale?.language||e?.language||"en";const At=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Et(e){try{return e()}catch{return Tt}}const Pt=e=>"none"!==e?.locale?.number_format;function Lt(e,t,i={}){const r=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!At.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t);if(void 0===r)return Tt;const n=Et(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Mt(e)}}(e),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:Pt(e)}).format(r));return i.unit&&n!==Tt?`${n} ${i.unit}`:n}function Nt(e,t,i){const r=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!r)return Tt;const n="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,a=void 0===n?{}:{hourCycle:n?"h12":"h23"},o=t=>new Intl.DateTimeFormat(Mt(e),{...i,...a,timeZone:t}).format(r);return Et(()=>{try{return o(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return o(void 0)}})}function Ft(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,r=e.controlUnavailableLabel||"Control unavailable",n=e.unavailable?Tt:e.state,a=(e.readings||[]).filter(Boolean).slice(0,2),o=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==e.value,l=!e.status||"neutral"===e.status||e.on||e.unavailable?void 0:e.status;return W`<div
    class=${`family-device-tile ${s?"reading":""} ${e.className||""}`.replace(/\s+/g," ").trim()}
    style=${e.style||K}
  >
    <div class="family-device-layout">
      ${!e.disc||e.pending||e.unavailable?t||e.pending?W`<span class=${o} data-device-tone=${e.tone||"on"} data-tone=${Qe(l)}
            >${e.pending?nt():W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:K:e.disc}
      <span class="family-device-text">
        ${e.name?e.shortName?W`<span class="family-device-name full">${e.name}</span
                ><span class="family-device-name short" aria-hidden="true">${e.shortName}</span>`:W`<span class="family-device-name">${e.name}</span>`:K}
        ${e.value&&!e.unavailable?W`<span class="family-device-value"
              >${e.value}${e.unit?W`<small>${e.unit}</small>`:K}</span
            >`:K}
        ${e.body??K}
        ${n||i?W`<span class="family-device-state"
              >${i?W`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${r}
                    aria-hidden=${n?K:"true"}
                    role=${n?"img":K}
                    aria-label=${n?r:K}
                  ></ha-icon>`:K}<span>${n||r}</span></span
            >`:K}
      </span>
      ${a.length?W`<span class="family-device-readings"
            >${a.map(e=>W`<span>${e}</span>`)}</span
          >`:K}
    </div>
  </div>`}function Rt(e){const t=!1===e.available,i=W`${Ft({name:e.label,shortName:e.shortLabel,icon:e.icon,disc:e.disc,value:e.value??"",unit:e.unit,state:e.note,status:e.tone,on:e.on,tone:e.activeTone,unavailable:t})}${!e.status||t||e.ariaLabel?K:W`<span class="family-visually-hidden">${e.status}</span>`}`,r=`family-device-face ${e.on&&!t?"on":""} ${e.className||""}`.replace(/\s+/g," ").trim();return e.onClick?W`<button
        type="button"
        class=${r}
        title=${Qe(e.status)}
        aria-label=${Qe(e.ariaLabel)}
        aria-haspopup=${Qe(e.hasPopup)}
        @click=${e.onClick}
      >${i}</button>`:W`<div class=${r} title=${Qe(e.status)}>${i}</div>`}const jt=e=>(e=>W`<button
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
>${Ft({name:e.label,icon:e.icon,state:e.state,on:e.on,tone:e.tone,pending:e.pending,unavailable:e.unavailable})}</button>`)({...e,state:e.secondary,hasPopup:!1===e.hasPopup?void 0:"dialog",nav:e.id});function It(e){return W`<nav class="family-navigation family-tile-grid" aria-label=${e.label}>
    ${e.items.map(jt)}
  </nav>`}const Dt=s`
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
  .family-device-face.on { background: var(--tile-face-active); }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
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
`;function Ut(e,t,i){const r=Math.min(5,Math.max(1,e.scale)),n=Math.max(0,t)*(r-1)/2,a=Math.max(0,i)*(r-1)/2;return{scale:r,x:Math.max(-n,Math.min(n,e.x)),y:Math.max(-a,Math.min(a,e.y))}}const Ot=e=>e.composedPath().some(e=>{const t=e;return"function"==typeof t.matches&&t.matches("button, a, input, select, textarea, [role=button], [data-media-control]")});class qt{constructor(e,t){this.host=e,this.options=t,this.state={scale:1,x:0,y:0},this.suppressClick=!1,this.reset=()=>{const e=1!==this.state.scale||0!==this.state.x||0!==this.state.y;this.state={scale:1,x:0,y:0},this.gesture=void 0,this.suppressClick=!1,e&&this.host.requestUpdate()},this.dispose=()=>{this.reset()},this.touchStart=Object.assign(e=>{if(!this.options.enabled()||Ot(e))return void(this.gesture=void 0);const t=this.points(e);2===t.length||1===t.length&&this.state.scale>1?(e.preventDefault(),this.suppressClick=!0,this.gesture={points:t,state:this.state}):(this.gesture=void 0,this.suppressClick=!1)},{passive:!1}),this.touchMove=Object.assign(e=>{if(!this.options.enabled()||!this.gesture)return;e.preventDefault();const t=e.currentTarget;this.state=function(e,t,i,r,n){if(!t.length||t.length!==i.length)return e;if(1===t.length)return Ut({...e,x:e.x+i[0].x-t[0].x,y:e.y+i[0].y-t[0].y},r,n);const a=e=>Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y);if(a(t)<1)return e;const o=e=>({x:(e[0].x+e[1].x)/2-r/2,y:(e[0].y+e[1].y)/2-n/2}),s=o(t),l=o(i),c=Math.min(5,Math.max(1,e.scale*a(i)/a(t))),d=c/e.scale;return Ut({scale:c,x:l.x-(s.x-e.x)*d,y:l.y-(s.y-e.y)*d},r,n)}(this.gesture.state,this.gesture.points,this.points(e),t.clientWidth,t.clientHeight),this.host.requestUpdate()},{passive:!1}),this.touchEnd=Object.assign(e=>{this.gesture=void 0,"touchcancel"!==e.type&&e.touches.length&&this.touchStart(e)},{passive:!1}),this.consumeClick=e=>!(Ot(e)||!this.suppressClick)&&(this.suppressClick=!1,e.preventDefault(),e.stopPropagation(),!0),e.addController?.(this)}get transform(){return`translate(${this.state.x}px, ${this.state.y}px) scale(${this.state.scale})`}hostDisconnected(){this.dispose()}points(e){const t=e.currentTarget.getBoundingClientRect();return Array.from(e.touches).slice(0,2).map(e=>({x:e.clientX-t.left,y:e.clientY-t.top}))}}const Ht=new WeakMap;const Bt=(e,t)=>e.isEnabled&&e.isFullscreen&&(e.element===t||function(e){const t=e.getRootNode?.();if(t&&(t.fullscreenElement??t.webkitFullscreenElement)===e)return!0;for(const t of[":fullscreen",":-webkit-full-screen"])try{if(e.matches(t))return!0}catch{}return!1}(t));async function Wt(e,t=600){const i=Date.now();for(;!e();){if(Date.now()-i>=t)return!1;await new Promise(e=>setTimeout(e,30))}return!0}function Gt(e){const t=e,i=e=>e.fullscreenElement??e.webkitFullscreenElement??null;return{get isEnabled(){return!0===t.fullscreenEnabled||!0===t.webkitFullscreenEnabled},get isFullscreen(){return null!==i(t)},get element(){let e=i(t);const r=new Set;for(;e?.shadowRoot&&!r.has(e);){r.add(e);const t=i(e.shadowRoot);if(!t)break;e=t}return e},async request(e){const t=e,i=t.requestFullscreen??t.webkitRequestFullscreen;if(!i)throw new Error("Native fullscreen is not supported.");await i.call(t)},async exit(){const e=t.exitFullscreen??t.webkitExitFullscreen;if(!e)throw new Error("Native fullscreen is not supported.");await e.call(t)}}}const Vt=s`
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
`,Kt=Symbol.for("bitosome.ha-card-ui.media-viewport-lock.v1"),Zt=e=>({value:e.style.getPropertyValue("overflow"),priority:e.style.getPropertyPriority("overflow")}),Yt=(e,t)=>{"hidden"===e.style.getPropertyValue("overflow")&&(t.value?e.style.setProperty("overflow",t.value,t.priority):e.style.removeProperty("overflow"))},Jt=e=>{let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof(e.defaultView?.HTMLElement??HTMLElement)?t:void 0},Qt=e=>{const t=[],i=e=>{for(const r of Array.from(e.children)){const e=r;if(e.matches("[hidden], [inert], [disabled]"))continue;const n=e.ownerDocument.defaultView?.getComputedStyle(e);"none"!==n?.display&&"hidden"!==n?.visibility&&(e.tabIndex>=0&&e.matches("button, a[href], input, select, textarea, [tabindex]")&&t.push(e),e.shadowRoot?i(e.shadowRoot):i(e))}};return e.shadowRoot?i(e.shadowRoot):i(e),t};class Xt{constructor(e,t={}){this.host=e,this.options=t,this.previousPopover=null,this.previousTabIndex=null,this.popoverOpen=!1,this.onToggle=e=>{if("closed"===e.newState&&this.popoverOpen){try{if(this.target?.matches(":popover-open"))return}catch{}this.close()}},this.onKeyDown=e=>{const t=this.target;if(!t)return;const i=t.ownerDocument,r=i[Kt]?.owners;if(r?.[r.length-1]===this)if("Escape"===e.key)e.preventDefault(),e.stopImmediatePropagation(),this.close();else if("Tab"===e.key){const r=Qt(t),n=Jt(i),a=n?r.indexOf(n):-1,o=r.length?e.shiftKey?r[(a<=0?r.length:a)-1]:r[(a+1)%r.length]:t;e.preventDefault(),e.stopImmediatePropagation(),o.focus({preventScroll:!0})}},e.addController?.(this)}get active(){return!!this.target}open(e,t){if(this.target===e||!e.isConnected)return;this.close(!1),this.target=e,this.opener=t??Jt(e.ownerDocument),this.previousPopover=e.getAttribute("popover"),this.previousTabIndex=e.getAttribute("tabindex"),e.setAttribute("data-media-fullscreen",""),null===this.previousTabIndex&&(e.tabIndex=-1);const i=e.ownerDocument;let r=i[Kt];if(r||(r={owners:[],root:Zt(i.documentElement),body:i.body?Zt(i.body):void 0},i[Kt]=r,i.documentElement.style.setProperty("overflow","hidden"),i.body?.style.setProperty("overflow","hidden")),r.owners.push(this),i.addEventListener("keydown",this.onKeyDown,!0),e.addEventListener("toggle",this.onToggle),"function"==typeof e.showPopover)try{e.setAttribute("popover","manual"),e.showPopover(),this.popoverOpen=!0}catch{this.restorePopover(e)}this.options.onChange?.(!0),this.host.requestUpdate();const n=Qt(e);(this.opener&&n.includes(this.opener)?this.opener:n[0]??e).focus({preventScroll:!0})}close(e=!0){const t=this.target;if(!t)return;this.target=void 0;const i=t.ownerDocument;if(i.removeEventListener("keydown",this.onKeyDown,!0),t.removeEventListener("toggle",this.onToggle),this.popoverOpen)try{t.hidePopover()}catch{}this.popoverOpen=!1,this.restorePopover(t),t.removeAttribute("data-media-fullscreen"),null===this.previousTabIndex?t.removeAttribute("tabindex"):t.setAttribute("tabindex",this.previousTabIndex);const r=i[Kt],n=r?.owners[r.owners.length-1]===this;r&&(r.owners=r.owners.filter(e=>e!==this),r.owners.length||(Yt(i.documentElement,r.root),i.body&&r.body&&Yt(i.body,r.body),delete i[Kt])),this.options.onChange?.(!1),this.host.requestUpdate();const a=this.opener;this.opener=void 0,e&&n&&a?.isConnected&&a.focus({preventScroll:!0})}hostDisconnected(){this.close(!1)}hostUpdated(){this.target&&!this.target.isConnected&&this.close(!1)}restorePopover(e){null===this.previousPopover?e.removeAttribute("popover"):e.setAttribute("popover",this.previousPopover)}}function ei(e){const t=e.active&&e.activeIcon?e.activeIcon:e.icon;return W`<button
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
    ${e.pending?nt():W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}
  </button>`}const ti=s`
  --family-media-inset-top: max(8px, var(--safe-area-inset-top, 0px), env(safe-area-inset-top, 0px));
  --family-media-inset-right: max(8px, var(--safe-area-inset-right, 0px), env(safe-area-inset-right, 0px));
  --family-media-inset-bottom: max(8px, var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px));
  --family-media-inset-left: max(8px, var(--safe-area-inset-left, 0px), env(safe-area-inset-left, 0px));
`,ii=s`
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
    ${ti}
  }
  :fullscreen {
    ${ti}
  }
  :-webkit-full-screen {
    ${ti}
  }
`,ri=15,ni=24,ai=8,oi=36,si=22,li=36e5,ci=[9e5,18e5,li,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],di=[82,360],hi=.25,pi=(e,t,i)=>Math.min(i,Math.max(t,e)),mi=e=>"number"==typeof e&&Number.isFinite(e),ui=e=>Number(e.toPrecision(12));function fi(e){return pi(Math.round(e)||0,di[0],di[1])}function gi(e,t=0){const i=Math.max(0,Math.floor(t)||0);return fi(e)+(i?i*si+6:0)}function yi(e,t){const[i,r]=e,[n,a]=t,o=r-i,s=e=>0===o?(n+a)/2:n+(e-i)/o*(a-n);return s.invert=e=>a===n||0===o?i:i+(e-n)/(a-n)*o,s.domain=[i,r],s.range=[n,a],s}const vi=[1,2,2.5,3,4,5,6,8];function bi(e,t={}){if(!(e>0&&Number.isFinite(e)))return 1;if(t.integer&&e<=1)return 1;const i=Math.pow(10,Math.floor(Math.log10(e))),r=e/i,n=t.integer&&i<10?vi.filter(e=>2.5!==e):vi,a=n.find(e=>e>=r-1e-9)??10;return ui(a*i)}const xi=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function wi(e){if(!(e>0&&Number.isFinite(e)))return 0;const t=pi(2-Math.floor(Math.log10(e)),0,12);let i=0;for(;i<t;){const t=e*Math.pow(10,i),r=Math.round(t);if(r>0&&Math.abs(t-r)<1e-6*t)break;i++}return i}const $i=e=>pi(Math.round(e)||5,2,9);function ki(e,t){const i=$i(t.lines),r=i-1,n=mi(t.min)?t.min:void 0;let a=mi(t.max)?t.max:void 0;void 0===n||void 0===a||a>n||(a=void 0);const o=(e,t)=>{const n=Array.from({length:i},(i,r)=>{const n=ui(e+t*r);return Math.abs(n)<1e-9*Math.abs(t)?0:n});return{min:n[0],max:n[r],step:ui(t),ticks:n}};if(void 0!==n&&void 0!==a)return o(n,(a-n)/r);const s=e.filter(mi);let l=s.length?Math.min(...s):0,c=s.length?Math.max(...s):0;t.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==n&&(l=n),void 0!==a&&(c=a);const d=mi(t.minSpan)&&t.minSpan>0?t.minSpan:0,h=Math.max(d,c>l?0:1),p=c-l<h;if(p)if(void 0!==n||0===l)c=l+h;else if(void 0!==a||0===c)l=c-h;else{const e=(l+c)/2;l=e-h/2,c=e+h/2}const m=l,u=c,f=p?0:(c-l)*(mi(t.pad)?Math.max(0,t.pad):.04);void 0===a&&0!==c&&(c=c<0?Math.min(0,c+f):c+f),void 0===n&&0!==l&&(l=l>0?Math.max(0,l-f):l-f);const g=bi((u-m)/r,t),y=mi(t.decimals)?pi(Math.round(t.decimals),0,12):0,v=e=>void 0!==a?(m-e.min)/(e.max-e.min):(e.max-u)/(e.max-e.min),b=e=>o(void 0!==a?c-e*r:l,e),x=e=>{if(v(e)<=hi)return e;const i=Math.max(y,wi(e.step)),n=e=>wi(e.step)<=i&&!(void 0!==a?e.min<0&&m>=0:e.max>0&&u<=0);let o=e;const s=b(g);if(g<e.step&&v(s)>=-1e-9&&n(s)){if(v(s)<=hi)return s;o=s}const d=(c-l)/r,h=b(function(e,t,i){if(t)return Math.max(1,Math.ceil(e-1e-9));const r=Math.pow(10,Math.floor(Math.log10(e)));return xi.map(e=>ui(e*r)).find(t=>t>=e-1e-9*r&&wi(t)<=i)??ui(10*r)}(d,t.integer,i));if(h.step<o.step&&v(h)<=hi&&n(h))return h;const p=b(d);return t.integer||!n(p)?o:p};if(void 0!==a){const e=bi((c-l)/r,t);return x(l>=0&&c-e*r<0&&c>0?o(0,c/r):o(c-e*r,e))}if(void 0!==n){const e=bi((c-l)/r,t);return x(o(l,c<=0&&l+e*r>0&&l<0?-l/r:e))}const w=(e,t,i)=>{const n=Math.floor(ui(t/e));return(n+r)*e>=i-1e-9*Math.abs(e)?n:void 0},$=(e,n)=>{for(let a=0;a<40;a++){const a=(n?w(e,l,c):void 0)??w(e,m,u);if(void 0!==a){const t=Array.from({length:i},(t,i)=>ui((a+i)*e));return{min:t[0],max:t[r],step:e,ticks:t}}e=bi(1.000001*e,t)}},k=$(bi((c-l)/r,t),!0);if(k){const e=k.max-k.min;if(e-(u-m)<=hi*e)return k;const t=$(g,!1);return t&&t.step<k.step&&wi(t.step)<=Math.max(y,wi(k.step))?t:k}const _=bi((c-l)/4,t),z=[ui(Math.floor(ui(l/_))*_),ui(Math.ceil(ui(c/_))*_)];return{min:z[0],max:z[1],step:_,ticks:z}}function _i(e,t=5.8){return e.length*t}const zi=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,Si=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,Ci={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let Ti;function Mi(e){if(/^[\x20-\x7e]*$/.test(e))return e.split("");if(void 0===Ti){const e=Intl.Segmenter;Ti=e?new e(void 0,{granularity:"grapheme"}):null}return Ti?Array.from(Ti.segment(e),e=>e.segment):[...e]}function Ai(e,t="reserve"){const i="typical"===t?1:0;let r=0;for(const t of Mi(String(e??""))){const e=1===t.length&&t.charCodeAt(0)<128,n=!e&&Si.test(t)?"emoji":!e&&zi.test(t)?"wide":"…"===t?"ellipsis":/^[0-9]/.test(t)?"digit":t.toLowerCase()!==t?/^[MW]/.test(t)?"capsWide":"caps":t.toUpperCase()!==t?/^[mw]/.test(t)?"lowerWide":"lower":"other";r+=Ci[n][i]}return r}const Ei=(e,t)=>`${e.toFixed(2)} ${t.toFixed(2)}`,Pi=e=>`M ${Ei(e.x,e.y)} L ${Ei(e.x,e.y)}`;function Li(e,t,i,r){return e?`${e} L ${Ei(i,r)} L ${Ei(t,r)} Z`:""}function Ni(e,t,i,r,n="narrow"){const a=Math.max(0,t-e),o="interval"===n?Math.max(1,a-Math.min(2,.25*a)):pi(.9*a,2,14);return{x:e+Math.max(0,(a-o)/2),y:Math.min(i,r),width:o,height:Math.max(1,Math.abs(r-i))}}function Fi(e){let t,i;for(const r of e)mi(r.v)&&((!t||r.v<t.v)&&(t=r),(!i||r.v>i.v)&&(i=r));return{min:t,max:i}}function Ri(e,t){if(!e.length)return-1;let i=0;for(let r=1;r<e.length&&!(e[r].t>t);r++)i=r;return i}function ji(e,t){let i=-1,r=Number.POSITIVE_INFINITY;return e.forEach((e,n)=>{const a=Math.abs(e.t-t);a<r&&(r=a,i=n)}),i}function Ii(e,t){const{start:i,end:r,bucketMs:n}=t;if(!(r>i))return[];const a=Math.max(1,Math.min(t.maxBuckets??1440,Math.ceil((r-i)/n))),o=(r-i)/a,s=[...e].sort((e,t)=>e.t-t.t),l=[];let c=0,d=null;for(;c<s.length&&s[c].t<=i;)d=s[c++].v;for(let e=0;e<a;e++){const t=i+e*o,r=t+o;for(;c<s.length&&s[c].t<r;)d=s[c++].v;l.push({t:t,v:mi(d)?d:null})}return l}function Di(e){return String(e).replace(/[^a-z0-9_-]/gi,"-")}function Ui(e,t,i){return`family-chart-${Di(e)}-${Di(t)}-${function(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return(t>>>0).toString(36)}(`${e}\0${t}`)}-${i}`}const Oi="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function qi(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":Oi)}const Hi=`var(--family-chart-period-planned, color-mix(in srgb, ${Oi} 75%, transparent))`,Bi="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",Wi={planned:Hi,active:Bi,done:`var(--family-chart-period-done, color-mix(in srgb, ${Bi} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Hi} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Gi(e,t){return e.muted?"muted":t.tone&&t.tone in Wi?t.tone:"planned"}const Vi=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Ki(e){if("string"!=typeof e)return;const t=e.trim();if(!t||t.length>200||!Vi.test(t)||/url\s*\(/i.test(t))return;let i=0;for(const e of t)if("("===e)i++;else if(")"===e&&--i<0)return;return 0===i?t:void 0}function Zi(e="planned",t){return Ki(t)||Wi[e]||Wi.planned}function Yi(e,t){const i=t.label||Gi({},t),r=e.muted?e.mutedLabel||`${i} (paused)`:i;return`${e.label??""} ${r}`.trim()}const Ji=e=>"bar"===e.kind||"step"===e.curve;function Qi(e,t,i,r=1/0){const n=t.filter(e=>mi(e.v));if(Ji(e)){const t=n[Ri(n,i)];return t&&i>=t.t&&i<t.t+e.intervalMs?t:void 0}const a=n[ji(n,i)],o=void 0!==e.maxGapMs||void 0!==e.intervalMs?(e.maxGapMs??e.intervalMs??1/0)/2:r;if(!a||Math.abs(a.t-i)>o)return;const s=Math.abs(a.t-i);return t.some(e=>!mi(e.v)&&Math.abs(e.t-i)<=s)?void 0:a}function Xi(e){return t=>function(e,t,i={}){return Nt(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(e,t,{year:!1})}function er(e,t){const i=Math.max(120,Math.round(t.width)||0),r=fi(e.height),n=e.lanes??[],a=gi(e.height,n.length),o=$i(e.lines??5),s=e.timeLabel??Xi(e.hass);for(const t of e.series)if(Ji(t)&&!((t.intervalMs??0)>0))throw new Error(`Chart "${e.id}": series "${t.id}" needs intervalMs for a ${"bar"===t.kind?"bar":"step"} series.`);const l=e.series.map(e=>({series:e,points:[...e.points].filter(e=>Number.isFinite(e.t)).sort((e,t)=>e.t-t.t)})),c=Math.min(...l.map(({points:e})=>e.length?e[0].t:1/0)),d=Math.max(...l.map(({series:e,points:t})=>t.length?t[t.length-1].t+(Ji(e)?e.intervalMs??0:0):-1/0)),h=Math.max(0,...e.series.map(e=>e.maxGapMs??0))/2||18e5,p=e.domain??(d===c&&Number.isFinite(c)?{start:c-h,end:d+h}:{start:c,end:d}),m=l.map(({series:e,points:t})=>({series:e,points:t.filter(t=>((e,t)=>Ji(e)?t.t<p.end&&t.t+e.intervalMs>p.start:t.t>=p.start&&t.t<=p.end)(e,t))})),u=e.axes.secondary,f=e=>!!u&&"secondary"===e.axis,g=e=>m.filter(({series:t})=>f(t)===e).flatMap(({points:e})=>e.map(e=>e.v).filter(mi)),y=g(!1),v=g(!0),b=!(p.end>p.start)||!y.length&&!v.length,x=ki(y,{...e.axes.primary,lines:o}),w=u&&v.length?ki(v,{...u,lines:o}):void 0,$=y.length>0||!w,k=$?x.ticks.map(t=>e.axes.primary.format(t,x)):[],_=w&&u?w.ticks.map(e=>u.format(e,w)):void 0,z=e=>Math.max(oi,function(e){return Math.max(0,...e.map(e=>_i(e)))}(e)+12),S=n.map(e=>function(e){const t=Mi(String(e??""));return t.length>8?`${t.slice(0,7).join("")}…`:t.join("")}(e.label)),C=S.some(Boolean)?Math.max(oi,Math.max(...S.map(e=>Ai(e)))+12):0,T=Math.max($?z(k):ai,C),M={left:_?z(_):ai,right:i-(b?oi:T),top:ri,bottom:r-ni},A=yi(p.end>p.start?[p.start,p.end]:[0,1],[M.left,Math.max(M.left+1,M.right)]),E=yi([x.min,x.max],[M.bottom,M.top]),P=w?yi([w.min,w.max],[M.bottom,M.top]):void 0,L={width:i,height:r,totalHeight:a,plot:M,x:A,y:{primary:E,secondary:P},xPercent:e=>A(e)/i*100};if(b)return{...L,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const N=!$&&w&&P?w.ticks.map(e=>P(e)):x.ticks.map(e=>E(e)),F={primary:$?x.ticks.map((e,t)=>({y:E(e),text:k[t]})):[],secondary:w&&P&&_?w.ticks.map((e,t)=>({y:P(e),text:_[t]})):void 0},R=function(e,t,i,r={}){const{start:n,end:a}=e;if(!(a>n))return Number.isFinite(n)?[n]:[];const o=a-n,s=r.charPx??5.8,l=r.gapPx??8,c=new Map,d=e=>{let t=c.get(e);return void 0===t&&(t=_i(i(e),s),c.set(e,t)),t},h=[...r.stepsMs??ci].filter(e=>e>0).sort((e,t)=>e-t);for(const e of h){const i=Math.floor(o/e+1e-9)+1;if(i<2)continue;const r=e/o*t;if(r<l+s)continue;const c=Array.from({length:i},(t,i)=>n+i*e),h=c[i-1],p=Math.abs(a-h)<1,m=c.slice(1).every((e,t)=>(0===t?d(c[0]):d(c[t])/2)+(t+1===i-1&&p?d(e):d(e)/2)+l<=r),u=p||d(h)/2<=(a-h)/o*t+oi;if(m&&u)return c}return d(n)+d(a)+l<=t?[n,a]:[n]}(p,M.right-M.left,s,{stepsMs:e.tickStepsMs}),j=R.map((e,t)=>({t:e,x:A(e),text:s(e),anchor:0===t?"start":t===R.length-1&&Math.abs(p.end-e)<1?"end":"middle"})),I=e=>f(e)&&P?P:E,D=(e,t)=>pi(e(t),M.top,M.bottom),U=(e,t)=>Math.min(t.t+e.intervalMs,p.end),O=(e,t)=>Ji(e)?A((Math.max(t.t,p.start)+U(e,t))/2):A(t.t);let q=!1;const H=[],B=m.map(({series:e,points:t})=>{const i=I(e),r=Ji(e),n=function(e,t={}){const i=[];let r=[];const n=()=>{r.length&&i.push(r),r=[]};for(const i of e){if(!mi(i.v)){n();continue}const e=r[r.length-1];if(e){const r=i.t-e.t,a=void 0!==t.intervalMs&&Math.abs(r-t.intervalMs)>=6e4,o=void 0!==t.maxGapMs&&r>t.maxGapMs;(a||o)&&n()}r.push(i)}return n(),i}(t,{intervalMs:r?e.intervalMs:void 0,maxGapMs:e.maxGapMs});(n.length>1||t.some(e=>!mi(e.v)))&&(q=!0);const a=n.flat(),o={series:e,segments:[]},s=e=>A(Math.max(e.t,p.start));if("bar"===e.kind){const t=i(pi(0,i.domain[0],i.domain[1])),r=qi(e);o.bars=a.map(n=>({...Ni(s(n),A(U(e,n)),D(i,n.v),t,e.barFit),point:n,fill:e.colorAt?.(n)||r}))}else{const t=e.area??"secondary"!==e.emphasis;if(o.segments=n.map(n=>{const a=n.map(t=>({x:s(t),y:D(i,t.v),x1:r?A(U(e,t)):s(t)})),o=r?function(e){return e.map((e,t)=>`${t?"L":"M"} ${Ei(e.x,e.y)} L ${Ei(e.x1,e.y)}`).join(" ")}(a):"smooth"===e.curve?function(e){if(!e.length)return"";if(1===e.length)return Pi(e[0]);let t=`M ${Ei(e[0].x,e[0].y)}`;for(let i=0;i<e.length-1;i++){const r=e[i],n=e[i+1],a=e[i-1]||r,o=e[i+2]||n,s=r.x+(n.x-a.x)/6,l=r.y+(n.y-a.y)/6,c=n.x-(o.x-r.x)/6,d=n.y-(o.y-r.y)/6;t+=` C ${Ei(s,l)}, ${Ei(c,d)}, ${Ei(n.x,n.y)}`}return t}(a):function(e){return 1===e.length?Pi(e[0]):e.map((e,t)=>`${t?"L":"M"} ${Ei(e.x,e.y)}`).join(" ")}(a),l=r?a[a.length-1].x1:a[a.length-1].x;return t?{line:o,area:Li(o,a[0].x,l,M.bottom)}:{line:o}}),e.colorAt){const t=e.colorBlend??(r?"hard":"smooth"),i=Math.max(1,M.right-M.left),n=e=>pi((e-M.left)/i,0,1);o.stops=a.flatMap((i,o)=>{const l=e.colorAt?.(i);if("smooth"===t)return[{offset:n(A(i.t)),color:l}];const c=a[o+1],d=r?A(U(e,i)):c?A(c.t):s(i);return[{offset:n(s(i)),color:l},{offset:n(d),color:l}]})}}if(e.extremes){const{min:t,max:r}=Fi(a);if(t&&r&&t.v<r.v)for(const[n,a]of[[r,"H"],[t,"L"]]){const t=D(i,n.v),r="bar"===e.kind&&t>i(0);H.push({x:O(e,n),y:r?Math.min(t+9,M.bottom+9):Math.max(11,t-9),text:a})}}return o}),W=Math.max(0,M.right-M.left),G=n.map((e,t)=>{const n=r+6+t*si,a={x:M.left,y:n+6,width:W,height:10},o=(e.periods??[]).flatMap(t=>{const i=Math.max(t.start,p.start),r=Math.min(t.end,p.end);if(!(r>i))return[];const n=Math.min(W,Math.max(3,A(r)-A(i)));return[{period:t,tone:Gi(e,t),x:pi(A(i),M.left,M.left+W-n),width:n}]}),s=e.marker?.t,l=M.right+12-2;return{lane:e,y:n,track:a,label:{x:l,y:n+11,text:S[t],room:Math.max(0,i-l)},periods:o,marker:mi(s)&&s>=p.start&&s<=p.end?{x:A(s)}:void 0}}),V=(e.bands??[]).flatMap(e=>{const t=Math.max(e.start,p.start),i=Math.min(e.end,p.end);if(!(i>t))return[];const r=A(t),n=Math.max(0,Math.min(A(i),M.left+W)-r);return[{band:e,x:r,width:n,label:!!e.label&&n>=Ai(e.label,"typical")+8?{x:r+4,y:M.top+8,text:e.label}:void 0}]}),K=[],Z=(e.markers??[]).map((e,t)=>({marker:e,order:t})).filter(({marker:e})=>mi(e.t)&&e.t>=p.start&&e.t<=p.end).sort((e,t)=>e.marker.t-t.marker.t||e.order-t.order).map(({marker:e,order:t})=>{const i=A(e.t);let r;if(e.label){const t=Ai(e.label),n=i-M.left<=M.right-i?"start":"end";for(const a of[n,"start"===n?"end":"start"]){const n="start"===a?i+4:i-4-t,o=n+t,s=K.every(([e,t])=>o+8<=e||n>=t+8);if(n>=M.left&&o<=M.right&&s){K.push([n,o]),r={x:"start"===a?n:o,y:ri-7,text:e.label,anchor:a};break}}}return{order:t,entry:{marker:e,x:i,label:r}}}).sort((e,t)=>e.order-t.order).map(({entry:e})=>e),Y=m.find(({series:e,points:t})=>!f(e)&&t.some(e=>mi(e.v)))??m.find(({points:e})=>e.some(e=>mi(e.v))),J=Y?.series,Q=(Y?.points??[]).filter(e=>mi(e.v)),X=Ji(J),ee=!mi(t.selectedT),te=t.now;let ie,re,ne,ae,oe,se,le,ce,de=1/0,he=!1;if(n.length){const e=Y?.points??[],i=ee?te:t.selectedT,r=J.intervalMs;if(X)le=function(e,t,i){const r=[],n=e=>{(!r.length||e>r[r.length-1])&&r.push(e)},a=(i.end-i.start)/t<=1500;let o=i.start;for(const i of e){if(a&&i.t>o)for(let e=Math.ceil((i.t-o)/t-1e-9);e>=1;e--)n(Math.max(o,i.t-e*t));n(i.t),o=Math.max(o,i.t+t)}if(a)for(let e=o;e<i.end;e+=t)n(e);return r}(Q,r,p),de=r/2;else{const e=function(e,t,i){const r=t.end-t.start,n=e.map(e=>e.t),a=n.slice(1).map((e,t)=>e-n[t]).filter(e=>e>0).sort((e,t)=>e-t),o=Math.max(1,r/1500,a.length?a[Math.floor(a.length/2)]:r/24),s=new Set(n),l=(e,t)=>{for(let i=e+o;i<t-o/2;i+=o)s.add(Math.round(i))};if(n.length){for(let e=n[0]-o;e>t.start+o/2;e-=o)s.add(Math.round(e));n.slice(1).forEach((e,t)=>{e-n[t]>1.5*o&&l(n[t],e)}),l(n[n.length-1],t.end)}else l(t.start,t.end);for(const e of[t.start,t.end,...i])Number.isFinite(e)&&e>=t.start&&e<=t.end&&s.add(e);return{steps:[...s].sort((e,t)=>e-t),spacing:o}}(Q,p,G.flatMap(({lane:e,periods:t})=>[...t.flatMap(({period:e})=>[Math.max(e.start,p.start),Math.min(e.end,p.end)]),...mi(e.marker?.t)?[e.marker?.t]:[]]));le=e.steps,de=e.spacing/2}const n=le.length-1,a=i<Math.min(p.start,le[0])||(X?i>=p.end:i>p.end);if(!ee&&a)ie=i<p.start?0:n,re=i,ne=A(pi(i,p.start,p.end)),oe=se=i,ce={start:i,end:i},he=!0;else if(X){ie=i<le[0]?0:a?n:Ri(le.map(e=>({t:e})),i);const t=le[ie],o=Math.min(t+r,le[ie+1]??1/0,p.end),s=ee&&!a;re=s?te:t,ne=A(s?te:(Math.max(t,p.start)+o)/2),oe=re,se=t,ce=s?{start:te,end:te}:{start:t,end:o},ae=Qi(J,e,oe)}else ie=ji(le.map(e=>({t:e})),pi(i,p.start,p.end)),re=le[ie],ne=A(re),oe=se=re,ce={start:re,end:re},ae=Qi(J,e,re,de)}else{let e=!0;if(ee)if(te<p.start||te>p.end)ie=te<p.start?0:Q.length-1,re=Q[ie].t,ne=O(J,Q[ie]);else if(X){ie=Ri(Q,te);const e=Q[ie],t=te>=e.t&&te<e.t+J.intervalMs;re=t?te:e.t,ne=t?A(te):O(J,e)}else ie=ji(Q,te),re=Q[ie].t,ne=A(re);else{const i=t.selectedT;ie=X?Ri(Q,i):ji(Q,i),Qi(J,Y?.points??[],i)===Q[ie]?(re=Q[ie].t,ne=O(J,Q[ie])):(e=!1,re=i,ne=A(pi(i,p.start,p.end)))}ae=e?Q[ie]:void 0,oe=re,se=ae?.t??re}const pe=e=>{if(!ce||he)return;let t,i=0;for(const{period:r}of e){const e=ce.end>ce.start?Math.min(r.end,ce.end)-Math.max(r.start,ce.start):ce.start>=r.start&&ce.start<r.end?1:0;e>0&&e>=i&&(t=r,i=e)}return t},me={t:re,x:ne,index:ie,followsNow:ee,values:m.map(({series:e,points:t})=>{let i;return i=e===J?ae:Qi(e,t,Ji(e)?oe:se,de),i?{series:e,point:i,y:D(I(e),i.v)}:{series:e}}),periods:G.map(({lane:e,periods:t})=>({lane:e,period:pe(t)})),...ce?{range:ce}:{}},ue=A(te),fe=!1!==e.nowMarker&&te>=p.start&&te<=p.end&&ue>=M.left&&ue<=M.right;return{...L,empty:!1,gridY:N,axisLabels:F,ticks:j,series:B,now:fe?{x:ue}:void 0,extremes:H,lanes:G,bands:V,markers:Z,selection:me,selectable:Q,selectableSeries:J,intervalSelection:X,hasGaps:q,...le?{steps:le}:{}}}const tr="No data";function ir(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return t.periods.flatMap(({lane:e,period:t})=>{const r=[];t&&r.push({laneId:e.id,kind:"period",tone:Gi(e,t),color:e.muted?void 0:t.color,text:Yi(e,t)});const n=e.marker;return n?.label&&(i.end>i.start?n.t>=i.start&&n.t<i.end:n.t===i.start)&&r.push({laneId:e.id,kind:"marker",text:`${e.label} ${n.label}`.trim()}),r})}function rr(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return e.bands.flatMap(({band:e})=>e.label&&(e=>i.end>i.start?Math.min(e.end,i.end)>Math.max(e.start,i.start):i.start>=e.start&&i.start<e.end)(e)?[e.label]:[])}const nr="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",ar="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",or="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function sr(e,t){const i=Zi(e,t);return"extra"===e?`repeating-linear-gradient(135deg, ${nr} 0 1px, transparent 1px 4px), ${i}`:"warning"===e?`repeating-linear-gradient(90deg, ${nr} 0 1.5px, transparent 1.5px 4px), ${i}`:i}class lr{constructor(e,t={}){this.host=e,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=t.fallbackWidth??360,this.clockMs=t.clockMs??3e4,e.addController(this)}width(e){return this.widths.get(e)??this.fallbackWidth}setWidth(e,t){const i=Math.round(t);i>0&&this.widths.get(e)!==i&&(this.widths.set(e,i),this.host.requestUpdate())}selected(e){return this.previews.get(e)??this.selections.get(e)}select(e,t){(this.previews.delete(e)||this.selections.get(e)!==t)&&(void 0===t?this.selections.delete(e):this.selections.set(e,t),this.host.requestUpdate())}preview(e,t){this.previews.get(e)!==t&&(void 0===t?this.previews.delete(e):this.previews.set(e,t),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver(e=>{for(const t of e){const e=this.bodyIds.get(t.target);e&&this.setWidth(e,t.contentRect.width)}}),this.bodies.forEach(e=>this.observer?.observe(e)))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval(()=>this.host.requestUpdate(),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const e of this.bodies.values())for(const t of e.querySelectorAll("text.family-chart-lane-label")){const e=`${t.dataset.room}|${t.textContent}`;if(t.dataset.fit===e||"function"!=typeof t.getComputedTextLength)continue;t.dataset.fit=e,t.removeAttribute("textLength"),t.removeAttribute("lengthAdjust");const i=Number(t.dataset.room);i>0&&t.getComputedTextLength()>i&&(t.setAttribute("textLength",String(i)),t.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(e){let t=this.refs.get(e);return t||(t=t=>{const i=this.bodies.get(e);i!==t&&(i&&this.observer?.unobserve(i),t?(this.bodies.set(e,t),this.bodyIds.set(t,e),this.observer?.observe(t)):this.bodies.delete(e))},this.refs.set(e,t)),t}describe(e,t,i){const[r,n]=t.x.domain,a=`${t.selectable.length} points from ${i(r)} to ${i(n)}.`;if(!t.lanes.length&&!t.markers.length&&!t.bands.length)return a;const o=JSON.stringify([a,t.lanes.map(({lane:e,periods:t,marker:i})=>[e.label,e.muted,e.mutedLabel,i?[e.marker?.t,e.marker?.label]:0,t.map(({period:e})=>[e.start,e.end,e.label,e.tone])]),t.markers.map(({marker:e})=>[e.t,e.label]),t.bands.map(({band:e})=>[e.start,e.end,e.label])]),s=this.descriptions.get(e);if(s?.key===o)return s.text;const l=(e,t)=>`${i(Math.max(e,r))}–${i(Math.min(t,n))}`,c=[a,...t.lanes.map(({lane:e,periods:t,marker:r})=>{const n=t.map(({period:t})=>`${Yi({...e,label:""},t)} ${l(t.start,t.end)}`);return r&&e.marker&&n.push(e.marker.label?`${e.marker.label} (${i(e.marker.t)})`:`marker at ${i(e.marker.t)}`),`${e.label}: ${n.join(", ")||"no periods"}.`}),...t.markers.flatMap(({marker:e})=>e.label?[`${e.label}: ${i(e.t)}.`]:[]),...t.bands.map(({band:e})=>`${e.label||"Shaded"}: ${l(e.start,e.end)}.`)].join(" ");return this.descriptions.set(e,{key:o,text:c}),c}render(e){const t=e.id,i=e.selectionGroup??t,r=e.timeLabel??Xi(e.hass),n=e.now??Date.now(),a=er(e,{width:this.width(t),selectedT:this.selected(i),now:n}),[o,s]=a.x.domain;(a.now||!a.empty&&a.selection?.followsNow&&n>=o&&n<=s)&&(this.clockWanted=!0);const l=function(e,t={}){const i=e.selection;if(e.empty||!i)return K;const r=t.timeLabel??Xi(t.hass);return W`<div class="family-chart-readout">
    <span>${r(i.t)}</span>
    ${[...i.values.map(({series:t,point:i})=>{if(!i){const i=e.steps?function(e){const{min:t,max:i}=Fi(e.points),r=[t,i].map(t=>t?e.format(t.v):"");return r[0].length>r[1].length?r[0]:r[1]}(t):"";return i?W`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${t.id} role="img" aria-label=${tr}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${i}</i></strong>`:W`<strong class="family-chart-no-value" data-series=${t.id} role="img" aria-label=${tr}>–</strong>`}const r=("secondary"===t.emphasis||"secondary"===t.axis)&&!t.colorAt?hr(t):void 0;return W`<strong data-series=${t.id} style=${r?`color:${r}`:K}>${t.format(i.v)}</strong>`}),...t.periods?ir(e).map(dr):[]]}
    ${t.extra??K}
  </div>`}(a,{timeLabel:r}),c=mr(e.series),d=e.lanes?.length?function(e){return W`<div class="family-chart-periods">${ir(e).map(dr)}</div>`}(a):K;return a.empty?{model:a,readout:l,legend:c,periods:d,svg:gr(a.totalHeight,{state:"empty",message:e.emptyMessage||"No data for this period"},this.bodyRef(t))}:{model:a,readout:l,legend:c,periods:d,svg:this.renderSvg(e,a,i,r)}}renderSvg(e,t,i,r){const{id:n}=e,{plot:a,width:o,height:s,totalHeight:l}=t,c=t.selection,{selectable:d,intervalSelection:h}=t,p=t.steps?t.steps.map(e=>({t:e})):d,m=function(e,t){const i=e.selection;if(!i)return"";const r=i.values.length>1;return[t(i.t),...i.values.map(({series:e,point:t})=>{const i=t?e.format(t.v):tr;return r?`${e.label} ${i}`:i}),...ir(e).map(e=>e.text),...rr(e)].join(" · ")}(t,r),u=(e,t)=>Ui(n,e.id,t),f=(e,r=!1)=>{const n=e.currentTarget.getBoundingClientRect();if(!n.width||!p.length)return;const s=(e.clientX-n.left)/n.width*o,l=t.x.invert(Math.min(a.right,Math.max(a.left,s))),c=h?Ri(p,l):ji(p,l);c<0||(r?this.preview(i,p[c].t):this.select(i,p[c].t))},g=e=>{this.dragging.delete(n);try{const t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)}catch{}},y=e=>{"Enter"!==e.key&&" "!==e.key||e.stopPropagation()},v=t.series.map(({series:e,stops:t,segments:i})=>i.some(e=>e.area)||t?G`
        ${t?G`<linearGradient id=${u(e,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${a.left} x2=${a.right} y1="0" y2="0">
              ${t.map(e=>G`<stop offset=${`${(100*e.offset).toFixed(2)}%`} stop-color=${e.color}></stop>`)}
            </linearGradient>`:K}
        ${i.some(e=>e.area)?G`<linearGradient id=${u(e,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${a.top} y2=${a.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${u(e,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${o} height=${s}>
              <rect x="0" y="0" width=${o} height=${s} fill=${`url(#${u(e,"area")})`}></rect>
            </mask>`:K}
      `:K),b=e=>Ui(n,String(e),"band"),x=(e,t)=>Ui(n,e,"warning"===t?"bars":"hatch"),w=[...t.bands.map(({band:e},t)=>{const i=Ki(e.color);return"tint"===e.pattern?K:G`<pattern id=${b(t)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${i?`stroke:${i}`:K}></line>
            </pattern>`}),...t.lanes.flatMap(({lane:e,periods:t})=>[t.some(e=>"extra"===e.tone)?G`<pattern id=${x(e.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:K,t.some(e=>"warning"===e.tone)?G`<pattern id=${x(e.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:K])],$=t.bands.map(({band:e,x:t,width:i,label:r},n)=>{const o="tint"===e.pattern,s=Ki(e.color);return G`<rect class="family-chart-band" data-pattern=${o?"tint":"hatched"}
          x=${t} y=${a.top} width=${i} height=${a.bottom-a.top}
          style=${o?s?`fill:${s}`:K:`fill:url(#${b(n)})`}></rect>
        ${r?G`<text class="family-chart-band-label" x=${r.x} y=${r.y}>${r.text}</text>`:K}`}),k=t.lanes.length?t.lanes[0].y:l,_=t.lanes.length?t.lanes[t.lanes.length-1].y+si:l,z=(e,i,r)=>t.lanes.length?G`<line class=${e} data-part="lanes" x1=${i} x2=${i} y1=${k} y2=${_}
            style=${r??K}></line>`:K,S=e=>"family-chart-marker"+(e?" family-chart-marker-dash":""),C=e=>{const t=Ki(e);return t?`stroke:${t}`:void 0},T=t.markers.map(({marker:e,x:t,label:i})=>G`<line class=${S(e.dash)} x1=${t} x2=${t} y1=${i?1:a.top} y2=${a.bottom}
          style=${C(e.color)??K}></line>
        ${i?G`<text class=${"family-chart-marker-label"+("end"===i.anchor?" family-chart-marker-label-end":"")}
              x=${i.x} y=${i.y}>${i.text}</text>`:K}`),M=t.lanes.length?t.markers.map(({marker:e,x:t})=>z(S(e.dash),t,C(e.color))):[],A=t.lanes.map(({lane:e,y:t,track:i,label:r,periods:n,marker:a})=>G`<g class="family-chart-lane" data-lane=${e.id} ?data-muted=${!!e.muted}>
        <title>${e.label}</title>
        <rect class="family-chart-lane-track" x=${i.x} y=${i.y} width=${i.width} height=${i.height}
          rx=${i.height/2}></rect>
        ${n.map(({period:t,tone:r,x:n,width:a})=>{const o="active"===r?12:"done"===r?6:i.height,s=i.y-(o-i.height)/2,l=Math.min(o,a)/2,c="muted"===r?void 0:Ki(t.color);return G`<rect class="family-chart-period" data-tone=${r} x=${n} y=${s} width=${a}
              height=${o} rx=${l}
              style=${c?`fill:${c}`:K}></rect>
            ${(e=>"extra"===e||"warning"===e)(r)?G`<rect class="family-chart-period-hatch" data-pattern=${"warning"===r?"bars":"hatch"}
                  x=${n} y=${s} width=${a} height=${o} rx=${l}
                  style=${`fill:url(#${x(e.id,r)})`}></rect>`:K}`})}
        ${a?G`<line class="family-chart-lane-marker" x1=${a.x} x2=${a.x} y1=${t+2} y2=${t+si-2}>${e.marker?.label?G`<title>${e.marker.label}</title>`:K}</line>`:K}
        <text class="family-chart-lane-label" x=${r.x} y=${r.y} data-room=${r.room.toFixed(1)}>${r.text}</text>
      </g>`),E=t.lanes.length?[t.now?z("family-chart-now",t.now.x):K,c?z("family-chart-cursor",c.x):K]:[],P=e.description??this.describe(n,t,r),L=new Set(c?.values.map(e=>e.point).filter(Boolean)),N=t.series.map(({series:e,segments:t,bars:i,stops:r})=>{if(i)return i.map(t=>G`<rect class=${"family-chart-bar"+(L.has(t.point)?" selected":"")}
            data-series=${e.id} x=${t.x} y=${t.y} width=${t.width} height=${t.height} rx="2.5"
            style=${`fill:${t.fill}`}></rect>`);const n="secondary"===e.emphasis?"secondary":"primary",a=((e,t)=>t?`url(#${u(e,"stroke")})`:qi(e))(e,r);return G`
        ${t.map(t=>t.area?G`<path class="family-chart-area" data-series=${e.id} d=${t.area}
                mask=${`url(#${u(e,"fade")})`}
                style=${`fill:${e.areaColor||a}`}></path>`:K)}
        ${"primary"===n?t.map(e=>G`<path class="family-chart-shadow" d=${e.line}></path>`):K}
        ${t.map(t=>G`<path class="family-chart-line" data-series=${e.id} data-emphasis=${n}
            d=${t.line} style=${`stroke:${a}`}></path>`)}
      `}),F=t.series.find(({series:e})=>"secondary"===e.axis)?.series,R=e.axes.secondary?.color??(F?hr(F):void 0);return W`<div class="family-chart-body" ${Ze(this.bodyRef(n))}>
      <svg
        class="family-chart"
        data-chart-id=${n}
        viewBox=${`0 0 ${o} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${e.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,p.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&e.valueText?e.valueText(c):m}
        @keydown=${e=>{if(y(e),!c)return;const t=function(e,t,i){if("Escape"===e)return"now";if(i<=0)return;const r=Math.max(1,Math.round(i/8)),n=pi(t,0,i-1);let a;switch(e){case"ArrowLeft":case"ArrowDown":a=n-1;break;case"ArrowRight":case"ArrowUp":a=n+1;break;case"PageDown":a=n-r;break;case"PageUp":a=n+r;break;case"Home":a=0;break;case"End":a=i-1;break;default:return}return pi(a,0,i-1)}(e.key,c.index,p.length);void 0!==t&&("now"===t&&c.followsNow||(e.preventDefault(),this.select(i,"now"===t?void 0:p[t].t)))}}
        @keyup=${y}
        @pointerdown=${e=>{e.stopPropagation(),this.dragging.add(n);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}"touch"!==e.pointerType&&e.preventDefault(),f(e)}}
        @pointermove=${t=>{const i=this.dragging.has(n);("mouse"===t.pointerType&&"press"!==e.selectOn||i)&&("touch"!==t.pointerType&&t.preventDefault(),f(t,!i))}}
        @pointerup=${g}
        @pointercancel=${g}
        @pointerleave=${e=>{g(e),"mouse"===e.pointerType&&this.preview(i,void 0)}}
        @click=${e=>e.stopPropagation()}
      >
        <title>${m}</title>
        <desc>${P}</desc>
        <defs>${[...v,...w]}</defs>
        ${[...$,...t.gridY.map(e=>G`<line class="family-chart-grid" x1=${a.left} x2=${a.right} y1=${e} y2=${e}></line>`)]}
        ${t.ticks.map(e=>G`<line class="family-chart-time-line" x1=${e.x} x2=${e.x} y1=${a.top} y2=${a.bottom}></line>`)}
        ${[...N,...T,...A,...M,...E]}
        ${t.now?G`<line class="family-chart-now" x1=${t.now.x} x2=${t.now.x} y1=${a.top} y2=${a.bottom}></line>`:K}
        ${t.extremes.map(e=>G`<text class="family-chart-extreme" x=${e.x} y=${e.y}>${e.text}</text>`)}
        ${c?G`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${a.top} y2=${a.bottom}></line>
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
    </div>`}}function cr(e){const t=null!=e.title&&e.title!==K&&""!==e.title,i=null!=e.readout&&e.readout!==K;return W`<div class="family-chart-frame ${e.className||""}">
    ${t||i?W`<div class="family-chart-head">
          ${t?W`<div class="family-chart-title">${e.title}</div>`:K}
          ${i?e.readout:K}
        </div>`:K}
    ${e.legend??K}
    ${e.above??K}
    ${null==e.below||e.below===K?e.body:[e.body,e.below]}
  </div>`}function dr(e){return W`<span class="family-chart-readout-period" data-lane=${e.laneId} data-kind=${e.kind} data-tone=${e.tone??K}><i
    class=${"marker"===e.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===e.kind?K:`background:${sr(e.tone,e.color)}`}></i>${e.text}</span>`}function hr(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, var(--secondary-text-color))":qi(e))}const pr=6;function mr(e,t={}){return W`<div class="family-chart-legend">
    ${[...e.map(e=>W`<span data-series=${e.id}><i style=${`background:${t.swatches?.[e.id]||function(e){if(!e.colorAt)return qi(e);const t=[],i=e.points.filter(e=>"number"==typeof e.v&&Number.isFinite(e.v));for(const r of i.sort((e,t)=>e.v-t.v)){const i=e.colorAt(r);i&&!t.includes(i)&&t.push(i)}return t.length<2?t[0]||qi(e):`linear-gradient(90deg, ${(t.length<=pr?t:Array.from({length:pr},(e,i)=>t[Math.round(i*(t.length-1)/(pr-1))])).join(", ")})`}(e)}`}></i>${e.label}</span>`),...(t.periods??[]).map(e=>W`<span data-period=${e.tone}><i class="family-chart-period-swatch"
          style=${`background:${sr(e.tone,e.color)}`}></i>${e.label}</span>`),...(t.bands??[]).map(e=>W`<span data-band=${"tint"===e.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(e="hatched",t){const i=Ki(t)||ar;return"tint"===e?`color-mix(in srgb, ${i} 55%, transparent)`:`repeating-linear-gradient(135deg, ${i} 0 1.5px, transparent 1.5px 4px)`}(e.pattern,e.color)}`}></i>${e.label}</span>`)]}
    ${t.gapNote&&!1!==t.show?W`<span class="family-chart-gap-note">${t.gapNote}</span>`:K}
  </div>`}function ur(e){return W`<div
    class="family-chart-skeleton"
    role="status"
    aria-label=${e.label}
    style=${`height:${gi(e.height,e.lanes)}px`}
  ></div>`}function fr(e){const{height:t,lanes:i,...r}=e;return gr(gi(t,i),r)}function gr(e,t,i){return W`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${e}px`}
    ${i?Ze(i):K}
  >
    ${dt(t)}
  </div>`}const yr=s`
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
    border: 1px solid ${o(or)};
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
    fill: ${o(ar)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${o(ar)};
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
    fill: ${o(Zi("planned"))};
    stroke: ${o(or)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${o(Zi("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${o(Zi("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${o(Zi("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${o(Zi("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${o(Zi("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${o(nr)};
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
`;function vr(e){const t=(e&&"object"==typeof e&&"message"in e?String(e.message||""):"").replace(/^Validation error: /,"").trim();return t?"Unauthorized"===t?"Your Home Assistant user may not do this.":/[.!?…]$/.test(t)?t:`${t}.`:"The request could not be completed."}const br=["printer","light","purifier"];let xr=class extends de{constructor(){super(...arguments),this.configured=!1,this.pending={},this.errors={},this.flow=new Ye(this,{onClose:()=>{this.confirmationEntity=void 0}}),this.confirmPowerOff=()=>{this.flow.active&&this.confirmationEntity&&this.confirmationEntity===this.entityId("printer")&&"on"===this.switchState("printer")&&!this.pending.printer&&(this.flow.forceClose(),this.send("printer","off"))}}willUpdate(e){this.configured=br.some(e=>!!this.entityId(e));for(const t of br){const i="printer"===t?"printerPowerEntity":"light"===t?"lightEntity":"airPurifierEntity";e.has(i)&&(this.clearRequest(t),this.errors={...this.errors,[t]:void 0},"printer"===t&&this.flow.forceClose(!1)),this.finishReportedRequest(t)}this.flow.active&&"off"===this.switchState("printer")&&this.flow.forceClose()}disconnectedCallback(){super.disconnectedCallback();for(const e of br)this.clearRequest(e);this.confirmationEntity=void 0}entityId(e){const t="printer"===e?this.printerPowerEntity:"light"===e?this.lightEntity:this.airPurifierEntity;return t&&("light"===e?/^light\.[a-z0-9_]+$/:/^switch\.[a-z0-9_]+$/).test(t)?t:void 0}switchState(e){const t=this.entityId(e),i=t?this.hass?.states[t]?.state:void 0;return"on"===i||"off"===i?i:"unavailable"}label(e){return"printer"===e?"Printer power":"light"===e?"Chamber light":"Air purifier"}shortLabel(e){return"printer"===e?"Power":"light"===e?"Light":"Purifier"}clearRequest(e){const t=this.pending[e];t&&(t.timer&&clearTimeout(t.timer),this.pending={...this.pending,[e]:void 0})}finishReportedRequest(e){const t=this.pending[e];t?.acknowledged&&this.entityId(e)===t.entityId&&this.switchState(e)===t.target&&this.clearRequest(e)}toggle(e,t){if(this.pending[e]||!this.isConnected)return;const i=this.switchState(e);if("unavailable"!==i){if(this.errors={...this.errors,[e]:void 0},"printer"===e&&"on"===i)return this.confirmationEntity=this.entityId(e),void this.flow.open("power-off",t);this.send(e,"on"===i?"off":"on")}}async send(e,t){const i=this.entityId(e),r=this.switchState(e);if(!this.isConnected||!this.hass||!i||this.pending[e]||"unavailable"===r||r===t)return;const n={entityId:i,target:t,acknowledged:!1};this.pending={...this.pending,[e]:n},this.errors={...this.errors,[e]:void 0},n.timer=setTimeout(()=>{this.pending[e]===n&&(this.clearRequest(e),this.switchState(e)!==t&&(this.errors={...this.errors,[e]:`${this.label(e)}: Home Assistant has not confirmed the change. Check the switch before trying again.`}))},15e3);try{if(await this.hass.callService("light"===e?"light":"switch","on"===t?"turn_on":"turn_off",{entity_id:i}),!this.isConnected||this.pending[e]!==n)return;n.acknowledged=!0,this.finishReportedRequest(e),this.requestUpdate()}catch(t){if(!this.isConnected||this.pending[e]!==n)return;this.clearRequest(e),this.errors={...this.errors,[e]:`${this.label(e)}: ${vr(t)}`}}}renderControl(e){if(!this.entityId(e))return K;if("purifier"===e&&this.entityId(e)===this.entityId("printer"))return K;const t=this.switchState(e),i=this.pending[e],r="unavailable"===t,n=this.label(e),a="on"===t,o=r?"Unavailable":a?"On":"Off",s="printer"===e&&a&&this.powerReading?`, ${this.powerReading}`:"",l=r?`${n}: unavailable`:`${n}: ${o.toLowerCase()}${s}. Turn ${a?"off":"on"}${"printer"===e&&a?"; confirmation required":""}`,c=zt({weak:"color-mix(in srgb, var(--switch-on-color, #ffc107) 16%, transparent)",strong:"color-mix(in srgb, var(--switch-on-color, #ffc107) 30%, transparent)"},"static",a);return W`<div class="family-tile-wrap">${Ct(c)}<button
      class=${("family-device-face accessory "+(a?"on":"")).trim()}
      type="button"
      data-accessory=${e}
      role=${r?"button":"switch"}
      aria-checked=${r?K:String(a)}
      aria-label=${l}
      aria-busy=${String(!!i)}
      title=${l}
      ?disabled=${r||!!i}
      @click=${t=>this.toggle(e,t.currentTarget)}
    >
      ${Ft({name:this.shortLabel(e),icon:"printer"===e?"mdi:power":"light"===e?"mdi:lightbulb-outline":"mdi:air-filter",on:a,state:i?"Updating…":"printer"===e&&a?this.powerReading:void 0,pending:!!i,unavailable:r})}
    </button><span class="family-visually-hidden" aria-live="polite">${n}: ${o}${i?", updating":""}</span></div>`}render(){if(!br.some(e=>this.entityId(e)))return K;const e=["printing","preparing","paused"].includes(this.printerStatus||"");return W`
      <div class="family-tile-grid">${br.map(e=>this.renderControl(e))}</div>
      <div class="errors">${br.map(e=>this.errors[e]?ct({message:this.errors[e],tone:"error",action:{label:"Dismiss",onClick:()=>{this.errors={...this.errors,[e]:void 0}}}}):K)}</div>
      ${Je(this.flow,{title:"Turn off printer?",footerLayout:"equal",ariaDescribedBy:"power-off-description",content:W`<p id="power-off-description">This cuts power to the printer.${e?" A job is in progress or paused and will be interrupted.":" Make sure printing and cooling have finished."}</p>
          ${"unavailable"===this.switchState("printer")?W`<p>Printer power is unavailable. Wait for it to reconnect.</p>`:K}`,footer:W`${st({label:"Cancel",onClick:this.flow.close,initialFocus:!0})}
          ${st({label:"Turn off printer",icon:"mdi:power",emphasis:"destructive",disabled:"on"!==this.switchState("printer")||!!this.pending.printer,onClick:this.confirmPowerOff})}`})}
    `}};xr.styles=[xe,ht,$e,St,Dt,s`
    :host { display: block; color: var(--primary-text-color); }
    :host([hidden]), :host(:not([configured])) { display: none; }
    .errors { display: grid; gap: 8px; }
    .errors:not(:empty) { margin-top: 8px; }
    .family-notice { margin: 0; }
    .family-dialog-body p { margin: 0; font-size: 14px; line-height: 1.5; }
    .family-dialog-body p + p { margin-top: 12px; }
  `],e([fe({attribute:!1})],xr.prototype,"hass",void 0),e([fe({attribute:!1})],xr.prototype,"printerPowerEntity",void 0),e([fe({attribute:!1})],xr.prototype,"airPurifierEntity",void 0),e([fe({attribute:!1})],xr.prototype,"lightEntity",void 0),e([fe({attribute:!1})],xr.prototype,"powerReading",void 0),e([fe({attribute:!1})],xr.prototype,"printerStatus",void 0),e([fe({type:Boolean,reflect:!0})],xr.prototype,"configured",void 0),e([ge()],xr.prototype,"pending",void 0),e([ge()],xr.prototype,"errors",void 0),xr=e([pe("printer-accessory-controls")],xr);const wr="bambu_control",$r=new Map;const kr=e=>"string"==typeof e?e.trim():"",_r=e=>{const t="number"==typeof e?e:"string"==typeof e&&e?Number(e):NaN;return Number.isFinite(t)?t:null},zr=e=>!!e&&"unavailable"!==e.state&&"unknown"!==e.state;function Sr(e){const t=zr(e)?e.attributes:{};return{state:zr(e)?e.state:"idle",id:kr(t.start_id),path:kr(t.path),plate:_r(t.plate),title:kr(t.title),taskName:kr(t.task_name),progress:_r(t.progress),code:kr(t.code),message:kr(t.message),changedAt:Date.parse(kr(t.changed_at))||null}}function Cr(e){if(!zr(e)||"none"===e.state)return null;const{actions:t}=e.attributes;return{code:e.state,message:kr(e.attributes.message),answers:(Array.isArray(t)?t:[]).filter(e=>e?.action in Fr).map(e=>({action:e.action,atPrinter:!1!==e.at_printer}))}}function Tr(e,t,i){if(!t?.entities||!i)return null;const r=function({entities:e},t){const i=$r.get(t);if(i&&i.entities===e)return i.ids;const r={};for(const[i,n]of Object.entries(e??{}))n.platform===wr&&n.device_id===t&&n.translation_key&&(r[n.translation_key]=i);return $r.set(t,{entities:e,ids:r}),r}(t,i),n=r.control?e[r.control]:void 0;if(!n)return null;const{attributes:a}=n,o=a.limits??{};return{deviceId:i,state:zr(n)?n.state:"unavailable",supports:Array.isArray(a.supports)?a.supports.map(String):[],limits:{nozzle:o.nozzle??0,bed:o.bed??0,chamber:o.chamber??0},nozzles:a.nozzles??{},start:Sr(e[r.print_start??""]),error:Cr(e[r.printer_error??""]),blocked:Array.isArray(a.blocked)?a.blocked.map(String):[]}}const Mr=(e,t)=>!!e?.helper?.supports.includes(t),Ar=(e,t)=>"ready"===e?.helper?.state&&Mr(e,t),Er={starting:"Bambu Control is still starting. Wait a moment.",offline:"The printer is offline.",signing_required:"Turn on Developer LAN mode on the printer.",untested_version:"Bambu Control does not know this version of the Bambu Lab integration yet, so it sends nothing. Update Bambu Control.",unavailable_integration:"The Bambu Lab integration is not running in Home Assistant.",unavailable:"Bambu Control is not running in Home Assistant."};function Pr(e){return"ready"===e.state?null:Er[e.state]??"Bambu Control is not ready."}async function Lr(e,t){try{if(!e.callWS)throw new Error(Er.unavailable);return await e.callWS(t)}catch(e){if("unknown_command"===e?.code)throw new Error(Er.unavailable);throw new Error(vr(e))}}function Nr(e,t){const{feature:i,service:r,data:n,allowed:a,...o}=t,s=e.helper?.deviceId;return s&&Mr(e,i)?{timeoutMs:6e4,...o,domain:wr,service:r,data:{device_id:s,...n},allowed:e=>e.helper?.deviceId===s&&Ar(e,i)&&(a?.(e)??!0)}:null}const Fr={resume:"Resume",ignore:"Ignore and continue",retry:"Try again",done:"Filament came out",dismiss:"Clear message"},Rr={ignore:"The print goes on although this is not solved.",resume:"The print goes on from where it stopped.",retry:"The printer tries the failed step again. It can move and heat up."};function jr(e,{action:t,atPrinter:i}){const r=e.message||`The printer reports error ${e.code}.`;if(i)return{title:"Has someone checked the printer?",body:`${r} Answer only when someone has looked at the printer and it is safe to go on.`};const n=Rr[t];return n?{title:`${Fr[t]}?`,body:`${r} ${n}`}:null}const Ir=e=>"checking"===e?.state||"uploading"===e?.state||"starting"===e?.state,Dr=e=>"checking"===e?.state||"uploading"===e?.state;const Ur=36e5,Or=new Set(["unavailable","unknown","none","null",""]);function qr(e){return null==e||Or.has(String(e).trim().toLowerCase())}function Hr(e){if("string"!=typeof e||!e.trim())return null;const t=Date.parse(e);return Number.isFinite(t)?t:null}function Br(e){if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e)return null;const t=e.trim();if(!t||Or.has(t.toLowerCase()))return null;const i=Number(t);return Number.isFinite(i)?i:null}function Wr(e){return e?Br(e.state):null}function Gr(e){return!!e&&!qr(e.state)}function Vr(e){return String(e?.attributes.unit_of_measurement??"")}function Kr(e,t){const i=Br(e);if(null===i)return null;const r=t.toLowerCase();return"kw"===r||r.includes("kilowatt")?1e3*i:"mw"===r||r.includes("milliwatt")?i/1e3:i}function Zr(e,t){const i=Br(e);if(null===i)return null;const r=t.toLowerCase();return"wh"===r||r.includes("watt-hour")||r.includes("watt hour")?i/1e3:"mwh"===r||r.includes("megawatt")?1e3*i:i}function Yr(e,t){const i=Br(e);if(null===i)return null;const r=t.toLowerCase();return r.includes("/mwh")||r.includes("per mwh")?i/1e3:r.includes("c/kwh")||r.includes("cent/kwh")||r.includes("¢/kwh")?i/100:i}function Jr(e,t){const i=Br(e);return null===i?null:"ma"===t.toLowerCase()?i/1e3:i}function Qr(e){return e?Kr(e.state,Vr(e)):null}function Xr(e){return e?Yr(e.state,Vr(e)):null}function en(e){return e?Jr(e.state,Vr(e)):null}const tn={running:"printing",printing:"printing",print:"printing",prepare:"preparing",preparing:"preparing",slicing:"preparing",init:"preparing",initializing:"preparing",pause:"paused",paused:"paused",finish:"finished",finished:"finished",completed:"finished",complete:"finished",success:"finished",failed:"failed",failure:"failed",error:"failed",idle:"idle",ready:"idle",standby:"idle",offline:"offline",disconnected:"offline",unavailable:"unavailable",unknown:"unknown"};function rn(e){const t=String(e??"").trim().toLowerCase();return tn[t]??"unknown"}function nn(e){return"printing"===e||"preparing"===e||"paused"===e}function an(e){return"idle"===e||"finished"===e||"failed"===e}function on(e){const t=rn(e?.printer.state);return"off"===e?.online?.state&&"unavailable"!==t?"offline":t}function sn(e){return"printing"===e||"preparing"===e}const ln=e=>!!e&&/auto_cali_for_user/i.test(e);function cn(e){const t=[e.printer,e.progress,e.nozzle,e.bed,e.chamber,e.power].map(e=>Hr(e?.last_updated)).filter(e=>null!==e);return t.length?Math.max(...t):null}function dn(e){switch(e){case"printing":return"Printing";case"preparing":return"Preparing";case"paused":return"Paused";case"finished":return"Finished";case"failed":return"Stopped";case"idle":return"Idle";case"offline":return"Offline";case"unavailable":return"Unavailable";default:return"Unknown"}}function hn(e){if(!e||qr(e))return"—";const t=e.replace(/_/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):"—"}function pn(e){return e.length?1===e.length?`background-color:${e[0]}`:`background-image:linear-gradient(135deg,${e.join(",")})`:""}function mn(e){const t=fn(e);if(!t)return"";const[i,r,n]=[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),a=Math.max(i,r,n),o=Math.min(i,r,n),s=(a+o)/2,l=a-o;if(s<.17)return"black";if(s>.93)return"white";if(l<.1)return s>.8?"light gray":"gray";const c=60*(a===i?((r-n)/l+6)%6:a===r?(n-i)/l+2:(i-r)/l+4);return c<45&&s>.75?"beige":c<45&&s<.42&&c>=12?"brown":c<15||c>=345?"red":c<42?"orange":c<68?"yellow":c<170?"green":c<200?"turquoise":c<245?"blue":c<295?"purple":"pink"}function un(e){switch(e){case"printing":case"preparing":return"accent";case"paused":case"failed":return"warning";case"finished":return"success";default:return"neutral"}}function fn(e){const t="string"==typeof e?e.trim():"";if(!/^#[0-9a-f]{6,8}$/i.test(t))return"";const i=t.slice(0,7).toLowerCase();return"#000000"===i&&9===t.length&&t.endsWith("00")?"":i}function gn(e,t){const i=e.attributes||{},r="?"===e.state.trim()||"?"===String(i.name??"").trim(),n=!0===i.empty||qr(e.state)||r&&!1!==i.empty,a=r&&!n,o=function(e){const t=Array.isArray(e.cols)?e.cols.map(fn).filter(e=>!!e):[],i=fn(e.color);return i&&!t.includes(i)?[i]:t}(i),s=String(i.type||i.filament_id||"").trim();return{name:n?"Empty":a?"Unknown filament":String(i.name||e.state||"Filament"),type:"?"===s?"":s,color:fn(i.color)||o[0]||"",colors:o,empty:n,unknown:a,reported:!qr(e.state),loaded:"boolean"==typeof i.in_extruder?i.in_extruder:t,nozzleMin:xn(i.nozzle_temp_min),nozzleMax:xn(i.nozzle_temp_max),filamentId:String(i.filament_id??""),tagged:(l=i.tag_uid,"string"==typeof l&&/^[0-9a-f]+$/i.test(l)&&!/^0+$/.test(l))};var l}const yn={printer:null,aliases:new Map,keys:new Map};let vn;function bn(e,t){const i=e.attributes||{},r=Br(i.remain);return{...gn(e,t),id:e.entity_id,slot:Br(i.slot)??0,remain:null===r||r<0?null:Math.max(0,r),remainEnabled:!1!==i.remain_enabled,active:t,dryTemperature:xn(i.dry_temp),dryHours:xn(i.dry_time)}}function xn(e){const t=Br(e);return null!==t&&t>0?t:null}function wn(e,t,i){const r=t.printer_entity?e[t.printer_entity]:void 0;if(!r)return null;const n=function(e,t){if(t)return t.replace(/^(sensor|binary_sensor|camera|image|light)\./,"");const i=/^sensor\.(.+)_print_status$/.exec(e);if(i)return i[1];const r=e.split(".")[1]||"";return r?r.replace(/_(print_)?status$/,""):null}(t.printer_entity,t.entity_prefix);if(!n)return null;const a=function(e,t,i){const r=e?.entities,n=r?.[t]?.device_id;if(!r||!n)return yn;const a=e?.devices,o=`${t}|${i}`;if(vn?.entities===r&&vn.devices===a&&vn.key===o)return vn.family;const s={printer:n,aliases:new Map,keys:new Map},l=new RegExp(`^([a-z_]+)\\.(?:.+_)?${c=i,c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}_(.+)$`);var c;for(const[e,t]of Object.entries(r)){const i=t.device_id;if(!i||t.platform&&"bambu_lab"!==t.platform)continue;if(i!==n&&a?.[i]?.via_device_id!==n)continue;const r=e.slice(0,e.indexOf(".")),o=l.exec(e);if(o&&!s.aliases.has(`${r}.${o[2]}`)&&s.aliases.set(`${r}.${o[2]}`,e),t.translation_key){const n=`${i}|${r}|${t.translation_key}`;s.keys.set(n,s.keys.has(n)?null:e)}}return vn={entities:r,devices:a,key:o,family:s},s}(i,t.printer_entity,n),o=(t,i,r,o=a.printer)=>{const s=a.aliases.get(`${t}.${i}`),l=r&&o?a.keys.get(`${o}|${t}|${r}`):void 0;return e[`${t}.${n}_${i}`]??(s?e[s]:void 0)??(l?e[l]:void 0)??null},s=(t,i,r)=>(r?e[r]:void 0)??o(t,i),l=e=>{const t=`sensor.${n}_`;return e.startsWith(t)?e.slice(t.length):null},c=new Map;for(const[t,i]of a.aliases)t.startsWith("sensor.")&&e[i]&&c.set(t.slice(7),i);for(const t of Object.keys(e)){const e=l(t);e&&c.set(e,t)}const d=e=>i?.entities?.[e]?.device_id??null,h=e=>String(e&&i?.devices?.[e]?.model||""),p=s("sensor","active_tray"),m=Br(p?.attributes?.ams_index),u=Br(p?.attributes?.tray_index),f=/^ams_(\d+)_tray_(\d+)$/,g=new Map;for(const[t,i]of c){const r=f.exec(t);if(!r)continue;const n=Number(r[1]),a=Number(r[2]),o=!0===e[i].attributes?.active||null!==m&&n-1===m&&a-1===u,s=bn(e[i],o);s.slot=a;const l=g.get(n)??[];l.push(s),g.set(n,l)}const y=[...g.entries()].sort(([e],[t])=>e-t).map(([e,t])=>{const i=`ams_${e}`,r=t.map(e=>d(e.id)).find(e=>!!e)??null,n=(e,t,n)=>o(e,`${i}_${t}`,n,r),a=n("binary_sensor","drying","drying");return{index:e,label:`AMS ${e}`,deviceId:r,model:h(r),active:"on"===n("binary_sensor","active","active_ams")?.state||t.some(e=>e.active),drying:"on"===a?.state,dryingRemaining:ca(n("sensor","remaining_drying_time","remaining_drying_time")),dryingSensor:a,dryingBlocked:n("sensor","drying_blocked_by","drying_blocked"),dryingTemperature:n("sensor","drying_temperature","drying_temperature"),dryingDuration:n("sensor","drying_duration","drying_duration"),dryingFilament:n("sensor","drying_filament","drying_filament"),status:n("sensor","status","ams_status"),connectedNozzle:n("sensor","connected_nozzle","connected_nozzle"),temperature:n("sensor","temperature","ams_temp"),humidity:n("sensor","humidity","humidity"),trays:t.sort((e,t)=>e.slot-t.slot)}}),v=/^externalspool(\d*)_external_spool$/,b=[];for(const[t,i]of[...c].sort(([e],[t])=>e.localeCompare(t))){const r=v.exec(t);if(!r)continue;const n=e[i],a=n.attributes||{},s=r[1]?Number(r[1]):1,l=!0===a.active||"on"===o("binary_sensor",`externalspool${s>1?s:""}_active`)?.state;b.push({...gn(n,l),id:i,index:s,label:s>1?`External spool ${s}`:"External spool",nozzle:null,remain:Br(a.remain),remainEnabled:!1!==a.remain_enabled,active:l,deviceId:d(i)})}if(b.length>1||b.some(e=>e.index>1)||/^(H2C|H2D|X2D)/i.test(h(a.printer))||!!o("sensor","active_nozzle","active_nozzle")||["left","right"].some(e=>!!s("sensor",`${e}_nozzle_temperature`)||!!o("binary_sensor",`${e}_extruder_filament`,`${e}_extruder_filament_state`))||y.some(e=>!!e.connectedNozzle))for(const e of b)e.nozzle=1===e.index?"left":"right",e.label=1===e.index?"Left external spool":"Right external spool";const x=(e,t,i)=>{const r=o(e,t,i);if(!r||!a.printer)return r;const n=d(r.entity_id);return n&&n!==a.printer?null:r},w=(t,r)=>r.flatMap(([n,o,s])=>{let l=x(t,n,o);const c=l&&i?.entities?.[l.entity_id]?.translation_key;if(c&&c!==o&&r.some(([,e])=>e===c)){const i=a.keys.get(`${a.printer}|${t}|${o}`);l=i&&e[i]||null}return l?[{key:o,label:s,entity:l}]:[]}),$={pause:x("button","pause","pause"),resume:x("button","resume","resume"),stop:x("button","stop","stop"),retryFilament:x("button","retry_loading_filament","retry_load_filament"),doneFilament:x("button","filament_loaded","done_load_filament"),refresh:x("button","force_refresh","refresh"),beep:x("button","buzzer_beeping","buzzer_beeping"),silence:x("button","buzzer_silence","buzzer_silence"),alarm:x("button","buzzer_fire_alarm","buzzer_fire_alarm"),nozzleTarget:x("number","nozzle_target_temperature","target_nozzle_temperature"),bedTarget:x("number","bed_target_temperature","target_bed_temperature"),chamberTarget:x("number","chamber_target_temperature","target_chamber_temperature"),snapshotInterval:x("number","print_snapshot_interval","print_snapshot_interval"),speed:x("select","printing_speed","printing_speed"),airduct:x("select","airduct_mode","airduct_mode"),liveView:x("select","live_view_camera","liveview_camera"),fans:w("fan",[["part_fan","part_fan","Part cooling"],["left_aux_fan","left_aux_fan","Left auxiliary"],["right_aux_fan","right_aux_fan","Right auxiliary"],["exhaust_fan","exhaust_fan","Exhaust"],["chamber_fan","chamber_fan","Chamber"]]),lights:w("light",[["chamber_light","chamber_light","Chamber light"],["camera_light","camera_light","Camera light"],["heatbed_light","heatbed_light","Heatbed light"]]),switches:w("switch",[["enable_camera","camera","Camera"],["image_sensor_camera","imagecamera","Image sensor camera"],["prompt_sound","prompt_sound","Prompt sound"]])},k=s("sensor","printer_name"),_=s("sensor","serial_number");return{prefix:n,deviceId:a.printer,model:h(a.printer),controls:$,helper:Tr(e,i,a.printer),printer:r,name:t.name?.trim()||Gr(k)&&String(k?.state).trim()||"3D printer",serial:Gr(_)?String(_?.state):null,task:s("sensor","task_name"),progress:s("sensor","print_progress"),stage:s("sensor","current_stage"),remaining:s("sensor","remaining_time"),start:s("sensor","start_time"),end:s("sensor","end_time"),currentLayer:s("sensor","current_layer"),totalLayers:s("sensor","total_layer_count"),printWeight:s("sensor","print_weight"),printLength:s("sensor","print_length"),bedType:s("sensor","print_bed_type"),speedProfile:s("sensor","speed_profile"),printType:s("sensor","print_type"),gcodeFile:s("sensor","gcode_file_downloaded"),printableObjects:s("sensor","printable_objects"),bed:s("sensor","bed_temperature"),bedTarget:s("sensor","bed_target_temperature"),chamber:s("sensor","chamber_temperature"),chamberTarget:s("sensor","chamber_target_temperature"),nozzle:s("sensor","nozzle_temperature"),nozzleTarget:s("sensor","nozzle_target_temperature"),leftNozzle:s("sensor","left_nozzle_temperature"),leftNozzleTarget:s("sensor","left_nozzle_target_temperature"),leftNozzleType:s("sensor","left_nozzle_type"),leftNozzleSize:s("sensor","left_nozzle_size"),rightNozzle:s("sensor","right_nozzle_temperature"),rightNozzleTarget:s("sensor","right_nozzle_target_temperature"),rightNozzleType:s("sensor","right_nozzle_type"),rightNozzleSize:s("sensor","right_nozzle_size"),nozzleSize:s("sensor","nozzle_size"),coolingFan:o("sensor","cooling_fan_speed","part_fan_speed"),auxFan:o("sensor","aux_fan_speed","left_aux_fan_speed"),chamberFan:o("sensor","chamber_fan_speed","exhaust_fan_speed"),heatbreakFan:s("sensor","heatbreak_fan_speed"),hms:s("binary_sensor","hms_errors"),printError:s("binary_sensor","print_error"),online:s("binary_sensor","online"),door:o("binary_sensor","enclosure_door","door_open"),filament:o("binary_sensor","extruder_filament_state","extruder_filament_state"),camera:s("camera","camera",t.camera_entity),coverImage:s("image","cover_image"),chamberLight:s("light","chamber_light"),heatbedLight:s("light","heatbed_light"),wifi:s("sensor","wi_fi_signal"),ip:s("sensor","ip_address"),mqttMode:s("sensor","mqtt_connection_mode"),sdCard:s("sensor","sd_card_status"),toolModule:s("sensor","tool_module"),firmware:o("binary_sensor","firmware_update","firmware_update"),lanMode:s("binary_sensor","developer_lan_mode"),activeTray:p,totalUsage:s("sensor","total_usage"),hybridBlocked:o("binary_sensor","hybrid_mqtt_blocks_control","hybrid_mode_blocks_control"),activeNozzle:o("sensor","active_nozzle","active_nozzle"),filamentChange:o("sensor","filament_change_status","filament_change_status"),skippedObjects:o("sensor","skipped_objects","skipped_objects"),elapsed:o("sensor","print_elapsed_time","print_elapsed_time"),topCover:o("binary_sensor","top_cover","top_cover_open"),leftFilament:o("binary_sensor","left_extruder_filament","left_extruder_filament_state"),rightFilament:o("binary_sensor","right_extruder_filament","right_extruder_filament_state"),leftTray:o("sensor","left_extruder_tray","left_extruder_tray"),rightTray:o("sensor","right_extruder_tray","right_extruder_tray"),storageFree:o("sensor","external_storage_free","external_storage_free"),storageTotal:o("sensor","external_storage_total","external_storage_total"),storageUsed:o("sensor","external_storage_used","external_storage_used"),lastTimelapse:o("sensor","last_timelapse","last_timelapse"),printSnapshot:o("image","print_snapshot","print_snapshot"),laserMaterial:o("sensor","laser_cutter_material","processing_material"),laserCheckIn:o("sensor","laser_check_in_remaining","check_in_remaining"),ams:y,external:b,power:t.power_entity?e[t.power_entity]??null:null,energy:t.energy_entity?e[t.energy_entity]??null:null,current:t.current_entity?e[t.current_entity]??null:null,voltage:t.voltage_entity?e[t.voltage_entity]??null:null,price:t.price_entity?e[t.price_entity]??null:null}}const $n={fatal:0,serious:1,common:3,info:4},kn=e=>$n[e.severity]??2;function _n(e){return"fatal"===e?"error":"common"===e||"info"===e?"neutral":"warning"}const zn=e=>String(e??"").replace(/\s+/g," ").trim();function Sn(e){if(!e||"on"!==e.state)return[];const t=e.attributes||{},i=Math.max(0,Br(t.Count)??0),r=[];for(let e=1;e<=i;e++){const i=zn(t[`${e}-Error`]);if(!i)continue;const n=zn(t[`${e}-Wiki`]);r.push({code:zn(t[`${e}-Code`]),message:i,severity:zn(t[`${e}-Severity`]).toLowerCase(),url:n.startsWith("https://wiki.bambulab.com/")?n:null})}return r.sort((e,t)=>kn(e)-kn(t))}const Cn=["0300_400C","0500_400E"],Tn=["07FF_8007","07FE_8007"],Mn=["0300_8044","0300_C056","0500_C059"],An="Go to the printer and look at it.";function En(e){if("on"!==e?.state)return null;const t=zn(e.attributes?.code);return{code:t,message:zn(e.attributes?.error),cancelled:Cn.includes(t),question:Tn.includes(t)}}function Pn(e){const t=En(e.printError),i=e.helper?.error;return i?{code:i.code,message:zn(i.message)||t?.message||"",cancelled:Cn.includes(i.code),question:Tn.includes(i.code),answers:i.answers}:t}const Ln=e=>[e.helper?.error,En(e.printError)].some(e=>!!e&&Mn.includes(e.code));function Nn(e,t=!1){const i=[],r=on(e),n=ln(e.task?.state)?"Calibration":"Print",a=Pn(e),o=!a||a.cancelled||t&&a.question?null:a,s=o?.message.toLowerCase(),l=Sn(e.hms).filter(e=>"neutral"!==_n(e.severity)&&e.message.toLowerCase()!==s);if(o)i.push({title:"paused"===r?`${n} paused`:"failed"!==r||Ln(e)?"Printer error":`${n} failed`,message:Ln(e)?`${o.message||"The printer reports a fire."} ${An}`:o.message||`The printer reports ${o.answers?`error ${o.code}`:"a print error"}. Check the printer display or Bambu Handy.`,tone:"error",details:!0,...o.answers?.length?{error:{code:o.code,message:o.message,answers:o.answers}}:{}});else if("paused"===r&&!t){const t=function(e,t,i){const r=e.stage?.state??"";return"paused_user"===r?{title:t,message:"Paused on the printer, in an app or from Home Assistant.",tone:"neutral"}:"paused_user_gcode"===r?{title:t,message:"Paused by the print file.",tone:"neutral"}:r.startsWith("paused_")?{title:t,message:`${hn(r.slice(7))}.`,tone:"warning"}:i?null:{title:t,message:"The printer gave no reason. If you did not pause it, check its display.",tone:"neutral"}}(e,`${n} paused`,l.length>0);t&&i.push(t)}if(l.length){const e=l.length>1?` (+${l.length-1} more HMS message${l.length>2?"s":""})`:"";i.push({message:`HMS · ${l[0].message}${e}`,tone:_n(l[0].severity),details:!0})}const c=e.sdCard?.state;return"offline"===r||"unavailable"===r||"missing"!==c&&"abnormal"!==c||i.push({message:"missing"===c?"The printer does not see its storage.":"The printer reports a problem with its storage.",tone:"warning"}),i}function Fn(e,t,i){const r=[`filter_entity_id=${encodeURIComponent(e.join(","))}`,`end_time=${encodeURIComponent(new Date(i).toISOString())}`,"minimal_response","no_attributes"];return`history/period/${encodeURIComponent(new Date(t).toISOString())}?${r.join("&")}`}function Rn(e,t){const i=new Map;return Array.isArray(e)?(e.forEach((e,r)=>{if(!Array.isArray(e)||0===e.length)return;const n=e[0],a="string"==typeof n?.entity_id&&n.entity_id||t[r];if(!a)return;const o=e.filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.state&&"string"==typeof e.last_changed);o.length&&i.set(a,o)}),i):i}function jn(e){if(!e?.length)return[];const t=[];for(const i of e){const e=Date.parse(i.last_changed);Number.isFinite(e)&&t.push({t:e,state:i.state})}return t.sort((e,t)=>e.t-t.t),t.filter((e,i)=>i===t.length-1||e.t!==t[i+1].t)}function In(e,t=e=>Br(e)){if(!e?.length)return[];const i=[];for(const r of e){const e=Date.parse(r.last_changed);Number.isFinite(e)&&i.push({t:e,v:qr(r.state)?null:t(r.state)})}return i.sort((e,t)=>e.t-t.t),i.filter((e,t)=>t===i.length-1||e.t!==i[t+1].t)}function Dn(e,{start:t,end:i}){let r,n=-1/0;for(const a of e){if(a.t>Math.min(t+6e5,i))continue;const e=a.state.trim();e&&!qr(e)&&"?"!==e&&"0"!==e&&(a.t>=n&&(r=e,n=a.t))}return r}function Un(e){return e.pricedEnergy=Math.max(0,e.energy-e.unpricedEnergy),e.averagePrice=e.pricedEnergy>1e-7?e.cost/e.pricedEnergy:null,e.complete=!e.gaps&&e.unpricedEnergy<1e-7,e}function On(e,t){let i=0,r=null;return(n,a,o)=>{let s=n;for(;i<t.length&&t[i].t<=s;)r=t[i++].v;for(;s<a;){const n=Math.min(a,t[i]?.t??a),l=o*(n-s);for(e.energy+=l,null!==r&&Number.isFinite(r)?e.cost+=l*r:e.unpricedEnergy+=l,s=n;i<t.length&&t[i].t<=s;)r=t[i++].v}}}function qn(e,t,i,r){return t.length?function(e,t,i){const r={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:n}=e,a=Math.max(n,e.end);if(!(a>n))return Un(r);const o=On(r,i);let s=0;for(let e=0;e<t.length;e++){const i=t[e];if(i.t>=a)break;const r=Math.max(n,i.t),l=Math.min(a,t[e+1]?.t??a);if(l<=r)continue;if(null===i.v||!Number.isFinite(i.v)||i.v<0)continue;const c=i.v>2?Math.min(l,i.t+Ur):l;c<=r||(o(r,c,i.v/36e5/1e3),s+=c-r)}return r.gaps=s<a-n,Un(r)}(e,t,r):function(e,t,i){const r={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:n}=e,a=Math.max(n,e.end);if(!(a>n))return Un(r);const o=On(r,i);let s=0;for(let e=1;e<t.length;e++){const i=t[e-1],r=t[e];if(i.t>=a)break;const l=Math.max(n,i.t),c=Math.min(a,r.t),d=r.t-i.t;c<=l||d<=0||null===i.v||null===r.v||!Number.isFinite(i.v)||!Number.isFinite(r.v)||i.v<0||r.v<i.v||d>216e5||(o(l,c,(r.v-i.v)/d),s+=c-l)}return r.gaps=s<a-n,Un(r)}(e,i,r)}function Hn(e,t,i,r,n=12e4){const a={...e};if(e.lastAt>0){const i=t-e.lastAt;if(i>0&&i<=n&&null!==e.lastPower&&Number.isFinite(e.lastPower)&&e.lastPower>=0){const t=e.lastPower*i/36e5/1e3;a.energy+=t,null!==e.lastPrice&&Number.isFinite(e.lastPrice)?a.cost+=t*e.lastPrice:a.unpricedEnergy+=t}else i>0&&(a.gaps=!0)}return a.lastAt=t,a.lastPower=i,a.lastPrice=r,a}function Bn(e){return Un({energy:e.energy,cost:e.cost,pricedEnergy:0,unpricedEnergy:e.unpricedEnergy,averagePrice:null,gaps:e.gaps,complete:!1})}function Wn(e,t){const i="none"===e.numberFormat?{...t,useGrouping:!1}:t;try{return new Intl.NumberFormat(function(e){switch(e.numberFormat){case"comma_decimal":return["en-US","en"];case"decimal_comma":return["de","es","it"];case"space_comma":return["fr","sv","cs"];case"quote_decimal":return"de-CH";case"none":return"en-US";case"system":return;default:return e.locale||void 0}}(e),i)}catch{return new Intl.NumberFormat(void 0,i)}}function Gn(e,t={}){if(null==e||!Number.isFinite(e))return"—";if(!t.currency)return Wn(t,{minimumFractionDigits:2,maximumFractionDigits:2}).format(e);const i=Wn(t,{style:"currency",currency:t.currency,minimumFractionDigits:2,maximumFractionDigits:2});return e>0&&e<.005?`<${i.format(.01)}`:i.format(e)}function Vn(e,t={}){if(null==e||!Number.isFinite(e))return"—";const i=Math.abs(e)<1?3:2;return Wn(t,{minimumFractionDigits:i,maximumFractionDigits:i}).format(e)}function Kn(e,t=1,i={}){return null!=e&&Number.isFinite(e)?Wn(i,{minimumFractionDigits:0,maximumFractionDigits:t}).format(e):"—"}function Zn(e,t={}){return null!=e&&Number.isFinite(e)?e>0&&e<.01?`<${Kn(.01,2,t)} kWh`:`${Kn(e,2,t)} kWh`:"—"}function Yn(e,t={}){return null!=e&&Number.isFinite(e)?Math.abs(e)>=1e4?`${Kn(e/1e3,1,t)} kW`:`${Kn(e,0,t)} W`:"—"}function Jn(e,t={}){return null!=e&&Number.isFinite(e)?`${Kn(e,2,t)} A`:"—"}function Qn(e,t={}){return null!=e&&Number.isFinite(e)?`${Kn(e,0,t)} V`:"—"}function Xn(e,t={}){return null!=e&&Number.isFinite(e)?`${Kn(e,1,t)} °C`:"—"}function ea(e,t={}){return null!=e&&Number.isFinite(e)?`${Kn(e,0,t)}%`:"—"}function ta(e,t=!0){if(null==e||!Number.isFinite(e)||e<0)return"—";const i=Math.round(e/6e4),r=Math.floor(i/1440),n=Math.floor(i%1440/60),a=i%60,o=[];return r&&o.push(`${r} d`),n&&o.push(`${n} h`),(a||!r&&!n)&&o.push(`${a} min`),t?o.slice(0,2).join(" "):o.join(" ")}function ia(e){if(null==e||!Number.isFinite(e)||e<=0)return"—";const t=Math.round(e/6e4);if(t<1)return"<1 min";if(t<60)return`${t} min`;const i=Math.floor(t/60),r=t%60;return r?`${i} h ${r} min`:`${i} h`}function ra(e,t=Date.now()){if(null==e||!Number.isFinite(e))return"—";const i=Math.max(0,t-e);return i<45e3?"just now":i<36e5?`${Math.round(i/6e4)} min ago`:i<864e5?`${Math.round(i/36e5)} h ago`:`${Math.round(i/864e5)} d ago`}function na(e){if("12"===e.timeFormat)return"h12";if("24"===e.timeFormat)return"h23";try{const t="system"===e.timeFormat?void 0:e.locale,i=new Intl.DateTimeFormat(t,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===i||"h12"===i?"h12":"h23"}catch{return}}function aa(e,t,i){if(!Number.isFinite(e))return"—";const r={...i,timeZone:t.timeZone,...i.hour?{hourCycle:na(t)}:{}};try{return new Intl.DateTimeFormat(t.locale||void 0,r).format(new Date(e))}catch{try{return new Intl.DateTimeFormat(void 0,r).format(new Date(e))}catch{return new Intl.DateTimeFormat(void 0,i).format(new Date(e))}}}function oa(e,t={}){return null==e?"—":aa(e,t,{hour:"2-digit",minute:"2-digit"})}function sa(e,t={}){return null==e?"—":aa(e,t,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function la(e){const t=Wr(e);if(null===t||t<0)return null;const i=Vr(e).toLowerCase();return i.includes("min")?6e4*t:i.includes("s")&&!i.includes("h")?1e3*t:36e5*t}function ca(e){const t=la(e);return null===t?null:t/6e4}function da(e,t){try{const i=new Intl.DateTimeFormat("en-US",{timeZone:t.timeZone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(e)),r=e=>Number(i.find(t=>t.type===e)?.value),n=Date.UTC(r("year"),r("month")-1,r("day"));return Number.isFinite(n)?Math.round(n/864e5):null}catch{return null}}function ha(e,t=Date.now(),i={}){if(null==e||!Number.isFinite(e))return"";const r=oa(e,i),n=da(e,i),a=da(t,i),o=null===n||null===a?null:n-a;return null===o?`Ready ${sa(e,i)}`:o<=0?`Ready at ${r}`:1===o?`Ready tomorrow at ${r}`:o<7?`Ready ${aa(e,i,{weekday:"short"})} at ${r}`:`Ready ${sa(e,i)}`}function pa(e,t=Date.now(),i={}){const r=da(e,i),n=da(t,i),a=null===r||null===n?null:n-r;return 0===a?`at ${oa(e,i)}`:1===a?"yesterday":`on ${aa(e,i,null!==a&&a<7?{weekday:"long"}:{month:"short",day:"numeric"})}`}function ma(e){if(!e||"object"!=typeof e)throw new Error("This card needs a configuration object.");if(void 0!==e.printer_entity&&"string"!=typeof e.printer_entity)throw new Error("printer_entity must be an entity id.");for(const t of["entity_prefix","name","power_entity","energy_entity","current_entity","voltage_entity","price_entity","camera_entity","printer_power_entity","air_purifier_entity","currency"])if(void 0!==e[t]&&"string"!=typeof e[t])throw new Error(`${t} must be a string.`);if(e.currency&&!/^[A-Za-z]{3}$/.test(e.currency))throw new Error("currency must be a three-letter ISO 4217 code.");for(const t of["printer_power_entity","air_purifier_entity"]){const i=e[t]?.trim();if(i&&!/^switch\.[a-z0-9_]+$/.test(i))throw new Error(`${t} must be a switch entity id.`)}if(e.printer_power_entity?.trim()&&e.printer_power_entity.trim()===e.air_purifier_entity?.trim())throw new Error("Printer power and air purifier must use different switch entities.");return{...e,printer_entity:e.printer_entity?.trim()||"",history_days:ua(e.history_days),show_camera:!1!==e.show_camera,show_ams:!1!==e.show_ams,show_controls:!1!==e.show_controls,printer_power_entity:e.printer_power_entity?.trim()||void 0,air_purifier_entity:e.air_purifier_entity?.trim()||void 0}}function ua(e){const t=Br(e);return null===t?7:Math.max(1,Math.min(30,Math.round(t)))}function fa(e,t){const i=new WeakMap;Object.defineProperty(e,t,{get(){return i.get(this)},set(e){Object.is(i.get(this),e)||(i.set(this,e),this.host.requestUpdate())}})}class ga{constructor(e,t){this.host=e,this.context=t,this.ready=!1,this.live=!0,this.fullscreen=!1,this.loadError=!1,this.expanding=!1,this.expansion=0,this.nativeFullscreen=!1,this.loadStarted=!1,this.loadKey="",this.generation=0,this.retry=()=>{this.loadStarted=!1,this.ensure()},this.onFullscreenChange=()=>{const e=this.host.shadowRoot?.querySelector(".camera-frame"),t=Gt(document);t.isFullscreen||(this.nativeFullscreen=!1);const i=this.fallback.active||this.nativeFullscreen||!!e&&Bt(t,e);i!==this.fullscreen&&this.zoom.reset(),this.fullscreen=i},e.addController(this),this.zoom=new qt(e,{enabled:()=>this.fullscreen}),this.fallback=new Xt(e,{onChange:e=>{this.fullscreen=e,this.zoom.reset()}})}hostConnected(){document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange)}hostDisconnected(){document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),this.close(),this.fullscreen=!1,this.generation++,this.loadStarted=!1}reset(){this.restart(),this.loadError=!1,this.live=!0}restart(){this.close(),this.generation++,this.loadStarted=!1,this.ready=!1}get usesWebRtc(){const e=this.context.printer()?.camera?.attributes?.frontend_stream_type;return"string"==typeof e&&"web_rtc"===e.toLowerCase()}async ensure(){const e=this.context.printer()?.camera;if(!this.context.config()?.show_camera||!e)return;const t=e.entity_id,i=this.usesWebRtc?"ha-web-rtc-player":"ha-camera-stream",r=`${t}:${i}`;if(this.loadStarted&&this.loadKey===r)return;this.loadKey!==r&&this.zoom.reset(),this.loadKey=r,this.loadStarted=!0,this.ready=!1;const n=++this.generation;this.loadError=!1;try{await function(e,t,i={}){if("undefined"==typeof window||"undefined"==typeof customElements)return Promise.reject(new Error("Home Assistant camera elements require a browser."));const r=customElements;if(r.get(t))return Promise.resolve();let n=Ht.get(r);n||(n=new Map,Ht.set(r,n));const a=n.get(t);if(a)return a;const o=i.timeoutMs,s="number"==typeof o&&Number.isFinite(o)&&o>0?Math.min(6e4,o):1e4;let l;const c=(async()=>{const i=window.loadCardHelpers;if(!i)throw new Error("Home Assistant camera helpers are not available yet.");const n=await i();await n.createCardElement({type:"picture-entity",entity:e,camera_view:"live"}),await r.whenDefined(t)})(),d=Promise.race([c,new Promise((e,t)=>{l=setTimeout(()=>t(new Error("Home Assistant camera elements did not load in time.")),s)})]).finally(()=>{void 0!==l&&clearTimeout(l),n?.get(t)===d&&n.delete(t)});return n.set(t,d),d}(t,i),n===this.generation&&this.host.isConnected&&(this.ready=!0)}catch{n===this.generation&&this.host.isConnected&&(this.loadError=!0)}}close(){this.expansion++,this.expanding=!1,this.fallback.close(!1),this.zoom.reset();const e=this.host.shadowRoot?.querySelector(".camera-frame"),t=Gt(document);(e&&Bt(t,e)||this.nativeFullscreen&&t.isFullscreen)&&t.exit().catch(()=>{}),this.nativeFullscreen=!1}async expand(e){if(this.expanding)return;if(this.fallback.active)return void this.fallback.close();const t=this.context.flow().generation,i=++this.expansion,r=this.host.shadowRoot?.querySelector(".camera-frame");if(!r)return;this.expanding=!0;const n=Gt(document);if(this.fullscreen&&n.isFullscreen)return await n.exit().catch(()=>{}),i===this.expansion&&(this.expanding=!1),void this.onFullscreenChange();const a=n.isFullscreen,o=await async function(e,t){if(!e.isEnabled)return!1;try{return e.isFullscreen?!!Bt(e,t)&&(await e.exit(),Wt(()=>!e.isFullscreen)):(await e.request(t),Wt(()=>Bt(e,t)))}catch{return!1}}(n,r);i===this.expansion&&(this.expanding=!1),this.host.isConnected&&i===this.expansion&&t===this.context.flow().generation?(!a&&n.isFullscreen&&(this.nativeFullscreen=!0),this.onFullscreenChange(),o||n.isFullscreen||this.context.flow().active||this.fallback.open(r,e)):Bt(n,r)&&await n.exit().catch(()=>{})}render(){const e=this.context.printer()?.camera;if(!e)return W``;const t="string"==typeof e.attributes?.entity_picture?e.attributes.entity_picture:"",i=this.usesWebRtc,r=this.live&&this.ready&&Gr(e),n=this.live&&!this.ready&&!this.loadError&&Gr(e),a=this.fullscreen,o=[this.loadError&&this.live?ei({icon:"mdi:reload",label:"Retry live stream",onClick:this.retry}):K,t||r?ei({icon:this.live?"mdi:image-outline":"mdi:video-outline",label:this.live?"Show snapshot":"Show live stream",onClick:()=>{this.live=!this.live,this.zoom.reset(),this.live&&this.loadError&&this.retry()}}):K,ei({icon:"mdi:fullscreen",activeIcon:"mdi:fullscreen-exit",active:a,label:a?"Exit fullscreen":"Enter fullscreen",disabled:this.expanding,onClick:e=>{this.expand(e.currentTarget)}})];return W`<section
      class="camera-tile family-surface"
      aria-label="Printer camera"
    >
      <div class="camera-frame ${a?"family-media-fullscreen":""}">
        <div class="camera-viewport"
          @touchstart=${this.zoom.touchStart}
          @touchmove=${this.zoom.touchMove}
          @touchend=${this.zoom.touchEnd}
          @touchcancel=${this.zoom.touchEnd}
          @click=${{handleEvent:e=>this.zoom.consumeClick(e),capture:!0}}
        >
          <div class="camera-media" style=${`transform:${this.zoom.transform}`}>
            ${r?i?W`<ha-web-rtc-player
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
          ${r||t?K:function(e,t={}){return W`<div class="family-media-message ${t.className||""}" role=${t.role||"status"}>
    ${t.icon?W`<ha-icon .icon=${t.icon} aria-hidden="true"></ha-icon>`:K}<span>${e}</span>
  </div>`}(n?"Loading camera…":"Camera unavailable",{icon:n?"mdi:camera-outline":"mdi:camera-off-outline"})}
        </div>
        ${function(e,t={}){return W`<div
    class="family-media-controls ${t.className||""}"
    role="toolbar"
    aria-label=${t.label||"Camera controls"}
  >
    ${e}
  </div>`}(o)}
        ${a?function(e){return e.scale>1?W`<button
    type="button"
    class="family-media-zoom-reset"
    aria-label="Reset zoom"
    data-media-control
    @click=${e.onClick}
  >
    ${Lt(e.hass,e.scale,{digits:1})}×
    <ha-icon .icon=${"mdi:magnify-minus-outline"} aria-hidden="true"></ha-icon>
  </button>`:K}({hass:this.context.hass(),scale:this.zoom.state.scale,onClick:()=>this.zoom.reset()}):K}
      </div>
    </section>`}}e([fa],ga.prototype,"ready",void 0),e([fa],ga.prototype,"live",void 0),e([fa],ga.prototype,"fullscreen",void 0),e([fa],ga.prototype,"loadError",void 0),e([fa],ga.prototype,"expanding",void 0);class ya{constructor(e,t){this.host=e,this.source=t,this.requests=new Map,this.outcomes=new Map,this.unconfirmed=new Map,this.outcomeTimers=new Map,this.dismiss=e=>{clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.unconfirmed.delete(e),this.outcomes.delete(e)&&this.host.requestUpdate()},e.addController(this)}hostDisconnected(){this.reset()}reset(){for(const e of this.requests.values())clearTimeout(e.timer);for(const e of this.outcomeTimers.values())clearTimeout(e);this.requests.clear(),this.outcomes.clear(),this.unconfirmed.clear(),this.outcomeTimers.clear()}pending(e){return e.includes(".")?this.requests.has(e):[...this.requests.keys()].some(t=>t.startsWith(`${e}.`))}sectionOutcomes(e){return[...this.outcomes].filter(([t])=>t.startsWith(`${e}.`))}settle(){const{printer:e}=this.source();if(e){for(const[t,i]of this.requests)i.acknowledged&&i.command.confirmed?.(e)&&this.finish(t,i);for(const[t,i]of this.unconfirmed)(i.confirmedLate??i.confirmed)?.(e)&&this.dismiss(t)}}async send(e){const{hass:t,printer:i}=this.source();if(!e||!t||!i||!this.host.isConnected||this.requests.has(e.id))return;if(this.dismiss(e.id),!e.allowed(i))return void this.report(e.id,{tone:"warning",message:`${e.label}: the printer's state changed, so nothing was sent.`});const r={command:e,acknowledged:!1};this.requests.set(e.id,r),this.host.requestUpdate(),r.timer=setTimeout(()=>{this.requests.get(e.id)===r&&(this.finish(e.id,r,{tone:"warning",message:`${e.label}: the printer has not confirmed this. Check the printer before trying again.${e.hint?` ${e.hint}`:""}`}),this.unconfirmed.set(e.id,e))},e.timeoutMs??2e4);try{const i=await t.callService(e.domain,e.service,e.data,void 0,!1,!!e.response);if(this.requests.get(e.id)!==r)return;const n=e.response?function(e){const t=e?.response;return!1===t?.Success?String(t.Error||"The printer refused the command."):null}(i):null;if(n)return void this.finish(e.id,r,{tone:"error",message:`${e.label}: ${n}`});if(r.acknowledged=!0,!e.confirmed)return void this.finish(e.id,r,{tone:"neutral",message:`${e.label}: sent to the printer.`});this.settle()}catch(t){if(this.requests.get(e.id)!==r)return;this.finish(e.id,r,{tone:"error",message:`${e.label}: ${vr(t)}`})}}finish(e,t,i){clearTimeout(t.timer),this.requests.delete(e),i&&this.report(e,i),this.host.requestUpdate()}report(e,t){clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.outcomes.set(e,t),"neutral"===t.tone&&this.outcomeTimers.set(e,setTimeout(()=>this.dismiss(e),6e3)),this.host.requestUpdate()}}function va(e){return"track_switch"===e.connectedNozzle?.state||!0===e.connectedNozzle?.attributes.track_switch}function ba(e){const t=e.connectedNozzle?.state;return va(e)||"left"!==t&&"right"!==t?null:t}function xa(e,t,i,r){const n="left"===t?e.leftTray:"right"===t?e.rightTray:null,a=Gr(n)?Br(n?.attributes.ams_index):null,o=Br(n?.attributes.tray_index),s=null===a?void 0:e.ams.find(e=>e.index===a+1);for(const e of s?[s]:i){const t=e.trays.find(e=>s?e.slot===(o??-1)+1:e.loaded);if(t)return{unit:e,tray:t}}const l=r.find(e=>e.loaded);return l?{spool:l}:t&&"none"!==n?.state?void 0:null}function wa(e){const t=e=>(Wr(e)??0)>0;if(!e.leftNozzle&&!e.rightNozzle){const{nozzle:i,nozzleTarget:r,ams:n,external:a}=e;return{nozzles:i||n.length||a.length?[{side:null,label:"Nozzle",temperature:i,target:r,heated:t(r),selected:!0,units:n,spools:a,loaded:xa(e,null,n,a)}]:[],units:[],spools:[]}}const i=["left","right"].map(i=>{const r=e.ams.filter(e=>ba(e)===i),n=e.external.filter(e=>e.nozzle===i),a="left"===i?e.leftNozzleTarget:e.rightNozzleTarget;return{side:i,label:"left"===i?"Left nozzle":"Right nozzle",temperature:"left"===i?e.leftNozzle:e.rightNozzle,target:a,heated:t(a),selected:e.activeNozzle?.state===i,units:r,spools:n,loaded:xa(e,i,r,n)}});return{nozzles:i,units:e.ams.filter(e=>null===ba(e)),spools:e.external.filter(e=>!e.nozzle)}}const $a=[1,10,50],ka=45;function _a(e){return!!e&&"unavailable"!==e.state}function za(e){const{controls:t}=e;if(!t.refresh&&!t.pause&&!t.stop)return"missing";const i=on(e);return"offline"===i||"unavailable"===i?"offline":"on"===e.hybridBlocked?.state?"blocked":t.refresh&&!_a(t.refresh)?"off"===e.lanMode?.state?"blocked":"offline":"ready"}const Sa=e=>"ready"===za(e);function Ca(e){const t=e.filamentChange?.state;return!qr(t)&&"idle"!==t&&"filament_loaded"!==t}const Ta=["changing_filament","heating_nozzle","cutting_filament","pulling_back_filament","pushing_new_filament","purging_old_filament","checking_position"],Ma=e=>Ta.includes(e.filamentChange?.state??"");function Aa(e){return nn(on(e))&&Sa(e)&&!(!e.controls.pause&&!e.controls.stop)}function Ea(e){return Sa(e)&&_a(e.controls.retryFilament)&&_a(e.controls.doneFilament)}function Pa(e){return!!e.deviceId&&an(on(e))&&La(e)}const La=e=>Sa(e)&&!Ln(e)&&!Ca(e)&&!Ea(e)&&!Ir(e.helper?.start);function Na(e){return Pa(e)&&(function(e){const t=Wr(e.nozzle);return null!==t&&/F$/.test(Vr(e.nozzle))?5*(t-32)/9:t}(e)??0)>=170}function Fa(e,t,i,r,n={}){const a=i(r);return a?{id:e,label:t,domain:"button",service:"press",data:{entity_id:a.entity_id},allowed:e=>Sa(e)&&_a(i(e))&&i(e)?.entity_id===a.entity_id&&(n.allowed?.(e)??!0),confirmed:n.confirmed,timeoutMs:n.timeoutMs}:null}function Ra(e,t){const i={pause:"Pause",resume:"Resume",stop:"Stop print"}[t],r=e.task?.state,n=e.start?.state;return Fa(`job.${t}`,i,e=>e.controls[t],e,{allowed:e=>{const i=on(e);return e.task?.state===r&&e.start?.state===n&&("pause"===t?"printing"===i||"preparing"===i:"resume"===t?"paused"===i&&!Ln(e):nn(i))},confirmed:e=>{const i=on(e);return an(i)||("pause"===t?"paused"===i:"resume"===t&&("printing"===i||"preparing"===i))},timeoutMs:45e3})}function ja(e){return{min:Br(e.attributes.min)??0,max:Br(e.attributes.max)??0}}const Ia=e=>/F$/.test(Vr(e??null));function Da(e,t){const i=Wr(e??null);return null!==i&&Math.abs(i-t)<(Ia(e)?1.01:.5)}function Ua(e,t,i,r,n){const a=n.controls[i];if(!a)return null;const{min:o,max:s}=ja(a);if(!Number.isFinite(r)||r<o||r>s)return null;const l="nozzleTarget"===i?n.activeNozzle?.state:void 0;return{id:e,label:t,domain:"number",service:"set_value",data:{entity_id:a.entity_id,value:r},allowed:e=>Sa(e)&&_a(e.controls[i])&&e.controls[i]?.entity_id===a.entity_id&&("snapshotInterval"===i||function(e,t){return null===t||t<=(Ia(e)?32:0)}(a,r)||!Ln(e))&&("nozzleTarget"!==i||e.activeNozzle?.state===l),confirmed:e=>Da(e.controls[i],r)&&("nozzleTarget"!==i||e.activeNozzle?.state===l)}}function Oa(e,t,i,r,n){const a=n.controls[i];return a&&qa(a).includes(r)?{id:e,label:t,domain:"select",service:"select_option",data:{entity_id:a.entity_id,option:r},allowed:e=>Sa(e)&&_a(e.controls[i])&&qa(e.controls[i]).includes(r),confirmed:e=>e.controls[i]?.state===r}:null}function qa(e){const t=e?.attributes.options;return Array.isArray(t)?t.filter(e=>"string"==typeof e):[]}function Ha(e){if(!Gr(e))return null;if("off"===e?.state)return 0;const t=Br(e?.attributes.percentage);return null===t?null:10*Math.round(t/10)}const Ba=(e,t)=>e.find(e=>e.key===t)?.entity??null;function Wa(e,t,i){const r=Gr(t.entity);return{id:`device.${t.key}`,label:t.label,domain:"lights"===e?"light":"switch",service:i?"turn_on":"turn_off",data:{entity_id:t.entity.entity_id},allowed:i=>_a(Ba(i.controls[e],t.key)),confirmed:r?r=>Ba(r.controls[e],t.key)?.state===(i?"on":"off"):void 0}}function Ga(e,t){return Fa(`machine.${t}`,{beep:"Beep",silence:"Silence",alarm:"Fire alarm sound",refresh:"Refresh printer data"}[t],e=>e.controls[t],e)}function Va(e,t){return Fa(`answer.${t}`,"retry"===t?"Retry loading":"Filament is out",e=>"retry"===t?e.controls.retryFilament:e.controls.doneFilament,e,{confirmed:e=>Sa(e)&&!Ea(e),timeoutMs:3e4})}function Ka(e,t){const i=e.helper?.error?.code;return i?Nr(e,{id:`error.${i}.${t.action}`,label:Fr[t.action],feature:"answer_error",service:"answer_error",data:{code:i,action:t.action,...t.atPrinter?{at_printer:!0}:{}},allowed:e=>e.helper?.error?.code===i&&e.helper.error.answers.some(e=>e.action===t.action)&&(!["resume","ignore"].includes(t.action)||"paused"===on(e)),confirmed:e=>!!e.helper&&e.helper.error?.code!==i}):null}const Za=(e,t,i,r,n)=>({id:e,label:t,domain:"bambu_lab",service:i,data:r,...n});function Ya(e){return[...e.ams.flatMap(e=>e.trays),...e.external]}const Ja=(e,t)=>Ya(e).find(e=>e.id===t),Qa=e=>"X1E"!==e.model,Xa="Older printer firmware does not support this from Home Assistant.";function eo(e,t){return wa(e).nozzles.find(({units:e,spools:i})=>i.some(({id:e})=>e===t.id)||e.some(({trays:e})=>e.some(({id:e})=>e===t.id)))??null}function to(e,t){return wa(e).nozzles.find(({loaded:e})=>e&&("unit"in e?e.tray:e.spool).id===t.id)??null}const io=(e,t)=>e.ams.find(({trays:e})=>e.some(({id:e})=>e===t.id)),ro=e=>`${e.label} gives and takes no filament while it dries.`;function no(e,t){if(t.empty&&"slot"in t)return"Put a spool in this tray to load it.";if(t.empty||null===t.nozzleMin||null===t.nozzleMax)return"Set the filament first, then load it.";if(!Ar(e,"load_filament"))return null;const i=eo(e,t);if(!i)return"The printer does not say which nozzle this feeds. Load it at the printer.";const r=[io(e,t),i.loaded&&"unit"in i.loaded?i.loaded.unit:void 0].find(e=>e?.drying);return r?ro(r):null}function ao(e,t){return Pa(e)&&Qa(e)&&!t.loaded&&!no(e,t)}function oo(e,t){return Ar(e,"unload_filament")?(to(e,t)??eo(e,t))?.side??null:null}function so(e,t){if(oo(e,t)){const i=io(e,t);return i?.drying?ro(i):null}return"nozzle"in t&&"left"===t.nozzle?"Unload this spool on the printer's screen. Home Assistant would unload the right nozzle instead.":null}function lo(e,t){return Pa(e)&&Qa(e)&&t.loaded&&!so(e,t)}function co(e){const t=on(e);return Ar(e,"select_nozzle")&&(an(t)||"paused"===t)&&La(e)}const ho=["bed_leveling","vibration","motor_noise","nozzle_offset","high_temperature_bed"];function po(e){return wa(e).nozzles.some(({loaded:e})=>!!e)||[e.leftFilament,e.rightFilament].some(e=>"on"===e?.state)}function mo(e,t){return Sa(e)&&!t.tagged&&an(on(e))&&!Ca(e)}function uo(e){return"AMS 2 Pro"===e.model?65:"AMS HT"===e.model||"AMS 3H"===e.model?85:null}function fo(e){const t=e.dryingBlocked?.attributes.reasons;return(Array.isArray(t)?t.map(String):qr(e.dryingBlocked?.state)?[]:[String(e.dryingBlocked?.state)]).filter(e=>e&&"none"!==e)}function go(e,t){return Sa(e)&&!Ln(e)&&!!t.deviceId&&null!==uo(t)&&!t.drying&&!fo(t).length}function yo(e){const t=e.trays.filter(e=>!e.empty),i=t.filter(e=>null!==e.dryTemperature).sort((e,t)=>e.dryTemperature-t.dryTemperature),r=t.map(e=>e.dryHours??0).reduce((e,t)=>Math.max(e,t),0),n=uo(e)??ka,a=t.filter(e=>null===e.dryTemperature),o=a.length?ka:i[0]?.dryTemperature??ka;return{temperature:Math.min(n,Math.max(ka,o)),hours:Math.min(24,Math.max(1,Math.round(r||8))),rotate:!1,limit:i[0]??null,unadvised:a}}const vo=(e,t)=>e.ams.find(e=>e.index===t.index&&e.deviceId===t.deviceId);function bo(e){const t=e.printableObjects?.attributes.objects;if(!t||"object"!=typeof t)return[];const i=e.skippedObjects?.attributes.objects,r=new Set(Array.isArray(i)?i.map(String):[]);return Object.entries(t).filter(([e])=>/^\d+$/.test(e)).map(([e,t])=>({id:e,name:String(t||`Object ${e}`),skipped:r.has(e)}))}function xo(e){const t=on(e);return Sa(e)&&!!e.deviceId&&("printing"===t||"paused"===t)&&bo(e).filter(e=>!e.skipped).length>1}const wo="all",$o="other",ko="timelapses",_o=e=>[...new Set(e.filaments.map(({type:e})=>e))];function zo(e){const t=new Map;for(const i of e.flatMap(_o))t.set(i,(t.get(i)??0)+1);const i=[...t].sort(([e,t],[i,r])=>r-t||e.localeCompare(i)).map(([e])=>e);return i.length>3?i.slice(0,2):i}const So=e=>e.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase(),Co=(e,...t)=>{const i=So(t.filter(Boolean).join(" "));return So(e).split(/\s+/).every(e=>i.includes(e))};const To=(e,t)=>t.some(({path:t,plate:i})=>t===e.path&&i!==e.plate),Mo=(e,t)=>e.plate_name||(To(e,t)?`Plate ${e.plate}`:""),Ao=e=>e.replace(/[<>[\]:/\\|?*"]/g,"").trim().toLowerCase(),Eo=({path:e})=>e.replace(/^.*\//,"").replace(/(\.gcode)?\.3mf$/i,""),Po=e=>e.replace(/^\d{5,}-/,""),Lo=/^(19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])-/,No=new WeakMap;const Fo=(e,t)=>function(e){let t=No.get(e);if(!t){No.set(e,t=new Map);for(const i of[Eo,e=>Po(Eo(e)),({title:e})=>e])for(const r of e){const e=Ao(i(r));e&&!t.has(e)&&t.set(e,r)}}return t}(e).get(Ao(t))??null,Ro=e=>nn(on(e))&&ln(e.task?.state);const jo=(e,{path:t,plate:i})=>e.path===t&&(null===e.plate||e.plate===i),Io=(e,t)=>e<1?"<1 g":`${Kn(e,0,t)} g`;function Do(e){const{helper:t}=e,i=e=>[e.id,e.reported,e.empty,e.type,e.color,e.remainEnabled?e.remain:null];return JSON.stringify([t?.state,t?.error?.code,t?.blocked,t?.nozzles,Ir(t?.start),on(e),e.task?.state,e.start?.state,e.filamentChange?.state,e.activeNozzle?.state,e.toolModule?.state,e.sdCard?.state,e.door?.state,e.topCover?.state,e.ams.map(e=>[e.drying,e.connectedNozzle?.state,e.trays.map(i)]),e.external.map(e=>[e.nozzle,...i(e)])])}const Uo=["low_filament","amount_unknown","color_differs"];function Oo(e,t){const i=new Map(e.filaments.map(({filament:e,trays:i})=>[e,i.find(i=>i.entity_id===t.get(e))?.warnings??[]])),r=[...i.values()].flat().map(({message:e})=>e),n=e.filaments.every(({filament:e,suggested:i})=>t.get(e)===i);return{trays:i,other:[...e.warnings.filter(({code:e,message:t})=>!Uo.includes(e)||n&&!r.includes(t)),...n?[]:qo(e,t,i)]}}function qo(e,t,i){return[...new Set(t.values())].flatMap(r=>{const n=e.filaments.filter(({filament:e})=>t.get(e)===r),a=n[0]?.trays.find(({entity_id:e})=>e===r);if(n.length<2||!a||null===a.ams||null===a.remain)return[];if(n.some(({grams:e,filament:t})=>null===e||i.get(t)?.some(({code:e})=>"low_filament"===e)))return[];const o=n.reduce((e,{grams:t})=>e+t,0),s=10*a.remain;return o<=s?[]:[{code:"low_filament",message:`AMS ${a.ams} tray ${a.tray} has ${a.remain}% left, about ${s} g if it was a 1 kg spool. These filaments need ${Math.round(o)} g together.`}]})}function Ho(e,t){switch(e?.state){case"uploading":return{text:"Sending the file"+(null===e.progress?"":`, ${ea(e.progress,t)}`),value:e.progress};case"starting":return{text:"Waiting for the printer to begin",value:100};default:return{text:"Checking the printer",value:0}}}const Bo=({state:e,code:t})=>!("failed"!==e&&"unconfirmed"!==e||"wrong_trays"!==t&&"trays_unknown"!==t);function Wo(e,t,i,r=null){const{state:n,changedAt:a}=e;if(!t||e.taskName!==t||null===i||null===a)return!1;const o="started"===n||Bo(e);return!(!o&&"starting"!==n&&"unconfirmed"!==n)&&(i>a-18e4&&i<a+(o?5e3:6e4)&&(null===r||r>a-5e3))}function Go(e){const t=e.helper?.start;return!!t&&("started"===t.state||nn(on(e))&&("starting"===t.state||"unconfirmed"===t.state||Bo(t)))}function Vo(e){const t=e.title?`“${e.title}”`:"The print";if(Bo(e))return{title:`Check ${e.title?t:"the print"} now`,message:e.message,tone:"failed"===e.state?"error":"warning"};switch(e.state){case"failed":return{title:`${t} did not start`,message:e.message||"Home Assistant gave no reason.",tone:"error"};case"unconfirmed":return{title:`${t} may not have started`,message:e.message||"The printer has not confirmed it. Look at the printer before trying again.",tone:"warning"};case"cancelled":return e.message?{title:`${t} did not start`,message:e.message,tone:"warning"}:null;default:return null}}const Ko={nozzleTarget:170,bedTarget:40,chamberTarget:40},Zo=e=>e.replace("Target",""),Yo=e=>/F$/.test(e),Jo=(e,t)=>Yo(t)?Math.round(9*e/5+32):e,Qo=(e,t)=>Math.round(Yo(t)?5*(e-32)/9:e);function Xo(e){const{controls:t,helper:i}=e,r=[],n=(n,a,o,s,l,c=!1)=>{const d=`${Zo(o)}_temperature`,h=!!l&&Gr(l)&&Ar(e,d),p=h?l:t[o];if(!p)return;const m=Vr(p)||"°C",u=Wr(p);r.push({zone:n,label:a,key:o,current:s,report:p,unit:m,selected:c,target:null!==u&&_a(p)?Math.round(u):null,off:Jo(0,m),warm:Jo(Ko[o],m),max:h?Jo(i.limits[Zo(o)],m):ja(p).max,feature:h?d:null})},a=Ar(e,"nozzle_temperature")?wa(e).nozzles.filter(({side:e,target:t})=>e&&Gr(t)):[];for(const e of a)n(`${e.side}_nozzle`,e.label,"nozzleTarget",e.temperature,e.target,e.selected);if(!a.length){const t=e.activeNozzle?.state,i="left"===t||"right"===t;n(i?`${t}_nozzle`:"nozzle",i?("left"===t?"Left":"Right")+" nozzle":"Nozzle","nozzleTarget",e.nozzle,null,!0)}return n("bed","Bed","bedTarget",e.bed,e.bedTarget),n("chamber","Chamber","chamberTarget",e.chamber,e.chamberTarget),r}function es(e,t){const{off:i,warm:r,max:n}=e,a=Math.min(n,Math.max(i,Math.round(t)));return"chamber"===e.zone&&e.feature&&a>i&&a<r?r:a}const ts=[{name:"PLA",nozzle:220,bed:60,chamber:0},{name:"PETG",nozzle:245,bed:70,chamber:0},{name:"ASA",nozzle:260,bed:90,chamber:60}];const is=(e,t)=>Xo(e).filter(e=>t.has(e.zone)).map(e=>({...e,value:es(e,t.get(e.zone))}));const rs=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`;const ns={print:"mdi:printer-3d-nozzle-outline",nozzle:"mdi:printer-3d-nozzle-heat-outline",bed:"mdi:radiator",chamber:"mdi:thermometer-lines",filament:"mdi:palette-swatch-outline",load:"mdi:arrow-down-bold-outline",unload:"mdi:arrow-up-bold-outline",drying:"mdi:hair-dryer-outline",fan:"mdi:fan",light:"mdi:lightbulb-outline",camera:"mdi:cctv",power:"mdi:lightning-bolt-outline",energy:"mdi:counter",cost:"mdi:cash",price:"mdi:tag-outline",timelapse:"mdi:movie-open-outline",leveling:"mdi:grid",plate:"mdi:layers-outline",reminder:"mdi:wrench-outline"},as=(e,t)=>ss(t)&&Mr(e,"start_print"),os=()=>ct({message:"Printer data is unavailable. It will return when the entity reconnects.",tone:"warning"}),ss=e=>!1!==e?.show_controls;function ls(e){return"on"===e.hybridBlocked?.state?"The hybrid cloud connection blocks commands. Use the local connection in the Bambu Lab integration.":e.deviceId?"Turn on Developer LAN mode on the printer, then reload the Bambu Lab integration in Home Assistant.":"The status entity is not linked to a printer device in Home Assistant, so the card cannot tell which commands belong to it."}function cs(e){const t=za(e);return"ready"===t?K:ct("offline"===t?{message:"The printer is offline. Commands return when it reconnects.",tone:"warning"}:{title:"Printer commands are off",message:ls(e),tone:"warning"})}const ds=e=>Ln(e)?`The printer reports a fire. ${An}`:null;function hs(e){const t=on(e),i=ds(e);return i||(Ro(e)?"Available when the calibration is done.":sn(t)||"paused"===t?"Available when no print is running.":Ir(e.helper?.start)?"Wait: a print is being started.":Ea(e)?"Answer the printer's filament question first.":Ca(e)?`Wait for the filament change: ${hn(e.filamentChange?.state).toLowerCase()}.`:an(t)?null:"Available when the printer is idle.")}const ps=(e,t="neutral")=>W`<span class="family-row-disc" data-tone=${t}
  ><ha-icon .icon=${e} aria-hidden="true"></ha-icon></span>`;function ms(e){return W`<label class="family-check check-row">
    ${ps(e.icon)}<span class="check-copy">${e.label}${e.note?W`<small>${e.note}</small>`:""}</span>
    <input
      type="checkbox"
      .checked=${mt(e.checked)}
      ?disabled=${e.disabled}
      @change=${t=>e.onChange(t.target.checked)}
    />
  </label>`}function us(e){const{label:t,icon:i,pressed:r,tone:n="on",pending:a,unavailable:o}=e,s=!!r&&!o;return W`<div class="family-tile-wrap">
    ${Ct(zt(_t[n],"static",s))}
    <button
      class="family-device-face ${s?"on":""}"
      type="button"
      title=${e.title??t}
      aria-label=${Qe(e.ariaLabel)}
      aria-pressed=${Qe(void 0===r?void 0:String(r))}
      aria-haspopup=${Qe(e.hasPopup)}
      aria-busy=${a?"true":"false"}
      aria-disabled=${a||e.disabled||o?"true":"false"}
      ?disabled=${!(!e.disabled&&!o||a)}
      @click=${t=>{a||e.onClick(t)}}
    >
      ${Ft({name:t,icon:i,on:s,tone:n,pending:a,unavailable:o,state:a?e.pendingLabel:e.state})}
    </button>
  </div>`}function fs(e){if("—"===e)return{value:Tt,className:"in-words"};const[,t,i]=/^(.*\d)\s(\D+)$/.exec(e)??[];return t?{value:t,unit:i}:{value:e}}const gs={silent:["50%","mdi:speedometer-slow"],standard:["100%","mdi:speedometer-medium"],sport:["124%","mdi:speedometer"],ludicrous:["166%","mdi:rocket-launch-outline"]},ys={nozzleTarget:ns.nozzle,bedTarget:ns.bed,chamberTarget:ns.chamber},vs={heatbed_light:"mdi:led-strip-variant",prompt_sound:"mdi:volume-high",enable_camera:ns.camera,image_sensor_camera:"mdi:camera-outline"},bs={bed_leveling:["Bed levelling","Measures the plate, for an even first layer.",ns.leveling],vibration:["Vibration","Less ripple next to sharp corners. The head shakes and is loud.","mdi:vibrate"],motor_noise:["Motor noise","Quieter motors.","mdi:volume-low"],nozzle_offset:["Nozzle offset","Lines up the left and the right nozzle.","mdi:arrow-left-right"],high_temperature_bed:["High-temperature bed","Measures the plate while it is hot, for materials that need it.",ns.bed]},xs=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));class ws{constructor(e,t,i){this.host=e,this.flow=t,this.context=i,this.began=null,this.rested=!1,this.heat=new Map,this.heatSent=new Map,this.pressed="",this.fans=new Map,this.fansSent=new Map,this.jogStep=10,this.calibrations=new Set,this.plateIsEmpty=!1,this.skipIds=new Set,this.commands=new ya(e,()=>({hass:i.hass(),printer:i.printer()}))}reset(){this.commands.reset(),this.closed()}closed(){this.confirmation=void 0,this.heat.clear(),this.heatSent.clear(),this.typing=void 0,this.snapshotDraft=void 0,this.clearCalibration(),this.fans.clear(),this.fansSent.clear(),this.skipIds.clear()}settle(){this.commands.settle();const e=this.context.printer();if(!e)return;const t=Xo(e);for(const[e,i]of this.heat){const r=t.find(t=>t.zone===e);(!r||r.target===i||this.heatSent.get(e)===i&&Da(r.report,i))&&(this.heat.delete(e),this.heatSent.delete(e))}Wr(e.controls.snapshotInterval)===this.snapshotDraft&&(this.snapshotDraft=void 0);const i=on(e);if(an(i)&&(this.rested=!0),!nn(i))return;this.plateIsEmpty=!1;const r=Hr(e.start?.state);(this.rested||null!==r&&null!==this.began&&r!==this.began)&&this.dismiss("error","job","answer"),this.rested=!1,null!==r&&(this.began=r)}dismiss(...e){for(const[t]of e.flatMap(e=>this.commands.sectionOutcomes(e)))this.commands.dismiss(t)}filamentQuestion(){const e=this.context.printer();return e&&(Ea(e)||this.commands.pending("answer"))?this.commands.pending("answer")?ct({title:"Loading filament",message:"Waiting for the printer…",tone:"neutral"}):ct({title:"Is filament coming out of the nozzle?",message:"The printer is waiting for an answer. Look at the nozzle first.",tone:"warning",action:{label:"Yes, it is out",onClick:()=>{this.commands.send(Va(e,"done"))}},actions:[{label:"No, retry",onClick:()=>{this.commands.send(Va(e,"retry"))}}]}):K}jobRow(e={}){const t=this.context.printer();if(!t)return K;const{controls:i}=t,r=on(t),n=!1===e.feedback?K:this.feedback("job","answer");if(!Aa(t))return n;const a=["job.pause","job.resume","job.stop"].some(e=>this.commands.pending(e)),o="paused"===r,s=Ro(t),l=e.more&&!s;return W`<div class="job-controls">
        ${st(o?{label:"Resume",icon:"mdi:play",emphasis:"primary",hasPopup:t.helper?.error?"dialog":void 0,pending:this.commands.pending("job.resume"),pendingLabel:"Resuming…",disabled:a||!_a(i.resume)||Ln(t),onClick:e=>this.resume(e)}:{label:"Pause",icon:"mdi:pause",hasPopup:"dialog",pending:this.commands.pending("job.pause"),pendingLabel:"Pausing…",disabled:a||!_a(i.pause),onClick:e=>this.confirmJob("pause",e)})}
        ${st({label:"Stop",icon:"mdi:stop",emphasis:"destructive",hasPopup:"dialog",ariaLabel:s?"Stop calibration":"Stop print",pending:this.commands.pending("job.stop"),pendingLabel:"Stopping…",disabled:this.commands.pending("job.stop")||!_a(i.stop),onClick:e=>this.confirmJob("stop",e)})}
        ${l&&i.speed?st({label:_a(i.speed)?hn(i.speed.state):"Speed",ariaLabel:_a(i.speed)?`Print speed: ${hn(i.speed.state)}`:"Print speed",icon:"mdi:speedometer",hasPopup:"dialog",pending:this.commands.pending("job.speed"),pendingLabel:"Changing…",disabled:!_a(i.speed),onClick:e=>this.context.open("speed",e?.currentTarget)}):K}
        ${l&&xo(t)?st({label:"Skip objects",icon:"mdi:layers-remove",hasPopup:"dialog",pending:this.commands.pending("job.skip"),pendingLabel:"Skipping…",disabled:a,onClick:e=>this.openSkip(e)}):K}
      </div>
      ${n}`}openSkip(e){this.skipIds.clear(),this.context.open("skip",e?.currentTarget)}resume(e){const t=this.context.printer(),i=t&&Ra(t,"resume");if(!t||!i)return;const r=t.helper?.error,n=r&&jr(r,r.answers.find(({action:e})=>"resume"===e)??{action:"resume",atPrinter:!0});n?this.confirm({...n,action:"Resume",icon:"mdi:play",command:{...i,allowed:e=>e.helper?.error?.code===r.code&&i.allowed(e)}},e?.currentTarget):this.commands.send(i)}confirmJob(e,t){const i=this.context.printer(),r=i&&Ra(i,e);if(!i||!r)return;const n=t?.currentTarget;if(Ro(i))return void this.confirm("stop"===e?{title:"Stop calibration?",body:"The calibration ends unfinished. You can start it again.",action:"Stop calibration",icon:"mdi:stop",destructive:!0,command:{...r,label:"Stop calibration"}}:{title:"Pause calibration?",body:"The calibration waits until you resume it.",action:"Pause calibration",icon:"mdi:pause",command:r},n);const a=Gr(i.task)&&this.context.printTitle(i.task.state,Hr(i.start?.state)),o=a?`“${a}”`:"The current print";this.confirm("stop"===e?{title:"Stop print?",body:`${o} will be cancelled. A stopped print cannot be continued.`,action:"Stop print",icon:"mdi:stop",destructive:!0,command:r}:{title:"Pause print?",body:`${o} will pause where it is. A long pause can leave a visible line on the part.`,action:"Pause print",icon:"mdi:pause",command:r},n)}view(e){const t=this.context.printer();if(!t)return{title:"control"===e?"Control":"Printer",content:os()};switch(e){case"confirm":return this.confirmView(t);case"skip":return this.skipView(t);case"speed":return this.speedView(t);case"device":return{title:"Fans, sound and camera",content:this.deviceContent(t)};case"calibrate":return this.calibrateView(t);default:return{title:"Control",content:this.controlContent(t),wide:!0}}}confirm(e,t){this.confirmation=e,this.context.open("confirm",t)}leave(e=1){for(let t=0;t<e;t++){if(!this.flow.canBack)return void this.flow.close();this.flow.back()}}confirmView(e){const t=this.confirmation;if(!t)return{title:"Confirm",content:K};const i=[t.command,...t.more??[]],r=i.every(t=>t.allowed(e));return{title:t.title,describedBy:"printer-confirm-description",equalFooter:!0,content:W`<div class="confirm-copy">
        <p id="printer-confirm-description">${t.body}</p>
        ${r?K:ct({message:"The printer's state has changed. This action no longer applies.",tone:"warning"})}
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.leave(),initialFocus:!0})}
        ${st({label:t.action,icon:t.icon,disabled:!r,emphasis:t.destructive?"destructive":"primary",onClick:()=>{if(this.confirmation===t&&"confirm"===this.flow.current){this.confirmation=void 0,this.leave(t.back??1),t.onSend?.();for(const e of i)this.commands.send(e)}}})}`}}feedback(...e){const t=e.flatMap(e=>this.commands.sectionOutcomes(e));return t.length?W`<div class="feedback">
      ${t.map(([e,t])=>ct({message:t.message,tone:t.tone,action:{label:"Dismiss",onClick:()=>this.commands.dismiss(e)}}))}
    </div>`:K}section(e,t){const i=t.filter(e=>e!==K);return i.length?W`<section class="group family-surface control-group"><h3>${e}</h3>${i}</section>`:K}choiceRow(e,t,i,r,n,a=e){return ft({label:e,icon:t,className:"choice-row",control:gt({label:a,value:i.state,className:"pill-choice",pending:this.commands.pending(r)&&this.pressed,disabled:!_a(i),options:qa(i).map(e=>({value:e,label:hn(e)})),onChange:e=>{this.pressed=e,this.commands.send(n(e))}})})}controlContent(e){const t="ready"===za(e),{lights:i,switches:r,fans:n}=e.controls,a=this.commands.pending("calibrate"),o=[...t||i.length||r.length||n.length?[{label:"Fans, sound and camera",icon:ns.fan,onClick:e=>this.openPage("device",e)}]:[],...t&&ho.some(t=>Mr(e,`calibrate_${t}`))?[{label:"Calibrate",icon:"mdi:tune-vertical",pending:a,secondary:a?"Starting…":void 0,onClick:e=>{this.clearCalibration(),this.openPage("calibrate",e)}}]:[]],s=t&&e.helper?Pr(e.helper):null;return W`<div class="modal-content">
      ${cs(e)}
      ${s?ct({title:"Some commands are off",message:s,tone:"warning"}):K}
      ${this.filamentQuestion()}
      ${t?W`<div class="control-tiles">
            ${this.heatSection(e)} ${e.deviceId?this.motionSection(e):K}
          </div>`:K}
      ${o.length?It({label:"More control",items:o}):K}
      ${this.feedback("calibrate")}
    </div>`}openPage(e,t){this.context.open(e,t.currentTarget)}speedView(e){const{speed:t}=e.controls;return{title:"Print speed",content:W`<div class="modal-content">
        ${_a(t)&&"ready"===za(e)?W`<div class="family-tile-grid" role="group" aria-label="Print speed">
                ${qa(t).map(i=>this.speedTile(e,t,i))}
              </div>
              <p class="hint">100% is the speed the print was sliced for. Faster is louder and can look rougher.</p>`:ct({message:"Speed can be changed while the printer is printing.",tone:"neutral"})}
        ${this.feedback("job")}
      </div>`}}speedTile(e,t,i){const[r,n]=gs[i]??["","mdi:speedometer"],a=hn(i),o=this.commands.pending("job.speed");return us({label:a,icon:n,state:r,tone:"active",ariaLabel:`${a} ${r}`.trim(),title:`${a} ${r}`.trim(),pressed:t.state===i,pending:o&&this.pressed===i,pendingLabel:"Changing…",disabled:o,onClick:()=>{t.state!==i&&(this.pressed=i,this.commands.send(Oa("job.speed",`${a} speed`,"speed",i,e)))}})}degrees(e,t){return`${Kn(e,0,this.context.format())} ${t}`}heatChanges(e){return new Map(e.flatMap(e=>{const t=this.heat.get(e.zone);return void 0===t||t===e.target?[]:[[e.zone,t]]}))}heatSection(e){const t=Xo(e);if(!t.length)return K;const i=this.heatChanges(t),r=this.commands.pending("temperature"),n=function(e){return new Map(e.filter(({target:e,off:t})=>null!==e&&e>t).map(({zone:e,off:t})=>[e,t]))}(t),a=t.find(({key:e,selected:t})=>"nozzleTarget"===e&&t),o=({zone:e,target:t})=>this.heat.get(e)??t,s=t.some(({zone:e,off:t})=>(i.get(e)??t)>t)?ds(e):null;return W`<section class="group family-surface control-group" aria-labelledby="heat-heading">
      <div class="group-head">
        <h3 id="heat-heading">Heat</h3>
        ${n.size?st({label:"All off",ariaLabel:"Turn all heating off",hasPopup:"dialog",disabled:r,onClick:e=>this.setHeat(n,e,!0)}):K}
      </div>
      ${a?W`<div class="heat-presets" role="group" aria-label="Fill in temperatures">
            ${ts.map(e=>{const i=function(e,t){return new Map(e.filter(({key:e,selected:t})=>"nozzleTarget"!==e||t).map(e=>[e.zone,es(e,Jo(t[Zo(e.key)],e.unit))]))}(t,e);return function(e){const t=e.pending?nt():rt(e.icon);return W`<button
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
  </button>`}({label:e.name,ariaLabel:`${e.name}: fill in ${t.filter(({zone:e})=>i.has(e)).map(e=>`${e.label.toLowerCase()} ${this.target(e,i.get(e.zone))}`).join(", ")}`,pressed:t.every(e=>!i.has(e.zone)||i.get(e.zone)===o(e)),disabled:r,onClick:()=>{for(const[e,t]of i)this.heat.set(e,t);this.host.requestUpdate()}})})}
          </div>`:K}
      ${t.map(e=>this.heatRow(e,r))}
      ${a&&"nozzle"!==a.zone&&!a.feature?W`<p class="control-hint">Only the active nozzle can be set, now the ${a.label.toLowerCase()}.</p>`:K}
      ${i.size?W`<div class="heat-set">
            <p class="control-hint">${s??"Not sent to the printer yet."}</p>
            ${st({label:"Set",primary:!0,pending:r,pendingLabel:"Setting…",disabled:!!s,ariaLabel:`Set ${t.filter(({zone:e})=>i.has(e)).map(e=>`${e.label.toLowerCase()} to ${this.target(e,i.get(e.zone))}`).join(", ")}`,onClick:e=>this.setHeat(i,e)})}
          </div>`:K}
      ${this.feedback("temperature")}
    </section>`}target({off:e,unit:t},i){return i<=e?"off":this.degrees(i,t)}heatRow(e,t){const{zone:i,label:r,current:n,target:a,off:o,unit:s,max:l}=e,c=this.heat.get(i)??a??o,d=e=>{this.heat.set(i,e),this.host.requestUpdate()},h=Wr(n),p=null!==a&&a>o,m=null===a?"target unavailable":c!==a?`target ${this.target(e,a)}`:p&&null!==h&&h<a-3?"heating":"",u=c<=o&&this.typing!==i;return ft({label:r,icon:ys[e.key],tone:p?"warning":void 0,secondary:`${null===h?"Temperature unavailable":`Now ${this.degrees(h,Vr(n)||"°C")}`}${m?`, ${m}`:""}`,className:"heat-row stepper-row",control:ut({label:`${r} target`,value:String(c),unit:u?"Off":s,className:u?"off":"",canDecrease:c>o,canIncrease:c<l,disabled:null===a,pending:t&&this.heatSent.has(i),onStep:t=>d(function(e,t,i){const{off:r,warm:n,max:a}=e;if(i>0)return Math.min(a,t<n?n:5*Math.floor(t/5)+5);const o=5*Math.ceil(t/5)-5;return o<n?r:o}(e,c,t)),field:{value:u?void 0:c,min:o,max:l,step:1,onInput:e=>{this.typing=i,d(e)},onChange:t=>{this.typing=void 0,d(es(e,t))}}})})}setHeat(e,t,i=!1){const r=this.context.printer();if(!r)return;const n=new Map(e),[a,...o]=function(e,t){const i=is(e,t),r=i.filter(({feature:e})=>e),n=i.filter(({feature:e})=>!e).map(({key:t,label:i,value:r})=>Ua(`temperature.${t}`,`${i} target`,t,r,e));return r.length&&n.unshift(Nr(e,{id:"temperature.set",label:1===r.length?`${r[0].label} target`:"Temperatures",feature:r[0].feature,service:"set_temperatures",data:Object.fromEntries(r.map(({zone:e,value:t,unit:i})=>[e,Qo(t,i)])),allowed:e=>r.every(({feature:t})=>Ar(e,t)),confirmed:e=>{const t=Xo(e);return r.every(({zone:e,value:i})=>Da(t.find(t=>t.zone===e)?.report,i))}})),n.filter(e=>!!e)}(r,n);if(!a)return;const s=()=>{i&&this.heat.clear(),this.heatSent.clear();for(const e of Xo(r)){if(!n.has(e.zone))continue;const t=es(e,n.get(e.zone));this.heat.set(e.zone,t),this.heatSent.set(e.zone,t)}this.typing=void 0},l=function(e,t,i=!1){const r=is(e,t),n=nn(on(e))?r.filter(({zone:e,value:t,target:i})=>"chamber"!==e&&t<(i??0)):[],a=r.find(({zone:e,value:t,unit:i})=>"chamber"===e&&Qo(t,i)>=40);if(!i&&!n.length&&!a)return null;const o=({value:e,off:t,unit:i})=>e<=t?"off":`${e} ${i}`,s=Xo(e).map(({zone:e})=>e),l=!i||s.includes("nozzle")?[]:wa(e).nozzles.filter(({side:e,heated:t})=>e&&t&&!s.includes(`${e}_nozzle`)),[c,...d]=r,h=c?.label.toLowerCase(),p=[n.some(({key:e})=>"nozzleTarget"===e)?"stop filament from flowing":"",n.some(({zone:e})=>"bed"===e)?"make the part come loose":""].filter(Boolean),m=[i?`The ${rs(r.map(({label:e})=>e.toLowerCase()))} cool${d.length?"":"s"} down.`:d.length?`This sets the ${rs(r.map(e=>`${e.label.toLowerCase()} to ${o(e)}`))}.`:"",...l.map(({label:e,target:t})=>`The ${e.toLowerCase()} stays at ${Wr(t)} ${Vr(t)||"°C"}. Turn it off at the printer, or here once it is the active nozzle.`),p.length?Ro(e)?"A calibration is in progress. It can fail with less heat.":`A print is in progress. Less heat can ${rs(p)} and ruin the print.`:"",a?"The chamber stays warm until it is turned off. PLA and PETG can soften and clog a nozzle in a warm chamber.":""].filter(Boolean).join(" "),[u,f]=i?["Turn all heating off?","Turn all off"]:d.length?["Change the temperatures?","Set temperatures"]:a?[`Heat the chamber to ${o(c)}?`,"Heat the chamber"]:"off"===o(c)?[`Turn off ${h} heating?`,"Turn off heating"]:[`Lower ${h} target?`,`Lower to ${o(c)}`];return{title:u,body:m,action:f,destructive:n.length>0}}(r,n,i);if(l)this.confirm({...l,command:a,more:o,onSend:s},t?.currentTarget);else{s();for(const e of[a,...o])this.commands.send(e)}}deviceContent(e){const t="ready"===za(e),{lights:i,switches:r}=e.controls,n=[...i.map(e=>({kind:"lights",item:e})),...r.map(e=>({kind:"switches",item:e}))],a=({item:{entity:e}})=>_a(e)&&"on"!==e.state&&"off"!==e.state,o=[...n.filter(e=>!a(e)).map(({kind:e,item:t})=>this.deviceTile(e,t)),...t?this.machineTiles(e):[]];return W`<div class="modal-content">
      ${cs(e)}
      ${o.length?W`<div class="family-tile-grid">${o}</div>`:K}
      ${n.some(a)?W`<section class="group family-surface control-group" aria-label="Without a reported state">
            ${n.filter(a).map(({kind:e,item:t})=>this.silentRow(e,t))}
          </section>`:K}
      ${this.feedback("device","machine")}
      ${t?W`${this.airSection(e)} ${this.cameraSection(e)}`:K}
    </div>`}airSection(e){const{airduct:t,fans:i}=e.controls;return this.section("Fans and air",[...i.map(e=>this.fanRow(e)),t?_a(t)?this.choiceRow("Air path","mdi:weather-windy",t,"air.duct",t=>Oa("air.duct",`Air path ${t}`,"airduct",t,e)):ft({label:"Air path",icon:"mdi:weather-windy",secondary:"The printer controls the air path in this mode.",control:K}):K,this.feedback("air")])}fanRow(e){const t=Ha(e.entity),i=`air.${e.key}`,r=this.fans.get(e.key)??(this.commands.pending(i)?this.fansSent.get(e.key):void 0)??t??0,n=()=>{const t=this.fans.get(e.key);void 0!==t&&setTimeout(()=>{this.fans.get(e.key)===t&&(this.fans.delete(e.key),this.host.requestUpdate())},100)};return W`<div class="fan-row" @pointerup=${n} @pointercancel=${n} @focusout=${n}>
      ${ps(ns.fan,r&&_a(e.entity)?"accent":"neutral")}${function(e){const t=e.min??0,i=e.max??100,r=e=>`--family-range-fill: ${i>t?Math.min(1,Math.max(0,(e-t)/(i-t))):0}`,n=(t,i)=>{const n=t.target;e.pending?n.value=String(e.value):i?.(Number(n.value)),n.setAttribute("style",r(Number(n.value)))};return W`<label
    class="family-range ${e.icon?"with-disc":""} ${e.className||""}"
    aria-busy=${e.pending?"true":"false"}
  >
    ${at(e)}<span class="family-range-head"
      ><span class="family-range-label">${e.label}</span
      ><span class="family-range-value"
        >${e.pending?nt():K}<strong>${e.valueText}</strong></span
      ></span
    >
    <input
      type="range"
      aria-label=${e.label}
      aria-valuetext=${e.valueText}
      min=${t}
      max=${i}
      step=${e.step??1}
      .value=${mt(String(e.value))}
      style=${mt(r(e.value))}
      ?disabled=${!!e.disabled}
      aria-disabled=${e.disabled||e.pending?"true":"false"}
      @input=${t=>n(t,e.onInput)}
      @change=${t=>n(t,e.onChange)}
    />
  </label>`}({label:e.label,value:r,step:10,valueText:_a(e.entity)?r?`${r}%`:"Off":"Unavailable",disabled:!_a(e.entity),pending:this.commands.pending(i),onInput:i=>{i===t?this.fans.delete(e.key):this.fans.set(e.key,i),this.host.requestUpdate()},onChange:t=>{this.fans.delete(e.key),this.fansSent.set(e.key,t),this.commands.send(function(e,t){const i=Math.min(100,Math.max(0,10*Math.round(t/10)));return{id:`air.${e.key}`,label:`${e.label} fan`,domain:"fan",service:"set_percentage",data:{entity_id:e.entity.entity_id,percentage:i},allowed:t=>Sa(t)&&_a(Ba(t.controls.fans,e.key)),confirmed:t=>Ha(Ba(t.controls.fans,e.key))===i}}(e,t)),this.host.requestUpdate()}})}
    </div>`}deviceIcon(e,{key:t}){return vs[t]??("lights"===e?ns.light:"mdi:toggle-switch-outline")}deviceTile(e,t){const{entity:i,label:r}=t,n="on"===i.state;return us({label:r,icon:this.deviceIcon(e,t),pressed:n,unavailable:!_a(i),pending:this.commands.pending(`device.${t.key}`),pendingLabel:"Updating…",title:`Turn ${r.toLowerCase()} ${n?"off":"on"}`,onClick:()=>{this.commands.send(Wa(e,t,!n))}})}silentRow(e,t){const{label:i}=t,r=`device.${t.key}`,n=this.commands.pending(r);return ft({label:i,icon:this.deviceIcon(e,t),secondary:"The printer does not report its state",control:W`${[!0,!1].map(a=>st({label:a?"On":"Off",ariaLabel:`Turn ${a?"on":"off"} ${i.toLowerCase()}`,pending:n&&this.pressed===`${r} ${a}`,disabled:n,onClick:()=>{this.pressed=`${r} ${a}`,this.commands.send(Wa(e,t,a))}}))}`})}cameraSection(e){const{liveView:t,snapshotInterval:i}=e.controls;return this.section("Camera",[_a(t)?this.choiceRow("Live view",ns.camera,t,"camera.live",t=>Oa("camera.live","Live view","liveView",t,e),"Live view camera"):K,i?this.snapshotRow(e,i):K,this.feedback("camera")])}snapshotRow(e,t){const i=Wr(t)??0,{min:r,max:n}=ja(t),a=this.snapshotDraft??i,o=this.commands.pending("camera.snapshot"),s=e=>{this.snapshotDraft=e,this.host.requestUpdate()},l=e=>s(xs(e,r,n));return ft({label:"Print snapshots",icon:"mdi:camera-timer",secondary:i?`Every ${ta(1e3*i)} while printing`:"Off. Set the seconds between pictures.",className:"snapshot-row",control:W`${ut({label:"Print snapshot interval",value:String(a),unit:Vr(t)||"s",canDecrease:a>r,canIncrease:a<n,disabled:!_a(t),pending:o,onStep:e=>l(a+30*e),field:{value:a,min:r,max:n,step:1,onInput:s,onChange:l}})}
        ${st({label:"Set",ariaLabel:`Set print snapshot interval to ${a} seconds`,primary:a!==i,pending:o,pendingLabel:"Setting…",disabled:!_a(t)||a===i,onClick:()=>{this.commands.send(Ua("camera.snapshot","Print snapshot interval","snapshotInterval",xs(a,r,n),e))}})}`})}motionSection(e){const t=Pa(e),i=this.commands.pending("move"),r=hs(e),n=/^A\d/i.test(e.model)?"nozzle":"bed",a=Math.min(this.jogStep,10),o=(r,n,o,s,l)=>{const c="Z"===r?a:this.jogStep;return W`<button
        type="button"
        class="jog-button"
        style=${`grid-area:${l}`}
        data-jog=${l}
        aria-label=${`${o} ${c} mm`}
        title=${`${o} ${c} mm`}
        ?disabled=${!t}
        aria-disabled=${!t||i?"true":"false"}
        @click=${()=>{this.commands.pending("move")||this.commands.send(function(e,t,i){const r="Z"===t?10:100;return!e.deviceId||!Number.isInteger(i)||!i||Math.abs(i)>r?null:Za("move.jog",`Move ${t}`,"move_axis",{device_id:e.deviceId,axis:t,distance:i},{allowed:Pa})}(e,r,n*c))}}
      ><ha-icon .icon=${s} aria-hidden="true"></ha-icon></button>`},s=Na(e),l=e.activeNozzle?.state,c="left"===l||"right"===l?`the ${l} nozzle`:"the nozzle";return W`<section class="group family-surface control-group" aria-labelledby="move-heading">
      <div class="group-head">
        <h3 id="move-heading">Move</h3>
        ${gt({label:"Movement step",value:String(this.jogStep),disabled:!t,className:"pill-choice jog-step",options:$a.map((e,t)=>({value:String(e),label:t===$a.length-1?`${e} mm`:String(e)})),onChange:e=>{this.jogStep=Number(e),this.host.requestUpdate()}})}
      </div>
      ${r?W`<p class="control-hint">${r}</p>`:K}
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
        <div class="jog-z" role="group" aria-label=${`Move ${n} up or down`}>
          ${o("Z",-1,`Move ${n} up`,"mdi:chevron-up","up")}
          <span>${hn(n)}${a<this.jogStep?W`<small>${a} mm at most</small>`:K}</span>
          ${o("Z",1,`Move ${n} down`,"mdi:chevron-down","down")}
        </div>
      </div>
      ${t?W`<p class="control-hint">Home first if the printer was switched off.</p>`:K}
      <div class="control-part">
        ${this.nozzleChoice(e,l)}
        <div class="equal-actions">
          ${[["Extrude","Push filament",ns.load],["Retract","Pull back",ns.unload]].map(([t,r,n])=>st({label:r,icon:n,title:`${r}: 10 mm through ${c}`,pending:this.commands.pending(`move.${t.toLowerCase()}`),pendingLabel:"Sending…",disabled:!s||i,onClick:()=>{this.commands.send(function(e,t){return e.deviceId?Za(`move.${t.toLowerCase()}`,"Extrude"===t?"Push filament":"Pull back","extrude_retract",{device_id:e.deviceId,type:t},{allowed:Na,response:!0}):null}(e,t))}}))}
        </div>
        <p class="control-hint">${s||!t?`10 mm through ${c}.`:`Heat ${c} to 170 °C or more to move filament.`}</p>
      </div>
      ${this.feedback("move")}
    </section>`}nozzleChoice(e,t){if(!Mr(e,"select_nozzle")||!e.leftNozzle||!e.rightNozzle)return K;const i=["left","right"].find(e=>this.commands.pending(`move.nozzle_${e}`));return ft({label:"Nozzle in use",icon:ns.print,control:gt({label:"Nozzle in use",value:t,pending:i,className:"pill-choice",disabled:!co(e)||!i&&this.commands.pending("move"),options:[{value:"left",label:"Left"},{value:"right",label:"Right"}],onChange:t=>{this.commands.send(function(e,t){return Nr(e,{id:`move.nozzle_${t}`,label:`Use the ${t} nozzle`,feature:"select_nozzle",service:"select_nozzle",data:{nozzle:t},allowed:co,confirmed:e=>e.activeNozzle?.state===t,timeoutMs:8e4})}(e,t))}})})}confirmHome(e){const t=function(e){return e.deviceId?Za("move.home","Home","move_axis",{device_id:e.deviceId,axis:"Home"},{allowed:Pa}):null}(e);t&&this.confirm({title:"Home the printer?",body:"The head and the bed move, and the plate comes up to the nozzle. Take any finished print off the plate and close the door first.",action:"Home",icon:"mdi:home",command:t})}machineTiles(e){const{beep:t,silence:i,alarm:r,refresh:n}=e.controls,a=(t,i,r,n,a)=>n?[us({label:i,icon:r,hasPopup:a&&"dialog",disabled:!_a(n),pending:this.commands.pending(`machine.${t}`),pendingLabel:"Sending…",onClick:a??(()=>{this.commands.send(Ga(e,t))})})]:[];return[...a("beep","Beep","mdi:bullhorn-outline",t),...a("alarm","Fire alarm sound","mdi:alarm-light-outline",r,()=>{const t=Ga(e,"alarm");t&&this.confirm({title:"Play the fire alarm sound?",body:"The printer sounds its loud fire alarm until you choose Silence. It does not detect or report a fire.",action:"Play alarm",icon:"mdi:alarm-light-outline",command:t})}),...a("silence","Silence","mdi:volume-off",i),...a("refresh","Refresh data","mdi:refresh",n)]}clearCalibration(){this.calibrations.clear(),this.plateIsEmpty=!1}calibrateView(e){const t=ho.filter(t=>Mr(e,`calibrate_${t}`)),i=po(e),r=e=>"high_temperature_bed"===e&&i,n=t.filter(e=>this.calibrations.has(e)&&!r(e)),a=function(e,t,i){return t.length&&i?Nr(e,{id:"calibrate.start",label:"Calibration",feature:`calibrate_${t[0]}`,service:"calibrate",data:{...Object.fromEntries(t.map(e=>[e,!0])),plate_is_empty:!0},allowed:e=>Pa(e)&&t.every(t=>Mr(e,`calibrate_${t}`))&&(!t.includes("high_temperature_bed")||!po(e)),confirmed:e=>nn(on(e)),timeoutMs:8e4}):null}(e,n,this.plateIsEmpty),o=(e.helper&&Pr(e.helper))??hs(e),s=o??(n.length?this.plateIsEmpty?null:"Look at the plate, then tick the box.":"Choose what to calibrate.");return{title:"Calibrate",equalFooter:!0,content:W`<div class="modal-content">
        ${o?ct({message:o,tone:"warning"}):K}
        <section class="group family-surface check-list" role="group" aria-label="What to calibrate">
          ${t.map(e=>{const[t,i,a]=bs[e];return ms({label:t,icon:a,checked:n.includes(e),disabled:!!o||r(e),note:r(e)?"Unload the filament from both nozzles first.":i,onChange:t=>{t?this.calibrations.add(e):this.calibrations.delete(e),this.host.requestUpdate()}})})}
        </section>
        <section class="group family-surface check-list">
          ${ms({label:"The build plate is in place and empty",icon:ns.plate,checked:this.plateIsEmpty,disabled:!!o,note:"The printer does not look. Anything left on the plate can damage it.",onChange:e=>{this.plateIsEmpty=e,this.host.requestUpdate()}})}
        </section>
        <p class="hint">The printer runs this as a job: it moves and heats, and cannot print until it is done. Stop is on the main view.</p>
        ${s&&!o?W`<p class="hint" role="status">${s}</p>`:K}
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.leave()})}
        ${st({label:"Start",ariaLabel:"Start calibration",primary:!0,disabled:!!s||!a?.allowed(e),onClick:()=>{this.leave(),this.clearCalibration(),this.commands.send(a)}})}`}}skipView(e){const t=bo(e),i=xo(e),r=t.filter(e=>!e.skipped),n=r.filter(e=>this.skipIds.has(e.id)),a=n.length>=r.length-1;return{title:"Skip objects",equalFooter:!0,content:W`<div class="modal-content">
        ${i?K:ct({message:"Objects can be skipped while a print with several objects is running.",tone:"warning"})}
        <p class="hint">Choose the objects to leave unfinished. At least one must remain; to give up all of them, stop the print.</p>
        <section class="group family-surface check-list" role="group" aria-label="Objects">
          ${t.map(e=>{const t=e.skipped||this.skipIds.has(e.id);return ms({label:e.name,icon:"mdi:cube-outline",note:e.skipped?"Already skipped":`ID ${e.id}`,checked:t,disabled:!i||e.skipped||!t&&a,onChange:t=>{t?this.skipIds.add(e.id):this.skipIds.delete(e.id),this.host.requestUpdate()}})})}
        </section>
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.leave()})}
        ${st({label:n.length>1?`Skip ${n.length} objects`:"Skip object",emphasis:"destructive",hasPopup:"dialog",disabled:!i||!n.length,onClick:()=>{const t=function(e,t){const i=bo(e),r=i.filter(e=>t.includes(e.id)&&!e.skipped),n=i.filter(e=>!e.skipped&&!t.includes(e.id));if(!e.deviceId||!r.length||!n.length)return null;const a=e.task?.state,o=e.start?.state,s=i.filter(e=>e.skipped||r.includes(e)).map(e=>e.id);return Za("job.skip",1===r.length?"Skip object":"Skip objects","skip_objects",{device_id:e.deviceId,objects:s.join(",")},{allowed:e=>{const t=bo(e);return xo(e)&&e.task?.state===a&&e.start?.state===o&&r.every(e=>t.some(t=>t.id===e.id&&t.name===e.name))&&t.some(e=>!e.skipped&&!s.includes(e.id))},confirmed:e=>{const t=bo(e);return r.every(e=>t.find(t=>t.id===e.id)?.skipped)},timeoutMs:45e3})}(e,n.map(e=>e.id));t&&this.confirm({title:n.length>1?`Skip ${n.length} objects?`:"Skip this object?",body:`${n.map(e=>e.name).join(", ")} will stay unfinished. This cannot be undone. ${r.length-n.length===1?"One object keeps printing.":r.length-n.length+" objects keep printing."}`,action:n.length>1?"Skip objects":"Skip object",destructive:!0,command:t,back:2})}})}`}}}class $s{constructor(e){this.context=e}view(){return{title:"Printer details",content:this.context.printer()?this.content():os(),wide:!0}}dataRow(e,t,i){const r="—"===t;r&&(t=Tt);const n=W`<span>${e}</span><b class=${r?"family-unavailable":""}>${t}</b>`;return i&&this.context.hass()?.states[i]?W`<button
          class="data-row"
          type="button"
          aria-haspopup="dialog"
          aria-label=${`${e}: ${t}. Open entity details`}
          @click=${()=>this.context.moreInfo(i)}
        >
          ${n}<ha-icon .icon=${ve.next} aria-hidden="true"></ha-icon>
        </button>`:W`<div class="data-row">${n}</div>`}problemRow(e){const{label:t,message:i,code:r,tone:n,url:a}=e,o=[i,r].filter(Boolean).join(" · ")||"No text",s=W`${ps("error"===n?"mdi:alert-octagon-outline":"warning"===n?"mdi:alert-outline":ns.reminder,n)}
      <span class="problem-copy"><small>${t}</small><span>${i||r||"No text"}</span>${i&&r?W`<small>${r}</small>`:K}</span>`;if(a)return W`<a
        class="problem-row"
        href=${a}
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
        </button>`:W`<div class="problem-row">${s}</div>`}readingTile(e){const{text:t,entity:i,label:r,icon:n,shortLabel:a,note:o,on:s,activeTone:l}=e,c=["—"===t?Tt.toLowerCase():t,e.spokenNote??o].filter(Boolean).join(", ");return Rt({label:r,shortLabel:a,icon:n,note:o,on:s,activeTone:l,...fs(t),...i?{hasPopup:"dialog",ariaLabel:`${r}: ${c}. Open entity details`,onClick:()=>this.context.moreInfo(i.entity_id)}:{}})}heatTile(e,t,i,r,n){if(!i)return K;const a=this.context.format(),o=Wr(r)??0,s=o>0?Xn(o,a):"";return this.readingTile({label:e,shortLabel:n,icon:t,entity:i,text:Xn(Wr(i),a),note:s?`of ${s}`:void 0,spokenNote:s?`target ${s}`:"heating off",on:!!s&&Gr(i),activeTone:"heat"})}fanTile(e,t){if(!t)return K;const i=Wr(t);return this.readingTile({label:e,icon:ns.fan,entity:t,text:ea(i,this.context.format()),on:!!i,activeTone:"active"})}powerTiles(e,t){const{records:i}=this.context,r=this.context.config(),n=this.context.format(),a=e=>null==e?"—":`${Vn(e,n)} ${i.priceUnit}`,o=(e,t)=>e?this.readingTile(t):K;return[o(i.costConfigured,{label:"Current print cost",shortLabel:"Print cost",icon:ns.cost,text:t?i.cost(t.cost):"—"}),o(r?.power_entity||r?.energy_entity,{label:"Energy",icon:ns.power,text:t?Zn(t.energy,n):"—"}),o(i.costConfigured,{label:"Average tariff",icon:ns.price,text:a(t?.averagePrice)}),o(r?.price_entity,{label:"Tariff now",icon:ns.price,entity:e.price,text:a(e.price&&Xr(e.price))}),o(r?.power_entity,{label:"Power",icon:ns.power,entity:e.power,text:Yn(Qr(e.power),n)}),o(r?.current_entity,{label:"Current",icon:"mdi:current-ac",entity:e.current,text:Jn(en(e.current),n)}),o(r?.voltage_entity,{label:"Voltage",icon:"mdi:sine-wave",entity:e.voltage,text:Qn(Br(e.voltage?.state),n)}),o(r?.energy_entity,{label:"Plug energy total",shortLabel:"Plug total",icon:ns.energy,entity:e.energy,text:e.energy?Zn((s=e.energy,s?Zr(s.state,Vr(s)):null),n):"—"})];var s}tiles(e,t){const i=t.filter(e=>e!==K);return i.length?W`<section class="tile-section" aria-label=${e}>
          <div class="section-title"><h3>${e}</h3></div>
          <div class="family-tile-grid">${i}</div>
        </section>`:K}optionalRow(e,t,i=hn(t?.state)){return t&&Gr(t)?this.dataRow(e,i,t.entity_id):K}extruderText(e,t){return Gr(e)?String(e?.state):"on"===t?.state?"Filament present":"None"}storageText(e){const t=this.context.format(),i=e=>`${Kn(Wr(e),1,t)} ${Vr(e)}`.trim();return Gr(e.storageTotal)?`${i(e.storageFree)} free of ${i(e.storageTotal)}`:`${i(e.storageFree)} free`}group(e,t,i){const r=t.filter(e=>e!==K);return r.length?i?W`<details class="group family-surface collapsible">
        <summary>
          ${ps(i.icon)}
          <div class="fold-copy"><h3>${e}</h3>${i.note?W`<small>${i.note}</small>`:K}</div>
          <ha-icon .icon=${ve.expand} aria-hidden="true"></ha-icon>
        </summary>
        <div class="rows">${r}</div>
      </details>`:W`<section class="group family-surface">
      <h3>${e}</h3>
      <div class="rows">${r}</div>
    </section>`:K}content(){const{records:e}=this.context,t=this.context.format(),i=this.context.printer(),r=e.currentQuote(!0),n=Hr(i.start?.state),a=this.context.printTitle(i.task?.state,n)||"—",o=Wr(i.progress),s=Hr(i.end?.state),l=Date.now(),c=on(i),d=Ro(i)&&"paused"!==c?"Calibrating":dn(c),h=nn(c),p=h?l:s,m=n&&p?ta(p-n):"—",u=n&&s?ta(s-n):null,f=Sn(i.hms),g=Pn(i),y=i.printableObjects?.attributes?.objects,v=y&&"object"==typeof y?Object.values(y).filter(e=>"string"==typeof e&&!!e):[],b=v.length?v.join(", "):i.printableObjects?.state??"—";return W`<div class="modal-content">
      ${g?this.group("Print error",[this.problemRow({label:g.cancelled?"Cancelled":"Error",message:g.message,code:g.code,tone:g.cancelled?"neutral":"error",entityId:i.printError?.entity_id})]):K}
      ${this.group("Printer messages",f.map(e=>{return this.problemRow({label:(t=e.severity,"common"===t?"Maintenance":t?hn(t):"Message"),message:e.message,code:e.code,tone:_n(e.severity),url:e.url});var t}))}
      ${this.group("Print job",[this.dataRow("State",d,i.printer.entity_id),this.dataRow("Task",a,i.task?.entity_id),this.dataRow("Stage",hn(i.stage?.state),i.stage?.entity_id),this.dataRow("Progress",null===o?"—":ea(o,t),i.progress?.entity_id),this.dataRow("Layer",i.currentLayer&&i.totalLayers?`${i.currentLayer.state} / ${i.totalLayers.state}`:"—",i.currentLayer?.entity_id),this.dataRow("Started",sa(n,t),i.start?.entity_id),this.dataRow("Ends",sa(s,t),i.end?.entity_id),this.dataRow("Elapsed",m),this.dataRow("Weight",i.printWeight?`${Kn(Wr(i.printWeight),1,t)} ${Vr(i.printWeight)||"g"}`:"—",i.printWeight?.entity_id),this.dataRow("Filament length",i.printLength?`${Kn(Wr(i.printLength),1,t)} ${Vr(i.printLength)||"m"}`:"—",i.printLength?.entity_id),this.dataRow("Bed type",hn(i.bedType?.state),i.bedType?.entity_id),this.dataRow("Speed profile",hn(i.speedProfile?.state),i.speedProfile?.entity_id),this.dataRow("Print source",hn(i.printType?.state),i.printType?.entity_id),this.dataRow("File",i.gcodeFile?.state??"—",i.gcodeFile?.entity_id),this.dataRow("Objects",b,i.printableObjects?.entity_id),(Wr(i.skippedObjects)??0)>0?this.dataRow("Skipped objects",String(i.skippedObjects?.state),i.skippedObjects?.entity_id):K,u?this.dataRow(h?"Estimated total":"Total time",u):K],{icon:"mdi:clipboard-text-outline",note:[d,"—"===a?"":a].filter(Boolean).join(" · ")})}
      ${this.tiles("Temperatures",[this.heatTile("Left nozzle",ns.nozzle,i.leftNozzle,i.leftNozzleTarget,"Nozzle L"),this.heatTile("Right nozzle",ns.nozzle,i.rightNozzle,i.rightNozzleTarget,"Nozzle R"),this.heatTile("Bed",ns.bed,i.bed,i.bedTarget),this.heatTile("Chamber",ns.chamber,i.chamber,i.chamberTarget),this.heatTile(i.leftNozzle||i.rightNozzle?"Nozzle (reported)":"Nozzle",ns.nozzle,i.nozzle,i.nozzleTarget,i.leftNozzle||i.rightNozzle?"Reported":void 0),i.nozzleSize?this.readingTile({label:"Nozzle size",icon:ns.print,entity:i.nozzleSize,text:Gr(i.nozzleSize)?`${i.nozzleSize.state} ${Vr(i.nozzleSize)||"mm"}`:"—"}):K])}
      ${this.tiles("Fans",[this.fanTile("Part cooling",i.coolingFan),this.fanTile("Auxiliary",i.auxFan),this.fanTile("Chamber",i.chamberFan),this.fanTile("Heatbreak",i.heatbreakFan)])}
      ${this.tiles("Power & cost",this.powerTiles(i,r))}
      ${this.context.powerChart()}
      ${vt({label:"Print history",secondary:"Time and electricity cost of each print",icon:ve.history,onClick:()=>this.context.open("history")})}
      ${this.group("Machine",[f.length?K:this.dataRow("Printer messages",i.hms?"No active messages":"Message sensor not available",i.hms?.entity_id),this.dataRow("Updated",ra(cn(i),l),i.printer.entity_id),this.dataRow("Online",hn(i.online?.state),i.online?.entity_id),this.optionalRow("Active nozzle",i.activeNozzle),this.optionalRow("Left nozzle filament",i.leftTray,this.extruderText(i.leftTray,i.leftFilament)),this.optionalRow("Right nozzle filament",i.rightTray,this.extruderText(i.rightTray,i.rightFilament)),this.optionalRow("Filament change",i.filamentChange),this.dataRow("Door","on"===i.door?.state?"Open":"off"===i.door?.state?"Closed":"—",i.door?.entity_id),this.optionalRow("Top cover",i.topCover,"on"===i.topCover?.state?"Open":"Closed"),this.dataRow("Filament sensor","on"===i.filament?.state?"Filament present":"off"===i.filament?.state?"No filament":"—",i.filament?.entity_id),this.dataRow("Firmware update","on"===i.firmware?.state?"Available":"off"===i.firmware?.state?"Up to date":"—",i.firmware?.entity_id),this.dataRow("Wi-Fi signal",i.wifi?`${i.wifi.state} ${Vr(i.wifi)}`:"—",i.wifi?.entity_id),this.dataRow("IP address",i.ip?.state??"—",i.ip?.entity_id),this.dataRow("Serial",i.serial??"—",i.printer.entity_id),this.dataRow("Connection","bambu_cloud"===i.mqttMode?.state?"Bambu Lab cloud":hn(i.mqttMode?.state),i.mqttMode?.entity_id),i.helper?this.dataRow("Bambu Control",Pr(i.helper)??"Ready"):K,this.dataRow("SD card",hn(i.sdCard?.state),i.sdCard?.entity_id),this.optionalRow("Storage",i.storageFree,this.storageText(i)),this.optionalRow("Last timelapse",i.lastTimelapse,i.lastTimelapse?.state),this.optionalRow("Print snapshot",i.printSnapshot,sa(Hr(i.printSnapshot?.state),t)),this.optionalRow("Laser or cutter material",i.laserMaterial,i.laserMaterial?.state),this.optionalRow("Laser check-in remaining",i.laserCheckIn,`${i.laserCheckIn?.state??""} ${Vr(i.laserCheckIn)}`.trim()),this.dataRow("Tool module",hn(i.toolModule?.state),i.toolModule?.entity_id),this.dataRow("Developer LAN","on"===i.lanMode?.state?"On":"off"===i.lanMode?.state?"Off":"—",i.lanMode?.entity_id),this.dataRow("Total usage (reported)",i.totalUsage?`${i.totalUsage.state} ${Vr(i.totalUsage)}`:"—",i.totalUsage?.entity_id),this.dataRow("Chamber light",hn(i.chamberLight?.state),i.chamberLight?.entity_id),this.dataRow("Heatbed light",hn(i.heatbedLight?.state),i.heatbedLight?.entity_id)],{icon:"mdi:printer-3d"})}
      ${this.group("AMS",[...i.ams.map(e=>this.dataRow(e.label,`${e.trays.filter(e=>!e.empty).length} loaded · ${Xn(Wr(e.temperature),t)} · ${ea(Wr(e.humidity),t)}${e.active?" · active":""}${e.drying?" · drying":""}`)),...i.ams.flatMap(e=>e.drying?[this.optionalRow(`${e.label} drying`,e.dryingTemperature,[Gr(e.dryingFilament)?e.dryingFilament?.state:null,`${e.dryingTemperature?.state} ${Vr(e.dryingTemperature)||"°C"}`,Gr(e.dryingDuration)?`${e.dryingDuration?.state} ${Vr(e.dryingDuration)||"h"}`:null].filter(Boolean).join(" · "))]:[]),...i.external.map(e=>this.dataRow(e.label,e.empty?"Empty":`${e.name}${e.active?" · active":""}`,e.id))],{icon:ns.filament})}
      <p class="hint">
        Readings are reported by the Bambu Lab integration. HMS, fan and
        temperature values can lag the printer display. Cost is an estimate from
        recorded power and tariff history, not a billing meter.
      </p>
    </div>`}}const ks={task_occupied:"a print or another task is running",insufficient_power:"there is not enough power",insufficient_power_need_plugin_power:"the AMS needs its own power adapter",ams_busy:"the AMS is busy",filament_at_ams_outlet:"filament is in the AMS outlet; unload it first",filament_at_ams_outlet_manual_unload:"filament is in the AMS outlet; pull it out by hand",initiating_drying:"drying is already starting",drying_in_progress:"it is already drying",closing_drying:"drying is still stopping",not_supported_in_2d_mode:"drying is not available in 2D mode",upgrading:"a firmware update is running"},_s=e=>e.map(e=>ks[e]??"unknown reason").join("; "),zs=({remain:e,remainEnabled:t})=>t&&null!==e&&e>=0?Math.min(100,e):null,Ss=e=>null===e.nozzleMin||null===e.nozzleMax,Cs=e=>e.unknown||!e.type?e.name:`${mn(e.color)} ${e.type}`.trim().replace(/^./,e=>e.toUpperCase()),Ts=e=>W`<span
  class="tray-swatch ${e.empty?"empty":e.colors.length?"":"none"}"
  style=${pn(e.empty?[]:e.colors)}
  aria-hidden="true"
></span>`;class Ms{constructor(e,t){this.host=e,this.context=t,this.spoolId="",this.filamentTarget="",this.filamentsLoading=!1,this.filamentsError=""}reset(){this.closed(),this.filaments=void 0,this.filamentsError="",this.filamentsLoading=!1}closed(){this.dryingPlan=void 0,this.filamentDraft=void 0}guard(){return this.filamentDraft?.dirty?{dirty:!0,message:"Discard the filament changes?",discard:()=>{this.filamentDraft=void 0}}:void 0}view(e){const t=this.context.printer();if("ams"===e)return{title:"Filament",content:t?this.filamentPage(t):os(),wide:!0};if(!t)return{title:"Printer",content:os()};switch(e){case"tray":return this.spoolView(t);case"drying":return this.dryingView(t);default:return this.filamentView(t)}}filamentPage(e){if(!1===this.context.config()?.show_ams)return W`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;const{nozzles:t,units:i,spools:r}=wa(e),n=ss(this.context.config()),a="ready"===za(e),o=e=>e.filter(e=>!e.empty||e.active||n&&a&&!!e.deviceId),s=o(r),l=n&&a?this.changeReason(e):null,c=[...t.map(t=>{const r=o(t.spools);return this.tile(e,{key:t.side??"single",title:t.label,icon:ns.nozzle,units:t.units,spools:r,note:this.nozzleNote(t,i.length+s.length>0),chip:null===t.loaded?lt({label:"Nothing loaded"}):K})}),...i.map(t=>this.tile(e,{key:`ams-${t.index}`,title:va(t)?`${t.label} · Track switch`:t.label,icon:ns.filament,units:[t],spools:[],note:va(t)?"Feeds both nozzles":"Nozzle unknown"})),...s.length?[this.tile(e,{key:"external",title:"External spools",icon:ns.filament,units:[],spools:s,note:"Nozzle unknown"})]:[]];return W`<div class="modal-content">
      ${n?cs(e):K} ${n?this.context.question():K}
      ${l?W`<p class="hint">${l}</p>`:K}
      ${c.length?W`<div class="feeds">${c}</div>`:W`<div class="empty-state">
        <strong>No AMS detected</strong>
        <span>This printer has not reported an AMS unit or an external spool.</span>
      </div>`}
      ${e.ams.some(({trays:e})=>e.some(e=>!e.empty&&0===zs(e)))?W`<p class="hint">The AMS estimates how much is left. 0% does not mean that the tray is empty.</p>`:K}
    </div>`}changeReason(e){if(!Qa(e))return"Home Assistant cannot load or unload filament on this printer model. Use the printer's screen.";const t=hs(e);return t&&`Load and unload: ${t.charAt(0).toLowerCase()}${t.slice(1)}`}nozzleNote({units:e,spools:t,loaded:i},r){return i&&"unit"in i&&!e.includes(i.unit)?`Loaded from ${i.unit.label}, tray ${i.tray.slot}`:e.length||t.length||r?"":"No AMS connected"}tile(e,t){const{units:i,spools:r}=t,[n,...a]=i,o=n&&!a.length?n:null,s=o&&!t.title.startsWith(o.label)?`From ${o.label}`:"",l=[t.note,s,...o?this.climate(o):[]].filter(Boolean).join(" · "),c=this.problems(e,[...i.flatMap(({trays:e})=>e),...r]);return W`<section class="feed family-surface" data-feed=${t.key} aria-label=${t.title}>
      <div class="feed-head">
        ${ps(t.icon)}
        <div class="feed-title"><h3>${t.title}</h3>${l?W`<small>${l}</small>`:K}</div>
        ${t.chip??K}
      </div>
      ${c.map(e=>W`<p class="control-hint">${e}</p>`)}
      ${i.map(t=>W`
        ${o?K:W`<small class="feed-unit">${[t.label,...this.climate(t)].join(" · ")}</small>`}
        <div class="spool-list">${t.trays.map(i=>this.spoolRow(e,i,`${t.label} tray ${i.slot}`))}</div>
        ${this.dryingRow(e,t)}`)}
      ${r.length?W`<div class="spool-list ${i.length?"more":""}">${r.map(t=>this.spoolRow(e,t,t.label))}</div>`:K}
      ${d=this.filamentTarget,[...r,...i.flatMap(({trays:e})=>e)].some(e=>e.id===d)?this.context.feedback("filament"):K}
      ${i.some(e=>this.isDryingUnit(e))?this.context.feedback("drying"):K}
    </section>`;var d}climate(e){const t=this.context.format(),i=Wr(e.temperature),r=Wr(e.humidity),n=Gr(e.status)&&"idle"!==e.status?.state?hn(e.status?.state):"";return[null===i?"":`${Kn(i,0,t)} ${Vr(e.temperature)||"°C"}`,null===r?"":`${ea(r,t)} humidity`,n].filter(Boolean)}problems(e,t){return ss(this.context.config())&&Pa(e)&&Qa(e)?[...new Set(t.filter(e=>!Ss(e)).map(t=>t.loaded?so(e,t):no(e,t)).filter(e=>!!e))]:[]}spoolRow(e,t,i){const r=ss(this.context.config()),n=r&&"ready"===za(e),a=this.context.format(),o=t.empty?null:zs(t),s=t.active&&sn(on(e))&&!Ro(e),l="slot"in t?`Tray ${t.slot}`:t.nozzle?"External spool":t.label,c=t.empty?l:Cs(t),d=null===o?"Amount unknown":`${ea(o,a)} left`,h=t.empty?"slot"in t||!n?"Empty":"Set its filament before you load it":[s?"Printing":t.loaded?"In the nozzle":"","slot"in t?"":l,n&&Ss(t)?"Set its filament first":d].filter(Boolean).join(" · "),p=this.context.commands.pending("filament"),m=this.filamentTarget===t.id&&(this.context.commands.pending("filament.load")||this.context.commands.pending("filament.unload"));return W`<div class="spool-row ${t.loaded?"loaded":""}">
      <button
        class="spool-open"
        type="button"
        title=${t.empty?i:`${i}: ${t.name}`}
        aria-label=${`${i}: ${t.empty?"empty":`${c}, ${t.name}`}. ${h}. Open filament details`}
        aria-haspopup="dialog"
        @click=${()=>r?this.openSpool(t.id):this.context.moreInfo(t.id)}
      >
        ${Ts(t)}
        <span class="tray-copy"><strong>${c}</strong><small>${h}</small></span>
      </button>
      ${!n||!Qa(e)||t.empty&&!t.loaded?K:t.loaded?st({label:"Unload",ariaLabel:`Unload ${i}`,hasPopup:"dialog",pending:m,pendingLabel:"Unloading…",disabled:p||!lo(e,t),onClick:()=>this.askUnload(t,i)}):st({label:"Load",ariaLabel:`Load ${i}`,hasPopup:"dialog",pending:m,pendingLabel:"Loading…",disabled:p||!ao(e,t),onClick:()=>this.askLoad(t,i)})}
    </div>`}isDryingUnit(e){return this.dryingUnit?.index===e.index&&this.dryingUnit.deviceId===e.deviceId}dryingRow(e,t){const i=ss(this.context.config())&&!!t.deviceId&&null!==uo(t)&&"ready"===za(e);if(!i&&!t.drying)return K;const{commands:r}=this.context,n=Wr(t.dryingTemperature)??Wr(t.temperature),a=t.dryingRemaining&&t.dryingRemaining>0?`${ta(6e4*t.dryingRemaining)} left`:"",o=fo(t),s=t.drying?[null===n?"":`${Kn(n,0,this.context.format())} ${Vr(t.dryingTemperature??t.temperature)||"°C"}`,a].filter(Boolean).join(", "):o.length?`Cannot dry: ${_s(o)}`:"",l=this.isDryingUnit(t);return ft({label:t.drying?"Drying":"Not drying",icon:ns.drying,tone:t.drying?"warning":void 0,secondary:s,className:"drying-row",control:i?t.drying?st({label:"Stop drying",ariaLabel:`Stop drying ${t.label}`,pending:l&&r.pending("drying.stop"),pendingLabel:"Stopping…",disabled:r.pending("drying"),onClick:()=>{this.dryingUnit={index:t.index,deviceId:t.deviceId},r.send(function(e){return e.deviceId?Za("drying.stop",`Stop drying ${e.label}`,"stop_filament_drying",{device_id:e.deviceId},{allowed:t=>Sa(t)&&!!vo(t,e)?.drying,confirmed:t=>{const i=vo(t,e);return Sa(t)&&!!i&&Gr(i.dryingSensor)&&!i.drying},timeoutMs:6e4}):null}(t))}}):st({label:"Dry",ariaLabel:`Dry filament in ${t.label}`,hasPopup:"dialog",pending:l&&r.pending("drying.start"),pendingLabel:"Starting…",disabled:r.pending("drying")||!go(e,t),onClick:()=>this.openDrying(t)}):K})}send(e,t){this.filamentTarget=e.id,this.context.commands.send(t)}askLoad(e,t){const i=this.context.printer(),r=i&&function(e,t,i){const r={allowed:e=>{const i=Ja(e,t.id);return!!i&&ao(e,i)&&i.filamentId===t.filamentId},confirmed:e=>Sa(e)&&(Ca(e)||!!Ja(e,t.id)?.loaded),confirmedLate:e=>Sa(e)&&!!Ja(e,t.id)?.loaded},n={id:"filament.load",label:`Load ${i}`};return Ar(e,"load_filament")?Nr(e,{...n,feature:"load_filament",service:"load_filament",data:{tray:t.id},...r}):Za(n.id,n.label,"load_filament",{entity_id:t.id},{...r,timeoutMs:45e3,hint:Xa})}(i,e,t);if(!i||!r)return;const n=eo(i,e),a=n?.loaded;this.context.confirm({title:`Load ${Cs(e)}?`,body:[`The ${(n?.label??"Nozzle").toLowerCase()} heats up, and the filament from ${"slot"in e?t:`the ${t.toLowerCase()}`} goes in. It takes a few minutes.`,a?"unit"in a?`${Cs(a.tray)} from ${a.unit.label} tray ${a.tray.slot} comes out first.`:`${Cs(a.spool)} comes out first. Someone has to pull it out at the printer.`:"","slot"in e?"":"Someone has to be at the printer and feed it in."].filter(Boolean).join(" "),action:"Load",icon:ns.load,command:r,onSend:()=>{this.filamentTarget=e.id}})}askUnload(e,t){const i=this.context.printer(),r=i&&function(e,t,i){const r=oo(e,t),n=e=>{const i=Ja(e,t.id);return Sa(e)&&!!i?.reported&&!i.loaded},a={allowed:e=>{const i=Ja(e,t.id);return!!i&&lo(e,i)&&oo(e,i)===r},confirmed:e=>Sa(e)&&Ca(e)||n(e),confirmedLate:n},o={id:"filament.unload",label:`Unload ${i}`};if(r)return Nr(e,{...o,feature:"unload_filament",service:"unload_filament",data:{nozzle:r},...a});const s="deviceId"in t?t.deviceId:io(e,t)?.deviceId;return s?Za(o.id,o.label,"unload_filament",{device_id:s},{...a,timeoutMs:45e3,hint:Xa}):null}(i,e,t);if(!i||!r)return;const n=to(i,e)??eo(i,e);this.context.confirm({title:`Unload the ${(n?.label??"Nozzle").toLowerCase()}?`,body:`The nozzle heats up, and ${Cs(e)} ${"slot"in e?`goes back to ${t}. It takes a few minutes.`:"comes loose. Someone has to be at the printer and pull it out."}`,action:"Unload",icon:ns.unload,command:r,onSend:()=>{this.filamentTarget=e.id}})}openSpool(e){this.spoolId=e,this.context.open("tray")}spool(){const e=this.context.printer(),t=e&&Ya(e).find(e=>e.id===this.spoolId);if(!e||!t)return null;const i=e.ams.find(e=>e.trays.some(e=>e.id===t.id));return{spool:t,label:"slot"in t?`${i?.label??"AMS"} tray ${t.slot}`:t.label}}spoolView(e){const t=this.spool();if(!t)return{title:"Filament",content:ct({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:i,label:r}=t,n=this.context.format(),a=zs(i),o="ready"===za(e),s=hs(e),l=null===i.nozzleMin||null===i.nozzleMax?null:[i.nozzleMin,i.nozzleMax].map(e=>Kn(e,0,n)),c="dryTemperature"in i?i.dryTemperature:null,d=i.empty?[]:[Rt({label:"Type",icon:ns.filament,value:i.type||"Not set"}),...null===l?[]:[Rt({label:"Nozzle temperature",shortLabel:"Nozzle",icon:ns.nozzle,value:l[0],unit:"°C",note:`to ${l[1]} °C`})],...null===c?[]:[Rt({label:"Drying advice",icon:ns.drying,value:Kn(c,0,n),unit:"°C",note:"dryHours"in i&&i.dryHours?`for ${i.dryHours} h`:void 0})],Rt({label:"Bambu tag",icon:"mdi:nfc-variant",value:i.tagged?"Yes":"No"})],h=o?s??(Qa(e)?i.loaded?so(e,i):no(e,i):"Home Assistant cannot load or unload filament on this printer model. Use the printer's screen."):"offline"===za(e)?"The printer is offline. Commands return when it reconnects.":ls(e);return{title:r,content:W`<div class="modal-content">
        <section class="spool-hero family-surface" aria-label=${r}>
          <div class="spool-head">
            ${Ts(i)}
            <span class="tray-copy"><strong>${i.empty?"No filament":i.name}</strong>
              ${null!==a?W`<small>${Kn(a,0,n)}% left</small>`:K}</span>
            ${i.active?lt({label:"Active",tone:"accent"}):i.loaded?lt({label:"In nozzle",tone:"neutral"}):K}
            <button
              class="family-icon-button" type="button" title="Entity details" aria-label="Entity details"
              @click=${()=>this.context.moreInfo(i.id)}
            ><ha-icon .icon=${ve.details} aria-hidden="true"></ha-icon></button>
          </div>
          ${null!==a?et({value:a,label:"Filament left",valueText:`${a}%`}):K}
          ${o?W`<div class="spool-actions">${this.spoolActions(e,i,r)}</div>`:K}
        </section>
        ${d.length?W`<div class="family-tile-grid">${d}</div>`:K}
        ${h?W`<p class="hint">${h}</p>`:K}
        ${!o||i.empty||i.loaded||h?K:W`<p class="hint">Loading heats the nozzle${eo(e,i)?.loaded?" and swaps out the filament that is in it now":""}. It takes a few minutes.</p>`}
        ${this.context.feedback("filament")}
      </div>`}}spoolActions(e,t,i){const r=this.context.commands.pending("filament"),n=e=>this.filamentTarget===t.id&&this.context.commands.pending(e);return[t.loaded?st({label:"Unload",icon:ns.unload,hasPopup:"dialog",pending:n("filament.unload"),pendingLabel:"Unloading…",disabled:r||!lo(e,t),onClick:()=>this.askUnload(t,i)}):st({label:"Load",icon:ns.load,emphasis:"primary",hasPopup:"dialog",pending:n("filament.load"),pendingLabel:"Loading…",disabled:r||!ao(e,t),onClick:()=>this.askLoad(t,i)}),"slot"in t&&!t.empty?st({label:"Read tag",icon:"mdi:nfc-variant",pending:n("filament.tag"),pendingLabel:"Sending…",disabled:r||!Pa(e)||t.loaded,onClick:()=>this.send(t,function(e,t){return Za("filament.tag",`Read tag of ${t}`,"read_rfid",{entity_id:e.id},{allowed:t=>Pa(t)&&!Ja(t,e.id)?.loaded})}(t,i))}):K,t.tagged||!e.deviceId||"slot"in t&&t.empty?K:st({label:"Set filament",icon:ve.edit,hasPopup:"dialog",pending:n("filament.set"),pendingLabel:"Saving…",disabled:r||!mo(e,t),onClick:()=>this.openFilament(t)})]}openFilament(e){this.filamentDraft={id:e.filamentId,color:e.color||"#ffffff",dirty:!1},this.context.open("filament"),this.loadFilaments()}async loadFilaments(){const e=this.context.hass(),t=this.context.printer()?.deviceId;if(e&&t&&!this.filaments&&!this.filamentsLoading){this.filamentsLoading=!0,this.filamentsError="",this.host.requestUpdate();try{const r=await e.callService("bambu_lab","get_filament_data",{device_id:t},void 0,!1,!0);if(this.context.printer()?.deviceId!==t)return;const n=(i=r?.response,i&&"object"==typeof i?Object.entries(i).flatMap(([e,t])=>{const i=t&&"object"==typeof t?t:{},r=Br(i.nozzle_temperature_range_low),n=Br(i.nozzle_temperature_range_high),a=String(i.filament_type??"").trim(),o=String(i.name??"").trim();return o&&a&&null!==r&&null!==n&&r>0&&n>=r?[{id:e,name:o,type:a,min:r,max:n}]:[]}).sort((e,t)=>e.type.localeCompare(t.type)||e.name.localeCompare(t.name)):[]);n.length?this.filaments=n:this.filamentsError="The Bambu Lab integration returned no filaments."}catch(e){this.filamentsError=vr(e)}finally{this.filamentsLoading=!1,this.host.requestUpdate()}var i}}filamentView(e){const t=this.spool(),i=this.filamentDraft;if(!t||!i)return{title:"Set filament",content:ct({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:r,label:n}=t,a=this.filaments?.find(e=>e.id===i.id),o=[...new Set((this.filaments??[]).map(e=>e.type))],s=mo(e,r),l=e=>{this.filamentDraft={...i,...e,dirty:!0},this.host.requestUpdate()};return{title:`Set filament · ${n}`,equalFooter:!0,content:W`<div class="modal-content">
        ${s?K:ct({message:"Filament can be set when no print or filament change is running.",tone:"warning"})}
        ${this.filamentsError?dt({state:"error",message:this.filamentsError,onRetry:()=>{this.loadFilaments()}}):this.filaments?W`<div class="form-field">
                <label for="filament-choice">Filament</label>
                <select id="filament-choice" @change=${e=>l({id:e.target.value})}>
                  ${a?K:W`<option value="" selected disabled>Choose a filament</option>`}
                  ${o.map(e=>W`<optgroup label=${e}>
                    ${this.filaments.filter(t=>t.type===e).map(e=>W`<option value=${e.id} ?selected=${e.id===i.id}>${e.name}</option>`)}
                  </optgroup>`)}
                </select>
              </div>
              <div class="form-field">
                <label for="filament-color">Colour</label>
                <input id="filament-color" type="color" .value=${i.color}
                  @input=${e=>l({color:e.target.value})} />
              </div>
              ${a?W`<p class="hint">${a.type} · nozzle ${a.min}–${a.max} °C</p>`:K}`:dt({state:"loading",message:"Loading filaments…"})}
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.context.leave()})}
        ${st({label:"Save",icon:ve.check,emphasis:"primary",disabled:!a||!s||!(i.dirty||!r.filamentId),onClick:()=>{const e=a&&function(e,t,i,r){const n=/^#([0-9a-f]{6})$/i.exec(i)?.[1];return n?Za("filament.set",`Set filament of ${r}`,"set_filament",{entity_id:e.id,tray_info_idx:t.id,tray_color:`${n.toUpperCase()}FF`,tray_type:t.type,nozzle_temp_min:t.min,nozzle_temp_max:t.max},{allowed:t=>{const i=Ja(t,e.id);return!!i&&mo(t,i)},confirmed:r=>{const n=Ja(r,e.id);return n?.filamentId===t.id&&n.color.toLowerCase()===i.toLowerCase()},timeoutMs:3e4}):null}(r,a,i.color,n);e&&(this.filamentDraft={...i,dirty:!1},this.context.leave(),this.send(r,e))}})}`}}openDrying(e){this.dryingUnit={index:e.index,deviceId:e.deviceId};const{temperature:t,hours:i,rotate:r}=yo(e);this.dryingPlan={temperature:t,hours:i,rotate:r},this.context.open("drying")}dryingView(e){const t=this.dryingUnit,i=e.ams.find(e=>e.index===t?.index&&e.deviceId===t?.deviceId),r=this.dryingPlan,n=i?uo(i):null;if(!i||!r||null===n)return{title:"Dry filament",content:ct({message:"This AMS is no longer reported by the printer.",tone:"warning"})};const a=fo(i),o=ds(e),{limit:s,unadvised:l}=yo(i),c=null!=s?.dryTemperature&&r.temperature>s.dryTemperature,d=e=>{this.dryingPlan={...r,...e},this.host.requestUpdate()},h=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));return{title:`Dry filament · ${i.label}`,equalFooter:!0,content:W`<div class="modal-content">
        ${o?ct({message:o,tone:"warning"}):i.drying?ct({message:`${i.label} is already drying.`,tone:"neutral"}):a.length?ct({title:"Drying cannot start",message:`Reported by the AMS: ${_s(a)}.`,tone:"warning"}):K}
        <section class="group family-surface control-group">
          ${ft({label:"Temperature",className:"stepper-row",icon:"mdi:thermometer",secondary:`45–${n} °C for this unit`,control:ut({label:"Drying temperature",value:String(r.temperature),unit:"°C",canDecrease:r.temperature>ka,canIncrease:r.temperature<n,onStep:e=>d({temperature:h(r.temperature+5*e,ka,n)}),field:{value:r.temperature,min:ka,max:n,step:1,onChange:e=>d({temperature:h(e,ka,n)})}})})}
          ${ft({label:"Time",className:"stepper-row",icon:"mdi:timer-outline",secondary:"Up to 24 hours",control:ut({label:"Drying time",value:String(r.hours),unit:"h",canDecrease:r.hours>1,canIncrease:r.hours<24,onStep:e=>d({hours:h(r.hours+e,1,24)})})})}
          ${yt({label:"Turn spools while drying",icon:"mdi:rotate-right",secondary:"Dries more evenly. Spools must be free to turn.",checked:r.rotate,surface:!1,onChange:e=>d({rotate:e})})}
        </section>
        ${c?ct({title:"Hotter than advised",message:`${s.name} in tray ${s.slot} should be dried at ${s.dryTemperature} °C or less. It can soften and stick.`,tone:"warning"}):K}
        ${l.length?W`<p class="hint">No drying advice for ${l.map(e=>`${e.name} in tray ${e.slot}`).join(", ")}, so this starts at the lowest temperature. Check the spool label before raising it.</p>`:s&&!c?W`<p class="hint">Starts from the loaded spools: ${s.name} in tray ${s.slot} sets the ${s.dryTemperature} °C limit.</p>`:K}
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.context.leave()})}
        ${st({label:"Start drying",icon:ns.drying,emphasis:"primary",disabled:!go(e,i)||this.context.commands.pending("drying"),onClick:()=>{const e=function(e,t){const i=uo(e);return!e.deviceId||null===i||t.temperature<ka||t.temperature>i||t.hours<1||t.hours>24?null:Za("drying.start",`Dry ${e.label}`,"start_filament_drying",{device_id:e.deviceId,temp:t.temperature,duration:t.hours,rotate_tray:t.rotate},{allowed:t=>{const i=vo(t,e);return!!i&&go(t,i)},confirmed:t=>!!vo(t,e)?.drying,timeoutMs:6e4})}(i,r);e&&(this.context.leave(),this.context.commands.send(e))}})}`}}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const As=(e,t,i)=>{const r=new Map;for(let n=t;n<=i;n++)r.set(e[n],n);return r},Es=De(class extends Ue{constructor(e){if(super(e),e.type!==Re)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;void 0===i?i=t:void 0!==t&&(r=t);const n=[],a=[];let o=0;for(const t of e)n[o]=r?r(t,o):o,a[o]=i(t,o),o++;return{values:a,keys:n}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){const n=(e=>e._$AH)(e),{values:a,keys:o}=this.dt(t,i,r);if(!Array.isArray(n))return this.ut=o,a;const s=this.ut??=[],l=[];let c,d,h=0,p=n.length-1,m=0,u=a.length-1;for(;h<=p&&m<=u;)if(null===n[h])h++;else if(null===n[p])p--;else if(s[h]===o[m])l[m]=Ee(n[h],a[m]),h++,m++;else if(s[p]===o[u])l[u]=Ee(n[p],a[u]),p--,u--;else if(s[h]===o[u])l[u]=Ee(n[h],a[u]),Ae(e,l[u+1],n[h]),h++,u--;else if(s[p]===o[m])l[m]=Ee(n[p],a[m]),Ae(e,n[h],n[p]),p--,m++;else if(void 0===c&&(c=As(o,m,u),d=As(s,h,p)),c.has(s[h]))if(c.has(s[p])){const t=d.get(o[m]),i=void 0!==t?n[t]:null;if(null===i){const t=Ae(e,n[h]);Ee(t,a[m]),l[m]=t}else l[m]=Ee(i,a[m]),Ae(e,n[h],i),n[t]=null;m++}else Ne(n[p]),p--;else Ne(n[h]),h++;for(;m<=u;){const t=Ae(e,l[u+1]);Ee(t,a[m]),l[m++]=t}for(;h<=p;){const e=n[h++];null!==e&&Ne(e)}return this.ut=o,Le(e,l),V}}),Ps=3e5;function Ls(e){return"overview"===e?120:160}function Ns(e){return`power-${e}`}function Fs(e,t,i,r){const n={start:i,end:r,bucketMs:Ps};return{chartPower:Ii(e,n),chartCurrent:Ii(t,n)}}function Rs(e){return e.map(e=>null!==e.v&&e.v<0?{...e,v:0}:e)}function js(e){const t=e.map(e=>e.v).filter(e=>null!==e&&Number.isFinite(e));return t.length?Math.max(...t):null}function Is(e,t,i){const r=Rs(e.chartPower),n=Rs(e.chartCurrent),a=js(r),o=js(n),s=[`Power and current for the last ${Lt(t,(e.chartEnd-e.chartStart)/36e5,{maximumFractionDigits:1})} hours.`,null===a?"Power unavailable.":`Highest plotted power ${Lt(t,a,{digits:0})} watts.`,null===o?"Current unavailable.":`Highest plotted current ${Lt(t,o,{maximumFractionDigits:2})} amps.`].join(" "),l={id:"power",label:"Power",points:r,curve:"step",intervalMs:Ps,format:e=>function(e,t){return Math.abs(e)>=1e4?Lt(t,e/1e3,{maximumFractionDigits:1,unit:"kW"}):Lt(t,e,{digits:0,unit:"W"})}(e,t)},c={id:"current",label:"Current",points:n,curve:"step",intervalMs:Ps,axis:"secondary",emphasis:"secondary",format:e=>Lt(t,e,{maximumFractionDigits:2,unit:"A"})},d=[...null!==a?[l]:[],...null!==o?[c]:[]];return{id:Ns(i),label:"Power and current",description:s,series:d.length?d:[l,c],domain:{start:e.chartStart,end:e.chartEnd},height:Ls(i),hass:t,axes:{primary:{includeZero:!0,minSpan:100,format:(e,i)=>function(e,t,i){return Math.max(Math.abs(t.min),Math.abs(t.max))>=1e4?Lt(i,e/1e3,{digits:wi(t.step/1e3),unit:"kW"}):Lt(i,e,{digits:wi(t.step),unit:"W"})}(e,i,t)},secondary:{includeZero:!0,minSpan:1,format:(e,i)=>Lt(t,e,{digits:wi(i.step),unit:"A"})}},nowMarker:!1,emptyMessage:"No recorded power data for this period."}}const Ds={success:"mdi:check",warning:"mdi:close",error:"mdi:close"};class Us{constructor(e){this.context=e}view(){return{title:"Print history",content:this.context.printer()?this.content():os(),footer:this.footer(),wide:!0,long:!0}}powerTile(){const{records:e}=this.context,t=this.context.format(),i=this.context.printer();if(!i.power&&!i.current)return K;const r=Qr(i.power),n=en(i.current),a=[null!==r?Yn(r,t):null,null!==n?Jn(n,t):null].filter(e=>!!e).join(" · "),o=W`<button
      class="chart-head"
      type="button"
      aria-haspopup="dialog"
      aria-label="Open power and current history"
      @click=${e=>this.context.open("history",e.currentTarget)}
    >
      ${ps(ns.power)}
      <span class="chart-head-copy">
        <span class="chart-title">Power · 24 h</span>
        <span class="chart-sub">${a||"Recorded printer load"}</span>
      </span>
      <ha-icon .icon=${ve.next} aria-hidden="true"></ha-icon>
    </button>`;if(!e.overview){const t=Ls("overview");return cr({className:"chart-panel",title:o,body:e.overviewLoading?ur({height:t,label:"Loading power history"}):e.overviewError?fr({height:t,state:"error",message:`Could not load power history. ${e.overviewError}`,onRetry:()=>{e.loadOverview(!0)}}):fr({height:t,state:"empty",message:"No recorded power history yet."})})}return this.powerChart(e.overview,"overview",o)}chartPlaceholder(e){const{records:t}=this.context,i=Ls("history");return cr({className:"history-chart",title:e,body:t.historyLoading||t.overviewLoading?ur({height:i,label:"Loading power history"}):t.historyError?fr({height:i,state:"error",message:"Power history is unavailable."}):fr({height:i,state:"empty",message:"No recorded power history yet."})})}powerChart(e,t,i){const r=Is(e,this.context.hass(),t),n=this.context.charts.render(r);return cr({className:"overview"===t?"chart-panel":"history-chart",title:i,readout:n.readout,legend:n.model.empty?K:mr(r.series,{gapNote:"Gaps mean missing data",show:n.model.hasGaps}),body:n.svg})}footer(){const{records:e}=this.context,t=e.history?`Updated ${ra(e.history.loadedAt)}`:e.historyLoading?"Reading recorder history…":"Recorder history";return W`<div class="dialog-footer">
      <small>${t}</small>
      ${st({label:e.historyLoading?"Refreshing…":"Refresh",icon:"mdi:refresh",onClick:()=>{e.loadHistory(!0)},pending:e.historyLoading,pendingLabel:"Refreshing…"})}
    </div>`}content(){const{records:e}=this.context,t=this.context.format(),i=e.history,r=e.overview,n=[...i?.sessions??r?.sessions??[]].sort((e,t)=>t.start-e.start),a=i?.quotes??r?.quotes,o=t=>t?t.open&&e.live&&null!==e.liveStart&&Math.abs(e.liveStart-t.start)<=9e4?Bn(e.live):a?.get(t.start)??null:null,s=n.map(e=>({session:e,quote:o(e)})),l=s.reduce((e,t)=>e+(t.quote?.cost??0),0),c=s.reduce((e,t)=>e+(t.quote?.energy??0),0),d=s.filter(e=>(e.quote?.pricedEnergy??0)>0),h=d.length?d.reduce((e,t)=>e+(t.quote?.cost??0),0)/d.length:null,p=i?.days??this.context.config()?.history_days??7,m=i??r,u=e.historyLoading&&!i;return W`<div class="modal-content">
      <div class="family-tile-grid">
        ${Rt({label:"Total cost",icon:ns.cost,...e.costConfigured?{value:Gn(l,t)}:{value:"Not configured",className:"in-words"},note:`${n.length} print${1===n.length?"":"s"} in ${p} day${1===p?"":"s"}`})}
        ${Rt({label:"Electricity used",icon:ns.power,...fs(Zn(c,t)),note:`${p} day recorder window`})}
        ${Rt({label:"Average per print",icon:"mdi:chart-line-variant",...fs(Gn(h,t)),note:`${d.length} priced print${1===d.length?"":"s"}`})}
        ${Rt({label:"Priced energy",icon:ns.price,...fs(Zn(s.reduce((e,t)=>e+(t.quote?.pricedEnergy??0),0),t)),note:s.some(e=>e.quote?.gaps)?"Some periods were not observed":"Recorder samples"})}
      </div>
      ${m?this.powerChart(m,"history","Power and current · 24 h"):this.chartPlaceholder("Power and current · 24 h")}
      <div class="section-title"><h3>Print sessions</h3></div>
      ${e.historyError?dt({state:"error",message:`Could not load print history. ${e.historyError}`,onRetry:()=>{e.loadHistory(!0)},retrying:e.historyLoading}):u?dt({state:"loading",message:"Reading recorder history…"}):n.length?W`<div class="history-list">
                ${Es(s,({session:e})=>e.start,({session:e,quote:t})=>this.record(e,t))}
              </div>`:W`${dt({state:"empty",message:"No print sessions in this window"})}
                <p class="hint">
                  A session is recorded when the Bambu status moves to prepare
                  or running and ends at finish, failed or idle. The card uses
                  Home Assistant Recorder history only; prints older than the
                  recorder retention are not reconstructed.
                </p>`}
      <p class="hint">
        Estimated from printer power recorded by Home Assistant and the
        electricity price at the time of each print.
        ${this.context.config()?.price_entity?"The tariff sensor is used as recorded; this card adds no fees or VAT.":"No electricity price sensor is configured, so cost cannot be estimated; energy is still shown."}
      </p>
      <p class="hint">
        Sessions that started before the recorder window are marked partial.
        Long telemetry gaps are skipped instead of being filled with stale
        power. Home Assistant Recorder retention (10 days by default) determines
        how far back this list can go; the card can request up to
        ${30} days.
      </p>
    </div>`}record(e,t){const{records:i}=this.context,r=this.context.format(),n="paused"===on(this.context.printer()),a=un(e.open?n?"paused":"printing":e.status),o=e.open?n?"Paused":"In progress":dn(e.status),s=this.context.printTitle(e.task,e.start,e.open?null:e.end)||"Print",l=t&&t.pricedEnergy>0&&i.costConfigured?i.cost(t.cost):i.costConfigured&&t&&t.energy>0?"Unpriced":"—";return W`<details class="print-record family-surface" data-tone=${a}>
      <summary>
        ${ps(e.open&&n?"mdi:pause":Ds[a]??ns.print,a)}
        <span class="record-copy">
          <strong>${s}</strong>
          <small>${o} · ${ta(e.end-e.start)}${e.partialStart||e.partialEnd?" · partial":""}</small>
          <small>${function(e,t={}){return aa(e,t,{weekday:"short",month:"short",day:"numeric"})}(e.start,r)} · ${c=e.start,d=e.end,h=r,`${oa(c,h)}–${oa(d,h)}`}</small>
        </span>
        <span class="record-value">
          <strong>${l}</strong>
          <small>${t?Zn(t.energy,r):"No energy sensor"}</small>
        </span>
        <ha-icon class="record-chevron" .icon=${ve.expand} aria-hidden="true"></ha-icon>
      </summary>
      <div class="record-details">
        <p>
          Started ${sa(e.start,r)}${e.open?" · still in progress":` · ended ${sa(e.end,r)}`}
        </p>
        ${null!==t?.averagePrice&&t?W`<p>
              Average tariff
              ${Vn(t.averagePrice,r)}
              ${i.priceUnit}
            </p>`:K}
        ${t&&t.unpricedEnergy>0?W`<p>
              ${Zn(t.unpricedEnergy,r)} had no recorded tariff.
            </p>`:K}
        ${t?.gaps?W`<p class="warn">
              Some time was not observed. This estimate is partial.
            </p>`:K}
        ${e.partialStart?W`<p class="warn">
              The print started before the recorder window.
            </p>`:K}
        ${e.partialEnd?W`<p class="warn">
              The printer stopped reporting before this session ended.
            </p>`:K}
        ${i.costConfigured?K:W`<p>
              Select a power (or energy) sensor and a price sensor in the card
              editor to estimate cost.
            </p>`}
      </div>
    </details>`;var c,d,h;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}}const Os={},qs=De(class extends Ue{constructor(){super(...arguments),this.ot=Os}render(e,t){return t()}update(e,[t,i]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return V}else if(this.ot===t)return V;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,i)}}),Hs=e=>e.currentTarget;function Bs(e,t,i){const r=e.usable(i);return W`<span class="print-art">${r?W`<img src=${r} alt="" loading="lazy" decoding="async" @error=${()=>e.failed(r)} />`:W`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span>`}class Ws{constructor(e,t){this.host=e,this.context=t,this.query="",this.filter=wo,this.missing=null,this.videoId=""}closed(){this.query="",this.filter=wo,this.missing=null}lookFor(e,t){this.missing={task:e,began:t}}view(e){const t=this.context.printer();return"timelapse"===e?this.videoView():t?{title:"Prints",content:this.content(t),footer:vt({label:"Print history and cost",icon:ve.history,surface:!1,className:"history-row",onClick:e=>this.context.open("history",Hs(e))}),wide:!0,long:!0}:{title:"Prints",content:os()}}content(e){const{library:t}=this.context,{list:i,loading:r,error:n}=t,a=as(e,this.context.config()),o=a&&e.helper?Pr(e.helper):null,{missing:s}=this,l=s&&i&&!r&&!t.named(s.task,s.began)?`“${t.title(s.task,s.began)}” ${t.file(s.task)?"has several plates. Choose one.":"is not among the saved prints. Choose another one."}`:null;return W`<div class="modal-content">
      ${a?this.startRow(e):K}
      ${o?ct({title:"No print can start now",message:o,tone:"warning"}):K}
      ${l?ct({message:l}):K}
      ${n?dt({state:"error",message:n,onRetry:()=>{t.load()},retrying:r}):K}
      ${i&&(i.prints.length||i.timelapses.length)?this.results(i,a):n?K:dt(r||!i?{state:"loading",message:"Reading saved prints…"}:{state:"empty",message:"No saved prints yet. A print appears here after Home Assistant has seen it once."})}
      ${i?.skipped?W`<p class="hint">${1===i.skipped?"One saved file":`${i.skipped} saved files`} could not be read.</p>`:K}
    </div>`}startRow(e){const t=e.helper?.start,i=Ir(t)?this.context.library.started():null;return i?vt({label:`Starting ${this.context.library.startTitle()}`,secondary:Ho(t,this.context.format()).text,icon:"mdi:play",tone:"accent",onClick:e=>this.context.choosePrint(i,Hs(e))}):K}results(e,t){const i=function({prints:e,timelapses:t}){const i=zo(e),r=e.some(e=>_o(e).some(e=>!i.includes(e))),n=[{value:wo,label:"All"},...i.map(e=>({value:`material:${e}`,label:e})),...r?[{value:$o,label:"Other"}]:[]],a=n.length>2?n:n.slice(0,1);return t.length?[...a,{value:ko,label:"Timelapses"}]:a.length>1?a:[]}(e),r=i.some(({value:e})=>e===this.filter)?this.filter:e.prints.length?wo:ko,n=r===ko,a=this.context.format(),o=n?e.timelapses.length:e.prints.length,s=(n?"timelapse":"print")+(1===o?"":"s"),l=n?(c=e.timelapses,d=this.query,c.filter(({title:e})=>Co(d,e))):function(e,t,i){const r=i===$o?zo(e):[];return e.filter(e=>{const n=_o(e);return(i===$o?n.some(e=>!r.includes(e)):!i.startsWith("material:")||n.includes(i.slice(9)))&&Co(t,e.title,e.plate_name,...n)})}(e.prints,this.query,r);var c,d;return W`<div class="family-search print-search">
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
      ${i.length?gt({label:"Show",options:i,value:r,className:"pill-choice",onChange:e=>{this.filter=e,this.host.requestUpdate()}}):K}
      <p class="family-visually-hidden" role="status">${l.length} of ${o} ${s} shown</p>
      ${l.length?qs([e,this.query,r,t,this.context.library.broken,this.context.library.linked,JSON.stringify(a)],()=>W`<div class="print-grid">${n?Es(l,({id:e})=>e,e=>this.videoTile(e)):Es(l,({path:e,plate:t})=>`${t} ${e}`,i=>this.printTile(i,e,t))}</div>`):dt({state:"empty",message:this.query.trim()?`Nothing found for “${this.query.trim()}”.`:"Nothing here yet."})}`}printTile(e,t,i){const r=Mo(e,t.prints),n=i?(({problem:e})=>e&&"not_ready"!==e.code?/^.*?[.!?](?=\s|$)/.exec(e.message)?.[0]??e.message:"")(e):"",a=[...new Set(e.filaments.map(({color:e})=>e).filter(e=>!!e))];return W`<button
      class="print-tile family-surface ${n?"unfit":""}"
      type="button"
      title=${[e.title,r,e.problem?.message].filter(Boolean).join("\n")}
      aria-haspopup="dialog"
      @click=${t=>this.context.choosePrint(e,Hs(t))}
    >
      ${Bs(this.context.library,ns.print,e.picture)}
      <span class="print-copy">
        <strong>${e.title}</strong>
        ${r?W`<small class="print-plate">${r}</small>`:K}
        <small class="print-facts">
          ${e.seconds?W`<span>${ta(1e3*e.seconds)}</span>`:K}
          ${e.grams?W`<span>${Io(e.grams,this.context.format())}</span>`:K}
          <span>${a.slice(0,4).map(e=>W`<i class="color-dot" style=${pn([e])}></i>`)}${_o(e).join(", ")}</span>
        </small>
        ${n?W`<small class="print-problem">${n}</small>`:K}
      </span>
    </button>`}videoFacts({saved_at:e,size:t}){const i=this.context.format(),r=Hr(e);return[null===r?"":`Saved ${pa(r,Date.now(),i)}`,`${Kn(t/1e6,t<1e7?1:0,i)} MB`].filter(Boolean)}videoTile(e){return W`<button
      class="print-tile video family-surface"
      type="button"
      title=${e.title}
      aria-haspopup="dialog"
      @click=${t=>{this.videoId=e.id,this.context.open("timelapse",Hs(t))}}
    >
      ${Bs(this.context.library,ns.timelapse,e.picture)}
      <span class="print-copy">
        <strong>${e.title}</strong>
        <small class="print-facts">${this.videoFacts(e).map(e=>W`<span>${e}</span>`)}</small>
      </span>
    </button>`}videoView(){const{library:e}=this.context,t=e.list?.timelapses.find(({id:e})=>e===this.videoId);if(!t)return{title:"Timelapse",content:ct({message:"This timelapse is no longer saved in Home Assistant.",tone:"warning"})};const i=e.usable(t.url);return{title:t.title,wide:!0,content:W`<div class="modal-content">
        ${i?W`<video
              class="timelapse"
              src=${i}
              poster=${Qe(e.usable(t.picture)||void 0)}
              controls
              autoplay
              playsinline
              .muted=${!0}
              @error=${()=>e.failed(i)}
            ></video>`:e.loading?dt({state:"loading",message:"Opening the video…"}):ct({message:"The video cannot be played here.",tone:"warning",body:W`<a class="video-link" href=${t.url} target="_blank" rel="noreferrer">Open the file</a>`})}
        <p class="hint">${this.videoFacts(t).join(" · ")}</p>
      </div>`}}}const Gs=[{value:"auto",label:"Auto"},{value:"on",label:"On"},{value:"off",label:"Off"}],Vs="External spool",Ks=e=>e.replace(/^./,e=>e.toUpperCase()),Zs=({type:e,color:t})=>Ks(`${mn(t)} ${e}`.trim()),Ys=({problem:e})=>!!e&&"not_ready"!==e.code,Js=e=>W`<p class="start-line warning">
  ${ps("mdi:alert-outline","warning")}<span>${e}</span>
</p>`,Qs=(e,t=!1)=>W`<span
  class="tray-swatch ${t?"empty":e?"":"none"}"
  style=${pn(!t&&e?[e]:[])}
  aria-hidden="true"
></span>`;function Xs(e,t){const{commands:i}=t,r=Ho(e.helper?.start,t.format()),n=ss(t.config())?function(e){const{helper:t}=e;if(!t||!t.start.id||!Dr(t.start))return null;const{id:i}=t.start;return{id:"start.cancel",label:"Cancel",domain:wr,service:"cancel_start",data:{device_id:t.deviceId,start_id:i},allowed:e=>e.helper?.start.id===i&&Dr(e.helper.start),confirmed:e=>e.helper?.start.id!==i||!Ir(e.helper.start)}}(e):null;return W`${et({value:r.value,label:"Start of the print",valueText:r.text,role:"progressbar",className:"progress-meter"})}
    ${n||i.pending("start.cancel")?W`<div class="hero-actions">${st({label:"Cancel",ariaLabel:"Cancel the start",pending:i.pending("start.cancel"),pendingLabel:"Cancelling…",onClick:()=>{i.send(n)}})}</div>`:K}`}class el{constructor(e,t){this.host=e,this.context=t,this.print=null,this.plan=null,this.error="",this.loading=!1,this.generation=0,this.plannedFor="",this.earlierStart="",this.trays=new Map,this.moved=new Set,this.bedLeveling="auto",this.flowCalibration="auto",this.timelapse=!0,this.plateIsEmpty=!1,this.confirmAgain=!1}choose(e){this.closed(),this.context.commands.dismiss("start.print"),this.print=e;const t=this.context.printer(),i=t?.helper?.start;this.earlierStart=!i||Ir(i)&&!Go(t)?"":i.id}closed(){this.generation++,this.print=null,this.plan=null,this.error="",this.loading=!1,this.plannedFor="",this.trays.clear(),this.moved.clear(),this.bedLeveling="auto",this.flowCalibration="auto",this.timelapse=!0,this.plateIsEmpty=!1,this.confirmAgain=!1}settle(){const e=this.context.printer();if(!e||!this.print)return;if(this.mine(e)&&Go(e))return void this.context.leave(1/0);if(!as(e,this.context.config())||this.underWay(e))return;const t=Do(e);t!==this.plannedFor&&this.load(e,t)}mine(e){const t=e.helper?.start;return!!t&&!!this.print&&jo(t,this.print)&&t.id!==this.earlierStart}underWay(e){return this.context.commands.pending("start.print")||this.mine(e)&&Ir(e.helper?.start)}async load(e,t){const i=this.context.hass(),{print:r}=this;if(!i||!e.helper||!r)return;const n=++this.generation;this.plannedFor=t,this.loading=!0,this.error="",this.plateIsEmpty&&(this.confirmAgain=!0),this.plateIsEmpty=!1,this.host.requestUpdate();try{const t=await((e,t,i)=>Lr(e,{type:`${wr}/plan`,device_id:t.deviceId,path:i.path,plate:i.plate}))(i,e.helper,r);n===this.generation&&this.apply(t)}catch(e){n===this.generation&&(this.error=vr(e))}n===this.generation&&(this.loading=!1,this.host.requestUpdate())}apply(e){this.plan=e;const t=this.trays;this.trays=function(e,t){return new Map(e.filaments.flatMap(({filament:e,trays:i,suggested:r})=>{const n=[t.get(e),r].find(e=>i.some(t=>t.fits&&t.entity_id===e));return n?[[e,n]]:[]}))}(e,t);for(const[e,i]of t)this.trays.get(e)!==i&&this.moved.add(e)}isCurrent(e){return!!this.plan&&!this.loading&&!this.error&&this.plannedFor===Do(e)}command(e){const{plan:t}=this;if(!t)return null;const{trays:i,bedLeveling:r,flowCalibration:n,timelapse:a,plateIsEmpty:o}=this;return function(e,t,i,r){const n=e.helper?.start.id;return Nr(e,{id:"start.print",label:"Start print",feature:"start_print",service:"start_print",data:{path:t.path,plate:t.plate,trays:Object.fromEntries(i.trays),bed_leveling:i.bedLeveling,flow_calibration:i.flowCalibration,timelapse:i.timelapse,plate_is_empty:i.plateIsEmpty},allowed:r,confirmed:e=>!!e.helper&&jo(e.helper.start,t)&&e.helper.start.id!==n})}(e,t.print,{trays:i,bedLeveling:r,flowCalibration:n,timelapse:a,plateIsEmpty:o},e=>this.isCurrent(e)&&this.plan===t&&!t.blocked.length&&this.plateIsEmpty&&t.filaments.every(({filament:e})=>i.has(e)))}send(){const e=this.context.printer(),t=e&&this.command(e);e&&t?.allowed(e)&&(this.earlierStart=e.helper.start.id,this.context.commands.send(t),this.plateIsEmpty=!1,this.confirmAgain=!1,this.plannedFor="")}view(){const e=this.context.printer();if(!e||!this.print)return{title:"Start print",content:os()};const t=this.plan?.print??this.print;if(this.underWay(e))return this.progressView(e,t);if(!as(e,this.context.config()))return this.readOnlyView(e,t);const{plan:i}=this,r=i?Ys(t)?[t.problem]:i.blocked:[],n=!!i&&!i.blocked.length,a=r.some(({code:e})=>"not_ready"===e),o=this.command(e);return{title:"Start print",equalFooter:!0,content:W`<div class="modal-content">
        ${this.outcome(e)} ${this.context.feedback("start")}
        ${this.summary(e,t)}
        ${this.error?dt({state:"error",message:this.error,retrying:this.loading,onRetry:()=>{this.plannedFor="",this.host.requestUpdate()}}):K}
        ${r.length?ct({title:Ys(t)?"This file cannot be printed here":"It cannot start now",tone:"warning",message:r[0].message,body:r.length>1?W`<ul class="reasons">${r.slice(1).map(({message:e})=>W`<li>${e}</li>`)}</ul>`:void 0}):K}
        ${!i||Ys(t)||a?this.filamentList(t):this.trayTiles(e,i)}
        ${i||this.error?K:dt({state:"loading",message:"Checking the printer and its trays…"})}
        ${n?W`${this.options()} ${this.readyTile(e,i)}`:K}
      </div>`,footer:W`${st({label:"Cancel",onClick:()=>this.context.leave()})}
        ${st({label:"Start print",icon:"mdi:play",primary:!0,pending:this.loading,pendingLabel:"Checking…",disabled:!o?.allowed(e),onClick:()=>this.send()})}`}}progressView(e,t){return{title:"Starting print",content:W`<div class="modal-content">
        <section class="group family-surface start-running" aria-label="Start of the print">
          <div class="start-summary">
            ${this.picture(t)}
            <div class="start-copy">
              ${this.name(t)}
              <small role="status">${Ho(e.helper?.start,this.context.format()).text}</small>
            </div>
          </div>
          ${Xs(e,this.context)}
        </section>
        ${this.context.feedback("start")}
        <p class="hint">You can close this and put the phone away: the start goes on in Home Assistant.</p>
      </div>`}}readOnlyView(e,t){const i=ss(this.context.config())&&e.helper?Pr(e.helper):null;return{title:"Saved print",content:W`<div class="modal-content">
        ${i?ct({message:i,tone:"warning"}):K}
        ${this.summary(e,t)} ${this.filamentList(t)}
      </div>`}}outcome(e){const t=e.helper?.start;if(!t||!this.mine(e))return K;if("cancelled"===t.state&&!t.message)return ct({message:"The start was cancelled."});const i=Vo(t);return i?ct(i):K}picture(e){const{library:t}=this.context;return Bs(t,ns.print,(t.find(e)??e).picture)}name(e){const t=this.context.library.plate(e);return W`<strong>${e.title}</strong>${t?W`<small>${t}</small>`:K}`}summary(e,t){const i=this.context.format(),r=t.seconds?1e3*t.seconds:0,n=r&&this.plan&&!this.plan.blocked.length?ha(Date.now()+r,Date.now(),i).replace(/^R/,"r"):"",a=[t.plate_type_name,Ys(t)?"":this.nozzleSize(e,t)].filter(Boolean).join(", ");return W`<section class="group family-surface start-summary" aria-label="Print">
      ${this.picture(t)}
      <div class="start-copy">
        ${this.name(t)}
        ${r?W`<small>${[ta(r),n].filter(Boolean).join(", ")}</small>`:K}
        ${t.grams?W`<small>${Io(t.grams,i)} of filament</small>`:K}
        ${a?W`<small>${a}</small>`:K}
      </div>
    </section>`}nozzleSize(e,t){const i=e.helper?.nozzles??{},r=[...new Set(t.filaments.map(({nozzle:e})=>e))],n=[...new Set(r.map(e=>e&&i[e]?.diameter))];return 1===n.length&&n[0]?`${Kn(n[0],1,this.context.format())} mm nozzle${r.length>1?"s":""}`:""}filamentList(e){return W`<section class="group family-surface filament-list" aria-label="Filaments">
      ${e.filaments.map(e=>W`<div class="filament-line">
        ${Qs(e.color)}
        <span>${this.filamentTitle(e)}</span>
        ${e.nozzle?W`<small>${hn(e.nozzle)} nozzle</small>`:K}
      </div>`)}
    </section>`}filamentTitle(e){return[Zs(e),e.grams?Io(e.grams,this.context.format()):""].filter(Boolean).join(", ")}trayTiles(e,t){const i=Oo(t,this.trays).trays;return t.filaments.map(t=>{const r=`filament-${t.filament}`,n=new Map,a=t.trays.filter(e=>null!==e.ams||"empty"!==e.reason);for(const i of a.length?a:t.trays){const t=this.sourceName(e,i);n.set(t,[...n.get(t)??[],i])}const o=[...n.keys()].map(e=>e===Vs?"the external spool":e),s=t.nozzle?"this nozzle":"the nozzle",l=`${new Intl.ListFormat("en").format(o)||"nothing"} ${o.length>1?"feed":"feeds"} ${s}.`;return W`<section class="group family-surface start-filament" data-filament=${t.filament} aria-labelledby=${r}>
        <div class="feed-head">
          ${Qs(t.color)}
          <div class="feed-title">
            <h3 id=${r}>${this.filamentTitle(t)}</h3>
            <small>${Ks(l)} ${t.trays.some(({fits:e})=>e)?"Choose a tray.":o.length?"No tray fits.":""}</small>
          </div>
          ${t.nozzle?lt({label:`${hn(t.nozzle)} nozzle`}):K}
        </div>
        ${[...n].map(([e,i])=>W`
          ${n.size>1?W`<small class="source-title">${e}</small>`:K}
          <div class="family-tile-grid" role="group" aria-label=${`Tray for the ${this.filamentTitle(t)}, ${e}`}>
            ${i.map(i=>this.trayTile(i,t,e))}
          </div>`)}
        ${this.moved.has(t.filament)?Js(this.trays.has(t.filament)?"The chosen tray no longer fits, so another one is selected.":"The chosen tray no longer fits."):K}
        ${(i.get(t.filament)??[]).map(({message:e})=>Js(e))}
      </section>`})}sourceName(e,t){return null===t.ams?Vs:e.ams.find(({trays:e})=>e.some(({id:e})=>e===t.entity_id))?.label??`AMS ${t.ams}`}trayTile(e,t,i){const r=this.trays.get(t.filament)===e.entity_id,n=null===e.tray?"External":`Tray ${e.tray}`,a="empty"===e.reason,o="unknown_material"===e.reason||!a&&!e.type,s=a?"Empty":o?"Not set":e.type,l="material"===e.reason?e.type?.toLowerCase()===t.type.toLowerCase()?"Not from an AMS":`Not ${t.type}`:"drying"===e.reason?"Drying":e.fits&&null!==e.remain&&e.remain>=0?`${ea(Math.min(100,e.remain),this.context.format())} left`:"",c=[`${i}${null===e.tray?"":`, tray ${e.tray}`}`,a||o?s:[Zs({type:e.type,color:e.color}),e.name].filter(Boolean).join(", "),l].filter(Boolean).join(": ");return W`<button
      class="family-device-face tray-choice"
      type="button"
      data-tray=${e.entity_id}
      aria-pressed=${r?"true":"false"}
      aria-label=${c}
      title=${c}
      ?disabled=${!e.fits}
      @click=${()=>{this.trays=new Map(this.trays).set(t.filament,e.entity_id),this.moved.delete(t.filament),this.host.requestUpdate()}}
    >
      ${Qs(e.color,a)}
      ${r?W`<ha-icon class="tray-check" .icon=${ve.check} aria-hidden="true"></ha-icon>`:K}
      <span class="tray-copy">
        <strong>${s}</strong>
        <small>${n}</small>
        ${l?W`<small class=${e.fits?"":"why"}>${l}</small>`:K}
      </span>
    </button>`}options(){const e=(e,t,i,r)=>ft({label:e,icon:t,className:"choice-row",control:gt({label:e,options:Gs,value:i,className:"pill-choice start-switch",onChange:e=>{r(e),this.host.requestUpdate()}})});return W`<section class="group family-surface start-options" aria-label="Options">
      ${e("Level the bed",ns.leveling,this.bedLeveling,e=>{this.bedLeveling=e})}
      ${e("Calibrate flow","mdi:water-outline",this.flowCalibration,e=>{this.flowCalibration=e})}
      ${yt({label:"Record a timelapse",icon:ns.timelapse,checked:this.timelapse,surface:!1,onChange:e=>{this.timelapse=e,this.host.requestUpdate()}})}
    </section>`}readyTile(e,t){const i=[["door",e.door],["lid",e.topCover]],r=i.filter(([,e])=>"off"===e?.state).map(([e])=>e),n=r.length&&!i.some(([,e])=>"on"===e?.state)?`, ${r.join(" and ")} closed`:"";return W`<section class="group family-surface start-ready" aria-label="Before the start">
      <p class="start-line">
        ${ps("mdi:check","success")}<span>Printer is ready${n}</span>
      </p>
      ${Oo(t,this.trays).other.map(({message:e})=>Js(e))}
      ${ms({label:"I checked that the plate is empty",icon:ns.plate,checked:this.plateIsEmpty,disabled:!this.isCurrent(e),note:this.confirmAgain?W`<span role="status">Something on the printer has changed. Look through this page and confirm again.</span>`:void 0,onChange:e=>{this.plateIsEmpty=e,this.confirmAgain=!1,this.host.requestUpdate()}})}
    </section>`}}const tl=432e5,il=e=>e.charAt(0).toLowerCase()+e.slice(1),rl=e=>e.currentTarget;function nl(e){switch(e){case"paused":case"failed":return"var(--family-warning)";case"finished":return"var(--family-success)";default:return"var(--family-active)"}}class al{constructor(e,t){this.host=e,this.context=t,this.dismissedStart=""}reset(){this.dismissedStart=""}get printer(){return this.context.printer()}get showControls(){return ss(this.context.config())}number(e,t=0){return Kn(e,t,this.context.format())}header(){const e=this.context.config(),t=this.context.printer(),i=t?this.chip(t):{label:e?.printer_entity?"Unavailable":"Setup",tone:this.context.hass()?.states[e?.printer_entity??""]?"error":"neutral"},r=t&&on(t),n=!!t&&(nn(r)||Ir(t.helper?.start));return W`<header class="family-header">
      <div
        class="family-brand ${n?"on":""}"
        style=${n?`--family-brand-fill:${nl(nn(r)?r:"printing")}`:K}
      >
        <ha-icon icon="mdi:printer-3d-nozzle" aria-hidden="true"></ha-icon>
      </div>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${t?.name||e?.name||"3D printer"}</h1>
          ${lt({...i,className:"accent"===i.tone?"in-progress":""})}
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
            @click=${e=>this.context.open("details",rl(e))}
          >
            <ha-icon .icon=${ve.details} aria-hidden="true"></ha-icon>
          </button>`:K}
    </header>`}chip(e){const t=on(e);if(Ir(e.helper?.start)&&!nn(t))return{label:"Starting",tone:"accent"};if(Ro(e)&&"paused"!==t)return{label:"Calibrating",tone:"accent"};return Nn(e).some(e=>"error"===e.tone)&&an(t)?{label:"Check printer",tone:"error"}:an(t)&&Ca(e)?{label:Ma(e)?"Changing filament":"Busy",tone:"accent"}:"idle"===t||this.resultIsOld(e)?{label:"Ready",tone:"success"}:{label:dn(t),tone:un(t)}}subtitle(e){const t=Date.now(),i=on(e),r=function(e,t,i,r=Date.now()){if("printing"!==e)return null;if(t&&!qr(t.state)){const e=Date.parse(t.state);if(Number.isFinite(e)&&e>=r-6e4)return e}if(!i||qr(i.state))return null;const n=la(i);if(null===n||n<=0)return null;const a=Date.parse(i.last_updated??""),o=(Number.isFinite(a)&&a<=r?a:r)+n;return o>=r-6e4?o:null}(i,e.end,e.remaining,t),n=this.context.format();if(null!==r)return W`<time
        class="hero-ready"
        datetime=${new Date(r).toISOString()}
        title=${`Estimated ready ${sa(r,n)}`}
        >${ha(r,t,n)}</time
      >`;if("offline"===i||"unavailable"===i){const i=cn(e);return null===i?"Bambu Lab printer":`Updated ${ra(i,t)}`}const a=e.mqttMode?.state;return"local"===a?"Local connection":"bambu_cloud"===a?"Bambu Lab cloud connection":"Bambu Lab printer"}notices(){const e=this.context.printer();if(!e)return K;const t=on(e),i=[];"offline"!==t&&"unavailable"!==t||i.push(ct({message:"unavailable"===t?"The printer is unavailable or offline. Readings may be stale and cost tracking is paused.":"The printer is offline. Readings may be stale and cost tracking is paused.",tone:"warning"}));const r=this.showControls?this.context.controls.filamentQuestion():K;i.push(r);for(const{details:t,error:n,...a}of Nn(e,r!==K)){const r=n&&this.showControls?this.answers(e,n):[];i.push(ct({...a,actions:[...r,...t&&!r.length?[{label:"Details",hasPopup:"dialog",onClick:()=>this.context.open("details")}]:[]]}))}i.push(this.context.feedback("error"),this.startNotice(e)),"on"===e.door?.state&&sn(t)&&i.push(ct({message:`The enclosure door is open${Ro(e)?"":" while printing"}.`,tone:"warning"}));const n=i.filter(e=>e!==K);return n.length?W`<div class="notices">${n}</div>`:K}answers(e,t){const{commands:i}=this.context;if("ready"!==e.helper?.state)return[];const r="paused"===on(e)&&Aa(e)&&_a(e.controls.resume);return t.answers.flatMap(n=>{if("resume"===n.action&&r)return[];const a=Ka(e,n);return a?.allowed(e)?[{label:a.label,hasPopup:jr(t,n)?"dialog":void 0,pending:i.pending(a.id),pendingLabel:"Waiting for the printer…",disabled:i.pending("error"),onClick:e=>this.answer(n,t,e)}]:[]})}answer(e,t,i){const r=this.context.printer(),n=r&&Ka(r,e);if(!r||!n||r.helper?.error?.code!==t.code)return;const{commands:a}=this.context,o=()=>a.sectionOutcomes("error").forEach(([e])=>a.dismiss(e)),s=jr(t,e);s?this.context.confirm({...s,action:n.label,command:n,onSend:o},i?rl(i):void 0):(o(),a.send(n))}startNotice(e){const t=e.helper?.start,i=t&&Vo(t);if(!i||t.id===this.dismissedStart)return K;if(nn(on(e))!==Bo(t))return K;const r=Hr(e.start?.state)??0,n="unconfirmed"!==t.state||Bo(t)?0:this.lastPrint(e)?.end??0;return t.changedAt&&Math.max(r,n)>t.changedAt||Date.now()-(t.changedAt??Date.now())>tl?K:ct({...i,action:{label:"Dismiss",onClick:()=>{this.dismissedStart=t.id,this.host.requestUpdate()}}})}body(e){const t=this.context.config()?.show_camera&&this.printer.camera?this.context.camera():K;return W`<main class="panel" aria-label="overview panel">
        <div class="overview-grid ${t===K?"":"with-camera"}">${this.jobTile()} ${t}</div>
        ${this.readings()} ${e} ${this.maintenance()}
      </main>
      ${this.navigation()}`}jobTile(){const{printer:e}=this;return nn(on(e))?this.activeTile(e):Ir(e.helper?.start)?this.startTile(e):this.lastTile(e)}hero(e){const t=function(e){switch(e){case"printing":return{mode:"pulse",active:!0,color:"var(--family-active)"};case"preparing":return{mode:"static",active:!0,color:"var(--family-active)"};case"paused":case"failed":return{mode:"static",active:!0,color:"var(--family-warning)"};case"finished":return{mode:"static",active:!0,color:"var(--family-success)"};default:return{mode:"none",active:!1,color:"transparent"}}}(e.status),i=e.glows&&t.active,r=zt({weak:`color-mix(in srgb, ${t.color} 12%, transparent)`,strong:`color-mix(in srgb, ${t.color} 26%, transparent)`},t.mode,i);return W`<div class="hero-wrap family-tile-wrap">
      ${Ct(r)}
      <section
        class="hero family-surface family-tile-face ${i?"on":""}"
        style=${`--hero-accent:${nl(e.status)}`}
        aria-label=${e.label}
      >
        ${e.content}
      </section>
    </div>`}activeTile(e){const t=on(e),i=null!==(r=Wr(e.progress))&&Number.isFinite(r)?Math.max(0,Math.min(100,r)):0;var r;const n=la(e.remaining),a=Wr(e.printWeight),o=this.taskTitle(e),s=Ro(e),l=s?[]:["preparing"===t&&Gr(e.stage)?hn(e.stage?.state):Gr(e.currentLayer)&&Gr(e.totalLayers)?`Layer ${e.currentLayer?.state} of ${e.totalLayers?.state}`:null,a?`${this.number(a,1)} g`:null].filter(e=>!!e);return this.hero({status:t,glows:!0,label:s&&"paused"!==t?o:`${dn(t)}: ${o}`,content:W`<div class="hero-top">
          ${this.picture(null,this.coverUrl(e))}
          <div class="hero-copy">
            <h2 class="hero-task">${o}</h2>
            <div class="hero-progress-row">
              <strong class="hero-percent">${this.number(i)}<small>%</small></strong>
              <span class="hero-remaining">${null!==n&&n>0?`${ia(n)} left`:"Time left unknown"}</span>
            </div>
          </div>
        </div>
        ${et({value:i,label:"Print progress",role:"progressbar",className:"progress-meter"})}
        <div class="hero-meta">${l.map(e=>W`<span>${e}</span>`)}${this.cost(" so far")}</div>
        ${this.showControls?this.context.controls.jobRow({more:!0}):K}`})}taskTitle(e){return Gr(e.task)&&this.context.printTitle(e.task.state,Hr(e.start?.state))||"Current print"}startTile(e){const t=e.helper.start,i=this.context.library.startTitle()||"Print";return this.hero({status:"idle",glows:!1,label:`Starting: ${i}`,content:W`<div class="hero-top">
          ${this.picture(this.context.library.started()?.picture)}
          <div class="hero-copy">
            <span class="eyebrow">Starting a print</span>
            <h2 class="hero-task">${i}</h2>
            <span class="hero-note" role="status">${Ho(t,this.context.format()).text}</span>
          </div>
        </div>
        ${Xs(e,this.context)} ${this.context.feedback("start")}`})}lastTile(e){const t=this.lastPrint(e),i=this.context.format(),r=on(e),n="offline"===r||"unavailable"===r,a=!!t&&t.task===e.task?.state,o=t?`Last print ${t.outcome??(t.end?"ended":"")} ${t.end?pa(t.end,Date.now(),i):""}`.trim():n?"Printer offline":"Ready to print",s=t?this.context.printTitle(t.task,t.began)||"Print":"No active print",l=t?.print?.grams??(a?Wr(e.printWeight):null),c=t?[null!==t.start&&null!==t.end?ta(t.end-t.start):null,l?`${this.number(l)} g`:null,ol(t.print),t.connectionLost?"connection lost":null].filter(e=>!!e):[n?"Last known readings":"Waiting for a print"];return this.hero({status:r,glows:!this.resultIsOld(e),label:`${o}: ${s}`,content:W`<div class="hero-top">
          ${this.picture(t?.print?.picture,!t||a?this.coverUrl(e):"")}
          <div class="hero-copy">
            <span class="eyebrow">${o}</span>
            <h2 class="hero-task ${t?"":"muted"}">${s}</h2>
            <div class="hero-facts">${c.map(e=>W`<span>${e}</span>`)}${t?.recorded?this.cost():K}</div>
          </div>
        </div>
        ${this.printActions(e,t)}
        ${this.context.feedback("job","answer","start")}`})}printActions(e,t){const{library:i}=this.context;return t&&e.helper&&as(e,this.context.config())?W`<div class="hero-actions">
      ${st({label:"Print again",icon:"mdi:play",hasPopup:"dialog",primary:"ready"===e.helper.state,disabled:i.loading&&!i.list,onClick:e=>{t.print?this.context.choosePrint(t.print,e&&rl(e)):(this.context.prints.lookFor(t.task,t.began),this.context.open("prints",e&&rl(e)))}})}
    </div>`:K}lastPrint(e){const{records:t,library:i}=this.context,r=t.lastCompletedSession(),n=this.ownLastPrint(e);if(!r||n&&(n.began??0)>r.end-6e4)return n;const a=r.task??"";return{task:a,began:r.start,start:r.partialStart?null:r.start,end:r.end,outcome:"finished"===r.status?"finished":"failed"===r.status?"stopped":null,connectionLost:r.partialEnd,recorded:!0,print:i.named(a,r.start)}}ownLastPrint(e){const t=Gr(e.task)?String(e.task?.state).trim():"";if(!t||ln(t))return null;const i=on(e),r=Hr(e.end?.state),n=null!==r&&r<=Date.now(),a=Hr(e.start?.state);return{task:t,began:a,start:n?a:null,end:n?r:null,outcome:"finished"===i?"finished":"failed"===i?"stopped":null,connectionLost:!1,recorded:!1,print:this.context.library.named(t,a)}}resultIsOld(e){const t=on(e);if("finished"!==t&&"failed"!==t)return!1;if(ln(e.task?.state))return!0;const i=this.lastPrint(e)?.end;return!!i&&Date.now()-i>tl}cost(e=""){const{records:t}=this.context;if(!t.costConfigured)return K;const i=this.context.format(),r=t.currentQuote(),n=r?r.energy<=0&&r.gaps?"No cost estimate":r.pricedEnergy<=0&&r.unpricedEnergy>0?"Cost unpriced":null:e?"Estimating cost…":null;if(!r&&!n)return K;const a=n??t.cost(r.cost),o=r?`${Zn(r.energy,i)} · ${null!==r.averagePrice?`avg ${Vn(r.averagePrice,i)} ${t.priceUnit}`:"no priced energy"}${function(e){return e.gaps?" · partial":e.unpricedEnergy>0?" · unpriced period":""}(r)}`:"Reading recorder history for this print";return W`<button
      class="cost-button"
      type="button"
      aria-haspopup="dialog"
      title=${o}
      aria-label=${`Electricity cost: ${a}${n?"":e}. ${o}. Open print history.`}
      @click=${e=>this.context.open("history",rl(e))}
    ><span class="cost-value">${a}</span>${n?K:e}</button>`}coverUrl({coverImage:e}){const t=e?.attributes?.entity_picture;return Gr(e)&&"string"==typeof t&&t?`${t}${t.includes("?")?"&":"?"}state=${encodeURIComponent(e.state)}`:""}picture(e,t=""){const i=this.context.library.usable(e,t);return i?W`<button
      class="hero-art"
      type="button"
      title="Open print preview"
      aria-label="Open print preview"
      aria-haspopup="dialog"
      @click=${e=>this.context.open("preview",rl(e))}
    >
      <img src=${i} alt="" loading="lazy" @error=${()=>this.context.library.failed(i,i===e)} />
    </button>`:W`<div class="hero-art" aria-hidden="true">
        <ha-icon .icon=${ns.print}></ha-icon>
      </div>`}previewView(){const e=this.context.printer();if(!e)return{title:"Print preview",content:os(),wide:!0};const t=e.helper?.start,i=nn(on(e)),r=i?null:this.lastPrint(e),n=!i&&Ir(t),{library:a}=this.context,o=n?a.started()?.picture:r?.print?.picture,s=a.usable(o,n?"":this.coverUrl(e)),l=i?this.taskTitle(e):n?a.startTitle():r&&this.context.printTitle(r.task,r.began);return{title:"Print preview",wide:!0,content:W`<div class="preview-dialog">
        ${s?W`<img class="preview-large" src=${s} alt="Print preview" @error=${()=>a.failed(s,s===o)} />`:W`<div class="empty-state">
              <strong>Print preview unavailable</strong>
              <span>The Bambu cover image is not available for this print.</span>
            </div>`}
        <p class="preview-caption">${l||"Print preview"}</p>
      </div>`}}readings(){const{printer:e}=this,t=wa(e),i=[...[...t.nozzles.map(t=>this.heatTile({name:t.label,shortName:t.side?"Nozzle "+("left"===t.side?"L":"R"):void 0,icon:ns.nozzle,reading:t.side?`${t.side}-nozzle`:"nozzle",entity:t.temperature,target:t.target,heated:t.heated,unused:nn(on(e))&&null!==t.side&&!t.selected})),this.heatTile({name:"Bed",icon:ns.bed,reading:"bed",entity:e.bed,target:e.bedTarget}),this.heatTile({name:"Chamber",icon:ns.chamber,reading:"chamber",entity:e.chamber,target:e.chamberTarget})],...!1===this.context.config()?.show_ams?[]:this.sourceTiles(t,e)].filter(e=>e!==K);return i.length?W`<div class="readings family-tile-grid">${i}</div>`:K}readingAction(e){return this.showControls?{hint:"Open printer control",dialog:!0,run:e=>this.context.open("control",rl(e))}:{hint:"Open entity details",dialog:!1,run:()=>this.context.moreInfo(e.entity_id)}}heatTile(e){const{name:t,entity:i,target:r}=e;if(!i)return K;const n=Gr(i)?Wr(i):null,a=Wr(r),o=null!==n&&(e.heated??(a??0)>0),s=Vr(i)||"°C",l=null===n?Tt.toLowerCase():`${this.number(n)} ${s}, ${o?`target ${this.number(a)} ${Vr(r)||s}`:e.unused?"not used":"heating off"}`,c=this.readingAction(i);return W`<div class="family-tile-wrap" data-reading=${e.reading}>
      ${Ct(zt(_t.heat,"static",o))}
      ${Rt({label:t,shortLabel:e.shortName,icon:e.icon,value:this.number(n),unit:s,available:null!==n,note:o?`of ${this.number(a)} ${Vr(r)||s}`:void 0,on:o,activeTone:"heat",ariaLabel:`${t}: ${l}. ${c.hint}`,hasPopup:c.dialog?"dialog":void 0,onClick:c.run})}
    </div>`}sourceTiles(e,t){const i=[...e.nozzles.flatMap(e=>e.units.map(t=>({unit:t,feeds:e.side?e.label:""}))),...e.units.map(e=>({unit:e,feeds:va(e)?"Track switch":""}))].sort((e,t)=>e.unit.index-t.unit.index),r=[...e.nozzles.flatMap(e=>e.spools.map(t=>({spool:t,feeds:e.side?e.label:""}))),...e.spools.map(e=>({spool:e,feeds:""}))],n=i.length?r.filter(({spool:e})=>!e.empty||e.active):r;return[...i.map(({unit:e,feeds:i})=>this.unitTile(e,i,t)),...n.map(({spool:e,feeds:i})=>this.spoolTile(e,i,n.length>1,t))]}feeding(e){return"printing"===on(e)&&!Ro(e)}unitTile(e,t,i){const r=this.feeding(i)?e.trays.find(e=>e.active):void 0,n=e.trays.find(e=>e.loaded),a=Wr(e.humidity),o=null===a?"":ea(a,this.context.format()),s=e.drying&&e.dryingRemaining?ta(6e4*e.dryingRemaining):"",l=[t,r?`printing from tray ${r.slot}`:n?`tray ${n.slot} loaded`:"",e.drying?"drying"+(s?`, ${s} left`:""):"",o&&`${o} humidity`,...e.trays.map(e=>`tray ${e.slot} ${e.empty?"empty":`${mn(e.color)} ${e.name}`}`)];return this.sourceTile({name:e.label,spoken:l,spools:e.trays,feeding:!!r,drying:e.drying,state:e.drying?"Drying":void 0,humidity:e.drying?"":o})}spoolTile(e,t,i,r){const n=this.feeding(r)&&e.active,a=e.remainEnabled&&null!==e.remain&&e.remain>=0?ea(Math.min(100,e.remain),this.context.format()):null,o=e.empty?"Empty":[e.type||e.name,a].filter(Boolean).join(" · ");return this.sourceTile({name:i&&e.nozzle?"External "+("left"===e.nozzle?"L":"R"):"External",spoken:["external spool",t,n?"printing from this spool":"",e.empty?"":mn(e.color),il(o)],spools:[e],feeding:n,drying:!1,state:o})}sourceTile(e){const t=e.drying?"heat":"active",i=e.drying||e.feeding;return W`<div class="family-tile-wrap" data-source=${e.name}>
      ${Ct(zt(_t[t],"static",i))}
      <button
        class="family-device-face ${i?"on":""}"
        type="button"
        aria-haspopup="dialog"
        aria-label=${`${e.name}: ${e.spoken.filter(Boolean).join(", ")}. Open filament`}
        @click=${e=>this.context.open("ams",rl(e))}
      >
        ${Ft({name:e.name,icon:ns.filament,on:i,tone:t,state:e.state,body:W`<span class="spool-dots">${e.spools.map(t=>W`<span
              class="spool-dot ${t.empty?"empty":t.colors.length?"":"none"} ${e.feeding&&t.active?"active":""}"
              style=${pn(t.empty?[]:t.colors)}
            ></span>`)}</span>
            ${e.humidity?W`<span class="humidity"><ha-icon icon="mdi:water-percent" aria-hidden="true"></ha-icon>${e.humidity}</span>`:K}`})}
      </button>
    </div>`}maintenance(){const e=function(e){const t=Pn(e)?.message.toLowerCase();return Sn(e.hms).filter(e=>"neutral"===_n(e.severity)&&e.message.toLowerCase()!==t)}(this.printer);return e.length?vt({label:1===e.length?"1 maintenance reminder":`${e.length} maintenance reminders`,secondary:e[0].message,icon:ns.reminder,tone:"warning",className:"maintenance",onClick:e=>this.context.open("details",rl(e))}):K}navigation(){return It({label:"Printer sections",items:[{page:"prints",label:"Prints",icon:"mdi:view-grid-outline",show:!!this.printer.helper},{page:"control",label:"Control",icon:"mdi:tune",show:this.showControls},{page:"ams",label:"Filament",icon:ns.filament,show:!1!==this.context.config()?.show_ams}].filter(e=>e.show).map(e=>({id:e.page,label:e.label,icon:e.icon,onClick:t=>this.context.open(e.page,rl(t))}))})}}function ol(e){if(!e?.filaments.length)return null;const[t,...i]=e.filaments;return i.length?[...new Set(e.filaments.map(e=>e.type))].join(" and "):`${mn(t.color)} ${t.type}`.trim()}const sl=36e5,ll=sl;class cl{constructor(e,t){this.host=e,this.context=t,this.list=null,this.loading=!1,this.error="",this.broken=new Set,this.generation=0,this.readFor="",this.triedAt=0,this.renewedAt=0,this.linkedAt=0,e.addController(this)}hostDisconnected(){this.generation++,this.loading=!1,this.readFor=""}reset(){this.hostDisconnected(),this.list=null,this.error="",this.renewedAt=0,this.linkedAt=0,this.broken=new Set}settle(){const e=this.context.printer();if(!e?.helper||!Mr(e,"start_print"))return this.readFor="",void(this.linkedAt=0);const t=!nn(on(e))||!this.list&&Wo(e.helper.start,e.task?.state??"",Hr(e.start?.state));if(!1===this.context.hass()?.connected||!t)return void(this.readFor="");const{deviceId:i,state:r,nozzles:n}=e.helper,a=JSON.stringify([i,r,n,e.task?.state]),o=Date.now(),s=!!this.list&&o-this.linkedAt>36e6&&o-this.triedAt>ll;a===this.readFor&&!s||this.loading||(this.readFor=a,this.load())}async load(){const e=this.context.hass(),t=this.context.printer()?.helper;if(!e||!t||this.loading)return;const i=++this.generation;this.loading=!0,this.error="",this.triedAt=Date.now();try{const r=await((e,t)=>Lr(e,{type:`${wr}/prints`,device_id:t.deviceId}))(e,t);if(i!==this.generation)return;this.list=r,this.linkedAt=Date.now(),this.broken=new Set}catch(e){i===this.generation&&(this.error=vr(e))}finally{i===this.generation&&(this.loading=!1)}}get linked(){return Date.now()-this.linkedAt<432e5}usable(e,t=""){return[this.linked?e:"",t].find(e=>!!e&&!this.broken.has(e))??""}failed(e,t=!0){this.broken=new Set(this.broken).add(e),!t||this.loading||Date.now()-this.renewedAt<ll||(this.renewedAt=Date.now(),this.load())}find({path:e,plate:t}){return this.list?.prints.find(i=>i.path===e&&i.plate===t)??null}started(){const e=this.context.printer()?.helper?.start;return e?.path&&this.list?.prints.find(t=>jo(e,t))||null}file(e){return Fo(this.list?.prints??[],e??"")}named(e,t,i){const r=this.context.printer()?.helper?.start,n=r&&null!==r.plate&&Wo(r,e??"",t,i)?this.started():null,a=n??this.file(e);return!a||!n&&To(a,this.list.prints)?null:a}plate(e){return Mo(e,this.list?.prints??[])}name(e){return[e.title,this.plate(e)].filter(Boolean).join(", ")}title(e,t,i){const r=this.named(e,t,i);if(r)return this.name(r);const n=this.context.printer()?.helper;return e&&n?.start.title&&n.start.taskName===e?n.start.title:this.file(e)?.title||function(e,t){if(ln(e))return"Calibration";const i=e.trim();return t&&!Lo.test(i)?Po(i):i}(e??"",!!n)}startTitle(){const e=this.context.printer()?.helper?.start,t=this.started();return t&&null!==e?.plate?this.name(t):e?.title??""}}e([fa],cl.prototype,"list",void 0),e([fa],cl.prototype,"loading",void 0),e([fa],cl.prototype,"error",void 0),e([fa],cl.prototype,"broken",void 0);const dl=864e5,hl=12e4;class pl{constructor(e,t){this.host=e,this.context=t,this.overview=null,this.overviewLoading=!1,this.overviewError="",this.history=null,this.historyLoading=!1,this.historyError="",this.live=null,this.liveStart=null,this.liveReady=!1,this.overviewRequested=!1,this.overviewGeneration=0,this.liveGeneration=0,this.historyGeneration=0,this.lastStatus=null,this.lastHistoryLoad=0,this.onVisibility=()=>{!document.hidden&&this.host.isConnected&&(nn(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))},e.addController(this)}hostConnected(){document.addEventListener("visibilitychange",this.onVisibility),this.startRefreshTimer()}hostDisconnected(){document.removeEventListener("visibilitychange",this.onVisibility),this.stopRefreshTimer(),this.clearFinishTimer(),this.abandon()}reset(){this.forget(),this.overviewError="",this.historyError="",this.lastStatus=null,this.clearFinishTimer()}forget(){this.abandon(),this.overview=null,this.history=null}abandon(){this.overviewGeneration++,this.liveGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.overviewRequested=!1,this.live=null,this.liveStart=null,this.liveReady=!1}settle(){const{printer:e}=this;e&&(this.overviewRequested||(this.overviewRequested=!0,this.loadOverview()),this.handleLive(e))}get hass(){return this.context.hass()}get config(){return this.context.config()}get printer(){return this.context.printer()}get status(){return on(this.printer)}get costConfigured(){return!(!this.config?.price_entity||!this.config?.power_entity&&!this.config?.energy_entity)}get priceUnit(){const e=function(e){switch(e){case"EUR":return"€";case"USD":return"$";case"GBP":return"£";case"SEK":case"NOK":case"DKK":return"kr";case"PLN":return"zł";default:return e||""}}(this.context.format().currency);return e?`${e}/kWh`:"/kWh"}cost(e){return`≈ ${Gn(e,this.context.format())}`}sensorStart(e){const t=Hr(e.start?.state),i=Date.now();return null!==t&&t<=i+6e4&&t>i-2592e6?t:null}printStart(e){const t=this.sensorStart(e);if(null!==t)return t;const i=this.overview?.sessions.find(e=>e.open);return i?.start??null}handleLive(e){const t=on(e),i=null!==this.lastStatus&&nn(this.lastStatus);if(this.lastStatus=t,nn(t)){const t=this.printStart(e)??(null!==this.liveStart?this.liveStart:Date.now());(null===this.liveStart||Math.abs(this.liveStart-t)>9e4)&&this.startLive(t);const i=Qr(e.power),r=Xr(e.price),n=Date.now();return void(this.live&&!this.live.lastAt?this.live={...this.live,lastAt:n,lastPower:i,lastPrice:r}:this.live&&this.live.lastAt>0&&(n-this.live.lastAt>=5e3||i!==this.live.lastPower||r!==this.live.lastPrice)&&this.advanceLive(n,e))}null!==this.liveStart?(this.liveGeneration++,this.liveStart=null,this.live=null,this.liveReady=!1,this.scheduleOverviewRefresh(8e3)):!i||"finished"!==t&&"failed"!==t&&"idle"!==t||this.scheduleOverviewRefresh(8e3)}startLive(e){this.liveGeneration++,this.liveStart=e,this.liveReady=!1,this.live={energy:0,cost:0,unpricedEnergy:0,lastAt:Date.now(),lastPower:Qr(this.printer?.power),lastPrice:Xr(this.printer?.price),gaps:!1};const t=this.overview?.sessions.find(t=>t.open&&Math.abs(t.start-e)<=9e4);t&&this.overview&&this.overview.chartStart<=e+3e5&&this.overview.chartEnd>=e?this.seedFromHistory(t,this.overview):this.overviewLoading||this.seedLive(e)}advanceLive(e,t){if(!this.live||e<this.live.lastAt)return;const i=Qr(t.power),r=Hr(t.power?.last_updated)??Hr(t.power?.last_changed),n=null!==i&&i>2&&null!==r&&e-r>Ur?null:i,a=Xr(t.price),o=this.live.lastAt;if(e-o>hl)return void(this.live=Hn(this.live,e,n,a,hl));const s=[],l=i=>{const r=Hr(i?.last_changed)??Hr(i?.last_updated),n=Hr(i?.last_updated);return i===t.power&&null===this.live?.lastPower&&(null===r||r<o)&&null!==n&&n>o?Math.min(e,n):null===r?e:Math.max(o,Math.min(e,r))};n!==this.live.lastPower&&s.push({t:l(t.power),kind:"power",value:n}),a!==this.live.lastPrice&&s.push({t:l(t.price),kind:"price",value:a});for(const e of s.sort((e,t)=>e.t-t.t))this.live=Hn(this.live,e.t,"power"===e.kind?e.value:this.live.lastPower,"price"===e.kind?e.value:this.live.lastPrice,hl);this.live=Hn(this.live,e,n,a,hl)}installLiveSeed(e,t,i,r){const n=(e,i=!1)=>{let r;for(const i of e){if(i.t>t)break;r=i}return i&&null!=r?.v&&r.v>2&&t-r.t>Ur?null:r?.v??null};if(this.live={energy:e.energy,cost:e.cost,unpricedEnergy:e.unpricedEnergy,lastAt:t,lastPower:n(i,!0),lastPrice:n(r),gaps:e.gaps},this.printer){const e=Qr(this.printer.power)!==this.live.lastPower||Xr(this.printer.price)!==this.live.lastPrice,i=[this.printer.power,this.printer.price].some(e=>(Hr(e?.last_changed)??Hr(e?.last_updated)??t)>t);this.advanceLive(Date.now(),this.printer),(e||i)&&this.live&&(this.live={...this.live,gaps:!0})}this.liveReady=!0}seedFromHistory(e,t){const i=qn(e,t.powerSeries,t.energySeries,t.priceSeries);this.installLiveSeed(i,t.chartEnd,t.powerSeries,t.priceSeries)}async seedLive(e){if(!this.hass||!this.config||!this.printer)return;const t=++this.liveGeneration,i=this.printer.power?.entity_id,r=this.printer.price?.entity_id,n=this.printer.energy?.entity_id,a=[i,r,n].filter(e=>!!e);if(!a.length)return this.liveReady=!0,void(this.live&&(this.live={...this.live,gaps:!0}));const o=Date.now(),s=e-3e5;try{const l=await this.hass.callApi("GET",Fn(a,s,o));if(t!==this.liveGeneration||this.liveStart!==e||!nn(this.status))return;const c=Rn(l,a),d=i?In(c.get(i),e=>Kr(e,Vr(this.printer?.power))):[],h=r?In(c.get(r),e=>Yr(e,Vr(this.printer?.price))):[],p=qn({start:e,end:o},d,n?In(c.get(n),e=>Zr(e,Vr(this.printer?.energy))):[],h);this.installLiveSeed(p,o,d,h)}catch{if(t!==this.liveGeneration)return;this.liveReady=!0,this.live&&(this.live={...this.live,gaps:!0})}}scheduleOverviewRefresh(e){this.clearFinishTimer(),this.overviewGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.lastHistoryLoad=0,this.finishTimer=setTimeout(()=>{this.finishTimer=void 0,this.host.isConnected&&(this.loadOverview(!0),this.context.historyOpen()&&this.loadHistory(!0))},e)}clearFinishTimer(){void 0!==this.finishTimer&&(clearTimeout(this.finishTimer),this.finishTimer=void 0)}startRefreshTimer(){void 0===this.refreshTimer&&(this.refreshTimer=setInterval(()=>this.onTick(),3e5))}stopRefreshTimer(){void 0!==this.refreshTimer&&(clearInterval(this.refreshTimer),this.refreshTimer=void 0)}onTick(){this.host.isConnected&&!document.hidden&&(nn(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))}historyIds(){const e=this.printer;if(!e||!this.config)return{ids:[],status:""};return{ids:[[e.printer.entity_id,"status"],[e.task?.entity_id,"task"],[e.power?.entity_id,"power"],[e.current?.entity_id,"current"],[e.price?.entity_id,"price"],[e.energy?.entity_id,"energy"]].map(([e])=>e).filter(e=>"string"==typeof e&&!!e),status:e.printer.entity_id,task:e.task?.entity_id}}seriesFromHistory(e,t){const i=this.printer,r=Vr(i?.power),n=Vr(i?.current),a=Vr(i?.price),o=Vr(i?.energy);return{statusPoints:jn(e.get(t.status)),taskPoints:t.task?jn(e.get(t.task)):[],powerSeries:i?.power?In(e.get(i.power.entity_id),e=>Kr(e,r)):[],currentSeries:i?.current?In(e.get(i.current.entity_id),e=>Jr(e,n)):[],priceSeries:i?.price?In(e.get(i.price.entity_id),e=>Yr(e,a)):[],energySeries:i?.energy?In(e.get(i.energy.entity_id),e=>Zr(e,o)):[]}}sessionsFor(e,t,i,r){const n=function(e,t,i,r){if(!e.length)return[];const n=[];let a;const o=(e,t,i=!1)=>{a&&(a.end=Math.max(a.start,e),a.status=t,a.open=!1,a.partialEnd=i,(a.end-a.start>=6e4||"failed"===t)&&n.push(a),a=void 0)};for(let t=0;t<e.length;t++){const n=e[t],s=rn(n.state);if(a)if("printing"!==s&&"preparing"!==s&&"paused"!==s)if("finished"!==s&&"failed"!==s&&"idle"!==s){if("offline"===s||"unavailable"===s||"unknown"===s){const i=e[t+1],r=i?rn(i.state):null;if(i&&i.t-n.t<=12e4&&r&&("printing"===r||"preparing"===r||"paused"===r||"finished"===r||"failed"===r))continue;o(n.t,s,!0);continue}}else o(n.t,s);else a.status=s;else"printing"!==s&&"preparing"!==s||(a={start:n.t,end:i,status:s,open:!0,partialStart:n.t<=r+1e3,partialEnd:!1})}a&&(a.end=Math.max(a.start,i),a.open=!0,n.push(a),a=void 0);for(const e of n)e.task=Dn(t,e);return n}(e,t,r,i),a=this.status;if(!nn(a))return n;const o=null!==this.printer?this.sensorStart(this.printer):null,s=n.find(e=>e.open);if(s)null!==o&&o<s.start-9e4&&(s.start=o,s.partialStart=!1);else{const e=o??this.liveStart??r-36e5,t=this.printer?.task?String(this.printer.task.state):void 0;n.push(function(e,t,i,r){return{start:e,end:Math.max(e,t),status:i,task:r,open:nn(i),partialStart:!0,partialEnd:!1}}(e,r,a,t))}return n}async loadOverview(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.overviewLoading)return;if(!e&&this.overview&&Date.now()-this.overview.loadedAt<6e4)return;const t=++this.overviewGeneration,{ids:i,status:r,task:n}=this.historyIds();if(!i.length)return;this.overviewLoading=!0,this.overviewError="";const a=Date.now(),o=a-dl;try{const e=await this.hass.callApi("GET",Fn(i,o,a));if(t!==this.overviewGeneration)return;const s=Rn(e,i),l=this.seriesFromHistory(s,{status:r,task:n}),c=l.statusPoints.length?l.statusPoints:[{t:a,state:on(this.printer)}],d=l.taskPoints.length?l.taskPoints:this.printer.task?[{t:a,state:this.printer.task.state}]:[],h=this.sessionsFor(c,d,o,a),p={loadedAt:Date.now(),chartStart:o,chartEnd:a,...Fs(l.powerSeries,l.currentSeries,o,a),sessions:h,quotes:new Map,powerSeries:l.powerSeries,priceSeries:l.priceSeries,energySeries:l.energySeries};for(const e of h)p.quotes.set(e.start,qn(e,p.powerSeries,p.energySeries,p.priceSeries));this.overview=p,this.context.loaded("overview"),this.syncLiveFromOverview()}catch(e){if(t!==this.overviewGeneration)return;this.overviewError=e instanceof Error?e.message:"Home Assistant history is unavailable.",nn(this.status)&&null!==this.liveStart&&this.seedLive(this.liveStart)}finally{t===this.overviewGeneration&&(this.overviewLoading=!1)}}syncLiveFromOverview(){if(this.overview&&this.printer){if(nn(this.status)&&null!==this.liveStart){const e=this.overview.sessions.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);return void(!(e&&this.overview.chartStart<=this.liveStart+3e5)||this.liveReady&&this.live?.energy?this.liveReady||this.seedLive(this.liveStart):this.seedFromHistory(e,this.overview))}null!==this.liveStart&&(this.liveStart=null,this.live=null,this.liveReady=!1)}}ensureHistory(){this.history||this.historyLoading||this.historyError||this.loadHistory()}async loadHistory(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.historyLoading)return;if(!e&&this.history&&Date.now()-this.lastHistoryLoad<6e4)return;const t=++this.historyGeneration,{ids:i,status:r,task:n}=this.historyIds();if(!i.length)return void(this.historyError="No recorder entities are configured for this card.");this.historyLoading=!0,this.historyError="";const a=ua(this.config.history_days),o=Date.now(),s=o-864e5*a;try{const e=await this.hass.callApi("GET",Fn(i,s,o));if(t!==this.historyGeneration)return;const l=Rn(e,i),c=this.seriesFromHistory(l,{status:r,task:n}),d=c.statusPoints.length?c.statusPoints:[{t:o,state:on(this.printer)}],h=c.taskPoints.length?c.taskPoints:this.printer.task?[{t:o,state:this.printer.task.state}]:[],p=this.sessionsFor(d,h,s,o),m=new Map;let u=0,f=0,g=0;for(const e of p){const t=qn(e,c.powerSeries,c.energySeries,c.priceSeries);m.set(e.start,t);const i=e.open&&this.live&&this.liveStart===e.start?this.live:null,r=i?Bn(i).cost:t.cost,n=i?Bn(i).energy:t.energy;u+=r,f+=n,t.pricedEnergy>0&&g++}const y={loadedAt:Date.now(),chartStart:Math.max(s,o-dl),chartEnd:o,...Fs(c.powerSeries,c.currentSeries,Math.max(s,o-dl),o),sessions:p,quotes:m,powerSeries:c.powerSeries,priceSeries:c.priceSeries,energySeries:c.energySeries,days:a,totalCost:u,totalEnergy:f,pricedSessions:g};if(this.history=y,this.context.loaded("history"),this.lastHistoryLoad=Date.now(),nn(this.status)&&null!==this.liveStart&&!this.liveReady){const e=p.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);e&&this.seedFromHistory(e,y)}}catch(e){if(t!==this.historyGeneration)return;this.historyError=e instanceof Error?e.message:"Home Assistant history is unavailable."}finally{t===this.historyGeneration&&(this.historyLoading=!1)}}lastCompletedSession(e=!1){const t=this.overview?.sessions;if(!t?.length)return null;const i=[...t].filter(t=>!t.open&&(e||!ln(t.task))).sort((e,t)=>e.start-t.start);return i[i.length-1]??null}quoteFor(e){if(!e)return null;if(e.open&&this.live&&null!==this.liveStart&&Math.abs(this.liveStart-e.start)<=9e4)return Bn(this.live);const t=[this.overview,this.history].filter(t=>!!t&&t.quotes.has(e.start)).sort((e,t)=>t.chartEnd-e.chartEnd||t.loadedAt-e.loadedAt);return t[0]?.quotes.get(e.start)??null}currentQuote(e=!1){return nn(this.status)?this.liveReady&&this.live?Bn(this.live):null:this.quoteFor(this.lastCompletedSession(e))}}e([fa],pl.prototype,"overview",void 0),e([fa],pl.prototype,"overviewLoading",void 0),e([fa],pl.prototype,"overviewError",void 0),e([fa],pl.prototype,"history",void 0),e([fa],pl.prototype,"historyLoading",void 0),e([fa],pl.prototype,"historyError",void 0),e([fa],pl.prototype,"live",void 0),e([fa],pl.prototype,"liveStart",void 0),e([fa],pl.prototype,"liveReady",void 0);const ml=[xe,we,$e,Vt,St,ht,bt,$t,Dt,yr,ii,s`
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
  a.problem-row:focus-visible,
  summary:focus-visible {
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

  /* Header -------------------------------------------------------------- */
  .family-title-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px 8px;
    min-width: 0;
  }
  .family-title { margin: 0; }

  /* Notices ------------------------------------------------------------- */
  .notices {
    display: grid;
    gap: 8px;
  }

  /* Section titles ------------------------------------------------------ */
  .section-title { padding: 4px 6px 0; }
  .section-title h3 {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.3;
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
  .preview-caption {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 11.5px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }

  /* Dialog -------------------------------------------------------------- */
  .family-dialog-body {
    container-type: inline-size;
  }
  .modal-content {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .tile-section { display: grid; gap: 8px; min-width: 0; }
  /* "Unavailable" and the like: said quietly, in the place of a number. */
  .in-words .family-device-value {
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .group {
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
  .group h3 {
    margin: 0 0 10px;
    font-size: 12.5px;
    font-weight: 650;
    line-height: 1.3;
  }
  .rows {
    display: grid;
    gap: 0;
  }
  .data-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    min-height: 44px;
    padding: 7px 0;
    border-bottom: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font-size: 12px;
    line-height: 1.45;
  }
  .data-row:last-child {
    border-bottom: 0;
  }
  .data-row span {
    color: var(--secondary-text-color);
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .data-row b {
    /* At the end of the row, also where an arrow follows. */
    margin-inline-start: auto;
    text-align: end;
    font-weight: 550;
    max-width: 62%;
    overflow-wrap: anywhere;
    font-variant-numeric: tabular-nums;
  }
  .data-row ha-icon {
    width: 16px;
    height: 16px;
    --mdc-icon-size: 16px;
    flex: 0 0 16px;
    color: var(--secondary-text-color);
    opacity: 0.6;
  }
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
  .hint {
    margin: 0;
    padding: 0 6px;
    font-size: 11.5px;
    line-height: 1.6;
    color: var(--secondary-text-color);
  }
  .hint strong {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  .dialog-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    flex-wrap: wrap;
  }
  .dialog-footer small {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
  }
  .family-dialog-header h2 {
    overflow-wrap: anywhere;
  }
  .family-dialog-header h2:focus,
  .family-dialog-header h2:focus-visible {
    outline: none;
  }
  .group.collapsible {
    padding: 0;
  }
  .group.collapsible > summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 8px 12px;
    list-style: none;
    cursor: pointer;
  }
  .group.collapsible > summary::-webkit-details-marker {
    display: none;
  }
  .fold-copy { display: grid; flex: 1; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
  .fold-copy h3 { margin: 0; font-size: 14px; font-weight: 600; }
  .fold-copy small { color: var(--secondary-text-color); font-size: 12px; line-height: 1.4; }
  .group.collapsible > summary > ha-icon {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
    transition: transform 0.2s ease;
  }
  .group.collapsible[open] > summary {
    border-bottom: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .group.collapsible[open] > summary > ha-icon {
    transform: rotate(180deg);
  }
  .group.collapsible > .rows {
    padding: 0 12px 8px;
  }

  @container (min-width: 600px) {
    .rows { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px; }
    .rows > .data-row:nth-last-child(2):nth-child(odd) { border-bottom: 0; }
    .rows > .problem-row { grid-column: 1 / -1; }
  }
  @container (max-width: 340px) {
    .modal-content {
      --family-row-disc-size: 32px;
      --family-row-icon-size: 18px;
    }
    .data-row b {
      max-width: 55%;
    }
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
  .hero.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  .hero-top {
    display: flex;
    align-items: center;
    gap: 10px;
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
  .hero-percent {
    font-size: 30px;
    font-weight: 650;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 65%, var(--primary-text-color));
  }
  .hero-percent small {
    font-size: 13px;
    font-weight: 500;
    color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 30%, var(--primary-text-color));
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
    font-size: 14px;
  }
  /* The active tile is tinted; the plain error text would be too faint on it. */
  .hero.on .family-action.destructive {
    color: color-mix(in srgb, var(--family-error-text) 30%, var(--primary-text-color));
  }
  .hero .family-action ha-icon {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex-basis: 20px;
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
  /* The shared chart frame draws the panel; it stays above the hero glow. */
  .chart-panel {
    z-index: 1;
  }
  /* The history launcher sits in the frame's title slot. The shared head wraps
     the readout onto its own row on a narrow card and never clips the focus
     ring; only the launcher's own title stays on one line. */
  .chart-title {
    white-space: nowrap;
  }
  .chart-head {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 44px;
    padding: 2px 4px 4px 0;
    border-radius: 8px;
    background: transparent;
    text-align: start;
  }
  .chart-head:focus-visible {
    outline-offset: -3px;
  }
  .chart-head-copy {
    flex: 1;
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .chart-sub {
    font-size: 11px;
    font-weight: 400;
    color: var(--secondary-text-color);
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .chart-head > ha-icon {
    color: var(--secondary-text-color);
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex: 0 0 20px;
  }

  /* Print history page -------------------------------------------------- */
  .history-list {
    display: grid;
    gap: 8px;
    min-width: 0;
  }
  .print-record {
    border-radius: var(--tile-border-radius, 12px);
    overflow: hidden;
  }
  /* In progress is blue, as on the main view. */
  .print-record [data-tone="accent"] { --family-tone: var(--family-active); }
  .print-record summary {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 8px 12px;
    cursor: pointer;
    list-style: none;
  }
  .print-record summary::-webkit-details-marker {
    display: none;
  }
  .record-chevron {
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    flex: 0 0 20px;
    color: var(--secondary-text-color);
    transition: transform 0.2s ease;
  }
  .print-record[open] .record-chevron {
    transform: rotate(180deg);
  }
  .record-copy,
  .record-value {
    display: grid;
    gap: 2px;
    min-width: 0;
  }
  .record-copy {
    flex: 1;
  }
  .record-copy strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .record-copy small,
  .record-value small {
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .record-value {
    text-align: end;
    flex: 0 0 auto;
  }
  .record-value strong {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.35;
    font-variant-numeric: tabular-nums;
  }
  .record-details {
    display: grid;
    gap: 5px;
    padding: 0 12px 12px;
    border-top: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.5;
  }
  .record-details p {
    margin: 6px 0 0;
  }
  .record-details .warn {
    color: var(--family-warning-text);
  }
`,s`
  .feeds {
    display: grid;
    gap: var(--tile-gap);
    min-width: 0;
  }
  .feed {
    display: grid;
    align-content: start;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 16px);
    min-width: 0;
  }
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
  .drying-row .family-control-copy { flex-basis: 100px; }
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
    width: var(--family-row-disc-size, 36px);
    height: var(--family-row-disc-size, 36px);
    flex: none;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 22%, transparent);
    border-radius: 50%;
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
  .spool-hero .tray-swatch { width: 44px; height: 44px; }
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
  .control-group { display: grid; gap: 12px; padding: 12px; }
  .control-group h3 { margin: 0; }
  .control-hint {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  .control-tiles { display: grid; gap: var(--tile-gap); min-width: 0; }
  .group-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 32px;
  }
  /* The button keeps its size without making the heading line taller. */
  .group-head > .family-action { margin-block: -6px; }

  /* Rows with a disc that the library has no row for: a slider, a check box. */
  .fan-row,
  .check-row { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .fan-row + .fan-row { margin-top: -8px; }
  .fan-row > :last-child,
  .check-row > .check-copy { flex: 1; min-width: 0; }
  .check-row > input { width: 22px; height: 22px; }
  .check-copy { font-weight: 600; line-height: 1.35; overflow-wrap: anywhere; }
  .check-copy small {
    margin-top: 2px;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
  }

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
  /* The disc, the name and the stepper share one line, also on a phone. */
  .stepper-row { column-gap: 8px; }
  .stepper-row .family-control-copy { flex-basis: 76px; }
  .heat-row .family-stepper-field { min-width: 64px; }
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

  .choice-row .family-control-copy { flex-basis: 64px; }

  /* Move ---------------------------------------------------------------- */
  .pill-choice { --family-segmented-radius: 999px; }
  .jog-step { flex: 0 1 200px; }
  .jog-step .family-segment-label { white-space: nowrap; }
  .control-part {
    display: grid;
    gap: 12px;
    padding-top: 14px;
    border-top: 1px solid var(--divider-color);
  }
  .confirm-copy { display: grid; gap: 12px; }
  .confirm-copy p { margin: 0; font-size: 14px; line-height: 1.5; }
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
  .jog-button:focus-visible,
  .form-field select:focus-visible,
  .form-field input:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .check-list { display: grid; gap: 4px; padding: 8px 12px; }
  .check-list .family-check { padding-block: 4px; }
  .check-list .family-check:has(input:disabled) .check-copy { color: var(--secondary-text-color); }
  .form-field { display: grid; gap: 6px; }
  .form-field label { font-size: 13px; font-weight: 600; }
  .form-field select,
  .form-field input {
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid var(--divider-color);
    border-radius: 12px;
    color: var(--primary-text-color);
    background: var(--family-surface);
    font: inherit;
    font-size: 16px;
  }
  .form-field input[type="color"] { width: 72px; padding: 4px; cursor: pointer; }
  @container (min-width: 600px) {
    .control-tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
  }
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
  .history-row { width: 100%; }

  /* Starting one ---------------------------------------------------------- */
  .modal-content > .start-summary,
  .modal-content > .start-filament,
  .modal-content > .start-running,
  .modal-content > .filament-list { padding: 12px; }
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
  .start-running,
  .start-filament,
  .start-options { display: grid; gap: 12px; }
  .filament-list { display: grid; gap: 8px; }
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
  /* The library's tile with the colour of the spool as its disc. */
  .tray-choice {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 10px;
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    text-align: start;
  }
  .tray-choice[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    box-shadow: inset 0 0 0 2px var(--family-accent-text);
  }
  .tray-choice[aria-pressed="true"] small { color: var(--primary-text-color); }
  /* The mark sits on the swatch, so it takes no room from the words. */
  .tray-check {
    display: grid;
    place-items: center;
    flex: none;
    width: 18px;
    height: 18px;
    margin-inline-start: -24px;
    transform: translateY(10px);
    --mdc-icon-size: 14px;
    border-radius: 50%;
    color: var(--card-background-color);
    background: var(--family-accent-text);
  }
  /* The reason stays readable; the rest fades. */
  .tray-choice:disabled { opacity: 1; }
  .tray-choice:disabled > .tray-swatch,
  .tray-choice:disabled .tray-copy > :not(.why) { opacity: 0.45; }
  .start-line {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
  }
  .start-line.warning { color: var(--family-warning-text); }
  .start-ready { display: grid; gap: 8px; }
  .modal-content > .start-ready,
  .modal-content > .start-options { padding: 12px; }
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
    .tray-choice[aria-pressed="false"]:enabled:hover { box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--primary-text-color) 24%, transparent); }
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
`],ul="bambu-printer-card";let fl=class extends de{constructor(){super(...arguments),this.printer=null,this.context={hass:()=>this.hass,config:()=>this.config,printer:()=>this.printer,format:()=>this.formatContext,printTitle:(e,t,i)=>this.library.title(e,t,i),open:(e,t)=>this.openDialog(e,t??this.focusedElement),moreInfo:e=>this.moreInfo(e)},this.camera=new ga(this,{...this.context,flow:()=>this.flow}),this.flow=new Ye(this,{guard:(e,t)=>"filament"===t?this.filamentPanel.guard():void 0,onClose:()=>{this.controlPanel.closed(),this.filamentPanel.closed(),this.printsPanel.closed(),this.startPanel.closed()}}),this.controlPanel=new ws(this,this.flow,this.context),this.commandContext={...this.context,commands:this.controlPanel.commands,confirm:(e,t)=>this.controlPanel.confirm(e,t),leave:e=>this.controlPanel.leave(e),feedback:(...e)=>this.controlPanel.feedback(...e)},this.filamentPanel=new Ms(this,{...this.commandContext,question:()=>this.controlPanel.filamentQuestion()}),this.charts=new lr(this),this.records=new pl(this,{...this.context,historyOpen:()=>"history"===this.flow.current,loaded:e=>this.charts.select(Ns(e),void 0)}),this.library=new cl(this,this.context),this.printContext={...this.commandContext,library:this.library,choosePrint:(e,t)=>{this.startPanel.choose(e),this.openDialog("start",t??this.focusedElement)}},this.printsPanel=new Ws(this,this.printContext),this.startPanel=new el(this,this.printContext),this.historyPanel=new Us({...this.context,records:this.records,charts:this.charts}),this.detailsPanel=new $s({...this.context,records:this.records,powerChart:()=>this.historyPanel.powerTile()}),this.overview=new al(this,{...this.printContext,records:this.records,controls:this.controlPanel,prints:this.printsPanel,camera:()=>this.camera.render()})}setConfig(e){const t=ma(e),i=JSON.stringify(this.config);this.config=t,i!==JSON.stringify(t)&&(this.flow.forceClose(!1),this.controlPanel.reset(),this.filamentPanel.reset(),this.camera.reset(),this.records.reset(),this.library.reset(),this.overview.reset(),this.printer=null,this.hass&&this.isConnected&&this.handleHass(),this.requestUpdate())}getCardSize(){return 14}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static async getConfigElement(){return await Promise.resolve().then(function(){return yl}),document.createElement("bambu-printer-card-editor")}static getStubConfig(){return{type:`custom:${ul}`,printer_entity:"",history_days:7,show_camera:!0}}connectedCallback(){super.connectedCallback(),this.handleHass()}firstUpdated(){this.camera.ensure()}willUpdate(){const e=this.focusedElement;this.focusBefore=e&&{element:e,section:e.closest("section")}}updated(e){this.isConnected&&(this.keepFocus(),(e.has("hass")||e.has("config"))&&this.handleHass(),"history"===this.flow.current&&this.records.ensureHistory(),"start"===this.flow.current&&this.startPanel.settle())}get formatContext(){return function(e,t,i){const r=e?.locale?.time_zone;return{locale:e?.locale?.language||e?.language,numberFormat:e?.locale?.number_format,timeFormat:e?.locale?.time_format,timeZone:"local"===r?void 0:r&&"server"!==r?r:"string"==typeof e?.config?.time_zone?e.config.time_zone:void 0,currency:t?.currency||i}}(this.hass,this.config,function(e,t){if(t)return t.toUpperCase();const i=Vr(e),r=i.match(/\b([A-Z]{3})\b/);return r?r[1]:i.includes("€")?"EUR":i.includes("$")?"USD":i.includes("£")?"GBP":i.toLowerCase().includes("kr")?"SEK":void 0}(this.printer?.price,this.config?.currency))}get focusedElement(){const e=this.shadowRoot?.activeElement;return e instanceof HTMLElement?e:void 0}keepFocus(){const e=this.focusBefore;if(!e||e.element.isConnected||this.focusedElement)return;const t=e.section?.isConnected?e.section.querySelector("h2, h3"):this.renderRoot.querySelector("dialog [data-family-heading]")??this.renderRoot.querySelector(".hero-task");t&&(t.tabIndex=-1,t.focus({preventScroll:!0}))}handleHass(){if(!this.isConnected||!this.hass||!this.config)return;if(!this.config.printer_entity)return void(this.printer=null);const e=wn(this.hass.states,this.config,this.hass);if(e?.camera?.entity_id!==this.printer?.camera?.entity_id&&this.camera.restart(),!e)return this.printer&&this.records.forget(),void(this.printer=null);this.printer=e,this.controlPanel.settle(),this.camera.ensure(),this.records.settle(),this.library.settle()}openDialog(e,t){this.flow.current!==e&&(this.flow.active?this.flow.push(e):this.flow.open(e,t),"history"===e&&this.records.loadHistory(),"prints"===e&&this.library.load())}moreInfo(e){e&&this.hass?.states[e]&&(this.flow.active?this.flow.handoff(()=>pt(this,e)):pt(this,e))}view(e){switch(e){case"history":return this.historyPanel.view();case"details":return this.detailsPanel.view();case"preview":return this.overview.previewView();case"prints":case"timelapse":return this.printsPanel.view(e);case"start":return this.startPanel.view();case"ams":case"tray":case"drying":case"filament":return this.filamentPanel.view(e);default:return this.controlPanel.view(e)}}renderDialog(){const e=this.flow.current;if(!e)return K;const{equalFooter:t,describedBy:i,...r}=this.view(e);return Je(this.flow,{...r,footerLayout:t?"equal":void 0,ariaDescribedBy:i})}render(){return this.config?W`
      <ha-card>
        <div class="outer">
          <div class="root family-tile-group">
            ${this.overview.header()} ${this.overview.notices()}
            ${this.renderBody()}
          </div>
        </div>
      </ha-card>
      ${this.renderDialog()}
    `:K}renderBody(){if(!this.config?.printer_entity)return this.renderSetup("Connect a printer","Select the Bambu Lab print status sensor in the card editor. The card discovers temperatures, AMS units, camera, images and power entities from the same entity prefix.",!1);if(!this.printer){const e=!!this.hass?.states[this.config.printer_entity];return W`${this.renderAccessories()}${e?this.renderSetup("Entity prefix not recognised",`The entity ${this.config.printer_entity} exists, but the related Bambu entities could not be derived. Set entity_prefix to the part before _print_status, for example h2d_0123456789abcdef.`,!0):this.renderSetup("Printer entity not found",`Home Assistant does not currently expose ${this.config.printer_entity}. Check the Bambu Lab integration, or select another print status sensor in the editor.`,!0)}`}return this.overview.body(this.renderAccessories())}renderAccessories(){const e=Qr(this.printer?.power??null);return W`<printer-accessory-controls
      .hass=${this.hass}
      .printerPowerEntity=${this.config?.printer_power_entity}
      .airPurifierEntity=${this.config?.air_purifier_entity}
      .powerReading=${null===e?void 0:Yn(e,this.formatContext)}
      .lightEntity=${ss(this.config)?this.printer?.controls.lights.find(e=>"chamber_light"===e.key)?.entity.entity_id:void 0}
      .printerStatus=${on(this.printer)}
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
    </section>`}};fl.styles=[ye,ml],e([fe({attribute:!1})],fl.prototype,"hass",void 0),e([ge()],fl.prototype,"config",void 0),e([ge()],fl.prototype,"printer",void 0),fl=e([pe(ul)],fl);let gl=class extends de{setConfig(e){this.config={...e}}patchConfig(e){if(!this.config)return;let t;try{t=ma({...this.config,...e})}catch{return}this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}picker(e,t,i,r){return this.config?W`<div class="field">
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
      ${r?W`<small>${r}</small>`:K}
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
            @change=${e=>this.patchConfig({history_days:ua(e.target.value)})}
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
    </div>`}};gl.styles=s`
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
  `,e([fe({attribute:!1})],gl.prototype,"hass",void 0),e([fe({attribute:!1})],gl.prototype,"config",void 0),gl=e([pe("bambu-printer-card-editor")],gl);var yl=Object.freeze({__proto__:null,get BambuPrinterCardEditor(){return gl}});export{fl as BambuPrinterCard};
