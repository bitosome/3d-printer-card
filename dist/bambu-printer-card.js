function e(e,t,i,r){var a,n=arguments.length,s=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var o=e.length-1;o>=0;o--)(a=e[o])&&(s=(n<3?a(s):n>3?a(t,i,s):a(t,i))||s);return n>3&&s&&Object.defineProperty(t,i,s),s}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),a=new WeakMap;let n=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=a.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&a.set(t,e))}return e}toString(){return this.cssText}};const s=e=>new n("string"==typeof e?e:e+"",void 0,r),o=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new n(i,e,r)},l=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return s(t)})(e):e,{is:c,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:m,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,y=g?g.emptyScript:"",v=f.reactiveElementPolyfillSupport,b=(e,t)=>e,x={toAttribute(e,t){switch(t){case Boolean:e=e?y:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},w=(e,t)=>!c(e,t),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:w};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let _=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:a}=h(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const n=r?.call(this);a?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=u(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...m(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(l(e))}else void 0!==e&&t.push(l(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),a=t.litNonce;void 0!==a&&r.setAttribute("nonce",a),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const a=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(t,i.type);this._$Em=e,null==a?this.removeAttribute(r):this.setAttribute(r,a),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),a="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:x;this._$Em=r;const n=a.fromAttribute(t,e.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(e,t,i,r=!1,a){if(void 0!==e){const n=this.constructor;if(!1===r&&(a=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??w)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:a},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==a||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[b("elementProperties")]=new Map,_[b("finalized")]=new Map,v?.({ReactiveElement:_}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,S=e=>e,z=k.trustedTypes,C=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,M="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+A,T=`<${E}>`,L=document,P=()=>L.createComment(""),F=e=>null===e||"object"!=typeof e&&"function"!=typeof e,R=Array.isArray,N="[ \t\n\f\r]",j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,D=/>/g,U=RegExp(`>|${N}(?:([^\\s"'>=/]+)(${N}*=${N}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,H=/"/g,q=/^(?:script|style|textarea|title)$/i,B=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),G=B(1),W=B(2),V=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),K=new WeakMap,Y=L.createTreeWalker(L,129);function Q(e,t){if(!R(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}class X{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let a=0,n=0;const s=e.length-1,o=this.parts,[l,c]=((e,t)=>{const i=e.length-1,r=[];let a,n=2===t?"<svg>":3===t?"<math>":"",s=j;for(let t=0;t<i;t++){const i=e[t];let o,l,c=-1,d=0;for(;d<i.length&&(s.lastIndex=d,l=s.exec(i),null!==l);)d=s.lastIndex,s===j?"!--"===l[1]?s=I:void 0!==l[1]?s=D:void 0!==l[2]?(q.test(l[2])&&(a=RegExp("</"+l[2],"g")),s=U):void 0!==l[3]&&(s=U):s===U?">"===l[0]?(s=a??j,c=-1):void 0===l[1]?c=-2:(c=s.lastIndex-l[2].length,o=l[1],s=void 0===l[3]?U:'"'===l[3]?H:O):s===H||s===O?s=U:s===I||s===D?s=j:(s=U,a=void 0);const h=s===U&&e[t+1].startsWith("/>")?" ":"";n+=s===j?i+T:c>=0?(r.push(o),i.slice(0,c)+M+i.slice(c)+A+h):i+A+(-2===c?t:h)}return[Q(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]})(e,t);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=Y.nextNode())&&o.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(M)){const t=c[n++],i=r.getAttribute(e).split(A),s=/([.?@])?(.*)/.exec(t);o.push({type:1,index:a,name:s[2],strings:i,ctor:"."===s[1]?re:"?"===s[1]?ae:"@"===s[1]?ne:ie}),r.removeAttribute(e)}else e.startsWith(A)&&(o.push({type:6,index:a}),r.removeAttribute(e));if(q.test(r.tagName)){const e=r.textContent.split(A),t=e.length-1;if(t>0){r.textContent=z?z.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],P()),Y.nextNode(),o.push({type:2,index:++a});r.append(e[t],P())}}}else if(8===r.nodeType)if(r.data===E)o.push({type:2,index:a});else{let e=-1;for(;-1!==(e=r.data.indexOf(A,e+1));)o.push({type:7,index:a}),e+=A.length-1}a++}}static createElement(e,t){const i=L.createElement("template");return i.innerHTML=e,i}}function J(e,t,i=e,r){if(t===V)return t;let a=void 0!==r?i._$Co?.[r]:i._$Cl;const n=F(t)?void 0:t._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(e),a._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=a:i._$Cl=a),void 0!==a&&(t=J(e,a._$AS(e,t.values),a,r)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??L).importNode(t,!0);Y.currentNode=r;let a=Y.nextNode(),n=0,s=0,o=i[0];for(;void 0!==o;){if(n===o.index){let t;2===o.type?t=new te(a,a.nextSibling,this,e):1===o.type?t=new o.ctor(a,o.name,o.strings,this,e):6===o.type&&(t=new se(a,this,e)),this._$AV.push(t),o=i[++s]}n!==o?.index&&(a=Y.nextNode(),n++)}return Y.currentNode=L,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),F(e)?e===Z||null==e||""===e?(this._$AH!==Z&&this._$AR(),this._$AH=Z):e!==this._$AH&&e!==V&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>R(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Z&&F(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=X.createElement(Q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new ee(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new X(e)),t}k(e){R(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const a of e)r===t.length?t.push(i=new te(this.O(P()),this.O(P()),this,this.options)):i=t[r],i._$AI(a),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=S(e).nextSibling;S(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ie{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,a){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=a,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Z}_$AI(e,t=this,i,r){const a=this.strings;let n=!1;if(void 0===a)e=J(this,e,t,0),n=!F(e)||e!==this._$AH&&e!==V,n&&(this._$AH=e);else{const r=e;let s,o;for(e=a[0],s=0;s<a.length-1;s++)o=J(this,r[i+s],t,s),o===V&&(o=this._$AH[s]),n||=!F(o)||o!==this._$AH[s],o===Z?e=Z:e!==Z&&(e+=(o??"")+a[s+1]),this._$AH[s]=o}n&&!r&&this.j(e)}j(e){e===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class re extends ie{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Z?void 0:e}}class ae extends ie{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Z)}}class ne extends ie{constructor(e,t,i,r,a){super(e,t,i,r,a),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??Z)===V)return;const i=this._$AH,r=e===Z&&i!==Z||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==Z&&(i===Z||r);r&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}}const oe={I:te},le=k.litHtmlPolyfillSupport;le?.(X,te),(k.litHtmlVersions??=[]).push("3.3.3");const ce=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let de=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let a=r._$litPart$;if(void 0===a){const e=i?.renderBefore??null;r._$litPart$=a=new te(t.insertBefore(P(),e),e,void 0,i??{})}return a._$AI(e),a})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}};de._$litElement$=!0,de.finalized=!0,ce.litElementHydrateSupport?.({LitElement:de});const he=ce.litElementPolyfillSupport;he?.({LitElement:de}),(ce.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const pe=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},me={attribute:!0,type:String,converter:x,reflect:!1,hasChanged:w},ue=(e=me,t,i)=>{const{kind:r,metadata:a}=i;let n=globalThis.litPropertyMetadata.get(a);if(void 0===n&&globalThis.litPropertyMetadata.set(a,n=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),n.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const a=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,a,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const a=this[r];t.call(this,i),this.requestUpdate(r,a,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function fe(e){return(t,i)=>"object"==typeof i?ue(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ge(e){return fe({...e,state:!0,attribute:!1})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ye=1,ve=2,be=3,xe=4,we=e=>(...t)=>({_$litDirective$:e,values:t});let $e=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:_e}=oe,ke=e=>e,Se=e=>void 0===e.strings,ze=()=>document.createComment(""),Ce=(e,t,i)=>{const r=e._$AA.parentNode,a=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=r.insertBefore(ze(),a),n=r.insertBefore(ze(),a);i=new _e(t,n,e,e.options)}else{const t=i._$AB.nextSibling,n=i._$AM,s=n!==e;if(s){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==n._$AU&&i._$AP(t)}if(t!==a||s){let e=i._$AA;for(;e!==t;){const t=ke(e).nextSibling;ke(r).insertBefore(e,a),e=t}}}return i},Me=(e,t,i=e)=>(e._$AI(t,i),e),Ae={},Ee=(e,t=Ae)=>e._$AH=t,Te=e=>{e._$AR(),e._$AA.remove()},Le=(e,t,i)=>{const r=new Map;for(let a=t;a<=i;a++)r.set(e[a],a);return r},Pe=we(class extends $e{constructor(e){if(super(e),e.type!==ve)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;void 0===i?i=t:void 0!==t&&(r=t);const a=[],n=[];let s=0;for(const t of e)a[s]=r?r(t,s):s,n[s]=i(t,s),s++;return{values:n,keys:a}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){const a=(e=>e._$AH)(e),{values:n,keys:s}=this.dt(t,i,r);if(!Array.isArray(a))return this.ut=s,n;const o=this.ut??=[],l=[];let c,d,h=0,p=a.length-1,m=0,u=n.length-1;for(;h<=p&&m<=u;)if(null===a[h])h++;else if(null===a[p])p--;else if(o[h]===s[m])l[m]=Me(a[h],n[m]),h++,m++;else if(o[p]===s[u])l[u]=Me(a[p],n[u]),p--,u--;else if(o[h]===s[u])l[u]=Me(a[h],n[u]),Ce(e,l[u+1],a[h]),h++,u--;else if(o[p]===s[m])l[m]=Me(a[p],n[m]),Ce(e,a[h],a[p]),p--,m++;else if(void 0===c&&(c=Le(s,m,u),d=Le(o,h,p)),c.has(o[h]))if(c.has(o[p])){const t=d.get(s[m]),i=void 0!==t?a[t]:null;if(null===i){const t=Ce(e,a[h]);Me(t,n[m]),l[m]=t}else l[m]=Me(i,n[m]),Ce(e,a[h],i),a[t]=null;m++}else Te(a[p]),p--;else Te(a[h]),h++;for(;m<=u;){const t=Ce(e,l[u+1]);Me(t,n[m]),l[m++]=t}for(;h<=p;){const e=a[h++];null!==e&&Te(e)}return this.ut=s,Ee(e,l),V}}),Fe=o`
  ${s("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,Re={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo"};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ne(e){return G`<ha-icon .icon=${Re[e]} aria-hidden="true"></ha-icon>`}const je=o`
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
  .family-action[aria-busy="true"]:disabled {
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
`,Ie=o`
  .family-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 8px 3px;
  }
  .family-brand {
    width: 46px;
    height: 46px;
    flex: 0 0 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
  }
  .family-brand ha-icon {
    width: 26px;
    height: 26px;
    --mdc-icon-size: 26px;
  }
  .family-identity {
    min-width: 0;
    flex: 1;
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
`,De=o`
  .family-metrics {
    display: grid;
    grid-template-columns: repeat(
      var(--family-metric-columns, 2),
      minmax(0, 1fr)
    );
    gap: 8px;
    align-items: stretch;
  }
  .family-metric {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    text-align: start;
    padding: 12px;
    display: grid;
    grid-template-rows: 1fr auto;
    gap: 6px;
    min-height: var(--family-metric-height, 100px);
  }
  .family-metric-top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 18px auto;
    gap: 6px 4px;
    align-items: center;
    color: var(--secondary-text-color);
  }
  .family-metric-top ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    grid-column: 1;
    grid-row: 1;
  }
  .family-metric-top .family-metric-trailing {
    width: 16px;
    height: 16px;
    --mdc-icon-size: 16px;
    grid-column: 2;
    opacity: 0.6;
  }
  .family-metric-label {
    grid-column: 1/-1;
    grid-row: 2;
    min-width: 0;
    font-size: 12px;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .family-metric-value {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 3px;
    font-size: clamp(22px, 6.4cqw, 28px);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .family-metric-value small {
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0;
    color: var(--secondary-text-color);
  }
  .family-metric-value.missing {
    font-size: 13px;
    line-height: 1.4;
    letter-spacing: 0;
    min-height: 28px;
    align-items: center;
  }
  @container (max-width:340px) {
    .family-metric {
      padding: 10px;
    }
  }
`,Ue=o`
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
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
  }
`,Oe=o`
  .family-navigation {
    display: grid;
    grid-template-columns: repeat(var(--family-nav-columns, 4), minmax(0, 1fr));
    gap: 4px;
    padding: 5px;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    position: relative;
    z-index: 1;
  }
  .family-navigation button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 56px;
    padding: 8px 4px;
    border: 0;
    background: transparent;
    border-radius: max(0px, calc(var(--tile-border-radius, 12px) - 3px));
    font: inherit;
    font-size: 12px;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .family-navigation button[aria-current="page"] {
    background: var(--family-surface);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px #0001;
  }
  .family-navigation button:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 1px;
  }
`,He=o`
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
`,qe=new WeakMap;function Be(e,t={}){if(e.open)return;qe.get(e)?.cleanup();const i=t.opener||function(e){let t=e.activeElement;for(;t&&t.shadowRoot&&t.shadowRoot.activeElement;)t=t.shadowRoot.activeElement;return t instanceof HTMLElement?t:void 0}(e.ownerDocument);let r=!1;const a=t=>{const i=e.getBoundingClientRect();return t.target===e&&(t.clientX<i.left||t.clientX>i.right||t.clientY<i.top||t.clientY>i.bottom)},n=e=>{r=a(e)},s=e=>{const i=r&&a(e);r=!1,i&&t.onBackdrop?.()},o=()=>{r=!1},l=()=>{e.removeEventListener("close",c),e.removeEventListener("pointerdown",n),e.removeEventListener("pointerup",s),e.removeEventListener("pointercancel",o),qe.delete(e)},c=()=>{l(),i?.isConnected&&!i.closest("[inert]")&&i.focus({preventScroll:!0})};e.addEventListener("close",c),e.addEventListener("pointerdown",n),e.addEventListener("pointerup",s),e.addEventListener("pointercancel",o),qe.set(e,{opener:i,cleanup:l});try{e.showModal()}catch(e){throw l(),e}t.initialFocus?.focus({preventScroll:!0})}function Ge(e){e&&(qe.get(e)?.cleanup(),e.open&&e.close())}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const We=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),We(e,t);return!0},Ve=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},Ze=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Qe(t)}};function Ke(e){void 0!==this._$AN?(Ve(this),this._$AM=e,Ze(this)):this._$AM=e}function Ye(e,t=!1,i=0){const r=this._$AH,a=this._$AN;if(void 0!==a&&0!==a.size)if(t)if(Array.isArray(r))for(let e=i;e<r.length;e++)We(r[e],!1),Ve(r[e]);else null!=r&&(We(r,!1),Ve(r));else We(this,e)}const Qe=e=>{e.type==ve&&(e._$AP??=Ye,e._$AQ??=Ke)};class Xe extends $e{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Ze(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(We(this,e),Ve(this))}setValue(e){if(Se(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}const Je=new WeakMap,et=we(class extends Xe{render(e){return Z}update(e,[t]){const i=t!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),Z}rt(e){if(void 0!==this.G)if(this.isConnected||(e=void 0),"function"==typeof this.G){const t=this.ht??globalThis;let i=Je.get(t);void 0===i&&(i=new WeakMap,Je.set(t,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,e),void 0!==e&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return"function"==typeof this.G?Je.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});class tt{constructor(e,t={}){this.host=e,this.options=t,this.routes=[],this.focusAfterUpdate=!1,this.revision=0,this.scrollPositions=new Map,this.confirmationScroll=0,this.returnToDraft=!1,this.confirmation="",this.notice="",this.back=()=>this.canBack?this.attempt("back",()=>{const e=this.current;this.routes.pop(),this.update(e)}):this.close(),this.close=()=>this.attempt("close",()=>this.forceClose()),this.requestBack=()=>this.back(),this.requestClose=()=>this.close(),this.keepEditing=()=>{this.confirmation="",this.deferred=void 0,this.notice="",this.returnToDraft=!0,this.focusAfterUpdate=!0,this.host.requestUpdate()},this.discardAndContinue=()=>{this.deferred?.()},this.onCancel=e=>{e.preventDefault(),this.confirmation?this.keepEditing():this.close()},this.dialogRef=e=>{const t=e;this.dialog&&t!==this.dialog&&Ge(this.dialog),this.dialog=t},e.addController?.(this)}get current(){return this.routes[this.routes.length-1]}get stack(){return[...this.routes]}get active(){return this.routes.length>0}get canBack(){return this.routes.length>1}get generation(){return this.revision}isCurrent(e){return this.active&&e===this.revision}configure(e){this.options=e}update(e){e&&this.dialog&&this.scrollPositions.set(e,this.dialog.querySelector(".family-dialog-body")?.scrollTop||0),this.confirmation="",this.notice="",this.deferred=void 0,this.revision++,this.focusAfterUpdate=!0,this.options.onChange?.(this.current,e),this.host.requestUpdate()}open(e,t){return this.attempt("navigate",()=>{const i=this.current;this.active||(this.opener=t),this.scrollPositions.clear(),this.routes=[e],this.update(i)})}push(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.push(e),this.update(t)})}replace(e){return this.attempt("navigate",()=>{const t=this.current;this.routes.splice(Math.max(0,this.routes.length-1),1,e),this.update(t)})}forceClose(e=!0){if(!this.active)return;const t=this.current;var i;e?(i=this.dialog,i?.open&&i.close()):Ge(this.dialog),this.routes=[],this.update(t),this.options.onClose?.()}handoff(e){return this.attempt("close",()=>{this.forceClose(!1),e()})}attempt(e,t){const i=this.active?this.options.guard?.(e,this.current):void 0;if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",this.host.requestUpdate(),!1;if(i?.dirty){if(!this.confirmation){const e=this.dialog?.getRootNode();this.confirmationFocus=e?.activeElement instanceof HTMLElement?e.activeElement:void 0,this.confirmationScroll=this.dialog?.querySelector(".family-dialog-body")?.scrollTop||0}return this.confirmation=i.message||"Discard unsaved changes?",this.deferred=()=>{const i=this.options.guard?.(e,this.current);if(i?.pending)return this.notice=i.message||"Wait for the current request to finish.",void this.host.requestUpdate();i?.discard?.(),t()},this.focusAfterUpdate=!0,this.host.requestUpdate(),!1}return t(),!0}hostUpdated(){if(this.dialog&&this.active&&(Be(this.dialog,{opener:this.opener,onBackdrop:this.close}),this.focusAfterUpdate)){this.focusAfterUpdate=!1;const e=this.dialog.querySelector(".family-dialog-body");if(this.returnToDraft&&(this.returnToDraft=!1,e&&(e.scrollTop=this.confirmationScroll),this.confirmationFocus?.isConnected&&this.dialog.contains(this.confirmationFocus)))return void this.confirmationFocus.focus({preventScroll:!0});e&&!this.confirmation&&this.current&&(e.scrollTop=this.scrollPositions.get(this.current)||0);const t=this.dialog.querySelector("[data-family-initial-focus]");(this.confirmation?this.dialog.querySelector("[data-family-keep]"):t||this.dialog.querySelector("[data-family-heading]"))?.focus({preventScroll:!0})}}hostDisconnected(){Ge(this.dialog),this.dialog=void 0,this.routes=[],this.scrollPositions.clear(),this.confirmationFocus=void 0,this.returnToDraft=!1,this.deferred=void 0,this.confirmation="",this.notice="",this.revision++}}function it(e,t){return e.active?G`<dialog
    class="family-dialog ${t.long?"long":""} ${t.className||""}"
    id=${t.id||Z}
    style=${t.wide?"--family-dialog-width:720px":""}
    aria-label=${t.title}
    aria-describedby=${t.ariaDescribedBy||Z}
    @cancel=${e.onCancel}
    ${et(e.dialogRef)}
  >
    <header class="family-dialog-header">
      ${e.canBack&&!e.confirmation?G`<button
            type="button"
            class="family-icon-button"
            title="Back"
            aria-label="Back"
            @click=${e.back}
          >
            ${Ne("back")}
          </button>`:Z}
      <h2 tabindex="-1" data-family-heading>${t.title}</h2>
      ${i=`Close ${t.title}`,r=e.close,G`<button
    type="button"
    class="family-icon-button"
    title="Close"
    aria-label=${i}
    @click=${r}
  >
    ${Ne("close")}
  </button>`}
    </header>
    <div class="family-dialog-body ${t.bodyClass||""}">
      ${e.notice?G`<p class="family-notice" role="status">${e.notice}</p>`:Z}
      ${e.confirmation?G`<section aria-label="Unsaved changes">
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
          </section>`:Z}
      <div ?hidden=${!!e.confirmation}>${t.content}</div>
    </div>
    ${null==t.footer||t.footer===Z||!1===t.footer||e.confirmation?Z:G`<footer class="family-dialog-footer ${"equal"===t.footerLayout?"equal":""}">${t.footer}</footer>`}
  </dialog>`:Z;var i,r}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const rt=e=>e??Z,at=e=>null!=e&&Number.isFinite(e)?Math.min(100,Math.max(0,e)):void 0;function nt(e){const{value:t,target:i,tone:r,valueText:a,range:n}=function(e){const t=at(e.value),i=at(e.target),r=at(e.range?.from),a=at(e.range?.to);return{value:t,target:i,range:void 0!==r&&void 0!==a&&a>r?{from:r,width:a-r}:void 0,tone:e.tone||"accent",valueText:e.valueText??(void 0===t?"Unavailable":`${Math.round(t)}%`)}}(e);return G`<div
    class="family-level-meter ${e.className||""}"
    role=${e.role||"meter"}
    aria-label=${e.label}
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow=${rt(t)}
    aria-valuetext=${a}
  >${void 0===n?Z:G`<span class="family-level-range" style=${`left:${n.from}%;width:${n.width}%`}></span>`}<span class="family-level-fill" data-tone=${r} style=${`width:${t??0}%`}></span>${void 0===i?Z:G`<span class="family-level-target" style=${`left:clamp(1px, ${i}%, calc(100% - 1px))`}></span>`}</div>`}const st=o`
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
`,ot={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},lt=e=>e?G`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:Z;function ct(){return G`<span class="family-pending-indicator" aria-hidden="true"></span>`}function dt(e){return G`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${rt(e.ariaLabel)}
    aria-haspopup=${rt(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${e.disabled||e.pending}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.onClick}
  >
    ${e.pending?ct():lt(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function ht(e){const t=e.pending?ct():lt(e.icon);return G`<button
    type="button"
    class="family-action family-toggle ${e.className||""}"
    aria-pressed=${e.pressed?"true":"false"}
    title=${e.title||e.label}
    aria-label=${rt(e.ariaLabel)}
    ?disabled=${e.disabled||e.pending}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.onClick}
  >
    ${t}<span>${e.label}</span><ha-icon
      class="family-toggle-check"
      .icon=${Re.check}
      aria-hidden="true"
    ></ha-icon>
  </button>`}function pt(e){const t=e.ariaLabel?[e.ariaLabel,e.secondary].filter(Boolean).join(", "):void 0,i=G`${lt(e.icon)}<span
      class="family-chip-text"
      aria-hidden=${rt(t?"true":void 0)}
      ><span>${e.label}</span>${e.secondary?G`<span class="family-chip-secondary">${e.secondary}</span>`:Z}</span
    >${t&&!e.onClick?G`<span class="family-visually-hidden">${t}</span>`:Z}`,r=`family-chip ${e.className||""}`;return e.onClick?G`<button
        type="button"
        class=${r}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        aria-label=${rt(t)}
        aria-haspopup=${rt(e.hasPopup)}
        @click=${e.onClick}
      >
        ${i}
      </button>`:G`<span
        class=${r}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        >${i}</span
      >`}function mt(e){const t=e.tone||"neutral",i=!1===e.icon?void 0:e.icon||ot[t],r=[...e.action?[e.action]:[],...e.actions||[]];return G`<div
    class="family-notice ${e.className||""}"
    data-tone=${t}
    role=${e.role||("error"===t?"alert":"status")}
  >
    ${i?G`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:Z}<div class="family-notice-content">
      ${e.title?G`<strong class="family-notice-title">${e.title}</strong>`:Z}<span class="family-notice-message">${e.message}</span>${e.body?G`<div class="family-notice-body">${e.body}</div>`:Z}
    </div>${r.length?G`<div class="family-notice-actions">${r.map(e=>dt(e))}</div>`:Z}
  </div>`}function ut(e){return"loading"===e.state?G`<div class="family-async-state" role="status">
      ${ct()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?G`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:mt({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const ft=o`
  ${st}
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
    .family-action.quiet:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--primary-color);
  }
  /*
   * Unpressed, the check keeps its slot (so selecting never changes the pill's width,
   * whatever padding a card sets) and the label is shifted by half that slot
   * (22px icon + 8px gap) so it reads centred. translate does not affect layout.
   * Low specificity: a left-aligned option list can reset it with "translate: none".
   */
  .family-toggle[aria-pressed="false"] .family-toggle-check {
    visibility: hidden;
  }
  .family-toggle:where([aria-pressed="false"]:has(> .family-toggle-check)) > :where(:not(.family-toggle-check)) {
    translate: 15px 0;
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
  .family-metric-trailing[data-tone] {
    color: var(--family-tone, var(--secondary-text-color));
  }
  button.family-metric {
    font: inherit;
    color: inherit;
    border: 0;
    cursor: pointer;
  }
  button.family-metric:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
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
  .family-disclosure-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  .family-disclosure-toggle > span:first-child {
    flex: 1;
  }
  .family-disclosure-toggle ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function gt(e,t){e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const yt=we(class extends $e{constructor(e){if(super(e),e.type!==be&&e.type!==ye&&e.type!==xe)throw Error("The `live` directive is not allowed on child or event bindings");if(!Se(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===V||t===Z)return t;const i=e.element,r=e.name;if(e.type===be){if(t===i[r])return V}else if(e.type===xe){if(!!t===i.hasAttribute(r))return V}else if(e.type===ye&&i.getAttribute(r)===t+"")return V;return Ee(e),t}});function vt(e){const{field:t}=e,i=!!e.disabled||!!e.pending,r=(t,r)=>G`<button
    type="button"
    data-step=${t<0?"down":"up"}
    aria-label=${`${t<0?"Decrease":"Increase"} ${e.label}`}
    ?disabled=${i||!r}
    @click=${()=>e.onStep(t)}
  >
    <ha-icon .icon=${t<0?Re.remove:Re.add} aria-hidden="true"></ha-icon>
  </button>`;return G`<div
    class="family-stepper ${e.className||""}"
    role="group"
    aria-label=${e.label}
    aria-busy=${e.pending?"true":"false"}
  >
    ${r(-1,!1!==e.canDecrease)}
    ${t?G`<label class="family-stepper-field"
          ><input
            type="number"
            inputmode="numeric"
            aria-label=${e.unit?`${e.label}, ${e.unit}`:e.label}
            min=${rt(t.min)}
            max=${rt(t.max)}
            step=${rt(t.step)}
            .value=${void 0===t.value?"":String(t.value)}
            ?disabled=${i}
            @input=${e=>{const i=e.target.valueAsNumber;Number.isFinite(i)&&t.onInput?.(i)}}
            @change=${e=>{const i=e.target,r=""===i.value.trim()?NaN:Number(i.value);if(!Number.isFinite(r))return void(i.value=void 0===t.value?"":String(t.value));const a=Math.min(t.max??r,Math.max(t.min??r,r));i.value=String(a),t.onChange(a)}}
          />${e.unit?G`<span aria-hidden="true">${e.unit}</span>`:Z}</label
        >`:G`<output
          >${e.value}${e.unit?G`<small>${e.unit}</small>`:Z}</output
        >`}
    ${r(1,!1!==e.canIncrease)}
  </div>`}function bt(e){return G`<div class="family-control-row ${e.className||""}">
    ${e.icon?G`<ha-icon .icon=${e.icon} aria-hidden="true"></ha-icon>`:Z}<span class="family-control-copy"
      ><strong>${e.label}</strong>${e.secondary?G`<small>${e.secondary}</small>`:Z}</span
    >
    <div class="family-control-end">${e.control}</div>
  </div>`}const xt=o`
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
  .family-range input {
    width: 100%;
    height: 44px;
    margin: 0;
    accent-color: var(--primary-color);
    cursor: pointer;
    /* Vertical page scrolling still starts on the slider. */
    touch-action: pan-y;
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
  .family-control-copy {
    display: grid;
    flex: 1 1 120px;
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
`;function wt(e,t="static",i=!1){if(!e||"none"===t||!i)return{style:"",overlay:Z};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===t?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:G`<div class="glow-overlay" aria-hidden="true"></div>`}}const $t=o`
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
`;function _t(e){return G`<div class="glow-under" style=${e.style} aria-hidden="true">
    ${e.overlay}
  </div>`}const kt="Unavailable",St=e=>e?.locale?.language||e?.language||"en";const zt=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Ct(e){try{return e()}catch{return kt}}const Mt=e=>"none"!==e?.locale?.number_format;function At(e,t,i={}){const r=function(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!zt.test(e.trim()))return;const t=Number(e.trim());return Number.isFinite(t)?t:void 0}(t);if(void 0===r)return kt;const a=Ct(()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return St(e)}}(e),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:Mt(e)}).format(r));return i.unit&&a!==kt?`${a} ${i.unit}`:a}function Et(e,t,i){const r=function(e){if(null==e||""===e)return;const t=e instanceof Date?e:new Date(e);return Number.isFinite(t.getTime())?t:void 0}(t);if(!r)return kt;const a="hour"in i||"minute"in i?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,n=void 0===a?{}:{hourCycle:a?"h12":"h23"},s=t=>new Intl.DateTimeFormat(St(e),{...i,...n,timeZone:t}).format(r);return Ct(()=>{try{return s(function(e){const t=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!t||"UTC"===t)return e?.config?.time_zone||void 0}(e))}catch{return s(void 0)}})}const Tt=o`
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
  .family-device-face.on { background: var(--tile-face-active); }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings { color: var(--family-muted-active); }
  .family-device-face:disabled { cursor: default; }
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
  .family-device-disc.on { background: var(--switch-on-color, #ffc107); color: var(--icon-on-fill); }
  .family-device-disc.on[data-device-tone="power"] { background: var(--switch-smart-on-color, #00c853); }
  .family-device-disc.on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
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
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`;o`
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
`;function Lt(e,t,i){const r=Math.min(5,Math.max(1,e.scale)),a=Math.max(0,t)*(r-1)/2,n=Math.max(0,i)*(r-1)/2;return{scale:r,x:Math.max(-a,Math.min(a,e.x)),y:Math.max(-n,Math.min(n,e.y))}}const Pt=e=>e.composedPath().some(e=>{const t=e;return"function"==typeof t.matches&&t.matches("button, a, input, select, textarea, [role=button], [data-media-control]")});class Ft{constructor(e,t){this.host=e,this.options=t,this.state={scale:1,x:0,y:0},this.suppressClick=!1,this.reset=()=>{const e=1!==this.state.scale||0!==this.state.x||0!==this.state.y;this.state={scale:1,x:0,y:0},this.gesture=void 0,this.suppressClick=!1,e&&this.host.requestUpdate()},this.dispose=()=>{this.reset()},this.touchStart=Object.assign(e=>{if(!this.options.enabled()||Pt(e))return void(this.gesture=void 0);const t=this.points(e);2===t.length||1===t.length&&this.state.scale>1?(e.preventDefault(),this.suppressClick=!0,this.gesture={points:t,state:this.state}):(this.gesture=void 0,this.suppressClick=!1)},{passive:!1}),this.touchMove=Object.assign(e=>{if(!this.options.enabled()||!this.gesture)return;e.preventDefault();const t=e.currentTarget;this.state=function(e,t,i,r,a){if(!t.length||t.length!==i.length)return e;if(1===t.length)return Lt({...e,x:e.x+i[0].x-t[0].x,y:e.y+i[0].y-t[0].y},r,a);const n=e=>Math.hypot(e[1].x-e[0].x,e[1].y-e[0].y);if(n(t)<1)return e;const s=e=>({x:(e[0].x+e[1].x)/2-r/2,y:(e[0].y+e[1].y)/2-a/2}),o=s(t),l=s(i),c=Math.min(5,Math.max(1,e.scale*n(i)/n(t))),d=c/e.scale;return Lt({scale:c,x:l.x-(o.x-e.x)*d,y:l.y-(o.y-e.y)*d},r,a)}(this.gesture.state,this.gesture.points,this.points(e),t.clientWidth,t.clientHeight),this.host.requestUpdate()},{passive:!1}),this.touchEnd=Object.assign(e=>{this.gesture=void 0,"touchcancel"!==e.type&&e.touches.length&&this.touchStart(e)},{passive:!1}),this.consumeClick=e=>!(Pt(e)||!this.suppressClick)&&(this.suppressClick=!1,e.preventDefault(),e.stopPropagation(),!0),e.addController?.(this)}get transform(){return`translate(${this.state.x}px, ${this.state.y}px) scale(${this.state.scale})`}hostDisconnected(){this.dispose()}points(e){const t=e.currentTarget.getBoundingClientRect();return Array.from(e.touches).slice(0,2).map(e=>({x:e.clientX-t.left,y:e.clientY-t.top}))}}const Rt=new WeakMap;const Nt=(e,t)=>e.isEnabled&&e.isFullscreen&&(e.element===t||function(e){const t=e.getRootNode?.();if(t&&(t.fullscreenElement??t.webkitFullscreenElement)===e)return!0;for(const t of[":fullscreen",":-webkit-full-screen"])try{if(e.matches(t))return!0}catch{}return!1}(t));async function jt(e,t=600){const i=Date.now();for(;!e();){if(Date.now()-i>=t)return!1;await new Promise(e=>setTimeout(e,30))}return!0}function It(e){const t=e,i=e=>e.fullscreenElement??e.webkitFullscreenElement??null;return{get isEnabled(){return!0===t.fullscreenEnabled||!0===t.webkitFullscreenEnabled},get isFullscreen(){return null!==i(t)},get element(){let e=i(t);const r=new Set;for(;e?.shadowRoot&&!r.has(e);){r.add(e);const t=i(e.shadowRoot);if(!t)break;e=t}return e},async request(e){const t=e,i=t.requestFullscreen??t.webkitRequestFullscreen;if(!i)throw new Error("Native fullscreen is not supported.");await i.call(t)},async exit(){const e=t.exitFullscreen??t.webkitExitFullscreen;if(!e)throw new Error("Native fullscreen is not supported.");await e.call(t)}}}const Dt=o`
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
`,Ut=Symbol.for("bitosome.ha-card-ui.media-viewport-lock.v1"),Ot=e=>({value:e.style.getPropertyValue("overflow"),priority:e.style.getPropertyPriority("overflow")}),Ht=(e,t)=>{"hidden"===e.style.getPropertyValue("overflow")&&(t.value?e.style.setProperty("overflow",t.value,t.priority):e.style.removeProperty("overflow"))},qt=e=>{let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t instanceof(e.defaultView?.HTMLElement??HTMLElement)?t:void 0},Bt=e=>{const t=[],i=e=>{for(const r of Array.from(e.children)){const e=r;if(e.matches("[hidden], [inert], [disabled]"))continue;const a=e.ownerDocument.defaultView?.getComputedStyle(e);"none"!==a?.display&&"hidden"!==a?.visibility&&(e.tabIndex>=0&&e.matches("button, a[href], input, select, textarea, [tabindex]")&&t.push(e),e.shadowRoot?i(e.shadowRoot):i(e))}};return e.shadowRoot?i(e.shadowRoot):i(e),t};class Gt{constructor(e,t={}){this.host=e,this.options=t,this.previousPopover=null,this.previousTabIndex=null,this.popoverOpen=!1,this.onToggle=e=>{if("closed"===e.newState&&this.popoverOpen){try{if(this.target?.matches(":popover-open"))return}catch{}this.close()}},this.onKeyDown=e=>{const t=this.target;if(!t)return;const i=t.ownerDocument,r=i[Ut]?.owners;if(r?.[r.length-1]===this)if("Escape"===e.key)e.preventDefault(),e.stopImmediatePropagation(),this.close();else if("Tab"===e.key){const r=Bt(t),a=qt(i),n=a?r.indexOf(a):-1,s=r.length?e.shiftKey?r[(n<=0?r.length:n)-1]:r[(n+1)%r.length]:t;e.preventDefault(),e.stopImmediatePropagation(),s.focus({preventScroll:!0})}},e.addController?.(this)}get active(){return!!this.target}open(e,t){if(this.target===e||!e.isConnected)return;this.close(!1),this.target=e,this.opener=t??qt(e.ownerDocument),this.previousPopover=e.getAttribute("popover"),this.previousTabIndex=e.getAttribute("tabindex"),e.setAttribute("data-media-fullscreen",""),null===this.previousTabIndex&&(e.tabIndex=-1);const i=e.ownerDocument;let r=i[Ut];if(r||(r={owners:[],root:Ot(i.documentElement),body:i.body?Ot(i.body):void 0},i[Ut]=r,i.documentElement.style.setProperty("overflow","hidden"),i.body?.style.setProperty("overflow","hidden")),r.owners.push(this),i.addEventListener("keydown",this.onKeyDown,!0),e.addEventListener("toggle",this.onToggle),"function"==typeof e.showPopover)try{e.setAttribute("popover","manual"),e.showPopover(),this.popoverOpen=!0}catch{this.restorePopover(e)}this.options.onChange?.(!0),this.host.requestUpdate();const a=Bt(e);(this.opener&&a.includes(this.opener)?this.opener:a[0]??e).focus({preventScroll:!0})}close(e=!0){const t=this.target;if(!t)return;this.target=void 0;const i=t.ownerDocument;if(i.removeEventListener("keydown",this.onKeyDown,!0),t.removeEventListener("toggle",this.onToggle),this.popoverOpen)try{t.hidePopover()}catch{}this.popoverOpen=!1,this.restorePopover(t),t.removeAttribute("data-media-fullscreen"),null===this.previousTabIndex?t.removeAttribute("tabindex"):t.setAttribute("tabindex",this.previousTabIndex);const r=i[Ut],a=r?.owners[r.owners.length-1]===this;r&&(r.owners=r.owners.filter(e=>e!==this),r.owners.length||(Ht(i.documentElement,r.root),i.body&&r.body&&Ht(i.body,r.body),delete i[Ut])),this.options.onChange?.(!1),this.host.requestUpdate();const n=this.opener;this.opener=void 0,e&&a&&n?.isConnected&&n.focus({preventScroll:!0})}hostDisconnected(){this.close(!1)}hostUpdated(){this.target&&!this.target.isConnected&&this.close(!1)}restorePopover(e){null===this.previousPopover?e.removeAttribute("popover"):e.setAttribute("popover",this.previousPopover)}}function Wt(e){const t=e.active&&e.activeIcon?e.activeIcon:e.icon;return G`<button
    type="button"
    class="family-media-button ${e.active?"active":""} ${e.className||""}"
    title=${e.label}
    aria-label=${e.label}
    aria-pressed=${void 0===e.pressed?Z:String(e.pressed)}
    aria-busy=${e.pending?"true":Z}
    ?disabled=${e.disabled}
    data-media-control
    @click=${e.onClick}
  >
    ${e.pending?ct():G`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}
  </button>`}const Vt=o`
  --family-media-inset-top: max(8px, var(--safe-area-inset-top, 0px), env(safe-area-inset-top, 0px));
  --family-media-inset-right: max(8px, var(--safe-area-inset-right, 0px), env(safe-area-inset-right, 0px));
  --family-media-inset-bottom: max(8px, var(--safe-area-inset-bottom, 0px), env(safe-area-inset-bottom, 0px));
  --family-media-inset-left: max(8px, var(--safe-area-inset-left, 0px), env(safe-area-inset-left, 0px));
`,Zt=o`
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
    ${Vt}
  }
  :fullscreen {
    ${Vt}
  }
  :-webkit-full-screen {
    ${Vt}
  }
`,Kt=15,Yt=24,Qt=8,Xt=36,Jt=22,ei=36e5,ti=[9e5,18e5,ei,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],ii=[82,360],ri=.25,ai=(e,t,i)=>Math.min(i,Math.max(t,e)),ni=e=>"number"==typeof e&&Number.isFinite(e),si=e=>Number(e.toPrecision(12));function oi(e){return ai(Math.round(e)||0,ii[0],ii[1])}function li(e,t=0){const i=Math.max(0,Math.floor(t)||0);return oi(e)+(i?i*Jt+6:0)}function ci(e,t){const[i,r]=e,[a,n]=t,s=r-i,o=e=>0===s?(a+n)/2:a+(e-i)/s*(n-a);return o.invert=e=>n===a||0===s?i:i+(e-a)/(n-a)*s,o.domain=[i,r],o.range=[a,n],o}const di=[1,2,2.5,3,4,5,6,8];function hi(e,t={}){if(!(e>0&&Number.isFinite(e)))return 1;if(t.integer&&e<=1)return 1;const i=Math.pow(10,Math.floor(Math.log10(e))),r=e/i,a=t.integer&&i<10?di.filter(e=>2.5!==e):di,n=a.find(e=>e>=r-1e-9)??10;return si(n*i)}const pi=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function mi(e){if(!(e>0&&Number.isFinite(e)))return 0;const t=ai(2-Math.floor(Math.log10(e)),0,12);let i=0;for(;i<t;){const t=e*Math.pow(10,i),r=Math.round(t);if(r>0&&Math.abs(t-r)<1e-6*t)break;i++}return i}const ui=e=>ai(Math.round(e)||5,2,9);function fi(e,t){const i=ui(t.lines),r=i-1,a=ni(t.min)?t.min:void 0;let n=ni(t.max)?t.max:void 0;void 0===a||void 0===n||n>a||(n=void 0);const s=(e,t)=>{const a=Array.from({length:i},(i,r)=>{const a=si(e+t*r);return Math.abs(a)<1e-9*Math.abs(t)?0:a});return{min:a[0],max:a[r],step:si(t),ticks:a}};if(void 0!==a&&void 0!==n)return s(a,(n-a)/r);const o=e.filter(ni);let l=o.length?Math.min(...o):0,c=o.length?Math.max(...o):0;t.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==a&&(l=a),void 0!==n&&(c=n);const d=ni(t.minSpan)&&t.minSpan>0?t.minSpan:0,h=Math.max(d,c>l?0:1),p=c-l<h;if(p)if(void 0!==a||0===l)c=l+h;else if(void 0!==n||0===c)l=c-h;else{const e=(l+c)/2;l=e-h/2,c=e+h/2}const m=l,u=c,f=p?0:(c-l)*(ni(t.pad)?Math.max(0,t.pad):.04);void 0===n&&0!==c&&(c=c<0?Math.min(0,c+f):c+f),void 0===a&&0!==l&&(l=l>0?Math.max(0,l-f):l-f);const g=hi((u-m)/r,t),y=ni(t.decimals)?ai(Math.round(t.decimals),0,12):0,v=e=>void 0!==n?(m-e.min)/(e.max-e.min):(e.max-u)/(e.max-e.min),b=e=>s(void 0!==n?c-e*r:l,e),x=e=>{if(v(e)<=ri)return e;const i=Math.max(y,mi(e.step)),a=e=>mi(e.step)<=i&&!(void 0!==n?e.min<0&&m>=0:e.max>0&&u<=0);let s=e;const o=b(g);if(g<e.step&&v(o)>=-1e-9&&a(o)){if(v(o)<=ri)return o;s=o}const d=(c-l)/r,h=b(function(e,t,i){if(t)return Math.max(1,Math.ceil(e-1e-9));const r=Math.pow(10,Math.floor(Math.log10(e)));return pi.map(e=>si(e*r)).find(t=>t>=e-1e-9*r&&mi(t)<=i)??si(10*r)}(d,t.integer,i));if(h.step<s.step&&v(h)<=ri&&a(h))return h;const p=b(d);return t.integer||!a(p)?s:p};if(void 0!==n){const e=hi((c-l)/r,t);return x(l>=0&&c-e*r<0&&c>0?s(0,c/r):s(c-e*r,e))}if(void 0!==a){const e=hi((c-l)/r,t);return x(s(l,c<=0&&l+e*r>0&&l<0?-l/r:e))}const w=(e,t,i)=>{const a=Math.floor(si(t/e));return(a+r)*e>=i-1e-9*Math.abs(e)?a:void 0},$=(e,a)=>{for(let n=0;n<40;n++){const n=(a?w(e,l,c):void 0)??w(e,m,u);if(void 0!==n){const t=Array.from({length:i},(t,i)=>si((n+i)*e));return{min:t[0],max:t[r],step:e,ticks:t}}e=hi(1.000001*e,t)}},_=$(hi((c-l)/r,t),!0);if(_){const e=_.max-_.min;if(e-(u-m)<=ri*e)return _;const t=$(g,!1);return t&&t.step<_.step&&mi(t.step)<=Math.max(y,mi(_.step))?t:_}const k=hi((c-l)/4,t),S=[si(Math.floor(si(l/k))*k),si(Math.ceil(si(c/k))*k)];return{min:S[0],max:S[1],step:k,ticks:S}}function gi(e,t=5.8){return e.length*t}const yi=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,vi=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,bi={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let xi;function wi(e){if(/^[\x20-\x7e]*$/.test(e))return e.split("");if(void 0===xi){const e=Intl.Segmenter;xi=e?new e(void 0,{granularity:"grapheme"}):null}return xi?Array.from(xi.segment(e),e=>e.segment):[...e]}function $i(e,t="reserve"){const i="typical"===t?1:0;let r=0;for(const t of wi(String(e??""))){const e=1===t.length&&t.charCodeAt(0)<128,a=!e&&vi.test(t)?"emoji":!e&&yi.test(t)?"wide":"…"===t?"ellipsis":/^[0-9]/.test(t)?"digit":t.toLowerCase()!==t?/^[MW]/.test(t)?"capsWide":"caps":t.toUpperCase()!==t?/^[mw]/.test(t)?"lowerWide":"lower":"other";r+=bi[a][i]}return r}const _i=(e,t)=>`${e.toFixed(2)} ${t.toFixed(2)}`,ki=e=>`M ${_i(e.x,e.y)} L ${_i(e.x,e.y)}`;function Si(e,t,i,r){return e?`${e} L ${_i(i,r)} L ${_i(t,r)} Z`:""}function zi(e,t,i,r,a="narrow"){const n=Math.max(0,t-e),s="interval"===a?Math.max(1,n-Math.min(2,.25*n)):ai(.9*n,2,14);return{x:e+Math.max(0,(n-s)/2),y:Math.min(i,r),width:s,height:Math.max(1,Math.abs(r-i))}}function Ci(e){let t,i;for(const r of e)ni(r.v)&&((!t||r.v<t.v)&&(t=r),(!i||r.v>i.v)&&(i=r));return{min:t,max:i}}function Mi(e,t){if(!e.length)return-1;let i=0;for(let r=1;r<e.length&&!(e[r].t>t);r++)i=r;return i}function Ai(e,t){let i=-1,r=Number.POSITIVE_INFINITY;return e.forEach((e,a)=>{const n=Math.abs(e.t-t);n<r&&(r=n,i=a)}),i}function Ei(e,t){const{start:i,end:r,bucketMs:a}=t;if(!(r>i))return[];const n=Math.max(1,Math.min(t.maxBuckets??1440,Math.ceil((r-i)/a))),s=(r-i)/n,o=[...e].sort((e,t)=>e.t-t.t),l=[];let c=0,d=null;for(;c<o.length&&o[c].t<=i;)d=o[c++].v;for(let e=0;e<n;e++){const t=i+e*s,r=t+s;for(;c<o.length&&o[c].t<r;)d=o[c++].v;l.push({t:t,v:ni(d)?d:null})}return l}function Ti(e){return String(e).replace(/[^a-z0-9_-]/gi,"-")}function Li(e,t,i){return`family-chart-${Ti(e)}-${Ti(t)}-${function(e){let t=2166136261;for(let i=0;i<e.length;i++)t^=e.charCodeAt(i),t=Math.imul(t,16777619);return(t>>>0).toString(36)}(`${e}\0${t}`)}-${i}`}const Pi="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function Fi(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":Pi)}const Ri=`var(--family-chart-period-planned, color-mix(in srgb, ${Pi} 75%, transparent))`,Ni="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",ji={planned:Ri,active:Ni,done:`var(--family-chart-period-done, color-mix(in srgb, ${Ni} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Ri} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Ii(e,t){return e.muted?"muted":t.tone&&t.tone in ji?t.tone:"planned"}const Di=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Ui(e){if("string"!=typeof e)return;const t=e.trim();if(!t||t.length>200||!Di.test(t)||/url\s*\(/i.test(t))return;let i=0;for(const e of t)if("("===e)i++;else if(")"===e&&--i<0)return;return 0===i?t:void 0}function Oi(e="planned",t){return Ui(t)||ji[e]||ji.planned}function Hi(e,t){const i=t.label||Ii({},t),r=e.muted?e.mutedLabel||`${i} (paused)`:i;return`${e.label??""} ${r}`.trim()}const qi=e=>"bar"===e.kind||"step"===e.curve;function Bi(e,t,i,r=1/0){const a=t.filter(e=>ni(e.v));if(qi(e)){const t=a[Mi(a,i)];return t&&i>=t.t&&i<t.t+e.intervalMs?t:void 0}const n=a[Ai(a,i)],s=void 0!==e.maxGapMs||void 0!==e.intervalMs?(e.maxGapMs??e.intervalMs??1/0)/2:r;if(!n||Math.abs(n.t-i)>s)return;const o=Math.abs(n.t-i);return t.some(e=>!ni(e.v)&&Math.abs(e.t-i)<=o)?void 0:n}function Gi(e){return t=>function(e,t,i={}){return Et(e,t,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}(e,t,{year:!1})}function Wi(e,t){const i=Math.max(120,Math.round(t.width)||0),r=oi(e.height),a=e.lanes??[],n=li(e.height,a.length),s=ui(e.lines??5),o=e.timeLabel??Gi(e.hass);for(const t of e.series)if(qi(t)&&!((t.intervalMs??0)>0))throw new Error(`Chart "${e.id}": series "${t.id}" needs intervalMs for a ${"bar"===t.kind?"bar":"step"} series.`);const l=e.series.map(e=>({series:e,points:[...e.points].filter(e=>Number.isFinite(e.t)).sort((e,t)=>e.t-t.t)})),c=Math.min(...l.map(({points:e})=>e.length?e[0].t:1/0)),d=Math.max(...l.map(({series:e,points:t})=>t.length?t[t.length-1].t+(qi(e)?e.intervalMs??0:0):-1/0)),h=Math.max(0,...e.series.map(e=>e.maxGapMs??0))/2||18e5,p=e.domain??(d===c&&Number.isFinite(c)?{start:c-h,end:d+h}:{start:c,end:d}),m=l.map(({series:e,points:t})=>({series:e,points:t.filter(t=>((e,t)=>qi(e)?t.t<p.end&&t.t+e.intervalMs>p.start:t.t>=p.start&&t.t<=p.end)(e,t))})),u=e.axes.secondary,f=e=>!!u&&"secondary"===e.axis,g=e=>m.filter(({series:t})=>f(t)===e).flatMap(({points:e})=>e.map(e=>e.v).filter(ni)),y=g(!1),v=g(!0),b=!(p.end>p.start)||!y.length&&!v.length,x=fi(y,{...e.axes.primary,lines:s}),w=u&&v.length?fi(v,{...u,lines:s}):void 0,$=y.length>0||!w,_=$?x.ticks.map(t=>e.axes.primary.format(t,x)):[],k=w&&u?w.ticks.map(e=>u.format(e,w)):void 0,S=e=>Math.max(Xt,function(e){return Math.max(0,...e.map(e=>gi(e)))}(e)+12),z=a.map(e=>function(e){const t=wi(String(e??""));return t.length>8?`${t.slice(0,7).join("")}…`:t.join("")}(e.label)),C=z.some(Boolean)?Math.max(Xt,Math.max(...z.map(e=>$i(e)))+12):0,M=Math.max($?S(_):Qt,C),A={left:k?S(k):Qt,right:i-(b?Xt:M),top:Kt,bottom:r-Yt},E=ci(p.end>p.start?[p.start,p.end]:[0,1],[A.left,Math.max(A.left+1,A.right)]),T=ci([x.min,x.max],[A.bottom,A.top]),L=w?ci([w.min,w.max],[A.bottom,A.top]):void 0,P={width:i,height:r,totalHeight:n,plot:A,x:E,y:{primary:T,secondary:L},xPercent:e=>E(e)/i*100};if(b)return{...P,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const F=!$&&w&&L?w.ticks.map(e=>L(e)):x.ticks.map(e=>T(e)),R={primary:$?x.ticks.map((e,t)=>({y:T(e),text:_[t]})):[],secondary:w&&L&&k?w.ticks.map((e,t)=>({y:L(e),text:k[t]})):void 0},N=function(e,t,i,r={}){const{start:a,end:n}=e;if(!(n>a))return Number.isFinite(a)?[a]:[];const s=n-a,o=r.charPx??5.8,l=r.gapPx??8,c=new Map,d=e=>{let t=c.get(e);return void 0===t&&(t=gi(i(e),o),c.set(e,t)),t},h=[...r.stepsMs??ti].filter(e=>e>0).sort((e,t)=>e-t);for(const e of h){const i=Math.floor(s/e+1e-9)+1;if(i<2)continue;const r=e/s*t;if(r<l+o)continue;const c=Array.from({length:i},(t,i)=>a+i*e),h=c[i-1],p=Math.abs(n-h)<1,m=c.slice(1).every((e,t)=>(0===t?d(c[0]):d(c[t])/2)+(t+1===i-1&&p?d(e):d(e)/2)+l<=r),u=p||d(h)/2<=(n-h)/s*t+Xt;if(m&&u)return c}return d(a)+d(n)+l<=t?[a,n]:[a]}(p,A.right-A.left,o,{stepsMs:e.tickStepsMs}),j=N.map((e,t)=>({t:e,x:E(e),text:o(e),anchor:0===t?"start":t===N.length-1&&Math.abs(p.end-e)<1?"end":"middle"})),I=e=>f(e)&&L?L:T,D=(e,t)=>ai(e(t),A.top,A.bottom),U=(e,t)=>Math.min(t.t+e.intervalMs,p.end),O=(e,t)=>qi(e)?E((Math.max(t.t,p.start)+U(e,t))/2):E(t.t);let H=!1;const q=[],B=m.map(({series:e,points:t})=>{const i=I(e),r=qi(e),a=function(e,t={}){const i=[];let r=[];const a=()=>{r.length&&i.push(r),r=[]};for(const i of e){if(!ni(i.v)){a();continue}const e=r[r.length-1];if(e){const r=i.t-e.t,n=void 0!==t.intervalMs&&Math.abs(r-t.intervalMs)>=6e4,s=void 0!==t.maxGapMs&&r>t.maxGapMs;(n||s)&&a()}r.push(i)}return a(),i}(t,{intervalMs:r?e.intervalMs:void 0,maxGapMs:e.maxGapMs});(a.length>1||t.some(e=>!ni(e.v)))&&(H=!0);const n=a.flat(),s={series:e,segments:[]},o=e=>E(Math.max(e.t,p.start));if("bar"===e.kind){const t=i(ai(0,i.domain[0],i.domain[1])),r=Fi(e);s.bars=n.map(a=>({...zi(o(a),E(U(e,a)),D(i,a.v),t,e.barFit),point:a,fill:e.colorAt?.(a)||r}))}else{const t=e.area??"secondary"!==e.emphasis;if(s.segments=a.map(a=>{const n=a.map(t=>({x:o(t),y:D(i,t.v),x1:r?E(U(e,t)):o(t)})),s=r?function(e){return e.map((e,t)=>`${t?"L":"M"} ${_i(e.x,e.y)} L ${_i(e.x1,e.y)}`).join(" ")}(n):"smooth"===e.curve?function(e){if(!e.length)return"";if(1===e.length)return ki(e[0]);let t=`M ${_i(e[0].x,e[0].y)}`;for(let i=0;i<e.length-1;i++){const r=e[i],a=e[i+1],n=e[i-1]||r,s=e[i+2]||a,o=r.x+(a.x-n.x)/6,l=r.y+(a.y-n.y)/6,c=a.x-(s.x-r.x)/6,d=a.y-(s.y-r.y)/6;t+=` C ${_i(o,l)}, ${_i(c,d)}, ${_i(a.x,a.y)}`}return t}(n):function(e){return 1===e.length?ki(e[0]):e.map((e,t)=>`${t?"L":"M"} ${_i(e.x,e.y)}`).join(" ")}(n),l=r?n[n.length-1].x1:n[n.length-1].x;return t?{line:s,area:Si(s,n[0].x,l,A.bottom)}:{line:s}}),e.colorAt){const t=e.colorBlend??(r?"hard":"smooth"),i=Math.max(1,A.right-A.left),a=e=>ai((e-A.left)/i,0,1);s.stops=n.flatMap((i,s)=>{const l=e.colorAt?.(i);if("smooth"===t)return[{offset:a(E(i.t)),color:l}];const c=n[s+1],d=r?E(U(e,i)):c?E(c.t):o(i);return[{offset:a(o(i)),color:l},{offset:a(d),color:l}]})}}if(e.extremes){const{min:t,max:r}=Ci(n);if(t&&r&&t.v<r.v)for(const[a,n]of[[r,"H"],[t,"L"]]){const t=D(i,a.v),r="bar"===e.kind&&t>i(0);q.push({x:O(e,a),y:r?Math.min(t+9,A.bottom+9):Math.max(11,t-9),text:n})}}return s}),G=Math.max(0,A.right-A.left),W=a.map((e,t)=>{const a=r+6+t*Jt,n={x:A.left,y:a+6,width:G,height:10},s=(e.periods??[]).flatMap(t=>{const i=Math.max(t.start,p.start),r=Math.min(t.end,p.end);if(!(r>i))return[];const a=Math.min(G,Math.max(3,E(r)-E(i)));return[{period:t,tone:Ii(e,t),x:ai(E(i),A.left,A.left+G-a),width:a}]}),o=e.marker?.t,l=A.right+12-2;return{lane:e,y:a,track:n,label:{x:l,y:a+11,text:z[t],room:Math.max(0,i-l)},periods:s,marker:ni(o)&&o>=p.start&&o<=p.end?{x:E(o)}:void 0}}),V=(e.bands??[]).flatMap(e=>{const t=Math.max(e.start,p.start),i=Math.min(e.end,p.end);if(!(i>t))return[];const r=E(t),a=Math.max(0,Math.min(E(i),A.left+G)-r);return[{band:e,x:r,width:a,label:!!e.label&&a>=$i(e.label,"typical")+8?{x:r+4,y:A.top+8,text:e.label}:void 0}]}),Z=[],K=(e.markers??[]).map((e,t)=>({marker:e,order:t})).filter(({marker:e})=>ni(e.t)&&e.t>=p.start&&e.t<=p.end).sort((e,t)=>e.marker.t-t.marker.t||e.order-t.order).map(({marker:e,order:t})=>{const i=E(e.t);let r;if(e.label){const t=$i(e.label),a=i-A.left<=A.right-i?"start":"end";for(const n of[a,"start"===a?"end":"start"]){const a="start"===n?i+4:i-4-t,s=a+t,o=Z.every(([e,t])=>s+8<=e||a>=t+8);if(a>=A.left&&s<=A.right&&o){Z.push([a,s]),r={x:"start"===n?a:s,y:Kt-7,text:e.label,anchor:n};break}}}return{order:t,entry:{marker:e,x:i,label:r}}}).sort((e,t)=>e.order-t.order).map(({entry:e})=>e),Y=m.find(({series:e,points:t})=>!f(e)&&t.some(e=>ni(e.v)))??m.find(({points:e})=>e.some(e=>ni(e.v))),Q=Y?.series,X=(Y?.points??[]).filter(e=>ni(e.v)),J=qi(Q),ee=!ni(t.selectedT),te=t.now;let ie,re,ae,ne,se,oe,le,ce,de=1/0,he=!1;if(a.length){const e=Y?.points??[],i=ee?te:t.selectedT,r=Q.intervalMs;if(J)le=function(e,t,i){const r=[],a=e=>{(!r.length||e>r[r.length-1])&&r.push(e)},n=(i.end-i.start)/t<=1500;let s=i.start;for(const i of e){if(n&&i.t>s)for(let e=Math.ceil((i.t-s)/t-1e-9);e>=1;e--)a(Math.max(s,i.t-e*t));a(i.t),s=Math.max(s,i.t+t)}if(n)for(let e=s;e<i.end;e+=t)a(e);return r}(X,r,p),de=r/2;else{const e=function(e,t,i){const r=t.end-t.start,a=e.map(e=>e.t),n=a.slice(1).map((e,t)=>e-a[t]).filter(e=>e>0).sort((e,t)=>e-t),s=Math.max(1,r/1500,n.length?n[Math.floor(n.length/2)]:r/24),o=new Set(a),l=(e,t)=>{for(let i=e+s;i<t-s/2;i+=s)o.add(Math.round(i))};if(a.length){for(let e=a[0]-s;e>t.start+s/2;e-=s)o.add(Math.round(e));a.slice(1).forEach((e,t)=>{e-a[t]>1.5*s&&l(a[t],e)}),l(a[a.length-1],t.end)}else l(t.start,t.end);for(const e of[t.start,t.end,...i])Number.isFinite(e)&&e>=t.start&&e<=t.end&&o.add(e);return{steps:[...o].sort((e,t)=>e-t),spacing:s}}(X,p,W.flatMap(({lane:e,periods:t})=>[...t.flatMap(({period:e})=>[Math.max(e.start,p.start),Math.min(e.end,p.end)]),...ni(e.marker?.t)?[e.marker?.t]:[]]));le=e.steps,de=e.spacing/2}const a=le.length-1,n=i<Math.min(p.start,le[0])||(J?i>=p.end:i>p.end);if(!ee&&n)ie=i<p.start?0:a,re=i,ae=E(ai(i,p.start,p.end)),se=oe=i,ce={start:i,end:i},he=!0;else if(J){ie=i<le[0]?0:n?a:Mi(le.map(e=>({t:e})),i);const t=le[ie],s=Math.min(t+r,le[ie+1]??1/0,p.end),o=ee&&!n;re=o?te:t,ae=E(o?te:(Math.max(t,p.start)+s)/2),se=re,oe=t,ce=o?{start:te,end:te}:{start:t,end:s},ne=Bi(Q,e,se)}else ie=Ai(le.map(e=>({t:e})),ai(i,p.start,p.end)),re=le[ie],ae=E(re),se=oe=re,ce={start:re,end:re},ne=Bi(Q,e,re,de)}else{let e=!0;if(ee)if(te<p.start||te>p.end)ie=te<p.start?0:X.length-1,re=X[ie].t,ae=O(Q,X[ie]);else if(J){ie=Mi(X,te);const e=X[ie],t=te>=e.t&&te<e.t+Q.intervalMs;re=t?te:e.t,ae=t?E(te):O(Q,e)}else ie=Ai(X,te),re=X[ie].t,ae=E(re);else{const i=t.selectedT;ie=J?Mi(X,i):Ai(X,i),Bi(Q,Y?.points??[],i)===X[ie]?(re=X[ie].t,ae=O(Q,X[ie])):(e=!1,re=i,ae=E(ai(i,p.start,p.end)))}ne=e?X[ie]:void 0,se=re,oe=ne?.t??re}const pe=e=>{if(!ce||he)return;let t,i=0;for(const{period:r}of e){const e=ce.end>ce.start?Math.min(r.end,ce.end)-Math.max(r.start,ce.start):ce.start>=r.start&&ce.start<r.end?1:0;e>0&&e>=i&&(t=r,i=e)}return t},me={t:re,x:ae,index:ie,followsNow:ee,values:m.map(({series:e,points:t})=>{let i;return i=e===Q?ne:Bi(e,t,qi(e)?se:oe,de),i?{series:e,point:i,y:D(I(e),i.v)}:{series:e}}),periods:W.map(({lane:e,periods:t})=>({lane:e,period:pe(t)})),...ce?{range:ce}:{}},ue=E(te),fe=!1!==e.nowMarker&&te>=p.start&&te<=p.end&&ue>=A.left&&ue<=A.right;return{...P,empty:!1,gridY:F,axisLabels:R,ticks:j,series:B,now:fe?{x:ue}:void 0,extremes:q,lanes:W,bands:V,markers:K,selection:me,selectable:X,selectableSeries:Q,intervalSelection:J,hasGaps:H,...le?{steps:le}:{}}}const Vi="No data";function Zi(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return t.periods.flatMap(({lane:e,period:t})=>{const r=[];t&&r.push({laneId:e.id,kind:"period",tone:Ii(e,t),color:e.muted?void 0:t.color,text:Hi(e,t)});const a=e.marker;return a?.label&&(i.end>i.start?a.t>=i.start&&a.t<i.end:a.t===i.start)&&r.push({laneId:e.id,kind:"marker",text:`${e.label} ${a.label}`.trim()}),r})}function Ki(e){const t=e.selection;if(!t)return[];const i=t.range??{start:t.t,end:t.t};return e.bands.flatMap(({band:e})=>e.label&&(e=>i.end>i.start?Math.min(e.end,i.end)>Math.max(e.start,i.start):i.start>=e.start&&i.start<e.end)(e)?[e.label]:[])}const Yi="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",Qi="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",Xi="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function Ji(e,t){const i=Oi(e,t);return"extra"===e?`repeating-linear-gradient(135deg, ${Yi} 0 1px, transparent 1px 4px), ${i}`:"warning"===e?`repeating-linear-gradient(90deg, ${Yi} 0 1.5px, transparent 1.5px 4px), ${i}`:i}class er{constructor(e,t={}){this.host=e,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=t.fallbackWidth??360,this.clockMs=t.clockMs??3e4,e.addController(this)}width(e){return this.widths.get(e)??this.fallbackWidth}setWidth(e,t){const i=Math.round(t);i>0&&this.widths.get(e)!==i&&(this.widths.set(e,i),this.host.requestUpdate())}selected(e){return this.previews.get(e)??this.selections.get(e)}select(e,t){(this.previews.delete(e)||this.selections.get(e)!==t)&&(void 0===t?this.selections.delete(e):this.selections.set(e,t),this.host.requestUpdate())}preview(e,t){this.previews.get(e)!==t&&(void 0===t?this.previews.delete(e):this.previews.set(e,t),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver(e=>{for(const t of e){const e=this.bodyIds.get(t.target);e&&this.setWidth(e,t.contentRect.width)}}),this.bodies.forEach(e=>this.observer?.observe(e)))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval(()=>this.host.requestUpdate(),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const e of this.bodies.values())for(const t of e.querySelectorAll("text.family-chart-lane-label")){const e=`${t.dataset.room}|${t.textContent}`;if(t.dataset.fit===e||"function"!=typeof t.getComputedTextLength)continue;t.dataset.fit=e,t.removeAttribute("textLength"),t.removeAttribute("lengthAdjust");const i=Number(t.dataset.room);i>0&&t.getComputedTextLength()>i&&(t.setAttribute("textLength",String(i)),t.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(e){let t=this.refs.get(e);return t||(t=t=>{const i=this.bodies.get(e);i!==t&&(i&&this.observer?.unobserve(i),t?(this.bodies.set(e,t),this.bodyIds.set(t,e),this.observer?.observe(t)):this.bodies.delete(e))},this.refs.set(e,t)),t}describe(e,t,i){const[r,a]=t.x.domain,n=`${t.selectable.length} points from ${i(r)} to ${i(a)}.`;if(!t.lanes.length&&!t.markers.length&&!t.bands.length)return n;const s=JSON.stringify([n,t.lanes.map(({lane:e,periods:t,marker:i})=>[e.label,e.muted,e.mutedLabel,i?[e.marker?.t,e.marker?.label]:0,t.map(({period:e})=>[e.start,e.end,e.label,e.tone])]),t.markers.map(({marker:e})=>[e.t,e.label]),t.bands.map(({band:e})=>[e.start,e.end,e.label])]),o=this.descriptions.get(e);if(o?.key===s)return o.text;const l=(e,t)=>`${i(Math.max(e,r))}–${i(Math.min(t,a))}`,c=[n,...t.lanes.map(({lane:e,periods:t,marker:r})=>{const a=t.map(({period:t})=>`${Hi({...e,label:""},t)} ${l(t.start,t.end)}`);return r&&e.marker&&a.push(e.marker.label?`${e.marker.label} (${i(e.marker.t)})`:`marker at ${i(e.marker.t)}`),`${e.label}: ${a.join(", ")||"no periods"}.`}),...t.markers.flatMap(({marker:e})=>e.label?[`${e.label}: ${i(e.t)}.`]:[]),...t.bands.map(({band:e})=>`${e.label||"Shaded"}: ${l(e.start,e.end)}.`)].join(" ");return this.descriptions.set(e,{key:s,text:c}),c}render(e){const t=e.id,i=e.selectionGroup??t,r=e.timeLabel??Gi(e.hass),a=e.now??Date.now(),n=Wi(e,{width:this.width(t),selectedT:this.selected(i),now:a}),[s,o]=n.x.domain;(n.now||!n.empty&&n.selection?.followsNow&&a>=s&&a<=o)&&(this.clockWanted=!0);const l=function(e,t={}){const i=e.selection;if(e.empty||!i)return Z;const r=t.timeLabel??Gi(t.hass);return G`<div class="family-chart-readout">
    <span>${r(i.t)}</span>
    ${[...i.values.map(({series:t,point:i})=>{if(!i){const i=e.steps?function(e){const{min:t,max:i}=Ci(e.points),r=[t,i].map(t=>t?e.format(t.v):"");return r[0].length>r[1].length?r[0]:r[1]}(t):"";return i?G`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${t.id} role="img" aria-label=${Vi}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${i}</i></strong>`:G`<strong class="family-chart-no-value" data-series=${t.id} role="img" aria-label=${Vi}>–</strong>`}const r=("secondary"===t.emphasis||"secondary"===t.axis)&&!t.colorAt?rr(t):void 0;return G`<strong data-series=${t.id} style=${r?`color:${r}`:Z}>${t.format(i.v)}</strong>`}),...t.periods?Zi(e).map(ir):[]]}
    ${t.extra??Z}
  </div>`}(n,{timeLabel:r}),c=nr(e.series),d=e.lanes?.length?function(e){return G`<div class="family-chart-periods">${Zi(e).map(ir)}</div>`}(n):Z;return n.empty?{model:n,readout:l,legend:c,periods:d,svg:lr(n.totalHeight,{state:"empty",message:e.emptyMessage||"No data for this period"},this.bodyRef(t))}:{model:n,readout:l,legend:c,periods:d,svg:this.renderSvg(e,n,i,r)}}renderSvg(e,t,i,r){const{id:a}=e,{plot:n,width:s,height:o,totalHeight:l}=t,c=t.selection,{selectable:d,intervalSelection:h}=t,p=t.steps?t.steps.map(e=>({t:e})):d,m=function(e,t){const i=e.selection;if(!i)return"";const r=i.values.length>1;return[t(i.t),...i.values.map(({series:e,point:t})=>{const i=t?e.format(t.v):Vi;return r?`${e.label} ${i}`:i}),...Zi(e).map(e=>e.text),...Ki(e)].join(" · ")}(t,r),u=(e,t)=>Li(a,e.id,t),f=(e,r=!1)=>{const a=e.currentTarget.getBoundingClientRect();if(!a.width||!p.length)return;const o=(e.clientX-a.left)/a.width*s,l=t.x.invert(Math.min(n.right,Math.max(n.left,o))),c=h?Mi(p,l):Ai(p,l);c<0||(r?this.preview(i,p[c].t):this.select(i,p[c].t))},g=e=>{this.dragging.delete(a);try{const t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)}catch{}},y=e=>{"Enter"!==e.key&&" "!==e.key||e.stopPropagation()},v=t.series.map(({series:e,stops:t,segments:i})=>i.some(e=>e.area)||t?W`
        ${t?W`<linearGradient id=${u(e,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${n.left} x2=${n.right} y1="0" y2="0">
              ${t.map(e=>W`<stop offset=${`${(100*e.offset).toFixed(2)}%`} stop-color=${e.color}></stop>`)}
            </linearGradient>`:Z}
        ${i.some(e=>e.area)?W`<linearGradient id=${u(e,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${n.top} y2=${n.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${u(e,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${s} height=${o}>
              <rect x="0" y="0" width=${s} height=${o} fill=${`url(#${u(e,"area")})`}></rect>
            </mask>`:Z}
      `:Z),b=e=>Li(a,String(e),"band"),x=(e,t)=>Li(a,e,"warning"===t?"bars":"hatch"),w=[...t.bands.map(({band:e},t)=>{const i=Ui(e.color);return"tint"===e.pattern?Z:W`<pattern id=${b(t)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${i?`stroke:${i}`:Z}></line>
            </pattern>`}),...t.lanes.flatMap(({lane:e,periods:t})=>[t.some(e=>"extra"===e.tone)?W`<pattern id=${x(e.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:Z,t.some(e=>"warning"===e.tone)?W`<pattern id=${x(e.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:Z])],$=t.bands.map(({band:e,x:t,width:i,label:r},a)=>{const s="tint"===e.pattern,o=Ui(e.color);return W`<rect class="family-chart-band" data-pattern=${s?"tint":"hatched"}
          x=${t} y=${n.top} width=${i} height=${n.bottom-n.top}
          style=${s?o?`fill:${o}`:Z:`fill:url(#${b(a)})`}></rect>
        ${r?W`<text class="family-chart-band-label" x=${r.x} y=${r.y}>${r.text}</text>`:Z}`}),_=t.lanes.length?t.lanes[0].y:l,k=t.lanes.length?t.lanes[t.lanes.length-1].y+Jt:l,S=(e,i,r)=>t.lanes.length?W`<line class=${e} data-part="lanes" x1=${i} x2=${i} y1=${_} y2=${k}
            style=${r??Z}></line>`:Z,z=e=>"family-chart-marker"+(e?" family-chart-marker-dash":""),C=e=>{const t=Ui(e);return t?`stroke:${t}`:void 0},M=t.markers.map(({marker:e,x:t,label:i})=>W`<line class=${z(e.dash)} x1=${t} x2=${t} y1=${i?1:n.top} y2=${n.bottom}
          style=${C(e.color)??Z}></line>
        ${i?W`<text class=${"family-chart-marker-label"+("end"===i.anchor?" family-chart-marker-label-end":"")}
              x=${i.x} y=${i.y}>${i.text}</text>`:Z}`),A=t.lanes.length?t.markers.map(({marker:e,x:t})=>S(z(e.dash),t,C(e.color))):[],E=t.lanes.map(({lane:e,y:t,track:i,label:r,periods:a,marker:n})=>W`<g class="family-chart-lane" data-lane=${e.id} ?data-muted=${!!e.muted}>
        <title>${e.label}</title>
        <rect class="family-chart-lane-track" x=${i.x} y=${i.y} width=${i.width} height=${i.height}
          rx=${i.height/2}></rect>
        ${a.map(({period:t,tone:r,x:a,width:n})=>{const s="active"===r?12:"done"===r?6:i.height,o=i.y-(s-i.height)/2,l=Math.min(s,n)/2,c="muted"===r?void 0:Ui(t.color);return W`<rect class="family-chart-period" data-tone=${r} x=${a} y=${o} width=${n}
              height=${s} rx=${l}
              style=${c?`fill:${c}`:Z}></rect>
            ${(e=>"extra"===e||"warning"===e)(r)?W`<rect class="family-chart-period-hatch" data-pattern=${"warning"===r?"bars":"hatch"}
                  x=${a} y=${o} width=${n} height=${s} rx=${l}
                  style=${`fill:url(#${x(e.id,r)})`}></rect>`:Z}`})}
        ${n?W`<line class="family-chart-lane-marker" x1=${n.x} x2=${n.x} y1=${t+2} y2=${t+Jt-2}>${e.marker?.label?W`<title>${e.marker.label}</title>`:Z}</line>`:Z}
        <text class="family-chart-lane-label" x=${r.x} y=${r.y} data-room=${r.room.toFixed(1)}>${r.text}</text>
      </g>`),T=t.lanes.length?[t.now?S("family-chart-now",t.now.x):Z,c?S("family-chart-cursor",c.x):Z]:[],L=e.description??this.describe(a,t,r),P=new Set(c?.values.map(e=>e.point).filter(Boolean)),F=t.series.map(({series:e,segments:t,bars:i,stops:r})=>{if(i)return i.map(t=>W`<rect class=${"family-chart-bar"+(P.has(t.point)?" selected":"")}
            data-series=${e.id} x=${t.x} y=${t.y} width=${t.width} height=${t.height} rx="2.5"
            style=${`fill:${t.fill}`}></rect>`);const a="secondary"===e.emphasis?"secondary":"primary",n=((e,t)=>t?`url(#${u(e,"stroke")})`:Fi(e))(e,r);return W`
        ${t.map(t=>t.area?W`<path class="family-chart-area" data-series=${e.id} d=${t.area}
                mask=${`url(#${u(e,"fade")})`}
                style=${`fill:${e.areaColor||n}`}></path>`:Z)}
        ${"primary"===a?t.map(e=>W`<path class="family-chart-shadow" d=${e.line}></path>`):Z}
        ${t.map(t=>W`<path class="family-chart-line" data-series=${e.id} data-emphasis=${a}
            d=${t.line} style=${`stroke:${n}`}></path>`)}
      `}),R=t.series.find(({series:e})=>"secondary"===e.axis)?.series,N=e.axes.secondary?.color??(R?rr(R):void 0);return G`<div class="family-chart-body" ${et(this.bodyRef(a))}>
      <svg
        class="family-chart"
        data-chart-id=${a}
        viewBox=${`0 0 ${s} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${e.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,p.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&e.valueText?e.valueText(c):m}
        @keydown=${e=>{if(y(e),!c)return;const t=function(e,t,i){if("Escape"===e)return"now";if(i<=0)return;const r=Math.max(1,Math.round(i/8)),a=ai(t,0,i-1);let n;switch(e){case"ArrowLeft":case"ArrowDown":n=a-1;break;case"ArrowRight":case"ArrowUp":n=a+1;break;case"PageDown":n=a-r;break;case"PageUp":n=a+r;break;case"Home":n=0;break;case"End":n=i-1;break;default:return}return ai(n,0,i-1)}(e.key,c.index,p.length);void 0!==t&&("now"===t&&c.followsNow||(e.preventDefault(),this.select(i,"now"===t?void 0:p[t].t)))}}
        @keyup=${y}
        @pointerdown=${e=>{e.stopPropagation(),this.dragging.add(a);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}"touch"!==e.pointerType&&e.preventDefault(),f(e)}}
        @pointermove=${t=>{const i=this.dragging.has(a);("mouse"===t.pointerType&&"press"!==e.selectOn||i)&&("touch"!==t.pointerType&&t.preventDefault(),f(t,!i))}}
        @pointerup=${g}
        @pointercancel=${g}
        @pointerleave=${e=>{g(e),"mouse"===e.pointerType&&this.preview(i,void 0)}}
        @click=${e=>e.stopPropagation()}
      >
        <title>${m}</title>
        <desc>${L}</desc>
        <defs>${[...v,...w]}</defs>
        ${[...$,...t.gridY.map(e=>W`<line class="family-chart-grid" x1=${n.left} x2=${n.right} y1=${e} y2=${e}></line>`)]}
        ${t.ticks.map(e=>W`<line class="family-chart-time-line" x1=${e.x} x2=${e.x} y1=${n.top} y2=${n.bottom}></line>`)}
        ${[...F,...M,...E,...A,...T]}
        ${t.now?W`<line class="family-chart-now" x1=${t.now.x} x2=${t.now.x} y1=${n.top} y2=${n.bottom}></line>`:Z}
        ${t.extremes.map(e=>W`<text class="family-chart-extreme" x=${e.x} y=${e.y}>${e.text}</text>`)}
        ${c?W`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${n.top} y2=${n.bottom}></line>
            ${c.values.map(e=>void 0===e.y?Z:W`<g class="family-chart-dot" data-series=${e.series.id} transform=${`translate(${c.x.toFixed(2)} ${e.y.toFixed(2)})`}>
                    <circle class="family-chart-dot-halo" r="8.5"></circle>
                    <circle class="family-chart-dot-ring" r="7"></circle>
                    <circle class="family-chart-dot-core" r="3.5"></circle>
                  </g>`)}`:Z}
        ${t.axisLabels.primary.map(t=>W`<text class="family-chart-axis" x=${s-2} y=${t.y}
            style=${e.axes.primary.color?`fill:${e.axes.primary.color}`:Z}>${t.text}</text>`)}
        ${(t.axisLabels.secondary??[]).map(e=>W`<text class="family-chart-axis family-chart-axis-left" x="2" y=${e.y}
            style=${N?`fill:${N}`:Z}>${e.text}</text>`)}
        ${t.ticks.map(e=>W`<text class=${"family-chart-time"+("start"===e.anchor?" family-chart-time-start":"end"===e.anchor?" family-chart-time-end":"")}
            x=${e.x} y=${o-6}>${e.text}</text>`)}
      </svg>
    </div>`}}function tr(e){const t=null!=e.title&&e.title!==Z&&""!==e.title,i=null!=e.readout&&e.readout!==Z;return G`<div class="family-chart-frame ${e.className||""}">
    ${t||i?G`<div class="family-chart-head">
          ${t?G`<div class="family-chart-title">${e.title}</div>`:Z}
          ${i?e.readout:Z}
        </div>`:Z}
    ${e.legend??Z}
    ${e.above??Z}
    ${null==e.below||e.below===Z?e.body:[e.body,e.below]}
  </div>`}function ir(e){return G`<span class="family-chart-readout-period" data-lane=${e.laneId} data-kind=${e.kind} data-tone=${e.tone??Z}><i
    class=${"marker"===e.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===e.kind?Z:`background:${Ji(e.tone,e.color)}`}></i>${e.text}</span>`}function rr(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, var(--secondary-text-color))":Fi(e))}const ar=6;function nr(e,t={}){return G`<div class="family-chart-legend">
    ${[...e.map(e=>G`<span data-series=${e.id}><i style=${`background:${t.swatches?.[e.id]||function(e){if(!e.colorAt)return Fi(e);const t=[],i=e.points.filter(e=>"number"==typeof e.v&&Number.isFinite(e.v));for(const r of i.sort((e,t)=>e.v-t.v)){const i=e.colorAt(r);i&&!t.includes(i)&&t.push(i)}return t.length<2?t[0]||Fi(e):`linear-gradient(90deg, ${(t.length<=ar?t:Array.from({length:ar},(e,i)=>t[Math.round(i*(t.length-1)/(ar-1))])).join(", ")})`}(e)}`}></i>${e.label}</span>`),...(t.periods??[]).map(e=>G`<span data-period=${e.tone}><i class="family-chart-period-swatch"
          style=${`background:${Ji(e.tone,e.color)}`}></i>${e.label}</span>`),...(t.bands??[]).map(e=>G`<span data-band=${"tint"===e.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(e="hatched",t){const i=Ui(t)||Qi;return"tint"===e?`color-mix(in srgb, ${i} 55%, transparent)`:`repeating-linear-gradient(135deg, ${i} 0 1.5px, transparent 1.5px 4px)`}(e.pattern,e.color)}`}></i>${e.label}</span>`)]}
    ${t.gapNote&&!1!==t.show?G`<span class="family-chart-gap-note">${t.gapNote}</span>`:Z}
  </div>`}function sr(e){return G`<div
    class="family-chart-skeleton"
    role="status"
    aria-label=${e.label}
    style=${`height:${li(e.height,e.lanes)}px`}
  ></div>`}function or(e){const{height:t,lanes:i,...r}=e;return lr(li(t,i),r)}function lr(e,t,i){return G`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${e}px`}
    ${i?et(i):Z}
  >
    ${ut(t)}
  </div>`}const cr=o`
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
    border: 1px solid ${s(Xi)};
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
    fill: ${s(Qi)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${s(Qi)};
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
    stroke: ${s("var(--family-chart-marker, color-mix(in srgb, var(--primary-text-color) 55%, transparent))")};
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
    fill: ${s(Oi("planned"))};
    stroke: ${s(Xi)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${s(Oi("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${s(Oi("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${s(Oi("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${s(Oi("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${s(Oi("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${s(Yi)};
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
`,dr=["printer","purifier","light"];let hr=class extends de{constructor(){super(...arguments),this.configured=!1,this.pending={},this.errors={},this.flow=new tt(this,{onClose:()=>{this.confirmationEntity=void 0}}),this.confirmPowerOff=()=>{this.flow.active&&this.confirmationEntity&&this.confirmationEntity===this.entityId("printer")&&"on"===this.switchState("printer")&&!this.pending.printer&&(this.flow.forceClose(),this.send("printer","off"))}}willUpdate(e){this.configured=dr.some(e=>!!this.entityId(e));for(const t of dr){const i="printer"===t?"printerPowerEntity":"light"===t?"lightEntity":"airPurifierEntity";e.has(i)&&(this.clearRequest(t),this.errors={...this.errors,[t]:void 0},"printer"===t&&this.flow.forceClose(!1)),this.finishReportedRequest(t)}this.flow.active&&"off"===this.switchState("printer")&&this.flow.forceClose()}disconnectedCallback(){super.disconnectedCallback();for(const e of dr)this.clearRequest(e);this.confirmationEntity=void 0}entityId(e){const t="printer"===e?this.printerPowerEntity:"light"===e?this.lightEntity:this.airPurifierEntity;return t&&("light"===e?/^light\.[a-z0-9_]+$/:/^switch\.[a-z0-9_]+$/).test(t)?t:void 0}switchState(e){const t=this.entityId(e),i=t?this.hass?.states[t]?.state:void 0;return"on"===i||"off"===i?i:"unavailable"}label(e){return"printer"===e?"Printer power":"light"===e?"Chamber light":"Air purifier"}clearRequest(e){const t=this.pending[e];t&&(t.timer&&clearTimeout(t.timer),this.pending={...this.pending,[e]:void 0})}finishReportedRequest(e){const t=this.pending[e];t?.acknowledged&&this.entityId(e)===t.entityId&&this.switchState(e)===t.target&&this.clearRequest(e)}toggle(e,t){if(this.pending[e]||!this.isConnected)return;const i=this.switchState(e);if("unavailable"!==i){if(this.errors={...this.errors,[e]:void 0},"printer"===e&&"on"===i)return this.confirmationEntity=this.entityId(e),void this.flow.open("power-off",t);this.send(e,"on"===i?"off":"on")}}async send(e,t){const i=this.entityId(e),r=this.switchState(e);if(!this.isConnected||!this.hass||!i||this.pending[e]||"unavailable"===r||r===t)return;const a={entityId:i,target:t,acknowledged:!1};this.pending={...this.pending,[e]:a},this.errors={...this.errors,[e]:void 0},a.timer=setTimeout(()=>{this.pending[e]===a&&(this.clearRequest(e),this.switchState(e)!==t&&(this.errors={...this.errors,[e]:`${this.label(e)}: Home Assistant has not confirmed the change. Check the switch before trying again.`}))},15e3);try{if(await this.hass.callService("light"===e?"light":"switch","on"===t?"turn_on":"turn_off",{entity_id:i}),!this.isConnected||this.pending[e]!==a)return;a.acknowledged=!0,this.finishReportedRequest(e),this.requestUpdate()}catch(t){if(!this.isConnected||this.pending[e]!==a)return;this.clearRequest(e);const i=t instanceof Error?t.message:"object"==typeof t&&t&&"message"in t?String(t.message):"The request could not be completed.";this.errors={...this.errors,[e]:`${this.label(e)}: ${i}`}}}renderControl(e){if(!this.entityId(e))return Z;if("purifier"===e&&this.entityId(e)===this.entityId("printer"))return Z;const t=this.switchState(e),i=this.pending[e],r="unavailable"===t,a=this.label(e),n=r?"Unavailable":"on"===t?"On":"Off",s=r?`${a}: unavailable`:`${a}: ${n.toLowerCase()}. Turn ${"on"===t?"off":"on"}${"printer"===e&&"on"===t?"; confirmation required":""}`,o="on"===t,l=wt({weak:"color-mix(in srgb, var(--switch-on-color, #ffc107) 16%, transparent)",strong:"color-mix(in srgb, var(--switch-on-color, #ffc107) 30%, transparent)"},"static",o);return G`<div class="family-tile-wrap">${_t(l)}<button
      class=${("family-device-face accessory "+(o?"on":"")).trim()}
      type="button"
      data-accessory=${e}
      role=${r?"button":"switch"}
      aria-checked=${r?Z:String("on"===t)}
      aria-label=${s}
      aria-busy=${String(!!i)}
      title=${s}
      ?disabled=${r||!!i}
      @click=${t=>this.toggle(e,t.currentTarget)}
    >
      ${function(e){const t=e.unavailable?"mdi:alert-circle-outline":e.icon,i=e.controlUnavailable&&!e.unavailable,r=e.controlUnavailableLabel||"Control unavailable",a=e.unavailable?kt:e.state,n=(e.readings||[]).filter(Boolean).slice(0,2),s=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" ");return G`<div
    class=${`family-device-tile ${e.className||""}`.trim()}
    style=${e.style||Z}
  >
    <div class="family-device-layout">
      ${t||e.pending?G`<span class=${s} data-device-tone=${e.tone||"on"}
            >${e.pending?ct():G`<ha-icon .icon=${t} aria-hidden="true"></ha-icon>`}</span
          >`:Z}
      <span class="family-device-text">
        ${e.name?G`<span class="family-device-name">${e.name}</span>`:Z}
        ${a||i?G`<span class="family-device-state"
              >${i?G`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${r}
                    aria-hidden=${a?Z:"true"}
                    role=${a?"img":Z}
                    aria-label=${a?r:Z}
                  ></ha-icon>`:Z}<span>${a||r}</span></span
            >`:Z}
      </span>
      ${n.length?G`<span class="family-device-readings"
            >${n.map(e=>G`<span>${e}</span>`)}</span
          >`:Z}
    </div>
  </div>`}({name:a,icon:"printer"===e?"mdi:power":"light"===e?"mdi:lightbulb-outline":"mdi:air-purifier",on:o,state:i?"Updating…":void 0,pending:!!i,unavailable:r})}
    </button><span class="family-visually-hidden" aria-live="polite">${a}: ${n}${i?", updating":""}</span></div>`}render(){if(!dr.some(e=>this.entityId(e)))return Z;const e=["printing","preparing","paused"].includes(this.printerStatus||"");return G`
      <div class="controls">${dr.map(e=>this.renderControl(e))}</div>
      <div class="errors">${dr.map(e=>this.errors[e]?mt({message:this.errors[e],tone:"error",action:{label:"Dismiss",onClick:()=>{this.errors={...this.errors,[e]:void 0}}}}):Z)}</div>
      ${it(this.flow,{title:"Turn off printer?",footerLayout:"equal",ariaDescribedBy:"power-off-description",content:G`<p id="power-off-description">This cuts power to the printer.${e?" A print is in progress or paused and will be interrupted.":" Make sure printing and cooling have finished."}</p>
          ${"unavailable"===this.switchState("printer")?G`<p>Printer power is unavailable. Wait for it to reconnect.</p>`:Z}`,footer:G`${dt({label:"Cancel",onClick:this.flow.close,initialFocus:!0})}
          ${dt({label:"Turn off printer",icon:"mdi:power",emphasis:"destructive",disabled:"on"!==this.switchState("printer")||!!this.pending.printer,onClick:this.confirmPowerOff})}`})}
    `}};hr.styles=[je,ft,He,$t,Tt,o`
    :host { display: block; color: var(--primary-text-color); }
    :host([hidden]), :host(:not([configured])) { display: none; }
    .controls { display: flex; flex-wrap: wrap; gap: var(--family-grid-gap); }
    /* No z-index here: a stacking context would lift this tile's glow over the next one. */
    .family-tile-wrap { flex: 1 1 140px; min-width: 0; }
    .errors { display: grid; gap: 8px; }
    .errors:not(:empty) { margin-top: 8px; }
    .family-notice { margin: 0; }
    .family-dialog-body p { margin: 0; font-size: 14px; line-height: 1.5; }
    .family-dialog-body p + p { margin-top: 12px; }
  `],e([fe({attribute:!1})],hr.prototype,"hass",void 0),e([fe({attribute:!1})],hr.prototype,"printerPowerEntity",void 0),e([fe({attribute:!1})],hr.prototype,"airPurifierEntity",void 0),e([fe({attribute:!1})],hr.prototype,"lightEntity",void 0),e([fe({attribute:!1})],hr.prototype,"printerStatus",void 0),e([fe({type:Boolean,reflect:!0})],hr.prototype,"configured",void 0),e([ge()],hr.prototype,"pending",void 0),e([ge()],hr.prototype,"errors",void 0),hr=e([pe("printer-accessory-controls")],hr);const pr=36e5,mr=new Set(["unavailable","unknown","none","null",""]);function ur(e){return null==e||mr.has(String(e).trim().toLowerCase())}function fr(e){if("number"==typeof e)return Number.isFinite(e)?e:null;if("string"!=typeof e)return null;const t=e.trim();if(!t||mr.has(t.toLowerCase()))return null;const i=Number(t);return Number.isFinite(i)?i:null}function gr(e){return e?fr(e.state):null}function yr(e){return!!e&&!ur(e.state)}function vr(e){return String(e?.attributes.unit_of_measurement??"")}function br(e,t){const i=fr(e);if(null===i)return null;const r=t.toLowerCase();return"kw"===r||r.includes("kilowatt")?1e3*i:"mw"===r||r.includes("milliwatt")?i/1e3:i}function xr(e,t){const i=fr(e);if(null===i)return null;const r=t.toLowerCase();return"wh"===r||r.includes("watt-hour")||r.includes("watt hour")?i/1e3:"mwh"===r||r.includes("megawatt")?1e3*i:i}function wr(e,t){const i=fr(e);if(null===i)return null;const r=t.toLowerCase();return r.includes("/mwh")||r.includes("per mwh")?i/1e3:r.includes("c/kwh")||r.includes("cent/kwh")||r.includes("¢/kwh")?i/100:i}function $r(e,t){const i=fr(e);return null===i?null:"ma"===t.toLowerCase()?i/1e3:i}function _r(e){return e?br(e.state,vr(e)):null}function kr(e){return e?wr(e.state,vr(e)):null}function Sr(e){return e?$r(e.state,vr(e)):null}function zr(e,t){if(t)return t.toUpperCase();const i=vr(e),r=i.match(/\b([A-Z]{3})\b/);return r?r[1]:i.includes("€")?"EUR":i.includes("$")?"USD":i.includes("£")?"GBP":i.toLowerCase().includes("kr")?"SEK":void 0}const Cr={running:"printing",printing:"printing",print:"printing",prepare:"preparing",preparing:"preparing",slicing:"preparing",init:"preparing",initializing:"preparing",pause:"paused",paused:"paused",finish:"finished",finished:"finished",completed:"finished",complete:"finished",success:"finished",failed:"failed",failure:"failed",error:"failed",idle:"idle",ready:"idle",standby:"idle",offline:"offline",disconnected:"offline",unavailable:"unavailable",unknown:"unknown"};function Mr(e){const t=String(e??"").trim().toLowerCase();return Cr[t]??"unknown"}function Ar(e){return"printing"===e||"preparing"===e||"paused"===e}function Er(e){return"idle"===e||"finished"===e||"failed"===e}function Tr(e){const t=Mr(e?.printer.state);return"off"===e?.online?.state&&"unavailable"!==t?"offline":t}function Lr(e){return"printing"===e||"preparing"===e}function Pr(e){switch(e){case"printing":return"Printing";case"preparing":return"Preparing";case"paused":return"Paused";case"finished":return"Finished";case"failed":return"Failed";case"idle":return"Idle";case"offline":return"Offline";case"unavailable":return"Unavailable";default:return"Unknown"}}function Fr(e){if(!e||ur(e))return"—";const t=e.replace(/_/g," ").trim();return t?t.charAt(0).toUpperCase()+t.slice(1):"—"}function Rr(e){return e.length?1===e.length?`background-color:${e[0]}`:`background-image:linear-gradient(135deg,${e.join(",")})`:""}function Nr(e){switch(e){case"printing":case"preparing":return"accent";case"paused":return"warning";case"finished":return"success";case"failed":return"error";default:return"neutral"}}function jr(e){const t="string"==typeof e?e.trim():"";if(!/^#[0-9a-f]{6,8}$/i.test(t))return"";const i=t.slice(0,7).toLowerCase();return"#000000"===i&&9===t.length&&t.endsWith("00")?"":i}function Ir(e,t){const i=e.attributes||{},r="?"===e.state.trim()||"?"===String(i.name??"").trim(),a=!0===i.empty||ur(e.state)||r&&!1!==i.empty,n=r&&!a,s=function(e){const t=Array.isArray(e.cols)?e.cols.map(jr).filter(e=>!!e):[],i=jr(e.color);return i&&!t.includes(i)?[i]:t}(i),o=String(i.type||i.filament_id||"").trim();return{name:a?"Empty":n?"Unknown filament":String(i.name||e.state||"Filament"),type:"?"===o?"":o,color:jr(i.color)||s[0]||"",colors:s,empty:a,unknown:n,reported:!ur(e.state),loaded:"boolean"==typeof i.in_extruder?i.in_extruder:t,nozzleMin:Hr(i.nozzle_temp_min),nozzleMax:Hr(i.nozzle_temp_max),filamentId:String(i.filament_id??""),tagged:(l=i.tag_uid,"string"==typeof l&&/^[0-9a-f]+$/i.test(l)&&!/^0+$/.test(l))};var l}const Dr={printer:null,aliases:new Map,keys:new Map};let Ur;function Or(e,t){const i=e.attributes||{},r=fr(i.remain);return{...Ir(e,t),id:e.entity_id,slot:fr(i.slot)??0,remain:null===r||r<0?null:Math.max(0,r),remainEnabled:!1!==i.remain_enabled,active:t,dryTemperature:Hr(i.dry_temp),dryHours:Hr(i.dry_time)}}function Hr(e){const t=fr(e);return null!==t&&t>0?t:null}function qr(e,t,i){const r=t.printer_entity?e[t.printer_entity]:void 0;if(!r)return null;const a=function(e,t){if(t)return t.replace(/^(sensor|binary_sensor|camera|image|light)\./,"");const i=/^sensor\.(.+)_print_status$/.exec(e);if(i)return i[1];const r=e.split(".")[1]||"";return r?r.replace(/_(print_)?status$/,""):null}(t.printer_entity,t.entity_prefix);if(!a)return null;const n=function(e,t,i){const r=e?.entities,a=r?.[t]?.device_id;if(!r||!a)return Dr;const n=e?.devices,s=`${t}|${i}`;if(Ur?.entities===r&&Ur.devices===n&&Ur.key===s)return Ur.family;const o={printer:a,aliases:new Map,keys:new Map},l=new RegExp(`^([a-z_]+)\\.(?:.+_)?${c=i,c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}_(.+)$`);var c;for(const[e,t]of Object.entries(r)){const i=t.device_id;if(!i||t.platform&&"bambu_lab"!==t.platform)continue;if(i!==a&&n?.[i]?.via_device_id!==a)continue;const r=e.slice(0,e.indexOf(".")),s=l.exec(e);if(s&&!o.aliases.has(`${r}.${s[2]}`)&&o.aliases.set(`${r}.${s[2]}`,e),t.translation_key){const a=`${i}|${r}|${t.translation_key}`;o.keys.set(a,o.keys.has(a)?null:e)}}return Ur={entities:r,devices:n,key:s,family:o},o}(i,t.printer_entity,a),s=(t,i,r,s=n.printer)=>{const o=n.aliases.get(`${t}.${i}`),l=r&&s?n.keys.get(`${s}|${t}|${r}`):void 0;return e[`${t}.${a}_${i}`]??(o?e[o]:void 0)??(l?e[l]:void 0)??null},o=(t,i,r)=>(r?e[r]:void 0)??s(t,i),l=e=>{const t=`sensor.${a}_`;return e.startsWith(t)?e.slice(t.length):null},c=new Map;for(const[t,i]of n.aliases)t.startsWith("sensor.")&&e[i]&&c.set(t.slice(7),i);for(const t of Object.keys(e)){const e=l(t);e&&c.set(e,t)}const d=e=>i?.entities?.[e]?.device_id??null,h=e=>String(e&&i?.devices?.[e]?.model||""),p=o("sensor","active_tray"),m=fr(p?.attributes?.ams_index),u=fr(p?.attributes?.tray_index),f=/^ams_(\d+)_tray_(\d+)$/,g=new Map;for(const[t,i]of c){const r=f.exec(t);if(!r)continue;const a=Number(r[1]),n=Number(r[2]),s=!0===e[i].attributes?.active||null!==m&&a-1===m&&n-1===u,o=Or(e[i],s);o.slot=n;const l=g.get(a)??[];l.push(o),g.set(a,l)}const y=[...g.entries()].sort(([e],[t])=>e-t).map(([e,t])=>{const i=`ams_${e}`,r=t.map(e=>d(e.id)).find(e=>!!e)??null,a=(e,t,a)=>s(e,`${i}_${t}`,a,r),n=a("binary_sensor","drying","drying");return{index:e,label:`AMS ${e}`,deviceId:r,model:h(r),active:"on"===a("binary_sensor","active","active_ams")?.state||t.some(e=>e.active),drying:"on"===n?.state,dryingRemaining:fr(a("sensor","remaining_drying_time","remaining_drying_time")?.state),dryingSensor:n,dryingBlocked:a("sensor","drying_blocked_by","drying_blocked"),dryingTemperature:a("sensor","drying_temperature","drying_temperature"),dryingDuration:a("sensor","drying_duration","drying_duration"),dryingFilament:a("sensor","drying_filament","drying_filament"),status:a("sensor","status","ams_status"),connectedNozzle:a("sensor","connected_nozzle","connected_nozzle"),temperature:a("sensor","temperature","ams_temp"),humidity:a("sensor","humidity","humidity"),trays:t.sort((e,t)=>e.slot-t.slot)}}),v=/^externalspool(\d*)_external_spool$/,b=[];for(const[t,i]of[...c].sort(([e],[t])=>e.localeCompare(t))){const r=v.exec(t);if(!r)continue;const a=e[i],n=a.attributes||{},o=r[1]?Number(r[1]):1,l=!0===n.active||"on"===s("binary_sensor",`externalspool${o>1?o:""}_active`)?.state;b.push({...Ir(a,l),id:i,index:o,label:o>1?`External spool ${o}`:"External spool",nozzle:null,remain:fr(n.remain),remainEnabled:!1!==n.remain_enabled,active:l,deviceId:d(i)})}if(b.length>1||b.some(e=>e.index>1)||/^(H2C|H2D|X2D)/i.test(h(n.printer))||!!s("sensor","active_nozzle","active_nozzle")||["left","right"].some(e=>!!o("sensor",`${e}_nozzle_temperature`)||!!s("binary_sensor",`${e}_extruder_filament`,`${e}_extruder_filament_state`))||y.some(e=>!!e.connectedNozzle))for(const e of b)e.nozzle=1===e.index?"left":"right",e.label=1===e.index?"Left external spool":"Right external spool";const x=(e,t,i)=>{const r=s(e,t,i);if(!r||!n.printer)return r;const a=d(r.entity_id);return a&&a!==n.printer?null:r},w=(t,r)=>r.flatMap(([a,s,o])=>{let l=x(t,a,s);const c=l&&i?.entities?.[l.entity_id]?.translation_key;if(c&&c!==s&&r.some(([,e])=>e===c)){const i=n.keys.get(`${n.printer}|${t}|${s}`);l=i&&e[i]||null}return l?[{key:s,label:o,entity:l}]:[]}),$={pause:x("button","pause","pause"),resume:x("button","resume","resume"),stop:x("button","stop","stop"),retryFilament:x("button","retry_loading_filament","retry_load_filament"),doneFilament:x("button","filament_loaded","done_load_filament"),refresh:x("button","force_refresh","refresh"),beep:x("button","buzzer_beeping","buzzer_beeping"),silence:x("button","buzzer_silence","buzzer_silence"),alarm:x("button","buzzer_fire_alarm","buzzer_fire_alarm"),nozzleTarget:x("number","nozzle_target_temperature","target_nozzle_temperature"),bedTarget:x("number","bed_target_temperature","target_bed_temperature"),chamberTarget:x("number","chamber_target_temperature","target_chamber_temperature"),snapshotInterval:x("number","print_snapshot_interval","print_snapshot_interval"),speed:x("select","printing_speed","printing_speed"),airduct:x("select","airduct_mode","airduct_mode"),liveView:x("select","live_view_camera","liveview_camera"),fans:w("fan",[["part_fan","part_fan","Part cooling"],["left_aux_fan","left_aux_fan","Left auxiliary"],["right_aux_fan","right_aux_fan","Right auxiliary"],["exhaust_fan","exhaust_fan","Exhaust"],["chamber_fan","chamber_fan","Chamber"]]),lights:w("light",[["chamber_light","chamber_light","Chamber light"],["camera_light","camera_light","Camera light"],["heatbed_light","heatbed_light","Heatbed light"]]),switches:w("switch",[["enable_camera","camera","Camera"],["image_sensor_camera","imagecamera","Image sensor camera"],["prompt_sound","prompt_sound","Prompt sound"]])},_=o("sensor","printer_name"),k=o("sensor","serial_number");return{prefix:a,deviceId:n.printer,model:h(n.printer),controls:$,printer:r,name:t.name?.trim()||yr(_)&&String(_?.state).trim()||"3D printer",serial:yr(k)?String(k?.state):null,task:o("sensor","task_name"),progress:o("sensor","print_progress"),stage:o("sensor","current_stage"),remaining:o("sensor","remaining_time"),start:o("sensor","start_time"),end:o("sensor","end_time"),currentLayer:o("sensor","current_layer"),totalLayers:o("sensor","total_layer_count"),printWeight:o("sensor","print_weight"),printLength:o("sensor","print_length"),bedType:o("sensor","print_bed_type"),speedProfile:o("sensor","speed_profile"),printType:o("sensor","print_type"),gcodeFile:o("sensor","gcode_file_downloaded"),printableObjects:o("sensor","printable_objects"),bed:o("sensor","bed_temperature"),bedTarget:o("sensor","bed_target_temperature"),chamber:o("sensor","chamber_temperature"),chamberTarget:o("sensor","chamber_target_temperature"),nozzle:o("sensor","nozzle_temperature"),nozzleTarget:o("sensor","nozzle_target_temperature"),leftNozzle:o("sensor","left_nozzle_temperature"),leftNozzleTarget:o("sensor","left_nozzle_target_temperature"),leftNozzleType:o("sensor","left_nozzle_type"),leftNozzleSize:o("sensor","left_nozzle_size"),rightNozzle:o("sensor","right_nozzle_temperature"),rightNozzleTarget:o("sensor","right_nozzle_target_temperature"),rightNozzleType:o("sensor","right_nozzle_type"),rightNozzleSize:o("sensor","right_nozzle_size"),nozzleSize:o("sensor","nozzle_size"),coolingFan:s("sensor","cooling_fan_speed","part_fan_speed"),auxFan:s("sensor","aux_fan_speed","left_aux_fan_speed"),chamberFan:s("sensor","chamber_fan_speed","exhaust_fan_speed"),heatbreakFan:o("sensor","heatbreak_fan_speed"),hms:o("binary_sensor","hms_errors"),printError:o("binary_sensor","print_error"),online:o("binary_sensor","online"),door:s("binary_sensor","enclosure_door","door_open"),filament:s("binary_sensor","extruder_filament_state","extruder_filament_state"),camera:o("camera","camera",t.camera_entity),coverImage:o("image","cover_image"),chamberLight:o("light","chamber_light"),heatbedLight:o("light","heatbed_light"),wifi:o("sensor","wi_fi_signal"),ip:o("sensor","ip_address"),mqttMode:o("sensor","mqtt_connection_mode"),sdCard:o("sensor","sd_card_status"),toolModule:o("sensor","tool_module"),firmware:s("binary_sensor","firmware_update","firmware_update"),lanMode:o("binary_sensor","developer_lan_mode"),activeTray:p,totalUsage:o("sensor","total_usage"),hybridBlocked:s("binary_sensor","hybrid_mqtt_blocks_control","hybrid_mode_blocks_control"),activeNozzle:s("sensor","active_nozzle","active_nozzle"),filamentChange:s("sensor","filament_change_status","filament_change_status"),skippedObjects:s("sensor","skipped_objects","skipped_objects"),elapsed:s("sensor","print_elapsed_time","print_elapsed_time"),topCover:s("binary_sensor","top_cover","top_cover_open"),leftFilament:s("binary_sensor","left_extruder_filament","left_extruder_filament_state"),rightFilament:s("binary_sensor","right_extruder_filament","right_extruder_filament_state"),leftTray:s("sensor","left_extruder_tray","left_extruder_tray"),rightTray:s("sensor","right_extruder_tray","right_extruder_tray"),storageFree:s("sensor","external_storage_free","external_storage_free"),storageTotal:s("sensor","external_storage_total","external_storage_total"),storageUsed:s("sensor","external_storage_used","external_storage_used"),lastTimelapse:s("sensor","last_timelapse","last_timelapse"),printSnapshot:s("image","print_snapshot","print_snapshot"),laserMaterial:s("sensor","laser_cutter_material","processing_material"),laserCheckIn:s("sensor","laser_check_in_remaining","check_in_remaining"),ams:y,external:b,power:t.power_entity?e[t.power_entity]??null:null,energy:t.energy_entity?e[t.energy_entity]??null:null,current:t.current_entity?e[t.current_entity]??null:null,voltage:t.voltage_entity?e[t.voltage_entity]??null:null,price:t.price_entity?e[t.price_entity]??null:null}}const Br={fatal:0,serious:1,common:3,info:4},Gr=e=>Br[e.severity]??2;function Wr(e){return"fatal"===e?"error":"common"===e||"info"===e?"neutral":"warning"}const Vr=e=>String(e??"").replace(/\s+/g," ").trim();function Zr(e){if(!e||"on"!==e.state)return[];const t=e.attributes||{},i=Math.max(0,fr(t.Count)??0),r=[];for(let e=1;e<=i;e++){const i=Vr(t[`${e}-Error`]);if(!i)continue;const a=Vr(t[`${e}-Wiki`]);r.push({code:Vr(t[`${e}-Code`]),message:i,severity:Vr(t[`${e}-Severity`]).toLowerCase(),url:a.startsWith("https://wiki.bambulab.com/")?a:null})}return r.sort((e,t)=>Gr(e)-Gr(t))}const Kr=["0300_400C","0500_400E"],Yr=["07FF_8007","07FE_8007"];function Qr(e){if("on"!==e?.state)return null;const t=Vr(e.attributes?.code);return{code:t,message:Vr(e.attributes?.error),cancelled:Kr.includes(t),question:Yr.includes(t)}}function Xr(e,t=!1){const i=[],r=Tr(e),a=Qr(e.printError),n=!a||a.cancelled||t&&a.question?null:a,s=n?.message.toLowerCase(),o=Zr(e.hms).filter(e=>e.message.toLowerCase()!==s);if(n)i.push({title:"paused"===r?"Print paused":"failed"===r?"Print failed":"Printer error",message:n.message||"The printer reports a print error. Check the printer display or Bambu Handy.",tone:"error",details:!0});else if("paused"===r&&!t){const t=function(e,t){const i=e.stage?.state??"",r="Print paused";return"paused_user"===i?{title:r,message:"Paused on the printer, in an app or from Home Assistant.",tone:"neutral"}:"paused_user_gcode"===i?{title:r,message:"Paused by the print file.",tone:"neutral"}:i.startsWith("paused_")?{title:r,message:`${Fr(i.slice(7))}.`,tone:"warning"}:t?null:{title:r,message:"The printer gave no reason. If you did not pause it, check its display.",tone:"neutral"}}(e,o.some(e=>"neutral"!==Wr(e.severity)));t&&i.push(t)}if(o.length){const e=o.length>1?` (+${o.length-1} more HMS message${o.length>2?"s":""})`:"";i.push({message:`HMS · ${o[0].message}${e}`,tone:Wr(o[0].severity),details:!0})}const l=e.sdCard?.state;return"offline"===r||"unavailable"===r||"missing"!==l&&"abnormal"!==l||i.push({message:"missing"===l?"The printer does not see its storage.":"The printer reports a problem with its storage.",tone:"warning"}),i}function Jr(e,t,i){const r=[`filter_entity_id=${encodeURIComponent(e.join(","))}`,`end_time=${encodeURIComponent(new Date(i).toISOString())}`,"minimal_response","no_attributes"];return`history/period/${encodeURIComponent(new Date(t).toISOString())}?${r.join("&")}`}function ea(e,t){const i=new Map;return Array.isArray(e)?(e.forEach((e,r)=>{if(!Array.isArray(e)||0===e.length)return;const a=e[0],n="string"==typeof a?.entity_id&&a.entity_id||t[r];if(!n)return;const s=e.filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.state&&"string"==typeof e.last_changed);s.length&&i.set(n,s)}),i):i}function ta(e){if(!e?.length)return[];const t=[];for(const i of e){const e=Date.parse(i.last_changed);Number.isFinite(e)&&t.push({t:e,state:i.state})}return t.sort((e,t)=>e.t-t.t),t.filter((e,i)=>i===t.length-1||e.t!==t[i+1].t)}function ia(e,t=e=>fr(e)){if(!e?.length)return[];const i=[];for(const r of e){const e=Date.parse(r.last_changed);Number.isFinite(e)&&i.push({t:e,v:ur(r.state)?null:t(r.state)})}return i.sort((e,t)=>e.t-t.t),i.filter((e,t)=>t===i.length-1||e.t!==i[t+1].t)}function ra(e,t){let i,r=-1/0;for(const a of e){if(a.t>t+6e5)continue;const e=a.state.trim();e&&!ur(e)&&"?"!==e&&"0"!==e&&(a.t>=r&&(i=e,r=a.t))}return i}function aa(e){return e.pricedEnergy=Math.max(0,e.energy-e.unpricedEnergy),e.averagePrice=e.pricedEnergy>1e-7?e.cost/e.pricedEnergy:null,e.complete=!e.gaps&&e.unpricedEnergy<1e-7,e}function na(e,t){let i=0,r=null;return(a,n,s)=>{let o=a;for(;i<t.length&&t[i].t<=o;)r=t[i++].v;for(;o<n;){const a=Math.min(n,t[i]?.t??n),l=s*(a-o);for(e.energy+=l,null!==r&&Number.isFinite(r)?e.cost+=l*r:e.unpricedEnergy+=l,o=a;i<t.length&&t[i].t<=o;)r=t[i++].v}}}function sa(e,t,i,r){return t.length?function(e,t,i){const r={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:a}=e,n=Math.max(a,e.end);if(!(n>a))return aa(r);const s=na(r,i);let o=0;for(let e=0;e<t.length;e++){const i=t[e];if(i.t>=n)break;const r=Math.max(a,i.t),l=Math.min(n,t[e+1]?.t??n);if(l<=r)continue;if(null===i.v||!Number.isFinite(i.v)||i.v<0)continue;const c=i.v>2?Math.min(l,i.t+pr):l;c<=r||(s(r,c,i.v/36e5/1e3),o+=c-r)}return r.gaps=o<n-a,aa(r)}(e,t,r):function(e,t,i){const r={energy:0,cost:0,pricedEnergy:0,unpricedEnergy:0,averagePrice:null,gaps:!1,complete:!0},{start:a}=e,n=Math.max(a,e.end);if(!(n>a))return aa(r);const s=na(r,i);let o=0;for(let e=1;e<t.length;e++){const i=t[e-1],r=t[e];if(i.t>=n)break;const l=Math.max(a,i.t),c=Math.min(n,r.t),d=r.t-i.t;c<=l||d<=0||null===i.v||null===r.v||!Number.isFinite(i.v)||!Number.isFinite(r.v)||i.v<0||r.v<i.v||d>216e5||(s(l,c,(r.v-i.v)/d),o+=c-l)}return r.gaps=o<n-a,aa(r)}(e,i,r)}function oa(e,t,i,r,a=12e4){const n={...e};if(e.lastAt>0){const i=t-e.lastAt;if(i>0&&i<=a&&null!==e.lastPower&&Number.isFinite(e.lastPower)&&e.lastPower>=0){const t=e.lastPower*i/36e5/1e3;n.energy+=t,null!==e.lastPrice&&Number.isFinite(e.lastPrice)?n.cost+=t*e.lastPrice:n.unpricedEnergy+=t}else i>0&&(n.gaps=!0)}return n.lastAt=t,n.lastPower=i,n.lastPrice=r,n}function la(e){return aa({energy:e.energy,cost:e.cost,pricedEnergy:0,unpricedEnergy:e.unpricedEnergy,averagePrice:null,gaps:e.gaps,complete:!1})}function ca(e,t){const i="none"===e.numberFormat?{...t,useGrouping:!1}:t;try{return new Intl.NumberFormat(function(e){switch(e.numberFormat){case"comma_decimal":return["en-US","en"];case"decimal_comma":return["de","es","it"];case"space_comma":return["fr","sv","cs"];case"quote_decimal":return"de-CH";case"none":return"en-US";case"system":return;default:return e.locale||void 0}}(e),i)}catch{return new Intl.NumberFormat(void 0,i)}}function da(e,t={}){if(null==e||!Number.isFinite(e))return"—";if(!t.currency)return ca(t,{minimumFractionDigits:2,maximumFractionDigits:2}).format(e);const i=ca(t,{style:"currency",currency:t.currency,minimumFractionDigits:2,maximumFractionDigits:2});return e>0&&e<.005?`<${i.format(.01)}`:i.format(e)}function ha(e,t={}){if(null==e||!Number.isFinite(e))return"—";const i=Math.abs(e)<1?3:2;return ca(t,{minimumFractionDigits:i,maximumFractionDigits:i}).format(e)}function pa(e,t=1,i={}){return null!=e&&Number.isFinite(e)?ca(i,{minimumFractionDigits:0,maximumFractionDigits:t}).format(e):"—"}function ma(e,t={}){return null!=e&&Number.isFinite(e)?e>0&&e<.01?`<${pa(.01,2,t)} kWh`:`${pa(e,2,t)} kWh`:"—"}function ua(e,t={}){return null!=e&&Number.isFinite(e)?Math.abs(e)>=1e4?`${pa(e/1e3,1,t)} kW`:`${pa(e,0,t)} W`:"—"}function fa(e,t={}){return null!=e&&Number.isFinite(e)?`${pa(e,2,t)} A`:"—"}function ga(e,t={}){return null!=e&&Number.isFinite(e)?`${pa(e,0,t)} V`:"—"}function ya(e,t={}){return null!=e&&Number.isFinite(e)?`${pa(e,1,t)} °C`:"—"}function va(e,t={}){return null!=e&&Number.isFinite(e)?`${pa(e,0,t)}%`:"—"}function ba(e,t=!0){if(null==e||!Number.isFinite(e)||e<0)return"—";const i=Math.round(e/6e4),r=Math.floor(i/1440),a=Math.floor(i%1440/60),n=i%60,s=[];return r&&s.push(`${r} d`),a&&s.push(`${a} h`),(n||!r&&!a)&&s.push(`${n} min`),t?s.slice(0,2).join(" "):s.join(" ")}function xa(e,t=Date.now()){if(null==e||!Number.isFinite(e))return"—";const i=Math.max(0,t-e);return i<45e3?"just now":i<36e5?`${Math.round(i/6e4)} min ago`:i<864e5?`${Math.round(i/36e5)} h ago`:`${Math.round(i/864e5)} d ago`}function wa(e){if("12"===e.timeFormat)return"h12";if("24"===e.timeFormat)return"h23";try{const t="system"===e.timeFormat?void 0:e.locale,i=new Intl.DateTimeFormat(t,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===i||"h12"===i?"h12":"h23"}catch{return}}function $a(e,t,i){if(!Number.isFinite(e))return"—";const r={...i,timeZone:t.timeZone,...i.hour?{hourCycle:wa(t)}:{}};try{return new Intl.DateTimeFormat(t.locale||void 0,r).format(new Date(e))}catch{try{return new Intl.DateTimeFormat(void 0,r).format(new Date(e))}catch{return new Intl.DateTimeFormat(void 0,i).format(new Date(e))}}}function _a(e,t={}){return null==e?"—":$a(e,t,{hour:"2-digit",minute:"2-digit"})}function ka(e,t={}){return null==e?"—":$a(e,t,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}function Sa(e){const t=gr(e);if(null===t||t<0)return null;const i=vr(e).toLowerCase();return i.includes("min")?6e4*t:i.includes("s")&&!i.includes("h")?1e3*t:36e5*t}function za(e,t){try{const i=new Intl.DateTimeFormat("en-US",{timeZone:t.timeZone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(e)),r=e=>Number(i.find(t=>t.type===e)?.value),a=Date.UTC(r("year"),r("month")-1,r("day"));return Number.isFinite(a)?Math.round(a/864e5):null}catch{return null}}function Ca(e){if(!e||"object"!=typeof e)throw new Error("This card needs a configuration object.");if(void 0!==e.printer_entity&&"string"!=typeof e.printer_entity)throw new Error("printer_entity must be an entity id.");for(const t of["entity_prefix","name","power_entity","energy_entity","current_entity","voltage_entity","price_entity","camera_entity","printer_power_entity","air_purifier_entity","currency"])if(void 0!==e[t]&&"string"!=typeof e[t])throw new Error(`${t} must be a string.`);if(e.currency&&!/^[A-Za-z]{3}$/.test(e.currency))throw new Error("currency must be a three-letter ISO 4217 code.");for(const t of["printer_power_entity","air_purifier_entity"]){const i=e[t]?.trim();if(i&&!/^switch\.[a-z0-9_]+$/.test(i))throw new Error(`${t} must be a switch entity id.`)}if(e.printer_power_entity?.trim()&&e.printer_power_entity.trim()===e.air_purifier_entity?.trim())throw new Error("Printer power and air purifier must use different switch entities.");return{...e,printer_entity:e.printer_entity?.trim()||"",history_days:Ma(e.history_days),show_camera:!1!==e.show_camera,show_ams:!1!==e.show_ams,show_controls:!1!==e.show_controls,printer_power_entity:e.printer_power_entity?.trim()||void 0,air_purifier_entity:e.air_purifier_entity?.trim()||void 0}}function Ma(e){const t=fr(e);return null===t?7:Math.max(1,Math.min(30,Math.round(t)))}const Aa=[1,10,50],Ea=45;function Ta(e){return!!e&&"unavailable"!==e.state}function La(e){const{controls:t}=e;if(!t.refresh&&!t.pause&&!t.stop)return"missing";const i=Tr(e);return"offline"===i||"unavailable"===i?"offline":"on"===e.hybridBlocked?.state?"blocked":t.refresh&&!Ta(t.refresh)?"off"===e.lanMode?.state?"blocked":"offline":"ready"}const Pa=e=>"ready"===La(e);function Fa(e){const t=e.filamentChange?.state;return!ur(t)&&"idle"!==t&&"filament_loaded"!==t}function Ra(e){return Pa(e)&&Ta(e.controls.retryFilament)&&Ta(e.controls.doneFilament)}function Na(e){return Pa(e)&&!!e.deviceId&&Er(Tr(e))&&!Fa(e)&&!Ra(e)}function ja(e){return Na(e)&&(function(e){const t=gr(e.nozzle);return null!==t&&/F$/.test(vr(e.nozzle))?5*(t-32)/9:t}(e)??0)>=170}function Ia(e,t,i,r,a={}){const n=i(r);return n?{id:e,label:t,domain:"button",service:"press",data:{entity_id:n.entity_id},allowed:e=>Pa(e)&&Ta(i(e))&&i(e)?.entity_id===n.entity_id&&(a.allowed?.(e)??!0),confirmed:a.confirmed,timeoutMs:a.timeoutMs}:null}function Da(e,t){const i={pause:"Pause",resume:"Resume",stop:"Stop print"}[t],r=e.task?.state,a=e.start?.state;return Ia(`job.${t}`,i,e=>e.controls[t],e,{allowed:e=>{const i=Tr(e);return e.task?.state===r&&e.start?.state===a&&("pause"===t?"printing"===i||"preparing"===i:"resume"===t?"paused"===i:Ar(i))},confirmed:e=>{const i=Tr(e);return Er(i)||("pause"===t?"paused"===i:"resume"===t&&("printing"===i||"preparing"===i))},timeoutMs:45e3})}function Ua(e){return{min:fr(e.attributes.min)??0,max:fr(e.attributes.max)??0}}const Oa=e=>/F$/.test(vr(e??null));function Ha(e,t){const i=gr(e??null);return null!==i&&Math.abs(i-t)<(Oa(e)?1.01:.5)}function qa(e,t){return null===t||t<=(Oa(e)?32:0)}function Ba(e,t,i,r,a){const n=a.controls[i];if(!n)return null;const{min:s,max:o}=Ua(n);if(!Number.isFinite(r)||r<s||r>o)return null;const l="nozzleTarget"===i?a.activeNozzle?.state:void 0;return{id:e,label:t,domain:"number",service:"set_value",data:{entity_id:n.entity_id,value:r},allowed:e=>Pa(e)&&Ta(e.controls[i])&&e.controls[i]?.entity_id===n.entity_id&&("nozzleTarget"!==i||e.activeNozzle?.state===l),confirmed:e=>Ha(e.controls[i],r)&&("nozzleTarget"!==i||e.activeNozzle?.state===l)}}function Ga(e,t,i,r,a){const n=a.controls[i];return n&&Wa(n).includes(r)?{id:e,label:t,domain:"select",service:"select_option",data:{entity_id:n.entity_id,option:r},allowed:e=>Pa(e)&&Ta(e.controls[i])&&Wa(e.controls[i]).includes(r),confirmed:e=>e.controls[i]?.state===r}:null}function Wa(e){const t=e?.attributes.options;return Array.isArray(t)?t.filter(e=>"string"==typeof e):[]}function Va(e){if(!yr(e))return null;if("off"===e?.state)return 0;const t=fr(e?.attributes.percentage);return null===t?null:10*Math.round(t/10)}const Za=(e,t)=>e.find(e=>e.key===t)?.entity??null;function Ka(e,t){return Ia(`machine.${t}`,{beep:"Beep",silence:"Silence",alarm:"Fire alarm sound",refresh:"Refresh printer data"}[t],e=>e.controls[t],e)}function Ya(e,t){return Ia(`answer.${t}`,"retry"===t?"Retry loading":"Filament is out",e=>"retry"===t?e.controls.retryFilament:e.controls.doneFilament,e,{confirmed:e=>Pa(e)&&!Ra(e),timeoutMs:3e4})}const Qa=(e,t,i,r,a)=>({id:e,label:t,domain:"bambu_lab",service:i,data:r,...a});function Xa(e){return[...e.ams.flatMap(e=>e.trays),...e.external]}const Ja=(e,t)=>Xa(e).find(e=>e.id===t),en=e=>"X1E"!==e.model,tn="Older printer firmware does not support this from Home Assistant.";function rn(e,t){return Na(e)&&en(e)&&!t.empty&&!t.loaded&&null!==t.nozzleMin&&null!==t.nozzleMax}function an(e){return!("nozzle"in e&&"left"===e.nozzle)}function nn(e,t){return Na(e)&&en(e)&&t.loaded&&an(t)}function sn(e,t){return Qa("filament.load",`Load ${t}`,"load_filament",{entity_id:e.id},{allowed:t=>{const i=Ja(t,e.id);return!!i&&rn(t,i)&&i.filamentId===e.filamentId},confirmed:t=>Pa(t)&&(Fa(t)||!!Ja(t,e.id)?.loaded),confirmedLate:t=>Pa(t)&&!!Ja(t,e.id)?.loaded,timeoutMs:45e3,hint:tn})}function on(e,t,i){const r=t=>{const i=Ja(t,e.id);return Pa(t)&&!!i?.reported&&!i.loaded};return Qa("filament.unload",`Unload ${i}`,"unload_filament",{device_id:t},{allowed:t=>{const i=Ja(t,e.id);return!!i&&nn(t,i)},confirmed:e=>Pa(e)&&Fa(e)||r(e),confirmedLate:r,timeoutMs:45e3,hint:tn})}function ln(e,t){return Pa(e)&&!t.tagged&&Er(Tr(e))&&!Fa(e)}function cn(e){return"AMS 2 Pro"===e.model?65:"AMS HT"===e.model||"AMS 3H"===e.model?85:null}function dn(e){const t=e.dryingBlocked?.attributes.reasons;return(Array.isArray(t)?t.map(String):ur(e.dryingBlocked?.state)?[]:[String(e.dryingBlocked?.state)]).filter(e=>e&&"none"!==e)}function hn(e,t){return Pa(e)&&!!t.deviceId&&null!==cn(t)&&!t.drying&&!dn(t).length}function pn(e){const t=e.trays.filter(e=>!e.empty),i=t.filter(e=>null!==e.dryTemperature).sort((e,t)=>e.dryTemperature-t.dryTemperature),r=t.map(e=>e.dryHours??0).reduce((e,t)=>Math.max(e,t),0),a=cn(e)??Ea,n=t.filter(e=>null===e.dryTemperature),s=n.length?Ea:i[0]?.dryTemperature??Ea;return{temperature:Math.min(a,Math.max(Ea,s)),hours:Math.min(24,Math.max(1,Math.round(r||8))),rotate:!1,limit:i[0]??null,unadvised:n}}const mn=(e,t)=>e.ams.find(e=>e.index===t.index&&e.deviceId===t.deviceId);function un(e){const t=e.printableObjects?.attributes.objects;if(!t||"object"!=typeof t)return[];const i=e.skippedObjects?.attributes.objects,r=new Set(Array.isArray(i)?i.map(String):[]);return Object.entries(t).filter(([e])=>/^\d+$/.test(e)).map(([e,t])=>({id:e,name:String(t||`Object ${e}`),skipped:r.has(e)}))}function fn(e){const t=Tr(e);return Pa(e)&&!!e.deviceId&&("printing"===t||"paused"===t)&&un(e).filter(e=>!e.skipped).length>1}class gn{constructor(e,t){this.host=e,this.source=t,this.requests=new Map,this.outcomes=new Map,this.unconfirmed=new Map,this.outcomeTimers=new Map,this.dismiss=e=>{clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.unconfirmed.delete(e),this.outcomes.delete(e)&&this.host.requestUpdate()},e.addController(this)}hostDisconnected(){this.reset()}reset(){for(const e of this.requests.values())clearTimeout(e.timer);for(const e of this.outcomeTimers.values())clearTimeout(e);this.requests.clear(),this.outcomes.clear(),this.unconfirmed.clear(),this.outcomeTimers.clear()}pending(e){return e.includes(".")?this.requests.has(e):[...this.requests.keys()].some(t=>t.startsWith(`${e}.`))}sectionOutcomes(e){return[...this.outcomes].filter(([t])=>t.startsWith(`${e}.`))}settle(){const{printer:e}=this.source();if(e){for(const[t,i]of this.requests)i.acknowledged&&i.command.confirmed?.(e)&&this.finish(t,i);for(const[t,i]of this.unconfirmed)(i.confirmedLate??i.confirmed)?.(e)&&this.dismiss(t)}}async send(e){const{hass:t,printer:i}=this.source();if(!e||!t||!i||!this.host.isConnected||this.requests.has(e.id))return;if(this.dismiss(e.id),!e.allowed(i))return void this.report(e.id,{tone:"warning",message:`${e.label}: the printer's state changed, so nothing was sent.`});const r={command:e,acknowledged:!1};this.requests.set(e.id,r),this.host.requestUpdate(),r.timer=setTimeout(()=>{this.requests.get(e.id)===r&&(this.finish(e.id,r,{tone:"warning",message:`${e.label}: the printer has not confirmed this. Check the printer before trying again.${e.hint?` ${e.hint}`:""}`}),this.unconfirmed.set(e.id,e))},e.timeoutMs??2e4);try{const i=await t.callService(e.domain,e.service,e.data,void 0,!1,!!e.response);if(this.requests.get(e.id)!==r)return;const a=e.response?function(e){const t=e?.response;return!1===t?.Success?String(t.Error||"The printer refused the command."):null}(i):null;if(a)return void this.finish(e.id,r,{tone:"error",message:`${e.label}: ${a}`});if(r.acknowledged=!0,!e.confirmed)return void this.finish(e.id,r,{tone:"neutral",message:`${e.label}: sent to the printer.`});this.settle()}catch(t){if(this.requests.get(e.id)!==r)return;this.finish(e.id,r,{tone:"error",message:`${e.label}: ${yn(t)}`})}}finish(e,t,i){clearTimeout(t.timer),this.requests.delete(e),i&&this.report(e,i),this.host.requestUpdate()}report(e,t){clearTimeout(this.outcomeTimers.get(e)),this.outcomeTimers.delete(e),this.outcomes.set(e,t),"neutral"===t.tone&&this.outcomeTimers.set(e,setTimeout(()=>this.dismiss(e),6e3)),this.host.requestUpdate()}}function yn(e){return e instanceof Error&&e.message?e.message:e&&"object"==typeof e&&"message"in e&&e.message?String(e.message):"The request could not be completed."}const vn={task_occupied:"a print or another task is running",insufficient_power:"there is not enough power",insufficient_power_need_plugin_power:"the AMS needs its own power adapter",ams_busy:"the AMS is busy",filament_at_ams_outlet:"filament is in the AMS outlet; unload it first",filament_at_ams_outlet_manual_unload:"filament is in the AMS outlet; pull it out by hand",initiating_drying:"drying is already starting",drying_in_progress:"it is already drying",closing_drying:"drying is still stopping",not_supported_in_2d_mode:"drying is not available in 2D mode",upgrading:"a firmware update is running"},bn={silent:"50%",standard:"100%",sport:"124%",ludicrous:"166%"},xn=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));class wn{constructor(e,t,i){this.host=e,this.flow=t,this.context=i,this.targets=new Map,this.targetsSent=new Map,this.fans=new Map,this.fansSent=new Map,this.jogStep=10,this.spoolId="",this.filamentTarget="",this.skipIds=new Set,this.filamentsLoading=!1,this.filamentsError="",this.commands=new gn(e,()=>({hass:i.hass(),printer:i.printer()}))}reset(){this.commands.reset(),this.closed(),this.filaments=void 0,this.filamentsError="",this.filamentsLoading=!1}closed(){this.confirmation=void 0,this.targets.clear(),this.targetsSent.clear(),this.fans.clear(),this.fansSent.clear(),this.dryingPlan=void 0,this.skipIds.clear(),this.filamentDraft=void 0}guard(){return"filament"===this.flow.current&&this.filamentDraft?.dirty?{dirty:!0,message:"Discard the filament changes?",discard:()=>{this.filamentDraft=void 0}}:void 0}settle(){this.commands.settle();const e=this.context.printer();if(!e)return;const t=e.activeNozzle?.state;t!==this.nozzleSide&&this.targets.delete("nozzleTarget"),this.nozzleSide=t;for(const[t,i]of this.targets){const r=e.controls[t];(gr(r)===i||this.targetsSent.get(t)===i&&Ha(r,i))&&(this.targets.delete(t),this.targetsSent.delete(t))}}filamentQuestion(){const e=this.context.printer();return e&&(Ra(e)||this.commands.pending("answer"))?this.commands.pending("answer")?mt({title:"Loading filament",message:"Waiting for the printer…",tone:"neutral"}):mt({title:"Is filament coming out of the nozzle?",message:"The printer is waiting for an answer. Look at the nozzle first.",tone:"warning",action:{label:"Yes, it is out",onClick:()=>{this.commands.send(Ya(e,"done"))}},actions:[{label:"No, retry",onClick:()=>{this.commands.send(Ya(e,"retry"))}}]}):Z}jobRow(e={}){const t=this.context.printer();if(!t)return Z;const{controls:i}=t,r=Tr(t),a=Ar(r)&&"ready"===La(t)&&!(!i.pause&&!i.stop),n=!1===e.feedback?Z:this.feedback("job","answer");if(!a)return n;const s=["job.pause","job.resume","job.stop"].some(e=>this.commands.pending(e));return G`<div class="job-controls">
        ${dt("paused"===r?{label:"Resume",icon:"mdi:play",emphasis:"primary",pending:this.commands.pending("job.resume"),pendingLabel:"Resuming…",disabled:s||!Ta(i.resume),onClick:()=>{this.commands.send(Da(t,"resume"))}}:{label:"Pause",icon:"mdi:pause",hasPopup:"dialog",pending:this.commands.pending("job.pause"),pendingLabel:"Pausing…",disabled:s||!Ta(i.pause),onClick:e=>this.confirmJob("pause",e)})}
        ${dt({label:"Stop",icon:"mdi:stop",emphasis:"destructive",hasPopup:"dialog",ariaLabel:"Stop print",pending:this.commands.pending("job.stop"),pendingLabel:"Stopping…",disabled:this.commands.pending("job.stop")||!Ta(i.stop),onClick:e=>this.confirmJob("stop",e)})}
      </div>
      ${n}`}confirmJob(e,t){const i=this.context.printer(),r=i&&Da(i,e);if(!i||!r)return;const a=yr(i.task)?`“${i.task.state}”`:"The current print";this.confirm("stop"===e?{title:"Stop print?",body:`${a} will be cancelled. A stopped print cannot be continued.`,action:"Stop print",icon:"mdi:stop",destructive:!0,command:r}:{title:"Pause print?",body:`${a} will pause where it is. A long pause can leave a visible line on the part.`,action:"Pause print",icon:"mdi:pause",command:r},t?.currentTarget)}unitDetails(e,t){const i=this.context.printer();if(!i)return Z;const r=e.status&&yr(e.status)&&"idle"!==e.status.state?Fr(e.status.state):null,a=[e.connectedNozzle&&yr(e.connectedNozzle)?"track_switch"===e.connectedNozzle.state?"Track switch":`${Fr(e.connectedNozzle.state)} nozzle`:null,r].filter(e=>!!e).join(" · "),n=t&&!!e.deviceId&&null!==cn(e)&&"ready"===La(i);if(!a&&!n)return Z;const s=this.dryingUnit?.index===e.index;return G`<div class="ams-details">
      ${a?G`<span class="ams-facts">${a}</span>`:Z}
      ${n?e.drying?dt({label:"Stop drying",icon:"mdi:stop",ariaLabel:`Stop drying ${e.label}`,pending:s&&this.commands.pending("drying.stop"),pendingLabel:"Stopping…",disabled:this.commands.pending("drying"),onClick:()=>{this.dryingUnit={index:e.index,deviceId:e.deviceId},this.commands.send(function(e){return e.deviceId?Qa("drying.stop",`Stop drying ${e.label}`,"stop_filament_drying",{device_id:e.deviceId},{allowed:t=>Pa(t)&&!!mn(t,e)?.drying,confirmed:t=>{const i=mn(t,e);return Pa(t)&&!!i&&yr(i.dryingSensor)&&!i.drying},timeoutMs:6e4}):null}(e))}}):dt({label:"Dry filament",icon:"mdi:hair-dryer-outline",ariaLabel:`Dry filament in ${e.label}`,hasPopup:"dialog",pending:s&&this.commands.pending("drying.start"),pendingLabel:"Starting…",disabled:this.commands.pending("drying"),onClick:()=>this.openDrying(e)}):Z}
    </div>`}openSpool(e,t){this.spoolId=e,this.context.open("tray",t)}spool(){const e=this.context.printer(),t=e&&Xa(e).find(e=>e.id===this.spoolId);if(!e||!t)return null;const i=e.ams.find(e=>e.trays.some(e=>e.id===t.id));return{spool:t,unit:i,label:"slot"in t?`${i?.label??"AMS"} tray ${t.slot}`:t.label}}openDrying(e){this.dryingUnit={index:e.index,deviceId:e.deviceId};const{temperature:t,hours:i,rotate:r}=pn(e);this.dryingPlan={temperature:t,hours:i,rotate:r},this.context.open("drying")}view(e){const t=this.context.printer();if(!t)return{title:"control"===e?"Printer control":"Printer",content:mt({message:"Printer data is unavailable. It will return when the entity reconnects.",tone:"warning"})};switch(e){case"confirm":return this.confirmView(t);case"tray":return this.spoolView(t);case"drying":return this.dryingView(t);case"skip":return this.skipView(t);case"filament":return this.filamentView(t);default:return{title:"Printer control",content:this.controlContent(t),wide:!0}}}confirm(e,t){this.confirmation=e,this.context.open("confirm",t)}leave(e=1){for(let t=0;t<e;t++){if(!this.flow.canBack)return void this.flow.close();this.flow.back()}}confirmView(e){const t=this.confirmation;if(!t)return{title:"Confirm",content:Z};const i=t.command.allowed(e);return{title:t.title,describedBy:"printer-confirm-description",equalFooter:!0,content:G`<div class="confirm-copy">
        <p id="printer-confirm-description">${t.body}</p>
        ${i?Z:mt({message:"The printer's state has changed. This action no longer applies.",tone:"warning"})}
      </div>`,footer:G`${dt({label:"Cancel",onClick:()=>this.leave(),initialFocus:!0})}
        ${dt({label:t.action,icon:t.icon,disabled:!i,emphasis:t.destructive?"destructive":"primary",onClick:()=>{this.confirmation===t&&"confirm"===this.flow.current&&(this.confirmation=void 0,this.leave(t.back??1),t.onSend?.(),this.commands.send(t.command))}})}`}}feedback(...e){const t=e.flatMap(e=>this.commands.sectionOutcomes(e));return t.length?G`<div class="feedback">
      ${t.map(([e,t])=>mt({message:t.message,tone:t.tone,action:{label:"Dismiss",onClick:()=>this.commands.dismiss(e)}}))}
    </div>`:Z}section(e,t,i=""){const r=t.filter(e=>e!==Z);return r.length?G`<section class="group family-surface control-group ${i}"><h3>${e}</h3>${r}</section>`:Z}choice(e,t,i,r,a){return G`<div class="choice" role="group" aria-label=${e}>
      ${Wa(t).map(e=>{const n=a?.(e);return ht({label:n?`${Fr(e)} ${n}`:Fr(e),pressed:t.state===e,disabled:this.commands.pending(i)||!Ta(t),onClick:()=>{t.state!==e&&this.commands.send(r(e))}})})}
    </div>`}controlContent(e){const t=La(e),i="ready"===t;return G`<div class="modal-content">
      ${"missing"===t||"blocked"===t?mt({title:"Printer commands are off",message:this.offReason(e),tone:"warning"}):"offline"===t?mt({message:"The printer is offline. Commands return when it reconnects.",tone:"warning"}):Z}
      ${this.filamentQuestion()}
      ${i?this.jobSection(e):Z}
      ${i?this.temperatureSection(e):Z}
      ${i?this.airSection(e):Z}
      ${this.deviceSection(e,i)}
      ${i&&e.deviceId?this.motionSection(e):Z}
      ${i?this.machineSection(e):Z}
    </div>`}offReason(e){return"on"===e.hybridBlocked?.state?"The hybrid cloud connection blocks commands. Use the local connection in the Bambu Lab integration.":e.deviceId?"Turn on Developer LAN mode on the printer, then reload the Bambu Lab integration in Home Assistant.":"The status entity is not linked to a printer device in Home Assistant, so the card cannot tell which commands belong to it."}trayHint(){const e=this.context.printer();return e&&"ready"===La(e)?"Tap a tray to load, unload or set its filament.":"Tap a tray for its details."}jobSection(e){const t=Tr(e),{speed:i}=e.controls,r=this.jobRow({feedback:!1}),a=fn(e),n=Ta(i);return r!==Z||i||this.commands.sectionOutcomes("job").length?this.section("Print",[r,i?n?G`<div class="control-block">
              <span class="control-label">Speed</span>
              ${this.choice("Print speed",i,"job.speed",t=>Ga("job.speed",`${Fr(t)} speed`,"speed",t,e),e=>bn[e])}
            </div>`:G`<p class="control-hint">${Ar(t)?"Speed can be changed once the printer is printing.":"Pause, stop and speed appear here while a print is running."}</p>`:Z,a?bt({label:"Skip objects",secondary:"Leave out failed parts and finish the rest",control:dt({label:"Choose…",ariaLabel:"Choose objects to skip",hasPopup:"dialog",pending:this.commands.pending("job.skip"),pendingLabel:"Skipping…",disabled:this.commands.pending("job"),onClick:()=>{this.skipIds.clear(),this.context.open("skip")}})}):Z,this.feedback("job","answer")]):Z}reading(e){const t=gr(e),i=vr(e)||"°C";return"°C"===i?ya(t,this.context.format()):null===t?"—":`${pa(t,0,this.context.format())} ${i}`}targetRow(e,t,i,r){const a=e.controls[t];if(!a)return Z;const n=`temperature.${t}`,s=gr(a),{min:o,max:l}=Ua(a),c=this.targets.get(t),d=Math.round(s??0),h=c??d,p=this.commands.pending(n),m=h!==d,u=!qa(a,s),f=!Ta(a),g=e=>{this.targets.set(t,e),this.host.requestUpdate()},y=e=>g(xn(e,o,l));return bt({label:i,secondary:G`<span class="reading">Now ${this.reading(r)}</span> · <span class="reading">${u?`target ${this.reading(a)}`:"heating off"}</span>`,className:"target-row",control:G`${vt({label:`${i} target`,value:pa(h,0,this.context.format()),unit:vr(a)||"°C",canDecrease:h>o,canIncrease:h<l,disabled:f,pending:p,onStep:e=>y(e>0?5*Math.floor(h/5)+5:5*Math.ceil(h/5)-5),field:{value:h,min:o,max:l,step:1,onInput:g,onChange:y}})}
        ${dt({label:"Set",ariaLabel:`Set ${i.toLowerCase()} target to ${h}`,primary:m,pending:p,pendingLabel:"Setting…",disabled:f||!m,onClick:()=>this.setTarget(t,i,h)})}
        ${u?dt({label:"Off",ariaLabel:`Turn off ${i.toLowerCase()} heating`,disabled:f||p,onClick:()=>this.setTarget(t,i,o)}):Z}`})}setTarget(e,t,i){const r=this.context.printer(),a=r?.controls[e];if(!r||!a)return;const{min:n,max:s}=Ua(a),o=xn(i,n,s),l=Ba(`temperature.${e}`,`${t} target`,e,o,r);if(!l)return;const c=r.controls[e],d=gr(c)??0,h=qa(c,o),p=()=>{this.targets.set(e,o),this.targetsSent.set(e,o)};if("chamberTarget"!==e&&Ar(Tr(r))&&o<d){const i=vr(c)||"°C";return void this.confirm({title:h?`Turn off ${t.toLowerCase()} heating?`:`Lower ${t.toLowerCase()} target?`,body:`A print is in progress. ${h?"Turning the heating off":`Going from ${d} to ${o} ${i}`} can ${"nozzleTarget"===e?"stop filament from flowing":"make the part come loose"} and ruin the print.`,action:h?"Turn off heating":`Lower to ${o} ${i}`,destructive:!0,command:l,onSend:p})}p(),this.commands.send(l)}temperatureSection(e){const t=e.activeNozzle&&yr(e.activeNozzle)?e.activeNozzle.state:null;return this.section("Temperatures",[this.targetRow(e,"nozzleTarget",t?`${Fr(t)} nozzle`:"Nozzle",e.nozzle),this.targetRow(e,"bedTarget","Bed",e.bed),this.targetRow(e,"chamberTarget","Chamber",e.chamber),t&&e.controls.nozzleTarget?G`<p class="control-hint">Only the active nozzle can be set, now the ${t} one.</p>`:Z,this.feedback("temperature")])}airSection(e){const{airduct:t,fans:i}=e.controls;return this.section("Fans and air",[...i.map(e=>this.fanRow(e)),t?G`<div class="control-block">
            <span class="control-label">Air path</span>
            ${Ta(t)?this.choice("Air path",t,"air.duct",t=>Ga("air.duct",`Air path ${t}`,"airduct",t,e)):G`<p class="control-hint">The printer controls the air path in this mode.</p>`}
          </div>`:Z,this.feedback("air")])}fanRow(e){const t=Va(e.entity),i=`air.${e.key}`,r=this.fans.get(e.key)??(this.commands.pending(i)?this.fansSent.get(e.key):void 0)??t??0,a=()=>{const t=this.fans.get(e.key);void 0!==t&&setTimeout(()=>{this.fans.get(e.key)===t&&(this.fans.delete(e.key),this.host.requestUpdate())},100)};return G`<div @pointerup=${a} @pointercancel=${a} @focusout=${a}>${function(e){const t=(t,i)=>{const r=t.target;e.pending?r.value=String(e.value):i?.(Number(r.value))};return G`<label
    class="family-range ${e.className||""}"
    aria-busy=${e.pending?"true":"false"}
  >
    <span class="family-range-head"
      ><span>${e.label}</span
      ><span class="family-range-value"
        >${e.pending?ct():Z}<strong>${e.valueText}</strong></span
      ></span
    >
    <input
      type="range"
      aria-label=${e.label}
      aria-valuetext=${e.valueText}
      min=${e.min??0}
      max=${e.max??100}
      step=${e.step??1}
      .value=${yt(String(e.value))}
      ?disabled=${!!e.disabled}
      aria-disabled=${e.disabled||e.pending?"true":"false"}
      @input=${i=>t(i,e.onInput)}
      @change=${i=>t(i,e.onChange)}
    />
  </label>`}({label:e.label,value:r,step:10,valueText:Ta(e.entity)?r?`${r}%`:"Off":"Unavailable",disabled:!Ta(e.entity),pending:this.commands.pending(i),onInput:i=>{i===t?this.fans.delete(e.key):this.fans.set(e.key,i),this.host.requestUpdate()},onChange:t=>{this.fans.delete(e.key),this.fansSent.set(e.key,t),this.commands.send(function(e,t){const i=Math.min(100,Math.max(0,10*Math.round(t/10)));return{id:`air.${e.key}`,label:`${e.label} fan`,domain:"fan",service:"set_percentage",data:{entity_id:e.entity.entity_id,percentage:i},allowed:t=>Pa(t)&&Ta(Za(t.controls.fans,e.key)),confirmed:t=>Va(Za(t.controls.fans,e.key))===i}}(e,t)),this.host.requestUpdate()}})}</div>`}toggleRow(e,t){const{entity:i,label:r}=t,a=this.commands.pending(`device.${t.key}`),n=i=>{this.commands.send(function(e,t,i){const r=yr(t.entity);return{id:`device.${t.key}`,label:t.label,domain:"lights"===e?"light":"switch",service:i?"turn_on":"turn_off",data:{entity_id:t.entity.entity_id},allowed:i=>Ta(Za(i.controls[e],t.key)),confirmed:r?r=>Za(r.controls[e],t.key)?.state===(i?"on":"off"):void 0}}(e,t,i))};if(Ta(i)&&"on"!==i.state&&"off"!==i.state)return bt({label:r,secondary:"The printer does not report its state",control:G`${dt({label:"On",ariaLabel:`Turn on ${r.toLowerCase()}`,pending:a,onClick:()=>n(!0)})}
          ${dt({label:"Off",ariaLabel:`Turn off ${r.toLowerCase()}`,disabled:a,onClick:()=>n(!1)})}`});const s="on"===i.state;return bt({label:r,control:ht({label:Ta(i)?s?"On":"Off":"Unavailable",ariaLabel:r,pressed:s,pending:a,disabled:!Ta(i),title:`Turn ${r.toLowerCase()} ${s?"off":"on"}`,onClick:()=>n(!s)})})}deviceSection(e,t){const{lights:i,switches:r,liveView:a,snapshotInterval:n}=e.controls;return this.section("Lights, camera and sound",[...i.map(e=>this.toggleRow("lights",e)),...r.map(e=>this.toggleRow("switches",e)),t&&a&&Ta(a)?G`<div class="control-block">
            <span class="control-label">Live view</span>
            ${this.choice("Live view camera",a,"device.live",t=>Ga("device.live","Live view","liveView",t,e))}
          </div>`:Z,t&&n?this.snapshotRow(e,n):Z,this.feedback("device")])}snapshotRow(e,t){const i=gr(t)??0,{min:r,max:a}=Ua(t),n=this.targets.get("snapshotInterval")??i,s=this.commands.pending("device.snapshot"),o=e=>{this.targets.set("snapshotInterval",e),this.host.requestUpdate()},l=e=>o(xn(e,r,a));return bt({label:"Print snapshots",secondary:i?`Every ${ba(1e3*i)} while printing`:"Off. Set the seconds between pictures.",className:"target-row",control:G`${vt({label:"Print snapshot interval",value:String(n),unit:vr(t)||"s",canDecrease:n>r,canIncrease:n<a,disabled:!Ta(t),pending:s,onStep:e=>l(n+30*e),field:{value:n,min:r,max:a,step:1,onInput:o,onChange:l}})}
        ${dt({label:"Set",ariaLabel:`Set print snapshot interval to ${n} seconds`,primary:n!==i,pending:s,pendingLabel:"Setting…",disabled:!Ta(t)||n===i,onClick:()=>{this.commands.send(Ba("device.snapshot","Print snapshot interval","snapshotInterval",xn(n,r,a),e))}})}`})}motionSection(e){const t=Na(e),i=this.commands.pending("move"),r=this.idleReason(e),a=/^A\d/i.test(e.model),n=Math.min(this.jogStep,10),s=(r,a,s,o,l)=>{const c="Z"===r?n:this.jogStep;return G`<button
        type="button"
        class="jog-button"
        style=${`grid-area:${l}`}
        data-jog=${l}
        aria-label=${`${s} ${c} mm`}
        title=${`${s} ${c} mm`}
        ?disabled=${!t}
        aria-disabled=${!t||i?"true":"false"}
        @click=${()=>{this.commands.pending("move")||this.commands.send(function(e,t,i){const r="Z"===t?10:100;return!e.deviceId||!Number.isInteger(i)||!i||Math.abs(i)>r?null:Qa("move.jog",`Move ${t}`,"move_axis",{device_id:e.deviceId,axis:t,distance:i},{allowed:Na})}(e,r,a*c))}}
      ><ha-icon .icon=${o} aria-hidden="true"></ha-icon></button>`},o=a?"nozzle":"bed",l=ja(e);return this.section("Move and extrude",[r?G`<p class="control-hint">${r}</p>`:Z,G`<div class="control-block">
        <span class="control-label">Step</span>
        <div class="choice" role="group" aria-label="Movement step">
          ${Aa.map(e=>ht({label:`${e} mm`,pressed:this.jogStep===e,disabled:!t,onClick:()=>{this.jogStep=e,this.host.requestUpdate()}}))}
        </div>
      </div>
      <div class="jog">
        <div class="jog-pad">
          ${s("Y",1,"Move back","mdi:arrow-up","back")}
          ${s("X",-1,"Move left","mdi:arrow-left","left")}
          <button
            type="button" class="jog-button" style="grid-area:home" data-jog="home" aria-label="Home all axes" title="Home all axes"
            aria-haspopup="dialog" ?disabled=${!t||i}
            @click=${()=>this.confirmHome(e)}
          ><ha-icon icon="mdi:home" aria-hidden="true"></ha-icon></button>
          ${s("X",1,"Move right","mdi:arrow-right","right")}
          ${s("Y",-1,"Move forward","mdi:arrow-down","front")}
        </div>
        <div class="jog-z" role="group" aria-label=${`Move ${o} up or down`}>
          ${s("Z",-1,`Move ${o} up`,"mdi:arrow-collapse-up","up")}
          <span>${Fr(o)}<small>${n} mm</small></span>
          ${s("Z",1,`Move ${o} down`,"mdi:arrow-collapse-down","down")}
        </div>
      </div>
      <p class="control-hint">Home first if the printer was switched off. ${a?"":"Bed steps stop at 10 mm because up brings the plate to the nozzle."}</p>`,bt({label:"Filament",secondary:l||!t?"10 mm through the active nozzle":"Heat the nozzle to 170 °C or more first",control:G`${["Extrude","Retract"].map(t=>dt({label:t,ariaLabel:`${t} 10 mm of filament`,pending:this.commands.pending(`move.${t.toLowerCase()}`),pendingLabel:"Sending…",disabled:!l||i,onClick:()=>{this.commands.send(function(e,t){return e.deviceId?Qa(`move.${t.toLowerCase()}`,`${t} 10 mm`,"extrude_retract",{device_id:e.deviceId,type:t},{allowed:ja,response:!0}):null}(e,t))}}))}`}),this.feedback("move")])}confirmHome(e){const t=function(e){return e.deviceId?Qa("move.home","Home","move_axis",{device_id:e.deviceId,axis:"Home"},{allowed:Na}):null}(e);t&&this.confirm({title:"Home the printer?",body:"The head and the bed move, and the plate comes up to the nozzle. Take any finished print off the plate and close the door first.",action:"Home",icon:"mdi:home",command:t})}idleReason(e){const t=Tr(e);return Lr(t)||"paused"===t?"Available when no print is running.":Ra(e)?"Answer the printer's filament question first.":Fa(e)?`Wait for the filament change: ${Fr(e.filamentChange?.state).toLowerCase()}.`:Er(t)?null:"Available when the printer is idle."}machineSection(e){const{beep:t,silence:i,alarm:r,refresh:a}=e.controls,n=(t,i,r,a)=>a?dt({label:i,icon:r,disabled:!Ta(a),pending:this.commands.pending(`machine.${t}`),pendingLabel:"Sending…",onClick:()=>{this.commands.send(Ka(e,t))}}):Z,s=[n("beep","Beep","mdi:volume-high",t),r?dt({label:"Fire alarm sound",icon:"mdi:alarm-light-outline",hasPopup:"dialog",disabled:!Ta(r),pending:this.commands.pending("machine.alarm"),pendingLabel:"Sending…",onClick:()=>{const t=Ka(e,"alarm");t&&this.confirm({title:"Play the fire alarm sound?",body:"The printer sounds its loud fire alarm until you choose Silence. It does not detect or report a fire.",action:"Play alarm",icon:"mdi:alarm-light-outline",command:t})}}):Z,n("silence","Silence","mdi:volume-off",i),n("refresh","Refresh data","mdi:refresh",a)].filter(e=>e!==Z);return s.length?this.section("Buzzer and data",[G`<div class="choice">${s}</div>`,this.feedback("machine")]):Z}spoolView(e){const t=this.spool();if(!t)return{title:"Filament",content:mt({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:i,label:r,unit:a}=t,n=this.context.format(),s=i.remainEnabled&&null!==i.remain&&i.remain>=0?Math.min(100,i.remain):null,o="ready"===La(e),l=this.commands.pending("filament"),c=e=>this.filamentTarget===i.id&&this.commands.pending(e),d=e=>{this.filamentTarget=i.id,this.commands.send(e)},h=this.idleReason(e),p=null!==i.nozzleMin&&null!==i.nozzleMax,m="deviceId"in i?i.deviceId:a?.deviceId??null,u=[["Type",i.empty?"Empty":i.type||"Not set"],...null===i.nozzleMin||null===i.nozzleMax||i.empty?[]:[["Nozzle temperature",`${pa(i.nozzleMin,0,n)}–${pa(i.nozzleMax,0,n)} °C`]],..."dryTemperature"in i&&null!==i.dryTemperature&&!i.empty?[["Drying advice",`${pa(i.dryTemperature,0,n)} °C${i.dryHours?` · ${i.dryHours} h`:""}`]]:[],...i.empty?[]:[["Bambu tag",i.tagged?"Yes":"No"]]],f=o?h??(en(e)?i.loaded?an(i)?null:"Unload this spool on the printer's screen. Home Assistant would unload the right nozzle instead.":i.empty&&"slot"in i?"Put a spool in this tray to load it.":i.empty||!p?"Set the filament first, then load it.":null:"Home Assistant cannot load or unload filament on this printer model. Use the printer's screen."):"offline"===La(e)?"The printer is offline. Commands return when it reconnects.":this.offReason(e);return{title:r,content:G`<div class="modal-content">
        <div class="spool-head">
          <span class="tray-swatch ${i.colors.length?"":"none"}" style=${Rr(i.colors)} aria-hidden="true"></span>
          <span class="tray-copy"><strong>${i.empty?"No filament":i.name}</strong>
            ${null!==s?G`<small>${pa(s,0,n)}% left</small>`:Z}</span>
          ${i.active?pt({label:"Active",tone:"accent"}):i.loaded?pt({label:"In nozzle",tone:"neutral"}):Z}
        </div>
        ${null!==s?nt({value:s,label:"Filament left",valueText:`${s}%`}):Z}
        <section class="group family-surface"><h3>Filament</h3><div class="rows">
          ${u.map(([e,t])=>G`<div class="data-row"><span>${e}</span><b>${t}</b></div>`)}
        </div></section>
        ${o?G`<div class="choice">
          ${i.loaded?dt({label:"Unload",icon:"mdi:arrow-up-bold-outline",pending:c("filament.unload"),pendingLabel:"Unloading…",disabled:l||!m||!nn(e,i),onClick:()=>{m&&d(on(i,m,r))}}):dt({label:"Load",icon:"mdi:arrow-down-bold-outline",emphasis:"primary",pending:c("filament.load"),pendingLabel:"Loading…",disabled:l||!rn(e,i),onClick:()=>d(sn(i,r))})}
          ${"slot"in i&&!i.empty?dt({label:"Read tag",icon:"mdi:nfc-variant",pending:c("filament.tag"),pendingLabel:"Sending…",disabled:l||!Na(e)||i.loaded,onClick:()=>d(function(e,t){return Qa("filament.tag",`Read tag of ${t}`,"read_rfid",{entity_id:e.id},{allowed:t=>Na(t)&&!Ja(t,e.id)?.loaded})}(i,r))}):Z}
          ${i.tagged||!e.deviceId||"slot"in i&&i.empty?Z:dt({label:"Set filament",icon:Re.edit,hasPopup:"dialog",pending:c("filament.set"),pendingLabel:"Saving…",disabled:l||!ln(e,i),onClick:()=>this.openFilament(i)})}
        </div>`:Z}
        ${f?G`<p class="hint">${f}</p>`:Z}
        ${!o||i.empty||i.loaded||f?Z:G`<p class="hint">Loading heats the nozzle and swaps out the filament that is in it now. It takes a few minutes.</p>`}
        ${this.feedback("filament")}
        ${dt({label:"Entity details",icon:Re.details,className:"spool-details",onClick:()=>this.context.moreInfo(i.id)})}
      </div>`}}openFilament(e){this.filamentDraft={id:e.filamentId,color:e.color||"#ffffff",dirty:!1},this.context.open("filament"),this.loadFilaments()}async loadFilaments(){const e=this.context.hass(),t=this.context.printer()?.deviceId;if(e&&t&&!this.filaments&&!this.filamentsLoading){this.filamentsLoading=!0,this.filamentsError="",this.host.requestUpdate();try{const r=await e.callService("bambu_lab","get_filament_data",{device_id:t},void 0,!1,!0);if(this.context.printer()?.deviceId!==t)return;const a=(i=r?.response,i&&"object"==typeof i?Object.entries(i).flatMap(([e,t])=>{const i=t&&"object"==typeof t?t:{},r=fr(i.nozzle_temperature_range_low),a=fr(i.nozzle_temperature_range_high),n=String(i.filament_type??"").trim(),s=String(i.name??"").trim();return s&&n&&null!==r&&null!==a&&r>0&&a>=r?[{id:e,name:s,type:n,min:r,max:a}]:[]}).sort((e,t)=>e.type.localeCompare(t.type)||e.name.localeCompare(t.name)):[]);a.length?this.filaments=a:this.filamentsError="The Bambu Lab integration returned no filaments."}catch(e){this.filamentsError=yn(e)}finally{this.filamentsLoading=!1,this.host.requestUpdate()}var i}}filamentView(e){const t=this.spool(),i=this.filamentDraft;if(!t||!i)return{title:"Set filament",content:mt({message:"This spool is no longer reported by the printer.",tone:"warning"})};const{spool:r,label:a}=t,n=this.filaments?.find(e=>e.id===i.id),s=[...new Set((this.filaments??[]).map(e=>e.type))],o=ln(e,r),l=e=>{this.filamentDraft={...i,...e,dirty:!0},this.host.requestUpdate()};return{title:`Set filament · ${a}`,equalFooter:!0,content:G`<div class="modal-content">
        ${o?Z:mt({message:"Filament can be set when no print or filament change is running.",tone:"warning"})}
        ${this.filamentsError?ut({state:"error",message:this.filamentsError,onRetry:()=>{this.loadFilaments()}}):this.filaments?G`<div class="form-field">
                <label for="filament-choice">Filament</label>
                <select id="filament-choice" @change=${e=>l({id:e.target.value})}>
                  ${n?Z:G`<option value="" selected disabled>Choose a filament</option>`}
                  ${s.map(e=>G`<optgroup label=${e}>
                    ${this.filaments.filter(t=>t.type===e).map(e=>G`<option value=${e.id} ?selected=${e.id===i.id}>${e.name}</option>`)}
                  </optgroup>`)}
                </select>
              </div>
              <div class="form-field">
                <label for="filament-color">Colour</label>
                <input id="filament-color" type="color" .value=${i.color}
                  @input=${e=>l({color:e.target.value})} />
              </div>
              ${n?G`<p class="hint">${n.type} · nozzle ${n.min}–${n.max} °C</p>`:Z}`:ut({state:"loading",message:"Loading filaments…"})}
      </div>`,footer:G`${dt({label:"Cancel",onClick:()=>this.leave()})}
        ${dt({label:"Save",icon:Re.check,emphasis:"primary",disabled:!n||!o||!(i.dirty||!r.filamentId),onClick:()=>{const e=n&&function(e,t,i,r){const a=/^#([0-9a-f]{6})$/i.exec(i)?.[1];return a?Qa("filament.set",`Set filament of ${r}`,"set_filament",{entity_id:e.id,tray_info_idx:t.id,tray_color:`${a.toUpperCase()}FF`,tray_type:t.type,nozzle_temp_min:t.min,nozzle_temp_max:t.max},{allowed:t=>{const i=Ja(t,e.id);return!!i&&ln(t,i)},confirmed:r=>{const a=Ja(r,e.id);return a?.filamentId===t.id&&a.color.toLowerCase()===i.toLowerCase()},timeoutMs:3e4}):null}(r,n,i.color,a);e&&(this.filamentDraft={...i,dirty:!1},this.leave(),this.filamentTarget=r.id,this.commands.send(e))}})}`}}dryingView(e){const t=this.dryingUnit,i=e.ams.find(e=>e.index===t?.index&&e.deviceId===t?.deviceId),r=this.dryingPlan,a=i?cn(i):null;if(!i||!r||null===a)return{title:"Dry filament",content:mt({message:"This AMS is no longer reported by the printer.",tone:"warning"})};const n=dn(i),{limit:s,unadvised:o}=pn(i),l=null!=s?.dryTemperature&&r.temperature>s.dryTemperature,c=e=>{this.dryingPlan={...r,...e},this.host.requestUpdate()},d=(e,t,i)=>Math.min(i,Math.max(t,Math.round(e)));return{title:`Dry filament · ${i.label}`,equalFooter:!0,content:G`<div class="modal-content">
        ${i.drying?mt({message:`${i.label} is already drying.`,tone:"neutral"}):n.length?mt({title:"Drying cannot start",message:`Reported by the AMS: ${n.map(e=>vn[e]??"unknown reason").join("; ")}.`,tone:"warning"}):Z}
        <section class="group family-surface control-group">
          ${bt({label:"Temperature",secondary:`45–${a} °C for this unit`,control:vt({label:"Drying temperature",value:String(r.temperature),unit:"°C",canDecrease:r.temperature>Ea,canIncrease:r.temperature<a,onStep:e=>c({temperature:d(r.temperature+5*e,Ea,a)}),field:{value:r.temperature,min:Ea,max:a,step:1,onChange:e=>c({temperature:d(e,Ea,a)})}})})}
          ${bt({label:"Time",secondary:"Up to 24 hours",control:vt({label:"Drying time",value:String(r.hours),unit:"h",canDecrease:r.hours>1,canIncrease:r.hours<24,onStep:e=>c({hours:d(r.hours+e,1,24)})})})}
          ${bt({label:"Turn spools",secondary:"Dries more evenly. Spools must be free to turn.",control:ht({label:r.rotate?"On":"Off",ariaLabel:"Turn spools while drying",pressed:r.rotate,onClick:()=>c({rotate:!r.rotate})})})}
        </section>
        ${l?mt({title:"Hotter than advised",message:`${s.name} in tray ${s.slot} should be dried at ${s.dryTemperature} °C or less. It can soften and stick.`,tone:"warning"}):Z}
        ${o.length?G`<p class="hint">No drying advice for ${o.map(e=>`${e.name} in tray ${e.slot}`).join(", ")}, so this starts at the lowest temperature. Check the spool label before raising it.</p>`:s&&!l?G`<p class="hint">Starts from the loaded spools: ${s.name} in tray ${s.slot} sets the ${s.dryTemperature} °C limit.</p>`:Z}
      </div>`,footer:G`${dt({label:"Cancel",onClick:()=>this.leave()})}
        ${dt({label:"Start drying",icon:"mdi:hair-dryer-outline",emphasis:"primary",disabled:!hn(e,i)||this.commands.pending("drying"),onClick:()=>{const e=function(e,t){const i=cn(e);return!e.deviceId||null===i||t.temperature<Ea||t.temperature>i||t.hours<1||t.hours>24?null:Qa("drying.start",`Dry ${e.label}`,"start_filament_drying",{device_id:e.deviceId,temp:t.temperature,duration:t.hours,rotate_tray:t.rotate},{allowed:t=>{const i=mn(t,e);return!!i&&hn(t,i)},confirmed:t=>!!mn(t,e)?.drying,timeoutMs:6e4})}(i,r);e&&(this.leave(),this.commands.send(e))}})}`}}dryingFeedback(){return this.feedback("drying","filament")}skipView(e){const t=un(e),i=fn(e),r=t.filter(e=>!e.skipped),a=r.filter(e=>this.skipIds.has(e.id)),n=a.length>=r.length-1;return{title:"Skip objects",equalFooter:!0,content:G`<div class="modal-content">
        ${i?Z:mt({message:"Objects can be skipped while a print with several objects is running.",tone:"warning"})}
        <p class="hint">Choose the objects to leave unfinished. At least one must remain; to give up all of them, stop the print.</p>
        <ul class="skip-list">
          ${t.map(e=>{const t=e.skipped||this.skipIds.has(e.id);return G`<li><label class="skip-item">
              <input type="checkbox" .checked=${t}
                ?disabled=${!i||e.skipped||!t&&n}
                @change=${t=>{t.target.checked?this.skipIds.add(e.id):this.skipIds.delete(e.id),this.host.requestUpdate()}} />
              <span>${e.name}<small>${e.skipped?"Already skipped":`ID ${e.id}`}</small></span>
            </label></li>`})}
        </ul>
      </div>`,footer:G`${dt({label:"Cancel",onClick:()=>this.leave()})}
        ${dt({label:a.length>1?`Skip ${a.length} objects`:"Skip object",emphasis:"destructive",hasPopup:"dialog",disabled:!i||!a.length,onClick:()=>{const t=function(e,t){const i=un(e),r=i.filter(e=>t.includes(e.id)&&!e.skipped),a=i.filter(e=>!e.skipped&&!t.includes(e.id));if(!e.deviceId||!r.length||!a.length)return null;const n=e.task?.state,s=e.start?.state,o=i.filter(e=>e.skipped||r.includes(e)).map(e=>e.id);return Qa("job.skip",1===r.length?"Skip object":"Skip objects","skip_objects",{device_id:e.deviceId,objects:o.join(",")},{allowed:e=>{const t=un(e);return fn(e)&&e.task?.state===n&&e.start?.state===s&&r.every(e=>t.some(t=>t.id===e.id&&t.name===e.name))&&t.some(e=>!e.skipped&&!o.includes(e.id))},confirmed:e=>{const t=un(e);return r.every(e=>t.find(t=>t.id===e.id)?.skipped)},timeoutMs:45e3})}(e,a.map(e=>e.id));t&&this.confirm({title:a.length>1?`Skip ${a.length} objects?`:"Skip this object?",body:`${a.map(e=>e.name).join(", ")} will stay unfinished. This cannot be undone. ${r.length-a.length===1?"One object keeps printing.":r.length-a.length+" objects keep printing."}`,action:a.length>1?"Skip objects":"Skip object",destructive:!0,command:t,back:2})}})}`}}}const $n=3e5;function _n(e){return"overview"===e?120:160}function kn(e){return`power-${e}`}function Sn(e,t,i,r){const a={start:i,end:r,bucketMs:$n};return{chartPower:Ei(e,a),chartCurrent:Ei(t,a)}}function zn(e){return e.map(e=>null!==e.v&&e.v<0?{...e,v:0}:e)}function Cn(e){const t=e.map(e=>e.v).filter(e=>null!==e&&Number.isFinite(e));return t.length?Math.max(...t):null}function Mn(e,t,i){const r=zn(e.chartPower),a=zn(e.chartCurrent),n=Cn(r),s=Cn(a),o=[`Power and current for the last ${At(t,(e.chartEnd-e.chartStart)/36e5,{maximumFractionDigits:1})} hours.`,null===n?"Power unavailable.":`Highest plotted power ${At(t,n,{digits:0})} watts.`,null===s?"Current unavailable.":`Highest plotted current ${At(t,s,{maximumFractionDigits:2})} amps.`].join(" "),l={id:"power",label:"Power",points:r,curve:"step",intervalMs:$n,format:e=>function(e,t){return Math.abs(e)>=1e4?At(t,e/1e3,{maximumFractionDigits:1,unit:"kW"}):At(t,e,{digits:0,unit:"W"})}(e,t)},c={id:"current",label:"Current",points:a,curve:"step",intervalMs:$n,axis:"secondary",emphasis:"secondary",format:e=>At(t,e,{maximumFractionDigits:2,unit:"A"})},d=[...null!==n?[l]:[],...null!==s?[c]:[]];return{id:kn(i),label:"Power and current",description:o,series:d.length?d:[l,c],domain:{start:e.chartStart,end:e.chartEnd},height:_n(i),hass:t,axes:{primary:{includeZero:!0,minSpan:100,format:(e,i)=>function(e,t,i){return Math.max(Math.abs(t.min),Math.abs(t.max))>=1e4?At(i,e/1e3,{digits:mi(t.step/1e3),unit:"kW"}):At(i,e,{digits:mi(t.step),unit:"W"})}(e,i,t)},secondary:{includeZero:!0,minSpan:1,format:(e,i)=>At(t,e,{digits:mi(i.step),unit:"A"})}},nowMarker:!1,emptyMessage:"No recorded power data for this period."}}const An=[je,Ie,De,Oe,Ue,He,Dt,$t,ft,xt,cr,Zt,o`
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
    a.data-row:focus-visible,
    summary:focus-visible {
      outline: 3px solid var(--primary-color, var(--family-active));
      outline-offset: 3px;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
    }

    /* Header ------------------------------------------------------------- */
    .family-title-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px 8px;
      min-width: 0;
    }
    .family-title { margin: 0; }
    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
      flex: 0 0 6px;
    }

    /* Notices ------------------------------------------------------------ */
    .notices {
      display: grid;
      gap: 8px;
    }

    /* Overview ----------------------------------------------------------- */
    .overview-grid {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    @container (min-width: 560px) {
      .overview-grid {
        grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
        align-items: stretch;
      }
    }
    .hero-wrap {
      min-width: 0;
    }
    /* Not a stacking context: its tile faces (z-index 1) and glows share the root's one. */
    printer-accessory-controls {
      min-width: 0;
    }
    .hero {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 20px;
      height: 100%;
      border-radius: var(--tile-border-radius, 16px);
    }
    .hero-top {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 10px;
      align-items: start;
      min-width: 0;
    }
    .hero-copy {
      min-width: 0;
    }
    .eyebrow {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 11.5px;
      font-weight: 650;
      line-height: 1.3;
    }
    .hero-task {
      margin: 5px 0 0;
      font-size: 21px;
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 1.25;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .hero-task.muted {
      color: var(--secondary-text-color);
      font-weight: 600;
      font-size: 18px;
    }
    .hero-progress-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      margin-top: 12px;
    }
    .hero-percent {
      font-size: clamp(38px, 10cqw, 46px);
      line-height: 1;
      font-weight: 550;
      letter-spacing: -0.055em;
      font-variant-numeric: tabular-nums;
      color: color-mix(in srgb, var(--hero-accent, var(--family-active)) 65%, var(--primary-text-color));
    }
    .hero-percent small {
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 0;
      margin-left: 1px;
      color: var(--secondary-text-color);
    }
    .hero-eta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 11.5px;
      line-height: 1.35;
      text-align: right;
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }
    .hero-ready {
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 600;
    }
    .progress-meter {
      margin-top: 9px;
      --family-level-color: var(--hero-accent, var(--family-active));
    }
    .hero-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 12px;
      margin-top: 9px;
      color: var(--secondary-text-color);
      font-size: 11.5px;
      line-height: 1.45;
      font-variant-numeric: tabular-nums;
    }
    .hero-meta span {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .hero-art {
      position: relative;
      width: 84px;
      height: 84px;
      flex: 0 0 84px;
      border-radius: 14px;
      overflow: hidden;
      background: color-mix(
        in srgb,
        var(--primary-text-color) 5%,
        transparent
      );
      border: 1px solid
        color-mix(in srgb, var(--primary-text-color) 8%, transparent);
      display: grid;
      place-items: center;
      color: var(--secondary-text-color);
    }
    .hero-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.2s ease;
    }
    button.hero-art {
      padding: 0;
      cursor: pointer;
    }
    .hero-art-expand {
      position: absolute;
      right: 5px;
      bottom: 5px;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: #fff;
      background: rgba(5, 8, 12, 0.58);
      backdrop-filter: blur(4px);
    }
    .hero-art-expand ha-icon {
      width: 13px;
      height: 13px;
      --mdc-icon-size: 13px;
      opacity: 1;
    }
    @media (hover: hover) {
      button.hero-art:hover img {
        transform: scale(1.04);
      }
    }
    .hero-art > ha-icon {
      width: 28px;
      height: 28px;
      --mdc-icon-size: 28px;
      opacity: 0.65;
    }
    .cost-panel {
      margin-top: auto;
      padding-top: 14px;
    }
    .cost-button {
      display: grid;
      grid-template-columns: 34px minmax(0, 1fr) 18px;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 58px;
      padding: 10px;
      border-radius: 13px;
      background: color-mix(
        in srgb,
        var(--primary-text-color) 4%,
        transparent
      );
      text-align: start;
    }
    @media (hover: hover) {
    .cost-button:hover {
      background: color-mix(
        in srgb,
        var(--primary-text-color) 7%,
        transparent
      );
    }
    }
    .cost-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: var(--family-active);
      background: color-mix(
        in srgb,
        var(--family-active) 12%,
        transparent
      );
    }
    .cost-icon ha-icon {
      width: 19px;
      height: 19px;
      --mdc-icon-size: 19px;
    }
    .cost-copy {
      min-width: 0;
      display: grid;
      gap: 1px;
    }
    .cost-label {
      font-size: 12px;
      color: var(--family-muted-active);
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cost-value {
      font-size: 17px;
      font-weight: 650;
      letter-spacing: -0.02em;
      line-height: 1.25;
      font-variant-numeric: tabular-nums;
    }
    .cost-value.muted {
      font-size: 13px;
      font-weight: 600;
      color: var(--family-muted-active);
      letter-spacing: 0;
    }
    .cost-note {
      font-size: 12px;
      color: var(--family-muted-active);
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .cost-chevron {
      width: 18px;
      height: 18px;
      --mdc-icon-size: 18px;
      color: var(--secondary-text-color);
      opacity: 0.7;
    }

    /* Camera ------------------------------------------------------------- */
    /* The frame matches Camera Card's viewer; controls come from mediaControlStyles. */
    .camera-tile {
      position: relative;
      z-index: 1;
      padding: 8px;
      border-radius: var(--tile-border-radius, 16px);
      min-width: 0;
    }
    .camera-frame {
      position: relative;
      aspect-ratio: 16 / 9;
      width: 100%;
      overflow: hidden;
      border-radius: 12px;
      background: black;
      color: white;
    }
    .camera-frame:is(:fullscreen, :-webkit-full-screen, [data-media-fullscreen]) {
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      aspect-ratio: auto;
      border-radius: 0;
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

    /* Metrics ------------------------------------------------------------ */
    .metrics {
      --family-metric-columns: 2;
    }
    @container (min-width: 560px) {
      .metrics {
        --family-metric-columns: 4;
      }
    }
    /* Shared metric geometry, with one printer-specific target/hint row. */
    .metric { text-align: start; }
    .metric-sub {
      font-size: 12px;
      line-height: 1.35;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    /* Telemetry ---------------------------------------------------------- */
    .telemetry { --family-telemetry-columns: 2; }
    .telemetry-cell:nth-child(2n) { border-inline-end: 0; }
    @container (min-width: 560px) {
      .telemetry { --family-telemetry-columns: 4; }
      .telemetry-cell:nth-child(2) { border-inline-end: 1px solid var(--divider-color); }
    }

    /* Chart -------------------------------------------------------------- */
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
      justify-content: space-between;
      gap: 10px;
      width: 100%;
      min-height: 44px;
      padding: 2px 4px 4px;
      border-radius: 8px;
      background: transparent;
      text-align: start;
    }
    .chart-head:focus-visible {
      outline-offset: -3px;
    }
    .chart-head-copy {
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
    .chart-head ha-icon {
      color: var(--secondary-text-color);
      width: 20px;
      height: 20px;
      --mdc-icon-size: 20px;
      flex: 0 0 20px;
    }

    /* AMS ---------------------------------------------------------------- */
    .ams-section {
      display: grid;
      gap: 10px;
      min-width: 0;
    }
    .section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 2px 6px 0;
      min-width: 0;
    }
    .section-title h2,
    .section-title h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 650;
      letter-spacing: -0.02em;
      line-height: 1.3;
    }
    .section-chip {
      flex: 0 0 auto;
      white-space: nowrap;
    }
    .ams-grid {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    @container (min-width: 560px) {
      .ams-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: start;
      }
    }
    .ams-card {
      position: relative;
      z-index: 1;
      padding: 13px;
      border-radius: var(--tile-border-radius, 16px);
      min-width: 0;
    }
    .ams-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 5px 8px;
      min-width: 0;
    }
    .ams-name {
      font-size: 13px;
      font-weight: 650;
      line-height: 1.3;
    }
    .ams-env {
      margin-left: auto;
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 1.35;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .ams-drying {
      margin-top: 7px;
    }
    .trays {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      margin-top: 10px;
    }
    .tray {
      position: relative;
      display: grid;
      grid-template-columns: 26px minmax(0, 1fr);
      align-items: center;
      gap: 8px;
      min-height: 64px;
      padding: 8px;
      border-radius: 11px;
      border: 1px solid
        color-mix(in srgb, var(--primary-text-color) 6%, transparent);
      background: color-mix(
        in srgb,
        var(--primary-text-color) 2.5%,
        transparent
      );
      text-align: start;
      color: inherit;
      min-width: 0;
    }
    .tray.active {
      border-color: color-mix(
        in srgb,
        var(--family-active) 52%,
        transparent
      );
      background: color-mix(
        in srgb,
        var(--family-active) 7%,
        transparent
      );
    }
    .tray.empty {
      opacity: 0.55;
    }
    @media (hover: hover) {
    .tray:hover {
      --secondary-text-color: var(--family-muted-active);
      background: color-mix(
        in srgb,
        var(--primary-text-color) 6%,
        transparent
      );
    }
    }
    .tray-swatch {
      width: 26px;
      height: 26px;
      border-radius: 7px;
      border: 1px solid rgba(0, 0, 0, 0.18);
      box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
      flex: 0 0 26px;
      background-color: color-mix(
        in srgb,
        var(--primary-text-color) 12%,
        transparent
      );
    }
    .tray-swatch.none {
      background-image: repeating-linear-gradient(
        45deg,
        transparent 0 4px,
        rgba(127, 127, 127, 0.25) 4px 6px
      );
    }
    .tray-copy {
      display: grid;
      gap: 2px;
      min-width: 0;
    }
    .tray-name {
      font-size: 11.5px;
      font-weight: 600;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tray-meta {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      line-height: 1.35;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tray-meta .active-label {
      color: var(--family-active-text);
      font-weight: 650;
    }
    .tray-bar {
      grid-column: 1 / -1;
      height: 3px;
      margin-top: 1px;
      border-radius: 999px;
      overflow: hidden;
      background: color-mix(
        in srgb,
        var(--primary-text-color) 8%,
        transparent
      );
    }
    .tray-bar > span {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: color-mix(
        in srgb,
        var(--primary-text-color) 38%,
        transparent
      );
    }
    .external-card {
      padding: 13px;
    }
    .external-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 7px;
      margin-top: 10px;
    }

    /* AMS summary and page ---------------------------------------------- */
    .ams-summary {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    .ams-all {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      min-height: 44px;
      padding: 8px 6px 8px 10px;
      border-radius: 9px;
      background: transparent;
      color: var(--family-accent-text);
      font-size: 11.5px;
      font-weight: 600;
    }
    .ams-all ha-icon {
      width: 18px;
      height: 18px;
      --mdc-icon-size: 18px;
    }
    .ams-summary-grid {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    @container (min-width: 560px) {
      .ams-summary-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    .ams-summary-tile {
      position: relative;
      z-index: 1;
      display: grid;
      gap: 7px;
      min-height: 92px;
      padding: 12px;
      border: 0;
      border-radius: var(--tile-border-radius, 14px);
      text-align: start;
      color: inherit;
      cursor: pointer;
    }
    @media (hover: hover) {
      .ams-summary-tile:hover {
        --secondary-text-color: var(--family-muted-active);
        background: color-mix(
          in srgb,
          var(--primary-text-color) 5%,
          var(--family-tile)
        );
      }
    }
    .ams-summary-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 5px 8px;
      min-width: 0;
    }
    .ams-summary-head .ams-name {
      font-size: 12.5px;
    }
    .ams-summary-tray {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .ams-summary-tray .tray-swatch {
      width: 24px;
      height: 24px;
      flex: 0 0 24px;
      border-radius: 7px;
    }
    .ams-summary-copy {
      display: grid;
      gap: 1px;
      min-width: 0;
    }
    .ams-summary-copy strong {
      font-size: 11.5px;
      font-weight: 600;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ams-summary-copy small {
      color: var(--secondary-text-color);
      font-size: 11px;
      line-height: 1.35;
      font-variant-numeric: tabular-nums;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ams-summary-dots {
      display: flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }
    .ams-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      border: 1px solid rgba(0, 0, 0, 0.2);
      background-color: color-mix(
        in srgb,
        var(--primary-text-color) 12%,
        transparent
      );
      flex: 0 0 10px;
    }
    .ams-dot.none {
      background-image: repeating-linear-gradient(
        45deg,
        transparent 0 2px,
        rgba(127, 127, 127, 0.3) 2px 4px
      );
    }
    .ams-dot.active {
      outline: 2px solid var(--family-active);
      outline-offset: 1px;
    }
    .ams-dot.empty {
      opacity: 0.35;
    }
    .ams-summary-loaded {
      margin-left: auto;
      color: var(--secondary-text-color);
      font-size: 11px;
      line-height: 1.3;
      white-space: nowrap;
    }
    .ams-page {
      display: grid;
      gap: 10px;
      min-width: 0;
    }

    /* Image preview ------------------------------------------------------ */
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

    /* Dialog ------------------------------------------------------------- */
    .family-dialog-body {
      container-type: inline-size;
    }
    .modal-content {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .dialog-intro {
      display: grid;
      justify-items: start;
      gap: 6px;
      padding: 0 4px;
    }
    .dialog-intro p {
      margin: 0;
      font-size: 12px;
      line-height: 1.6;
      color: var(--secondary-text-color);
    }
    .group {
      padding: 16px;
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
    a.data-row {
      box-sizing: border-box;
      text-decoration: none;
    }
    .data-row span {
      color: var(--secondary-text-color);
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .data-row b {
      text-align: right;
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
    .hint {
      margin: 0;
      padding: 0 6px;
      font-size: 11.5px;
      line-height: 1.6;
      color: var(--secondary-text-color);
    }
    /* Printer control ---------------------------------------------------- */
    .job-controls,
    .choice {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .job-controls > * { flex: 1 1 120px; }
    .feedback { display: grid; gap: 8px; }
    .feedback .family-notice { margin: 0; }
    .control-group { display: grid; gap: 14px; }
    .control-group h3 { margin: 0; }
    .control-block { display: grid; gap: 8px; min-width: 0; }
    .control-label { font-size: 14px; font-weight: 600; line-height: 1.35; }
    .control-hint {
      margin: 0;
      color: var(--secondary-text-color);
      font-size: 12px;
      line-height: 1.5;
    }
    .reading { white-space: nowrap; }
    .confirm-copy { display: grid; gap: 12px; }
    .confirm-copy p { margin: 0; font-size: 14px; line-height: 1.5; }
    .confirm-copy .family-notice { margin: 0; }
    .jog {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 16px 32px;
    }
    .jog-pad {
      display: grid;
      grid-template-areas: ". back ." "left home right" ". front .";
      grid-template-columns: repeat(3, 48px);
      gap: 6px;
    }
    .jog-z {
      display: grid;
      grid-template-areas: "up" "." "down";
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
    .jog-button[aria-disabled="true"], .jog-button:disabled { cursor: default; opacity: 0.45; }
    .target-row .family-control-end { justify-content: flex-end; }
    .jog-button:focus-visible,
    .form-field select:focus-visible,
    .form-field input:focus-visible,
    .skip-item input:focus-visible {
      outline: 3px solid var(--primary-color);
      outline-offset: 2px;
    }
    .ams-details {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 8px;
    }
    .ams-facts { color: var(--secondary-text-color); font-size: 12px; line-height: 1.5; }
    .spool-head {
      display: grid;
      grid-template-columns: 26px minmax(0, 1fr) auto;
      align-items: center;
      gap: 12px;
      padding: 0 4px;
    }
    .spool-head strong { font-size: 15px; font-weight: 650; overflow-wrap: anywhere; }
    .spool-head small { color: var(--secondary-text-color); font-size: 12px; }
    .spool-details { justify-self: start; }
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
    .skip-list { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
    .skip-item {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 48px;
      padding: 4px 8px;
      cursor: pointer;
    }
    .skip-item:has(input:disabled) { cursor: default; }
    .skip-item input { flex: none; width: 22px; height: 22px; margin: 0; accent-color: var(--primary-color); }
    .skip-item span { display: grid; min-width: 0; font-size: 14px; overflow-wrap: anywhere; }
    .skip-item small { color: var(--secondary-text-color); font-size: 12px; }

    .hint strong {
      color: var(--primary-text-color);
      font-weight: 600;
    }
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    /* History totals reuse the shared metric tile with one extra note line. */
    .stat {
      grid-template-rows: auto 1fr auto;
      align-items: end;
      --family-metric-height: 82px;
    }
    /* The shared label sits in row 2 of .family-metric-top; these tiles have
       no top row, so pin it first to keep label, value, note order. */
    .stat .family-metric-label {
      grid-row: 1;
      align-self: start;
      color: var(--secondary-text-color);
    }
    .stat-sub {
      font-size: 11px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }
    .history-list {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    .print-record {
      border-radius: var(--tile-border-radius, 12px);
      border: 1px solid
        color-mix(in srgb, var(--primary-text-color) 7%, transparent);
      background: color-mix(
        in srgb,
        var(--primary-text-color) 2.5%,
        transparent
      );
      overflow: hidden;
    }
    .print-record[data-tone="accent"] {
      --record-tone: var(--family-active);
    }
    .print-record[data-tone="success"] {
      --record-tone: var(--family-success);
    }
    .print-record[data-tone="warning"] {
      --record-tone: var(--family-warning);
    }
    .print-record[data-tone="error"] {
      --record-tone: var(--family-error);
    }
    .print-record summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 60px;
      padding: 10px 12px;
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
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12.5px;
      font-weight: 650;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .record-copy strong .status-dot {
      width: 6px;
      height: 6px;
      flex: 0 0 6px;
      background: var(--record-tone, var(--secondary-text-color));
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
      text-align: right;
      flex: 0 0 auto;
    }
    .record-value strong {
      font-size: 14px;
      font-weight: 650;
      line-height: 1.3;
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
    .record-details .error {
      color: var(--family-error-text);
    }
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
      justify-content: space-between;
      gap: 8px;
      min-height: 52px;
      padding: 0 16px;
      list-style: none;
      cursor: pointer;
    }
    .group.collapsible > summary::-webkit-details-marker {
      display: none;
    }
    .group.collapsible > summary h3 {
      margin: 0;
    }
    .group.collapsible > summary ha-icon {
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
    .group.collapsible[open] > summary ha-icon {
      transform: rotate(180deg);
    }
    .group.collapsible > .rows {
      padding: 0 16px 12px;
    }

    /* Setup / error ------------------------------------------------------ */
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

    /* Responsive --------------------------------------------------------- */
    @container (max-width: 420px) {
      .hero {
        padding: 16px;
      }
      .hero-art {
        width: 68px;
        height: 68px;
        flex-basis: 68px;
      }
      .cost-label {
        white-space: normal;
      }
    }
    @container (max-width: 340px) {
      .hero-art {
        width: 56px;
        height: 56px;
        flex-basis: 56px;
      }
      .hero-task {
        font-size: 19px;
      }
      .hero-percent {
        font-size: 38px;
      }
      .trays,
      .external-grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .tray {
        min-height: 58px;
      }
      .data-row b {
        max-width: 55%;
      }
      .stat-grid {
        grid-template-columns: minmax(0, 1fr);
      }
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
  `],En="bambu-printer-card",Tn=864e5,Ln=12e4,Pn=["control","confirm","tray","drying","skip","filament"];function Fn(e){if("string"!=typeof e||!e.trim())return null;const t=Date.parse(e);return Number.isFinite(t)?t:null}let Rn=class extends de{constructor(){super(...arguments),this.page="overview",this.printer=null,this.overview=null,this.overviewLoading=!1,this.overviewError="",this.history=null,this.historyLoading=!1,this.historyError="",this.live=null,this.liveStart=null,this.liveReady=!1,this.cameraReady=!1,this.cameraLive=!0,this.cameraFullscreen=!1,this.cameraLoadError=!1,this.cameraExpanding=!1,this.imageFailed=!1,this.cameraZoom=new Ft(this,{enabled:()=>this.cameraFullscreen}),this.cameraFallback=new Gt(this,{onChange:e=>{this.cameraFullscreen=e,this.cameraZoom.reset()}}),this.flow=new tt(this,{guard:()=>this.panels.guard(),onClose:()=>this.panels.closed()}),this.panels=new wn(this,this.flow,{hass:()=>this.hass,printer:()=>this.printer,format:()=>this.formatContext,open:(e,t)=>this.openDialog(e,t??this.focusedElement),moreInfo:e=>this.moreInfo(e)}),this.charts=new er(this),this.cameraExpansion=0,this.cameraNativeFullscreen=!1,this.overviewRequested=!1,this.overviewGeneration=0,this.liveGeneration=0,this.historyGeneration=0,this.lastStatus=null,this.lastCoverUrl="",this.cameraLoadStarted=!1,this.cameraLoadKey="",this.cameraGeneration=0,this.lastHistoryLoad=0,this.onVisibility=()=>{!document.hidden&&this.isConnected&&(Ar(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))},this.retryCamera=()=>{this.cameraLoadStarted=!1,this.ensureCameraElements()},this.onFullscreenChange=()=>{const e=this.shadowRoot?.querySelector(".camera-frame"),t=It(document);t.isFullscreen||(this.cameraNativeFullscreen=!1);const i=this.cameraFallback.active||this.cameraNativeFullscreen||!!e&&Nt(t,e);i!==this.cameraFullscreen&&this.cameraZoom.reset(),this.cameraFullscreen=i}}setConfig(e){const t=Ca(e),i=JSON.stringify(this.config);this.config=t,i!==JSON.stringify(t)&&(this.flow.forceClose(!1),this.panels.reset(),this.closeCamera(),this.overviewGeneration++,this.liveGeneration++,this.historyGeneration++,this.overviewRequested=!1,this.overview=null,this.overviewError="",this.overviewLoading=!1,this.history=null,this.historyError="",this.historyLoading=!1,this.live=null,this.liveStart=null,this.liveReady=!1,this.printer=null,this.lastStatus=null,this.lastCoverUrl="",this.imageFailed=!1,this.cameraGeneration++,this.cameraLoadStarted=!1,this.cameraReady=!1,this.cameraLoadError=!1,this.cameraExpanding=!1,this.cameraExpansion++,this.cameraZoom.reset(),this.cameraLive=!0,this.page="overview",this.clearFinishTimer(),this.hass&&this.isConnected&&this.handleHass(),this.requestUpdate())}getCardSize(){return"overview"===this.page?14:8}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}static async getConfigElement(){return await Promise.resolve().then(function(){return In}),document.createElement("bambu-printer-card-editor")}static getStubConfig(){return{type:`custom:${En}`,printer_entity:"",history_days:7,show_camera:!0}}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this.onVisibility),document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange),this.startRefreshTimer(),this.handleHass()}firstUpdated(){this.ensureCameraElements()}disconnectedCallback(){document.removeEventListener("visibilitychange",this.onVisibility),document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),this.closeCamera(),this.cameraExpansion++,this.cameraExpanding=!1,this.cameraZoom.reset(),this.cameraFullscreen=!1,this.stopRefreshTimer(),this.clearFinishTimer(),this.overviewGeneration++,this.liveGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.overviewRequested=!1,this.live=null,this.liveStart=null,this.liveReady=!1,this.cameraGeneration++,this.cameraLoadStarted=!1,super.disconnectedCallback()}updated(e){this.isConnected&&((e.has("hass")||e.has("config"))&&this.handleHass(),"history"!==this.flow.current||this.history||this.historyLoading||this.historyError||this.loadHistory())}get formatContext(){return function(e,t,i){const r=e?.locale?.time_zone;return{locale:e?.locale?.language||e?.language,numberFormat:e?.locale?.number_format,timeFormat:e?.locale?.time_format,timeZone:"local"===r?void 0:r&&"server"!==r?r:"string"==typeof e?.config?.time_zone?e.config.time_zone:void 0,currency:t?.currency||i}}(this.hass,this.config,zr(this.printer?.price,this.config?.currency))}get currencyCode(){return this.config?.currency||zr(this.printer?.price,this.config?.currency)}get priceUnit(){const e=function(e){switch(e){case"EUR":return"€";case"USD":return"$";case"GBP":return"£";case"SEK":case"NOK":case"DKK":return"kr";case"PLN":return"zł";default:return e||""}}(this.currencyCode);return e?`${e}/kWh`:"/kWh"}cost(e){return`≈ ${da(e,this.formatContext)}`}get status(){return Tr(this.printer)}get showControls(){return!1!==this.config?.show_controls}get focusedElement(){const e=this.shadowRoot?.activeElement;return e instanceof HTMLElement?e:void 0}handleHass(){if(!this.isConnected||!this.hass||!this.config)return;if(!this.config.printer_entity)return void(this.printer=null);const e=qr(this.hass.states,this.config,this.hass);if(e?.camera?.entity_id!==this.printer?.camera?.entity_id&&(this.closeCamera(),this.cameraGeneration++,this.cameraLoadStarted=!1,this.cameraReady=!1),!e)return this.printer&&(this.overviewGeneration++,this.historyGeneration++,this.liveGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.overviewRequested=!1,this.overview=null,this.history=null,this.live=null,this.liveStart=null,this.liveReady=!1),void(this.printer=null);this.printer=e,this.panels.settle(),this.resetImageFailure(e),this.ensureCameraElements(),this.overviewRequested||(this.overviewRequested=!0,this.loadOverview()),this.handleLive(e)}resetImageFailure(e){const t=this.coverUrl(e);t&&t!==this.lastCoverUrl&&(this.lastCoverUrl=t,this.imageFailed&&(this.imageFailed=!1))}coverUrl(e=this.printer){const t=e?.coverImage?.attributes?.entity_picture;return"string"==typeof t?t:""}sensorStart(e){const t=Fn(e.start?.state),i=Date.now();return null!==t&&t<=i+6e4&&t>i-2592e6?t:null}printStart(e){const t=this.sensorStart(e);if(null!==t)return t;const i=this.overview?.sessions.find(e=>e.open);return i?.start??null}handleLive(e){const t=Tr(e),i=null!==this.lastStatus&&Ar(this.lastStatus);if(this.lastStatus=t,Ar(t)){const t=this.printStart(e)??(null!==this.liveStart?this.liveStart:Date.now());(null===this.liveStart||Math.abs(this.liveStart-t)>9e4)&&this.startLive(t);const i=_r(e.power),r=kr(e.price),a=Date.now();return void(this.live&&!this.live.lastAt?this.live={...this.live,lastAt:a,lastPower:i,lastPrice:r}:this.live&&this.live.lastAt>0&&(a-this.live.lastAt>=5e3||i!==this.live.lastPower||r!==this.live.lastPrice)&&this.advanceLive(a,e))}null!==this.liveStart?(this.liveGeneration++,this.liveStart=null,this.live=null,this.liveReady=!1,this.scheduleOverviewRefresh(2500)):!i||"finished"!==t&&"failed"!==t&&"idle"!==t||this.scheduleOverviewRefresh(2500)}startLive(e){this.liveGeneration++,this.liveStart=e,this.liveReady=!1,this.live={energy:0,cost:0,unpricedEnergy:0,lastAt:Date.now(),lastPower:_r(this.printer?.power),lastPrice:kr(this.printer?.price),gaps:!1};const t=this.overview?.sessions.find(t=>t.open&&Math.abs(t.start-e)<=9e4);t&&this.overview&&this.overview.chartStart<=e+3e5&&this.overview.chartEnd>=e?this.seedFromHistory(t,this.overview):this.overviewLoading||this.seedLive(e)}advanceLive(e,t){if(!this.live||e<this.live.lastAt)return;const i=_r(t.power),r=Fn(t.power?.last_updated)??Fn(t.power?.last_changed),a=null!==i&&i>2&&null!==r&&e-r>pr?null:i,n=kr(t.price),s=this.live.lastAt;if(e-s>Ln)return void(this.live=oa(this.live,e,a,n,Ln));const o=[],l=i=>{const r=Fn(i?.last_changed)??Fn(i?.last_updated),a=Fn(i?.last_updated);return i===t.power&&null===this.live?.lastPower&&(null===r||r<s)&&null!==a&&a>s?Math.min(e,a):null===r?e:Math.max(s,Math.min(e,r))};a!==this.live.lastPower&&o.push({t:l(t.power),kind:"power",value:a}),n!==this.live.lastPrice&&o.push({t:l(t.price),kind:"price",value:n});for(const e of o.sort((e,t)=>e.t-t.t))this.live=oa(this.live,e.t,"power"===e.kind?e.value:this.live.lastPower,"price"===e.kind?e.value:this.live.lastPrice,Ln);this.live=oa(this.live,e,a,n,Ln)}installLiveSeed(e,t,i,r){const a=(e,i=!1)=>{let r;for(const i of e){if(i.t>t)break;r=i}return i&&null!=r?.v&&r.v>2&&t-r.t>pr?null:r?.v??null};if(this.live={energy:e.energy,cost:e.cost,unpricedEnergy:e.unpricedEnergy,lastAt:t,lastPower:a(i,!0),lastPrice:a(r),gaps:e.gaps},this.printer){const e=_r(this.printer.power)!==this.live.lastPower||kr(this.printer.price)!==this.live.lastPrice,i=[this.printer.power,this.printer.price].some(e=>(Fn(e?.last_changed)??Fn(e?.last_updated)??t)>t);this.advanceLive(Date.now(),this.printer),(e||i)&&this.live&&(this.live={...this.live,gaps:!0})}this.liveReady=!0}seedFromHistory(e,t){const i=sa(e,t.powerSeries,t.energySeries,t.priceSeries);this.installLiveSeed(i,t.chartEnd,t.powerSeries,t.priceSeries)}async seedLive(e){if(!this.hass||!this.config||!this.printer)return;const t=++this.liveGeneration,i=this.printer.power?.entity_id,r=this.printer.price?.entity_id,a=this.printer.energy?.entity_id,n=[i,r,a].filter(e=>!!e);if(!n.length)return this.liveReady=!0,void(this.live&&(this.live={...this.live,gaps:!0}));const s=Date.now(),o=e-3e5;try{const l=await this.hass.callApi("GET",Jr(n,o,s));if(t!==this.liveGeneration||this.liveStart!==e||!Ar(this.status))return;const c=ea(l,n),d=i?ia(c.get(i),e=>br(e,vr(this.printer?.power))):[],h=r?ia(c.get(r),e=>wr(e,vr(this.printer?.price))):[],p=sa({start:e,end:s},d,a?ia(c.get(a),e=>xr(e,vr(this.printer?.energy))):[],h);this.installLiveSeed(p,s,d,h)}catch{if(t!==this.liveGeneration)return;this.liveReady=!0,this.live&&(this.live={...this.live,gaps:!0})}}scheduleOverviewRefresh(e){this.clearFinishTimer(),this.overviewGeneration++,this.historyGeneration++,this.overviewLoading=!1,this.historyLoading=!1,this.lastHistoryLoad=0,this.finishTimer=setTimeout(()=>{this.finishTimer=void 0,this.isConnected&&(this.loadOverview(!0),"history"===this.flow.current&&this.loadHistory(!0))},e)}clearFinishTimer(){void 0!==this.finishTimer&&(clearTimeout(this.finishTimer),this.finishTimer=void 0)}startRefreshTimer(){void 0===this.refreshTimer&&(this.refreshTimer=setInterval(()=>this.onTick(),3e5))}stopRefreshTimer(){void 0!==this.refreshTimer&&(clearInterval(this.refreshTimer),this.refreshTimer=void 0)}onTick(){this.isConnected&&!document.hidden&&(Ar(this.status)&&null!==this.liveStart?this.seedLive(this.liveStart):this.overview&&Date.now()-this.overview.loadedAt>6e5&&!this.overviewLoading&&this.loadOverview(!0))}historyIds(){const e=this.printer;if(!e||!this.config)return{ids:[],status:""};return{ids:[[e.printer.entity_id,"status"],[e.task?.entity_id,"task"],[e.power?.entity_id,"power"],[e.current?.entity_id,"current"],[e.price?.entity_id,"price"],[e.energy?.entity_id,"energy"]].map(([e])=>e).filter(e=>"string"==typeof e&&!!e),status:e.printer.entity_id,task:e.task?.entity_id}}seriesFromHistory(e,t){const i=this.printer,r=vr(i?.power),a=vr(i?.current),n=vr(i?.price),s=vr(i?.energy);return{statusPoints:ta(e.get(t.status)),taskPoints:t.task?ta(e.get(t.task)):[],powerSeries:i?.power?ia(e.get(i.power.entity_id),e=>br(e,r)):[],currentSeries:i?.current?ia(e.get(i.current.entity_id),e=>$r(e,a)):[],priceSeries:i?.price?ia(e.get(i.price.entity_id),e=>wr(e,n)):[],energySeries:i?.energy?ia(e.get(i.energy.entity_id),e=>xr(e,s)):[]}}sessionsFor(e,t,i,r){const a=function(e,t,i,r){if(!e.length)return[];const a=[];let n;const s=(e,t,i=!1)=>{n&&(n.end=Math.max(n.start,e),n.status=t,n.open=!1,n.partialEnd=i,(n.end-n.start>=6e4||"failed"===t)&&a.push(n),n=void 0)};for(let t=0;t<e.length;t++){const a=e[t],o=Mr(a.state);if(n)if("printing"!==o&&"preparing"!==o&&"paused"!==o)if("finished"!==o&&"failed"!==o&&"idle"!==o){if("offline"===o||"unavailable"===o||"unknown"===o){const i=e[t+1],r=i?Mr(i.state):null;if(i&&i.t-a.t<=12e4&&r&&("printing"===r||"preparing"===r||"paused"===r||"finished"===r||"failed"===r))continue;s(a.t,o,!0);continue}}else s(a.t,o);else n.status=o;else"printing"!==o&&"preparing"!==o||(n={start:a.t,end:i,status:o,open:!0,partialStart:a.t<=r+1e3,partialEnd:!1})}n&&(n.end=Math.max(n.start,i),n.open=!0,a.push(n),n=void 0);for(const e of a)e.task=ra(t,e.start);return a}(e,t,r,i),n=this.status;if(!Ar(n))return a;const s=null!==this.printer?this.sensorStart(this.printer):null,o=a.find(e=>e.open);if(o)null!==s&&s<o.start-9e4&&(o.start=s,o.partialStart=!1);else{const e=s??this.liveStart??r-36e5,t=this.printer?.task?String(this.printer.task.state):void 0;a.push(function(e,t,i,r){return{start:e,end:Math.max(e,t),status:i,task:r,open:Ar(i),partialStart:!0,partialEnd:!1}}(e,r,n,t))}return a}quotesFor(e){const t=new Map;if(!this.printer)return t;const i=this.overview;if(!i)return t;for(const r of e)t.set(r.start,sa(r,i.powerSeries,i.energySeries,i.priceSeries));return t}async loadOverview(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.overviewLoading)return;if(!e&&this.overview&&Date.now()-this.overview.loadedAt<6e4)return;const t=++this.overviewGeneration,{ids:i,status:r,task:a}=this.historyIds();if(!i.length)return;this.overviewLoading=!0,this.overviewError="";const n=Date.now(),s=n-Tn;try{const e=await this.hass.callApi("GET",Jr(i,s,n));if(t!==this.overviewGeneration)return;const o=ea(e,i),l=this.seriesFromHistory(o,{status:r,task:a}),c=l.statusPoints.length?l.statusPoints:[{t:n,state:Tr(this.printer)}],d=l.taskPoints.length?l.taskPoints:this.printer.task?[{t:n,state:this.printer.task.state}]:[],h=this.sessionsFor(c,d,s,n),p={loadedAt:Date.now(),chartStart:s,chartEnd:n,...Sn(l.powerSeries,l.currentSeries,s,n),sessions:h,quotes:new Map,powerSeries:l.powerSeries,priceSeries:l.priceSeries,energySeries:l.energySeries};for(const e of h)p.quotes.set(e.start,sa(e,p.powerSeries,p.energySeries,p.priceSeries));this.overview=p,this.charts.select(kn("overview"),void 0),this.syncLiveFromOverview()}catch(e){if(t!==this.overviewGeneration)return;this.overviewError=e instanceof Error?e.message:"Home Assistant history is unavailable.",Ar(this.status)&&null!==this.liveStart&&this.seedLive(this.liveStart)}finally{t===this.overviewGeneration&&(this.overviewLoading=!1)}}syncLiveFromOverview(){if(this.overview&&this.printer){if(Ar(this.status)&&null!==this.liveStart){const e=this.overview.sessions.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);return void(!(e&&this.overview.chartStart<=this.liveStart+3e5)||this.liveReady&&this.live?.energy?this.liveReady||this.seedLive(this.liveStart):this.seedFromHistory(e,this.overview))}null!==this.liveStart&&(this.liveStart=null,this.live=null,this.liveReady=!1)}}async loadHistory(e=!1){if(!this.hass||!this.config||!this.printer)return;if(this.historyLoading)return;if(!e&&this.history&&Date.now()-this.lastHistoryLoad<6e4)return;const t=++this.historyGeneration,{ids:i,status:r,task:a}=this.historyIds();if(!i.length)return void(this.historyError="No recorder entities are configured for this card.");this.historyLoading=!0,this.historyError="";const n=Ma(this.config.history_days),s=Date.now(),o=s-864e5*n;try{const e=await this.hass.callApi("GET",Jr(i,o,s));if(t!==this.historyGeneration)return;const l=ea(e,i),c=this.seriesFromHistory(l,{status:r,task:a}),d=c.statusPoints.length?c.statusPoints:[{t:s,state:Tr(this.printer)}],h=c.taskPoints.length?c.taskPoints:this.printer.task?[{t:s,state:this.printer.task.state}]:[],p=this.sessionsFor(d,h,o,s),m=new Map;let u=0,f=0,g=0;for(const e of p){const t=sa(e,c.powerSeries,c.energySeries,c.priceSeries);m.set(e.start,t);const i=e.open&&this.live&&this.liveStart===e.start?this.live:null,r=i?la(i).cost:t.cost,a=i?la(i).energy:t.energy;u+=r,f+=a,t.pricedEnergy>0&&g++}const y={loadedAt:Date.now(),chartStart:Math.max(o,s-Tn),chartEnd:s,...Sn(c.powerSeries,c.currentSeries,Math.max(o,s-Tn),s),sessions:p,quotes:m,powerSeries:c.powerSeries,priceSeries:c.priceSeries,energySeries:c.energySeries,days:n,totalCost:u,totalEnergy:f,pricedSessions:g};if(this.history=y,this.charts.select(kn("history"),void 0),this.lastHistoryLoad=Date.now(),Ar(this.status)&&null!==this.liveStart&&!this.liveReady){const e=p.find(e=>e.open&&Math.abs(e.start-this.liveStart)<=9e4);e&&this.seedFromHistory(e,y)}}catch(e){if(t!==this.historyGeneration)return;this.historyError=e instanceof Error?e.message:"Home Assistant history is unavailable."}finally{t===this.historyGeneration&&(this.historyLoading=!1)}}latestSession(){const e=this.overview?.sessions;if(!e?.length)return null;const t=[...e].sort((e,t)=>e.start-t.start);return t[t.length-1]??null}lastCompletedSession(){const e=this.overview?.sessions;if(!e?.length)return null;const t=[...e].filter(e=>!e.open).sort((e,t)=>e.start-t.start);return t[t.length-1]??null}quoteFor(e){if(!e)return null;if(e.open&&this.live&&null!==this.liveStart&&Math.abs(this.liveStart-e.start)<=9e4)return la(this.live);const t=[this.overview,this.history].filter(t=>!!t&&t.quotes.has(e.start)).sort((e,t)=>t.chartEnd-e.chartEnd||t.loadedAt-e.loadedAt);return t[0]?.quotes.get(e.start)??null}currentQuote(){return Ar(this.status)?this.liveReady&&this.live?la(this.live):null:this.quoteFor(this.lastCompletedSession())}currentSession(){return Ar(this.status)?this.overview?.sessions.find(e=>e.open&&null!==this.liveStart&&Math.abs(e.start-this.liveStart)<=9e4)??this.latestSession():this.lastCompletedSession()}get cameraUsesWebRtc(){const e=this.printer?.camera?.attributes?.frontend_stream_type;return"string"==typeof e&&"web_rtc"===e.toLowerCase()}async ensureCameraElements(){if(!this.config?.show_camera||!this.printer?.camera)return;const e=this.printer.camera.entity_id,t=this.cameraUsesWebRtc?"ha-web-rtc-player":"ha-camera-stream",i=`${e}:${t}`;if(this.cameraLoadStarted&&this.cameraLoadKey===i)return;this.cameraLoadKey!==i&&this.cameraZoom.reset(),this.cameraLoadKey=i,this.cameraLoadStarted=!0,this.cameraReady=!1;const r=++this.cameraGeneration;this.cameraLoadError=!1;try{await function(e,t,i={}){if("undefined"==typeof window||"undefined"==typeof customElements)return Promise.reject(new Error("Home Assistant camera elements require a browser."));const r=customElements;if(r.get(t))return Promise.resolve();let a=Rt.get(r);a||(a=new Map,Rt.set(r,a));const n=a.get(t);if(n)return n;const s=i.timeoutMs,o="number"==typeof s&&Number.isFinite(s)&&s>0?Math.min(6e4,s):1e4;let l;const c=(async()=>{const i=window.loadCardHelpers;if(!i)throw new Error("Home Assistant camera helpers are not available yet.");const a=await i();await a.createCardElement({type:"picture-entity",entity:e,camera_view:"live"}),await r.whenDefined(t)})(),d=Promise.race([c,new Promise((e,t)=>{l=setTimeout(()=>t(new Error("Home Assistant camera elements did not load in time.")),o)})]).finally(()=>{void 0!==l&&clearTimeout(l),a?.get(t)===d&&a.delete(t)});return a.set(t,d),d}(e,t),r===this.cameraGeneration&&this.isConnected&&(this.cameraReady=!0)}catch{r===this.cameraGeneration&&this.isConnected&&(this.cameraLoadError=!0)}}closeCamera(){this.cameraExpansion++,this.cameraExpanding=!1,this.cameraFallback.close(!1),this.cameraZoom.reset();const e=this.shadowRoot?.querySelector(".camera-frame"),t=It(document);(e&&Nt(t,e)||this.cameraNativeFullscreen&&t.isFullscreen)&&t.exit().catch(()=>{}),this.cameraNativeFullscreen=!1}async expandCamera(e){if(this.cameraExpanding)return;if(this.cameraFallback.active)return void this.cameraFallback.close();const t=this.flow.generation,i=++this.cameraExpansion,r=this.shadowRoot?.querySelector(".camera-frame");if(!r)return;this.cameraExpanding=!0;const a=It(document);if(this.cameraFullscreen&&a.isFullscreen)return await a.exit().catch(()=>{}),i===this.cameraExpansion&&(this.cameraExpanding=!1),void this.onFullscreenChange();const n=a.isFullscreen,s=await async function(e,t){if(!e.isEnabled)return!1;try{return e.isFullscreen?!!Nt(e,t)&&(await e.exit(),jt(()=>!e.isFullscreen)):(await e.request(t),jt(()=>Nt(e,t)))}catch{return!1}}(a,r);i===this.cameraExpansion&&(this.cameraExpanding=!1),this.isConnected&&i===this.cameraExpansion&&t===this.flow.generation?(!n&&a.isFullscreen&&(this.cameraNativeFullscreen=!0),this.onFullscreenChange(),s||a.isFullscreen||this.flow.active||this.cameraFallback.open(r,e)):Nt(a,r)&&await a.exit().catch(()=>{})}openDialog(e,t){this.flow.current!==e&&(this.flow.active?this.flow.push(e):this.flow.open(e,t),"history"===e&&this.loadHistory())}moreInfo(e){e&&this.hass?.states[e]&&(this.flow.active?this.flow.handoff(()=>gt(this,e)):gt(this,e))}renderDialog(){const e=this.flow.current;if(!e)return Z;if((e=>Pn.includes(e))(e)){const t=this.panels.view(e);return it(this.flow,{title:t.title,content:t.content,footer:t.footer,footerLayout:t.equalFooter?"equal":void 0,ariaDescribedBy:t.describedBy,wide:t.wide})}const t="history"===e;return it(this.flow,{title:{ams:"AMS",history:"Print history",details:"Printer details",preview:"Print preview"}[e],content:this.printer?"ams"===e?this.renderAmsPage():"history"===e?this.renderHistory():"details"===e?this.renderDetails():this.renderPreview():mt({message:"Printer data is unavailable. It will return when the entity reconnects.",tone:"warning"}),footer:t?this.renderHistoryFooter():void 0,wide:!0,long:t})}renderHistoryFooter(){const e=this.history?`Updated ${xa(this.history.loadedAt)}`:this.historyLoading?"Reading recorder history…":"Recorder history";return G`<div class="dialog-footer">
      <small>${e}</small>
      ${dt({label:this.historyLoading?"Refreshing…":"Refresh",icon:"mdi:refresh",onClick:()=>{this.loadHistory(!0)},pending:this.historyLoading,pendingLabel:"Refreshing…"})}
    </div>`}render(){return this.config?G`
      <ha-card>
        <div class="outer">
          <div class="root family-tile-group">
            ${this.renderHeader()} ${this.renderNotices()}
            ${this.renderBody()}
          </div>
        </div>
      </ha-card>
      ${this.renderDialog()}
    `:Z}renderNav(){if(!this.printer)return Z;const e=[{page:"control",label:"Control",icon:"mdi:tune-variant"},{page:"ams",label:"AMS",icon:"mdi:palette-swatch-outline"},{page:"history",label:"History",icon:Re.history},{page:"details",label:"Details",icon:Re.details}].filter(e=>"ams"===e.page?!1!==this.config?.show_ams:"control"!==e.page||this.showControls);return G`<nav
      class="family-navigation"
      aria-label="Printer sections"
      style=${`--family-nav-columns:${e.length}`}
    >
      ${e.map(e=>G`<button
          type="button"
          data-nav=${e.page}
          aria-haspopup="dialog"
          @click=${t=>this.openDialog(e.page,t.currentTarget)}
        >
          <ha-icon .icon=${e.icon} aria-hidden="true"></ha-icon>${e.label}
        </button>`)}
    </nav>`}latestUpdate(e){let t=null;for(const i of[e.power,e.progress,e.nozzle,e.bed,e.chamber,e.printer]){const e=Fn(i?.last_updated);null!==e&&(null===t||e>t)&&(t=e)}return t}renderHeader(){const e=this.printer,t=this.status,i=e?.name||this.config?.name||"3D printer",r=e?this.latestUpdate(e):null,a=e?"Bambu Lab"+(r?" · updated "+xa(r):""):"Bambu Lab printer",n=e?Nr(t):this.hass?.states[this.config?.printer_entity??""]?"error":"neutral";return G`<header class="family-header">
      <div class="family-brand">
        <ha-icon icon="mdi:printer-3d-nozzle" aria-hidden="true"></ha-icon>
      </div>
      <div class="family-identity">
        <div class="family-title-row">
          <h1 class="family-title">${i}</h1>
          ${pt({label:e?Pr(t):this.config?.printer_entity?"Unavailable":"Setup",tone:n})}
        </div>
        <div class="family-subtitle">${a}</div>
      </div>
    </header>`}renderNotices(){if(!this.printer)return Z;const e=this.printer,t=this.status,i=[],r=e.online;("offline"===t||"unavailable"===t||r&&"off"===r.state)&&i.push(mt({message:"unavailable"===t?"The printer is unavailable or offline. Readings may be stale and cost tracking is paused.":"The printer is offline. Readings may be stale and cost tracking is paused.",tone:"warning"}));const a=this.showControls?this.panels.filamentQuestion():Z;a!==Z&&i.push(a);for(const{details:t,...r}of Xr(e,a!==Z))i.push(mt({...r,...t?{action:{label:"Details",onClick:()=>this.openDialog("details")}}:{}}));return"on"===e.door?.state&&Lr(t)&&i.push(mt({message:"The enclosure door is open while printing.",tone:"warning"})),i.length?G`<div class="notices">${i}</div>`:Z}renderBody(){if(!this.config?.printer_entity)return this.renderSetup("Connect a printer","Select the Bambu Lab print status sensor in the card editor. The card discovers temperatures, AMS units, camera, images and power entities from the same entity prefix.",!1);if(!this.printer){const e=!!this.hass?.states[this.config.printer_entity];return G`${this.renderAccessories()}${e?this.renderSetup("Entity prefix not recognised",`The entity ${this.config.printer_entity} exists, but the related Bambu entities could not be derived. Set entity_prefix to the part before _print_status, for example h2d_0123456789abcdef.`,!0):this.renderSetup("Printer entity not found",`Home Assistant does not currently expose ${this.config.printer_entity}. Check the Bambu Lab integration, or select another print status sensor in the editor.`,!0)}`}return G`<main class="panel" aria-label=${`${this.page} panel`}>
        ${this.renderOverviewPage()}
      </main>
      ${this.renderNav()}`}renderAccessories(){return G`<printer-accessory-controls
      .hass=${this.hass}
      .printerPowerEntity=${this.config?.printer_power_entity}
      .airPurifierEntity=${this.config?.air_purifier_entity}
      .lightEntity=${this.showControls?this.printer?.controls.lights.find(e=>"chamber_light"===e.key)?.entity.entity_id:void 0}
      .printerStatus=${this.status}
    ></printer-accessory-controls>`}renderOverviewPage(){return G`
      ${this.renderOverviewGrid()} ${this.showControls?this.panels.jobRow():Z}
      ${this.renderAccessories()} ${this.renderMetrics()}
      ${this.renderTelemetry()} ${this.renderChart()} ${this.renderAmsSummary()}
    `}renderAmsPage(){if(!1===this.config?.show_ams)return G`<div class="empty-state">
        <strong>AMS is hidden</strong>
        <span>Set <code>show_ams: true</code> in the card editor to show AMS units.</span>
      </div>`;const e=this.renderAms();return G`<div class="ams-page">
      ${e===Z?G`<div class="empty-state">
            <strong>No AMS detected</strong>
            <span
              >This printer has not reported an AMS unit. Loaded external spools
              would appear here.</span
            >
          </div>`:e}
      ${this.showControls?this.panels.dryingFeedback():Z}
      <p class="hint">
        ${this.showControls?this.panels.trayHint():"Tap a tray for its Home Assistant entity details."}
        Remaining filament is reported by the AMS; a 0% estimate is not the same as an empty tray.
      </p>
    </div>`}renderSetup(e,t,i){return G`<section class="setup">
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
    </section>`}renderOverviewGrid(){const e=this.printer?.camera,t=!!this.config?.show_camera&&!!e;return G`<div class="overview-grid">
      ${this.renderHero()} ${t?this.renderCamera():Z}
    </div>`}renderHero(){const e=this.printer,t=this.status,i=Ar(t),r=this.lastCompletedSession(),a=!i&&!!r,n=i?null!==(s=gr(e.progress))&&Number.isFinite(s)?Math.max(0,Math.min(100,s)):0:a&&"finished"===r?.status?100:0;var s;const o=this.currentQuote(),l=i?String(e.task?.state||r?.task||"Current print"):a?String(r?.task||"Print"):"",c=i?"printing"===t?"Now printing":"preparing"===t?"Preparing":"Paused":"finished"===t&&a?"Last print finished":a?"Last print":"offline"===t||"unavailable"===t?"Printer offline":"Ready to print",d=Date.now(),h=function(e,t,i,r=Date.now()){if("printing"!==e)return null;if(t&&!ur(t.state)){const e=Date.parse(t.state);if(Number.isFinite(e)&&e>=r-6e4)return e}if(!i||ur(i.state))return null;const a=Sa(i);if(null===a||a<=0)return null;const n=Date.parse(i.last_updated??""),s=(Number.isFinite(n)&&n<=r?n:r)+a;return s>=r-6e4?s:null}(t,e.end,e.remaining,d),p=function(e,t=Date.now(),i={}){if(null==e||!Number.isFinite(e))return"";const r=_a(e,i),a=za(e,i),n=za(t,i),s=null===a||null===n?null:a-n;return null===s?`Ready ${ka(e,i)}`:s<=0?`Ready ${r}`:1===s?`Ready tomorrow ${r}`:s<7?`Ready ${$a(e,i,{weekday:"short"})} ${r}`:`Ready ${ka(e,i)}`}(h,d,this.formatContext),m=i?`${function(e){if(null==e||!Number.isFinite(e)||e<=0)return"—";const t=Math.round(e/6e4);if(t<1)return"<1 min";if(t<60)return`${t} min`;const i=Math.floor(t/60),r=t%60;return r?`${i} h ${r} min`:`${i} h`}(Sa(e.remaining))} left`:a&&r?`Finished ${_a(r.end,this.formatContext)}`:"offline"===t||"unavailable"===t?"Last known readings":"Waiting for a print",u=i?[e.currentLayer&&e.totalLayers?`Layer ${e.currentLayer.state} / ${e.totalLayers.state}`:null,e.printWeight&&yr(e.printWeight)?`${pa(gr(e.printWeight),1,this.formatContext)} g`:null,e.printLength&&yr(e.printLength)?`${pa(gr(e.printLength),1,this.formatContext)} m`:null,e.speedProfile&&yr(e.speedProfile)?String(e.speedProfile.state):null].filter(e=>!!e):a&&r?[ba(r.end-r.start),o?ma(o.energy,this.formatContext):null,r.partialEnd?"connection lost":null].filter(e=>!!e):["offline"===t||"unavailable"===t?"Offline":"Online",e.serial||null].filter(e=>!!e),f=i?"Electricity cost · this print":a?"Electricity cost · last print":"Electricity cost",g=this.costConfigured?o?o.energy<=0&&o.gaps?"No estimate":o.pricedEnergy<=0&&o.unpricedEnergy>0?"Unpriced":this.cost(o.cost):i?"Estimating…":a?"No estimate":"—":"Not tracked",y=this.costConfigured?o?`${ma(o.energy,this.formatContext)} · ${null!==o.averagePrice?`avg ${ha(o.averagePrice,this.formatContext)} ${this.priceUnit}`:"no priced energy"}${function(e){return e?e.gaps?" · partial":e.unpricedEnergy>0?" · unpriced period":"":""}(o)}`:i?"Reading recorder history for this print.":"Open history to see earlier prints.":"Add a power and price sensor in the editor.",v=function(e){switch(e){case"printing":return{mode:"pulse",active:!0,color:"var(--family-active)"};case"preparing":return{mode:"static",active:!0,color:"var(--family-active)"};case"paused":return{mode:"static",active:!0,color:"var(--family-warning)"};case"finished":return{mode:"static",active:!0,color:"var(--family-success)"};case"failed":return{mode:"static",active:!0,color:"var(--family-error)"};default:return{mode:"none",active:!1,color:"transparent"}}}(t),b=wt({weak:`color-mix(in srgb, ${v.color} 7%, transparent)`,strong:`color-mix(in srgb, ${v.color} 13%, transparent)`},v.mode,v.active),x=this.coverUrl(e);return G`<div class="hero-wrap family-tile-wrap">
      ${_t(b)}
      <section
        class="hero family-surface family-tile-face"
        style=${`--hero-accent:${function(e){switch(e){case"paused":return"var(--family-warning)";case"finished":return"var(--family-success)";case"failed":return"var(--family-error)";default:return"var(--family-active)"}}(t)}`}
        aria-label=${`${c}: ${l||"no active print"}`}
      >
        <div class="hero-top">
          <div class="hero-copy">
            <span class="eyebrow">${c}</span>
            <h2 class="hero-task ${l?"":"muted"}">
              ${l||"No active print"}
            </h2>
            ${i||a?G`<div class="hero-progress-row">
                    <strong class="hero-percent">
                      ${pa(n,0,this.formatContext)}<small>%</small>
                    </strong>
                    <span class="hero-eta">
                      <span class="hero-remaining">${m}</span>
                      ${null!==h&&p?G`<time
                            class="hero-ready"
                            datetime=${new Date(h).toISOString()}
                            title=${`Estimated ready ${ka(h,this.formatContext)}`}
                            >${p}</time
                          >`:Z}
                    </span>
                  </div>
                  ${nt({value:n,label:"Print progress",role:"progressbar",className:"progress-meter"})}`:Z}
            <div class="hero-meta">
              ${u.length?u.map(e=>G`<span>${e}</span>`):G`<span>${m}</span>`}
            </div>
          </div>
          ${x&&!this.imageFailed?G`<button
                class="hero-art"
                type="button"
                title="Open print preview"
                aria-label="Open print preview"
                aria-haspopup="dialog"
                @click=${e=>this.openDialog("preview",e.currentTarget)}
              >
                <img
                  src=${x}
                  alt=""
                  loading="lazy"
                  @error=${()=>{this.imageFailed=!0}}
                />
                <span class="hero-art-expand" aria-hidden="true">
                  <ha-icon icon="mdi:arrow-expand" aria-hidden="true"></ha-icon>
                </span>
              </button>`:G`<div class="hero-art" aria-hidden="true">
                <ha-icon icon="mdi:printer-3d-nozzle-outline"></ha-icon>
              </div>`}
        </div>
        <div class="cost-panel">
          <button
            class="cost-button"
            type="button"
            aria-haspopup="dialog"
            aria-label=${`Electricity cost: ${g}. ${y} Open print cost history.`}
            @click=${e=>this.openDialog("history",e.currentTarget)}
          >
            <span class="cost-icon"
              ><ha-icon icon="mdi:flash-outline" aria-hidden="true"></ha-icon
            ></span>
            <span class="cost-copy">
              <span class="cost-label">${f}</span>
              <strong class="cost-value ${o?"":"muted"}"
                >${g}</strong
              >
              <span class="cost-note">${y}</span>
            </span>
            <ha-icon
              class="cost-chevron"
              .icon=${Re.next}
              aria-hidden="true"
            ></ha-icon>
          </button>
        </div>
      </section>
    </div>`}get costConfigured(){return!(!this.config?.price_entity||!this.config?.power_entity&&!this.config?.energy_entity)}renderCamera(){const e=this.printer?.camera;if(!e)return G``;const t="string"==typeof e.attributes?.entity_picture?e.attributes.entity_picture:"",i=this.cameraUsesWebRtc,r=this.cameraLive&&this.cameraReady&&yr(e),a=this.cameraLive&&!this.cameraReady&&!this.cameraLoadError&&yr(e),n=this.cameraFullscreen,s=[this.cameraLoadError&&this.cameraLive?Wt({icon:"mdi:reload",label:"Retry live stream",onClick:this.retryCamera}):Z,t||r?Wt({icon:this.cameraLive?"mdi:image-outline":"mdi:video-outline",label:this.cameraLive?"Show snapshot":"Show live stream",onClick:()=>{this.cameraLive=!this.cameraLive,this.cameraZoom.reset(),this.cameraLive&&this.cameraLoadError&&this.retryCamera()}}):Z,Wt({icon:"mdi:fullscreen",activeIcon:"mdi:fullscreen-exit",active:n,label:n?"Exit fullscreen":"Enter fullscreen",disabled:this.cameraExpanding,onClick:e=>{this.expandCamera(e.currentTarget)}})];return G`<section
      class="camera-tile family-surface"
      aria-label="Printer camera"
    >
      <div class="camera-frame ${n?"family-media-fullscreen":""}">
        <div class="camera-viewport"
          @touchstart=${this.cameraZoom.touchStart}
          @touchmove=${this.cameraZoom.touchMove}
          @touchend=${this.cameraZoom.touchEnd}
          @touchcancel=${this.cameraZoom.touchEnd}
          @click=${{handleEvent:e=>this.cameraZoom.consumeClick(e),capture:!0}}
        >
          <div class="camera-media" style=${`transform:${this.cameraZoom.transform}`}>
            ${r?i?G`<ha-web-rtc-player
                    .hass=${this.hass}
                    .entityid=${e.entity_id}
                    .controls=${!1}
                    .muted=${!0}
                    autoplay
                    playsinline
                  ></ha-web-rtc-player>`:G`<ha-camera-stream
                    .hass=${this.hass}
                    .stateObj=${e}
                    .controls=${!1}
                    .muted=${!0}
                  ></ha-camera-stream>`:t?G`<img
                    class="camera-image"
                    src=${t}
                    alt="Printer camera snapshot"
                  />`:Z}
          </div>
          ${r||t?Z:function(e,t={}){return G`<div class="family-media-message ${t.className||""}" role=${t.role||"status"}>
    ${t.icon?G`<ha-icon .icon=${t.icon} aria-hidden="true"></ha-icon>`:Z}<span>${e}</span>
  </div>`}(a?"Loading camera…":"Camera unavailable",{icon:a?"mdi:camera-outline":"mdi:camera-off-outline"})}
        </div>
        ${function(e,t={}){return G`<div
    class="family-media-controls ${t.className||""}"
    role="toolbar"
    aria-label=${t.label||"Camera controls"}
  >
    ${e}
  </div>`}(s)}
        ${n?function(e){return e.scale>1?G`<button
    type="button"
    class="family-media-zoom-reset"
    aria-label="Reset zoom"
    data-media-control
    @click=${e.onClick}
  >
    ${At(e.hass,e.scale,{digits:1})}×
    <ha-icon .icon=${"mdi:magnify-minus-outline"} aria-hidden="true"></ha-icon>
  </button>`:Z}({hass:this.hass,scale:this.cameraZoom.state.scale,onClick:()=>this.cameraZoom.reset()}):Z}
      </div>
    </section>`}metric(e,t,i,r,a,n=!1,s){const o=G`<span class="family-metric-top"
        ><ha-icon .icon=${t} aria-hidden="true"></ha-icon
        ><span class="family-metric-label">${e}</span></span
      >
      <span class="family-metric-value ${n?"missing family-unavailable":""}"
        >${n?kt:i}${!n&&r?G`<small>${r}</small>`:Z}</span
      >
      ${a&&!n?G`<span class="metric-sub">${a}</span>`:Z}`;return!!s&&!!this.hass?.states[s]?G`<button
          class="metric family-metric family-surface"
          type="button"
          data-metric=${e.toLowerCase()}
          aria-haspopup="dialog"
          aria-label=${`${e}: ${n?"unavailable":`${i} ${r}`}. Open entity details`}
          @click=${()=>this.moreInfo(s)}
        >
          ${o}
        </button>`:G`<div
          class="metric family-metric family-surface"
          data-metric=${e.toLowerCase()}
        >
          ${o}
        </div>`}temperatureMetric(e,t,i,r,a=0){const n=gr(i),s=gr(r),o=vr(i)||"°C",l=!yr(i)||null===n;return this.metric(e,t,l?"—":pa(n,a,this.formatContext),l?"":o,l?"Unavailable":null===s?r?"Target unavailable":"":s>0?`Target ${pa(s,a,this.formatContext)} ${vr(r)||o}`:"No target",l,i?.entity_id)}renderMetrics(){const e=this.printer,t=[];t.push(this.temperatureMetric("Bed","mdi:radiator",e.bed,e.bedTarget));const i=e.nozzle??e.leftNozzle,r=e.nozzleTarget??e.leftNozzleTarget;if((i||e.leftNozzle||e.rightNozzle)&&t.push(this.temperatureMetric("Nozzle","mdi:printer-3d-nozzle-heat",i,r,0)),e.chamber&&t.push(this.temperatureMetric("Chamber","mdi:thermometer-lines",e.chamber,e.chamberTarget,0)),e.power){const i=_r(e.power);t.push(this.metric("Power","mdi:flash",null===i?"—":pa(i,0,this.formatContext),null===i?"":"W",null===i?"Unavailable":Lr(this.status)?"Printing load":"Printer load",null===i,e.power.entity_id))}else if(e.price){const i=kr(e.price);t.push(this.metric("Price","mdi:currency-eur",null===i?"—":ha(i,this.formatContext),null===i?"":this.priceUnit,"Electricity price",null===i,e.price.entity_id))}return G`<div class="metrics family-metrics">${t}</div>`}telemetryCell(e,t,i,r={}){const a=G`<span class="telemetry-label family-telemetry-label">${t}</span>
      <span class="telemetry-value family-telemetry-value">${i}</span>`;return r.entityId&&this.hass?.states[r.entityId]?G`<button
        class="telemetry-cell family-telemetry-cell"
        type="button"
        data-telemetry=${e}
        aria-haspopup="dialog"
        aria-label=${`${t}: ${i}. Open entity details`}
        @click=${()=>this.moreInfo(r.entityId)}
      >
        ${a}
      </button>`:r.onClick?G`<button
        class="telemetry-cell family-telemetry-cell"
        type="button"
        data-telemetry=${e}
        aria-haspopup="dialog"
        aria-label=${`${t}: ${i}. Open print history`}
        @click=${r.onClick}
      >
        ${a}
      </button>`:G`<div class="telemetry-cell family-telemetry-cell" data-telemetry=${e}>${a}</div>`}renderTelemetry(){const e=this.printer,t=[];e.current&&t.push(this.telemetryCell("current","Current",fa(Sr(e.current),this.formatContext),{entityId:e.current.entity_id})),e.voltage&&t.push(this.telemetryCell("voltage","Voltage",ga(fr(e.voltage.state),this.formatContext),{entityId:e.voltage.entity_id})),e.price&&t.push(this.telemetryCell("price","Electricity price",`${ha(kr(e.price),this.formatContext)} ${this.priceUnit}`,{entityId:e.price.entity_id}));const i=this.currentQuote();return i&&t.push(this.telemetryCell("energy",Ar(this.status)?"Energy · this print":"Energy · last print",ma(i.energy,this.formatContext),{onClick:()=>this.openDialog("history")})),t.length?G`<div class="telemetry family-telemetry family-surface">${t}</div>`:Z}renderChart(){const e=this.printer;if(!e.power&&!e.current)return Z;const t=_r(e.power),i=Sr(e.current),r=[null!==t?ua(t,this.formatContext):null,null!==i?fa(i,this.formatContext):null].filter(e=>!!e).join(" · "),a=G`<button
      class="chart-head"
      type="button"
      aria-haspopup="dialog"
      aria-label="Open power and current history"
      @click=${e=>this.openDialog("history",e.currentTarget)}
    >
      <span class="chart-head-copy">
        <span class="chart-title">Power · 24 h</span>
        <span class="chart-sub">${r||"Recorded printer load"}</span>
      </span>
      <ha-icon .icon=${Re.history} aria-hidden="true"></ha-icon>
    </button>`;if(!this.overview){const e=_n("overview");return tr({className:"chart-panel",title:a,body:this.overviewLoading?sr({height:e,label:"Loading power history"}):this.overviewError?or({height:e,state:"error",message:`Could not load power history. ${this.overviewError}`,onRetry:()=>{this.loadOverview(!0)}}):or({height:e,state:"empty",message:"No recorded power history yet."})})}return this.renderPowerChart(this.overview,"overview",a)}renderHistoryChartState(e){const t=_n("history");return tr({className:"history-chart",title:e,body:this.historyLoading||this.overviewLoading?sr({height:t,label:"Loading power history"}):this.historyError?or({height:t,state:"error",message:"Power history is unavailable."}):or({height:t,state:"empty",message:"No recorded power history yet."})})}renderPowerChart(e,t,i){const r=Mn(e,this.hass,t),a=this.charts.render(r);return tr({className:"overview"===t?"chart-panel":"history-chart",title:i,readout:a.readout,legend:a.model.empty?Z:nr(r.series,{gapNote:"Gaps mean missing data",show:a.model.hasGaps}),body:a.svg})}spoolButton(e){const t=e.remainEnabled&&null!==e.remain&&e.remain>=0?Math.min(100,e.remain):null,i=[e.empty?"No filament":e.type||null,null!==t?`${pa(t,0,this.formatContext)}%`:null,e.active?"Active":null].filter(e=>!!e),r=[e.label,e.empty?"empty":e.name,null!==t?`${pa(t,0,this.formatContext)} percent remaining`:null,e.active?"active":null].filter(e=>!!e).join(", ");return G`<button
      class="tray ${e.active?"active":""} ${e.empty?"empty":""}"
      type="button"
      title=${r}
      aria-label=${`${r}. Open filament details`}
      aria-haspopup="dialog"
      @click=${()=>this.showControls?this.panels.openSpool(e.id):this.moreInfo(e.id)}
    >
      <span
        class="tray-swatch ${e.colors.length?"":"none"}"
        style=${Rr(e.colors)}
        aria-hidden="true"
      ></span>
      <span class="tray-copy">
        <span class="tray-name">${e.name}</span>
        <span class="tray-meta">${i.join(" · ")}</span>
      </span>
      ${null!==t?G`<span class="tray-bar" aria-hidden="true"
            ><span style=${`width:${t}%`}></span
          ></span>`:Z}
    </button>`}trayButton(e,t){return this.spoolButton({id:e.id,label:`${t} tray ${e.slot}`,name:e.name,type:e.type,colors:e.colors,remain:e.remain,remainEnabled:e.remainEnabled,empty:e.empty,active:e.active})}amsSummaryTile(e){const t=e.trays.find(e=>e.active)??[...e.trays].filter(e=>!e.empty).sort((e,t)=>(t.remain??-1)-(e.remain??-1))[0]??null,i=e.trays.filter(e=>!e.empty).length,r=[e.temperature?ya(gr(e.temperature),this.formatContext):null,e.humidity?va(gr(e.humidity),this.formatContext):null].filter(e=>!!e).join(" · "),a=Nn(t,this.formatContext),n=t?[t.type||null,a,t.active?"Active":null].filter(e=>!!e).join(" · "):"No active tray";return G`<button
      class="ams-summary-tile family-surface"
      type="button"
      aria-label=${`Open ${e.label} details`}
      aria-haspopup="dialog"
      @click=${e=>this.openDialog("ams",e.currentTarget)}
    >
      <span class="ams-summary-head">
        <span class="ams-name">${e.label}</span>
        ${e.active?pt({label:"Active",tone:"accent",className:"ams-state"}):Z}
        ${r?G`<span class="ams-env">${r}</span>`:Z}
      </span>
      <span class="ams-summary-tray">
        <span
          class="tray-swatch ${t?.colors.length?"":"none"}"
          style=${Rr(t?.colors??[])}
          aria-hidden="true"
        ></span>
        <span class="ams-summary-copy">
          <strong>${t?t.name:"No filament loaded"}</strong>
          <small>${n}</small>
        </span>
      </span>
      <span class="ams-summary-dots" aria-hidden="true">
        ${e.trays.map(e=>G`<span
            class="ams-dot ${e.active?"active":""} ${e.empty?"empty":""} ${e.colors.length?"":"none"}"
            style=${Rr(e.colors)}
            title=${e.name}
          ></span>`)}
        <span class="ams-summary-loaded">${i}/${e.trays.length} loaded</span>
      </span>
    </button>`}externalSummaryTile(e){const t=e.find(e=>e.active)??[...e].filter(e=>!e.empty).sort((e,t)=>(t.remain??-1)-(e.remain??-1))[0]??e[0],i=e.filter(e=>!e.empty).length;return G`<button
      class="ams-summary-tile family-surface"
      type="button"
      aria-label="Open external spool details"
      aria-haspopup="dialog"
      @click=${e=>this.openDialog("ams",e.currentTarget)}
    >
      <span class="ams-summary-head">
        <span class="ams-name">External</span>
        ${t?.active?pt({label:"Active",tone:"accent",className:"ams-state"}):Z}
        <span class="ams-env">${i}/${e.length} loaded</span>
      </span>
      <span class="ams-summary-tray">
        <span
          class="tray-swatch ${t?.colors.length?"":"none"}"
          style=${Rr(t?.colors??[])}
          aria-hidden="true"
        ></span>
        <span class="ams-summary-copy">
          <strong>${t&&!t.empty?t.name:"No filament loaded"}</strong>
          <small>${t&&!t.empty?[t.type||null,Nn(t,this.formatContext),t.active?"Active":null].filter(e=>!!e).join(" · "):"External spool"}</small>
        </span>
      </span>
    </button>`}renderAmsSummary(){if(!this.config?.show_ams||!this.printer)return Z;const e=this.printer.ams,t=this.printer.external.filter(e=>!e.empty||e.active);return e.length||t.length?G`<section class="ams-summary">
      <div class="section-title">
        <h2>AMS</h2>
        <button
          class="ams-all"
          type="button"
          aria-haspopup="dialog"
      @click=${e=>this.openDialog("ams",e.currentTarget)}
        >
          All trays<ha-icon .icon=${Re.next} aria-hidden="true"></ha-icon>
        </button>
      </div>
      <div class="ams-summary-grid">
        ${e.map(e=>this.amsSummaryTile(e))}
        ${t.length?this.externalSummaryTile(t):Z}
      </div>
    </section>`:Z}renderAms(){if(!this.config?.show_ams||!this.printer)return Z;const e=this.printer.ams,t=this.showControls&&"ready"===La(this.printer),i=this.printer.external.filter(e=>!e.empty||e.active||t&&!!e.deviceId);if(!e.length&&!i.length)return Z;const r=e.reduce((e,t)=>e+t.trays.length,0),a=e.length>0?`${e.length} unit${e.length>1?"s":""} · ${r} slot${1===r?"":"s"}`:"External filament";return G`<section class="ams-section">
      <div class="section-title">
        <h2>AMS</h2>
        ${pt({label:a,className:"section-chip"})}
      </div>
      <div class="ams-grid">
        ${e.map(e=>{const t=ya(gr(e.temperature),this.formatContext),i=va(gr(e.humidity),this.formatContext),r=[e.temperature?t:null,e.humidity?i:null].filter(e=>!!e).join(" · ");return G`<section
            class="ams-card family-surface"
            aria-label=${e.label}
          >
            <div class="ams-head">
              <span class="ams-name">${e.label}</span>
              ${e.active?pt({label:"Active",tone:"accent",className:"ams-state"}):Z}
              ${r?G`<span class="ams-env">${r}</span>`:Z}
            </div>
            ${e.drying?pt({label:"Drying"+(e.dryingRemaining&&e.dryingRemaining>0?` · ${ba(6e4*e.dryingRemaining)}`:""),icon:"mdi:hair-dryer-outline",tone:"warning",className:"ams-drying"}):Z}
            ${this.panels.unitDetails(e,this.showControls)}
            <div class="trays">
              ${e.trays.map(t=>this.trayButton(t,e.label))}
            </div>
          </section>`})}
        ${i.length?G`<section
              class="ams-card family-surface external-card"
              aria-label="External filament"
            >
              <div class="ams-head">
                <span class="ams-name"
                  >${i.length>1?"External spools":"External spool"}</span
                >
                <span class="ams-env"
                  >${i.filter(e=>e.active).length?"Active":i.some(e=>!e.empty)?"Loaded":"Empty"}</span
                >
              </div>
              <div class="external-grid">
                ${i.map(e=>this.externalButton(e))}
              </div>
            </section>`:Z}
      </div>
    </section>`}externalButton(e){return this.spoolButton({id:e.id,label:e.label,name:e.name,type:e.type,colors:e.colors,remain:e.remain,remainEnabled:e.remainEnabled,empty:e.empty,active:e.active})}dataRow(e,t,i,r){const a="—"===t;a&&(t=kt);const n=G`<span>${e}</span><b class=${a?"family-unavailable":""}>${t}</b>`;return r?G`<a
        class="data-row"
        href=${r}
        target="_blank"
        rel="noopener noreferrer"
        aria-label=${`${e}: ${t}. Open Bambu Lab help in a new tab`}
      >
        ${n}<ha-icon .icon=${"mdi:open-in-new"} aria-hidden="true"></ha-icon>
      </a>`:i&&this.hass?.states[i]?G`<button
          class="data-row"
          type="button"
          aria-haspopup="dialog"
          aria-label=${`${e}: ${t}. Open entity details`}
          @click=${()=>this.moreInfo(i)}
        >
          ${n}<ha-icon .icon=${Re.next} aria-hidden="true"></ha-icon>
        </button>`:G`<div class="data-row">${n}</div>`}optionalRow(e,t,i=Fr(t?.state)){return t&&yr(t)?this.dataRow(e,i,t.entity_id):Z}extruderText(e,t){return yr(e)?String(e?.state):"on"===t?.state?"Filament present":"None"}storageText(e){const t=e=>`${pa(gr(e),1,this.formatContext)} ${vr(e)}`.trim();return yr(e.storageTotal)?`${t(e.storageFree)} free of ${t(e.storageTotal)}`:`${t(e.storageFree)} free`}group(e,t,i={}){const r=t.filter(e=>e!==Z);return r.length?i.collapsed?G`<details class="group family-surface collapsible">
        <summary>
          <h3>${e}</h3>
          <ha-icon .icon=${Re.expand} aria-hidden="true"></ha-icon>
        </summary>
        <div class="rows">${r}</div>
      </details>`:G`<section class="group family-surface">
      <h3>${e}</h3>
      <div class="rows">${r}</div>
    </section>`:Z}renderPreview(){const e=this.coverUrl(),t=this.printer?.task?.state;return G`<div class="preview-dialog">
      ${e&&!this.imageFailed?G`<img
            class="preview-large"
            src=${e}
            alt="Print preview"
            @error=${()=>{this.imageFailed=!0}}
          />`:G`<div class="empty-state">
            <strong>Print preview unavailable</strong>
            <span>The Bambu cover image is not available for this print.</span>
          </div>`}
      <p class="preview-caption">
        ${t||"Print preview"}
      </p>
    </div>`}renderDetails(){const e=this.printer,t=this.currentQuote(),i=e.task?.state||"—",r=gr(e.progress),a=Fn(e.start?.state),n=Fn(e.end?.state),s=Date.now(),o=Ar(this.status),l=a?ba((o?s:n??s)-a):"—",c=a&&n?ba(n-a):null,d=Zr(e.hms),h=Qr(e.printError),p=e.printableObjects?.attributes?.objects,m=p&&"object"==typeof p?Object.values(p).filter(e=>"string"==typeof e&&!!e):[],u=m.length?m.join(", "):e.printableObjects?.state??"—",f=G`${h?this.group("Print error",[this.dataRow(h.cancelled?"Cancelled":"Error",[h.message,h.code].filter(Boolean).join(" · ")||"No text",e.printError?.entity_id)]):Z}
      ${this.group("HMS messages",d.length?d.map(e=>{return this.dataRow("common"===(t=e.severity)?"Notice":t?Fr(t):"Message",[e.message,e.code].filter(Boolean).join(" · "),null,e.url);var t}):[this.dataRow("Status",e.hms?"No active HMS messages":"HMS entity not available",e.hms?.entity_id)],{collapsed:0===d.length})}`;return G`<div class="modal-content">
      <div class="dialog-intro">

        ${dt({label:"View print history",icon:Re.history,onClick:()=>this.openDialog("history")})}
      </div>
      ${h||d.length?f:Z}
      ${this.group("Print job",[this.dataRow("State",Pr(this.status),e.printer.entity_id),this.dataRow("Task",String(i),e.task?.entity_id),this.dataRow("Stage",Fr(e.stage?.state),e.stage?.entity_id),this.dataRow("Progress",null===r?"—":va(r,this.formatContext),e.progress?.entity_id),this.dataRow("Layer",e.currentLayer&&e.totalLayers?`${e.currentLayer.state} / ${e.totalLayers.state}`:"—",e.currentLayer?.entity_id),this.dataRow("Started",ka(a,this.formatContext),e.start?.entity_id),this.dataRow("Ends",ka(n,this.formatContext),e.end?.entity_id),this.dataRow("Elapsed",l),this.dataRow("Weight",e.printWeight?`${pa(gr(e.printWeight),1,this.formatContext)} ${vr(e.printWeight)||"g"}`:"—",e.printWeight?.entity_id),this.dataRow("Filament length",e.printLength?`${pa(gr(e.printLength),1,this.formatContext)} ${vr(e.printLength)||"m"}`:"—",e.printLength?.entity_id),this.dataRow("Bed type",Fr(e.bedType?.state),e.bedType?.entity_id),this.dataRow("Speed profile",Fr(e.speedProfile?.state),e.speedProfile?.entity_id),this.dataRow("Print source",Fr(e.printType?.state),e.printType?.entity_id),this.dataRow("File",e.gcodeFile?.state??"—",e.gcodeFile?.entity_id),this.dataRow("Objects",u,e.printableObjects?.entity_id),(gr(e.skippedObjects)??0)>0?this.dataRow("Skipped objects",String(e.skippedObjects?.state),e.skippedObjects?.entity_id):Z,c?this.dataRow(o?"Estimated total":"Total time",c):Z])}
      ${this.group("Temperatures",[this.dataRow("Bed",`${ya(gr(e.bed),this.formatContext)}${null!==gr(e.bedTarget)&&(gr(e.bedTarget)??0)>0?` → ${ya(gr(e.bedTarget),this.formatContext)}`:""}`,e.bed?.entity_id),this.dataRow("Chamber",`${ya(gr(e.chamber),this.formatContext)}${null!==gr(e.chamberTarget)&&(gr(e.chamberTarget)??0)>0?` → ${ya(gr(e.chamberTarget),this.formatContext)}`:""}`,e.chamber?.entity_id),e.leftNozzle?this.dataRow("Left nozzle",`${ya(gr(e.leftNozzle),this.formatContext)} → ${ya(gr(e.leftNozzleTarget),this.formatContext)}`,e.leftNozzle.entity_id):Z,e.rightNozzle?this.dataRow("Right nozzle",`${ya(gr(e.rightNozzle),this.formatContext)} → ${ya(gr(e.rightNozzleTarget),this.formatContext)}`,e.rightNozzle.entity_id):Z,e.nozzle?this.dataRow("Nozzle (reported)",`${ya(gr(e.nozzle),this.formatContext)} → ${ya(gr(e.nozzleTarget),this.formatContext)}`,e.nozzle.entity_id):Z,e.nozzleSize?this.dataRow("Nozzle size",`${e.nozzleSize.state} ${vr(e.nozzleSize)||"mm"}`,e.nozzleSize.entity_id):Z])}
      ${this.group("Fans",[this.dataRow("Part cooling",va(gr(e.coolingFan),this.formatContext),e.coolingFan?.entity_id),this.dataRow("Auxiliary",va(gr(e.auxFan),this.formatContext),e.auxFan?.entity_id),this.dataRow("Chamber",va(gr(e.chamberFan),this.formatContext),e.chamberFan?.entity_id),this.dataRow("Heatbreak",va(gr(e.heatbreakFan),this.formatContext),e.heatbreakFan?.entity_id)])}
      ${this.group("Power & cost",[this.dataRow("Current print cost",t?this.cost(t.cost):"—"),this.dataRow("Energy",t?ma(t.energy,this.formatContext):"—"),this.dataRow("Average tariff",null!==t?.averagePrice&&t?`${ha(t.averagePrice,this.formatContext)} ${this.priceUnit}`:"—"),this.dataRow("Tariff now",e.price?`${ha(kr(e.price),this.formatContext)} ${this.priceUnit}`:"—",e.price?.entity_id),this.dataRow("Power",ua(_r(e.power),this.formatContext),e.power?.entity_id),this.dataRow("Current",fa(Sr(e.current),this.formatContext),e.current?.entity_id),this.dataRow("Voltage",ga(fr(e.voltage?.state),this.formatContext),e.voltage?.entity_id),this.dataRow("Plug energy total",e.energy?ma((g=e.energy,g?xr(g.state,vr(g)):null),this.formatContext):"—",e.energy?.entity_id)])}
      ${this.group("Machine",[this.dataRow("Online",e.online?.state??"—",e.online?.entity_id),this.optionalRow("Active nozzle",e.activeNozzle),this.optionalRow("Left nozzle filament",e.leftTray,this.extruderText(e.leftTray,e.leftFilament)),this.optionalRow("Right nozzle filament",e.rightTray,this.extruderText(e.rightTray,e.rightFilament)),this.optionalRow("Filament change",e.filamentChange),this.dataRow("Door","on"===e.door?.state?"Open":"off"===e.door?.state?"Closed":"—",e.door?.entity_id),this.optionalRow("Top cover",e.topCover,"on"===e.topCover?.state?"Open":"Closed"),this.dataRow("Filament sensor","on"===e.filament?.state?"Filament present":"off"===e.filament?.state?"No filament":"—",e.filament?.entity_id),this.dataRow("Firmware update","on"===e.firmware?.state?"Available":"off"===e.firmware?.state?"Up to date":"—",e.firmware?.entity_id),this.dataRow("Wi-Fi signal",e.wifi?`${e.wifi.state} ${vr(e.wifi)}`:"—",e.wifi?.entity_id),this.dataRow("IP address",e.ip?.state??"—",e.ip?.entity_id),this.dataRow("Serial",e.serial??"—",e.printer.entity_id),this.dataRow("MQTT mode",Fr(e.mqttMode?.state),e.mqttMode?.entity_id),this.dataRow("SD card",Fr(e.sdCard?.state),e.sdCard?.entity_id),this.optionalRow("Storage",e.storageFree,this.storageText(e)),this.optionalRow("Last timelapse",e.lastTimelapse,e.lastTimelapse?.state),this.optionalRow("Print snapshot",e.printSnapshot,ka(Fn(e.printSnapshot?.state),this.formatContext)),this.optionalRow("Laser or cutter material",e.laserMaterial,e.laserMaterial?.state),this.optionalRow("Laser check-in remaining",e.laserCheckIn,`${e.laserCheckIn?.state??""} ${vr(e.laserCheckIn)}`.trim()),this.dataRow("Tool module",Fr(e.toolModule?.state),e.toolModule?.entity_id),this.dataRow("Developer LAN","on"===e.lanMode?.state?"On":"off"===e.lanMode?.state?"Off":"—",e.lanMode?.entity_id),this.dataRow("Total usage (reported)",e.totalUsage?`${e.totalUsage.state} ${vr(e.totalUsage)}`:"—",e.totalUsage?.entity_id),this.dataRow("Chamber light",e.chamberLight?.state??"—",e.chamberLight?.entity_id),this.dataRow("Heatbed light",e.heatbedLight?.state??"—",e.heatbedLight?.entity_id)],{collapsed:!0})}
      ${this.group("AMS",[...e.ams.map(e=>this.dataRow(e.label,`${e.trays.filter(e=>!e.empty).length} loaded · ${ya(gr(e.temperature),this.formatContext)} · ${va(gr(e.humidity),this.formatContext)}${e.active?" · active":""}${e.drying?" · drying":""}`)),...e.ams.flatMap(e=>e.drying?[this.optionalRow(`${e.label} drying`,e.dryingTemperature,[yr(e.dryingFilament)?e.dryingFilament?.state:null,`${e.dryingTemperature?.state} ${vr(e.dryingTemperature)||"°C"}`,yr(e.dryingDuration)?`${e.dryingDuration?.state} ${vr(e.dryingDuration)||"h"}`:null].filter(Boolean).join(" · "))]:[]),...e.external.map(e=>this.dataRow(e.label,e.empty?"Empty":`${e.name}${e.active?" · active":""}`,e.id))],{collapsed:!0})}
      ${h||d.length?Z:f}
      <p class="hint">
        Readings are reported by the Bambu Lab integration. HMS, fan and
        temperature values can lag the printer display. Cost is an estimate from
        recorded power and tariff history, not a billing meter.
      </p>
    </div>`;var g}renderHistory(){const e=this.history,t=this.overview,i=[...e?.sessions??t?.sessions??[]].sort((e,t)=>t.start-e.start),r=e?.quotes??t?.quotes,a=e=>e?e.open&&this.live&&null!==this.liveStart&&Math.abs(this.liveStart-e.start)<=9e4?la(this.live):r?.get(e.start)??null:null,n=i.map(e=>({session:e,quote:a(e)})),s=n.reduce((e,t)=>e+(t.quote?.cost??0),0),o=n.reduce((e,t)=>e+(t.quote?.energy??0),0),l=n.filter(e=>(e.quote?.pricedEnergy??0)>0),c=l.length?l.reduce((e,t)=>e+(t.quote?.cost??0),0)/l.length:null,d=e?.days??this.config?.history_days??7,h=e??t,p=this.historyLoading&&!e;return G`<div class="modal-content">
      <div class="dialog-intro">
        <p>
          Estimated from printer power recorded by Home Assistant and the
          electricity price at the time of each print.
          ${this.config?.price_entity?"The tariff sensor is used as recorded; this card adds no fees or VAT.":"No electricity price sensor is configured, so cost cannot be estimated; energy is still shown."}
        </p>
      </div>
      <div class="stat-grid">
        ${this.stat("Total cost",this.costConfigured?da(s,this.formatContext):"Not configured",`${i.length} print${1===i.length?"":"s"} in ${d} day${1===d?"":"s"}`,!this.costConfigured)}
        ${this.stat("Electricity used",ma(o,this.formatContext),`${d} day recorder window`)}
        ${this.stat("Average per print",null!==c?da(c,this.formatContext):kt,`${l.length} priced print${1===l.length?"":"s"}`,null===c)}
        ${this.stat("Priced energy",ma(n.reduce((e,t)=>e+(t.quote?.pricedEnergy??0),0),this.formatContext),n.some(e=>e.quote?.gaps??!1)?"Some periods were not observed":"Recorder samples")}
      </div>
      ${h?this.renderPowerChart(h,"history","Power and current · 24 h"):this.renderHistoryChartState("Power and current · 24 h")}
      <div class="section-title">
        <h3>Print sessions</h3>
        ${pt({label:p?"Loading…":`${i.length} record${1===i.length?"":"s"}`,className:"section-chip"})}
      </div>
      ${this.historyError?ut({state:"error",message:`Could not load print history. ${this.historyError}`,onRetry:()=>{this.loadHistory(!0)},retrying:this.historyLoading}):p?ut({state:"loading",message:"Reading recorder history…"}):i.length?G`<div class="history-list">
                ${Pe(n,({session:e})=>e.start,({session:e,quote:t})=>this.renderRecord(e,t))}
              </div>`:G`${ut({state:"empty",message:"No print sessions in this window"})}
                <p class="hint">
                  A session is recorded when the Bambu status moves to prepare
                  or running and ends at finish, failed or idle. The card uses
                  Home Assistant Recorder history only; prints older than the
                  recorder retention are not reconstructed.
                </p>`}
      <p class="hint">
        Sessions that started before the recorder window are marked partial.
        Long telemetry gaps are skipped instead of being filled with stale
        power. Home Assistant Recorder retention (10 days by default) determines
        how far back this list can go; the card can request up to
        ${30} days.
      </p>
    </div>`}stat(e,t,i,r=!1){return G`<div class="stat family-metric family-surface">
      <span class="family-metric-label">${e}</span>
      <strong class="family-metric-value ${r?"missing family-unavailable":""}">${t}</strong>
      <span class="stat-sub">${i}</span>
    </div>`}renderRecord(e,t){const i=Nr(e.open?"paused"===this.status?"paused":"printing":e.status),r=e.open?"paused"===this.status?"Paused":"In progress":Pr(e.status),a=e.task||"Print",n=t&&t.pricedEnergy>0&&this.costConfigured?this.cost(t.cost):this.costConfigured&&t&&t.energy>0?"Unpriced":"—";return G`<details class="print-record" data-tone=${i}>
      <summary>
        <span class="record-copy">
          <strong><span class="status-dot" aria-hidden="true"></span>${a}</strong>
          <small
            >${function(e,t={}){return $a(e,t,{weekday:"short",month:"short",day:"numeric"})}(e.start,this.formatContext)} ·
            ${s=e.start,o=e.end,l=this.formatContext,`${_a(s,l)}–${_a(o,l)}`} ·
            ${ba(e.end-e.start)}</small
          >
        </span>
        <span class="record-value">
          <strong>${n}</strong>
          <small
            >${t?ma(t.energy,this.formatContext):"No energy sensor"} ·
            ${r}${e.partialStart||e.partialEnd?" · partial":""}</small
          >
        </span>
        <ha-icon class="record-chevron" .icon=${Re.expand} aria-hidden="true"></ha-icon>
      </summary>
      <div class="record-details">
        <p>
          Started ${ka(e.start,this.formatContext)}${e.open?" · still in progress":` · ended ${ka(e.end,this.formatContext)}`}
        </p>
        ${null!==t?.averagePrice&&t?G`<p>
              Average tariff
              ${ha(t.averagePrice,this.formatContext)}
              ${this.priceUnit}
            </p>`:Z}
        ${t&&t.unpricedEnergy>0?G`<p>
              ${ma(t.unpricedEnergy,this.formatContext)} had no recorded tariff.
            </p>`:Z}
        ${t?.gaps?G`<p class="warn">
              Some time was not observed. This estimate is partial.
            </p>`:Z}
        ${e.partialStart?G`<p class="warn">
              The print started before the recorder window.
            </p>`:Z}
        ${e.partialEnd?G`<p class="warn">
              The printer stopped reporting before this session ended.
            </p>`:Z}
        ${this.costConfigured?Z:G`<p>
              Select a power (or energy) sensor and a price sensor in the card
              editor to estimate cost.
            </p>`}
      </div>
    </details>`;var s,o,l}};function Nn(e,t){return!e||!e.remainEnabled||null===e.remain||e.remain<0?null:`${pa(Math.min(100,e.remain),0,t)}%`}Rn.styles=[Fe,An],e([fe({attribute:!1})],Rn.prototype,"hass",void 0),e([ge()],Rn.prototype,"config",void 0),e([ge()],Rn.prototype,"page",void 0),e([ge()],Rn.prototype,"printer",void 0),e([ge()],Rn.prototype,"overview",void 0),e([ge()],Rn.prototype,"overviewLoading",void 0),e([ge()],Rn.prototype,"overviewError",void 0),e([ge()],Rn.prototype,"history",void 0),e([ge()],Rn.prototype,"historyLoading",void 0),e([ge()],Rn.prototype,"historyError",void 0),e([ge()],Rn.prototype,"live",void 0),e([ge()],Rn.prototype,"liveStart",void 0),e([ge()],Rn.prototype,"liveReady",void 0),e([ge()],Rn.prototype,"cameraReady",void 0),e([ge()],Rn.prototype,"cameraLive",void 0),e([ge()],Rn.prototype,"cameraFullscreen",void 0),e([ge()],Rn.prototype,"cameraLoadError",void 0),e([ge()],Rn.prototype,"cameraExpanding",void 0),e([ge()],Rn.prototype,"imageFailed",void 0),Rn=e([pe(En)],Rn);let jn=class extends de{setConfig(e){this.config={...e}}patchConfig(e){if(!this.config)return;let t;try{t=Ca({...this.config,...e})}catch{return}this.config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}picker(e,t,i,r){return this.config?G`<div class="field">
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
      ${r?G`<small>${r}</small>`:Z}
    </div>`:Z}toggle(e,t,i){return this.config?G`<div class="row">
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
    </div>`:Z}render(){if(!this.config)return Z;const e=this.config.history_days??7;return G`<div class="editor">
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
            @change=${e=>this.patchConfig({history_days:Ma(e.target.value)})}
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
      ${this.toggle("Show printer controls","Pause, stop, temperatures, fans, movement and filament. They work when the printer is in Developer LAN mode.","show_controls")}
      <p class="note">
        The card never starts a print. Costs are estimates from Recorder history,
        not a billing meter.
      </p>
    </div>`}};jn.styles=o`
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
  `,e([fe({attribute:!1})],jn.prototype,"hass",void 0),e([fe({attribute:!1})],jn.prototype,"config",void 0),jn=e([pe("bambu-printer-card-editor")],jn);var In=Object.freeze({__proto__:null,get BambuPrinterCardEditor(){return jn}});export{Rn as BambuPrinterCard};
