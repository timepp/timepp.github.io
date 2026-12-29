function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["./index3.js","./index2.js","./index4.js","./index5.js","./index6.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
var Eg=Object.defineProperty;var wg=(i,e,t)=>e in i?Eg(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Xe=(i,e,t)=>(wg(i,typeof e!="symbol"?e+"":e,t),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/*!
  * Bootstrap v5.3.2 (https://getbootstrap.com/)
  * Copyright 2011-2023 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
  */(function(i,e){typeof exports=="object"&&typeof module<"u"?module.exports=e():typeof define=="function"&&define.amd?define(e):(i=typeof globalThis<"u"?globalThis:i||self).bootstrap=e()})(void 0,function(){const i=new Map,e={set(S,h,v){i.has(S)||i.set(S,new Map);const A=i.get(S);A.has(h)||A.size===0?A.set(h,v):console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(A.keys())[0]}.`)},get:(S,h)=>i.has(S)&&i.get(S).get(h)||null,remove(S,h){if(!i.has(S))return;const v=i.get(S);v.delete(h),v.size===0&&i.delete(S)}},t="transitionend",n=S=>(S&&window.CSS&&window.CSS.escape&&(S=S.replace(/#([^\s"#']+)/g,(h,v)=>`#${CSS.escape(v)}`)),S),r=S=>{S.dispatchEvent(new Event(t))},s=S=>!(!S||typeof S!="object")&&(S.jquery!==void 0&&(S=S[0]),S.nodeType!==void 0),o=S=>s(S)?S.jquery?S[0]:S:typeof S=="string"&&S.length>0?document.querySelector(n(S)):null,a=S=>{if(!s(S)||S.getClientRects().length===0)return!1;const h=getComputedStyle(S).getPropertyValue("visibility")==="visible",v=S.closest("details:not([open])");if(!v)return h;if(v!==S){const A=S.closest("summary");if(A&&A.parentNode!==v||A===null)return!1}return h},l=S=>!S||S.nodeType!==Node.ELEMENT_NODE||!!S.classList.contains("disabled")||(S.disabled!==void 0?S.disabled:S.hasAttribute("disabled")&&S.getAttribute("disabled")!=="false"),c=S=>{if(!document.documentElement.attachShadow)return null;if(typeof S.getRootNode=="function"){const h=S.getRootNode();return h instanceof ShadowRoot?h:null}return S instanceof ShadowRoot?S:S.parentNode?c(S.parentNode):null},u=()=>{},d=S=>{S.offsetHeight},f=()=>window.jQuery&&!document.body.hasAttribute("data-bs-no-jquery")?window.jQuery:null,m=[],_=()=>document.documentElement.dir==="rtl",y=S=>{var h;h=()=>{const v=f();if(v){const A=S.NAME,j=v.fn[A];v.fn[A]=S.jQueryInterface,v.fn[A].Constructor=S,v.fn[A].noConflict=()=>(v.fn[A]=j,S.jQueryInterface)}},document.readyState==="loading"?(m.length||document.addEventListener("DOMContentLoaded",()=>{for(const v of m)v()}),m.push(h)):h()},p=(S,h=[],v=S)=>typeof S=="function"?S(...h):v,g=(S,h,v=!0)=>{if(!v)return void p(S);const A=(oe=>{if(!oe)return 0;let{transitionDuration:fe,transitionDelay:Me}=window.getComputedStyle(oe);const Oe=Number.parseFloat(fe),Ne=Number.parseFloat(Me);return Oe||Ne?(fe=fe.split(",")[0],Me=Me.split(",")[0],1e3*(Number.parseFloat(fe)+Number.parseFloat(Me))):0})(h)+5;let j=!1;const Y=({target:oe})=>{oe===h&&(j=!0,h.removeEventListener(t,Y),p(S))};h.addEventListener(t,Y),setTimeout(()=>{j||r(h)},A)},M=(S,h,v,A)=>{const j=S.length;let Y=S.indexOf(h);return Y===-1?!v&&A?S[j-1]:S[0]:(Y+=v?1:-1,A&&(Y=(Y+j)%j),S[Math.max(0,Math.min(Y,j-1))])},x=/[^.]*(?=\..*)\.|.*/,E=/\..*/,P=/::\d+$/,L={};let w=1;const F={mouseenter:"mouseover",mouseleave:"mouseout"},k=new Set(["click","dblclick","mouseup","mousedown","contextmenu","mousewheel","DOMMouseScroll","mouseover","mouseout","mousemove","selectstart","selectend","keydown","keypress","keyup","orientationchange","touchstart","touchmove","touchend","touchcancel","pointerdown","pointermove","pointerup","pointerleave","pointercancel","gesturestart","gesturechange","gestureend","focus","blur","change","reset","select","submit","focusin","focusout","load","unload","beforeunload","resize","move","DOMContentLoaded","readystatechange","error","abort","scroll"]);function b(S,h){return h&&`${h}::${w++}`||S.uidEvent||w++}function C(S){const h=b(S);return S.uidEvent=h,L[h]=L[h]||{},L[h]}function G(S,h,v=null){return Object.values(S).find(A=>A.callable===h&&A.delegationSelector===v)}function X(S,h,v){const A=typeof h=="string",j=A?v:h||v;let Y=ne(S);return k.has(Y)||(Y=S),[A,j,Y]}function N(S,h,v,A,j){if(typeof h!="string"||!S)return;let[Y,oe,fe]=X(h,v,A);h in F&&(oe=(lt=>function(st){if(!st.relatedTarget||st.relatedTarget!==st.delegateTarget&&!st.delegateTarget.contains(st.relatedTarget))return lt.call(this,st)})(oe));const Me=C(S),Oe=Me[fe]||(Me[fe]={}),Ne=G(Oe,oe,Y?v:null);if(Ne)return void(Ne.oneOff=Ne.oneOff&&j);const Le=b(oe,h.replace(x,"")),pt=Y?function(Qe,lt,st){return function ct(Dt){const zt=Qe.querySelectorAll(lt);for(let{target:yt}=Dt;yt&&yt!==this;yt=yt.parentNode)for(const Tt of zt)if(Tt===yt)return re(Dt,{delegateTarget:yt}),ct.oneOff&&I.off(Qe,Dt.type,lt,st),st.apply(yt,[Dt])}}(S,v,oe):function(Qe,lt){return function st(ct){return re(ct,{delegateTarget:Qe}),st.oneOff&&I.off(Qe,ct.type,lt),lt.apply(Qe,[ct])}}(S,oe);pt.delegationSelector=Y?v:null,pt.callable=oe,pt.oneOff=j,pt.uidEvent=Le,Oe[Le]=pt,S.addEventListener(fe,pt,Y)}function W(S,h,v,A,j){const Y=G(h[v],A,j);Y&&(S.removeEventListener(v,Y,!!j),delete h[v][Y.uidEvent])}function V(S,h,v,A){const j=h[v]||{};for(const[Y,oe]of Object.entries(j))Y.includes(A)&&W(S,h,v,oe.callable,oe.delegationSelector)}function ne(S){return S=S.replace(E,""),F[S]||S}const I={on(S,h,v,A){N(S,h,v,A,!1)},one(S,h,v,A){N(S,h,v,A,!0)},off(S,h,v,A){if(typeof h!="string"||!S)return;const[j,Y,oe]=X(h,v,A),fe=oe!==h,Me=C(S),Oe=Me[oe]||{},Ne=h.startsWith(".");if(Y===void 0){if(Ne)for(const Le of Object.keys(Me))V(S,Me,Le,h.slice(1));for(const[Le,pt]of Object.entries(Oe)){const Qe=Le.replace(P,"");fe&&!h.includes(Qe)||W(S,Me,oe,pt.callable,pt.delegationSelector)}}else{if(!Object.keys(Oe).length)return;W(S,Me,oe,Y,j?v:null)}},trigger(S,h,v){if(typeof h!="string"||!S)return null;const A=f();let j=null,Y=!0,oe=!0,fe=!1;h!==ne(h)&&A&&(j=A.Event(h,v),A(S).trigger(j),Y=!j.isPropagationStopped(),oe=!j.isImmediatePropagationStopped(),fe=j.isDefaultPrevented());const Me=re(new Event(h,{bubbles:Y,cancelable:!0}),v);return fe&&Me.preventDefault(),oe&&S.dispatchEvent(Me),Me.defaultPrevented&&j&&j.preventDefault(),Me}};function re(S,h={}){for(const[v,A]of Object.entries(h))try{S[v]=A}catch{Object.defineProperty(S,v,{configurable:!0,get:()=>A})}return S}function le(S){if(S==="true")return!0;if(S==="false")return!1;if(S===Number(S).toString())return Number(S);if(S===""||S==="null")return null;if(typeof S!="string")return S;try{return JSON.parse(decodeURIComponent(S))}catch{return S}}function he(S){return S.replace(/[A-Z]/g,h=>`-${h.toLowerCase()}`)}const Se={setDataAttribute(S,h,v){S.setAttribute(`data-bs-${he(h)}`,v)},removeDataAttribute(S,h){S.removeAttribute(`data-bs-${he(h)}`)},getDataAttributes(S){if(!S)return{};const h={},v=Object.keys(S.dataset).filter(A=>A.startsWith("bs")&&!A.startsWith("bsConfig"));for(const A of v){let j=A.replace(/^bs/,"");j=j.charAt(0).toLowerCase()+j.slice(1,j.length),h[j]=le(S.dataset[A])}return h},getDataAttribute:(S,h)=>le(S.getAttribute(`data-bs-${he(h)}`))};class Ce{static get Default(){return{}}static get DefaultType(){return{}}static get NAME(){throw new Error('You have to implement the static method "NAME", for each component!')}_getConfig(h){return h=this._mergeConfigObj(h),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}_configAfterMerge(h){return h}_mergeConfigObj(h,v){const A=s(v)?Se.getDataAttribute(v,"config"):{};return{...this.constructor.Default,...typeof A=="object"?A:{},...s(v)?Se.getDataAttributes(v):{},...typeof h=="object"?h:{}}}_typeCheckConfig(h,v=this.constructor.DefaultType){for(const[j,Y]of Object.entries(v)){const oe=h[j],fe=s(oe)?"element":(A=oe)==null?`${A}`:Object.prototype.toString.call(A).match(/\s([a-z]+)/i)[1].toLowerCase();if(!new RegExp(Y).test(fe))throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${j}" provided type "${fe}" but expected type "${Y}".`)}var A}}class J extends Ce{constructor(h,v){super(),(h=o(h))&&(this._element=h,this._config=this._getConfig(v),e.set(this._element,this.constructor.DATA_KEY,this))}dispose(){e.remove(this._element,this.constructor.DATA_KEY),I.off(this._element,this.constructor.EVENT_KEY);for(const h of Object.getOwnPropertyNames(this))this[h]=null}_queueCallback(h,v,A=!0){g(h,v,A)}_getConfig(h){return h=this._mergeConfigObj(h,this._element),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}static getInstance(h){return e.get(o(h),this.DATA_KEY)}static getOrCreateInstance(h,v={}){return this.getInstance(h)||new this(h,typeof v=="object"?v:null)}static get VERSION(){return"5.3.2"}static get DATA_KEY(){return`bs.${this.NAME}`}static get EVENT_KEY(){return`.${this.DATA_KEY}`}static eventName(h){return`${h}${this.EVENT_KEY}`}}const de=S=>{let h=S.getAttribute("data-bs-target");if(!h||h==="#"){let v=S.getAttribute("href");if(!v||!v.includes("#")&&!v.startsWith("."))return null;v.includes("#")&&!v.startsWith("#")&&(v=`#${v.split("#")[1]}`),h=v&&v!=="#"?n(v.trim()):null}return h},ae={find:(S,h=document.documentElement)=>[].concat(...Element.prototype.querySelectorAll.call(h,S)),findOne:(S,h=document.documentElement)=>Element.prototype.querySelector.call(h,S),children:(S,h)=>[].concat(...S.children).filter(v=>v.matches(h)),parents(S,h){const v=[];let A=S.parentNode.closest(h);for(;A;)v.push(A),A=A.parentNode.closest(h);return v},prev(S,h){let v=S.previousElementSibling;for(;v;){if(v.matches(h))return[v];v=v.previousElementSibling}return[]},next(S,h){let v=S.nextElementSibling;for(;v;){if(v.matches(h))return[v];v=v.nextElementSibling}return[]},focusableChildren(S){const h=["a","button","input","textarea","select","details","[tabindex]",'[contenteditable="true"]'].map(v=>`${v}:not([tabindex^="-"])`).join(",");return this.find(h,S).filter(v=>!l(v)&&a(v))},getSelectorFromElement(S){const h=de(S);return h&&ae.findOne(h)?h:null},getElementFromSelector(S){const h=de(S);return h?ae.findOne(h):null},getMultipleElementsFromSelector(S){const h=de(S);return h?ae.find(h):[]}},We=(S,h="hide")=>{const v=`click.dismiss${S.EVENT_KEY}`,A=S.NAME;I.on(document,v,`[data-bs-dismiss="${A}"]`,function(j){if(["A","AREA"].includes(this.tagName)&&j.preventDefault(),l(this))return;const Y=ae.getElementFromSelector(this)||this.closest(`.${A}`);S.getOrCreateInstance(Y)[h]()})},Ue=".bs.alert",Ae=`close${Ue}`,tt=`closed${Ue}`;class ke extends J{static get NAME(){return"alert"}close(){if(I.trigger(this._element,Ae).defaultPrevented)return;this._element.classList.remove("show");const h=this._element.classList.contains("fade");this._queueCallback(()=>this._destroyElement(),this._element,h)}_destroyElement(){this._element.remove(),I.trigger(this._element,tt),this.dispose()}static jQueryInterface(h){return this.each(function(){const v=ke.getOrCreateInstance(this);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h](this)}})}}We(ke,"close"),y(ke);const Q='[data-bs-toggle="button"]';class At extends J{static get NAME(){return"button"}toggle(){this._element.setAttribute("aria-pressed",this._element.classList.toggle("active"))}static jQueryInterface(h){return this.each(function(){const v=At.getOrCreateInstance(this);h==="toggle"&&v[h]()})}}I.on(document,"click.bs.button.data-api",Q,S=>{S.preventDefault();const h=S.target.closest(Q);At.getOrCreateInstance(h).toggle()}),y(At);const Fe=".bs.swipe",Ze=`touchstart${Fe}`,$e=`touchmove${Fe}`,dt=`touchend${Fe}`,nt=`pointerdown${Fe}`,it=`pointerup${Fe}`,Rt={endCallback:null,leftCallback:null,rightCallback:null},D={endCallback:"(function|null)",leftCallback:"(function|null)",rightCallback:"(function|null)"};class T extends Ce{constructor(h,v){super(),this._element=h,h&&T.isSupported()&&(this._config=this._getConfig(v),this._deltaX=0,this._supportPointerEvents=!!window.PointerEvent,this._initEvents())}static get Default(){return Rt}static get DefaultType(){return D}static get NAME(){return"swipe"}dispose(){I.off(this._element,Fe)}_start(h){this._supportPointerEvents?this._eventIsPointerPenTouch(h)&&(this._deltaX=h.clientX):this._deltaX=h.touches[0].clientX}_end(h){this._eventIsPointerPenTouch(h)&&(this._deltaX=h.clientX-this._deltaX),this._handleSwipe(),p(this._config.endCallback)}_move(h){this._deltaX=h.touches&&h.touches.length>1?0:h.touches[0].clientX-this._deltaX}_handleSwipe(){const h=Math.abs(this._deltaX);if(h<=40)return;const v=h/this._deltaX;this._deltaX=0,v&&p(v>0?this._config.rightCallback:this._config.leftCallback)}_initEvents(){this._supportPointerEvents?(I.on(this._element,nt,h=>this._start(h)),I.on(this._element,it,h=>this._end(h)),this._element.classList.add("pointer-event")):(I.on(this._element,Ze,h=>this._start(h)),I.on(this._element,$e,h=>this._move(h)),I.on(this._element,dt,h=>this._end(h)))}_eventIsPointerPenTouch(h){return this._supportPointerEvents&&(h.pointerType==="pen"||h.pointerType==="touch")}static isSupported(){return"ontouchstart"in document.documentElement||navigator.maxTouchPoints>0}}const se=".bs.carousel",ce=".data-api",ve="next",pe="prev",Ke="left",je="right",be=`slide${se}`,Ee=`slid${se}`,Je=`keydown${se}`,ye=`mouseenter${se}`,Nt=`mouseleave${se}`,ot=`dragstart${se}`,Ge=`load${se}${ce}`,De=`click${se}${ce}`,Be="carousel",O="active",ue=".active",Ie=".carousel-item",H=ue+Ie,B={ArrowLeft:je,ArrowRight:Ke},U={interval:5e3,keyboard:!0,pause:"hover",ride:!1,touch:!0,wrap:!0},z={interval:"(number|boolean)",keyboard:"boolean",pause:"(string|boolean)",ride:"(boolean|string)",touch:"boolean",wrap:"boolean"};class K extends J{constructor(h,v){super(h,v),this._interval=null,this._activeElement=null,this._isSliding=!1,this.touchTimeout=null,this._swipeHelper=null,this._indicatorsElement=ae.findOne(".carousel-indicators",this._element),this._addEventListeners(),this._config.ride===Be&&this.cycle()}static get Default(){return U}static get DefaultType(){return z}static get NAME(){return"carousel"}next(){this._slide(ve)}nextWhenVisible(){!document.hidden&&a(this._element)&&this.next()}prev(){this._slide(pe)}pause(){this._isSliding&&r(this._element),this._clearInterval()}cycle(){this._clearInterval(),this._updateInterval(),this._interval=setInterval(()=>this.nextWhenVisible(),this._config.interval)}_maybeEnableCycle(){this._config.ride&&(this._isSliding?I.one(this._element,Ee,()=>this.cycle()):this.cycle())}to(h){const v=this._getItems();if(h>v.length-1||h<0)return;if(this._isSliding)return void I.one(this._element,Ee,()=>this.to(h));const A=this._getItemIndex(this._getActive());if(A===h)return;const j=h>A?ve:pe;this._slide(j,v[h])}dispose(){this._swipeHelper&&this._swipeHelper.dispose(),super.dispose()}_configAfterMerge(h){return h.defaultInterval=h.interval,h}_addEventListeners(){this._config.keyboard&&I.on(this._element,Je,h=>this._keydown(h)),this._config.pause==="hover"&&(I.on(this._element,ye,()=>this.pause()),I.on(this._element,Nt,()=>this._maybeEnableCycle())),this._config.touch&&T.isSupported()&&this._addTouchEventListeners()}_addTouchEventListeners(){for(const v of ae.find(".carousel-item img",this._element))I.on(v,ot,A=>A.preventDefault());const h={leftCallback:()=>this._slide(this._directionToOrder(Ke)),rightCallback:()=>this._slide(this._directionToOrder(je)),endCallback:()=>{this._config.pause==="hover"&&(this.pause(),this.touchTimeout&&clearTimeout(this.touchTimeout),this.touchTimeout=setTimeout(()=>this._maybeEnableCycle(),500+this._config.interval))}};this._swipeHelper=new T(this._element,h)}_keydown(h){if(/input|textarea/i.test(h.target.tagName))return;const v=B[h.key];v&&(h.preventDefault(),this._slide(this._directionToOrder(v)))}_getItemIndex(h){return this._getItems().indexOf(h)}_setActiveIndicatorElement(h){if(!this._indicatorsElement)return;const v=ae.findOne(ue,this._indicatorsElement);v.classList.remove(O),v.removeAttribute("aria-current");const A=ae.findOne(`[data-bs-slide-to="${h}"]`,this._indicatorsElement);A&&(A.classList.add(O),A.setAttribute("aria-current","true"))}_updateInterval(){const h=this._activeElement||this._getActive();if(!h)return;const v=Number.parseInt(h.getAttribute("data-bs-interval"),10);this._config.interval=v||this._config.defaultInterval}_slide(h,v=null){if(this._isSliding)return;const A=this._getActive(),j=h===ve,Y=v||M(this._getItems(),A,j,this._config.wrap);if(Y===A)return;const oe=this._getItemIndex(Y),fe=Le=>I.trigger(this._element,Le,{relatedTarget:Y,direction:this._orderToDirection(h),from:this._getItemIndex(A),to:oe});if(fe(be).defaultPrevented||!A||!Y)return;const Me=!!this._interval;this.pause(),this._isSliding=!0,this._setActiveIndicatorElement(oe),this._activeElement=Y;const Oe=j?"carousel-item-start":"carousel-item-end",Ne=j?"carousel-item-next":"carousel-item-prev";Y.classList.add(Ne),d(Y),A.classList.add(Oe),Y.classList.add(Oe),this._queueCallback(()=>{Y.classList.remove(Oe,Ne),Y.classList.add(O),A.classList.remove(O,Ne,Oe),this._isSliding=!1,fe(Ee)},A,this._isAnimated()),Me&&this.cycle()}_isAnimated(){return this._element.classList.contains("slide")}_getActive(){return ae.findOne(H,this._element)}_getItems(){return ae.find(Ie,this._element)}_clearInterval(){this._interval&&(clearInterval(this._interval),this._interval=null)}_directionToOrder(h){return _()?h===Ke?pe:ve:h===Ke?ve:pe}_orderToDirection(h){return _()?h===pe?Ke:je:h===pe?je:Ke}static jQueryInterface(h){return this.each(function(){const v=K.getOrCreateInstance(this,h);if(typeof h!="number"){if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}}else v.to(h)})}}I.on(document,De,"[data-bs-slide], [data-bs-slide-to]",function(S){const h=ae.getElementFromSelector(this);if(!h||!h.classList.contains(Be))return;S.preventDefault();const v=K.getOrCreateInstance(h),A=this.getAttribute("data-bs-slide-to");return A?(v.to(A),void v._maybeEnableCycle()):Se.getDataAttribute(this,"slide")==="next"?(v.next(),void v._maybeEnableCycle()):(v.prev(),void v._maybeEnableCycle())}),I.on(window,Ge,()=>{const S=ae.find('[data-bs-ride="carousel"]');for(const h of S)K.getOrCreateInstance(h)}),y(K);const xe=".bs.collapse",ge=`show${xe}`,_e=`shown${xe}`,me=`hide${xe}`,we=`hidden${xe}`,ze=`click${xe}.data-api`,He="show",mt="collapse",Mt="collapsing",ft=`:scope .${mt} .${mt}`,wt='[data-bs-toggle="collapse"]',Vt={parent:null,toggle:!0},ln={parent:"(null|element)",toggle:"boolean"};class rn extends J{constructor(h,v){super(h,v),this._isTransitioning=!1,this._triggerArray=[];const A=ae.find(wt);for(const j of A){const Y=ae.getSelectorFromElement(j),oe=ae.find(Y).filter(fe=>fe===this._element);Y!==null&&oe.length&&this._triggerArray.push(j)}this._initializeChildren(),this._config.parent||this._addAriaAndCollapsedClass(this._triggerArray,this._isShown()),this._config.toggle&&this.toggle()}static get Default(){return Vt}static get DefaultType(){return ln}static get NAME(){return"collapse"}toggle(){this._isShown()?this.hide():this.show()}show(){if(this._isTransitioning||this._isShown())return;let h=[];if(this._config.parent&&(h=this._getFirstLevelChildren(".collapse.show, .collapse.collapsing").filter(j=>j!==this._element).map(j=>rn.getOrCreateInstance(j,{toggle:!1}))),h.length&&h[0]._isTransitioning||I.trigger(this._element,ge).defaultPrevented)return;for(const j of h)j.hide();const v=this._getDimension();this._element.classList.remove(mt),this._element.classList.add(Mt),this._element.style[v]=0,this._addAriaAndCollapsedClass(this._triggerArray,!0),this._isTransitioning=!0;const A=`scroll${v[0].toUpperCase()+v.slice(1)}`;this._queueCallback(()=>{this._isTransitioning=!1,this._element.classList.remove(Mt),this._element.classList.add(mt,He),this._element.style[v]="",I.trigger(this._element,_e)},this._element,!0),this._element.style[v]=`${this._element[A]}px`}hide(){if(this._isTransitioning||!this._isShown()||I.trigger(this._element,me).defaultPrevented)return;const h=this._getDimension();this._element.style[h]=`${this._element.getBoundingClientRect()[h]}px`,d(this._element),this._element.classList.add(Mt),this._element.classList.remove(mt,He);for(const v of this._triggerArray){const A=ae.getElementFromSelector(v);A&&!this._isShown(A)&&this._addAriaAndCollapsedClass([v],!1)}this._isTransitioning=!0,this._element.style[h]="",this._queueCallback(()=>{this._isTransitioning=!1,this._element.classList.remove(Mt),this._element.classList.add(mt),I.trigger(this._element,we)},this._element,!0)}_isShown(h=this._element){return h.classList.contains(He)}_configAfterMerge(h){return h.toggle=!!h.toggle,h.parent=o(h.parent),h}_getDimension(){return this._element.classList.contains("collapse-horizontal")?"width":"height"}_initializeChildren(){if(!this._config.parent)return;const h=this._getFirstLevelChildren(wt);for(const v of h){const A=ae.getElementFromSelector(v);A&&this._addAriaAndCollapsedClass([v],this._isShown(A))}}_getFirstLevelChildren(h){const v=ae.find(ft,this._config.parent);return ae.find(h,this._config.parent).filter(A=>!v.includes(A))}_addAriaAndCollapsedClass(h,v){if(h.length)for(const A of h)A.classList.toggle("collapsed",!v),A.setAttribute("aria-expanded",v)}static jQueryInterface(h){const v={};return typeof h=="string"&&/show|hide/.test(h)&&(v.toggle=!1),this.each(function(){const A=rn.getOrCreateInstance(this,v);if(typeof h=="string"){if(A[h]===void 0)throw new TypeError(`No method named "${h}"`);A[h]()}})}}I.on(document,ze,wt,function(S){(S.target.tagName==="A"||S.delegateTarget&&S.delegateTarget.tagName==="A")&&S.preventDefault();for(const h of ae.getMultipleElementsFromSelector(this))rn.getOrCreateInstance(h,{toggle:!1}).toggle()}),y(rn);var Xt="top",cn="bottom",un="right",R="left",Z="auto",ee=[Xt,cn,un,R],ie="start",te="end",Pe="clippingParents",Ve="viewport",qe="popper",et="reference",ut=ee.reduce(function(S,h){return S.concat([h+"-"+ie,h+"-"+te])},[]),rt=[].concat(ee,[Z]).reduce(function(S,h){return S.concat([h,h+"-"+ie,h+"-"+te])},[]),at="beforeRead",Gt="read",mn="afterRead",Kt="beforeMain",zn="main",kt="afterMain",ht="beforeWrite",Ir="write",Ft="afterWrite",li=[at,Gt,mn,Kt,zn,kt,ht,Ir,Ft];function Dn(S){return S?(S.nodeName||"").toLowerCase():null}function sn(S){if(S==null)return window;if(S.toString()!=="[object Window]"){var h=S.ownerDocument;return h&&h.defaultView||window}return S}function Yn(S){return S instanceof sn(S).Element||S instanceof Element}function Ct(S){return S instanceof sn(S).HTMLElement||S instanceof HTMLElement}function Kn(S){return typeof ShadowRoot<"u"&&(S instanceof sn(S).ShadowRoot||S instanceof ShadowRoot)}const er={name:"applyStyles",enabled:!0,phase:"write",fn:function(S){var h=S.state;Object.keys(h.elements).forEach(function(v){var A=h.styles[v]||{},j=h.attributes[v]||{},Y=h.elements[v];Ct(Y)&&Dn(Y)&&(Object.assign(Y.style,A),Object.keys(j).forEach(function(oe){var fe=j[oe];fe===!1?Y.removeAttribute(oe):Y.setAttribute(oe,fe===!0?"":fe)}))})},effect:function(S){var h=S.state,v={popper:{position:h.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};return Object.assign(h.elements.popper.style,v.popper),h.styles=v,h.elements.arrow&&Object.assign(h.elements.arrow.style,v.arrow),function(){Object.keys(h.elements).forEach(function(A){var j=h.elements[A],Y=h.attributes[A]||{},oe=Object.keys(h.styles.hasOwnProperty(A)?h.styles[A]:v[A]).reduce(function(fe,Me){return fe[Me]="",fe},{});Ct(j)&&Dn(j)&&(Object.assign(j.style,oe),Object.keys(Y).forEach(function(fe){j.removeAttribute(fe)}))})}},requires:["computeStyles"]};function Wt(S){return S.split("-")[0]}var Zn=Math.max,Or=Math.min,_i=Math.round;function Oa(){var S=navigator.userAgentData;return S!=null&&S.brands&&Array.isArray(S.brands)?S.brands.map(function(h){return h.brand+"/"+h.version}).join(" "):navigator.userAgent}function jc(){return!/^((?!chrome|android).)*safari/i.test(Oa())}function Nr(S,h,v){h===void 0&&(h=!1),v===void 0&&(v=!1);var A=S.getBoundingClientRect(),j=1,Y=1;h&&Ct(S)&&(j=S.offsetWidth>0&&_i(A.width)/S.offsetWidth||1,Y=S.offsetHeight>0&&_i(A.height)/S.offsetHeight||1);var oe=(Yn(S)?sn(S):window).visualViewport,fe=!jc()&&v,Me=(A.left+(fe&&oe?oe.offsetLeft:0))/j,Oe=(A.top+(fe&&oe?oe.offsetTop:0))/Y,Ne=A.width/j,Le=A.height/Y;return{width:Ne,height:Le,top:Oe,right:Me+Ne,bottom:Oe+Le,left:Me,x:Me,y:Oe}}function Na(S){var h=Nr(S),v=S.offsetWidth,A=S.offsetHeight;return Math.abs(h.width-v)<=1&&(v=h.width),Math.abs(h.height-A)<=1&&(A=h.height),{x:S.offsetLeft,y:S.offsetTop,width:v,height:A}}function qc(S,h){var v=h.getRootNode&&h.getRootNode();if(S.contains(h))return!0;if(v&&Kn(v)){var A=h;do{if(A&&S.isSameNode(A))return!0;A=A.parentNode||A.host}while(A)}return!1}function vi(S){return sn(S).getComputedStyle(S)}function Fp(S){return["table","td","th"].indexOf(Dn(S))>=0}function Ui(S){return((Yn(S)?S.ownerDocument:S.document)||window.document).documentElement}function _o(S){return Dn(S)==="html"?S:S.assignedSlot||S.parentNode||(Kn(S)?S.host:null)||Ui(S)}function Yc(S){return Ct(S)&&vi(S).position!=="fixed"?S.offsetParent:null}function ws(S){for(var h=sn(S),v=Yc(S);v&&Fp(v)&&vi(v).position==="static";)v=Yc(v);return v&&(Dn(v)==="html"||Dn(v)==="body"&&vi(v).position==="static")?h:v||function(A){var j=/firefox/i.test(Oa());if(/Trident/i.test(Oa())&&Ct(A)&&vi(A).position==="fixed")return null;var Y=_o(A);for(Kn(Y)&&(Y=Y.host);Ct(Y)&&["html","body"].indexOf(Dn(Y))<0;){var oe=vi(Y);if(oe.transform!=="none"||oe.perspective!=="none"||oe.contain==="paint"||["transform","perspective"].indexOf(oe.willChange)!==-1||j&&oe.willChange==="filter"||j&&oe.filter&&oe.filter!=="none")return Y;Y=Y.parentNode}return null}(S)||h}function Fa(S){return["top","bottom"].indexOf(S)>=0?"x":"y"}function Ts(S,h,v){return Zn(S,Or(h,v))}function Kc(S){return Object.assign({},{top:0,right:0,bottom:0,left:0},S)}function Zc(S,h){return h.reduce(function(v,A){return v[A]=S,v},{})}const Jc={name:"arrow",enabled:!0,phase:"main",fn:function(S){var h,v=S.state,A=S.name,j=S.options,Y=v.elements.arrow,oe=v.modifiersData.popperOffsets,fe=Wt(v.placement),Me=Fa(fe),Oe=[R,un].indexOf(fe)>=0?"height":"width";if(Y&&oe){var Ne=function(It,Pt){return Kc(typeof(It=typeof It=="function"?It(Object.assign({},Pt.rects,{placement:Pt.placement})):It)!="number"?It:Zc(It,ee))}(j.padding,v),Le=Na(Y),pt=Me==="y"?Xt:R,Qe=Me==="y"?cn:un,lt=v.rects.reference[Oe]+v.rects.reference[Me]-oe[Me]-v.rects.popper[Oe],st=oe[Me]-v.rects.reference[Me],ct=ws(Y),Dt=ct?Me==="y"?ct.clientHeight||0:ct.clientWidth||0:0,zt=lt/2-st/2,yt=Ne[pt],Tt=Dt-Le[Oe]-Ne[Qe],gt=Dt/2-Le[Oe]/2+zt,bt=Ts(yt,gt,Tt),Lt=Me;v.modifiersData[A]=((h={})[Lt]=bt,h.centerOffset=bt-gt,h)}},effect:function(S){var h=S.state,v=S.options.element,A=v===void 0?"[data-popper-arrow]":v;A!=null&&(typeof A!="string"||(A=h.elements.popper.querySelector(A)))&&qc(h.elements.popper,A)&&(h.elements.arrow=A)},requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};function Fr(S){return S.split("-")[1]}var Bp={top:"auto",right:"auto",bottom:"auto",left:"auto"};function Qc(S){var h,v=S.popper,A=S.popperRect,j=S.placement,Y=S.variation,oe=S.offsets,fe=S.position,Me=S.gpuAcceleration,Oe=S.adaptive,Ne=S.roundOffsets,Le=S.isFixed,pt=oe.x,Qe=pt===void 0?0:pt,lt=oe.y,st=lt===void 0?0:lt,ct=typeof Ne=="function"?Ne({x:Qe,y:st}):{x:Qe,y:st};Qe=ct.x,st=ct.y;var Dt=oe.hasOwnProperty("x"),zt=oe.hasOwnProperty("y"),yt=R,Tt=Xt,gt=window;if(Oe){var bt=ws(v),Lt="clientHeight",It="clientWidth";bt===sn(v)&&vi(bt=Ui(v)).position!=="static"&&fe==="absolute"&&(Lt="scrollHeight",It="scrollWidth"),(j===Xt||(j===R||j===un)&&Y===te)&&(Tt=cn,st-=(Le&&bt===gt&&gt.visualViewport?gt.visualViewport.height:bt[Lt])-A.height,st*=Me?1:-1),j!==R&&(j!==Xt&&j!==cn||Y!==te)||(yt=un,Qe-=(Le&&bt===gt&&gt.visualViewport?gt.visualViewport.width:bt[It])-A.width,Qe*=Me?1:-1)}var Pt,Zt=Object.assign({position:fe},Oe&&Bp),In=Ne===!0?function(Qn,yn){var Gn=Qn.x,Vn=Qn.y,jt=yn.devicePixelRatio||1;return{x:_i(Gn*jt)/jt||0,y:_i(Vn*jt)/jt||0}}({x:Qe,y:st},sn(v)):{x:Qe,y:st};return Qe=In.x,st=In.y,Me?Object.assign({},Zt,((Pt={})[Tt]=zt?"0":"",Pt[yt]=Dt?"0":"",Pt.transform=(gt.devicePixelRatio||1)<=1?"translate("+Qe+"px, "+st+"px)":"translate3d("+Qe+"px, "+st+"px, 0)",Pt)):Object.assign({},Zt,((h={})[Tt]=zt?st+"px":"",h[yt]=Dt?Qe+"px":"",h.transform="",h))}const Ba={name:"computeStyles",enabled:!0,phase:"beforeWrite",fn:function(S){var h=S.state,v=S.options,A=v.gpuAcceleration,j=A===void 0||A,Y=v.adaptive,oe=Y===void 0||Y,fe=v.roundOffsets,Me=fe===void 0||fe,Oe={placement:Wt(h.placement),variation:Fr(h.placement),popper:h.elements.popper,popperRect:h.rects.popper,gpuAcceleration:j,isFixed:h.options.strategy==="fixed"};h.modifiersData.popperOffsets!=null&&(h.styles.popper=Object.assign({},h.styles.popper,Qc(Object.assign({},Oe,{offsets:h.modifiersData.popperOffsets,position:h.options.strategy,adaptive:oe,roundOffsets:Me})))),h.modifiersData.arrow!=null&&(h.styles.arrow=Object.assign({},h.styles.arrow,Qc(Object.assign({},Oe,{offsets:h.modifiersData.arrow,position:"absolute",adaptive:!1,roundOffsets:Me})))),h.attributes.popper=Object.assign({},h.attributes.popper,{"data-popper-placement":h.placement})},data:{}};var vo={passive:!0};const ka={name:"eventListeners",enabled:!0,phase:"write",fn:function(){},effect:function(S){var h=S.state,v=S.instance,A=S.options,j=A.scroll,Y=j===void 0||j,oe=A.resize,fe=oe===void 0||oe,Me=sn(h.elements.popper),Oe=[].concat(h.scrollParents.reference,h.scrollParents.popper);return Y&&Oe.forEach(function(Ne){Ne.addEventListener("scroll",v.update,vo)}),fe&&Me.addEventListener("resize",v.update,vo),function(){Y&&Oe.forEach(function(Ne){Ne.removeEventListener("scroll",v.update,vo)}),fe&&Me.removeEventListener("resize",v.update,vo)}},data:{}};var kp={left:"right",right:"left",bottom:"top",top:"bottom"};function xo(S){return S.replace(/left|right|bottom|top/g,function(h){return kp[h]})}var zp={start:"end",end:"start"};function eu(S){return S.replace(/start|end/g,function(h){return zp[h]})}function za(S){var h=sn(S);return{scrollLeft:h.pageXOffset,scrollTop:h.pageYOffset}}function Ha(S){return Nr(Ui(S)).left+za(S).scrollLeft}function Ga(S){var h=vi(S),v=h.overflow,A=h.overflowX,j=h.overflowY;return/auto|scroll|overlay|hidden/.test(v+j+A)}function tu(S){return["html","body","#document"].indexOf(Dn(S))>=0?S.ownerDocument.body:Ct(S)&&Ga(S)?S:tu(_o(S))}function As(S,h){var v;h===void 0&&(h=[]);var A=tu(S),j=A===((v=S.ownerDocument)==null?void 0:v.body),Y=sn(A),oe=j?[Y].concat(Y.visualViewport||[],Ga(A)?A:[]):A,fe=h.concat(oe);return j?fe:fe.concat(As(_o(oe)))}function Va(S){return Object.assign({},S,{left:S.x,top:S.y,right:S.x+S.width,bottom:S.y+S.height})}function nu(S,h,v){return h===Ve?Va(function(A,j){var Y=sn(A),oe=Ui(A),fe=Y.visualViewport,Me=oe.clientWidth,Oe=oe.clientHeight,Ne=0,Le=0;if(fe){Me=fe.width,Oe=fe.height;var pt=jc();(pt||!pt&&j==="fixed")&&(Ne=fe.offsetLeft,Le=fe.offsetTop)}return{width:Me,height:Oe,x:Ne+Ha(A),y:Le}}(S,v)):Yn(h)?function(A,j){var Y=Nr(A,!1,j==="fixed");return Y.top=Y.top+A.clientTop,Y.left=Y.left+A.clientLeft,Y.bottom=Y.top+A.clientHeight,Y.right=Y.left+A.clientWidth,Y.width=A.clientWidth,Y.height=A.clientHeight,Y.x=Y.left,Y.y=Y.top,Y}(h,v):Va(function(A){var j,Y=Ui(A),oe=za(A),fe=(j=A.ownerDocument)==null?void 0:j.body,Me=Zn(Y.scrollWidth,Y.clientWidth,fe?fe.scrollWidth:0,fe?fe.clientWidth:0),Oe=Zn(Y.scrollHeight,Y.clientHeight,fe?fe.scrollHeight:0,fe?fe.clientHeight:0),Ne=-oe.scrollLeft+Ha(A),Le=-oe.scrollTop;return vi(fe||Y).direction==="rtl"&&(Ne+=Zn(Y.clientWidth,fe?fe.clientWidth:0)-Me),{width:Me,height:Oe,x:Ne,y:Le}}(Ui(S)))}function iu(S){var h,v=S.reference,A=S.element,j=S.placement,Y=j?Wt(j):null,oe=j?Fr(j):null,fe=v.x+v.width/2-A.width/2,Me=v.y+v.height/2-A.height/2;switch(Y){case Xt:h={x:fe,y:v.y-A.height};break;case cn:h={x:fe,y:v.y+v.height};break;case un:h={x:v.x+v.width,y:Me};break;case R:h={x:v.x-A.width,y:Me};break;default:h={x:v.x,y:v.y}}var Oe=Y?Fa(Y):null;if(Oe!=null){var Ne=Oe==="y"?"height":"width";switch(oe){case ie:h[Oe]=h[Oe]-(v[Ne]/2-A[Ne]/2);break;case te:h[Oe]=h[Oe]+(v[Ne]/2-A[Ne]/2)}}return h}function Br(S,h){h===void 0&&(h={});var v=h,A=v.placement,j=A===void 0?S.placement:A,Y=v.strategy,oe=Y===void 0?S.strategy:Y,fe=v.boundary,Me=fe===void 0?Pe:fe,Oe=v.rootBoundary,Ne=Oe===void 0?Ve:Oe,Le=v.elementContext,pt=Le===void 0?qe:Le,Qe=v.altBoundary,lt=Qe!==void 0&&Qe,st=v.padding,ct=st===void 0?0:st,Dt=Kc(typeof ct!="number"?ct:Zc(ct,ee)),zt=pt===qe?et:qe,yt=S.rects.popper,Tt=S.elements[lt?zt:pt],gt=function(yn,Gn,Vn,jt){var ci=Gn==="clippingParents"?function(Bt){var bn=As(_o(Bt)),Wn=["absolute","fixed"].indexOf(vi(Bt).position)>=0&&Ct(Bt)?ws(Bt):Bt;return Yn(Wn)?bn.filter(function(Ii){return Yn(Ii)&&qc(Ii,Wn)&&Dn(Ii)!=="body"}):[]}(yn):[].concat(Gn),ui=[].concat(ci,[Vn]),Hr=ui[0],hn=ui.reduce(function(Bt,bn){var Wn=nu(yn,bn,jt);return Bt.top=Zn(Wn.top,Bt.top),Bt.right=Or(Wn.right,Bt.right),Bt.bottom=Or(Wn.bottom,Bt.bottom),Bt.left=Zn(Wn.left,Bt.left),Bt},nu(yn,Hr,jt));return hn.width=hn.right-hn.left,hn.height=hn.bottom-hn.top,hn.x=hn.left,hn.y=hn.top,hn}(Yn(Tt)?Tt:Tt.contextElement||Ui(S.elements.popper),Me,Ne,oe),bt=Nr(S.elements.reference),Lt=iu({reference:bt,element:yt,strategy:"absolute",placement:j}),It=Va(Object.assign({},yt,Lt)),Pt=pt===qe?It:bt,Zt={top:gt.top-Pt.top+Dt.top,bottom:Pt.bottom-gt.bottom+Dt.bottom,left:gt.left-Pt.left+Dt.left,right:Pt.right-gt.right+Dt.right},In=S.modifiersData.offset;if(pt===qe&&In){var Qn=In[j];Object.keys(Zt).forEach(function(yn){var Gn=[un,cn].indexOf(yn)>=0?1:-1,Vn=[Xt,cn].indexOf(yn)>=0?"y":"x";Zt[yn]+=Qn[Vn]*Gn})}return Zt}function Hp(S,h){h===void 0&&(h={});var v=h,A=v.placement,j=v.boundary,Y=v.rootBoundary,oe=v.padding,fe=v.flipVariations,Me=v.allowedAutoPlacements,Oe=Me===void 0?rt:Me,Ne=Fr(A),Le=Ne?fe?ut:ut.filter(function(lt){return Fr(lt)===Ne}):ee,pt=Le.filter(function(lt){return Oe.indexOf(lt)>=0});pt.length===0&&(pt=Le);var Qe=pt.reduce(function(lt,st){return lt[st]=Br(S,{placement:st,boundary:j,rootBoundary:Y,padding:oe})[Wt(st)],lt},{});return Object.keys(Qe).sort(function(lt,st){return Qe[lt]-Qe[st]})}const ru={name:"flip",enabled:!0,phase:"main",fn:function(S){var h=S.state,v=S.options,A=S.name;if(!h.modifiersData[A]._skip){for(var j=v.mainAxis,Y=j===void 0||j,oe=v.altAxis,fe=oe===void 0||oe,Me=v.fallbackPlacements,Oe=v.padding,Ne=v.boundary,Le=v.rootBoundary,pt=v.altBoundary,Qe=v.flipVariations,lt=Qe===void 0||Qe,st=v.allowedAutoPlacements,ct=h.options.placement,Dt=Wt(ct),zt=Me||(Dt!==ct&&lt?function(Bt){if(Wt(Bt)===Z)return[];var bn=xo(Bt);return[eu(Bt),bn,eu(bn)]}(ct):[xo(ct)]),yt=[ct].concat(zt).reduce(function(Bt,bn){return Bt.concat(Wt(bn)===Z?Hp(h,{placement:bn,boundary:Ne,rootBoundary:Le,padding:Oe,flipVariations:lt,allowedAutoPlacements:st}):bn)},[]),Tt=h.rects.reference,gt=h.rects.popper,bt=new Map,Lt=!0,It=yt[0],Pt=0;Pt<yt.length;Pt++){var Zt=yt[Pt],In=Wt(Zt),Qn=Fr(Zt)===ie,yn=[Xt,cn].indexOf(In)>=0,Gn=yn?"width":"height",Vn=Br(h,{placement:Zt,boundary:Ne,rootBoundary:Le,altBoundary:pt,padding:Oe}),jt=yn?Qn?un:R:Qn?cn:Xt;Tt[Gn]>gt[Gn]&&(jt=xo(jt));var ci=xo(jt),ui=[];if(Y&&ui.push(Vn[In]<=0),fe&&ui.push(Vn[jt]<=0,Vn[ci]<=0),ui.every(function(Bt){return Bt})){It=Zt,Lt=!1;break}bt.set(Zt,ui)}if(Lt)for(var Hr=function(Bt){var bn=yt.find(function(Wn){var Ii=bt.get(Wn);if(Ii)return Ii.slice(0,Bt).every(function(Ro){return Ro})});if(bn)return It=bn,"break"},hn=lt?3:1;hn>0&&Hr(hn)!=="break";hn--);h.placement!==It&&(h.modifiersData[A]._skip=!0,h.placement=It,h.reset=!0)}},requiresIfExists:["offset"],data:{_skip:!1}};function su(S,h,v){return v===void 0&&(v={x:0,y:0}),{top:S.top-h.height-v.y,right:S.right-h.width+v.x,bottom:S.bottom-h.height+v.y,left:S.left-h.width-v.x}}function ou(S){return[Xt,un,cn,R].some(function(h){return S[h]>=0})}const au={name:"hide",enabled:!0,phase:"main",requiresIfExists:["preventOverflow"],fn:function(S){var h=S.state,v=S.name,A=h.rects.reference,j=h.rects.popper,Y=h.modifiersData.preventOverflow,oe=Br(h,{elementContext:"reference"}),fe=Br(h,{altBoundary:!0}),Me=su(oe,A),Oe=su(fe,j,Y),Ne=ou(Me),Le=ou(Oe);h.modifiersData[v]={referenceClippingOffsets:Me,popperEscapeOffsets:Oe,isReferenceHidden:Ne,hasPopperEscaped:Le},h.attributes.popper=Object.assign({},h.attributes.popper,{"data-popper-reference-hidden":Ne,"data-popper-escaped":Le})}},lu={name:"offset",enabled:!0,phase:"main",requires:["popperOffsets"],fn:function(S){var h=S.state,v=S.options,A=S.name,j=v.offset,Y=j===void 0?[0,0]:j,oe=rt.reduce(function(Ne,Le){return Ne[Le]=function(pt,Qe,lt){var st=Wt(pt),ct=[R,Xt].indexOf(st)>=0?-1:1,Dt=typeof lt=="function"?lt(Object.assign({},Qe,{placement:pt})):lt,zt=Dt[0],yt=Dt[1];return zt=zt||0,yt=(yt||0)*ct,[R,un].indexOf(st)>=0?{x:yt,y:zt}:{x:zt,y:yt}}(Le,h.rects,Y),Ne},{}),fe=oe[h.placement],Me=fe.x,Oe=fe.y;h.modifiersData.popperOffsets!=null&&(h.modifiersData.popperOffsets.x+=Me,h.modifiersData.popperOffsets.y+=Oe),h.modifiersData[A]=oe}},Wa={name:"popperOffsets",enabled:!0,phase:"read",fn:function(S){var h=S.state,v=S.name;h.modifiersData[v]=iu({reference:h.rects.reference,element:h.rects.popper,strategy:"absolute",placement:h.placement})},data:{}},cu={name:"preventOverflow",enabled:!0,phase:"main",fn:function(S){var h=S.state,v=S.options,A=S.name,j=v.mainAxis,Y=j===void 0||j,oe=v.altAxis,fe=oe!==void 0&&oe,Me=v.boundary,Oe=v.rootBoundary,Ne=v.altBoundary,Le=v.padding,pt=v.tether,Qe=pt===void 0||pt,lt=v.tetherOffset,st=lt===void 0?0:lt,ct=Br(h,{boundary:Me,rootBoundary:Oe,padding:Le,altBoundary:Ne}),Dt=Wt(h.placement),zt=Fr(h.placement),yt=!zt,Tt=Fa(Dt),gt=Tt==="x"?"y":"x",bt=h.modifiersData.popperOffsets,Lt=h.rects.reference,It=h.rects.popper,Pt=typeof st=="function"?st(Object.assign({},h.rects,{placement:h.placement})):st,Zt=typeof Pt=="number"?{mainAxis:Pt,altAxis:Pt}:Object.assign({mainAxis:0,altAxis:0},Pt),In=h.modifiersData.offset?h.modifiersData.offset[h.placement]:null,Qn={x:0,y:0};if(bt){if(Y){var yn,Gn=Tt==="y"?Xt:R,Vn=Tt==="y"?cn:un,jt=Tt==="y"?"height":"width",ci=bt[Tt],ui=ci+ct[Gn],Hr=ci-ct[Vn],hn=Qe?-It[jt]/2:0,Bt=zt===ie?Lt[jt]:It[jt],bn=zt===ie?-It[jt]:-Lt[jt],Wn=h.elements.arrow,Ii=Qe&&Wn?Na(Wn):{width:0,height:0},Ro=h.modifiersData["arrow#persistent"]?h.modifiersData["arrow#persistent"].padding:{top:0,right:0,bottom:0,left:0},Yu=Ro[Gn],Ku=Ro[Vn],Co=Ts(0,Lt[jt],Ii[jt]),gg=yt?Lt[jt]/2-hn-Co-Yu-Zt.mainAxis:Bt-Co-Yu-Zt.mainAxis,_g=yt?-Lt[jt]/2+hn+Co+Ku+Zt.mainAxis:bn+Co+Ku+Zt.mainAxis,il=h.elements.arrow&&ws(h.elements.arrow),vg=il?Tt==="y"?il.clientTop||0:il.clientLeft||0:0,Zu=(yn=In==null?void 0:In[Tt])!=null?yn:0,xg=ci+_g-Zu,Ju=Ts(Qe?Or(ui,ci+gg-Zu-vg):ui,ci,Qe?Zn(Hr,xg):Hr);bt[Tt]=Ju,Qn[Tt]=Ju-ci}if(fe){var Qu,yg=Tt==="x"?Xt:R,bg=Tt==="x"?cn:un,lr=bt[gt],Lo=gt==="y"?"height":"width",eh=lr+ct[yg],th=lr-ct[bg],rl=[Xt,R].indexOf(Dt)!==-1,nh=(Qu=In==null?void 0:In[gt])!=null?Qu:0,ih=rl?eh:lr-Lt[Lo]-It[Lo]-nh+Zt.altAxis,rh=rl?lr+Lt[Lo]+It[Lo]-nh-Zt.altAxis:th,sh=Qe&&rl?function(Sg,Mg,sl){var oh=Ts(Sg,Mg,sl);return oh>sl?sl:oh}(ih,lr,rh):Ts(Qe?ih:eh,lr,Qe?rh:th);bt[gt]=sh,Qn[gt]=sh-lr}h.modifiersData[A]=Qn}},requiresIfExists:["offset"]};function Gp(S,h,v){v===void 0&&(v=!1);var A,j,Y=Ct(h),oe=Ct(h)&&function(Le){var pt=Le.getBoundingClientRect(),Qe=_i(pt.width)/Le.offsetWidth||1,lt=_i(pt.height)/Le.offsetHeight||1;return Qe!==1||lt!==1}(h),fe=Ui(h),Me=Nr(S,oe,v),Oe={scrollLeft:0,scrollTop:0},Ne={x:0,y:0};return(Y||!Y&&!v)&&((Dn(h)!=="body"||Ga(fe))&&(Oe=(A=h)!==sn(A)&&Ct(A)?{scrollLeft:(j=A).scrollLeft,scrollTop:j.scrollTop}:za(A)),Ct(h)?((Ne=Nr(h,!0)).x+=h.clientLeft,Ne.y+=h.clientTop):fe&&(Ne.x=Ha(fe))),{x:Me.left+Oe.scrollLeft-Ne.x,y:Me.top+Oe.scrollTop-Ne.y,width:Me.width,height:Me.height}}function Vp(S){var h=new Map,v=new Set,A=[];function j(Y){v.add(Y.name),[].concat(Y.requires||[],Y.requiresIfExists||[]).forEach(function(oe){if(!v.has(oe)){var fe=h.get(oe);fe&&j(fe)}}),A.push(Y)}return S.forEach(function(Y){h.set(Y.name,Y)}),S.forEach(function(Y){v.has(Y.name)||j(Y)}),A}var uu={placement:"bottom",modifiers:[],strategy:"absolute"};function hu(){for(var S=arguments.length,h=new Array(S),v=0;v<S;v++)h[v]=arguments[v];return!h.some(function(A){return!(A&&typeof A.getBoundingClientRect=="function")})}function yo(S){S===void 0&&(S={});var h=S,v=h.defaultModifiers,A=v===void 0?[]:v,j=h.defaultOptions,Y=j===void 0?uu:j;return function(oe,fe,Me){Me===void 0&&(Me=Y);var Oe,Ne,Le={placement:"bottom",orderedModifiers:[],options:Object.assign({},uu,Y),modifiersData:{},elements:{reference:oe,popper:fe},attributes:{},styles:{}},pt=[],Qe=!1,lt={state:Le,setOptions:function(ct){var Dt=typeof ct=="function"?ct(Le.options):ct;st(),Le.options=Object.assign({},Y,Le.options,Dt),Le.scrollParents={reference:Yn(oe)?As(oe):oe.contextElement?As(oe.contextElement):[],popper:As(fe)};var zt,yt,Tt=function(gt){var bt=Vp(gt);return li.reduce(function(Lt,It){return Lt.concat(bt.filter(function(Pt){return Pt.phase===It}))},[])}((zt=[].concat(A,Le.options.modifiers),yt=zt.reduce(function(gt,bt){var Lt=gt[bt.name];return gt[bt.name]=Lt?Object.assign({},Lt,bt,{options:Object.assign({},Lt.options,bt.options),data:Object.assign({},Lt.data,bt.data)}):bt,gt},{}),Object.keys(yt).map(function(gt){return yt[gt]})));return Le.orderedModifiers=Tt.filter(function(gt){return gt.enabled}),Le.orderedModifiers.forEach(function(gt){var bt=gt.name,Lt=gt.options,It=Lt===void 0?{}:Lt,Pt=gt.effect;if(typeof Pt=="function"){var Zt=Pt({state:Le,name:bt,instance:lt,options:It});pt.push(Zt||function(){})}}),lt.update()},forceUpdate:function(){if(!Qe){var ct=Le.elements,Dt=ct.reference,zt=ct.popper;if(hu(Dt,zt)){Le.rects={reference:Gp(Dt,ws(zt),Le.options.strategy==="fixed"),popper:Na(zt)},Le.reset=!1,Le.placement=Le.options.placement,Le.orderedModifiers.forEach(function(Pt){return Le.modifiersData[Pt.name]=Object.assign({},Pt.data)});for(var yt=0;yt<Le.orderedModifiers.length;yt++)if(Le.reset!==!0){var Tt=Le.orderedModifiers[yt],gt=Tt.fn,bt=Tt.options,Lt=bt===void 0?{}:bt,It=Tt.name;typeof gt=="function"&&(Le=gt({state:Le,options:Lt,name:It,instance:lt})||Le)}else Le.reset=!1,yt=-1}}},update:(Oe=function(){return new Promise(function(ct){lt.forceUpdate(),ct(Le)})},function(){return Ne||(Ne=new Promise(function(ct){Promise.resolve().then(function(){Ne=void 0,ct(Oe())})})),Ne}),destroy:function(){st(),Qe=!0}};if(!hu(oe,fe))return lt;function st(){pt.forEach(function(ct){return ct()}),pt=[]}return lt.setOptions(Me).then(function(ct){!Qe&&Me.onFirstUpdate&&Me.onFirstUpdate(ct)}),lt}}var Wp=yo(),$p=yo({defaultModifiers:[ka,Wa,Ba,er]}),$a=yo({defaultModifiers:[ka,Wa,Ba,er,lu,ru,cu,Jc,au]});const du=Object.freeze(Object.defineProperty({__proto__:null,afterMain:kt,afterRead:mn,afterWrite:Ft,applyStyles:er,arrow:Jc,auto:Z,basePlacements:ee,beforeMain:Kt,beforeRead:at,beforeWrite:ht,bottom:cn,clippingParents:Pe,computeStyles:Ba,createPopper:$a,createPopperBase:Wp,createPopperLite:$p,detectOverflow:Br,end:te,eventListeners:ka,flip:ru,hide:au,left:R,main:zn,modifierPhases:li,offset:lu,placements:rt,popper:qe,popperGenerator:yo,popperOffsets:Wa,preventOverflow:cu,read:Gt,reference:et,right:un,start:ie,top:Xt,variationPlacements:ut,viewport:Ve,write:Ir},Symbol.toStringTag,{value:"Module"})),fu="dropdown",tr=".bs.dropdown",Xa=".data-api",Xp="ArrowUp",pu="ArrowDown",jp=`hide${tr}`,qp=`hidden${tr}`,Yp=`show${tr}`,Kp=`shown${tr}`,mu=`click${tr}${Xa}`,gu=`keydown${tr}${Xa}`,Zp=`keyup${tr}${Xa}`,kr="show",nr='[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)',Jp=`${nr}.${kr}`,bo=".dropdown-menu",Qp=_()?"top-end":"top-start",em=_()?"top-start":"top-end",tm=_()?"bottom-end":"bottom-start",nm=_()?"bottom-start":"bottom-end",im=_()?"left-start":"right-start",rm=_()?"right-start":"left-start",sm={autoClose:!0,boundary:"clippingParents",display:"dynamic",offset:[0,2],popperConfig:null,reference:"toggle"},om={autoClose:"(boolean|string)",boundary:"(string|element)",display:"string",offset:"(array|string|function)",popperConfig:"(null|object|function)",reference:"(string|element|object)"};class Jn extends J{constructor(h,v){super(h,v),this._popper=null,this._parent=this._element.parentNode,this._menu=ae.next(this._element,bo)[0]||ae.prev(this._element,bo)[0]||ae.findOne(bo,this._parent),this._inNavbar=this._detectNavbar()}static get Default(){return sm}static get DefaultType(){return om}static get NAME(){return fu}toggle(){return this._isShown()?this.hide():this.show()}show(){if(l(this._element)||this._isShown())return;const h={relatedTarget:this._element};if(!I.trigger(this._element,Yp,h).defaultPrevented){if(this._createPopper(),"ontouchstart"in document.documentElement&&!this._parent.closest(".navbar-nav"))for(const v of[].concat(...document.body.children))I.on(v,"mouseover",u);this._element.focus(),this._element.setAttribute("aria-expanded",!0),this._menu.classList.add(kr),this._element.classList.add(kr),I.trigger(this._element,Kp,h)}}hide(){if(l(this._element)||!this._isShown())return;const h={relatedTarget:this._element};this._completeHide(h)}dispose(){this._popper&&this._popper.destroy(),super.dispose()}update(){this._inNavbar=this._detectNavbar(),this._popper&&this._popper.update()}_completeHide(h){if(!I.trigger(this._element,jp,h).defaultPrevented){if("ontouchstart"in document.documentElement)for(const v of[].concat(...document.body.children))I.off(v,"mouseover",u);this._popper&&this._popper.destroy(),this._menu.classList.remove(kr),this._element.classList.remove(kr),this._element.setAttribute("aria-expanded","false"),Se.removeDataAttribute(this._menu,"popper"),I.trigger(this._element,qp,h)}}_getConfig(h){if(typeof(h=super._getConfig(h)).reference=="object"&&!s(h.reference)&&typeof h.reference.getBoundingClientRect!="function")throw new TypeError(`${fu.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`);return h}_createPopper(){if(du===void 0)throw new TypeError("Bootstrap's dropdowns require Popper (https://popper.js.org)");let h=this._element;this._config.reference==="parent"?h=this._parent:s(this._config.reference)?h=o(this._config.reference):typeof this._config.reference=="object"&&(h=this._config.reference);const v=this._getPopperConfig();this._popper=$a(h,this._menu,v)}_isShown(){return this._menu.classList.contains(kr)}_getPlacement(){const h=this._parent;if(h.classList.contains("dropend"))return im;if(h.classList.contains("dropstart"))return rm;if(h.classList.contains("dropup-center"))return"top";if(h.classList.contains("dropdown-center"))return"bottom";const v=getComputedStyle(this._menu).getPropertyValue("--bs-position").trim()==="end";return h.classList.contains("dropup")?v?em:Qp:v?nm:tm}_detectNavbar(){return this._element.closest(".navbar")!==null}_getOffset(){const{offset:h}=this._config;return typeof h=="string"?h.split(",").map(v=>Number.parseInt(v,10)):typeof h=="function"?v=>h(v,this._element):h}_getPopperConfig(){const h={placement:this._getPlacement(),modifiers:[{name:"preventOverflow",options:{boundary:this._config.boundary}},{name:"offset",options:{offset:this._getOffset()}}]};return(this._inNavbar||this._config.display==="static")&&(Se.setDataAttribute(this._menu,"popper","static"),h.modifiers=[{name:"applyStyles",enabled:!1}]),{...h,...p(this._config.popperConfig,[h])}}_selectMenuItem({key:h,target:v}){const A=ae.find(".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)",this._menu).filter(j=>a(j));A.length&&M(A,v,h===pu,!A.includes(v)).focus()}static jQueryInterface(h){return this.each(function(){const v=Jn.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}static clearMenus(h){if(h.button===2||h.type==="keyup"&&h.key!=="Tab")return;const v=ae.find(Jp);for(const A of v){const j=Jn.getInstance(A);if(!j||j._config.autoClose===!1)continue;const Y=h.composedPath(),oe=Y.includes(j._menu);if(Y.includes(j._element)||j._config.autoClose==="inside"&&!oe||j._config.autoClose==="outside"&&oe||j._menu.contains(h.target)&&(h.type==="keyup"&&h.key==="Tab"||/input|select|option|textarea|form/i.test(h.target.tagName)))continue;const fe={relatedTarget:j._element};h.type==="click"&&(fe.clickEvent=h),j._completeHide(fe)}}static dataApiKeydownHandler(h){const v=/input|textarea/i.test(h.target.tagName),A=h.key==="Escape",j=[Xp,pu].includes(h.key);if(!j&&!A||v&&!A)return;h.preventDefault();const Y=this.matches(nr)?this:ae.prev(this,nr)[0]||ae.next(this,nr)[0]||ae.findOne(nr,h.delegateTarget.parentNode),oe=Jn.getOrCreateInstance(Y);if(j)return h.stopPropagation(),oe.show(),void oe._selectMenuItem(h);oe._isShown()&&(h.stopPropagation(),oe.hide(),Y.focus())}}I.on(document,gu,nr,Jn.dataApiKeydownHandler),I.on(document,gu,bo,Jn.dataApiKeydownHandler),I.on(document,mu,Jn.clearMenus),I.on(document,Zp,Jn.clearMenus),I.on(document,mu,nr,function(S){S.preventDefault(),Jn.getOrCreateInstance(this).toggle()}),y(Jn);const _u="backdrop",vu="show",xu=`mousedown.bs.${_u}`,am={className:"modal-backdrop",clickCallback:null,isAnimated:!1,isVisible:!0,rootElement:"body"},lm={className:"string",clickCallback:"(function|null)",isAnimated:"boolean",isVisible:"boolean",rootElement:"(element|string)"};class yu extends Ce{constructor(h){super(),this._config=this._getConfig(h),this._isAppended=!1,this._element=null}static get Default(){return am}static get DefaultType(){return lm}static get NAME(){return _u}show(h){if(!this._config.isVisible)return void p(h);this._append();const v=this._getElement();this._config.isAnimated&&d(v),v.classList.add(vu),this._emulateAnimation(()=>{p(h)})}hide(h){this._config.isVisible?(this._getElement().classList.remove(vu),this._emulateAnimation(()=>{this.dispose(),p(h)})):p(h)}dispose(){this._isAppended&&(I.off(this._element,xu),this._element.remove(),this._isAppended=!1)}_getElement(){if(!this._element){const h=document.createElement("div");h.className=this._config.className,this._config.isAnimated&&h.classList.add("fade"),this._element=h}return this._element}_configAfterMerge(h){return h.rootElement=o(h.rootElement),h}_append(){if(this._isAppended)return;const h=this._getElement();this._config.rootElement.append(h),I.on(h,xu,()=>{p(this._config.clickCallback)}),this._isAppended=!0}_emulateAnimation(h){g(h,this._getElement(),this._config.isAnimated)}}const So=".bs.focustrap",cm=`focusin${So}`,um=`keydown.tab${So}`,bu="backward",hm={autofocus:!0,trapElement:null},dm={autofocus:"boolean",trapElement:"element"};class Su extends Ce{constructor(h){super(),this._config=this._getConfig(h),this._isActive=!1,this._lastTabNavDirection=null}static get Default(){return hm}static get DefaultType(){return dm}static get NAME(){return"focustrap"}activate(){this._isActive||(this._config.autofocus&&this._config.trapElement.focus(),I.off(document,So),I.on(document,cm,h=>this._handleFocusin(h)),I.on(document,um,h=>this._handleKeydown(h)),this._isActive=!0)}deactivate(){this._isActive&&(this._isActive=!1,I.off(document,So))}_handleFocusin(h){const{trapElement:v}=this._config;if(h.target===document||h.target===v||v.contains(h.target))return;const A=ae.focusableChildren(v);A.length===0?v.focus():this._lastTabNavDirection===bu?A[A.length-1].focus():A[0].focus()}_handleKeydown(h){h.key==="Tab"&&(this._lastTabNavDirection=h.shiftKey?bu:"forward")}}const Mu=".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",Eu=".sticky-top",Mo="padding-right",wu="margin-right";class ja{constructor(){this._element=document.body}getWidth(){const h=document.documentElement.clientWidth;return Math.abs(window.innerWidth-h)}hide(){const h=this.getWidth();this._disableOverFlow(),this._setElementAttributes(this._element,Mo,v=>v+h),this._setElementAttributes(Mu,Mo,v=>v+h),this._setElementAttributes(Eu,wu,v=>v-h)}reset(){this._resetElementAttributes(this._element,"overflow"),this._resetElementAttributes(this._element,Mo),this._resetElementAttributes(Mu,Mo),this._resetElementAttributes(Eu,wu)}isOverflowing(){return this.getWidth()>0}_disableOverFlow(){this._saveInitialAttribute(this._element,"overflow"),this._element.style.overflow="hidden"}_setElementAttributes(h,v,A){const j=this.getWidth();this._applyManipulationCallback(h,Y=>{if(Y!==this._element&&window.innerWidth>Y.clientWidth+j)return;this._saveInitialAttribute(Y,v);const oe=window.getComputedStyle(Y).getPropertyValue(v);Y.style.setProperty(v,`${A(Number.parseFloat(oe))}px`)})}_saveInitialAttribute(h,v){const A=h.style.getPropertyValue(v);A&&Se.setDataAttribute(h,v,A)}_resetElementAttributes(h,v){this._applyManipulationCallback(h,A=>{const j=Se.getDataAttribute(A,v);j!==null?(Se.removeDataAttribute(A,v),A.style.setProperty(v,j)):A.style.removeProperty(v)})}_applyManipulationCallback(h,v){if(s(h))v(h);else for(const A of ae.find(h,this._element))v(A)}}const Hn=".bs.modal",fm=`hide${Hn}`,pm=`hidePrevented${Hn}`,Tu=`hidden${Hn}`,Au=`show${Hn}`,mm=`shown${Hn}`,gm=`resize${Hn}`,_m=`click.dismiss${Hn}`,vm=`mousedown.dismiss${Hn}`,xm=`keydown.dismiss${Hn}`,ym=`click${Hn}.data-api`,Ru="modal-open",Cu="show",qa="modal-static",bm={backdrop:!0,focus:!0,keyboard:!0},Sm={backdrop:"(boolean|string)",focus:"boolean",keyboard:"boolean"};class ir extends J{constructor(h,v){super(h,v),this._dialog=ae.findOne(".modal-dialog",this._element),this._backdrop=this._initializeBackDrop(),this._focustrap=this._initializeFocusTrap(),this._isShown=!1,this._isTransitioning=!1,this._scrollBar=new ja,this._addEventListeners()}static get Default(){return bm}static get DefaultType(){return Sm}static get NAME(){return"modal"}toggle(h){return this._isShown?this.hide():this.show(h)}show(h){this._isShown||this._isTransitioning||I.trigger(this._element,Au,{relatedTarget:h}).defaultPrevented||(this._isShown=!0,this._isTransitioning=!0,this._scrollBar.hide(),document.body.classList.add(Ru),this._adjustDialog(),this._backdrop.show(()=>this._showElement(h)))}hide(){this._isShown&&!this._isTransitioning&&(I.trigger(this._element,fm).defaultPrevented||(this._isShown=!1,this._isTransitioning=!0,this._focustrap.deactivate(),this._element.classList.remove(Cu),this._queueCallback(()=>this._hideModal(),this._element,this._isAnimated())))}dispose(){I.off(window,Hn),I.off(this._dialog,Hn),this._backdrop.dispose(),this._focustrap.deactivate(),super.dispose()}handleUpdate(){this._adjustDialog()}_initializeBackDrop(){return new yu({isVisible:!!this._config.backdrop,isAnimated:this._isAnimated()})}_initializeFocusTrap(){return new Su({trapElement:this._element})}_showElement(h){document.body.contains(this._element)||document.body.append(this._element),this._element.style.display="block",this._element.removeAttribute("aria-hidden"),this._element.setAttribute("aria-modal",!0),this._element.setAttribute("role","dialog"),this._element.scrollTop=0;const v=ae.findOne(".modal-body",this._dialog);v&&(v.scrollTop=0),d(this._element),this._element.classList.add(Cu),this._queueCallback(()=>{this._config.focus&&this._focustrap.activate(),this._isTransitioning=!1,I.trigger(this._element,mm,{relatedTarget:h})},this._dialog,this._isAnimated())}_addEventListeners(){I.on(this._element,xm,h=>{h.key==="Escape"&&(this._config.keyboard?this.hide():this._triggerBackdropTransition())}),I.on(window,gm,()=>{this._isShown&&!this._isTransitioning&&this._adjustDialog()}),I.on(this._element,vm,h=>{I.one(this._element,_m,v=>{this._element===h.target&&this._element===v.target&&(this._config.backdrop!=="static"?this._config.backdrop&&this.hide():this._triggerBackdropTransition())})})}_hideModal(){this._element.style.display="none",this._element.setAttribute("aria-hidden",!0),this._element.removeAttribute("aria-modal"),this._element.removeAttribute("role"),this._isTransitioning=!1,this._backdrop.hide(()=>{document.body.classList.remove(Ru),this._resetAdjustments(),this._scrollBar.reset(),I.trigger(this._element,Tu)})}_isAnimated(){return this._element.classList.contains("fade")}_triggerBackdropTransition(){if(I.trigger(this._element,pm).defaultPrevented)return;const h=this._element.scrollHeight>document.documentElement.clientHeight,v=this._element.style.overflowY;v==="hidden"||this._element.classList.contains(qa)||(h||(this._element.style.overflowY="hidden"),this._element.classList.add(qa),this._queueCallback(()=>{this._element.classList.remove(qa),this._queueCallback(()=>{this._element.style.overflowY=v},this._dialog)},this._dialog),this._element.focus())}_adjustDialog(){const h=this._element.scrollHeight>document.documentElement.clientHeight,v=this._scrollBar.getWidth(),A=v>0;if(A&&!h){const j=_()?"paddingLeft":"paddingRight";this._element.style[j]=`${v}px`}if(!A&&h){const j=_()?"paddingRight":"paddingLeft";this._element.style[j]=`${v}px`}}_resetAdjustments(){this._element.style.paddingLeft="",this._element.style.paddingRight=""}static jQueryInterface(h,v){return this.each(function(){const A=ir.getOrCreateInstance(this,h);if(typeof h=="string"){if(A[h]===void 0)throw new TypeError(`No method named "${h}"`);A[h](v)}})}}I.on(document,ym,'[data-bs-toggle="modal"]',function(S){const h=ae.getElementFromSelector(this);["A","AREA"].includes(this.tagName)&&S.preventDefault(),I.one(h,Au,A=>{A.defaultPrevented||I.one(h,Tu,()=>{a(this)&&this.focus()})});const v=ae.findOne(".modal.show");v&&ir.getInstance(v).hide(),ir.getOrCreateInstance(h).toggle(this)}),We(ir),y(ir);const xi=".bs.offcanvas",Lu=".data-api",Mm=`load${xi}${Lu}`,Pu="show",Uu="showing",Du="hiding",Iu=".offcanvas.show",Em=`show${xi}`,wm=`shown${xi}`,Tm=`hide${xi}`,Ou=`hidePrevented${xi}`,Nu=`hidden${xi}`,Am=`resize${xi}`,Rm=`click${xi}${Lu}`,Cm=`keydown.dismiss${xi}`,Lm={backdrop:!0,keyboard:!0,scroll:!1},Pm={backdrop:"(boolean|string)",keyboard:"boolean",scroll:"boolean"};class yi extends J{constructor(h,v){super(h,v),this._isShown=!1,this._backdrop=this._initializeBackDrop(),this._focustrap=this._initializeFocusTrap(),this._addEventListeners()}static get Default(){return Lm}static get DefaultType(){return Pm}static get NAME(){return"offcanvas"}toggle(h){return this._isShown?this.hide():this.show(h)}show(h){this._isShown||I.trigger(this._element,Em,{relatedTarget:h}).defaultPrevented||(this._isShown=!0,this._backdrop.show(),this._config.scroll||new ja().hide(),this._element.setAttribute("aria-modal",!0),this._element.setAttribute("role","dialog"),this._element.classList.add(Uu),this._queueCallback(()=>{this._config.scroll&&!this._config.backdrop||this._focustrap.activate(),this._element.classList.add(Pu),this._element.classList.remove(Uu),I.trigger(this._element,wm,{relatedTarget:h})},this._element,!0))}hide(){this._isShown&&(I.trigger(this._element,Tm).defaultPrevented||(this._focustrap.deactivate(),this._element.blur(),this._isShown=!1,this._element.classList.add(Du),this._backdrop.hide(),this._queueCallback(()=>{this._element.classList.remove(Pu,Du),this._element.removeAttribute("aria-modal"),this._element.removeAttribute("role"),this._config.scroll||new ja().reset(),I.trigger(this._element,Nu)},this._element,!0)))}dispose(){this._backdrop.dispose(),this._focustrap.deactivate(),super.dispose()}_initializeBackDrop(){const h=!!this._config.backdrop;return new yu({className:"offcanvas-backdrop",isVisible:h,isAnimated:!0,rootElement:this._element.parentNode,clickCallback:h?()=>{this._config.backdrop!=="static"?this.hide():I.trigger(this._element,Ou)}:null})}_initializeFocusTrap(){return new Su({trapElement:this._element})}_addEventListeners(){I.on(this._element,Cm,h=>{h.key==="Escape"&&(this._config.keyboard?this.hide():I.trigger(this._element,Ou))})}static jQueryInterface(h){return this.each(function(){const v=yi.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h](this)}})}}I.on(document,Rm,'[data-bs-toggle="offcanvas"]',function(S){const h=ae.getElementFromSelector(this);if(["A","AREA"].includes(this.tagName)&&S.preventDefault(),l(this))return;I.one(h,Nu,()=>{a(this)&&this.focus()});const v=ae.findOne(Iu);v&&v!==h&&yi.getInstance(v).hide(),yi.getOrCreateInstance(h).toggle(this)}),I.on(window,Mm,()=>{for(const S of ae.find(Iu))yi.getOrCreateInstance(S).show()}),I.on(window,Am,()=>{for(const S of ae.find("[aria-modal][class*=show][class*=offcanvas-]"))getComputedStyle(S).position!=="fixed"&&yi.getOrCreateInstance(S).hide()}),We(yi),y(yi);const Fu={"*":["class","dir","id","lang","role",/^aria-[\w-]*$/i],a:["target","href","title","rel"],area:[],b:[],br:[],col:[],code:[],div:[],em:[],hr:[],h1:[],h2:[],h3:[],h4:[],h5:[],h6:[],i:[],img:["src","srcset","alt","title","width","height"],li:[],ol:[],p:[],pre:[],s:[],small:[],span:[],sub:[],sup:[],strong:[],u:[],ul:[]},Um=new Set(["background","cite","href","itemtype","longdesc","poster","src","xlink:href"]),Dm=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i,Im=(S,h)=>{const v=S.nodeName.toLowerCase();return h.includes(v)?!Um.has(v)||!!Dm.test(S.nodeValue):h.filter(A=>A instanceof RegExp).some(A=>A.test(v))},Om={allowList:Fu,content:{},extraClass:"",html:!1,sanitize:!0,sanitizeFn:null,template:"<div></div>"},Nm={allowList:"object",content:"object",extraClass:"(string|function)",html:"boolean",sanitize:"boolean",sanitizeFn:"(null|function)",template:"string"},Fm={entry:"(string|element|function|null)",selector:"(string|element)"};class Bm extends Ce{constructor(h){super(),this._config=this._getConfig(h)}static get Default(){return Om}static get DefaultType(){return Nm}static get NAME(){return"TemplateFactory"}getContent(){return Object.values(this._config.content).map(h=>this._resolvePossibleFunction(h)).filter(Boolean)}hasContent(){return this.getContent().length>0}changeContent(h){return this._checkContent(h),this._config.content={...this._config.content,...h},this}toHtml(){const h=document.createElement("div");h.innerHTML=this._maybeSanitize(this._config.template);for(const[j,Y]of Object.entries(this._config.content))this._setContent(h,Y,j);const v=h.children[0],A=this._resolvePossibleFunction(this._config.extraClass);return A&&v.classList.add(...A.split(" ")),v}_typeCheckConfig(h){super._typeCheckConfig(h),this._checkContent(h.content)}_checkContent(h){for(const[v,A]of Object.entries(h))super._typeCheckConfig({selector:v,entry:A},Fm)}_setContent(h,v,A){const j=ae.findOne(A,h);j&&((v=this._resolvePossibleFunction(v))?s(v)?this._putElementInTemplate(o(v),j):this._config.html?j.innerHTML=this._maybeSanitize(v):j.textContent=v:j.remove())}_maybeSanitize(h){return this._config.sanitize?function(v,A,j){if(!v.length)return v;if(j&&typeof j=="function")return j(v);const Y=new window.DOMParser().parseFromString(v,"text/html"),oe=[].concat(...Y.body.querySelectorAll("*"));for(const fe of oe){const Me=fe.nodeName.toLowerCase();if(!Object.keys(A).includes(Me)){fe.remove();continue}const Oe=[].concat(...fe.attributes),Ne=[].concat(A["*"]||[],A[Me]||[]);for(const Le of Oe)Im(Le,Ne)||fe.removeAttribute(Le.nodeName)}return Y.body.innerHTML}(h,this._config.allowList,this._config.sanitizeFn):h}_resolvePossibleFunction(h){return p(h,[this])}_putElementInTemplate(h,v){if(this._config.html)return v.innerHTML="",void v.append(h);v.textContent=h.textContent}}const km=new Set(["sanitize","allowList","sanitizeFn"]),Ya="fade",Eo="show",Bu=".modal",ku="hide.bs.modal",Rs="hover",Ka="focus",zm={AUTO:"auto",TOP:"top",RIGHT:_()?"left":"right",BOTTOM:"bottom",LEFT:_()?"right":"left"},Hm={allowList:Fu,animation:!0,boundary:"clippingParents",container:!1,customClass:"",delay:0,fallbackPlacements:["top","right","bottom","left"],html:!1,offset:[0,6],placement:"top",popperConfig:null,sanitize:!0,sanitizeFn:null,selector:!1,template:'<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',title:"",trigger:"hover focus"},Gm={allowList:"object",animation:"boolean",boundary:"(string|element)",container:"(string|element|boolean)",customClass:"(string|function)",delay:"(number|object)",fallbackPlacements:"array",html:"boolean",offset:"(array|string|function)",placement:"(string|function)",popperConfig:"(null|object|function)",sanitize:"boolean",sanitizeFn:"(null|function)",selector:"(string|boolean)",template:"string",title:"(string|element|function)",trigger:"string"};class rr extends J{constructor(h,v){if(du===void 0)throw new TypeError("Bootstrap's tooltips require Popper (https://popper.js.org)");super(h,v),this._isEnabled=!0,this._timeout=0,this._isHovered=null,this._activeTrigger={},this._popper=null,this._templateFactory=null,this._newContent=null,this.tip=null,this._setListeners(),this._config.selector||this._fixTitle()}static get Default(){return Hm}static get DefaultType(){return Gm}static get NAME(){return"tooltip"}enable(){this._isEnabled=!0}disable(){this._isEnabled=!1}toggleEnabled(){this._isEnabled=!this._isEnabled}toggle(){this._isEnabled&&(this._activeTrigger.click=!this._activeTrigger.click,this._isShown()?this._leave():this._enter())}dispose(){clearTimeout(this._timeout),I.off(this._element.closest(Bu),ku,this._hideModalHandler),this._element.getAttribute("data-bs-original-title")&&this._element.setAttribute("title",this._element.getAttribute("data-bs-original-title")),this._disposePopper(),super.dispose()}show(){if(this._element.style.display==="none")throw new Error("Please use show on visible elements");if(!this._isWithContent()||!this._isEnabled)return;const h=I.trigger(this._element,this.constructor.eventName("show")),v=(c(this._element)||this._element.ownerDocument.documentElement).contains(this._element);if(h.defaultPrevented||!v)return;this._disposePopper();const A=this._getTipElement();this._element.setAttribute("aria-describedby",A.getAttribute("id"));const{container:j}=this._config;if(this._element.ownerDocument.documentElement.contains(this.tip)||(j.append(A),I.trigger(this._element,this.constructor.eventName("inserted"))),this._popper=this._createPopper(A),A.classList.add(Eo),"ontouchstart"in document.documentElement)for(const Y of[].concat(...document.body.children))I.on(Y,"mouseover",u);this._queueCallback(()=>{I.trigger(this._element,this.constructor.eventName("shown")),this._isHovered===!1&&this._leave(),this._isHovered=!1},this.tip,this._isAnimated())}hide(){if(this._isShown()&&!I.trigger(this._element,this.constructor.eventName("hide")).defaultPrevented){if(this._getTipElement().classList.remove(Eo),"ontouchstart"in document.documentElement)for(const h of[].concat(...document.body.children))I.off(h,"mouseover",u);this._activeTrigger.click=!1,this._activeTrigger[Ka]=!1,this._activeTrigger[Rs]=!1,this._isHovered=null,this._queueCallback(()=>{this._isWithActiveTrigger()||(this._isHovered||this._disposePopper(),this._element.removeAttribute("aria-describedby"),I.trigger(this._element,this.constructor.eventName("hidden")))},this.tip,this._isAnimated())}}update(){this._popper&&this._popper.update()}_isWithContent(){return!!this._getTitle()}_getTipElement(){return this.tip||(this.tip=this._createTipElement(this._newContent||this._getContentForTemplate())),this.tip}_createTipElement(h){const v=this._getTemplateFactory(h).toHtml();if(!v)return null;v.classList.remove(Ya,Eo),v.classList.add(`bs-${this.constructor.NAME}-auto`);const A=(j=>{do j+=Math.floor(1e6*Math.random());while(document.getElementById(j));return j})(this.constructor.NAME).toString();return v.setAttribute("id",A),this._isAnimated()&&v.classList.add(Ya),v}setContent(h){this._newContent=h,this._isShown()&&(this._disposePopper(),this.show())}_getTemplateFactory(h){return this._templateFactory?this._templateFactory.changeContent(h):this._templateFactory=new Bm({...this._config,content:h,extraClass:this._resolvePossibleFunction(this._config.customClass)}),this._templateFactory}_getContentForTemplate(){return{".tooltip-inner":this._getTitle()}}_getTitle(){return this._resolvePossibleFunction(this._config.title)||this._element.getAttribute("data-bs-original-title")}_initializeOnDelegatedTarget(h){return this.constructor.getOrCreateInstance(h.delegateTarget,this._getDelegateConfig())}_isAnimated(){return this._config.animation||this.tip&&this.tip.classList.contains(Ya)}_isShown(){return this.tip&&this.tip.classList.contains(Eo)}_createPopper(h){const v=p(this._config.placement,[this,h,this._element]),A=zm[v.toUpperCase()];return $a(this._element,h,this._getPopperConfig(A))}_getOffset(){const{offset:h}=this._config;return typeof h=="string"?h.split(",").map(v=>Number.parseInt(v,10)):typeof h=="function"?v=>h(v,this._element):h}_resolvePossibleFunction(h){return p(h,[this._element])}_getPopperConfig(h){const v={placement:h,modifiers:[{name:"flip",options:{fallbackPlacements:this._config.fallbackPlacements}},{name:"offset",options:{offset:this._getOffset()}},{name:"preventOverflow",options:{boundary:this._config.boundary}},{name:"arrow",options:{element:`.${this.constructor.NAME}-arrow`}},{name:"preSetPlacement",enabled:!0,phase:"beforeMain",fn:A=>{this._getTipElement().setAttribute("data-popper-placement",A.state.placement)}}]};return{...v,...p(this._config.popperConfig,[v])}}_setListeners(){const h=this._config.trigger.split(" ");for(const v of h)if(v==="click")I.on(this._element,this.constructor.eventName("click"),this._config.selector,A=>{this._initializeOnDelegatedTarget(A).toggle()});else if(v!=="manual"){const A=v===Rs?this.constructor.eventName("mouseenter"):this.constructor.eventName("focusin"),j=v===Rs?this.constructor.eventName("mouseleave"):this.constructor.eventName("focusout");I.on(this._element,A,this._config.selector,Y=>{const oe=this._initializeOnDelegatedTarget(Y);oe._activeTrigger[Y.type==="focusin"?Ka:Rs]=!0,oe._enter()}),I.on(this._element,j,this._config.selector,Y=>{const oe=this._initializeOnDelegatedTarget(Y);oe._activeTrigger[Y.type==="focusout"?Ka:Rs]=oe._element.contains(Y.relatedTarget),oe._leave()})}this._hideModalHandler=()=>{this._element&&this.hide()},I.on(this._element.closest(Bu),ku,this._hideModalHandler)}_fixTitle(){const h=this._element.getAttribute("title");h&&(this._element.getAttribute("aria-label")||this._element.textContent.trim()||this._element.setAttribute("aria-label",h),this._element.setAttribute("data-bs-original-title",h),this._element.removeAttribute("title"))}_enter(){this._isShown()||this._isHovered?this._isHovered=!0:(this._isHovered=!0,this._setTimeout(()=>{this._isHovered&&this.show()},this._config.delay.show))}_leave(){this._isWithActiveTrigger()||(this._isHovered=!1,this._setTimeout(()=>{this._isHovered||this.hide()},this._config.delay.hide))}_setTimeout(h,v){clearTimeout(this._timeout),this._timeout=setTimeout(h,v)}_isWithActiveTrigger(){return Object.values(this._activeTrigger).includes(!0)}_getConfig(h){const v=Se.getDataAttributes(this._element);for(const A of Object.keys(v))km.has(A)&&delete v[A];return h={...v,...typeof h=="object"&&h?h:{}},h=this._mergeConfigObj(h),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}_configAfterMerge(h){return h.container=h.container===!1?document.body:o(h.container),typeof h.delay=="number"&&(h.delay={show:h.delay,hide:h.delay}),typeof h.title=="number"&&(h.title=h.title.toString()),typeof h.content=="number"&&(h.content=h.content.toString()),h}_getDelegateConfig(){const h={};for(const[v,A]of Object.entries(this._config))this.constructor.Default[v]!==A&&(h[v]=A);return h.selector=!1,h.trigger="manual",h}_disposePopper(){this._popper&&(this._popper.destroy(),this._popper=null),this.tip&&(this.tip.remove(),this.tip=null)}static jQueryInterface(h){return this.each(function(){const v=rr.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}}y(rr);const Vm={...rr.Default,content:"",offset:[0,8],placement:"right",template:'<div class="popover" role="tooltip"><div class="popover-arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>',trigger:"click"},Wm={...rr.DefaultType,content:"(null|string|element|function)"};class wo extends rr{static get Default(){return Vm}static get DefaultType(){return Wm}static get NAME(){return"popover"}_isWithContent(){return this._getTitle()||this._getContent()}_getContentForTemplate(){return{".popover-header":this._getTitle(),".popover-body":this._getContent()}}_getContent(){return this._resolvePossibleFunction(this._config.content)}static jQueryInterface(h){return this.each(function(){const v=wo.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}}y(wo);const Za=".bs.scrollspy",$m=`activate${Za}`,zu=`click${Za}`,Xm=`load${Za}.data-api`,zr="active",Ja="[href]",Hu=".nav-link",jm=`${Hu}, .nav-item > ${Hu}, .list-group-item`,qm={offset:null,rootMargin:"0px 0px -25%",smoothScroll:!1,target:null,threshold:[.1,.5,1]},Ym={offset:"(number|null)",rootMargin:"string",smoothScroll:"boolean",target:"element",threshold:"array"};class Cs extends J{constructor(h,v){super(h,v),this._targetLinks=new Map,this._observableSections=new Map,this._rootElement=getComputedStyle(this._element).overflowY==="visible"?null:this._element,this._activeTarget=null,this._observer=null,this._previousScrollData={visibleEntryTop:0,parentScrollTop:0},this.refresh()}static get Default(){return qm}static get DefaultType(){return Ym}static get NAME(){return"scrollspy"}refresh(){this._initializeTargetsAndObservables(),this._maybeEnableSmoothScroll(),this._observer?this._observer.disconnect():this._observer=this._getNewObserver();for(const h of this._observableSections.values())this._observer.observe(h)}dispose(){this._observer.disconnect(),super.dispose()}_configAfterMerge(h){return h.target=o(h.target)||document.body,h.rootMargin=h.offset?`${h.offset}px 0px -30%`:h.rootMargin,typeof h.threshold=="string"&&(h.threshold=h.threshold.split(",").map(v=>Number.parseFloat(v))),h}_maybeEnableSmoothScroll(){this._config.smoothScroll&&(I.off(this._config.target,zu),I.on(this._config.target,zu,Ja,h=>{const v=this._observableSections.get(h.target.hash);if(v){h.preventDefault();const A=this._rootElement||window,j=v.offsetTop-this._element.offsetTop;if(A.scrollTo)return void A.scrollTo({top:j,behavior:"smooth"});A.scrollTop=j}}))}_getNewObserver(){const h={root:this._rootElement,threshold:this._config.threshold,rootMargin:this._config.rootMargin};return new IntersectionObserver(v=>this._observerCallback(v),h)}_observerCallback(h){const v=oe=>this._targetLinks.get(`#${oe.target.id}`),A=oe=>{this._previousScrollData.visibleEntryTop=oe.target.offsetTop,this._process(v(oe))},j=(this._rootElement||document.documentElement).scrollTop,Y=j>=this._previousScrollData.parentScrollTop;this._previousScrollData.parentScrollTop=j;for(const oe of h){if(!oe.isIntersecting){this._activeTarget=null,this._clearActiveClass(v(oe));continue}const fe=oe.target.offsetTop>=this._previousScrollData.visibleEntryTop;if(Y&&fe){if(A(oe),!j)return}else Y||fe||A(oe)}}_initializeTargetsAndObservables(){this._targetLinks=new Map,this._observableSections=new Map;const h=ae.find(Ja,this._config.target);for(const v of h){if(!v.hash||l(v))continue;const A=ae.findOne(decodeURI(v.hash),this._element);a(A)&&(this._targetLinks.set(decodeURI(v.hash),v),this._observableSections.set(v.hash,A))}}_process(h){this._activeTarget!==h&&(this._clearActiveClass(this._config.target),this._activeTarget=h,h.classList.add(zr),this._activateParents(h),I.trigger(this._element,$m,{relatedTarget:h}))}_activateParents(h){if(h.classList.contains("dropdown-item"))ae.findOne(".dropdown-toggle",h.closest(".dropdown")).classList.add(zr);else for(const v of ae.parents(h,".nav, .list-group"))for(const A of ae.prev(v,jm))A.classList.add(zr)}_clearActiveClass(h){h.classList.remove(zr);const v=ae.find(`${Ja}.${zr}`,h);for(const A of v)A.classList.remove(zr)}static jQueryInterface(h){return this.each(function(){const v=Cs.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}})}}I.on(window,Xm,()=>{for(const S of ae.find('[data-bs-spy="scroll"]'))Cs.getOrCreateInstance(S)}),y(Cs);const sr=".bs.tab",Km=`hide${sr}`,Zm=`hidden${sr}`,Jm=`show${sr}`,Qm=`shown${sr}`,eg=`click${sr}`,tg=`keydown${sr}`,ng=`load${sr}`,ig="ArrowLeft",Gu="ArrowRight",rg="ArrowUp",Vu="ArrowDown",Qa="Home",Wu="End",or="active",$u="fade",el="show",Xu=".dropdown-toggle",tl=`:not(${Xu})`,ju='[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]',nl=`.nav-link${tl}, .list-group-item${tl}, [role="tab"]${tl}, ${ju}`,sg=`.${or}[data-bs-toggle="tab"], .${or}[data-bs-toggle="pill"], .${or}[data-bs-toggle="list"]`;class ar extends J{constructor(h){super(h),this._parent=this._element.closest('.list-group, .nav, [role="tablist"]'),this._parent&&(this._setInitialAttributes(this._parent,this._getChildren()),I.on(this._element,tg,v=>this._keydown(v)))}static get NAME(){return"tab"}show(){const h=this._element;if(this._elemIsActive(h))return;const v=this._getActiveElem(),A=v?I.trigger(v,Km,{relatedTarget:h}):null;I.trigger(h,Jm,{relatedTarget:v}).defaultPrevented||A&&A.defaultPrevented||(this._deactivate(v,h),this._activate(h,v))}_activate(h,v){h&&(h.classList.add(or),this._activate(ae.getElementFromSelector(h)),this._queueCallback(()=>{h.getAttribute("role")==="tab"?(h.removeAttribute("tabindex"),h.setAttribute("aria-selected",!0),this._toggleDropDown(h,!0),I.trigger(h,Qm,{relatedTarget:v})):h.classList.add(el)},h,h.classList.contains($u)))}_deactivate(h,v){h&&(h.classList.remove(or),h.blur(),this._deactivate(ae.getElementFromSelector(h)),this._queueCallback(()=>{h.getAttribute("role")==="tab"?(h.setAttribute("aria-selected",!1),h.setAttribute("tabindex","-1"),this._toggleDropDown(h,!1),I.trigger(h,Zm,{relatedTarget:v})):h.classList.remove(el)},h,h.classList.contains($u)))}_keydown(h){if(![ig,Gu,rg,Vu,Qa,Wu].includes(h.key))return;h.stopPropagation(),h.preventDefault();const v=this._getChildren().filter(j=>!l(j));let A;if([Qa,Wu].includes(h.key))A=v[h.key===Qa?0:v.length-1];else{const j=[Gu,Vu].includes(h.key);A=M(v,h.target,j,!0)}A&&(A.focus({preventScroll:!0}),ar.getOrCreateInstance(A).show())}_getChildren(){return ae.find(nl,this._parent)}_getActiveElem(){return this._getChildren().find(h=>this._elemIsActive(h))||null}_setInitialAttributes(h,v){this._setAttributeIfNotExists(h,"role","tablist");for(const A of v)this._setInitialAttributesOnChild(A)}_setInitialAttributesOnChild(h){h=this._getInnerElement(h);const v=this._elemIsActive(h),A=this._getOuterElement(h);h.setAttribute("aria-selected",v),A!==h&&this._setAttributeIfNotExists(A,"role","presentation"),v||h.setAttribute("tabindex","-1"),this._setAttributeIfNotExists(h,"role","tab"),this._setInitialAttributesOnTargetPanel(h)}_setInitialAttributesOnTargetPanel(h){const v=ae.getElementFromSelector(h);v&&(this._setAttributeIfNotExists(v,"role","tabpanel"),h.id&&this._setAttributeIfNotExists(v,"aria-labelledby",`${h.id}`))}_toggleDropDown(h,v){const A=this._getOuterElement(h);if(!A.classList.contains("dropdown"))return;const j=(Y,oe)=>{const fe=ae.findOne(Y,A);fe&&fe.classList.toggle(oe,v)};j(Xu,or),j(".dropdown-menu",el),A.setAttribute("aria-expanded",v)}_setAttributeIfNotExists(h,v,A){h.hasAttribute(v)||h.setAttribute(v,A)}_elemIsActive(h){return h.classList.contains(or)}_getInnerElement(h){return h.matches(nl)?h:ae.findOne(nl,h)}_getOuterElement(h){return h.closest(".nav-item, .list-group-item")||h}static jQueryInterface(h){return this.each(function(){const v=ar.getOrCreateInstance(this);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}})}}I.on(document,eg,ju,function(S){["A","AREA"].includes(this.tagName)&&S.preventDefault(),l(this)||ar.getOrCreateInstance(this).show()}),I.on(window,ng,()=>{for(const S of ae.find(sg))ar.getOrCreateInstance(S)}),y(ar);const Di=".bs.toast",og=`mouseover${Di}`,ag=`mouseout${Di}`,lg=`focusin${Di}`,cg=`focusout${Di}`,ug=`hide${Di}`,hg=`hidden${Di}`,dg=`show${Di}`,fg=`shown${Di}`,qu="hide",To="show",Ao="showing",pg={animation:"boolean",autohide:"boolean",delay:"number"},mg={animation:!0,autohide:!0,delay:5e3};class Ls extends J{constructor(h,v){super(h,v),this._timeout=null,this._hasMouseInteraction=!1,this._hasKeyboardInteraction=!1,this._setListeners()}static get Default(){return mg}static get DefaultType(){return pg}static get NAME(){return"toast"}show(){I.trigger(this._element,dg).defaultPrevented||(this._clearTimeout(),this._config.animation&&this._element.classList.add("fade"),this._element.classList.remove(qu),d(this._element),this._element.classList.add(To,Ao),this._queueCallback(()=>{this._element.classList.remove(Ao),I.trigger(this._element,fg),this._maybeScheduleHide()},this._element,this._config.animation))}hide(){this.isShown()&&(I.trigger(this._element,ug).defaultPrevented||(this._element.classList.add(Ao),this._queueCallback(()=>{this._element.classList.add(qu),this._element.classList.remove(Ao,To),I.trigger(this._element,hg)},this._element,this._config.animation)))}dispose(){this._clearTimeout(),this.isShown()&&this._element.classList.remove(To),super.dispose()}isShown(){return this._element.classList.contains(To)}_maybeScheduleHide(){this._config.autohide&&(this._hasMouseInteraction||this._hasKeyboardInteraction||(this._timeout=setTimeout(()=>{this.hide()},this._config.delay)))}_onInteraction(h,v){switch(h.type){case"mouseover":case"mouseout":this._hasMouseInteraction=v;break;case"focusin":case"focusout":this._hasKeyboardInteraction=v}if(v)return void this._clearTimeout();const A=h.relatedTarget;this._element===A||this._element.contains(A)||this._maybeScheduleHide()}_setListeners(){I.on(this._element,og,h=>this._onInteraction(h,!0)),I.on(this._element,ag,h=>this._onInteraction(h,!1)),I.on(this._element,lg,h=>this._onInteraction(h,!0)),I.on(this._element,cg,h=>this._onInteraction(h,!1))}_clearTimeout(){clearTimeout(this._timeout),this._timeout=null}static jQueryInterface(h){return this.each(function(){const v=Ls.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h](this)}})}}return We(Ls),y(Ls),{Alert:ke,Button:At,Carousel:K,Collapse:rn,Dropdown:Jn,Modal:ir,Offcanvas:yi,Popover:wo,ScrollSpy:Cs,Tab:ar,Toast:Ls,Tooltip:rr}});const Ys=[0,1,0],Ks=[0,0,1];function ls(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]}function Tg(i,e,t,n){return i*n*n+e*n+t}function Xl(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Zs(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function jl(i){return Math.round(i*1e6)/1e6}function Ag(i){return i*Math.PI/180}function Rg(i){return i*180/Math.PI}function ql(i){const e=Math.sqrt(i.reduce((t,n)=>t+n*n,0));return i.map(t=>t/e)}function Cg(i){const[e,t,n,r,s,o,a,l,c]=i,u=(e+s+c-1)/2,[d,f]=function(){const m=jl(u);if(m===0)return[90,1];if(m===1)return[0,0];if(m===-1)return[180,0];const _=Math.acos(m);return[Rg(_),Math.sin(_)]}();if(f!==0){const m=l-o,_=n-a,y=r-t;return[ql([m,_,y]),d]}else{const m=[[e+1,t,n],[t,s+1,o],[n,o,c+1]].find(_=>_.some(y=>y!==0))||[0,0,0];return[ql(m),d]}}function ah(i){const[e,t,n,r]=[...ql(i[0]),i[1]%360],[s,o]=function(){if(r===0)return[1,0];if(r===180)return[-1,0];if(r===90)return[0,1];const l=Ag(r);return[Math.cos(l),Math.sin(l)]}(),a=1-s;return[e*e*a+s,e*t*a-n*o,e*n*a+t*o,t*e*a+n*o,t*t*a+s,t*n*a-e*o,n*e*a-t*o,n*t*a+e*o,n*n*a+s]}function lh(i,e,t){let n=Xl(i,e);if(n>0)return[1,0,0,0,1,0,0,0,1];if(n<0){if(Xl(i,t)!==0)throw new Error("ref axis must be orthogonal to v1");return ah([t,180])}return ah([Zs(i,e),90])}function Lg(i,e){const[t,n,r,s,o,a,l,c,u]=i,[d,f,m,_,y,p,g,M,x]=e;return[t*d+n*_+r*g,t*f+n*y+r*M,t*m+n*p+r*x,s*d+o*_+a*g,s*f+o*y+a*M,s*m+o*p+a*x,l*d+c*_+u*g,l*f+c*y+u*M,l*m+c*p+u*x]}function Pg(i,e){const[t,n,r,s,o,a,l,c,u]=i,[d,f,m]=e;return[t*d+n*f+r*m,s*d+o*f+a*m,l*d+c*f+u*m]}function Ug(i,e,t,n){const r=lh(i,t,e),s=Pg(r,e),o=lh(s,n,Xl(s,i)===0?i:e),a=Lg(o,r);return Cg(a)}function Dg(i,e,t,n){const r=Ug(Ys,Ks,i,e);r[1]=-r[1];const[s,o,a]=t.map(p=>p===0?-1:p===n-1?1:0),[l,c,u]=r[0],d=[s*l,o*c,a*u];d.filter(p=>p<0).length>d.filter(p=>p>0).length&&(r[0]=r[0].map(p=>p===0?0:-p),r[1]=-r[1]);const[f,m,_]=r[0],y=f!==0?1/Math.abs(f):m!==0?1/Math.abs(m):_!==0?1/Math.abs(_):1;return r[0]=r[0].map(p=>jl(p*y)),r[1]=jl(r[1]),r[1]===-180&&(r[1]=180),r}function ol(i,e,t){const[n,r,s]=i,o=(t%360+360)%360,a=o===90?1:o===270?-1:0,l=o===0?1:o===180?-1:0,u=[[1,0,0,0,l,-a,0,a,l],[l,0,a,0,1,0,-a,0,l],[l,-a,0,a,l,0,0,0,1]][e];return[u[0]*n+u[1]*r+u[2]*s,u[3]*n+u[4]*r+u[5]*s,u[6]*n+u[7]*r+u[8]*s]}function ch(i,e,t){const[n,r,s]=t;if(r===1)return i;if(s===1)return e;if(n===-1)return Zs(e,i);if(n===1)return Zs(i,e);if(s===-1)return e.map(o=>-o);if(r===-1)return i.map(o=>-o);throw new Error("unreachable")}function Ig(i){const[e,t,n,r]=i;return[e,-t,n,r]}function uh(i,e){const t={R:[0,-90,-1],L:[0,90,1],U:[1,-90,-1],D:[1,90,1],F:[2,-90,-1],B:[2,90,1],M:[0,90,2],E:[1,90,2],S:[2,-90,2],x:[0,-90,0],y:[1,-90,0],z:[2,-90,0]},n=i.match(/^([0-9]+)?(-([0-9]+))?([A-Za-z])(w?)([0-9]+)?(')?$/);if(!n)throw new SyntaxError(`Invalid move "${i}".`);let r=n[4],s=!1;(n[5]==="w"||"rludbfmes".indexOf(r)>=0)&&(r=r.toUpperCase(),s=!0);let o=0,a=1,l=n[1],c=n[3];if(c?(o=parseInt(l||"1")-1,a=parseInt(c)):s?(o=0,a=parseInt(l||"2")):(o=parseInt(l||"1")-1,a=o+1),!t[r])throw new SyntaxError(`Invalid move "${i}".`);const[u,d,f]=t[r],m=n[7]?-1:1,_=n[6]?parseInt(n[6]):1,y=d*m*_;let p=0,g=0;switch(f){case 1:p=o,g=a;break;case-1:g=e-o,p=e-a;break;case 0:p=0,g=e;break;case 2:{const M=s?e-2:1,x=(e-M)%2===1?M+1:M;p=(e-x)/2,g=p+x;break}}return[u,y,p,g]}function ua(i,e,t=!1){try{return ha(i,e,t)}catch(n){if(!(n instanceof SyntaxError))throw n;return i=i.replace(new RegExp("(?<! )([rludfbxyzmes])","ig")," $1"),ha(i,e,t)}}function ha(i,e,t){let n=0,r=0;const s=[],o=a=>a&&Ig(a);for(;;){if(i[r]===" "||r>=i.length){const a=i.slice(n,r).trim();if(a.length>0&&s.push(uh(a,e)),r>=i.length)break;for(t&&i[r+1]===" "&&s.push(null);i[r+1]===" ";)r++;r++,n=r;continue}if(i[r]===","||i[r]===":"){const a=i.slice(n,r).trim();a.length>0&&s.push(uh(a,e));const l=ha(i.slice(r+1),e,t);return i[r]===","?[...s,...l,...s.reverse().map(o),...l.reverse().map(o)]:[...s,...l,...s.reverse().map(o)]}if(i[r]==="["||i[r]==="("){const a=i[r],l=i[r]==="["?"]":")";let c=1,u=r+1;for(;u<i.length&&(i[u]===a&&c++,i[u]===l&&c--,c!==0);)u++;if(c)throw new SyntaxError(`Missing "${l}" after "${a}".`);let d=ha(i.slice(r+1,u),e,t);u++,u<i.length&&i[u]=="'"&&(u++,d=d.reverse().map(o));let f=1;if(u<i.length){let m=u;for(;m<i.length&&i[m]>="0"&&i[m]<="9";)m++;m>u&&(f=parseInt(i.slice(u,m))),u=m}for(let m=0;m<f;m++)s.push(...d);r=u,n=r;continue}r++}return s}const Og=3,hh=6;function Ng(i,e){const t=n=>{const r=[],s=n[0][0];let o=-1,a=0;for(let l=0;l<i;l++){let c=0;for(const u of n){const[d,f,m,_]=u;l>=m&&l<_&&(c+=f)}c=(c%360+360)%360,c!==a&&(o>=0&&a!==0&&r.push([s,a,o,l]),o=l,a=c)}return o>=0&&a!==0&&r.push([s,a,o,i]),r};for(e=e.filter(n=>n[1]%360!==0);;){const n=[];for(let r=0;r<e.length;){const s=e[r][0];let o=r+1;for(;o<e.length&&e[o][0]===s;o++);o===r+1?n.push(e[r]):n.push(...t(e.slice(r,o))),r=o}if(e.length===n.length&&e.every((r,s)=>r.every((o,a)=>o===n[s][a])))return n;e=n}}function Fg(i,e,t,n,r){const s=(t/90%4+4)%4-2,o=l=>l===0?"2":l===1?"'":"";if(n===0&&r===i)return"xyz"[e].toLowerCase()+o(-s);const a="MES"[e];if(n*2===i-1&&r===n+1)return a+o(a==="S"?-s:s);if(n===1&&r===i-1)return a.toLowerCase()+o(a==="S"?-s:s);if(n+r>=i){const l="RUF"[e],c=i-r,u=i-n;return(u===1?"":u===c+1?`${c+1}`:`${c+1}-${u}`)+l+o(-s)}else{const l="LDB"[e],c=n,u=r;return(u===1?"":u===c+1?`${c+1}`:`${c+1}-${u}`)+l+o(s)}}function da(i,e){const t=[];for(const n of e){const[r,s,o,a]=n;s%360!==0&&t.push(Fg(i,r,s,o,a))}return t.join(" ")}function Bg(i,e,t){let{position:n,T:r,F:s}=i;for(const[o,a,l,c]of e)if(n[o]>=l&&n[o]<c){const[u,d,f]=n;s=ol(s,o,a),r=ol(r,o,a);const m=(t-1)/2,[_,y,p]=ol([u-m,d-m,f-m],o,a);n=[_+m,y+m,p+m]}return{position:n,T:r,F:s}}function Yl(i,e){const t=ps(e,i);if(t.length===3){const[n,r,s]=t.map(l=>l.face),o=["U","F","R","L","B","D"],a=(l,c,u)=>l+o.filter(d=>d===c||d===u).join("");return[a(n,r,s),a(r,s,n),a(s,n,r)]}else if(t.length===2){const[n,r]=t,s=(o,a)=>{const l=n.a===0||n.a===i-1?n.b:n.a;return o.face+a.face+(l*2===i-1?"":l+1)};return[s(n,r),s(r,n)]}else{const n=t[0],r=`${n.a+1}`,s=`${n.b+1}`,o=r.length+s.length===2?"":"-";return[n.face+r+o+s]}}function kg(i){let e=Ys,t=Ks;for(let n=1;;n++){for(const r of i)e=ch(r.nT,r.nF,e),t=ch(r.nT,r.nF,t);if(ls(e,Ys)&&ls(t,Ks))return n}}function zg(i){const e=(r,s)=>{for(;s;){const o=s;s=r%s,r=o}return r},t=(r,s)=>r*s/e(r,s);let n=1;for(const r of i){const s=kg(r);n=t(n,s*r.length)}return n}function ff(i,e,t=!1){if(!t||!i.includes("  "))return da(e,ua(i,e));const n=[[]];for(const r of ua(i.trim(),e,!0))r?n[n.length-1].push(r):n.push([]);return n.map(r=>da(e,r)).filter(Boolean).join("  ")}function uo(i,e=3,t=!1,n=""){const r=ua(i,e),o=[...ua(n,e),...r],a={},l=[],c=(u,d,f)=>{if(u*e*e+d*e+f in a)return;let _={position:[u,d,f],T:Ys,F:Ks};const y=[];for(;;){let p=Bg(_,o,e);if(a[Tg(...p.position,e)]=!0,!ls(p.position,_.position)||!ls(p.T,_.T)||!ls(p.F,_.F)){const g=Dg(p.T,p.F,_.position,e);y.push({p1:_.position,p2:p.position,nT:p.T,nF:p.F,rotation:g})}if(ls(p.position,[u,d,f]))break;_={position:p.position,T:Ys,F:Ks}}y.length>0&&l.push(y)};if(t)for(let u=0;u<e;u++)for(let d=0;d<e;d++)for(let f=0;f<e;f++)c(u,d,f);else{for(let u=0;u<e;u++)for(let d=0;d<e;d++)c(u,d,0),c(u,d,e-1);for(let u=0;u<e;u++)for(let d=1;d<e-1;d++)c(u,0,d),c(u,e-1,d);for(let u=1;u<e-1;u++)for(let d=1;d<e-1;d++)c(0,u,d),c(e-1,u,d)}return{N:e,alg:i,regulatedAlg:da(e,r),simplifiedAlg:da(e,Ng(e,r)),ops:r,cycles:l.map(u=>u.map(d=>d.p1)).filter(u=>u.length>1),rotates:l.filter(u=>u.length===1).map(u=>({unit:{position:u[0].p1,T:u[0].nT,F:u[0].nF},degree:u[0].rotation[1]})),permutations:l,order:zg(l),getAllFacesColors:function(){return Vg(this)}}}function ps(i,e){const[t,n,r]=i,s=[];return n===e-1&&s.push({face:"U",a:t,b:r}),r===e-1&&s.push({face:"F",a:t,b:e-1-n}),t===e-1&&s.push({face:"R",a:e-1-r,b:e-1-n}),t===0&&s.push({face:"L",a:r,b:e-1-n}),n===0&&s.push({face:"D",a:t,b:e-1-r}),r===0&&s.push({face:"B",a:e-1-t,b:e-1-n}),s}function Hg(i,e){const{face:t,a:n,b:r}=i;switch(t){case"U":return[n,e-1,r];case"F":return[n,e-1-r,e-1];case"R":return[e-1,e-1-r,e-1-n];case"B":return[e-1-n,e-1-r,0];case"L":return[0,e-1-r,n];case"D":return[n,0,e-1-r]}}function Aa(i,e){const t=(a,l,c=["U","F","R","L","B","D"])=>{if(a.length===0)return c;const u={U:0,D:0,F:0,B:0,L:0,R:0};for(const f of a)for(const m of ps(f,l))u[m.face]++;const d=[...c].sort((f,m)=>u[m]-u[f])[0];return[d,...t(a.filter(f=>ps(f,l).every(m=>m.face!==d)),l,c.filter(f=>f!==d))]},n=(a,l)=>{for(const c of l)for(const u of a)if(u.face===c)return u;throw new Error("unreachable")},r=(a,l,c)=>{const u=n(ps(a,l),c),d=Yl(l,a).find(f=>f[0]===u.face);return{point:a,facePoint:u,name:d}},s=t(i.map(a=>a.map(l=>l.p1)).flat(),e),o=[];for(const a of i){const l=t(a.map(c=>c.p1),e,[...s]);o.push(a.map(c=>({...c,p1:r(c.p1,e,l),p2:r(c.p2,e,l)})))}return o}function Sc(i){return{U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]}[i]}function Gg(i){const[e,t,n]=i;if(e===-1)return"L";if(e===1)return"R";if(t===-1)return"D";if(t===1)return"U";if(n===-1)return"B";if(n===1)return"F";throw new Error("unreachable")}function Vg(i){const e={U:[],F:[],R:[],L:[],D:[],B:[]},t=(n,r,s)=>{let o=[0,0,0];switch(s){case"U":o=n;break;case"F":o=r;break;case"L":o=Zs(r,n);break;case"R":o=Zs(n,r);break;case"B":o=r.map(l=>-l);break;case"D":o=n.map(l=>-l);break}return Gg(o)};for(const n of i.permutations)for(const r of n){const s=ps(r.p1,i.N),o=ps(r.p2,i.N);for(const a of s){const l=t(r.nT,r.nF,a.face);if(l!==a.face){const c=o.find(u=>u.face===l);e[c.face].push({a:c.a,b:c.b,color:a.face})}}}return e}function pf(i,e,t,n,r,s,o){const a=i.createLinearGradient(e,t,n,r);a.addColorStop(0,"rgba(255, 255, 255, 0)"),a.addColorStop(.1,s),a.addColorStop(1,s),i.strokeStyle=a;var l=n-e,c=r-t,u=Math.atan2(c,l);i.moveTo(e,t),i.lineTo(n,r),i.lineTo(n-o*Math.cos(u-Math.PI/6),r-o*Math.sin(u-Math.PI/6)),i.moveTo(n,r),i.lineTo(n-o*Math.cos(u+Math.PI/6),r-o*Math.sin(u+Math.PI/6))}function Po(i,e,t,n,r){i.moveTo(e,t),i.lineTo(e-r*Math.cos(n-Math.PI/6),t-r*Math.sin(n-Math.PI/6)),i.moveTo(e,t),i.lineTo(e-r*Math.cos(n+Math.PI/6),t-r*Math.sin(n+Math.PI/6))}function mf(i,e,t,n,r,s){const o=i.createLinearGradient(e,t-s,e,t+s);o.addColorStop(0,"rgba(255, 255, 255, 0)"),o.addColorStop(.2,r),o.addColorStop(1,r),i.strokeStyle=r;const a=s/2;n===180?(i.beginPath(),i.arc(e,t,s,-Math.PI*.3,Math.PI*.5,!1),Po(i,e,t+s,-Math.PI*1.1,a),i.stroke(),i.beginPath(),i.arc(e,t,s,Math.PI*.7,Math.PI*1.5,!1),Po(i,e,t-s,-Math.PI*.1,a),i.stroke()):n>0?(i.arc(e,t,s,-Math.PI/2,Math.PI,!1),Po(i,e-s,t,-Math.PI*.6,a)):n<0&&(i.arc(e,t,s,-Math.PI/2,0,!0),Po(i,e+s,t,-Math.PI*.4,a))}class Mc{constructor(){Xe(this,"palette",["rgb(0, 0, 255)","rgb(255, 0, 0)","rgb(0, 128, 0)","rgb(255, 0, 255)","rgb(0, 128, 255)","rgb(255, 128, 0)","rgb(255, 128, 128)","rgb(255, 64, 192)","rgb(128, 128, 192)","rgb(240, 192, 57)","#3f6fbc","#ae7dbe","#d23d9e","#589cd1"]);Xe(this,"index",0)}nextColor(){const e=this.palette[this.index];return this.index=(this.index+1)%this.palette.length,e}}function Wg(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function $g(i){const e=Math.sqrt(Wg(i,i));return e===0?i:i.map(t=>t/e)}function Xg(i,e){return i.map(t=>t*e)}function jg(i,e){return i.map((t,n)=>t+e[n])}function gf(i,e){return i.map((t,n)=>t-e[n])}function qg(i){const e=~~i.clientWidth,t=~~i.clientHeight,n=2;return i.width!==e*n||i.height!==t*n?(i.width=e*n,i.height=t*n,!0):!1}function Et(i,e,t){const n=document.createElement(i);return e&&n.classList.add(...e.split(" ")),t&&(n.style.cssText=t),n}function St(i,e){return Et("div",i,e)}function Bn(i,e,t="",n="btn btn-outline-secondary"){const r=Et("button",n);return r.textContent=i,t&&(r.title=t),r.onclick=e,r}function Yg(i,e,t){return`hsl(${(r=>{let s=9;for(let o=0;o<r.length;)s=Math.imul(s^r.charCodeAt(o++),387420489);return s^s>>>9})(i)%360}, ${e}%, ${t}%)`}function Kg(i,e){const t=i.indexOf(e);return i[(t+1)%i.length]}function Zg(i,e=0){const t=i.getImageData(0,0,i.canvas.width,i.canvas.height),{width:n,height:r}=i.canvas;let s=r,o=0,a=n,l=0;for(let c=0;c<r;c++){let u=!0;for(let d=0;d<n;d++){const f=(c*n+d)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){s=c;break}}for(let c=r-1;c>=0;c--){let u=!0;for(let d=0;d<n;d++){const f=(c*n+d)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){o=c+1;break}}for(let c=0;c<n;c++){let u=!0;for(let d=0;d<r;d++){const f=(d*n+c)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){a=c;break}}for(let c=n-1;c>=0;c--){let u=!0;for(let d=0;d<r;d++){const f=(d*n+c)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){l=c+1;break}}return s=Math.max(0,s-e),o=Math.min(r,o+e),a=Math.max(0,a-e),l=Math.min(n,l+e),{top:s,bottom:o,left:a,right:l}}function Jg(i,e=0){const t=i.canvas,n=t.width,r=t.height,s=new Uint8Array(n*r*4);i.readPixels(0,0,n,r,i.RGBA,i.UNSIGNED_BYTE,s);let o=r,a=0,l=n,c=0;for(let u=0;u<r;u++){let d=!0;for(let f=0;f<n;f++){const m=(u*n+f)*4;if(s[m+3]>0){d=!1;break}}if(!d){o=u;break}}for(let u=r-1;u>=0;u--){let d=!0;for(let f=0;f<n;f++){const m=(u*n+f)*4;if(s[m+3]>0){d=!1;break}}if(!d){a=u+1;break}}for(let u=0;u<n;u++){let d=!0;for(let f=0;f<r;f++){const m=(f*n+u)*4;if(s[m+3]>0){d=!1;break}}if(!d){l=u;break}}for(let u=n-1;u>=0;u--){let d=!0;for(let f=0;f<r;f++){const m=(f*n+u)*4;if(s[m+3]>0){d=!1;break}}if(!d){c=u+1;break}}return o=Math.max(0,o-e),a=Math.min(r,a+e),l=Math.max(0,l-e),c=Math.min(n,c+e),{top:o,bottom:a,left:l,right:c}}function Qg(i,e,t,n,r){const s=document.createElement("canvas");return s.width=r-n,s.height=t-e,s.getContext("2d").drawImage(i.canvas,n,e,r-n,t-e,0,0,r-n,t-e),s.toDataURL("image/png")}function e_(i,e,t,n,r){const s=r-n,o=t-e,a=new Uint8Array(s*o*4);i.readPixels(n,e,s,o,i.RGBA,i.UNSIGNED_BYTE,a);const l=new Uint8Array(s*o*4);for(let f=0;f<o;f++){const m=f*s*4,_=(o-f-1)*s*4;l.set(a.subarray(m,m+s*4),_)}for(let f=0;f<l.length;f+=4){const m=l[f+3]/255;m>0&&(l[f]=l[f]/m,l[f+1]=l[f+1]/m,l[f+2]=l[f+2]/m)}const c=document.createElement("canvas");c.width=s,c.height=o;const u=c.getContext("2d"),d=new ImageData(new Uint8ClampedArray(l),s,o);return u.putImageData(d,0,0),c.toDataURL("image/png")}function t_(i,e,t=!1){let n="";if(t){const{top:r,bottom:s,left:o,right:a}=Zg(i);n=Qg(i,r,s,o,a)}else n=i.canvas.toDataURL("image/png");_f(n,e)}function n_(i,e,t=!1){let n="";if(t){const{top:r,bottom:s,left:o,right:a}=Jg(i);n=e_(i,r,s,o,a)}else n=i.canvas.toDataURL("image/png");_f(n,e)}function _f(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}const i_=[{name:"c3s",algorithm:"iL iF jD iF' U iF jD' iF' U' iL'",tags:["atom"],desc:"3-cycle on single face centers",validateParam:(i,e)=>{i<4&&(i=4);const t=Uo(e[0]||0,2,~~(i/2)),n=Uo(e[1]||0,2,~~((i+1)/2));return{n:i,param:[t,n]}}},{name:"SwapEdge",algorithm:"iR2 B2 U2 iL U2 iR' U2 iR U2 F2 iR F2 iL' B2 iR2",tags:["atom"],validateParam:(i,e)=>{i<4&&(i=4);const t=Uo(e[0]||0,2,1/0);return{n:i,param:[t]}}},{name:"SwapEdge2",algorithm:"iB2 D' iR' U' iU iR U' iR U iR iU' iR' iU iR U iR U' iR U' iU' iR' U2 D iB2",tags:["atom"],validateParam:(i,e)=>{i<4&&(i=4);const t=Uo(e[0]||0,2,1/0);return{n:i,param:[t]}}},{name:"SwapEdge4x4x4",algorithm:"2R' U' 2U 2R U' 2R U 2R 2U' 2R' 2U 2R U 2R U' 2R 1-2U' 2R' U2",tags:["atom"],validateParam:i=>({n:Math.max(4,i),param:[]})}],r_=`
[atom]
c3: U' iF jD iF' U iF jD' iF' // General 3 cycle: rotate centers if (i, j) is the center location
Swap corner (ETR): (1-hR U L U' 1-hR' U L' U' F)9
Spin Corner: R U R' U' R U R' U' D U R U' R' U R U' R' D'
Flip Edge: R' E' R2 E2 R' U R E2 R2 E R U'
center180: (R U R' U)5

[misc]
[3x3x3] Highest order (1260): (R F2 B' U B')
[3x3x3] Super Flip: U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2
Cube in Cube: F L F U' R U F2 L2 U' L' B D' B' L2 U
Pretty1: R U B F D

[PLL]
PLL.Aa: x R' U R' D2 R U' R' D2 R2 x'
PLL.Ab: x R2 D2 R U R' D2 R U' R x'
PLL.E: x' (R U' R' D) (R U R' D') (R U R' D) (R U' R' D') x
PLL.Ra: R U R' F' R U2 R' U2 R' F R U R U2 R' U'
PLL.Rb: U' R' U2 R U2 R' F R U R' U' R' F' R2
PLL.Ja: x R2 F R F' R U2 r' U r U2 x'
PLL.Jb: R U R' F' R U R' U' R' F R2 U' R' U'
PLL.T: R U R' U' R' F R2 U' R' U' R U R' F'
PLL.Ua: R U' R U R U R U' R' U' R2
PLL.Ub: R2 U R U R' U' R' U' R' U R'
PLL.H: M2 U M2 U2 M2 U M2
PLL.Z: M2 U M2 U M' U2 M2 U2 M' U2
PLL.F: R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R
PLL.Y: F R U' R' U' R U R' F' R U R' U' R' F R F'
PLL.V: R' U R U' x' U R U2 R' U' R U' R' U2 R U R' U' x
PLL.V1: R' U R' d' R' F' R2 U' R' U R' F R F
PLL.Na: R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'
PLL.Nb: R' U R U' R' F' U' F R U R' F R' F' R U' R
PLL.Ga: R2 u R' U R' U' R u' R2 y' R' U R y
PLL.Gb: R' U' R U D' R2 U R' U R U' R U' R2 D
PLL.Gc: R2 u' R U' R U R' u R2 y R U' R' y'
PLL.Gd: R U R' U' D R2 U' R U' R' U R' U R2 D'

[OLL]
OLL1: R U2 R2 F R F' U2 R' F R F'
OLL2: F R U R' U' F' f R U R' U' f'
OLL3: f R U R' U' f' U' F R U R' U' F' U
OLL4: f R U R' U' f' U F R U R' U' F' U'
OLL5: r' U2 R U R' U r
OLL6: r U2 R' U' R U' r'
OLL7: r U R' U R U2 r'
OLL8: r' U' R U' R' U2 r
OLL9: R U R' U' R' F R2 U R' U' F'
OLL10: R U R' U R' F R F' R U2 R'
OLL11: M R U R' U R U2 R' U M' U'
OLL12: M' R' U' R U' R' U2 R U' M U
OLL13: r U' r' U' r U r' F' U F
OLL14: R' F R U R' F' R F U' F'
OLL15: r' U' r R' U' R U r' U r
OLL16: r U r' R U R' U' r U' r'
OLL17: R U R' U R' F R F' U2 R' F R F'
OLL18: r U R' U R U2 r2 U' R U' R' U2 r
OLL19: M U R U R' U' M' R' F R F'
OLL20: M U R U R' U' M2 U R U' R' M
OLL21: R U R' U R U' R' U R U2 R'
OLL21a: R U2 R' U' R U R' U' R U' R'
OLL22: R U2 R2 U' R2 U' R2 U2 R U2
OLL23: R2 D R' U2 R D' R' U2 R'
OLL24: r U R' U' r' F R F'
OLL25: F' r U R' U' r' F R
OLL26: R U2 R' U' R U' R'
OLL27: R U R' U R U2 R'
OLL28: r U R' U' M U R U' R'
OLL29: M U R U R' U' R' F R F' M'
OLL30: F U R U2 R' U' R U2 R' U' F'
OLL31: R' U' F U R U' R' F' R
OLL32: S R U R' U' R' F R f'
OLL33: R U R' U' R' F R F'
OLL34: R U R2 U' R' F R U R U' F'
OLL35: R U2 R2 F R F' R U2 R'
OLL36: L' U' L U' L' U L U L F' L' F
OLL37: F R U' R' U' R U R' F'
OLL38: R U R' U R U' R' U' R' F R F'
OLL39: R U R' F' U' F U R U2 R'
OLL39a: L F' L' U' L U F U' L'
OLL40: R' F R U R' U' F' U R
OLL41: R U R' U R U2 R' F R U R' U' F'
OLL42: R' U' R U' R' U2 R F R U R' U' F'
OLL43: f' L' U' L U f
OLL44: f R U R' U' f'
OLL45: F R U R' U' F'
OLL46: R' U' R' F R F' U R
OLL47: F' L' U' L U L' U' L U F
OLL48: F R U R' U' R U R' U' F'
OLL49: r U' r2 U r2 U r2 U' r
OLL50: r' U r2 U' r2 U' r2 U r'
OLL51: f R U R' U' R U R' U' f'
OLL52: R U R' U R d' R U' R' F'
OLL53: r' U' R U' R' U R U' R' U2 r
OLL54: r U R' U R U' R' U R U2 r'
OLL55: R U2 R2 U' R U' R' U2 F R F'
OLL56: r U r' U R U' R' U R U' R' r U' r'
OLL57: R U R' U' M' U R U' r'

`,Ps=[];function Ra(){var e,t;if(Ps.length!==0)return Ps;Ps.push(...i_);let i=[];for(const n of r_.split(/\n/g)){const r=n.match(/^\[(.*)\]$/);if(r){i=r[1].split(",").map(o=>o.trim());continue}const s=n.match(/^(\[([^)]+)\])?\s*([^:]+)\s*:\s*(.*)$/);if(s){const o=((e=s[2])==null?void 0:e.split(",").map(u=>u.trim()))||[],a=[...i,...o],l=s[3],c=s[4].split("//");Ps.push({name:l,algorithm:c[0].trim(),tags:a,endWithSolvedCube:a.some(u=>u==="PLL"||u==="OLL")?!0:void 0,desc:(t=c[1])==null?void 0:t.trim()})}}return Ps}function s_(i){return Ra().find(e=>e.name.toLowerCase()===i.toLowerCase())}function o_(i,e){const t=i.lastIndexOf("$",e-1),n=t<0?"":i.slice(t,e);if(!/^\$(?:[\w.]*|\{[^}]*)$/.test(n))return{start:e,end:e,text:""};const r=i.slice(e),s=n.startsWith("${")?r.match(/^[^${}]*\}/):r.match(/^[\w.]*/);return{start:t,end:e+((s==null?void 0:s[0].length)??0),text:n}}function a_(i,e){const t=i.replace(/^\$\{?/,"").toLowerCase(),n=[],r=[];for(const s of e){const o=s.toLowerCase(),a=/^[\w.]+$/.test(s)?"$"+s:"${"+s+"}";if(o===t)n.unshift(a);else if(o.startsWith(t))n.push(a);else{let l=0;for(const c of o)c===t[l]&&l++;l===t.length&&r.push(a)}}return n.concat(r)}function Kl(i){return i.match(/^\(.*\)'$/)?i.slice(1,i.length-2):`(${i})'`}function Zl(i){return/[A-Za-z]/.test(i)&&!/[xyzMESmesLRFBUDlrfbudhw]/.test(i)}function vf(i){const e=[];for(const t of i)Zl(t)&&e.indexOf(t)<0&&e.push(t);return e}function*l_(i){const e=/\$(?:\{[^}]*\}?|[\w.]*)|[)\]]'?\d*|(?:(?:\d+|[A-Za-z])?-(?:\d+|[A-Za-z])|\d+)?[LRFBUDMESlrfbudmesxyz]w?\d*'?|\d+|./gs;for(const[t]of i.matchAll(e))if(t.startsWith("$"))yield{value:t,kind:"reference"};else if("()[]".includes(t[0]))yield{value:t,kind:"control"};else if(t.length===1&&Zl(t))yield{value:t,kind:"variable"};else if(/[A-Za-z]-|-[A-Za-z]/.test(t))for(const n of t)yield{value:n,kind:Zl(n)?"variable":"bold"};else yield{value:t,kind:/[a-z-]/.test(t)?"bold":"plain"}}function c_(i,e){const t=vf(i);for(let n=0;n<t.length&&n<e.length;n++)i=i.replaceAll(t[n],e[n]);return i}function dh(i,e,t){if(i.startsWith(e)){const n=i.indexOf(t,e.length);if(n>=0)return i.slice(e.length,n)}}function Ec(i,e,t){for(let s="";s!==i;){s=i;const o=i.indexOf("$");if(o<0)break;let a,l=dh(i.slice(o+1),"{","}");if(l)a=o+1+l.length+2;else{const f=i.slice(o+1).match(/^[A-Za-z0-9_.]+/);f&&(l=f[0],a=o+1+l.length)}if(!l||!a)throw new SyntaxError('Expected an algorithm name after "$", such as $PLL.Jb.');const c=s_(l);if(!c)throw new SyntaxError(`Unknown algorithm "${l}".`);let u=c.algorithm;const d=dh(i.slice(a),"(",")");d&&(a+=d.length+2,u=c_(u,d.split(",").map(f=>f.trim()))),i=i.slice(0,o)+"("+u+")"+i.slice(a)}const n=[...e],r=vf(i);for(let s=n.length;s<r.length;s++)n.push("1");n.length=r.length;for(let s=0;s<r.length;s++)i=i.replaceAll(r[s],n[s]);return i=i.replaceAll("h",`${~~(t/2)}`),{resolvedAlgorithm:i,paramNames:r,actualParamValues:n}}function Uo(i,e,t){return i<e&&(i=e),i>t&&(i=t),i}function u_(i,e,t,n=!0,r=new Set){const s=t.getContext("2d");s.reset(),s.clearRect(0,0,t.width,t.height);const[o,a]=[10,10];s.translate(o,a),s.lineCap="round",s.lineJoin="round",s.lineWidth=3;const c={"1 face":f_,"3 faces":p_,"5 faces":m_,"6 faces":g_,"6 faces 2":__}[i](t.width-o*2,t.height-a*2,e);v_(e,s,c,n,r)}function h_(i,e,t,n){const s=Math.min(e,t)-20;if(s<=0)throw new RangeError("drawPLL requires width and height greater than 20");const o=(e-s)/2,a=(t-s)/2;i.save();try{i.clearRect(0,0,e,t),d_(n,i,o,a,s)}finally{i.restore()}}function d_(i,e,t,n,r){const s=i.N,o=r/s,a={U:"hsl(60, 100%, 90%)",F:"hsl(0, 100%, 90%)",R:"hsl(120, 100%, 85%)",B:"hsl(23, 100%, 90%)",L:"hsl(240, 100%, 90%)",D:"hsl(120, 100%, 100%)"},l=i.getAllFacesColors();e.lineCap="round",e.lineJoin="round",e.lineWidth=9/s,e.fillStyle=a.U,e.fillRect(t,n,r,r);for(const{a:d,b:f,color:m}of l.U)e.fillStyle=a[m],e.fillRect(t+d*o,n+f*o,o,o);for(let d=0;d<=s;d++){const f=d*o;e.beginPath(),e.moveTo(t+f,n),e.lineTo(t+f,n+r),e.moveTo(t,n+f),e.lineTo(t+r,n+f),e.stroke()}const c=new Mc;e.shadowColor="rgba(0, 0, 0, .4)",e.shadowBlur=15,e.lineWidth=5;const u=d=>[t+(d.point[0]+.5)*o,n+(d.point[2]+.5)*o];for(const d of Aa(i.permutations,s))if(d.every(f=>f.p1.point[1]===s-1&&f.p2.point[1]===s-1))if(d.length>1){const f=d.map(_=>u(_.p1)),m=c.nextColor();for(let _=0;_<f.length;_++){const[y,p]=f[_],[g,M]=f[(_+1)%f.length];e.beginPath(),pf(e,y,p,g,M,m,20),e.stroke()}}else{const f=c.nextColor(),[m,_]=u(d[0].p1);e.beginPath(),mf(e,m,_,d[0].rotation[1],f,20),e.stroke()}}function xf(i){const e=Aa(i.permutations,i.N),t={U:0,F:0,R:0,L:0,D:0,B:0};for(const n of e)for(const r of n)t[r.p1.facePoint.face]++;return t}function vn(i,e,t,n=t){return[[i,e],[i+t,e],[i+t,e+n],[i,e+n]]}function f_(i,e,t){const n=Math.floor(Math.min(i/17,e/14)),r=n*14,s=n*2,o=xf(t);return["U","F","R","L","D","B"].sort((l,c)=>o[c]-o[l]).map((l,c)=>({name:l,priority:6-c,shape:c===0?vn(0,0,r):vn(r+n,(c-1)*3*n,s)}))}function p_(i,e,t){const n=Math.floor(Math.min(i/2.25,e/2)),r=n/4,s=(f,m)=>{if(f===0)return[n,n];const _=f%2===m?n*.9:n,y=Math.PI/6+Math.PI/3*(f-1);return[n+_*Math.cos(y),n-_*Math.sin(y)]},o=xf(t),a=(o.U>=o.D?"U":"D")+(o.F>=o.B?"F":"B")+(o.R>=o.L?"R":"L");function l(f){switch(f){case"UFR":return["U",[2,1,0,3],"R",[0,1,6,5],"F",[3,0,5,4],"L","D","B"];case"UFL":return["U",[3,2,1,0],"F",[0,1,6,5],"L",[3,0,5,4],"B","D","R"];case"UBL":return["U",[0,3,2,1],"L",[0,1,6,5],"B",[3,0,5,4],"R","D","F"];case"UBR":return["U",[1,0,3,2],"B",[0,1,6,5],"R",[3,0,5,4],"F","D","L"];case"DFR":return["D",[4,0,6,5],"R",[2,1,6,0],"F",[3,2,0,4],"U","L","B"];case"DFL":return["D",[5,4,0,6],"F",[2,1,6,0],"L",[3,2,0,4],"U","B","R"];case"DBL":return["D",[6,5,4,0],"L",[2,1,6,0],"B",[3,2,0,4],"U","R","F"];case"DBR":return["D",[0,6,5,4],"B",[2,1,6,0],"R",[3,2,0,4],"U","F","L"]}throw new Error("invalid key")}const c=l(a),u=c[0]==="U"?0:1;return[{name:c[0],priority:6,shape:c[1].map(f=>s(f,u))},{name:c[2],priority:5,shape:c[3].map(f=>s(f,u))},{name:c[4],priority:4,shape:c[5].map(f=>s(f,u))},{name:c[6],priority:-1,shape:vn(0,0,r)},{name:c[7],priority:-2,shape:vn(0,2*n-r,r)},{name:c[8],priority:-3,shape:vn(2*n,n-r/2,r)}]}function m_(i,e,t){const[n,r,s,o]=[.5,.5,.5,.5],a=100,l=Math.floor(Math.min((i-a-20)/(1+n+r),e/(1+s+o))),c=[0,0],u=[l*(1+n+r),0],d=[l*(1+n+r),l*(1+s+o)],f=[0,l*(1+s+o)],m=[l*n,l*s],_=[l*(1+n),l*s],y=[l*(1+n),l*(1+s)],p=[l*n,l*(1+s)];return[{name:"U",priority:6,shape:[m,_,y,p]},{name:"F",priority:5,shape:[p,y,d,f]},{name:"R",priority:4,shape:[y,_,u,d]},{name:"L",priority:3,shape:[m,p,f,c]},{name:"B",priority:2,shape:[_,m,c,u]},{name:"D",priority:-1,shape:vn(l*(1+n+r)+20,0,a,a)}]}function g_(i,e,t){const n=Math.floor(Math.min(i/4,e/3));return[{name:"U",priority:6,shape:vn(n,0,n)},{name:"F",priority:5,shape:vn(n,n,n)},{name:"R",priority:4,shape:vn(2*n,n,n)},{name:"L",priority:3,shape:vn(0,n,n)},{name:"D",priority:2,shape:vn(n,2*n,n)},{name:"B",priority:-1,shape:vn(3*n,n,n)}]}function __(i,e,t){const s=Math.floor(Math.min(i/3.5,e/2.5))-2;return[{name:"U",priority:4,shape:[[s+.5*s,0],[2*s+.5*s,0],[2*s,s*.5],[s,s*.5]]},{name:"R",priority:5,shape:[[2*s,s*.5],[2*s+.5*s,0],[2*s+.5*s,s],[2*s,s+s*.5]]},{name:"F",priority:6,shape:vn(s,s*.5,s)},{name:"L",priority:3,shape:vn(0,s*.5,s)},{name:"D",priority:2,shape:vn(s,s+s*.5,s)},{name:"B",priority:-1,shape:vn(2*s+.5*s,0,s)}]}function v_(i,e,t,n,r){const s=i.N,o=(g,M,x,E)=>{const P={U:"hsl(60, 100%, 90%)",F:"hsl(0, 100%, 90%)",R:"hsl(120, 100%, 85%)",B:"hsl(23, 100%, 90%)",L:"hsl(240, 100%, 90%)",D:"hsl(120, 100%, 100%)"},L=(X,N,W)=>{const V=[X];for(let ne=1;ne<W;ne++)V.push([X[0]+ne*(N[0]-X[0])/W,X[1]+ne*(N[1]-X[1])/W]);return V.push(N),V},w=X=>X.reduce((W,V,ne,I)=>[W[0]+V[0],W[1]+V[1]],[0,0]).map(W=>W/X.length);e.fillStyle=P[g],e.beginPath(),M.forEach((X,N)=>{N===0?e.moveTo(...X):e.lineTo(...X)}),e.closePath(),e.fill();const F=L(M[0],M[3],s),k=L(M[0],M[1],s),b=L(M[1],M[2],s),C=L(M[3],M[2],s);for(let X=0;X<=s;X++)e.beginPath(),e.moveTo(F[X][0],F[X][1]),e.lineTo(b[X][0],b[X][1]),e.moveTo(k[X][0],k[X][1]),e.lineTo(C[X][0],C[X][1]),e.stroke();const G=[];for(let X=0;X<k.length;X++)G.push(L(k[X],C[X],s));for(let X=0;X<s;X++)for(let N=0;N<s;N++){const W=`${g}-${X}-${N}`,V=w([G[X][N],G[X][N+1],G[X+1][N+1],G[X+1][N]]);E[W]=V}for(const{a:X,b:N,color:W}of x){e.fillStyle=P[W];const V=[G[X][N],G[X][N+1],G[X+1][N+1],G[X+1][N]];e.beginPath(),e.moveTo(...V[0]),e.lineTo(...V[1]),e.lineTo(...V[2]),e.lineTo(...V[3]),e.closePath(),e.fill(),e.stroke()}};e.lineCap="round",e.lineJoin="round",e.lineWidth=9/s;const a=i.getAllFacesColors(),l={};for(const g of t)o(g.name,g.shape,a[g.name],l);const c=new Mc;e.shadowColor="rgba(0, 0, 0, .4)",e.shadowBlur=15,e.lineWidth=5;const u=(g,M)=>{for(let x=0;x<g.length;x++){const E=x===g.length-1?0:x+1,[P,L]=g[x],[w,F]=g[E];e.beginPath(),pf(e,P,L,w,F,M,20),e.stroke()}},d=(g,M,x)=>{const[E,P]=g;e.beginPath(),mf(e,E,P,M,x,20),e.stroke()},f=(g,M)=>g.every(x=>x.facePoint.face===g[0].facePoint.face&&x.facePoint.a>0&&x.facePoint.a<M-1&&x.facePoint.b>0&&x.facePoint.b<M-1),m=Aa(i.permutations,i.N),_=g=>`${g.face}-${g.a}-${g.b}`;let y=0,p=0;for(const g of m){const M=g.length>1?`cycle#${++y}`:`rotation#${++p}`,x=c.nextColor();if(r.size){if(!r.has(M))continue}else if(!n&&f(g.map(E=>E.p1),s))continue;if(g.length>1){const E=g.map(P=>l[_(P.p1.facePoint)]);u(E,x)}else{const E=g[0],P=l[_(E.p1.facePoint)];d(P,E.rotation[1],x)}}}function Ln(i,e,t){const[n,r,s]=i,o=(t%360+360)%360,a=o===90?1:o===270?-1:0,l=o===0?1:o===180?-1:0,u=[[1,0,0,0,l,-a,0,a,l],[l,0,a,0,1,0,-a,0,l],[l,-a,0,a,l,0,0,0,1]][e];return[u[0]*n+u[1]*r+u[2]*s,u[3]*n+u[4]*r+u[5]*s,u[6]*n+u[7]*r+u[8]*s]}function yf(i,e,t,n){return[i+n-e,e-t+i]}function bf(i,e,t,n){return[i-n+e,e+t-i]}function fa(i,e,t){return[i[0]+e,i[1]+t]}function Fn(i,e,t,n){const r=e[1]-i[1],s=i[0]-e[0],o=i[0]*r+i[1]*s,a=n[1]-t[1],l=t[0]-n[0],c=t[0]*a+t[1]*l,u=r*l-s*a;return u==0?i:[(o*l-c*s)/u,(r*c-a*o)/u]}function x_(i,e,t,n){const[r,s,o]=[e[0]- -i/2,e[1]-i/2,e[2]-i/2],[a,l,c]=[e,t,n].map(f=>[f[0]-r,f[1]-s,f[2]-o]),u=y_(i,a,l,c),d=[];for(let f=0;f<u.length;f++){const[m,_,y]=u[f],[p,g,M]=l,[x,E,P]=c;m===p&&_===g&&y===M||m===x&&_===E&&y===P||d.push(u[f])}return d.map(f=>[f[0]+r,f[1]+s,f[2]+o])}function y_(i,e,t,n){const r=i/2;let s=[0,0];if(t[0]===r&&(s=[1,-90]),t[0]===-r&&(s=[1,90]),t[1]===r&&(s=[0,90]),t[1]===-r&&(s=[0,-90]),t[2]===r&&(s=[2,0]),t[2]===-r&&(s=[0,180]),t=Ln(t,s[0],s[1]),n=Ln(n,s[0],s[1]),n[2]===-r)return S_(i,e,t,n).map(c=>Ln(c,s[0],-s[1]));if(n[2]===r)return[];let o=[2,0];return n[0]===r&&(o=[2,90]),n[0]===-r&&(o=[2,-90]),n[1]===-r&&(o=[2,180]),t=Ln(t,o[0],o[1]),n=Ln(n,o[0],o[1]),b_(i,e,t,n).map(l=>Ln(l,o[0],-o[1])).map(l=>Ln(l,s[0],-s[1]))}function b_(i,e,t,n){const[r,s]=[e[0],e[1]],[o,a]=[e[0]+i,e[1]],[l,c]=[t[0],t[1]],[u,d]=[n[0],e[1]+e[2]-n[2]];if(d===c)return[];const f=(r+o)/2,m=s+i/2,_=fa(bf(f,m,u,d),-i,0),y=fa(yf(f,m,u,d),i,0),p=(P,L,w,F)=>(w-P)*(w-P)+(F-L)*(F-L),g=p(l,c,u,d),M=p(l,c,..._),x=p(l,c,...y),E=Math.min(g,M,x);if(E===g)return[[Fn([r,s],[o,a],[l,c],[u,d])[0],s,e[2]]];if(E===M){const P=Fn([r,s],[r,s+1],[l,c],_),L=Fn([r,s],[o,a],[l,c],_);return[[r,P[1],e[2]],[r,s,e[2]-(r-L[0])]]}else if(E===x){const P=Fn([o,a],[o,a+1],[l,c],y),L=Fn([r,s],[o,a],[l,c],y);return[[o,P[1],e[2]],[o,a,e[2]-(L[0]-o)]]}return[]}function Do(i,e,t,n){const[r,s,o]=e,[a,l,c]=[r+i,s,o],[u,d]=[t[0],t[1]],[f,m]=[n[0],e[1]+i+s-n[1]],_=[u,d],y=[f,m],p=[r,s],g=[a,l],M=(r+a)/2,x=s+i+i/2,E=fa(bf(M,x,f,m),-i,0),P=fa(yf(M,x,f,m),i,0),L=(w,F,k,b)=>(k-w)*(k-w)+(b-F)*(b-F);return[{distance:L(..._,...E),pathFunc:()=>{const w=Fn(_,E,p,g),F=Fn(_,E,p,[r,s+1]),k=Fn(_,E,[r,s+i],[a,l+i]);return[[w[0],s,o],[r,s,o-(F[1]-s)],[r,s-(r-k[0]),o-i]]}},{distance:L(..._,...y),pathFunc:()=>{const w=Fn(_,y,p,g),F=Fn(_,y,[r,s+i],[a,l+i]);return[[w[0],s,o],[F[0],s,o-i]]}},{distance:L(..._,...P),pathFunc:()=>{const w=Fn(_,P,p,g),F=Fn(_,P,g,[a,l+1]),k=Fn(_,P,[r,s+i],[a,l+i]);return[[w[0],l,c],[a,l,c-(F[1]-l)],[a,l-(k[0]-a),c-i]]}}]}function S_(i,e,t,n){const r=[...Do(i,e,t,n),...Do(i,e,Ln(t,2,90),Ln(n,2,90)),...Do(i,e,Ln(t,2,180),Ln(n,2,180)),...Do(i,e,Ln(t,2,270),Ln(n,2,270))],s=Math.min(...r.map(l=>l.distance)),o=r.findIndex(l=>l.distance===s);return r[o].pathFunc().map(l=>Ln(l,2,-90*~~(o/3)))}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wc="162",Gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},M_=0,fh=1,E_=2,w_=0,Sf=1,T_=2,Ti=3,gi=0,Pn=1,ii=2,qi=0,ms=1,ph=2,mh=3,gh=4,A_=5,xr=100,R_=101,C_=102,_h=103,vh=104,L_=200,P_=201,U_=202,D_=203,Jl=204,Ql=205,I_=206,O_=207,N_=208,F_=209,B_=210,k_=211,z_=212,H_=213,G_=214,V_=0,W_=1,$_=2,pa=3,X_=4,j_=5,q_=6,Y_=7,Mf=0,K_=1,Z_=2,Yi=0,J_=1,Q_=2,e0=3,t0=4,n0=5,i0=6,r0=7,Ef=300,vs=301,xs=302,ec=303,tc=304,Ca=306,nc=1e3,ri=1001,ic=1002,wn=1003,xh=1004,Us=1005,Cn=1006,al=1007,Sr=1008,Ki=1009,s0=1010,o0=1011,Tc=1012,wf=1013,Wi=1014,Ri=1015,Js=1016,Tf=1017,Af=1018,wr=1020,a0=1021,si=1023,l0=1024,c0=1025,Tr=1026,ys=1027,u0=1028,Rf=1029,h0=1030,Cf=1031,Lf=1033,ll=33776,cl=33777,ul=33778,hl=33779,yh=35840,bh=35841,Sh=35842,Mh=35843,Pf=36196,Eh=37492,wh=37496,Th=37808,Ah=37809,Rh=37810,Ch=37811,Lh=37812,Ph=37813,Uh=37814,Dh=37815,Ih=37816,Oh=37817,Nh=37818,Fh=37819,Bh=37820,kh=37821,dl=36492,zh=36494,Hh=36495,d0=36283,Gh=36284,Vh=36285,Wh=36286,f0=3200,p0=3201,m0=0,g0=1,Vi="",hi="srgb",Ji="srgb-linear",Ac="display-p3",La="display-p3-linear",ma="linear",Ht="srgb",ga="rec709",_a="p3",Wr=7680,$h=519,_0=512,v0=513,x0=514,Uf=515,y0=516,b0=517,S0=518,M0=519,Xh=35044,jh="300 es",rc=1035,Ci=2e3,va=2001;class Ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qh=1234567;const zs=Math.PI/180,Qs=180/Math.PI;function Dr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function fn(i,e,t){return Math.max(e,Math.min(t,i))}function Rc(i,e){return(i%e+e)%e}function E0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function w0(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function T0(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function A0(i,e=1){return e-Math.abs(Rc(i,e*2)-e)}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function L0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function P0(i,e){return i+Math.random()*(e-i)}function U0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(qh=i);let e=qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I0(i){return i*zs}function O0(i){return i*Qs}function sc(i){return(i&i-1)===0&&i!==0}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),m=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function os(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Df={DEG2RAD:zs,RAD2DEG:Qs,generateUUID:Dr,clamp:fn,euclideanModulo:Rc,mapLinear:E0,inverseLerp:w0,lerp:Hs,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:L0,randFloat:P0,randFloatSpread:U0,seededRandom:D0,degToRad:I0,radToDeg:O0,isPowerOfTwo:sc,ceilPowerOfTwo:N0,floorPowerOfTwo:xa,setQuaternionFromProperEuler:F0,normalize:Sn,denormalize:os};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,t,n,r,s,o,a,l,c){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],_=n[8],y=r[0],p=r[3],g=r[6],M=r[1],x=r[4],E=r[7],P=r[2],L=r[5],w=r[8];return s[0]=o*y+a*M+l*P,s[3]=o*p+a*x+l*L,s[6]=o*g+a*E+l*w,s[1]=c*y+u*M+d*P,s[4]=c*p+u*x+d*L,s[7]=c*g+u*E+d*w,s[2]=f*y+m*M+_*P,s[5]=f*p+m*x+_*L,s[8]=f*g+m*E+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,m=c*s-o*l,_=t*d+n*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=d*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fl.makeScale(e,t)),this}rotate(e){return this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fl=new vt;function If(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){const i=ya("canvas");return i.style.display="block",i}const Yh={};function k0(i){i in Yh||(Yh[i]=!0,console.warn(i))}const Kh=new vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zh=new vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Io={[Ji]:{transfer:ma,primaries:ga,toReference:i=>i,fromReference:i=>i},[hi]:{transfer:Ht,primaries:ga,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[La]:{transfer:ma,primaries:_a,toReference:i=>i.applyMatrix3(Zh),fromReference:i=>i.applyMatrix3(Kh)},[Ac]:{transfer:Ht,primaries:_a,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Zh),fromReference:i=>i.applyMatrix3(Kh).convertLinearToSRGB()}},z0=new Set([Ji,La]),Ot={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!z0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Io[e].toReference,r=Io[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Io[i].primaries},getTransfer:function(i){return i===Vi?ma:Io[i].transfer}};function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $r;class Of{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$r===void 0&&($r=ya("canvas")),$r.width=e.width,$r.height=e.height;const n=$r.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$r}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gs(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H0=0;class Nf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ml(r[o].image)):s.push(ml(r[o]))}else s=ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let G0=0;class Un extends Ur{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,n=ri,r=ri,s=Cn,o=Sr,a=si,l=Ki,c=Un.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Dr(),this.name="",this.source=new Nf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ef)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ef;Un.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,t=0,n=0,r=1){pn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],_=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,E=(m+1)/2,P=(g+1)/2,L=(u+f)/4,w=(d+y)/4,F=(_+p)/4;return x>E&&x>P?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=L/n,s=w/n):E>P?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=L/r,s=F/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=w/s,r=F/s),this.set(n,r,s,t),this}let M=Math.sqrt((p-_)*(p-_)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(d-y)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class V0 extends Ur{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pn(0,0,e,t),this.scissorTest=!1,this.viewport=new pn(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const s=new Un(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rr extends V0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ff extends Un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class W0 extends Un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const f=s[o+0],m=s[o+1],_=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=y;return}if(d!==y||l!==f||c!==m||u!==_){let p=1-a;const g=l*f+c*m+u*_+d*y,M=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const P=Math.sqrt(x),L=Math.atan2(P,g*M);p=Math.sin(p*L)/P,a=Math.sin(a*L)/P}const E=a*M;if(l=l*p+f*E,c=c*p+m*E,u=u*p+_*E,d=d*p+y*E,p===1-a){const P=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=P,c*=P,u*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+u*d+l*m-c*f,e[t+1]=l*_+u*f+c*d-a*m,e[t+2]=c*_+u*m+a*f-l*d,e[t+3]=u*_-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=l(n/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"YZX":this._x=f*u*d+c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d-f*m*_;break;case"XZY":this._x=f*u*d-c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,t=0,n=0){$.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gl=new $,Jh=new Cr;class ho{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),No.subVectors(this.max,Ds),Xr.subVectors(e.a,Ds),jr.subVectors(e.b,Ds),qr.subVectors(e.c,Ds),Oi.subVectors(jr,Xr),Ni.subVectors(qr,jr),cr.subVectors(Xr,qr);let t=[0,-Oi.z,Oi.y,0,-Ni.z,Ni.y,0,-cr.z,cr.y,Oi.z,0,-Oi.x,Ni.z,0,-Ni.x,cr.z,0,-cr.x,-Oi.y,Oi.x,0,-Ni.y,Ni.x,0,-cr.y,cr.x,0];return!_l(t,Xr,jr,qr,No)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,Xr,jr,qr,No))?!1:(Fo.crossVectors(Oi,Ni),t=[Fo.x,Fo.y,Fo.z],_l(t,Xr,jr,qr,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new $,new $,new $,new $,new $,new $,new $,new $],ei=new $,Oo=new ho,Xr=new $,jr=new $,qr=new $,Oi=new $,Ni=new $,cr=new $,Ds=new $,No=new $,Fo=new $,ur=new $;function _l(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ur.fromArray(i,s);const a=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),u=n.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const $0=new ho,Is=new $,vl=new $;class Cc{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);const t=Is.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Is,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(vl)),this.expandByPoint(Is.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new $,xl=new $,Bo=new $,Fi=new $,yl=new $,ko=new $,bl=new $;class Bf{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(xl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Bo),a=Fi.dot(this.direction),l=-Fi.dot(Bo),c=Fi.lengthSq(),u=Math.abs(1-o*o);let d,f,m,_;if(u>0)if(d=o*l-a,f=o*a-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const y=1/u;d*=y,f*=y,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xl).addScaledVector(Bo,f),m}intersectSphere(e,t){Si.subVectors(e.center,this.origin);const n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,r,s){yl.subVectors(t,e),ko.subVectors(n,e),bl.crossVectors(yl,ko);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);const l=a*this.direction.dot(ko.crossVectors(Fi,ko));if(l<0)return null;const c=a*this.direction.dot(yl.cross(Fi));if(c<0||l+c>o)return null;const u=-a*Fi.dot(bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(e,t,n,r,s,o,a,l,c,u,d,f,m,_,y,p){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,f,m,_,y,p)}set(e,t,n,r,s,o,a,l,c,u,d,f,m,_,y,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=m,g[7]=_,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Yr.setFromMatrixColumn(e,0).length(),s=1/Yr.setFromMatrixColumn(e,1).length(),o=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*d,_=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,_=c*u,y=c*d;t[0]=f+y*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,_=c*u,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*d,_=a*u,y=a*d;t[0]=l*u,t[4]=_*c-m,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*u,t[4]=y-f*d,t[8]=_*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+_,t[10]=f-y*d}else if(e.order==="XZY"){const f=o*l,m=o*c,_=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=m*d-_,t[2]=_*d-m,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,j0)}lookAt(e,t,n){const r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Bi.crossVectors(n,On),Bi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Bi.crossVectors(n,On)),Bi.normalize(),zo.crossVectors(On,Bi),r[0]=Bi.x,r[4]=zo.x,r[8]=On.x,r[1]=Bi.y,r[5]=zo.y,r[9]=On.y,r[2]=Bi.z,r[6]=zo.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],_=n[2],y=n[6],p=n[10],g=n[14],M=n[3],x=n[7],E=n[11],P=n[15],L=r[0],w=r[4],F=r[8],k=r[12],b=r[1],C=r[5],G=r[9],X=r[13],N=r[2],W=r[6],V=r[10],ne=r[14],I=r[3],re=r[7],le=r[11],he=r[15];return s[0]=o*L+a*b+l*N+c*I,s[4]=o*w+a*C+l*W+c*re,s[8]=o*F+a*G+l*V+c*le,s[12]=o*k+a*X+l*ne+c*he,s[1]=u*L+d*b+f*N+m*I,s[5]=u*w+d*C+f*W+m*re,s[9]=u*F+d*G+f*V+m*le,s[13]=u*k+d*X+f*ne+m*he,s[2]=_*L+y*b+p*N+g*I,s[6]=_*w+y*C+p*W+g*re,s[10]=_*F+y*G+p*V+g*le,s[14]=_*k+y*X+p*ne+g*he,s[3]=M*L+x*b+E*N+P*I,s[7]=M*w+x*C+E*W+P*re,s[11]=M*F+x*G+E*V+P*le,s[15]=M*k+x*X+E*ne+P*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],_=e[3],y=e[7],p=e[11],g=e[15];return _*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*m-n*l*m)+y*(+t*l*m-t*c*f+s*o*f-r*o*m+r*c*u-s*l*u)+p*(+t*c*d-t*a*m-s*o*d+n*o*m+s*a*u-n*c*u)+g*(-r*a*u-t*l*d+t*a*f+r*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],_=e[12],y=e[13],p=e[14],g=e[15],M=d*p*c-y*f*c+y*l*m-a*p*m-d*l*g+a*f*g,x=_*f*c-u*p*c-_*l*m+o*p*m+u*l*g-o*f*g,E=u*y*c-_*d*c+_*a*m-o*y*m-u*a*g+o*d*g,P=_*d*l-u*y*l-_*a*f+o*y*f+u*a*p-o*d*p,L=t*M+n*x+r*E+s*P;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/L;return e[0]=M*w,e[1]=(y*f*s-d*p*s-y*r*m+n*p*m+d*r*g-n*f*g)*w,e[2]=(a*p*s-y*l*s+y*r*c-n*p*c-a*r*g+n*l*g)*w,e[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*m-n*l*m)*w,e[4]=x*w,e[5]=(u*p*s-_*f*s+_*r*m-t*p*m-u*r*g+t*f*g)*w,e[6]=(_*l*s-o*p*s-_*r*c+t*p*c+o*r*g-t*l*g)*w,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*m+t*l*m)*w,e[8]=E*w,e[9]=(_*d*s-u*y*s-_*n*m+t*y*m+u*n*g-t*d*g)*w,e[10]=(o*y*s-_*a*s+_*n*c-t*y*c-o*n*g+t*a*g)*w,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*m-t*a*m)*w,e[12]=P*w,e[13]=(u*y*r-_*d*r+_*n*f-t*y*f-u*n*p+t*d*p)*w,e[14]=(_*a*r-o*y*r-_*n*l+t*y*l+o*n*p-t*a*p)*w,e[15]=(o*d*r-u*a*r+u*n*l-t*d*l-o*n*f+t*a*f)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,m=s*u,_=s*d,y=o*u,p=o*d,g=a*d,M=l*c,x=l*u,E=l*d,P=n.x,L=n.y,w=n.z;return r[0]=(1-(y+g))*P,r[1]=(m+E)*P,r[2]=(_-x)*P,r[3]=0,r[4]=(m-E)*L,r[5]=(1-(f+g))*L,r[6]=(p+M)*L,r[7]=0,r[8]=(_+x)*w,r[9]=(p-M)*w,r[10]=(1-(f+y))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Yr.set(r[0],r[1],r[2]).length();const o=Yr.set(r[4],r[5],r[6]).length(),a=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ti.copy(this);const c=1/s,u=1/o,d=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,t.setFromRotationMatrix(ti),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ci){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let m,_;if(a===Ci)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===va)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ci){const l=this.elements,c=1/(t-e),u=1/(n-r),d=1/(o-s),f=(t+e)*c,m=(n+r)*u;let _,y;if(a===Ci)_=(o+s)*d,y=-2*d;else if(a===va)_=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yr=new $,ti=new qt,X0=new $(0,0,0),j0=new $(1,1,1),Bi=new $,zo=new $,On=new $,Qh=new qt,ed=new Cr;class Li{constructor(e=0,t=0,n=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ed.setFromEuler(this),this.setFromQuaternion(ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class kf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const td=new $,Kr=new Cr,Mi=new qt,Ho=new $,Os=new $,Y0=new $,K0=new Cr,nd=new $(1,0,0),id=new $(0,1,0),rd=new $(0,0,1),Z0={type:"added"},J0={type:"removed"},Sl={type:"childadded",child:null},Ml={type:"childremoved",child:null};class xn extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new $,t=new Li,n=new Cr,r=new $(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new vt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(nd,e)}rotateY(e){return this.rotateOnAxis(id,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return td.copy(e).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nd,e)}translateY(e){return this.translateOnAxis(id,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ho.copy(e):Ho.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Os,Ho,this.up):Mi.lookAt(Ho,Os,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Kr.setFromRotationMatrix(Mi),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Z0),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++){const s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}xn.DEFAULT_UP=new $(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ni=new $,Ei=new $,El=new $,wi=new $,Zr=new $,Jr=new $,sd=new $,wl=new $,Tl=new $,Al=new $;class pi{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ni.subVectors(e,t),r.cross(ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ni.subVectors(r,t),Ei.subVectors(n,t),El.subVectors(e,t);const o=ni.dot(ni),a=ni.dot(Ei),l=ni.dot(El),c=Ei.dot(Ei),u=Ei.dot(El),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-a*u)*f,_=(o*u-a*l)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static isFrontFacing(e,t,n,r){return ni.subVectors(n,t),Ei.subVectors(e,t),ni.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ni.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Zr.subVectors(r,n),Jr.subVectors(s,n),wl.subVectors(e,n);const l=Zr.dot(wl),c=Jr.dot(wl);if(l<=0&&c<=0)return t.copy(n);Tl.subVectors(e,r);const u=Zr.dot(Tl),d=Jr.dot(Tl);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Zr,o);Al.subVectors(e,s);const m=Zr.dot(Al),_=Jr.dot(Al);if(_>=0&&m<=_)return t.copy(s);const y=m*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Jr,a);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return sd.subVectors(s,r),a=(d-u)/(d-u+(m-_)),t.copy(r).addScaledVector(sd,a);const g=1/(p+y+f);return o=y*g,a=f*g,t.copy(n).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ut{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ot.workingColorSpace){if(e=Rc(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Rl(o,s,e+1/3),this.g=Rl(o,s,e),this.b=Rl(o,s,e-1/3)}return Ot.toWorkingColorSpace(this,r),this}setStyle(e,t=hi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=pl(e.r),this.g=pl(e.g),this.b=pl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return Ot.fromWorkingColorSpace(_n.copy(this),e),Math.round(fn(_n.r*255,0,255))*65536+Math.round(fn(_n.g*255,0,255))*256+Math.round(fn(_n.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.fromWorkingColorSpace(_n.copy(this),t);const n=_n.r,r=_n.g,s=_n.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=hi){Ot.fromWorkingColorSpace(_n.copy(this),e);const t=_n.r,n=_n.g,r=_n.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Go);const n=Hs(ki.h,Go.h,t),r=Hs(ki.s,Go.s,t),s=Hs(ki.l,Go.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Ut;Ut.NAMES=zf;let Q0=0;class Pa extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=ms,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$h&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class eo extends Pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new $,Vo=new Re;class mi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return k0("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=os(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),n=Sn(n,this.array),r=Sn(r,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xh&&(e.usage=this.usage),e}}class Hf extends mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gf extends mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Yt extends mi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ev=0;const $n=new qt,Cl=new xn,Qr=new $,Nn=new ho,Ns=new ho,dn=new $;class qn extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?Gf:Hf)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Nn.min,Ns.min),Nn.expandByPoint(dn),dn.addVectors(Nn.max,Ns.max),Nn.expandByPoint(dn)):(Nn.expandByPoint(Ns.min),Nn.expandByPoint(Ns.max))}Nn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(dn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)dn.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(e,c),dn.add(Qr)),r=Math.max(r,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mi(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new $,l[F]=new $;const c=new $,u=new $,d=new $,f=new Re,m=new Re,_=new Re,y=new $,p=new $;function g(F,k,b){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,k),d.fromBufferAttribute(n,b),f.fromBufferAttribute(s,F),m.fromBufferAttribute(s,k),_.fromBufferAttribute(s,b),u.sub(c),d.sub(c),m.sub(f),_.sub(f);const C=1/(m.x*_.y-_.x*m.y);isFinite(C)&&(y.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(C),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(C),a[F].add(y),a[k].add(y),a[b].add(y),l[F].add(p),l[k].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,k=M.length;F<k;++F){const b=M[F],C=b.start,G=b.count;for(let X=C,N=C+G;X<N;X+=3)g(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const x=new $,E=new $,P=new $,L=new $;function w(F){P.fromBufferAttribute(r,F),L.copy(P);const k=a[F];x.copy(k),x.sub(P.multiplyScalar(P.dot(k))).normalize(),E.crossVectors(L,k);const C=E.dot(l[F])<0?-1:1;o.setXYZW(F,x.x,x.y,x.z,C)}for(let F=0,k=M.length;F<k;++F){const b=M[F],C=b.start,G=b.count;for(let X=C,N=C+G;X<N;X+=3)w(e.getX(X+0)),w(e.getX(X+1)),w(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,u=new $,d=new $;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*u;for(let g=0;g<u;g++)f[_++]=c[m++]}return new mi(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const od=new qt,hr=new Bf,Wo=new Cc,ad=new $,es=new $,ts=new $,ns=new $,Ll=new $,$o=new $,Xo=new Re,jo=new Re,qo=new Re,ld=new $,cd=new $,ud=new $,Yo=new $,Ko=new $;class en extends xn{constructor(e=new qn,t=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){$o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Ll.fromBufferAttribute(d,e),o?$o.addScaledVector(Ll,u):$o.addScaledVector(Ll.sub(t),u))}t.add($o)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),hr.copy(e.ray).recast(e.near),!(Wo.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Wo,ad)===null||hr.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(s).invert(),hr.copy(e.ray).applyMatrix4(od),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){const p=f[_],g=o[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,P=x;E<P;E+=3){const L=a.getX(E),w=a.getX(E+1),F=a.getX(E+2);r=Zo(this,g,e,n,c,u,d,L,w,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let p=_,g=y;p<g;p+=3){const M=a.getX(p),x=a.getX(p+1),E=a.getX(p+2);r=Zo(this,o,e,n,c,u,d,M,x,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=f.length;_<y;_++){const p=f[_],g=o[p.materialIndex],M=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=M,P=x;E<P;E+=3){const L=E,w=E+1,F=E+2;r=Zo(this,g,e,n,c,u,d,L,w,F),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let p=_,g=y;p<g;p+=3){const M=p,x=p+1,E=p+2;r=Zo(this,o,e,n,c,u,d,M,x,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function tv(i,e,t,n,r,s,o,a){let l;if(e.side===Pn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===gi,a),l===null)return null;Ko.copy(a),Ko.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:i}}function Zo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,es),i.getVertexPosition(l,ts),i.getVertexPosition(c,ns);const u=tv(i,e,t,n,es,ts,ns,Yo);if(u){r&&(Xo.fromBufferAttribute(r,a),jo.fromBufferAttribute(r,l),qo.fromBufferAttribute(r,c),u.uv=pi.getInterpolation(Yo,es,ts,ns,Xo,jo,qo,new Re)),s&&(Xo.fromBufferAttribute(s,a),jo.fromBufferAttribute(s,l),qo.fromBufferAttribute(s,c),u.uv1=pi.getInterpolation(Yo,es,ts,ns,Xo,jo,qo,new Re)),o&&(ld.fromBufferAttribute(o,a),cd.fromBufferAttribute(o,l),ud.fromBufferAttribute(o,c),u.normal=pi.getInterpolation(Yo,es,ts,ns,ld,cd,ud,new $),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new $,materialIndex:0};pi.getNormal(es,ts,ns,d.normal),u.face=d}return u}class fo extends qn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function _(y,p,g,M,x,E,P,L,w,F,k){const b=E/w,C=P/F,G=E/2,X=P/2,N=L/2,W=w+1,V=F+1;let ne=0,I=0;const re=new $;for(let le=0;le<V;le++){const he=le*C-X;for(let Se=0;Se<W;Se++){const Ce=Se*b-G;re[y]=Ce*M,re[p]=he*x,re[g]=N,c.push(re.x,re.y,re.z),re[y]=0,re[p]=0,re[g]=L>0?1:-1,u.push(re.x,re.y,re.z),d.push(Se/w),d.push(1-le/F),ne+=1}}for(let le=0;le<F;le++)for(let he=0;he<w;he++){const Se=f+he+W*le,Ce=f+he+W*(le+1),J=f+(he+1)+W*(le+1),de=f+(he+1)+W*le;l.push(Se,Ce,de),l.push(Ce,J,de),I+=6}a.addGroup(m,I,k),m+=I,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Mn(i){const e={};for(let t=0;t<i.length;t++){const n=bs(i[t]);for(const r in n)e[r]=n[r]}return e}function nv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vf(i){return i.getRenderTarget()===null?i.outputColorSpace:Ot.workingColorSpace}const iv={clone:bs,merge:Mn};var rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends Pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Wf extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new $,hd=new Re,dd=new Re;class jn extends Wf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,hd,dd),t.subVectors(dd,hd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const is=-90,rs=1;class ov extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn(is,rs,e,t);r.layers=this.layers,this.add(r);const s=new jn(is,rs,e,t);s.layers=this.layers,this.add(s);const o=new jn(is,rs,e,t);o.layers=this.layers,this.add(o);const a=new jn(is,rs,e,t);a.layers=this.layers,this.add(a);const l=new jn(is,rs,e,t);l.layers=this.layers,this.add(l);const c=new jn(is,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class $f extends Un{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:vs,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class av extends Rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $f(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new fo(5,5,5),s=new Zi({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:qi});s.uniforms.tEquirect.value=t;const o=new en(r,s),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Cn),new ov(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Pl=new $,lv=new $,cv=new vt;class Gi{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Pl.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cv.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new Cc,Jo=new $;class Lc{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],y=r[10],p=r[11],g=r[12],M=r[13],x=r[14],E=r[15];if(n[0].setComponents(l-s,f-c,p-m,E-g).normalize(),n[1].setComponents(l+s,f+c,p+m,E+g).normalize(),n[2].setComponents(l+o,f+u,p+_,E+M).normalize(),n[3].setComponents(l-o,f-u,p-_,E-M).normalize(),n[4].setComponents(l-a,f-d,p-y,E-x).normalize(),t===Ci)n[5].setComponents(l+a,f+d,p+y,E+x).normalize();else if(t===va)n[5].setComponents(a,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function uv(i,e){const t=e.isWebGL2,n=new WeakMap;function r(c,u){const d=c.array,f=c.usage,m=d.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,d,f),c.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function s(c,u,d){const f=u.array,m=u._updateRange,_=u.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&_.length===0&&i.bufferSubData(d,0,f),_.length!==0){for(let y=0,p=_.length;y<p;y++){const g=_[y];t?i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count):i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f.subarray(g.start,g.start+g.count))}u.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);if(d===void 0)n.set(c,r(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,c,u),d.version=c.version}}return{get:o,remove:a,update:l}}class po extends qn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,m=[],_=[],y=[],p=[];for(let g=0;g<u;g++){const M=g*f-o;for(let x=0;x<c;x++){const E=x*d-s;_.push(E,-M,0),y.push(0,0,1),p.push(x/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){const x=M+c*g,E=M+c*(g+1),P=M+1+c*(g+1),L=M+1+c*g;m.push(x,E,L),m.push(E,P,L)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.widthSegments,e.heightSegments)}}var hv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xv=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ev=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Iv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ov=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$v=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,rx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ux=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_x=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
			uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		#endif
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Kx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ay=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ly=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Uy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:hv,alphahash_pars_fragment:dv,alphamap_fragment:fv,alphamap_pars_fragment:pv,alphatest_fragment:mv,alphatest_pars_fragment:gv,aomap_fragment:_v,aomap_pars_fragment:vv,batching_pars_vertex:xv,batching_vertex:yv,begin_vertex:bv,beginnormal_vertex:Sv,bsdfs:Mv,iridescence_fragment:Ev,bumpmap_pars_fragment:wv,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:Rv,clipping_planes_vertex:Cv,color_fragment:Lv,color_pars_fragment:Pv,color_pars_vertex:Uv,color_vertex:Dv,common:Iv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Bv,emissivemap_fragment:kv,emissivemap_pars_fragment:zv,colorspace_fragment:Hv,colorspace_pars_fragment:Gv,envmap_fragment:Vv,envmap_common_pars_fragment:Wv,envmap_pars_fragment:$v,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:rx,envmap_vertex:jv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:Kv,fog_pars_fragment:Zv,gradientmap_pars_fragment:Jv,lightmap_fragment:Qv,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:sx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:dx,lights_fragment_end:fx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:_x,map_fragment:vx,map_pars_fragment:xx,map_particle_fragment:yx,map_particle_pars_fragment:bx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Ex,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Lx,normal_pars_fragment:Px,normal_pars_vertex:Ux,normal_vertex:Dx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Bx,opaque_fragment:kx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Gx,dithering_fragment:Vx,dithering_pars_fragment:Wx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Kx,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:ry,transmission_fragment:sy,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:_y,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:yy,equirect_vert:by,equirect_frag:Sy,linedashed_vert:My,linedashed_frag:Ey,meshbasic_vert:wy,meshbasic_frag:Ty,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Ly,meshnormal_vert:Py,meshnormal_frag:Uy,meshphong_vert:Dy,meshphong_frag:Iy,meshphysical_vert:Oy,meshphysical_frag:Ny,meshtoon_vert:Fy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Gy,sprite_vert:Vy,sprite_frag:Wy},Te={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},di={basic:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ut(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ut(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Mn([Te.points,Te.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Mn([Te.common,Te.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Mn([Te.sprite,Te.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Mn([Te.common,Te.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Mn([Te.lights,Te.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};di.physical={uniforms:Mn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Qo={r:0,b:0,g:0},fr=new Li,$y=new qt;function Xy(i,e,t,n,r,s,o){const a=new Ut(0);let l=s===!0?0:1,c,u,d=null,f=0,m=null;function _(p,g){let M=!1,x=g.isScene===!0?g.background:null;x&&x.isTexture&&(x=(g.backgroundBlurriness>0?t:e).get(x)),x===null?y(a,l):x&&x.isColor&&(y(x,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ca)?(u===void 0&&(u=new en(new fo(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:bs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),fr.copy(g.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(fr)),u.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Ht,(d!==x||f!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,m=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new en(new po(2,2),new Zi({name:"BackgroundMaterial",uniforms:bs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ot.getTransfer(x.colorSpace)!==Ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,g){p.getRGB(Qo,Vf(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),l=g,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(a,l)},render:_}}function jy(i,e,t,n){const r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null);let c=l,u=!1;function d(N,W,V,ne,I){let re=!1;if(o){const le=y(ne,V,W);c!==le&&(c=le,m(c.object)),re=g(N,ne,V,I),re&&M(N,ne,V,I)}else{const le=W.wireframe===!0;(c.geometry!==ne.id||c.program!==V.id||c.wireframe!==le)&&(c.geometry=ne.id,c.program=V.id,c.wireframe=le,re=!0)}I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(re||u)&&(u=!1,F(N,W,V,ne),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function f(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function m(N){return n.isWebGL2?i.bindVertexArray(N):s.bindVertexArrayOES(N)}function _(N){return n.isWebGL2?i.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function y(N,W,V){const ne=V.wireframe===!0;let I=a[N.id];I===void 0&&(I={},a[N.id]=I);let re=I[W.id];re===void 0&&(re={},I[W.id]=re);let le=re[ne];return le===void 0&&(le=p(f()),re[ne]=le),le}function p(N){const W=[],V=[],ne=[];for(let I=0;I<r;I++)W[I]=0,V[I]=0,ne[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:V,attributeDivisors:ne,object:N,attributes:{},index:null}}function g(N,W,V,ne){const I=c.attributes,re=W.attributes;let le=0;const he=V.getAttributes();for(const Se in he)if(he[Se].location>=0){const J=I[Se];let de=re[Se];if(de===void 0&&(Se==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),Se==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;le++}return c.attributesNum!==le||c.index!==ne}function M(N,W,V,ne){const I={},re=W.attributes;let le=0;const he=V.getAttributes();for(const Se in he)if(he[Se].location>=0){let J=re[Se];J===void 0&&(Se==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),Se==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const de={};de.attribute=J,J&&J.data&&(de.data=J.data),I[Se]=de,le++}c.attributes=I,c.attributesNum=le,c.index=ne}function x(){const N=c.newAttributes;for(let W=0,V=N.length;W<V;W++)N[W]=0}function E(N){P(N,0)}function P(N,W){const V=c.newAttributes,ne=c.enabledAttributes,I=c.attributeDivisors;V[N]=1,ne[N]===0&&(i.enableVertexAttribArray(N),ne[N]=1),I[N]!==W&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,W),I[N]=W)}function L(){const N=c.newAttributes,W=c.enabledAttributes;for(let V=0,ne=W.length;V<ne;V++)W[V]!==N[V]&&(i.disableVertexAttribArray(V),W[V]=0)}function w(N,W,V,ne,I,re,le){le===!0?i.vertexAttribIPointer(N,W,V,I,re):i.vertexAttribPointer(N,W,V,ne,I,re)}function F(N,W,V,ne){if(n.isWebGL2===!1&&(N.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const I=ne.attributes,re=V.getAttributes(),le=W.defaultAttributeValues;for(const he in re){const Se=re[he];if(Se.location>=0){let Ce=I[he];if(Ce===void 0&&(he==="instanceMatrix"&&N.instanceMatrix&&(Ce=N.instanceMatrix),he==="instanceColor"&&N.instanceColor&&(Ce=N.instanceColor)),Ce!==void 0){const J=Ce.normalized,de=Ce.itemSize,ae=t.get(Ce);if(ae===void 0)continue;const We=ae.buffer,Ue=ae.type,Ae=ae.bytesPerElement,tt=n.isWebGL2===!0&&(Ue===i.INT||Ue===i.UNSIGNED_INT||Ce.gpuType===wf);if(Ce.isInterleavedBufferAttribute){const ke=Ce.data,Q=ke.stride,At=Ce.offset;if(ke.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Se.locationSize;Fe++)P(Se.location+Fe,ke.meshPerAttribute);N.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let Fe=0;Fe<Se.locationSize;Fe++)E(Se.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Fe=0;Fe<Se.locationSize;Fe++)w(Se.location+Fe,de/Se.locationSize,Ue,J,Q*Ae,(At+de/Se.locationSize*Fe)*Ae,tt)}else{if(Ce.isInstancedBufferAttribute){for(let ke=0;ke<Se.locationSize;ke++)P(Se.location+ke,Ce.meshPerAttribute);N.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let ke=0;ke<Se.locationSize;ke++)E(Se.location+ke);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ke=0;ke<Se.locationSize;ke++)w(Se.location+ke,de/Se.locationSize,Ue,J,de*Ae,de/Se.locationSize*ke*Ae,tt)}}else if(le!==void 0){const J=le[he];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Se.location,J);break;case 3:i.vertexAttrib3fv(Se.location,J);break;case 4:i.vertexAttrib4fv(Se.location,J);break;default:i.vertexAttrib1fv(Se.location,J)}}}}L()}function k(){G();for(const N in a){const W=a[N];for(const V in W){const ne=W[V];for(const I in ne)_(ne[I].object),delete ne[I];delete W[V]}delete a[N]}}function b(N){if(a[N.id]===void 0)return;const W=a[N.id];for(const V in W){const ne=W[V];for(const I in ne)_(ne[I].object),delete ne[I];delete W[V]}delete a[N.id]}function C(N){for(const W in a){const V=a[W];if(V[N.id]===void 0)continue;const ne=V[N.id];for(const I in ne)_(ne[I].object),delete ne[I];delete V[N.id]}}function G(){X(),u=!0,c!==l&&(c=l,m(c.object))}function X(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:X,dispose:k,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:E,disableUnusedAttributes:L}}function qy(i,e,t,n){const r=n.isWebGL2;let s;function o(u){s=u}function a(u,d){i.drawArrays(s,u,d),t.update(d,s,1)}function l(u,d,f){if(f===0)return;let m,_;if(r)m=i,_="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](s,u,d,f),t.update(d,s,f)}function c(u,d,f){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(u[_],d[_]);else{m.multiDrawArraysWEBGL(s,u,0,d,0,f);let _=0;for(let y=0;y<f;y++)_+=d[y];t.update(_,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yy(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,E=o||e.has("OES_texture_float"),P=x&&E,L=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:M,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:L}}function Ky(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Gi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||r;return r=f,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const M=s?0:n,x=M*4;let E=g.clippingState||null;l.value=E,E=u(_,f,x,m);for(let P=0;P!==x;++P)E[P]=t[P];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,_){const y=d!==null?d.length:0;let p=null;if(y!==0){if(p=l.value,_!==!0||p===null){const g=m+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,E=m;x!==y;++x,E+=4)o.copy(d[x]).applyMatrix4(M,a),o.normal.toArray(p,E),p[E+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Zy(i){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=vs:a===tc&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===tc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new av(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class jf extends Wf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const cs=4,fd=[.125,.215,.35,.446,.526,.582],yr=20,Ul=new jf,pd=new Ut;let Dl=null,Il=0,Ol=0;const mr=(1+Math.sqrt(5))/2,ss=1/mr,md=[new $(1,1,1),new $(-1,1,1),new $(1,1,-1),new $(-1,1,-1),new $(0,mr,ss),new $(0,mr,-ss),new $(ss,0,mr),new $(-ss,0,mr),new $(mr,ss,0),new $(-mr,ss,0)];class gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Il,Ol),e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Js,format:si,colorSpace:Ji,depthBuffer:!1},r=_d(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(s)),this._blurMaterial=Qy(s,e,t)}return r}_compileMaterial(e){const t=new en(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,n,r){const a=new jn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(pd),u.toneMapping=Yi,u.autoClear=!1;const m=new eo({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),_=new en(new fo,m);let y=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,y=!0):(m.color.copy(pd),y=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):M===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const x=this._cubeSize;ea(r,M*x,g>2?x:0,x,x),u.setRenderTarget(r),y&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===vs||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new en(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ea(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ul)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=md[(r-1)%md.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new en(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*yr-1),y=s/_,p=isFinite(s)?1+Math.floor(u*y):yr;p>yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yr}`);const g=[];let M=0;for(let w=0;w<yr;++w){const F=w/y,k=Math.exp(-F*F/2);g.push(k),w===0?M+=k:w<p&&(M+=2*k)}for(let w=0;w<g.length;w++)g[w]=g[w]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-n;const E=this._sizeLods[r],P=3*E*(r>x-cs?r-x+cs:0),L=4*(this._cubeSize-E);ea(t,P,L,3*E,2*E),l.setRenderTarget(t),l.render(d,Ul)}}function Jy(i){const e=[],t=[],n=[];let r=i;const s=i-cs+1+fd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-cs?l=fd[o-i+cs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,y=3,p=2,g=1,M=new Float32Array(y*_*m),x=new Float32Array(p*_*m),E=new Float32Array(g*_*m);for(let L=0;L<m;L++){const w=L%3*2/3-1,F=L>2?0:-1,k=[w,F,0,w+2/3,F,0,w+2/3,F+1,0,w,F,0,w+2/3,F+1,0,w,F+1,0];M.set(k,y*_*L),x.set(f,p*_*L);const b=[L,L,L,L,L,L];E.set(b,g*_*L)}const P=new qn;P.setAttribute("position",new mi(M,y)),P.setAttribute("uv",new mi(x,p)),P.setAttribute("faceIndex",new mi(E,g)),e.push(P),r>cs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _d(i,e,t){const n=new Rr(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Qy(i,e,t){const n=new Float32Array(yr),r=new $(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function vd(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function xd(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ec||l===tc,u=l===vs||l===xs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new gd(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new gd(i));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nb(i,e,t,n){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const y=f.morphAttributes[_];for(let p=0,g=y.length;p<g;p++)e.remove(y[p])}f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const _ in m){const y=m[_];for(let p=0,g=y.length;p<g;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,_=d.attributes.position;let y=0;if(m!==null){const M=m.array;y=m.version;for(let x=0,E=M.length;x<E;x+=3){const P=M[x+0],L=M[x+1],w=M[x+2];f.push(P,L,L,w,w,P)}}else if(_!==void 0){const M=_.array;y=_.version;for(let x=0,E=M.length/3-1;x<E;x+=3){const P=x+0,L=x+1,w=x+2;f.push(P,L,L,w,w,P)}}else return;const p=new(If(f)?Gf:Hf)(f,1);p.version=y;const g=s.get(d);g&&e.remove(g),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ib(i,e,t,n){const r=n.isWebGL2;let s;function o(m){s=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function u(m,_){i.drawElements(s,_,a,m*l),t.update(_,s,1)}function d(m,_,y){if(y===0)return;let p,g;if(r)p=i,g="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,_,a,m*l,y),t.update(_,s,y)}function f(m,_,y){if(y===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<y;g++)this.render(m[g]/l,_[g]);else{p.multiDrawElementsWEBGL(s,_,0,a,m,0,y);let g=0;for(let M=0;M<y;M++)g+=_[M];t.update(g,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function rb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sb(i,e){return i[0]-e[0]}function ob(i,e){return Math.abs(e[1])-Math.abs(i[1])}function ab(i,e,t){const n={},r=new Float32Array(8),s=new WeakMap,o=new pn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0;let y=s.get(u);if(y===void 0||y.count!==_){let G=function(){b.dispose(),s.delete(u),u.removeEventListener("dispose",G)};y!==void 0&&y.texture.dispose();const p=u.morphAttributes.position!==void 0,g=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,x=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let L=0;p===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let w=u.attributes.position.count*L,F=1;w>e.maxTextureSize&&(F=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const k=new Float32Array(w*F*4*_),b=new Ff(k,w,F,_);b.type=Ri,b.needsUpdate=!0;const C=L*4;for(let X=0;X<_;X++){const N=x[X],W=E[X],V=P[X],ne=w*F*4*X;for(let I=0;I<N.count;I++){const re=I*C;p===!0&&(o.fromBufferAttribute(N,I),k[ne+re+0]=o.x,k[ne+re+1]=o.y,k[ne+re+2]=o.z,k[ne+re+3]=0),g===!0&&(o.fromBufferAttribute(W,I),k[ne+re+4]=o.x,k[ne+re+5]=o.y,k[ne+re+6]=o.z,k[ne+re+7]=0),M===!0&&(o.fromBufferAttribute(V,I),k[ne+re+8]=o.x,k[ne+re+9]=o.y,k[ne+re+10]=o.z,k[ne+re+11]=V.itemSize===4?o.w:1)}}y={count:_,texture:b,size:new Re(w,F)},s.set(u,y),u.addEventListener("dispose",G)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let p=0;for(let M=0;M<f.length;M++)p+=f[M];const g=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",g),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{const m=f===void 0?0:f.length;let _=n[u.id];if(_===void 0||_.length!==m){_=[];for(let x=0;x<m;x++)_[x]=[x,0];n[u.id]=_}for(let x=0;x<m;x++){const E=_[x];E[0]=x,E[1]=f[x]}_.sort(ob);for(let x=0;x<8;x++)x<m&&_[x][1]?(a[x][0]=_[x][0],a[x][1]=_[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(sb);const y=u.morphAttributes.position,p=u.morphAttributes.normal;let g=0;for(let x=0;x<8;x++){const E=a[x],P=E[0],L=E[1];P!==Number.MAX_SAFE_INTEGER&&L?(y&&u.getAttribute("morphTarget"+x)!==y[P]&&u.setAttribute("morphTarget"+x,y[P]),p&&u.getAttribute("morphNormal"+x)!==p[P]&&u.setAttribute("morphNormal"+x,p[P]),r[x]=L,g+=L):(y&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),p&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),r[x]=0)}const M=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function lb(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class qf extends Un{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Tr,u!==Tr&&u!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Tr&&(n=Wi),n===void 0&&u===ys&&(n=wr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Yf=new Un,Kf=new qf(1,1);Kf.compareFunction=Uf;const Zf=new Ff,Jf=new W0,Qf=new $f,yd=[],bd=[],Sd=new Float32Array(16),Md=new Float32Array(9),Ed=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=yd[r];if(s===void 0&&(s=new Float32Array(r),yd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ua(i,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ub(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function hb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function db(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function fb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),an(t,n)}}function pb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Md.set(n),i.uniformMatrix3fv(this.addr,!1,Md),an(t,n)}}function mb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Sd.set(n),i.uniformMatrix4fv(this.addr,!1,Sd),an(t,n)}}function gb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _b(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function vb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function xb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function yb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function Sb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function Mb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Eb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);const s=this.type===i.SAMPLER_2D_SHADOW?Kf:Yf;t.setTexture2D(e||s,r)}function wb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jf,r)}function Tb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Qf,r)}function Ab(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zf,r)}function Rb(i){switch(i){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return xb;case 5125:return yb;case 36294:return bb;case 36295:return Sb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Cb(i,e){i.uniform1fv(this.addr,e)}function Lb(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Pb(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Ub(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Db(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ib(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ob(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nb(i,e){i.uniform1iv(this.addr,e)}function Fb(i,e){i.uniform2iv(this.addr,e)}function Bb(i,e){i.uniform3iv(this.addr,e)}function kb(i,e){i.uniform4iv(this.addr,e)}function zb(i,e){i.uniform1uiv(this.addr,e)}function Hb(i,e){i.uniform2uiv(this.addr,e)}function Gb(i,e){i.uniform3uiv(this.addr,e)}function Vb(i,e){i.uniform4uiv(this.addr,e)}function Wb(i,e,t){const n=this.cache,r=e.length,s=Ua(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Yf,s[o])}function $b(i,e,t){const n=this.cache,r=e.length,s=Ua(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jf,s[o])}function Xb(i,e,t){const n=this.cache,r=e.length,s=Ua(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qf,s[o])}function jb(i,e,t){const n=this.cache,r=e.length,s=Ua(t,r);on(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Zf,s[o])}function qb(i){switch(i){case 5126:return Cb;case 35664:return Lb;case 35665:return Pb;case 35666:return Ub;case 35674:return Db;case 35675:return Ib;case 35676:return Ob;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return Bb;case 35669:case 35673:return kb;case 5125:return zb;case 36294:return Hb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return jb}}class Yb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}}class Kb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}}class Zb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Nl=/(\w+)(\])?(\[|\.)?/g;function wd(i,e){i.seq.push(e),i.map[e.id]=e}function Jb(i,e,t){const n=i.name,r=n.length;for(Nl.lastIndex=0;;){const s=Nl.exec(n),o=Nl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){wd(t,c===void 0?new Yb(a,i,e):new Kb(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Zb(a),wd(t,d)),t=d}}}class sa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jb(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Td(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qb=37297;let eS=0;function tS(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function nS(i){const e=Ot.getPrimaries(Ot.workingColorSpace),t=Ot.getPrimaries(i);let n;switch(e===t?n="":e===_a&&t===ga?n="LinearDisplayP3ToLinearSRGB":e===ga&&t===_a&&(n="LinearSRGBToLinearDisplayP3"),i){case Ji:case La:return[n,"LinearTransferOETF"];case hi:case Ac:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ad(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+tS(i.getShaderSource(e),o)}else return r}function iS(i,e){const t=nS(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rS(i,e){let t;switch(e){case J_:t="Linear";break;case Q_:t="Reinhard";break;case e0:t="OptimizedCineon";break;case t0:t="ACESFilmic";break;case i0:t="AgX";break;case r0:t="Neutral";break;case n0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function sS(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(us).join(`
`)}function oS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function aS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function us(i){return i!==""}function Rd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(cS,hS)}const uS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hS(i,e){let t=_t[e];if(t===void 0){const n=uS.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(dS,fS)}function fS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(e+=`precision ${i.precision} sampler3D;
		precision ${i.precision} sampler2DArray;
		precision ${i.precision} sampler2DShadow;
		precision ${i.precision} samplerCubeShadow;
		precision ${i.precision} sampler2DArrayShadow;
		precision ${i.precision} isampler2D;
		precision ${i.precision} isampler3D;
		precision ${i.precision} isamplerCube;
		precision ${i.precision} isampler2DArray;
		precision ${i.precision} usampler2D;
		precision ${i.precision} usampler3D;
		precision ${i.precision} usamplerCube;
		precision ${i.precision} usampler2DArray;
		`),i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===T_?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case xs:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function _S(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case K_:e="ENVMAP_BLENDING_MIX";break;case Z_:e="ENVMAP_BLENDING_ADD";break}return e}function vS(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function xS(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=pS(t),c=mS(t),u=gS(t),d=_S(t),f=vS(t),m=t.isWebGL2?"":sS(t),_=oS(t),y=aS(s),p=r.createProgram();let g,M,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),g.length>0&&(g+=`
`),M=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),M.length>0&&(M+=`
`)):(g=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),M=[m,Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?_t.tonemapping_pars_fragment:"",t.toneMapping!==Yi?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),o=oc(o),o=Rd(o,t),o=Cd(o,t),a=oc(a),a=Rd(a,t),a=Cd(a,t),o=Ld(o),a=Ld(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const E=x+g+o,P=x+M+a,L=Td(r,r.VERTEX_SHADER,E),w=Td(r,r.FRAGMENT_SHADER,P);r.attachShader(p,L),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function F(G){if(i.debug.checkShaderErrors){const X=r.getProgramInfoLog(p).trim(),N=r.getShaderInfoLog(L).trim(),W=r.getShaderInfoLog(w).trim();let V=!0,ne=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,L,w);else{const I=Ad(r,L,"vertex"),re=Ad(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+X+`
`+I+`
`+re)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(N===""||W==="")&&(ne=!1);ne&&(G.diagnostics={runnable:V,programLog:X,vertexShader:{log:N,prefix:g},fragmentShader:{log:W,prefix:M}})}r.deleteShader(L),r.deleteShader(w),k=new sa(r,p),b=lS(r,p)}let k;this.getUniforms=function(){return k===void 0&&F(this),k};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(p,Qb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=w,this}let yS=0;class bS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new SS(e),t.set(e,n)),n}}class SS{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}}function MS(i,e,t,n,r,s,o){const a=new kf,l=new bS,c=new Set,u=[],d=r.isWebGL2,f=r.logarithmicDepthBuffer,m=r.vertexTextures;let _=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,C,G,X,N){const W=X.fog,V=N.geometry,ne=b.isMeshStandardMaterial?X.environment:null,I=(b.isMeshStandardMaterial?t:e).get(b.envMap||ne),re=I&&I.mapping===Ca?I.image.height:null,le=y[b.type];b.precision!==null&&(_=r.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=he!==void 0?he.length:0;let Ce=0;V.morphAttributes.position!==void 0&&(Ce=1),V.morphAttributes.normal!==void 0&&(Ce=2),V.morphAttributes.color!==void 0&&(Ce=3);let J,de,ae,We;if(le){const ge=di[le];J=ge.vertexShader,de=ge.fragmentShader}else J=b.vertexShader,de=b.fragmentShader,l.update(b),ae=l.getVertexShaderID(b),We=l.getFragmentShaderID(b);const Ue=i.getRenderTarget(),Ae=N.isInstancedMesh===!0,tt=N.isBatchedMesh===!0,ke=!!b.map,Q=!!b.matcap,At=!!I,Fe=!!b.aoMap,Ze=!!b.lightMap,$e=!!b.bumpMap,dt=!!b.normalMap,nt=!!b.displacementMap,it=!!b.emissiveMap,Rt=!!b.metalnessMap,D=!!b.roughnessMap,T=b.anisotropy>0,se=b.clearcoat>0,ce=b.iridescence>0,ve=b.sheen>0,pe=b.transmission>0,Ke=T&&!!b.anisotropyMap,je=se&&!!b.clearcoatMap,be=se&&!!b.clearcoatNormalMap,Ee=se&&!!b.clearcoatRoughnessMap,Je=ce&&!!b.iridescenceMap,ye=ce&&!!b.iridescenceThicknessMap,Nt=ve&&!!b.sheenColorMap,ot=ve&&!!b.sheenRoughnessMap,Ge=!!b.specularMap,De=!!b.specularColorMap,Be=!!b.specularIntensityMap,O=pe&&!!b.transmissionMap,ue=pe&&!!b.thicknessMap,Ie=!!b.gradientMap,H=!!b.alphaMap,B=b.alphaTest>0,U=!!b.alphaHash,z=!!b.extensions;let K=Yi;b.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(K=i.toneMapping);const xe={isWebGL2:d,shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:de,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:We,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:tt,instancing:Ae,instancingColor:Ae&&N.instanceColor!==null,instancingMorph:Ae&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:Q,envMap:At,envMapMode:At&&I.mapping,envMapCubeUVHeight:re,aoMap:Fe,lightMap:Ze,bumpMap:$e,normalMap:dt,displacementMap:m&&nt,emissiveMap:it,normalMapObjectSpace:dt&&b.normalMapType===g0,normalMapTangentSpace:dt&&b.normalMapType===m0,metalnessMap:Rt,roughnessMap:D,anisotropy:T,anisotropyMap:Ke,clearcoat:se,clearcoatMap:je,clearcoatNormalMap:be,clearcoatRoughnessMap:Ee,iridescence:ce,iridescenceMap:Je,iridescenceThicknessMap:ye,sheen:ve,sheenColorMap:Nt,sheenRoughnessMap:ot,specularMap:Ge,specularColorMap:De,specularIntensityMap:Be,transmission:pe,transmissionMap:O,thicknessMap:ue,gradientMap:Ie,opaque:b.transparent===!1&&b.blending===ms&&b.alphaToCoverage===!1,alphaMap:H,alphaTest:B,alphaHash:U,combine:b.combine,mapUv:ke&&p(b.map.channel),aoMapUv:Fe&&p(b.aoMap.channel),lightMapUv:Ze&&p(b.lightMap.channel),bumpMapUv:$e&&p(b.bumpMap.channel),normalMapUv:dt&&p(b.normalMap.channel),displacementMapUv:nt&&p(b.displacementMap.channel),emissiveMapUv:it&&p(b.emissiveMap.channel),metalnessMapUv:Rt&&p(b.metalnessMap.channel),roughnessMapUv:D&&p(b.roughnessMap.channel),anisotropyMapUv:Ke&&p(b.anisotropyMap.channel),clearcoatMapUv:je&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(b.sheenRoughnessMap.channel),specularMapUv:Ge&&p(b.specularMap.channel),specularColorMapUv:De&&p(b.specularColorMap.channel),specularIntensityMapUv:Be&&p(b.specularIntensityMap.channel),transmissionMapUv:O&&p(b.transmissionMap.channel),thicknessMapUv:ue&&p(b.thicknessMap.channel),alphaMapUv:H&&p(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(dt||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ke||H),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ce,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ot.getTransfer(b.map.colorSpace)===Ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ii,flipSided:b.side===Pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:z&&b.extensions.derivatives===!0,extensionFragDepth:z&&b.extensions.fragDepth===!0,extensionDrawBuffers:z&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:z&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:z&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:z&&b.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function M(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const G in b.defines)C.push(G),C.push(b.defines[G]);return b.isRawShaderMaterial===!1&&(x(C,b),E(C,b),C.push(i.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function x(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function E(b,C){a.disableAll(),C.isWebGL2&&a.enable(0),C.supportsVertexTextures&&a.enable(1),C.instancing&&a.enable(2),C.instancingColor&&a.enable(3),C.instancingMorph&&a.enable(4),C.matcap&&a.enable(5),C.envMap&&a.enable(6),C.normalMapObjectSpace&&a.enable(7),C.normalMapTangentSpace&&a.enable(8),C.clearcoat&&a.enable(9),C.iridescence&&a.enable(10),C.alphaTest&&a.enable(11),C.vertexColors&&a.enable(12),C.vertexAlphas&&a.enable(13),C.vertexUv1s&&a.enable(14),C.vertexUv2s&&a.enable(15),C.vertexUv3s&&a.enable(16),C.vertexTangents&&a.enable(17),C.anisotropy&&a.enable(18),C.alphaHash&&a.enable(19),C.batching&&a.enable(20),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.skinning&&a.enable(4),C.morphTargets&&a.enable(5),C.morphNormals&&a.enable(6),C.morphColors&&a.enable(7),C.premultipliedAlpha&&a.enable(8),C.shadowMapEnabled&&a.enable(9),C.useLegacyLights&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.alphaToCoverage&&a.enable(20),b.push(a.mask)}function P(b){const C=y[b.type];let G;if(C){const X=di[C];G=iv.clone(X.uniforms)}else G=b.uniforms;return G}function L(b,C){let G;for(let X=0,N=u.length;X<N;X++){const W=u[X];if(W.cacheKey===C){G=W,++G.usedTimes;break}}return G===void 0&&(G=new xS(i,C,b,s),u.push(G)),G}function w(b){if(--b.usedTimes===0){const C=u.indexOf(b);u[C]=u[u.length-1],u.pop(),b.destroy()}}function F(b){l.remove(b)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:P,acquireProgram:L,releaseProgram:w,releaseShaderCache:F,programs:u,dispose:k}}function ES(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function wS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,m,_,y,p){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:y,group:p},i[e]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=m,g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=y,g.group=p),e++,g}function a(d,f,m,_,y,p){const g=o(d,f,m,_,y,p);m.transmission>0?n.push(g):m.transparent===!0?r.push(g):t.push(g)}function l(d,f,m,_,y,p){const g=o(d,f,m,_,y,p);m.transmission>0?n.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(d,f){t.length>1&&t.sort(d||wS),n.length>1&&n.sort(f||Ud),r.length>1&&r.sort(f||Ud)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function TS(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Dd,i.set(n,[o])):r>=s.length?(o=new Dd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new Ut};break;case"SpotLight":t={position:new $,direction:new $,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":t={color:new Ut,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function RS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let CS=0;function LS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PS(i,e){const t=new AS,n=RS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new $);const s=new $,o=new qt,a=new qt;function l(u,d){let f=0,m=0,_=0;for(let G=0;G<9;G++)r.probe[G].set(0,0,0);let y=0,p=0,g=0,M=0,x=0,E=0,P=0,L=0,w=0,F=0,k=0;u.sort(LS);const b=d===!0?Math.PI:1;for(let G=0,X=u.length;G<X;G++){const N=u[G],W=N.color,V=N.intensity,ne=N.distance,I=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=W.r*V*b,m+=W.g*V*b,_+=W.b*V*b;else if(N.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(N.sh.coefficients[re],V);k++}else if(N.isDirectionalLight){const re=t.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity*b),N.castShadow){const le=N.shadow,he=n.get(N);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,r.directionalShadow[y]=he,r.directionalShadowMap[y]=I,r.directionalShadowMatrix[y]=N.shadow.matrix,E++}r.directional[y]=re,y++}else if(N.isSpotLight){const re=t.get(N);re.position.setFromMatrixPosition(N.matrixWorld),re.color.copy(W).multiplyScalar(V*b),re.distance=ne,re.coneCos=Math.cos(N.angle),re.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),re.decay=N.decay,r.spot[g]=re;const le=N.shadow;if(N.map&&(r.spotLightMap[w]=N.map,w++,le.updateMatrices(N),N.castShadow&&F++),r.spotLightMatrix[g]=le.matrix,N.castShadow){const he=n.get(N);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,r.spotShadow[g]=he,r.spotShadowMap[g]=I,L++}g++}else if(N.isRectAreaLight){const re=t.get(N);re.color.copy(W).multiplyScalar(V),re.halfWidth.set(N.width*.5,0,0),re.halfHeight.set(0,N.height*.5,0),r.rectArea[M]=re,M++}else if(N.isPointLight){const re=t.get(N);if(re.color.copy(N.color).multiplyScalar(N.intensity*b),re.distance=N.distance,re.decay=N.decay,N.castShadow){const le=N.shadow,he=n.get(N);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,r.pointShadow[p]=he,r.pointShadowMap[p]=I,r.pointShadowMatrix[p]=N.shadow.matrix,P++}r.point[p]=re,p++}else if(N.isHemisphereLight){const re=t.get(N);re.skyColor.copy(N.color).multiplyScalar(V*b),re.groundColor.copy(N.groundColor).multiplyScalar(V*b),r.hemi[x]=re,x++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=m,r.ambient[2]=_;const C=r.hash;(C.directionalLength!==y||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==M||C.hemiLength!==x||C.numDirectionalShadows!==E||C.numPointShadows!==P||C.numSpotShadows!==L||C.numSpotMaps!==w||C.numLightProbes!==k)&&(r.directional.length=y,r.spot.length=g,r.rectArea.length=M,r.point.length=p,r.hemi.length=x,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=E,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=L+w-F,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=k,C.directionalLength=y,C.pointLength=p,C.spotLength=g,C.rectAreaLength=M,C.hemiLength=x,C.numDirectionalShadows=E,C.numPointShadows=P,C.numSpotShadows=L,C.numSpotMaps=w,C.numLightProbes=k,r.version=CS++)}function c(u,d){let f=0,m=0,_=0,y=0,p=0;const g=d.matrixWorldInverse;for(let M=0,x=u.length;M<x;M++){const E=u[M];if(E.isDirectionalLight){const P=r.directional[f];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(E.isSpotLight){const P=r.spot[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),_++}else if(E.isRectAreaLight){const P=r.rectArea[y];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),a.identity(),o.copy(E.matrixWorld),o.premultiply(g),a.extractRotation(o),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const P=r.point[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){const P=r.hemi[p];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:r}}function Id(i,e){const t=new PS(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function US(i,e){let t=new WeakMap;function n(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Id(i,e),t.set(s,[l])):o>=a.length?(l=new Id(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}class DS extends Pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IS extends Pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function FS(i,e,t){let n=new Lc;const r=new Re,s=new Re,o=new pn,a=new DS({depthPacking:p0}),l=new IS,c={},u=t.maxTextureSize,d={[gi]:Pn,[Pn]:gi,[ii]:ii},f=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:OS,fragmentShader:NS}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new qn;_.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new en(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sf;let g=this.type;this.render=function(L,w,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const k=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),G=i.state;G.setBlending(qi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const X=g!==Ti&&this.type===Ti,N=g===Ti&&this.type!==Ti;for(let W=0,V=L.length;W<V;W++){const ne=L[W],I=ne.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const re=I.getFrameExtents();if(r.multiply(re),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,I.mapSize.y=s.y)),I.map===null||X===!0||N===!0){const he=this.type!==Ti?{minFilter:wn,magFilter:wn}:{};I.map!==null&&I.map.dispose(),I.map=new Rr(r.x,r.y,he),I.map.texture.name=ne.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const le=I.getViewportCount();for(let he=0;he<le;he++){const Se=I.getViewport(he);o.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),G.viewport(o),I.updateMatrices(ne,he),n=I.getFrustum(),E(w,F,I.camera,ne,this.type)}I.isPointLightShadow!==!0&&this.type===Ti&&M(I,F),I.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(k,b,C)};function M(L,w){const F=e.update(y);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Rr(r.x,r.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(w,null,F,f,y,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(w,null,F,m,y,null)}function x(L,w,F,k){let b=null;const C=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)b=C;else if(b=F.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const G=b.uuid,X=w.uuid;let N=c[G];N===void 0&&(N={},c[G]=N);let W=N[X];W===void 0&&(W=b.clone(),N[X]=W,w.addEventListener("dispose",P)),b=W}if(b.visible=w.visible,b.wireframe=w.wireframe,k===Ti?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const G=i.properties.get(b);G.light=F}return b}function E(L,w,F,k,b){if(L.visible===!1)return;if(L.layers.test(w.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Ti)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);const X=e.update(L),N=L.material;if(Array.isArray(N)){const W=X.groups;for(let V=0,ne=W.length;V<ne;V++){const I=W[V],re=N[I.materialIndex];if(re&&re.visible){const le=x(L,re,k,b);L.onBeforeShadow(i,L,w,F,X,le,I),i.renderBufferDirect(F,null,X,le,L,I),L.onAfterShadow(i,L,w,F,X,le,I)}}}else if(N.visible){const W=x(L,N,k,b);L.onBeforeShadow(i,L,w,F,X,W,null),i.renderBufferDirect(F,null,X,W,L,null),L.onAfterShadow(i,L,w,F,X,W,null)}}const G=L.children;for(let X=0,N=G.length;X<N;X++)E(G[X],w,F,k,b)}function P(L){L.target.removeEventListener("dispose",P);for(const F in c){const k=c[F],b=L.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}function BS(i,e,t){const n=t.isWebGL2;function r(){let H=!1;const B=new pn;let U=null;const z=new pn(0,0,0,0);return{setMask:function(K){U!==K&&!H&&(i.colorMask(K,K,K,K),U=K)},setLocked:function(K){H=K},setClear:function(K,xe,ge,_e,me){me===!0&&(K*=_e,xe*=_e,ge*=_e),B.set(K,xe,ge,_e),z.equals(B)===!1&&(i.clearColor(K,xe,ge,_e),z.copy(B))},reset:function(){H=!1,U=null,z.set(-1,0,0,0)}}}function s(){let H=!1,B=null,U=null,z=null;return{setTest:function(K){K?Ae(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(K){B!==K&&!H&&(i.depthMask(K),B=K)},setFunc:function(K){if(U!==K){switch(K){case V_:i.depthFunc(i.NEVER);break;case W_:i.depthFunc(i.ALWAYS);break;case $_:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case X_:i.depthFunc(i.EQUAL);break;case j_:i.depthFunc(i.GEQUAL);break;case q_:i.depthFunc(i.GREATER);break;case Y_:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=K}},setLocked:function(K){H=K},setClear:function(K){z!==K&&(i.clearDepth(K),z=K)},reset:function(){H=!1,B=null,U=null,z=null}}}function o(){let H=!1,B=null,U=null,z=null,K=null,xe=null,ge=null,_e=null,me=null;return{setTest:function(we){H||(we?Ae(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(we){B!==we&&!H&&(i.stencilMask(we),B=we)},setFunc:function(we,ze,He){(U!==we||z!==ze||K!==He)&&(i.stencilFunc(we,ze,He),U=we,z=ze,K=He)},setOp:function(we,ze,He){(xe!==we||ge!==ze||_e!==He)&&(i.stencilOp(we,ze,He),xe=we,ge=ze,_e=He)},setLocked:function(we){H=we},setClear:function(we){me!==we&&(i.clearStencil(we),me=we)},reset:function(){H=!1,B=null,U=null,z=null,K=null,xe=null,ge=null,_e=null,me=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,d=new WeakMap;let f={},m={},_=new WeakMap,y=[],p=null,g=!1,M=null,x=null,E=null,P=null,L=null,w=null,F=null,k=new Ut(0,0,0),b=0,C=!1,G=null,X=null,N=null,W=null,V=null;const ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,re=0;const le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(le)[1]),I=re>=1):le.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),I=re>=2);let he=null,Se={};const Ce=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),de=new pn().fromArray(Ce),ae=new pn().fromArray(J);function We(H,B,U,z){const K=new Uint8Array(4),xe=i.createTexture();i.bindTexture(H,xe),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<U;ge++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(B,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(B+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return xe}const Ue={};Ue[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ue[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ae(i.DEPTH_TEST),l.setFunc(pa),nt(!1),it(fh),Ae(i.CULL_FACE),$e(qi);function Ae(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function tt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function ke(H,B){return m[H]!==B?(i.bindFramebuffer(H,B),m[H]=B,n&&(H===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=B),H===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=B)),!0):!1}function Q(H,B){let U=y,z=!1;if(H){U=_.get(B),U===void 0&&(U=[],_.set(B,U));const K=H.textures;if(U.length!==K.length||U[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ge=K.length;xe<ge;xe++)U[xe]=i.COLOR_ATTACHMENT0+xe;U.length=K.length,z=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,z=!0);if(z)if(t.isWebGL2)i.drawBuffers(U);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(U);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function At(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const Fe={[xr]:i.FUNC_ADD,[R_]:i.FUNC_SUBTRACT,[C_]:i.FUNC_REVERSE_SUBTRACT};if(n)Fe[_h]=i.MIN,Fe[vh]=i.MAX;else{const H=e.get("EXT_blend_minmax");H!==null&&(Fe[_h]=H.MIN_EXT,Fe[vh]=H.MAX_EXT)}const Ze={[L_]:i.ZERO,[P_]:i.ONE,[U_]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[B_]:i.SRC_ALPHA_SATURATE,[N_]:i.DST_COLOR,[I_]:i.DST_ALPHA,[D_]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[F_]:i.ONE_MINUS_DST_COLOR,[O_]:i.ONE_MINUS_DST_ALPHA,[k_]:i.CONSTANT_COLOR,[z_]:i.ONE_MINUS_CONSTANT_COLOR,[H_]:i.CONSTANT_ALPHA,[G_]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(H,B,U,z,K,xe,ge,_e,me,we){if(H===qi){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(Ae(i.BLEND),g=!0),H!==A_){if(H!==M||we!==C){if((x!==xr||L!==xr)&&(i.blendEquation(i.FUNC_ADD),x=xr,L=xr),we)switch(H){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,P=null,w=null,F=null,k.set(0,0,0),b=0,M=H,C=we}return}K=K||B,xe=xe||U,ge=ge||z,(B!==x||K!==L)&&(i.blendEquationSeparate(Fe[B],Fe[K]),x=B,L=K),(U!==E||z!==P||xe!==w||ge!==F)&&(i.blendFuncSeparate(Ze[U],Ze[z],Ze[xe],Ze[ge]),E=U,P=z,w=xe,F=ge),(_e.equals(k)===!1||me!==b)&&(i.blendColor(_e.r,_e.g,_e.b,me),k.copy(_e),b=me),M=H,C=!1}function dt(H,B){H.side===ii?tt(i.CULL_FACE):Ae(i.CULL_FACE);let U=H.side===Pn;B&&(U=!U),nt(U),H.blending===ms&&H.transparent===!1?$e(qi):$e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);const z=H.stencilWrite;c.setTest(z),z&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),D(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(H){G!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),G=H)}function it(H){H!==M_?(Ae(i.CULL_FACE),H!==X&&(H===fh?i.cullFace(i.BACK):H===E_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),X=H}function Rt(H){H!==N&&(I&&i.lineWidth(H),N=H)}function D(H,B,U){H?(Ae(i.POLYGON_OFFSET_FILL),(W!==B||V!==U)&&(i.polygonOffset(B,U),W=B,V=U)):tt(i.POLYGON_OFFSET_FILL)}function T(H){H?Ae(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function se(H){H===void 0&&(H=i.TEXTURE0+ne-1),he!==H&&(i.activeTexture(H),he=H)}function ce(H,B,U){U===void 0&&(he===null?U=i.TEXTURE0+ne-1:U=he);let z=Se[U];z===void 0&&(z={type:void 0,texture:void 0},Se[U]=z),(z.type!==H||z.texture!==B)&&(he!==U&&(i.activeTexture(U),he=U),i.bindTexture(H,B||Ue[H]),z.type=H,z.texture=B)}function ve(){const H=Se[he];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ke(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function De(H){de.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function Be(H){ae.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ae.copy(H))}function O(H,B){let U=d.get(B);U===void 0&&(U=new WeakMap,d.set(B,U));let z=U.get(H);z===void 0&&(z=i.getUniformBlockIndex(B,H.name),U.set(H,z))}function ue(H,B){const z=d.get(B).get(H);u.get(B)!==z&&(i.uniformBlockBinding(B,z,H.__bindingPointIndex),u.set(B,z))}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},he=null,Se={},m={},_=new WeakMap,y=[],p=null,g=!1,M=null,x=null,E=null,P=null,L=null,w=null,F=null,k=new Ut(0,0,0),b=0,C=!1,G=null,X=null,N=null,W=null,V=null,de.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ae,disable:tt,bindFramebuffer:ke,drawBuffers:Q,useProgram:At,setBlending:$e,setMaterial:dt,setFlipSided:nt,setCullFace:it,setLineWidth:Rt,setPolygonOffset:D,setScissorTest:T,activeTexture:se,bindTexture:ce,unbindTexture:ve,compressedTexImage2D:pe,compressedTexImage3D:Ke,texImage2D:ot,texImage3D:Ge,updateUBOMapping:O,uniformBlockBinding:ue,texStorage2D:ye,texStorage3D:Nt,texSubImage2D:je,texSubImage3D:be,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Je,scissor:De,viewport:Be,reset:Ie}}function kS(i,e,t,n,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Re,d=new WeakMap;let f;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,T){return _?new OffscreenCanvas(D,T):ya("canvas")}function p(D,T,se,ce){let ve=1;const pe=Rt(D);if((pe.width>ce||pe.height>ce)&&(ve=ce/Math.max(pe.width,pe.height)),ve<1||T===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ke=T?xa:Math.floor,je=Ke(ve*pe.width),be=Ke(ve*pe.height);f===void 0&&(f=y(je,be));const Ee=se?y(je,be):f;return Ee.width=je,Ee.height=be,Ee.getContext("2d").drawImage(D,0,0,je,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+je+"x"+be+")."),Ee}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),D;return D}function g(D){const T=Rt(D);return sc(T.width)&&sc(T.height)}function M(D){return a?!1:D.wrapS!==ri||D.wrapT!==ri||D.minFilter!==wn&&D.minFilter!==Cn}function x(D,T){return D.generateMipmaps&&T&&D.minFilter!==wn&&D.minFilter!==Cn}function E(D){i.generateMipmap(D)}function P(D,T,se,ce,ve=!1){if(a===!1)return T;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=T;if(T===i.RED&&(se===i.FLOAT&&(pe=i.R32F),se===i.HALF_FLOAT&&(pe=i.R16F),se===i.UNSIGNED_BYTE&&(pe=i.R8)),T===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(pe=i.R8UI),se===i.UNSIGNED_SHORT&&(pe=i.R16UI),se===i.UNSIGNED_INT&&(pe=i.R32UI),se===i.BYTE&&(pe=i.R8I),se===i.SHORT&&(pe=i.R16I),se===i.INT&&(pe=i.R32I)),T===i.RG&&(se===i.FLOAT&&(pe=i.RG32F),se===i.HALF_FLOAT&&(pe=i.RG16F),se===i.UNSIGNED_BYTE&&(pe=i.RG8)),T===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(pe=i.RG8UI),se===i.UNSIGNED_SHORT&&(pe=i.RG16UI),se===i.UNSIGNED_INT&&(pe=i.RG32UI),se===i.BYTE&&(pe=i.RG8I),se===i.SHORT&&(pe=i.RG16I),se===i.INT&&(pe=i.RG32I)),T===i.RGBA){const Ke=ve?ma:Ot.getTransfer(ce);se===i.FLOAT&&(pe=i.RGBA32F),se===i.HALF_FLOAT&&(pe=i.RGBA16F),se===i.UNSIGNED_BYTE&&(pe=Ke===Ht?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function L(D,T,se){return x(D,se)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function w(D){return D===wn||D===xh||D===Us?i.NEAREST:i.LINEAR}function F(D){const T=D.target;T.removeEventListener("dispose",F),b(T),T.isVideoTexture&&d.delete(T)}function k(D){const T=D.target;T.removeEventListener("dispose",k),G(T)}function b(D){const T=n.get(D);if(T.__webglInit===void 0)return;const se=D.source,ce=m.get(se);if(ce){const ve=ce[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&C(D),Object.keys(ce).length===0&&m.delete(se)}n.remove(D)}function C(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const se=D.source,ce=m.get(se);delete ce[T.__cacheKey],o.memory.textures--}function G(D){const T=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let ve=0;ve<T.__webglFramebuffer[ce].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[ce][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=D.textures;for(let ce=0,ve=se.length;ce<ve;ce++){const pe=n.get(se[ce]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(se[ce])}n.remove(D)}let X=0;function N(){X=0}function W(){const D=X;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),X+=1,D}function V(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ne(D,T){const se=n.get(D);if(D.isVideoTexture&&nt(D),D.isRenderTargetTexture===!1&&D.version>0&&se.__version!==D.version){const ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(se,D,T);return}}t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+T)}function I(D,T){const se=n.get(D);if(D.version>0&&se.__version!==D.version){ae(se,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+T)}function re(D,T){const se=n.get(D);if(D.version>0&&se.__version!==D.version){ae(se,D,T);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+T)}function le(D,T){const se=n.get(D);if(D.version>0&&se.__version!==D.version){We(se,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+T)}const he={[nc]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},Se={[wn]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},Ce={[_0]:i.NEVER,[M0]:i.ALWAYS,[v0]:i.LESS,[Uf]:i.LEQUAL,[x0]:i.EQUAL,[S0]:i.GEQUAL,[y0]:i.GREATER,[b0]:i.NOTEQUAL};function J(D,T,se){if(T.type===Ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===al||T.magFilter===Us||T.magFilter===Sr||T.minFilter===Cn||T.minFilter===al||T.minFilter===Us||T.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),se?(i.texParameteri(D,i.TEXTURE_WRAP_S,he[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,he[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,he[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Se[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Se[T.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(T.wrapS!==ri||T.wrapT!==ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,w(T.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==wn&&T.minFilter!==Cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==Us&&T.minFilter!==Sr||T.type===Ri&&e.has("OES_texture_float_linear")===!1||a===!1&&T.type===Js&&e.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function de(D,T){let se=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",F));const ce=T.source;let ve=m.get(ce);ve===void 0&&(ve={},m.set(ce,ve));const pe=V(T);if(pe!==D.__cacheKey){ve[pe]===void 0&&(ve[pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),ve[pe].usedTimes++;const Ke=ve[D.__cacheKey];Ke!==void 0&&(ve[D.__cacheKey].usedTimes--,Ke.usedTimes===0&&C(T)),D.__cacheKey=pe,D.__webglTexture=ve[pe].texture}return se}function ae(D,T,se){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);const ve=de(D,T),pe=T.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+se);const Ke=n.get(pe);if(pe.version!==Ke.__version||ve===!0){t.activeTexture(i.TEXTURE0+se);const je=Ot.getPrimaries(Ot.workingColorSpace),be=T.colorSpace===Vi?null:Ot.getPrimaries(T.colorSpace),Ee=T.colorSpace===Vi||je===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Je=M(T)&&g(T.image)===!1;let ye=p(T.image,Je,!1,r.maxTextureSize);ye=it(T,ye);const Nt=g(ye)||a,ot=s.convert(T.format,T.colorSpace);let Ge=s.convert(T.type),De=P(T.internalFormat,ot,Ge,T.colorSpace,T.isVideoTexture);J(ce,T,Nt);let Be;const O=T.mipmaps,ue=a&&T.isVideoTexture!==!0&&De!==Pf,Ie=Ke.__version===void 0||ve===!0,H=pe.dataReady,B=L(T,ye,Nt);if(T.isDepthTexture)De=i.DEPTH_COMPONENT,a?T.type===Ri?De=i.DEPTH_COMPONENT32F:T.type===Wi?De=i.DEPTH_COMPONENT24:T.type===wr?De=i.DEPTH24_STENCIL8:De=i.DEPTH_COMPONENT16:T.type===Ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Tr&&De===i.DEPTH_COMPONENT&&T.type!==Tc&&T.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=Wi,Ge=s.convert(T.type)),T.format===ys&&De===i.DEPTH_COMPONENT&&(De=i.DEPTH_STENCIL,T.type!==wr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=wr,Ge=s.convert(T.type))),Ie&&(ue?t.texStorage2D(i.TEXTURE_2D,1,De,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,De,ye.width,ye.height,0,ot,Ge,null));else if(T.isDataTexture)if(O.length>0&&Nt){ue&&Ie&&t.texStorage2D(i.TEXTURE_2D,B,De,O[0].width,O[0].height);for(let U=0,z=O.length;U<z;U++)Be=O[U],ue?H&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Be.width,Be.height,ot,Ge,Be.data):t.texImage2D(i.TEXTURE_2D,U,De,Be.width,Be.height,0,ot,Ge,Be.data);T.generateMipmaps=!1}else ue?(Ie&&t.texStorage2D(i.TEXTURE_2D,B,De,ye.width,ye.height),H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,ot,Ge,ye.data)):t.texImage2D(i.TEXTURE_2D,0,De,ye.width,ye.height,0,ot,Ge,ye.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,B,De,O[0].width,O[0].height,ye.depth);for(let U=0,z=O.length;U<z;U++)Be=O[U],T.format!==si?ot!==null?ue?H&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Be.width,Be.height,ye.depth,ot,Be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,De,Be.width,Be.height,ye.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Be.width,Be.height,ye.depth,ot,Ge,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,De,Be.width,Be.height,ye.depth,0,ot,Ge,Be.data)}else{ue&&Ie&&t.texStorage2D(i.TEXTURE_2D,B,De,O[0].width,O[0].height);for(let U=0,z=O.length;U<z;U++)Be=O[U],T.format!==si?ot!==null?ue?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,Be.width,Be.height,ot,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,U,De,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?H&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Be.width,Be.height,ot,Ge,Be.data):t.texImage2D(i.TEXTURE_2D,U,De,Be.width,Be.height,0,ot,Ge,Be.data)}else if(T.isDataArrayTexture)ue?(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,B,De,ye.width,ye.height,ye.depth),H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,ot,Ge,ye.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ye.width,ye.height,ye.depth,0,ot,Ge,ye.data);else if(T.isData3DTexture)ue?(Ie&&t.texStorage3D(i.TEXTURE_3D,B,De,ye.width,ye.height,ye.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,ot,Ge,ye.data)):t.texImage3D(i.TEXTURE_3D,0,De,ye.width,ye.height,ye.depth,0,ot,Ge,ye.data);else if(T.isFramebufferTexture){if(Ie)if(ue)t.texStorage2D(i.TEXTURE_2D,B,De,ye.width,ye.height);else{let U=ye.width,z=ye.height;for(let K=0;K<B;K++)t.texImage2D(i.TEXTURE_2D,K,De,U,z,0,ot,Ge,null),U>>=1,z>>=1}}else if(O.length>0&&Nt){if(ue&&Ie){const U=Rt(O[0]);t.texStorage2D(i.TEXTURE_2D,B,De,U.width,U.height)}for(let U=0,z=O.length;U<z;U++)Be=O[U],ue?H&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,ot,Ge,Be):t.texImage2D(i.TEXTURE_2D,U,De,ot,Ge,Be);T.generateMipmaps=!1}else if(ue){if(Ie){const U=Rt(ye);t.texStorage2D(i.TEXTURE_2D,B,De,U.width,U.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Ge,ye)}else t.texImage2D(i.TEXTURE_2D,0,De,ot,Ge,ye);x(T,Nt)&&E(ce),Ke.__version=pe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function We(D,T,se){if(T.image.length!==6)return;const ce=de(D,T),ve=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+se);const pe=n.get(ve);if(ve.version!==pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+se);const Ke=Ot.getPrimaries(Ot.workingColorSpace),je=T.colorSpace===Vi?null:Ot.getPrimaries(T.colorSpace),be=T.colorSpace===Vi||Ke===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,Je=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let U=0;U<6;U++)!Ee&&!Je?ye[U]=p(T.image[U],!1,!0,r.maxCubemapSize):ye[U]=Je?T.image[U].image:T.image[U],ye[U]=it(T,ye[U]);const Nt=ye[0],ot=g(Nt)||a,Ge=s.convert(T.format,T.colorSpace),De=s.convert(T.type),Be=P(T.internalFormat,Ge,De,T.colorSpace),O=a&&T.isVideoTexture!==!0,ue=pe.__version===void 0||ce===!0,Ie=ve.dataReady;let H=L(T,Nt,ot);J(i.TEXTURE_CUBE_MAP,T,ot);let B;if(Ee){O&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,H,Be,Nt.width,Nt.height);for(let U=0;U<6;U++){B=ye[U].mipmaps;for(let z=0;z<B.length;z++){const K=B[z];T.format!==si?Ge!==null?O?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,0,0,K.width,K.height,Ge,K.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,Be,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,0,0,K.width,K.height,Ge,De,K.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z,Be,K.width,K.height,0,Ge,De,K.data)}}}else{if(B=T.mipmaps,O&&ue){B.length>0&&H++;const U=Rt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,H,Be,U.width,U.height)}for(let U=0;U<6;U++)if(Je){O?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,ye[U].width,ye[U].height,Ge,De,ye[U].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Be,ye[U].width,ye[U].height,0,Ge,De,ye[U].data);for(let z=0;z<B.length;z++){const xe=B[z].image[U].image;O?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,0,0,xe.width,xe.height,Ge,De,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,Be,xe.width,xe.height,0,Ge,De,xe.data)}}else{O?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Ge,De,ye[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Be,Ge,De,ye[U]);for(let z=0;z<B.length;z++){const K=B[z];O?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,0,0,Ge,De,K.image[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,z+1,Be,Ge,De,K.image[U])}}}x(T,ot)&&E(i.TEXTURE_CUBE_MAP),pe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ue(D,T,se,ce,ve,pe){const Ke=s.convert(se.format,se.colorSpace),je=s.convert(se.type),be=P(se.internalFormat,Ke,je,se.colorSpace);if(!n.get(T).__hasExternalTextures){const Je=Math.max(1,T.width>>pe),ye=Math.max(1,T.height>>pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,pe,be,Je,ye,T.depth,0,Ke,je,null):t.texImage2D(ve,pe,be,Je,ye,0,Ke,je,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),dt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ve,n.get(se).__webglTexture,0,$e(T)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ve,n.get(se).__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(D,T,se){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer&&!T.stencilBuffer){let ce=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(se||dt(T)){const ve=T.depthTexture;ve&&ve.isDepthTexture&&(ve.type===Ri?ce=i.DEPTH_COMPONENT32F:ve.type===Wi&&(ce=i.DEPTH_COMPONENT24));const pe=$e(T);dt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ce,T.width,T.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ce,T.width,T.height)}else i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(T.depthBuffer&&T.stencilBuffer){const ce=$e(T);se&&dt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,T.width,T.height):dt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{const ce=T.textures;for(let ve=0;ve<ce.length;ve++){const pe=ce[ve],Ke=s.convert(pe.format,pe.colorSpace),je=s.convert(pe.type),be=P(pe.internalFormat,Ke,je,pe.colorSpace),Ee=$e(T);se&&dt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,be,T.width,T.height):dt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ne(T.depthTexture,0);const ce=n.get(T.depthTexture).__webglTexture,ve=$e(T);if(T.depthTexture.format===Tr)dt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(T.depthTexture.format===ys)dt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ke(D){const T=n.get(D),se=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");tt(T.__webglFramebuffer,D)}else if(se){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ae(T.__webglDepthbuffer[ce],D,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=i.createRenderbuffer(),Ae(T.__webglDepthbuffer,D,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(D,T,se){const ce=n.get(D);T!==void 0&&Ue(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&ke(D)}function At(D){const T=D.texture,se=n.get(D),ce=n.get(T);D.addEventListener("dispose",k);const ve=D.textures,pe=D.isWebGLCubeRenderTarget===!0,Ke=ve.length>1,je=g(D)||a;if(Ke||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,o.memory.textures++),pe){se.__webglFramebuffer=[];for(let be=0;be<6;be++)if(a&&T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer[be]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)se.__webglFramebuffer[be][Ee]=i.createFramebuffer()}else se.__webglFramebuffer[be]=i.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){se.__webglFramebuffer=[];for(let be=0;be<T.mipmaps.length;be++)se.__webglFramebuffer[be]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ke)if(r.drawBuffers)for(let be=0,Ee=ve.length;be<Ee;be++){const Je=n.get(ve[be]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&dt(D)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let be=0;be<ve.length;be++){const Ee=ve[be];se.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[be]);const Je=s.convert(Ee.format,Ee.colorSpace),ye=s.convert(Ee.type),Nt=P(Ee.internalFormat,Je,ye,Ee.colorSpace,D.isXRRenderTarget===!0),ot=$e(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Nt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,se.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(se.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),J(i.TEXTURE_CUBE_MAP,T,je);for(let be=0;be<6;be++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)Ue(se.__webglFramebuffer[be][Ee],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ee);else Ue(se.__webglFramebuffer[be],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);x(T,je)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let be=0,Ee=ve.length;be<Ee;be++){const Je=ve[be],ye=n.get(Je);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),J(i.TEXTURE_2D,Je,je),Ue(se.__webglFramebuffer,D,Je,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),x(Je,je)&&E(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?be=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,ce.__webglTexture),J(be,T,je),a&&T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)Ue(se.__webglFramebuffer[Ee],D,T,i.COLOR_ATTACHMENT0,be,Ee);else Ue(se.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,be,0);x(T,je)&&E(be),t.unbindTexture()}D.depthBuffer&&ke(D)}function Fe(D){const T=g(D)||a,se=D.textures;for(let ce=0,ve=se.length;ce<ve;ce++){const pe=se[ce];if(x(pe,T)){const Ke=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,je=n.get(pe).__webglTexture;t.bindTexture(Ke,je),E(Ke),t.unbindTexture()}}}function Ze(D){if(a&&D.samples>0&&dt(D)===!1){const T=D.textures,se=D.width,ce=D.height;let ve=i.COLOR_BUFFER_BIT;const pe=[],Ke=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(D),be=T.length>1;if(be)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){pe.push(i.COLOR_ATTACHMENT0+Ee),D.depthBuffer&&pe.push(Ke);const Je=je.__ignoreDepthValues!==void 0?je.__ignoreDepthValues:!1;if(Je===!1&&(D.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),be&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Ee]),Je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ke]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ke])),be){const ye=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,se,ce,0,0,se,ce,ve,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,je.__webglColorRenderbuffer[Ee]);const Je=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}}function $e(D){return Math.min(r.maxSamples,D.samples)}function dt(D){const T=n.get(D);return a&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nt(D){const T=o.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function it(D,T){const se=D.colorSpace,ce=D.format,ve=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===rc||se!==Ji&&se!==Vi&&(Ot.getTransfer(se)===Ht?a===!1?e.has("EXT_sRGB")===!0&&ce===si?(D.format=rc,D.minFilter=Cn,D.generateMipmaps=!1):T=Of.sRGBToLinear(T):(ce!==si||ve!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),T}function Rt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=W,this.resetTextureUnits=N,this.setTexture2D=ne,this.setTexture2DArray=I,this.setTexture3D=re,this.setTextureCube=le,this.rebindTextures=Q,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=dt}function zS(i,e,t){const n=t.isWebGL2;function r(s,o=Vi){let a;const l=Ot.getTransfer(o);if(s===Ki)return i.UNSIGNED_BYTE;if(s===Tf)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Af)return i.UNSIGNED_SHORT_5_5_5_1;if(s===s0)return i.BYTE;if(s===o0)return i.SHORT;if(s===Tc)return i.UNSIGNED_SHORT;if(s===wf)return i.INT;if(s===Wi)return i.UNSIGNED_INT;if(s===Ri)return i.FLOAT;if(s===Js)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===a0)return i.ALPHA;if(s===si)return i.RGBA;if(s===l0)return i.LUMINANCE;if(s===c0)return i.LUMINANCE_ALPHA;if(s===Tr)return i.DEPTH_COMPONENT;if(s===ys)return i.DEPTH_STENCIL;if(s===rc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===u0)return i.RED;if(s===Rf)return i.RED_INTEGER;if(s===h0)return i.RG;if(s===Cf)return i.RG_INTEGER;if(s===Lf)return i.RGBA_INTEGER;if(s===ll||s===cl||s===ul||s===hl)if(l===Ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===ll)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===ll)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===cl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yh||s===bh||s===Sh||s===Mh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===yh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Mh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Eh||s===wh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Eh)return l===Ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===wh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Th||s===Ah||s===Rh||s===Ch||s===Lh||s===Ph||s===Uh||s===Dh||s===Ih||s===Oh||s===Nh||s===Fh||s===Bh||s===kh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Th)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ah)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Rh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ch)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Lh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ph)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Uh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ih)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Oh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Nh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Fh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===kh)return l===Ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===dl||s===zh||s===Hh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===dl)return l===Ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===d0||s===Gh||s===Vh||s===Wh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Gh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Wh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===wr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class HS extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $i extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GS={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(GS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $S{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Un,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){const n=t.cameras[0].viewport,r=new Zi({extensions:{fragDepth:!0},vertexShader:VS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new en(new po(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}}class XS extends Ur{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,_=null;const y=new $S,p=t.getContextAttributes();let g=null,M=null;const x=[],E=[],P=new Re;let L=null;const w=new jn;w.layers.enable(1),w.viewport=new pn;const F=new jn;F.layers.enable(2),F.viewport=new pn;const k=[w,F],b=new HS;b.layers.enable(1),b.layers.enable(2);let C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=x[J];return de===void 0&&(de=new Fl,x[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=x[J];return de===void 0&&(de=new Fl,x[J]=de),de.getGripSpace()},this.getHand=function(J){let de=x[J];return de===void 0&&(de=new Fl,x[J]=de),de.getHandSpace()};function X(J){const de=E.indexOf(J.inputSource);if(de===-1)return;const ae=x[de];ae!==void 0&&(ae.update(J.inputSource,J.frame,c||o),ae.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",W);for(let J=0;J<x.length;J++){const de=E[J];de!==null&&(E[J]=null,x[J].disconnect(de))}C=null,G=null,y.reset(),e.setRenderTarget(g),m=null,f=null,d=null,r=null,M=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",N),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const de={antialias:r.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Rr(m.framebufferWidth,m.framebufferHeight,{format:si,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let de=null,ae=null,We=null;p.depth&&(We=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=p.stencil?ys:Tr,ae=p.stencil?wr:Wi);const Ue={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Rr(f.textureWidth,f.textureHeight,{format:si,type:Ki,depthTexture:new qf(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0});const Ae=e.properties.get(M);Ae.__ignoreDepthValues=f.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function W(J){for(let de=0;de<J.removed.length;de++){const ae=J.removed[de],We=E.indexOf(ae);We>=0&&(E[We]=null,x[We].disconnect(ae))}for(let de=0;de<J.added.length;de++){const ae=J.added[de];let We=E.indexOf(ae);if(We===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=E.length){E.push(ae),We=Ae;break}else if(E[Ae]===null){E[Ae]=ae,We=Ae;break}if(We===-1)break}const Ue=x[We];Ue&&Ue.connect(ae)}}const V=new $,ne=new $;function I(J,de,ae){V.setFromMatrixPosition(de.matrixWorld),ne.setFromMatrixPosition(ae.matrixWorld);const We=V.distanceTo(ne),Ue=de.projectionMatrix.elements,Ae=ae.projectionMatrix.elements,tt=Ue[14]/(Ue[10]-1),ke=Ue[14]/(Ue[10]+1),Q=(Ue[9]+1)/Ue[5],At=(Ue[9]-1)/Ue[5],Fe=(Ue[8]-1)/Ue[0],Ze=(Ae[8]+1)/Ae[0],$e=tt*Fe,dt=tt*Ze,nt=We/(-Fe+Ze),it=nt*-Fe;de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(it),J.translateZ(nt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const Rt=tt+nt,D=ke+nt,T=$e-it,se=dt+(We-it),ce=Q*ke/D*Rt,ve=At*ke/D*Rt;J.projectionMatrix.makePerspective(T,se,ce,ve,Rt,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function re(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;y.texture!==null&&(J.near=y.depthNear,J.far=y.depthFar),b.near=F.near=w.near=J.near,b.far=F.far=w.far=J.far,(C!==b.near||G!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,G=b.far,w.near=C,w.far=G,F.near=C,F.far=G,w.updateProjectionMatrix(),F.updateProjectionMatrix(),J.updateProjectionMatrix());const de=J.parent,ae=b.cameras;re(b,de);for(let We=0;We<ae.length;We++)re(ae[We],de);ae.length===2?I(b,w,F):b.projectionMatrix.copy(w.projectionMatrix),le(J,b,de)};function le(J,de,ae){ae===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null};let he=null;function Se(J,de){if(u=de.getViewerPose(c||o),_=de,u!==null){const ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let We=!1;ae.length!==b.cameras.length&&(b.cameras.length=0,We=!0);for(let Ae=0;Ae<ae.length;Ae++){const tt=ae[Ae];let ke=null;if(m!==null)ke=m.getViewport(tt);else{const At=d.getViewSubImage(f,tt);ke=At.viewport,Ae===0&&(e.setRenderTargetTextures(M,At.colorTexture,f.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(M))}let Q=k[Ae];Q===void 0&&(Q=new jn,Q.layers.enable(Ae),Q.viewport=new pn,k[Ae]=Q),Q.matrix.fromArray(tt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(tt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ke.x,ke.y,ke.width,ke.height),Ae===0&&(b.matrix.copy(Q.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),We===!0&&b.cameras.push(Q)}const Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const Ae=d.getDepthInformation(ae[0]);Ae&&Ae.isValid&&Ae.texture&&y.init(e,Ae,r.renderState)}}for(let ae=0;ae<x.length;ae++){const We=E[ae],Ue=x[ae];We!==null&&Ue!==void 0&&Ue.update(We,de,c||o)}y.render(e,b),he&&he(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),_=null}const Ce=new Xf;Ce.setAnimationLoop(Se),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}}const pr=new Li,jS=new qt;function qS(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Vf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,M,x,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,E)):g.isMeshMatcapMaterial?(s(p,g),_(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),y(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=e.get(g),x=M.envMap,E=M.envMapRotation;if(x&&(p.envMap.value=x,pr.copy(E),pr.x*=-1,pr.y*=-1,pr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),p.envMapRotation.value.setFromMatrix4(jS.makeRotationFromEuler(pr)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const P=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*P,t(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=x*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),e.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){const M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function YS(i,e,t,n){let r={},s={},o=[];const a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,x){const E=x.program;n.uniformBlockBinding(M,E)}function c(M,x){let E=r[M.id];E===void 0&&(_(M),E=u(M),r[M.id]=E,M.addEventListener("dispose",p));const P=x.program;n.updateUBOMapping(M,P);const L=e.render.frame;s[M.id]!==L&&(f(M),s[M.id]=L)}function u(M){const x=d();M.__bindingPointIndex=x;const E=i.createBuffer(),P=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,E),E}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const x=r[M.id],E=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let L=0,w=E.length;L<w;L++){const F=Array.isArray(E[L])?E[L]:[E[L]];for(let k=0,b=F.length;k<b;k++){const C=F[k];if(m(C,L,k,P)===!0){const G=C.__offset,X=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let W=0;W<X.length;W++){const V=X[W],ne=y(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,G+N,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,N),N+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,x,E,P){const L=M.value,w=x+"_"+E;if(P[w]===void 0)return typeof L=="number"||typeof L=="boolean"?P[w]=L:P[w]=L.clone(),!0;{const F=P[w];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return P[w]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function _(M){const x=M.uniforms;let E=0;const P=16;for(let w=0,F=x.length;w<F;w++){const k=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,C=k.length;b<C;b++){const G=k[b],X=Array.isArray(G.value)?G.value:[G.value];for(let N=0,W=X.length;N<W;N++){const V=X[N],ne=y(V),I=E%P;I!==0&&P-I<ne.boundary&&(E+=P-I),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=E,E+=ne.storage}}}const L=E%P;return L>0&&(E+=P-L),M.__size=E,M.__cache={},this}function y(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function p(M){const x=M.target;x.removeEventListener("dispose",p);const E=o.indexOf(x.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function g(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}class ep{constructor(e={}){const{canvas:t=B0(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;const m=new Uint32Array(4),_=new Int32Array(4);let y=null,p=null;const g=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this._useLegacyLights=!1,this.toneMapping=Yi,this.toneMappingExposure=1;const x=this;let E=!1,P=0,L=0,w=null,F=-1,k=null;const b=new pn,C=new pn;let G=null;const X=new Ut(0);let N=0,W=t.width,V=t.height,ne=1,I=null,re=null;const le=new pn(0,0,W,V),he=new pn(0,0,W,V);let Se=!1;const Ce=new Lc;let J=!1,de=!1,ae=null;const We=new qt,Ue=new Re,Ae=new $,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ke(){return w===null?ne:1}let Q=n;function At(R,Z){for(let ee=0;ee<R.length;ee++){const ie=R[ee],te=t.getContext(ie,Z);if(te!==null)return te}return null}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wc}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",B,!1),Q===null){const Z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&Z.shift(),Q=At(Z,R),Q===null)throw At(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Q instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Q.getShaderPrecisionFormat===void 0&&(Q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Fe,Ze,$e,dt,nt,it,Rt,D,T,se,ce,ve,pe,Ke,je,be,Ee,Je,ye,Nt,ot,Ge,De,Be;function O(){Fe=new tb(Q),Ze=new Yy(Q,Fe,e),Fe.init(Ze),Ge=new zS(Q,Fe,Ze),$e=new BS(Q,Fe,Ze),dt=new rb(Q),nt=new ES,it=new kS(Q,Fe,$e,nt,Ze,Ge,dt),Rt=new Zy(x),D=new eb(x),T=new uv(Q,Ze),De=new jy(Q,Fe,T,Ze),se=new nb(Q,T,dt,De),ce=new lb(Q,se,T,dt),ye=new ab(Q,Ze,it),be=new Ky(nt),ve=new MS(x,Rt,D,Fe,Ze,De,be),pe=new qS(x,nt),Ke=new TS,je=new US(Fe,Ze),Je=new Xy(x,Rt,D,$e,ce,f,l),Ee=new FS(x,ce,Ze),Be=new YS(Q,dt,Ze,$e),Nt=new qy(Q,Fe,dt,Ze),ot=new ib(Q,Fe,dt,Ze),dt.programs=ve.programs,x.capabilities=Ze,x.extensions=Fe,x.properties=nt,x.renderLists=Ke,x.shadowMap=Ee,x.state=$e,x.info=dt}O();const ue=new XS(x,Q);this.xr=ue,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const R=Fe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Fe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(W,V,!1))},this.getSize=function(R){return R.set(W,V)},this.setSize=function(R,Z,ee=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,V=Z,t.width=Math.floor(R*ne),t.height=Math.floor(Z*ne),ee===!0&&(t.style.width=R+"px",t.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(W*ne,V*ne).floor()},this.setDrawingBufferSize=function(R,Z,ee){W=R,V=Z,ne=ee,t.width=Math.floor(R*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,Z,ee,ie){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,Z,ee,ie),$e.viewport(b.copy(le).multiplyScalar(ne).round())},this.getScissor=function(R){return R.copy(he)},this.setScissor=function(R,Z,ee,ie){R.isVector4?he.set(R.x,R.y,R.z,R.w):he.set(R,Z,ee,ie),$e.scissor(C.copy(he).multiplyScalar(ne).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){$e.setScissorTest(Se=R)},this.setOpaqueSort=function(R){I=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,Z=!0,ee=!0){let ie=0;if(R){let te=!1;if(w!==null){const Pe=w.texture.format;te=Pe===Lf||Pe===Cf||Pe===Rf}if(te){const Pe=w.texture.type,Ve=Pe===Ki||Pe===Wi||Pe===Tc||Pe===wr||Pe===Tf||Pe===Af,qe=Je.getClearColor(),et=Je.getClearAlpha(),ut=qe.r,rt=qe.g,at=qe.b;Ve?(m[0]=ut,m[1]=rt,m[2]=at,m[3]=et,Q.clearBufferuiv(Q.COLOR,0,m)):(_[0]=ut,_[1]=rt,_[2]=at,_[3]=et,Q.clearBufferiv(Q.COLOR,0,_))}else ie|=Q.COLOR_BUFFER_BIT}Z&&(ie|=Q.DEPTH_BUFFER_BIT),ee&&(ie|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",B,!1),Ke.dispose(),je.dispose(),nt.dispose(),Rt.dispose(),D.dispose(),ce.dispose(),De.dispose(),Be.dispose(),ve.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",me),ue.removeEventListener("sessionend",we),ae&&(ae.dispose(),ae=null),ze.stop()};function Ie(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=dt.autoReset,Z=Ee.enabled,ee=Ee.autoUpdate,ie=Ee.needsUpdate,te=Ee.type;O(),dt.autoReset=R,Ee.enabled=Z,Ee.autoUpdate=ee,Ee.needsUpdate=ie,Ee.type=te}function B(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function U(R){const Z=R.target;Z.removeEventListener("dispose",U),z(Z)}function z(R){K(R),nt.remove(R)}function K(R){const Z=nt.get(R).programs;Z!==void 0&&(Z.forEach(function(ee){ve.releaseProgram(ee)}),R.isShaderMaterial&&ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,ee,ie,te,Pe){Z===null&&(Z=tt);const Ve=te.isMesh&&te.matrixWorld.determinant()<0,qe=Xt(R,Z,ee,ie,te);$e.setMaterial(ie,Ve);let et=ee.index,ut=1;if(ie.wireframe===!0){if(et=se.getWireframeAttribute(ee),et===void 0)return;ut=2}const rt=ee.drawRange,at=ee.attributes.position;let Gt=rt.start*ut,mn=(rt.start+rt.count)*ut;Pe!==null&&(Gt=Math.max(Gt,Pe.start*ut),mn=Math.min(mn,(Pe.start+Pe.count)*ut)),et!==null?(Gt=Math.max(Gt,0),mn=Math.min(mn,et.count)):at!=null&&(Gt=Math.max(Gt,0),mn=Math.min(mn,at.count));const Kt=mn-Gt;if(Kt<0||Kt===1/0)return;De.setup(te,ie,qe,ee,et);let zn,kt=Nt;if(et!==null&&(zn=T.get(et),kt=ot,kt.setIndex(zn)),te.isMesh)ie.wireframe===!0?($e.setLineWidth(ie.wireframeLinewidth*ke()),kt.setMode(Q.LINES)):kt.setMode(Q.TRIANGLES);else if(te.isLine){let ht=ie.linewidth;ht===void 0&&(ht=1),$e.setLineWidth(ht*ke()),te.isLineSegments?kt.setMode(Q.LINES):te.isLineLoop?kt.setMode(Q.LINE_LOOP):kt.setMode(Q.LINE_STRIP)}else te.isPoints?kt.setMode(Q.POINTS):te.isSprite&&kt.setMode(Q.TRIANGLES);if(te.isBatchedMesh)kt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)kt.renderInstances(Gt,Kt,te.count);else if(ee.isInstancedBufferGeometry){const ht=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ir=Math.min(ee.instanceCount,ht);kt.renderInstances(Gt,Kt,Ir)}else kt.render(Gt,Kt)};function xe(R,Z,ee){R.transparent===!0&&R.side===ii&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,Vt(R,Z,ee),R.side=gi,R.needsUpdate=!0,Vt(R,Z,ee),R.side=ii):Vt(R,Z,ee)}this.compile=function(R,Z,ee=null){ee===null&&(ee=R),p=je.get(ee),p.init(),M.push(p),ee.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),R!==ee&&R.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights(x._useLegacyLights);const ie=new Set;return R.traverse(function(te){const Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let Ve=0;Ve<Pe.length;Ve++){const qe=Pe[Ve];xe(qe,ee,te),ie.add(qe)}else xe(Pe,ee,te),ie.add(Pe)}),M.pop(),p=null,ie},this.compileAsync=function(R,Z,ee=null){const ie=this.compile(R,Z,ee);return new Promise(te=>{function Pe(){if(ie.forEach(function(Ve){nt.get(Ve).currentProgram.isReady()&&ie.delete(Ve)}),ie.size===0){te(R);return}setTimeout(Pe,10)}Fe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ge=null;function _e(R){ge&&ge(R)}function me(){ze.stop()}function we(){ze.start()}const ze=new Xf;ze.setAnimationLoop(_e),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(R){ge=R,ue.setAnimationLoop(R),R===null?ze.stop():ze.start()},ue.addEventListener("sessionstart",me),ue.addEventListener("sessionend",we),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Z),Z=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,Z,w),p=je.get(R,M.length),p.init(),M.push(p),We.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ce.setFromProjectionMatrix(We),de=this.localClippingEnabled,J=be.init(this.clippingPlanes,de),y=Ke.get(R,g.length),y.init(),g.push(y),He(R,Z,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(I,re),this.info.render.frame++,J===!0&&be.beginShadows();const ee=p.state.shadowsArray;if(Ee.render(ee,R,Z),J===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1)&&Je.render(y,R),p.setupLights(x._useLegacyLights),Z.isArrayCamera){const ie=Z.cameras;for(let te=0,Pe=ie.length;te<Pe;te++){const Ve=ie[te];mt(y,R,Ve,Ve.viewport)}}else mt(y,R,Z);w!==null&&(it.updateMultisampleRenderTarget(w),it.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,Z),De.resetDefaultState(),F=-1,k=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function He(R,Z,ee,ie){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ce.intersectsSprite(R)){ie&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(We);const Ve=ce.update(R),qe=R.material;qe.visible&&y.push(R,Ve,qe,ee,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ce.intersectsObject(R))){const Ve=ce.update(R),qe=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ae.copy(Ve.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4(We)),Array.isArray(qe)){const et=Ve.groups;for(let ut=0,rt=et.length;ut<rt;ut++){const at=et[ut],Gt=qe[at.materialIndex];Gt&&Gt.visible&&y.push(R,Ve,Gt,ee,Ae.z,at)}}else qe.visible&&y.push(R,Ve,qe,ee,Ae.z,null)}}const Pe=R.children;for(let Ve=0,qe=Pe.length;Ve<qe;Ve++)He(Pe[Ve],Z,ee,ie)}function mt(R,Z,ee,ie){const te=R.opaque,Pe=R.transmissive,Ve=R.transparent;p.setupLightsView(ee),J===!0&&be.setGlobalState(x.clippingPlanes,ee),Pe.length>0&&Mt(te,Pe,Z,ee),ie&&$e.viewport(b.copy(ie)),te.length>0&&ft(te,Z,ee),Pe.length>0&&ft(Pe,Z,ee),Ve.length>0&&ft(Ve,Z,ee),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function Mt(R,Z,ee,ie){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;const Pe=Ze.isWebGL2;ae===null&&(ae=new Rr(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")?Js:Ki,minFilter:Sr,samples:Pe?4:0})),x.getDrawingBufferSize(Ue),Pe?ae.setSize(Ue.x,Ue.y):ae.setSize(xa(Ue.x),xa(Ue.y));const Ve=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(X),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear();const qe=x.toneMapping;x.toneMapping=Yi,ft(R,ee,ie),it.updateMultisampleRenderTarget(ae),it.updateRenderTargetMipmap(ae);let et=!1;for(let ut=0,rt=Z.length;ut<rt;ut++){const at=Z[ut],Gt=at.object,mn=at.geometry,Kt=at.material,zn=at.group;if(Kt.side===ii&&Gt.layers.test(ie.layers)){const kt=Kt.side;Kt.side=Pn,Kt.needsUpdate=!0,wt(Gt,ee,ie,mn,Kt,zn),Kt.side=kt,Kt.needsUpdate=!0,et=!0}}et===!0&&(it.updateMultisampleRenderTarget(ae),it.updateRenderTargetMipmap(ae)),x.setRenderTarget(Ve),x.setClearColor(X,N),x.toneMapping=qe}function ft(R,Z,ee){const ie=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Pe=R.length;te<Pe;te++){const Ve=R[te],qe=Ve.object,et=Ve.geometry,ut=ie===null?Ve.material:ie,rt=Ve.group;qe.layers.test(ee.layers)&&wt(qe,Z,ee,et,ut,rt)}}function wt(R,Z,ee,ie,te,Pe){R.onBeforeRender(x,Z,ee,ie,te,Pe),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),te.onBeforeRender(x,Z,ee,ie,R,Pe),te.transparent===!0&&te.side===ii&&te.forceSinglePass===!1?(te.side=Pn,te.needsUpdate=!0,x.renderBufferDirect(ee,Z,ie,te,R,Pe),te.side=gi,te.needsUpdate=!0,x.renderBufferDirect(ee,Z,ie,te,R,Pe),te.side=ii):x.renderBufferDirect(ee,Z,ie,te,R,Pe),R.onAfterRender(x,Z,ee,ie,te,Pe)}function Vt(R,Z,ee){Z.isScene!==!0&&(Z=tt);const ie=nt.get(R),te=p.state.lights,Pe=p.state.shadowsArray,Ve=te.state.version,qe=ve.getParameters(R,te.state,Pe,Z,ee),et=ve.getProgramCacheKey(qe);let ut=ie.programs;ie.environment=R.isMeshStandardMaterial?Z.environment:null,ie.fog=Z.fog,ie.envMap=(R.isMeshStandardMaterial?D:Rt).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,ut===void 0&&(R.addEventListener("dispose",U),ut=new Map,ie.programs=ut);let rt=ut.get(et);if(rt!==void 0){if(ie.currentProgram===rt&&ie.lightsStateVersion===Ve)return rn(R,qe),rt}else qe.uniforms=ve.getUniforms(R),R.onBuild(ee,qe,x),R.onBeforeCompile(qe,x),rt=ve.acquireProgram(qe,et),ut.set(et,rt),ie.uniforms=qe.uniforms;const at=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(at.clippingPlanes=be.uniform),rn(R,qe),ie.needsLights=un(R),ie.lightsStateVersion=Ve,ie.needsLights&&(at.ambientLightColor.value=te.state.ambient,at.lightProbe.value=te.state.probe,at.directionalLights.value=te.state.directional,at.directionalLightShadows.value=te.state.directionalShadow,at.spotLights.value=te.state.spot,at.spotLightShadows.value=te.state.spotShadow,at.rectAreaLights.value=te.state.rectArea,at.ltc_1.value=te.state.rectAreaLTC1,at.ltc_2.value=te.state.rectAreaLTC2,at.pointLights.value=te.state.point,at.pointLightShadows.value=te.state.pointShadow,at.hemisphereLights.value=te.state.hemi,at.directionalShadowMap.value=te.state.directionalShadowMap,at.directionalShadowMatrix.value=te.state.directionalShadowMatrix,at.spotShadowMap.value=te.state.spotShadowMap,at.spotLightMatrix.value=te.state.spotLightMatrix,at.spotLightMap.value=te.state.spotLightMap,at.pointShadowMap.value=te.state.pointShadowMap,at.pointShadowMatrix.value=te.state.pointShadowMatrix),ie.currentProgram=rt,ie.uniformsList=null,rt}function ln(R){if(R.uniformsList===null){const Z=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function rn(R,Z){const ee=nt.get(R);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function Xt(R,Z,ee,ie,te){Z.isScene!==!0&&(Z=tt),it.resetTextureUnits();const Pe=Z.fog,Ve=ie.isMeshStandardMaterial?Z.environment:null,qe=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ji,et=(ie.isMeshStandardMaterial?D:Rt).get(ie.envMap||Ve),ut=ie.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,rt=!!ee.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),at=!!ee.morphAttributes.position,Gt=!!ee.morphAttributes.normal,mn=!!ee.morphAttributes.color;let Kt=Yi;ie.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Kt=x.toneMapping);const zn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,kt=zn!==void 0?zn.length:0,ht=nt.get(ie),Ir=p.state.lights;if(J===!0&&(de===!0||R!==k)){const Wt=R===k&&ie.id===F;be.setState(ie,R,Wt)}let Ft=!1;ie.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Ir.state.version||ht.outputColorSpace!==qe||te.isBatchedMesh&&ht.batching===!1||!te.isBatchedMesh&&ht.batching===!0||te.isInstancedMesh&&ht.instancing===!1||!te.isInstancedMesh&&ht.instancing===!0||te.isSkinnedMesh&&ht.skinning===!1||!te.isSkinnedMesh&&ht.skinning===!0||te.isInstancedMesh&&ht.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ht.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ht.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ht.instancingMorph===!1&&te.morphTexture!==null||ht.envMap!==et||ie.fog===!0&&ht.fog!==Pe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==be.numPlanes||ht.numIntersection!==be.numIntersection)||ht.vertexAlphas!==ut||ht.vertexTangents!==rt||ht.morphTargets!==at||ht.morphNormals!==Gt||ht.morphColors!==mn||ht.toneMapping!==Kt||Ze.isWebGL2===!0&&ht.morphTargetsCount!==kt)&&(Ft=!0):(Ft=!0,ht.__version=ie.version);let li=ht.currentProgram;Ft===!0&&(li=Vt(ie,Z,te));let Dn=!1,sn=!1,Yn=!1;const Ct=li.getUniforms(),Kn=ht.uniforms;if($e.useProgram(li.program)&&(Dn=!0,sn=!0,Yn=!0),ie.id!==F&&(F=ie.id,sn=!0),Dn||k!==R){Ct.setValue(Q,"projectionMatrix",R.projectionMatrix),Ct.setValue(Q,"viewMatrix",R.matrixWorldInverse);const Wt=Ct.map.cameraPosition;Wt!==void 0&&Wt.setValue(Q,Ae.setFromMatrixPosition(R.matrixWorld)),Ze.logarithmicDepthBuffer&&Ct.setValue(Q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ct.setValue(Q,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,sn=!0,Yn=!0)}if(te.isSkinnedMesh){Ct.setOptional(Q,te,"bindMatrix"),Ct.setOptional(Q,te,"bindMatrixInverse");const Wt=te.skeleton;Wt&&(Ze.floatVertexTextures?(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ct.setValue(Q,"boneTexture",Wt.boneTexture,it)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}te.isBatchedMesh&&(Ct.setOptional(Q,te,"batchingTexture"),Ct.setValue(Q,"batchingTexture",te._matricesTexture,it));const er=ee.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0&&Ze.isWebGL2===!0)&&ye.update(te,ee,li),(sn||ht.receiveShadow!==te.receiveShadow)&&(ht.receiveShadow=te.receiveShadow,Ct.setValue(Q,"receiveShadow",te.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Kn.envMap.value=et,Kn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),sn&&(Ct.setValue(Q,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&cn(Kn,Yn),Pe&&ie.fog===!0&&pe.refreshFogUniforms(Kn,Pe),pe.refreshMaterialUniforms(Kn,ie,ne,V,ae),sa.upload(Q,ln(ht),Kn,it)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(sa.upload(Q,ln(ht),Kn,it),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ct.setValue(Q,"center",te.center),Ct.setValue(Q,"modelViewMatrix",te.modelViewMatrix),Ct.setValue(Q,"normalMatrix",te.normalMatrix),Ct.setValue(Q,"modelMatrix",te.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Wt=ie.uniformsGroups;for(let Zn=0,Or=Wt.length;Zn<Or;Zn++)if(Ze.isWebGL2){const _i=Wt[Zn];Be.update(_i,li),Be.bind(_i,li)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return li}function cn(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function un(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,Z,ee){nt.get(R.texture).__webglTexture=Z,nt.get(R.depthTexture).__webglTexture=ee;const ie=nt.get(R);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ee===void 0,ie.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){const ee=nt.get(R);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,ee=0){w=R,P=Z,L=ee;let ie=!0,te=null,Pe=!1,Ve=!1;if(R){const et=nt.get(R);et.__useDefaultFramebuffer!==void 0?($e.bindFramebuffer(Q.FRAMEBUFFER,null),ie=!1):et.__webglFramebuffer===void 0?it.setupRenderTarget(R):et.__hasExternalTextures&&it.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);const ut=R.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ve=!0);const rt=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[Z])?te=rt[Z][ee]:te=rt[Z],Pe=!0):Ze.isWebGL2&&R.samples>0&&it.useMultisampledRTT(R)===!1?te=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?te=rt[ee]:te=rt,b.copy(R.viewport),C.copy(R.scissor),G=R.scissorTest}else b.copy(le).multiplyScalar(ne).floor(),C.copy(he).multiplyScalar(ne).floor(),G=Se;if($e.bindFramebuffer(Q.FRAMEBUFFER,te)&&Ze.drawBuffers&&ie&&$e.drawBuffers(R,te),$e.viewport(b),$e.scissor(C),$e.setScissorTest(G),Pe){const et=nt.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,et.__webglTexture,ee)}else if(Ve){const et=nt.get(R.texture),ut=Z||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,et.__webglTexture,ee||0,ut)}F=-1},this.readRenderTargetPixels=function(R,Z,ee,ie,te,Pe,Ve){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){$e.bindFramebuffer(Q.FRAMEBUFFER,qe);try{const et=R.texture,ut=et.format,rt=et.type;if(ut!==si&&Ge.convert(ut)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const at=rt===Js&&(Fe.has("EXT_color_buffer_half_float")||Ze.isWebGL2&&Fe.has("EXT_color_buffer_float"));if(rt!==Ki&&Ge.convert(rt)!==Q.getParameter(Q.IMPLEMENTATION_COLOR_READ_TYPE)&&!(rt===Ri&&(Ze.isWebGL2||Fe.has("OES_texture_float")||Fe.has("WEBGL_color_buffer_float")))&&!at){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-ie&&ee>=0&&ee<=R.height-te&&Q.readPixels(Z,ee,ie,te,Ge.convert(ut),Ge.convert(rt),Pe)}finally{const et=w!==null?nt.get(w).__webglFramebuffer:null;$e.bindFramebuffer(Q.FRAMEBUFFER,et)}}},this.copyFramebufferToTexture=function(R,Z,ee=0){const ie=Math.pow(2,-ee),te=Math.floor(Z.image.width*ie),Pe=Math.floor(Z.image.height*ie);it.setTexture2D(Z,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ee,0,0,R.x,R.y,te,Pe),$e.unbindTexture()},this.copyTextureToTexture=function(R,Z,ee,ie=0){const te=Z.image.width,Pe=Z.image.height,Ve=Ge.convert(ee.format),qe=Ge.convert(ee.type);it.setTexture2D(ee,0),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ee.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ee.unpackAlignment),Z.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ie,R.x,R.y,te,Pe,Ve,qe,Z.image.data):Z.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ie,R.x,R.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ve,Z.mipmaps[0].data):Q.texSubImage2D(Q.TEXTURE_2D,ie,R.x,R.y,Ve,qe,Z.image),ie===0&&ee.generateMipmaps&&Q.generateMipmap(Q.TEXTURE_2D),$e.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,ee,ie,te=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Pe=Math.round(R.max.x-R.min.x),Ve=Math.round(R.max.y-R.min.y),qe=R.max.z-R.min.z+1,et=Ge.convert(ie.format),ut=Ge.convert(ie.type);let rt;if(ie.isData3DTexture)it.setTexture3D(ie,0),rt=Q.TEXTURE_3D;else if(ie.isDataArrayTexture||ie.isCompressedArrayTexture)it.setTexture2DArray(ie,0),rt=Q.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ie.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,ie.unpackAlignment);const at=Q.getParameter(Q.UNPACK_ROW_LENGTH),Gt=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),mn=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Kt=Q.getParameter(Q.UNPACK_SKIP_ROWS),zn=Q.getParameter(Q.UNPACK_SKIP_IMAGES),kt=ee.isCompressedTexture?ee.mipmaps[te]:ee.image;Q.pixelStorei(Q.UNPACK_ROW_LENGTH,kt.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,kt.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,R.min.x),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,R.min.y),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,R.min.z),ee.isDataTexture||ee.isData3DTexture?Q.texSubImage3D(rt,te,Z.x,Z.y,Z.z,Pe,Ve,qe,et,ut,kt.data):ie.isCompressedArrayTexture?Q.compressedTexSubImage3D(rt,te,Z.x,Z.y,Z.z,Pe,Ve,qe,et,kt.data):Q.texSubImage3D(rt,te,Z.x,Z.y,Z.z,Pe,Ve,qe,et,ut,kt),Q.pixelStorei(Q.UNPACK_ROW_LENGTH,at),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Gt),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,mn),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Kt),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,zn),te===0&&ie.generateMipmaps&&Q.generateMipmap(rt),$e.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?it.setTextureCube(R,0):R.isData3DTexture?it.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?it.setTexture2DArray(R,0):it.setTexture2D(R,0),$e.unbindTexture()},this.resetState=function(){P=0,L=0,w=null,$e.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ac?"display-p3":"srgb",t.unpackColorSpace=Ot.workingColorSpace===La?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class KS extends ep{}KS.prototype.isWebGL1Renderer=!0;class ZS extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Re:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new $,r=[],s=[],o=[],a=new $,l=new qt;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new $)}s[0]=new $,o[0]=new $;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(fn(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(fn(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uc extends ai{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class JS extends Uc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Dc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const ta=new $,Bl=new Dc,kl=new Dc,zl=new Dc;class QS extends ai{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new $){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ta.subVectors(r[0],r[1]).add(r[0]),c=ta);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ta.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ta),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);y<1e-4&&(y=1),_<1e-4&&(_=y),p<1e-4&&(p=y),Bl.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,y,p),kl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,y,p),zl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,y,p)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),kl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),zl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Bl.calc(l),kl.calc(l),zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new $().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Od(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function eM(i,e){const t=1-i;return t*t*e}function tM(i,e){return 2*(1-i)*i*e}function nM(i,e){return i*i*e}function Gs(i,e,t,n){return eM(i,e)+tM(i,t)+nM(i,n)}function iM(i,e){const t=1-i;return t*t*t*e}function rM(i,e){const t=1-i;return 3*t*t*i*e}function sM(i,e){return 3*(1-i)*i*i*e}function oM(i,e){return i*i*i*e}function Vs(i,e,t,n,r){return iM(i,e)+rM(i,t)+sM(i,n)+oM(i,r)}class tp extends ai{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(e,r.x,s.x,o.x,a.x),Vs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class aM extends ai{constructor(e=new $,t=new $,n=new $,r=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(e,r.x,s.x,o.x,a.x),Vs(e,r.y,s.y,o.y,a.y),Vs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class np extends ai{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lM extends ai{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ip extends ai{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Gs(e,r.x,s.x,o.x),Gs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends ai{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Gs(e,r.x,s.x,o.x),Gs(e,r.y,s.y,o.y),Gs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Od(a,l.x,c.x,u.x,d.x),Od(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Re().fromArray(r))}return this}}var ac=Object.freeze({__proto__:null,ArcCurve:JS,CatmullRomCurve3:QS,CubicBezierCurve:tp,CubicBezierCurve3:aM,EllipseCurve:Uc,LineCurve:np,LineCurve3:lM,QuadraticBezierCurve:ip,QuadraticBezierCurve3:rp,SplineCurve:sp});class cM extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ac[r.type]().fromJSON(r))}return this}}class lc extends cM{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new np(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new ip(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new tp(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Uc(e,t,n,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ic extends qn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],m=[];let _=0;const y=[],p=n/2;let g=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function M(){const E=new $,P=new $;let L=0;const w=(t-e)/n;for(let F=0;F<=s;F++){const k=[],b=F/s,C=b*(t-e)+e;for(let G=0;G<=r;G++){const X=G/r,N=X*l+a,W=Math.sin(N),V=Math.cos(N);P.x=C*W,P.y=-b*n+p,P.z=C*V,d.push(P.x,P.y,P.z),E.set(W,w,V).normalize(),f.push(E.x,E.y,E.z),m.push(X,1-b),k.push(_++)}y.push(k)}for(let F=0;F<r;F++)for(let k=0;k<s;k++){const b=y[k][F],C=y[k+1][F],G=y[k+1][F+1],X=y[k][F+1];u.push(b,C,X),u.push(C,G,X),L+=6}c.addGroup(g,L,0),g+=L}function x(E){const P=_,L=new Re,w=new $;let F=0;const k=E===!0?e:t,b=E===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,p*b,0),f.push(0,b,0),m.push(.5,.5),_++;const C=_;for(let G=0;G<=r;G++){const N=G/r*l+a,W=Math.cos(N),V=Math.sin(N);w.x=k*V,w.y=p*b,w.z=k*W,d.push(w.x,w.y,w.z),f.push(0,b,0),L.x=W*.5+.5,L.y=V*.5*b+.5,m.push(L.x,L.y),_++}for(let G=0;G<r;G++){const X=P+G,N=C+G;E===!0?u.push(N,N+1,X):u.push(N+1,N,X),F+=3}c.addGroup(g,F,E===!0?1:2),g+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hs extends Ic{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new hs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class op extends lc{constructor(e){super(e),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new lc().fromJSON(r))}return this}}const uM={triangulate:function(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=ap(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,f,m;if(n&&(s=mM(i,e,s,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let _=t;_<r;_+=t)d=i[_],f=i[_+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return to(s,o,t,a,l,m,0),o}};function ap(i,e,t,n,r){let s,o;if(r===TM(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Nd(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Nd(s,i[s],i[s+1],o);return o&&Da(o,o.next)&&(io(o),o=o.next),o}function Lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Da(t,t.next)||$t(t.prev,t,t.next)===0)){if(io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function to(i,e,t,n,r,s,o){if(!i)return;!o&&s&&yM(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?dM(i,n,r,s):hM(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),io(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fM(Lr(i),e,t),to(i,e,t,n,r,s,2)):o===2&&pM(i,e,t,n,r,s):to(Lr(i),e,t,n,r,s,1);break}}}function hM(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=r<s?r<o?r:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,f=r>s?r>o?r:o:s>o?s:o,m=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=m&&ds(r,a,s,l,o,c,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function dM(i,e,t,n){const r=i.prev,s=i,o=i.next;if($t(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,_=u<d?u<f?u:f:d<f?d:f,y=a>l?a>c?a:c:l>c?l:c,p=u>d?u>f?u:f:d>f?d:f,g=cc(m,_,e,t,n),M=cc(y,p,e,t,n);let x=i.prevZ,E=i.nextZ;for(;x&&x.z>=g&&E&&E.z<=M;){if(x.x>=m&&x.x<=y&&x.y>=_&&x.y<=p&&x!==r&&x!==o&&ds(a,u,l,d,c,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0||(x=x.prevZ,E.x>=m&&E.x<=y&&E.y>=_&&E.y<=p&&E!==r&&E!==o&&ds(a,u,l,d,c,f,E.x,E.y)&&$t(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;x&&x.z>=g;){if(x.x>=m&&x.x<=y&&x.y>=_&&x.y<=p&&x!==r&&x!==o&&ds(a,u,l,d,c,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;E&&E.z<=M;){if(E.x>=m&&E.x<=y&&E.y>=_&&E.y<=p&&E!==r&&E!==o&&ds(a,u,l,d,c,f,E.x,E.y)&&$t(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function fM(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Da(r,s)&&lp(r,n,n.next,s)&&no(r,s)&&no(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),io(n),io(n.next),n=i=s),n=n.next}while(n!==i);return Lr(n)}function pM(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&MM(o,a)){let l=cp(o,a);o=Lr(o,o.next),l=Lr(l,l.next),to(o,e,t,n,r,s,0),to(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mM(i,e,t,n){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=ap(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(SM(c));for(r.sort(gM),s=0;s<r.length;s++)t=_M(r[s],t);return t}function gM(i,e){return i.x-e.x}function _M(i,e){const t=vM(i,e);if(!t)return e;const n=cp(t,i);return Lr(n,n.next),Lr(t,t.next)}function vM(i,e){let t=e,n=-1/0,r;const s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,d;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ds(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(s-t.x),no(t,i)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&xM(r,t)))&&(r=t,u=d)),t=t.next;while(t!==a);return r}function xM(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function yM(i,e,t,n){let r=i;do r.z===0&&(r.z=cc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,bM(r)}function bM(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function cc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function SM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ds(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function MM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!EM(i,e)&&(no(i,e)&&no(e,i)&&wM(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Da(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Da(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){const r=ia($t(i,e,t)),s=ia($t(i,e,n)),o=ia($t(t,n,i)),a=ia($t(t,n,e));return!!(r!==s&&o!==a||r===0&&na(i,t,e)||s===0&&na(i,n,e)||o===0&&na(t,i,n)||a===0&&na(t,e,n))}function na(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ia(i){return i>0?1:i<0?-1:0}function EM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function no(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function wM(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cp(i,e){const t=new uc(i.i,i.x,i.y),n=new uc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nd(i,e,t,n){const r=new uc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function TM(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ws{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Ws.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Fd(e),Bd(n,e);let o=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Bd(n,t[l]);const a=uM.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Fd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Oc extends qn{constructor(e=new op([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(s,3)),this.setAttribute("uv",new Yt(o,2));function c(u){const d=r.length/3,f=u.extractPoints(t);let m=f.shape;const _=f.holes;Ws.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=_.length;p<g;p++){const M=_[p];Ws.isClockWise(M)===!0&&(_[p]=M.reverse())}const y=Ws.triangulateShape(m,_);for(let p=0,g=_.length;p<g;p++){const M=_[p];m=m.concat(M)}for(let p=0,g=m.length;p<g;p++){const M=m[p];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let p=0,g=y.length;p<g;p++){const M=y[p],x=M[0]+d,E=M[1]+d,P=M[2]+d;n.push(x,E,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return AM(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Oc(n,e.curveSegments)}}function AM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Nc extends qn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new $,f=new $,m=[],_=[],y=[],p=[];for(let g=0;g<=n;g++){const M=[],x=g/n;let E=0;g===0&&o===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let P=0;P<=t;P++){const L=P/t;d.x=-e*Math.cos(r+L*s)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(r+L*s)*Math.sin(o+x*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),p.push(L+E,1-x),M.push(c++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const x=u[g][M+1],E=u[g][M],P=u[g+1][M],L=u[g+1][M+1];(g!==0||o>0)&&m.push(x,E,L),(g!==n-1||l<Math.PI)&&m.push(E,P,L)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(y,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $s extends qn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new $,d=new $,f=new $;for(let m=0;m<=n;m++)for(let _=0;_<=r;_++){const y=_/r*s,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(y),d.y=(e+t*Math.cos(p))*Math.sin(y),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=r;_++){const y=(r+1)*m+_-1,p=(r+1)*(m-1)+_-1,g=(r+1)*(m-1)+_,M=(r+1)*m+_;o.push(y,p,M),o.push(p,g,M)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fc extends qn{constructor(e=new rp(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new $,l=new $,c=new Re;let u=new $;const d=[],f=[],m=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function y(){for(let x=0;x<t;x++)p(x);p(s===!1?t:0),M(),g()}function p(x){u=e.getPointAt(x/t,u);const E=o.normals[x],P=o.binormals[x];for(let L=0;L<=r;L++){const w=L/r*Math.PI*2,F=Math.sin(w),k=-Math.cos(w);l.x=k*E.x+F*P.x,l.y=k*E.y+F*P.y,l.z=k*E.z+F*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let E=1;E<=r;E++){const P=(r+1)*(x-1)+(E-1),L=(r+1)*x+(E-1),w=(r+1)*x+E,F=(r+1)*(x-1)+E;_.push(P,L,F),_.push(L,w,F)}}function M(){for(let x=0;x<=t;x++)for(let E=0;E<=r;E++)c.x=x/t,c.y=E/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fc(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class RM extends xn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Hl=new qt,kd=new $,zd=new $;class CM{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lc,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class LM extends CM{constructor(){super(new jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class PM extends RM{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new LM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hd{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(fn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);const Gd={type:"change"},Gl={type:"start"},Vd={type:"end"},ra=new Bf,Wd=new Gi,UM=Math.cos(70*Df.DEG2RAD);class DM extends Ur{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gr.ROTATE,MIDDLE:Gr.DOLLY,RIGHT:Gr.PAN},this.touches={ONE:Vr.ROTATE,TWO:Vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(O){O.addEventListener("keydown",je),this._domElementKeyEvents=O},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",je),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Gd),n.update(),s=r.NONE},this.update=function(){const O=new $,ue=new Cr().setFromUnitVectors(e.up,new $(0,1,0)),Ie=ue.clone().invert(),H=new $,B=new Cr,U=new $,z=2*Math.PI;return function(xe=null){const ge=n.object.position;O.copy(ge).sub(n.target),O.applyQuaternion(ue),a.setFromVector3(O),n.autoRotate&&s===r.NONE&&G(b(xe)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let _e=n.minAzimuthAngle,me=n.maxAzimuthAngle;isFinite(_e)&&isFinite(me)&&(_e<-Math.PI?_e+=z:_e>Math.PI&&(_e-=z),me<-Math.PI?me+=z:me>Math.PI&&(me-=z),_e<=me?a.theta=Math.max(_e,Math.min(me,a.theta)):a.theta=a.theta>(_e+me)/2?Math.max(_e,a.theta):Math.min(me,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let we=!1;if(n.zoomToCursor&&L||n.object.isOrthographicCamera)a.radius=le(a.radius);else{const ze=a.radius;a.radius=le(a.radius*c),we=ze!=a.radius}if(O.setFromSpherical(a),O.applyQuaternion(Ie),ge.copy(n.target).add(O),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),n.zoomToCursor&&L){let ze=null;if(n.object.isPerspectiveCamera){const He=O.length();ze=le(He*c);const mt=He-ze;n.object.position.addScaledVector(E,mt),n.object.updateMatrixWorld(),we=!!mt}else if(n.object.isOrthographicCamera){const He=new $(P.x,P.y,0);He.unproject(n.object);const mt=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),we=mt!==n.object.zoom;const Mt=new $(P.x,P.y,0);Mt.unproject(n.object),n.object.position.sub(Mt).add(He),n.object.updateMatrixWorld(),ze=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ze!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ze).add(n.object.position):(ra.origin.copy(n.object.position),ra.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ra.direction))<UM?e.lookAt(n.target):(Wd.setFromNormalAndCoplanarPoint(n.object.up,n.target),ra.intersectPlane(Wd,n.target))))}else if(n.object.isOrthographicCamera){const ze=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),ze!==n.object.zoom&&(n.object.updateProjectionMatrix(),we=!0)}return c=1,L=!1,we||H.distanceToSquared(n.object.position)>o||8*(1-B.dot(n.object.quaternion))>o||U.distanceToSquared(n.target)>o?(n.dispatchEvent(Gd),H.copy(n.object.position),B.copy(n.object.quaternion),U.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Je),n.domElement.removeEventListener("pointerdown",it),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("wheel",ce),n.domElement.removeEventListener("pointermove",Rt),n.domElement.removeEventListener("pointerup",D),n.domElement.getRootNode().removeEventListener("keydown",pe,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",je),n._domElementKeyEvents=null)};const n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new Hd,l=new Hd;let c=1;const u=new $,d=new Re,f=new Re,m=new Re,_=new Re,y=new Re,p=new Re,g=new Re,M=new Re,x=new Re,E=new $,P=new Re;let L=!1;const w=[],F={};let k=!1;function b(O){return O!==null?2*Math.PI/60*n.autoRotateSpeed*O:2*Math.PI/60/60*n.autoRotateSpeed}function C(O){const ue=Math.abs(O*.01);return Math.pow(.95,n.zoomSpeed*ue)}function G(O){l.theta-=O}function X(O){l.phi-=O}const N=function(){const O=new $;return function(Ie,H){O.setFromMatrixColumn(H,0),O.multiplyScalar(-Ie),u.add(O)}}(),W=function(){const O=new $;return function(Ie,H){n.screenSpacePanning===!0?O.setFromMatrixColumn(H,1):(O.setFromMatrixColumn(H,0),O.crossVectors(n.object.up,O)),O.multiplyScalar(Ie),u.add(O)}}(),V=function(){const O=new $;return function(Ie,H){const B=n.domElement;if(n.object.isPerspectiveCamera){const U=n.object.position;O.copy(U).sub(n.target);let z=O.length();z*=Math.tan(n.object.fov/2*Math.PI/180),N(2*Ie*z/B.clientHeight,n.object.matrix),W(2*H*z/B.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(N(Ie*(n.object.right-n.object.left)/n.object.zoom/B.clientWidth,n.object.matrix),W(H*(n.object.top-n.object.bottom)/n.object.zoom/B.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function ne(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function I(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function re(O,ue){if(!n.zoomToCursor)return;L=!0;const Ie=n.domElement.getBoundingClientRect(),H=O-Ie.left,B=ue-Ie.top,U=Ie.width,z=Ie.height;P.x=H/U*2-1,P.y=-(B/z)*2+1,E.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function le(O){return Math.max(n.minDistance,Math.min(n.maxDistance,O))}function he(O){d.set(O.clientX,O.clientY)}function Se(O){re(O.clientX,O.clientX),g.set(O.clientX,O.clientY)}function Ce(O){_.set(O.clientX,O.clientY)}function J(O){f.set(O.clientX,O.clientY),m.subVectors(f,d).multiplyScalar(n.rotateSpeed);const ue=n.domElement;G(2*Math.PI*m.x/ue.clientHeight),X(2*Math.PI*m.y/ue.clientHeight),d.copy(f),n.update()}function de(O){M.set(O.clientX,O.clientY),x.subVectors(M,g),x.y>0?ne(C(x.y)):x.y<0&&I(C(x.y)),g.copy(M),n.update()}function ae(O){y.set(O.clientX,O.clientY),p.subVectors(y,_).multiplyScalar(n.panSpeed),V(p.x,p.y),_.copy(y),n.update()}function We(O){re(O.clientX,O.clientY),O.deltaY<0?I(C(O.deltaY)):O.deltaY>0&&ne(C(O.deltaY)),n.update()}function Ue(O){let ue=!1;switch(O.code){case n.keys.UP:O.ctrlKey||O.metaKey||O.shiftKey?X(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,n.keyPanSpeed),ue=!0;break;case n.keys.BOTTOM:O.ctrlKey||O.metaKey||O.shiftKey?X(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,-n.keyPanSpeed),ue=!0;break;case n.keys.LEFT:O.ctrlKey||O.metaKey||O.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(n.keyPanSpeed,0),ue=!0;break;case n.keys.RIGHT:O.ctrlKey||O.metaKey||O.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(-n.keyPanSpeed,0),ue=!0;break}ue&&(O.preventDefault(),n.update())}function Ae(O){if(w.length===1)d.set(O.pageX,O.pageY);else{const ue=De(O),Ie=.5*(O.pageX+ue.x),H=.5*(O.pageY+ue.y);d.set(Ie,H)}}function tt(O){if(w.length===1)_.set(O.pageX,O.pageY);else{const ue=De(O),Ie=.5*(O.pageX+ue.x),H=.5*(O.pageY+ue.y);_.set(Ie,H)}}function ke(O){const ue=De(O),Ie=O.pageX-ue.x,H=O.pageY-ue.y,B=Math.sqrt(Ie*Ie+H*H);g.set(0,B)}function Q(O){n.enableZoom&&ke(O),n.enablePan&&tt(O)}function At(O){n.enableZoom&&ke(O),n.enableRotate&&Ae(O)}function Fe(O){if(w.length==1)f.set(O.pageX,O.pageY);else{const Ie=De(O),H=.5*(O.pageX+Ie.x),B=.5*(O.pageY+Ie.y);f.set(H,B)}m.subVectors(f,d).multiplyScalar(n.rotateSpeed);const ue=n.domElement;G(2*Math.PI*m.x/ue.clientHeight),X(2*Math.PI*m.y/ue.clientHeight),d.copy(f)}function Ze(O){if(w.length===1)y.set(O.pageX,O.pageY);else{const ue=De(O),Ie=.5*(O.pageX+ue.x),H=.5*(O.pageY+ue.y);y.set(Ie,H)}p.subVectors(y,_).multiplyScalar(n.panSpeed),V(p.x,p.y),_.copy(y)}function $e(O){const ue=De(O),Ie=O.pageX-ue.x,H=O.pageY-ue.y,B=Math.sqrt(Ie*Ie+H*H);M.set(0,B),x.set(0,Math.pow(M.y/g.y,n.zoomSpeed)),ne(x.y),g.copy(M);const U=(O.pageX+ue.x)*.5,z=(O.pageY+ue.y)*.5;re(U,z)}function dt(O){n.enableZoom&&$e(O),n.enablePan&&Ze(O)}function nt(O){n.enableZoom&&$e(O),n.enableRotate&&Fe(O)}function it(O){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(O.pointerId),n.domElement.addEventListener("pointermove",Rt),n.domElement.addEventListener("pointerup",D)),!ot(O)&&(ye(O),O.pointerType==="touch"?be(O):T(O)))}function Rt(O){n.enabled!==!1&&(O.pointerType==="touch"?Ee(O):se(O))}function D(O){switch(Nt(O),w.length){case 0:n.domElement.releasePointerCapture(O.pointerId),n.domElement.removeEventListener("pointermove",Rt),n.domElement.removeEventListener("pointerup",D),n.dispatchEvent(Vd),s=r.NONE;break;case 1:const ue=w[0],Ie=F[ue];be({pointerId:ue,pageX:Ie.x,pageY:Ie.y});break}}function T(O){let ue;switch(O.button){case 0:ue=n.mouseButtons.LEFT;break;case 1:ue=n.mouseButtons.MIDDLE;break;case 2:ue=n.mouseButtons.RIGHT;break;default:ue=-1}switch(ue){case Gr.DOLLY:if(n.enableZoom===!1)return;Se(O),s=r.DOLLY;break;case Gr.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enablePan===!1)return;Ce(O),s=r.PAN}else{if(n.enableRotate===!1)return;he(O),s=r.ROTATE}break;case Gr.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enableRotate===!1)return;he(O),s=r.ROTATE}else{if(n.enablePan===!1)return;Ce(O),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Gl)}function se(O){switch(s){case r.ROTATE:if(n.enableRotate===!1)return;J(O);break;case r.DOLLY:if(n.enableZoom===!1)return;de(O);break;case r.PAN:if(n.enablePan===!1)return;ae(O);break}}function ce(O){n.enabled===!1||n.enableZoom===!1||s!==r.NONE||(O.preventDefault(),n.dispatchEvent(Gl),We(ve(O)),n.dispatchEvent(Vd))}function ve(O){const ue=O.deltaMode,Ie={clientX:O.clientX,clientY:O.clientY,deltaY:O.deltaY};switch(ue){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return O.ctrlKey&&!k&&(Ie.deltaY*=10),Ie}function pe(O){O.key==="Control"&&(k=!0,n.domElement.getRootNode().addEventListener("keyup",Ke,{passive:!0,capture:!0}))}function Ke(O){O.key==="Control"&&(k=!1,n.domElement.getRootNode().removeEventListener("keyup",Ke,{passive:!0,capture:!0}))}function je(O){n.enabled===!1||n.enablePan===!1||Ue(O)}function be(O){switch(Ge(O),w.length){case 1:switch(n.touches.ONE){case Vr.ROTATE:if(n.enableRotate===!1)return;Ae(O),s=r.TOUCH_ROTATE;break;case Vr.PAN:if(n.enablePan===!1)return;tt(O),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(n.touches.TWO){case Vr.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Q(O),s=r.TOUCH_DOLLY_PAN;break;case Vr.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;At(O),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Gl)}function Ee(O){switch(Ge(O),s){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;Fe(O),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;Ze(O),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;dt(O),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;nt(O),n.update();break;default:s=r.NONE}}function Je(O){n.enabled!==!1&&O.preventDefault()}function ye(O){w.push(O.pointerId)}function Nt(O){delete F[O.pointerId];for(let ue=0;ue<w.length;ue++)if(w[ue]==O.pointerId){w.splice(ue,1);return}}function ot(O){for(let ue=0;ue<w.length;ue++)if(w[ue]==O.pointerId)return!0;return!1}function Ge(O){let ue=F[O.pointerId];ue===void 0&&(ue=new Re,F[O.pointerId]=ue),ue.set(O.pageX,O.pageY)}function De(O){const ue=O.pointerId===w[0]?w[1]:w[0];return F[ue]}n.domElement.addEventListener("contextmenu",Je),n.domElement.addEventListener("pointerdown",it),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("wheel",ce,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",pe,{passive:!0,capture:!0}),this.update()}}class IM extends ai{constructor(t){super();Xe(this,"points");Xe(this,"values");this.points=t,this.values=this.getValues()}getPoint(t,n=new $){let r=0;for(;r<this.values.length-1;r++)if(this.values[r]<=t&&this.values[r+1]>=t){const[s,o,a]=this.points[r],[l,c,u]=this.points[r+1],d=(t-this.values[r])/(this.values[r+1]-this.values[r]),f=s+d*(l-s),m=o+d*(c-o),_=a+d*(u-a);return n.set(f,m,_)}return n.set(0,0,0)}getValues(){let t=[0],n=0;for(let r=1;r<this.points.length;r++){const s=this.points[r-1],o=this.points[r],a=[0,1,2].map(c=>o[c]-s[c]).map(c=>c*c).reduce((c,u)=>c+u),l=Math.sqrt(a);n+=l,t.push(n)}return t=t.map(r=>r/n),t}}const OM=["R","L","U","D","F","B"],NM={R:"hsl(120, 100%, 60%)",L:"hsl(240, 100%, 60%)",U:"hsl(60, 100%, 60%)",D:"hsl(120, 100%, 100%)",F:"hsl(0, 100%, 60%)",B:"hsl(20, 100%, 60%)"};let Bc=0,ba=null,hc=[],dc=new Set,up=!0,fc=.6,pc=!1,kc=!0,hp=!1,En=null,ro=null,fi=null,Fs=null;const Xs=[],zc=[];let Rn=null;function Vl(i,e,t){if(kc){const n=t,r=Sc(e.facePoint.face),s=[...e.point];for(let o=0;o<s.length;o++)r[o]===0?s[o]+=.5:s[o]===0?s[o]=-n:s[o]===i-1?s[o]=s[o]+1+n:s[o]+=1;return s.map(o=>o*2/i-1)}else{const n=t*(i-1)/2;let r=e.point.map(s=>s===0?-n:s===i-1?i+n:s+.5);return r=r.map(s=>s*2/i-1),r}}function $d(i,e,t){const n=gf(e,i),r=$g(n);return jg(i,Xg(r,t))}function FM(i,e,t){const n=x_(2,[-1,1,1],i,e);return[i,...n,e]}function BM(){return hc}function Xd(i){fc=i;for(const e of BM())e.opacity=i}function kM(i){hp=i}function zM(i){kc=i}function HM(i){pc=i}function jd(i){up=i,Hc()}function Hc(){Xs.filter(i=>i.type==="cycle"||i.type==="rotation").forEach(i=>{i.obj.visible=up||!i.inner,dc.size>0&&(i.obj.visible=dc.has(i.name))})}function GM(i){dc=i,Hc()}ro=new jn(30,1,.01,100);ro.position.set(4,4,4);function VM(i,e,t){Ia(),Xs.length=0,zc.length=0;const n=Math.sqrt(3/i);Fs=t,fi=new ZS,fi.background=null,$M(i,e,fi);{const a=new Mc;let l=0,c=.05/e.permutations.filter(_=>_.length>1).length;const u=Aa(e.permutations,e.N),d=(_,y)=>_.every(p=>p.facePoint.face===_[0].facePoint.face&&p.facePoint.a>0&&p.facePoint.a<y-1&&p.facePoint.b>0&&p.facePoint.b<y-1),f=()=>new eo({color:a.nextColor(),transparent:!1});let m=1;for(const _ of u.filter(y=>y.length>1)){l+=c,l=0;const y=f(),p=d(_.map(M=>M.p1),e.N),g=new $i;for(const M of _){const x=Vl(i,M.p1,l),E=Vl(i,M.p2,l);let P=hp?FM(x,E):[x,E];P[0]=$d(P[0],P[1],.02*n),P[P.length-1]=$d(P[P.length-1],P[P.length-2],.03*n);const L=[];for(let N=0;N<P.length;N++){if(N>0){const W=P[N],V=P[N-1];L.push([(W[0]+V[0])/2,(W[1]+V[1])/2,(W[2]+V[2])/2])}L.push(P[N])}P=L,P.map(N=>new $(...N));const w=new IM(P),F=new Fc(w,100,.007*n,20),k=new en(F,y);k.castShadow=!0,g.add(k);const b=new hs(.03*n,.05*n),C=new en(b,y),G=new Nc(.007*n),X=new en(G,y);C.geometry.rotateX(Math.PI/2),C.lookAt(new $(...gf(P[P.length-1],P[P.length-2]))),C.position.set(...P[P.length-1]),g.add(C),X.position.set(...P[0]),g.add(X)}fi.add(g),Xs.push({name:`cycle#${m++}`,obj:g,material:y,inner:p,type:"cycle"})}m=1;for(const _ of u.filter(y=>y.length===1)){const y=f(),p=d(_.map(L=>L.p1),e.N),g=_[0],M=Vl(i,g.p1,.05),x=g.rotation[1],E=new $i;if(x===180){const L=Math.PI*.7;{const w=new $s(.1*n,.01*n,void 0,void 0,L),F=new en(w,y);F.geometry.rotateZ(Math.PI/2),E.add(F);const k=new hs(.03*n,.05*n),b=new en(k,y);b.geometry.rotateZ(-Math.PI/2),b.position.set(.02*n,.1*n,0),E.add(b)}{const w=new $s(.1*n,.01*n,void 0,void 0,L),F=new en(w,y);F.geometry.rotateZ(-Math.PI/2),E.add(F);const k=new hs(.03*n,.05*n),b=new en(k,y);b.geometry.rotateZ(Math.PI/2),b.position.set(-.02*n,-.1*n,0),E.add(b)}}else{const L=Math.PI*3/2,w=new $s(.1*n,.01*n,void 0,void 0,L),F=new en(w,y);F.geometry.rotateZ(x<0?Math.PI/2:Math.PI),E.add(F);const k=new hs(.03*n,.05*n),b=new en(k,y);b.position.set((x<0?.1:-.1)*n,.02*n,0),E.add(b)}const P=kc?Sc(g.p1.facePoint.face):M;E.lookAt(...P),E.position.set(...M),fi.add(E),Xs.push({name:`rotation#${m++}`,obj:E,material:y,inner:p,type:"rotation"})}}const r=a=>{const l=new PM("white",3);return l.position.set(...a),l};fi.add(r([1,1,1]),r([-1,-1,-1]),r([1,-1,1]),r([-1,1,-1])),En||(En=new ep({antialias:!0,alpha:!0}),En.setClearColor(0,0),En.shadowMap.enabled=!0,En.shadowMap.type=w_,new DM(ro,En.domElement),t.append(En.domElement),ba=En.domElement);const s=getComputedStyle(t),o=Math.min(t.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),t.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom));return En.setSize(o,o),En.setPixelRatio(window.devicePixelRatio),ba}function WM(){if(En&&Fs){const i=getComputedStyle(Fs),e=Math.min(Fs.clientWidth-parseFloat(i.paddingLeft)-parseFloat(i.paddingRight),Fs.clientHeight-parseFloat(i.paddingTop)-parseFloat(i.paddingBottom));En.setSize(e,e)}}function qd(){fp(),Bc=requestAnimationFrame(dp)}let oa=null;function dp(){if(En&&fi&&ro){if(qM(performance.now()),En.render(fi,ro),oa){const{filename:i,cropBlankArea:e}=oa;oa=null,n_(ba.getContext("webgl2"),i,e)}Bc=requestAnimationFrame(dp)}}function fp(){cancelAnimationFrame(Bc),Ia()}function $M(i,e,t){const n=e.getAllFacesColors(),r=2/i,s=r*.94;hc=[];for(const o of OM){const a=Sc(o),l=new $(...a);for(let c=0;c<i;c++)for(let u=0;u<i;u++){const d=n[o].find(E=>E.a===c&&E.b===u),f=(d==null?void 0:d.color)||o,m=Hg({face:o,a:c,b:u},i),_=m.map(E=>(E+.5)*2/i-1);for(let E=0;E<3;E++)a[E]!==0&&(_[E]=a[E]);const y=new $i,p=new eo({color:"black",opacity:fc,transparent:!0,side:pc?ii:gi}),g=new eo({color:NM[f],opacity:fc,transparent:!0,side:pc?ii:gi});hc.push(p,g);const M=new en(XM(r,s),p),x=new en(new po(s,s),g);y.add(M,x),y.position.set(..._),y.quaternion.setFromUnitVectors(new $(0,0,1),l),t.add(y),zc.push({obj:y,position:m})}}}function XM(i,e){const t=i/2,n=e/2,r=new op;r.moveTo(-t,-t),r.lineTo(t,-t),r.lineTo(t,t),r.lineTo(-t,t),r.closePath();const s=new lc;return s.moveTo(-n,-n),s.lineTo(-n,n),s.lineTo(n,n),s.lineTo(n,-n),s.closePath(),r.holes.push(s),new Oc(r)}function jM(i,e=300){if(Ia(),!fi)return Promise.resolve(!1);const[t,n,r,s]=i,o=zc.filter(c=>{const u=c.position[t];return u>=r&&u<s});if(o.length===0||n===0)return Promise.resolve(!1);const a=new $i;fi.add(a);for(const c of o)a.attach(c.obj);for(const c of Xs)c.obj.visible=!1;const l=[0,0,0];return l[t]=1,new Promise(c=>{Rn={group:a,axis:l,degree:n,duration:e,startedAt:null,resolve:c}})}function Ia(){Rn&&(Rn.resolve(!1),Rn=null)}function qM(i){if(!Rn)return;Rn.startedAt===null&&(Rn.startedAt=i);const e=i-Rn.startedAt,t=Math.min(e/Rn.duration,1),n=1-Math.pow(1-t,3);if(Rn.group.setRotationFromAxisAngle(new $(...Rn.axis),Df.degToRad(Rn.degree*n)),t===1){const r=Rn.resolve;Rn=null,r(!0)}}function YM(i,e){En&&ba&&(oa={filename:i,cropBlankArea:e})}function KM(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}function ZM(i,e){const t=i.indexOf(e);return t===-1?(i.push(e),!0):(i.splice(t,1),!1)}function JM(i,e,t){return i<e?e:i>t?t:i}function pp(){return{renderType:"3D",showSuperCubeChanges:!0,opacity:.6,lineOverCube:!1,useFacePosition:!0,cubeSelfTransparency:!1,selectedUnits:[]}}class QM{constructor(e){Xe(this,"container");Xe(this,"canvas2d");Xe(this,"canvas3d",null);Xe(this,"result",null);Xe(this,"pendingRender3DResult",!1);Xe(this,"pendingRender2DResult",!1);Xe(this,"renderOption",pp());Xe(this,"highlightedUnits",new Set);Xe(this,"animationGeneration",0);Xe(this,"animationPending",!1);this.container=e,this.canvas2d=document.createElement("canvas"),this.container.appendChild(this.canvas2d),this.canvas2d.style.width="100%",this.canvas2d.style.height="100%"}setRenderOption(e){let t=!1,n=!1;e.opacity!==void 0&&this.renderOption.opacity!==e.opacity&&(this.renderOption.opacity=e.opacity,Xd(this.renderOption.opacity)),e.showSuperCubeChanges!==void 0&&this.renderOption.showSuperCubeChanges!==e.showSuperCubeChanges&&(this.renderOption.showSuperCubeChanges=e.showSuperCubeChanges,this.renderOption.renderType==="3D"?jd(this.renderOption.showSuperCubeChanges):t=!0),e.selectedUnits!==void 0&&!KM(this.renderOption.selectedUnits,e.selectedUnits)&&(this.renderOption.selectedUnits=e.selectedUnits,this.syncHighlights(),t=!0),e.lineOverCube!==void 0&&this.renderOption.lineOverCube!==e.lineOverCube&&(this.renderOption.lineOverCube=e.lineOverCube,this.renderOption.renderType==="3D"&&(n=!0)),e.cubeSelfTransparency!==void 0&&this.renderOption.cubeSelfTransparency!==e.cubeSelfTransparency&&(this.renderOption.cubeSelfTransparency=e.cubeSelfTransparency,this.renderOption.renderType==="3D"&&(n=!0)),e.useFacePosition!==void 0&&this.renderOption.useFacePosition!==e.useFacePosition&&(this.renderOption.useFacePosition=e.useFacePosition,this.renderOption.renderType==="3D"&&(n=!0)),e.renderType!==void 0&&this.renderOption.renderType!==e.renderType&&(this.renderOption.renderType=e.renderType,e.renderType==="3D"?(this.canvas2d.style.display="none",this.canvas3d&&(this.canvas3d.style.display="block",qd())):(this.canvas2d.style.display="block",this.canvas3d&&(this.animationGeneration++,this.animationPending=!1,this.canvas3d.style.display="none",fp()),t=!0)),this.renderOption.renderType==="3D"&&(n||this.pendingRender3DResult)&&this.result&&this.rerender3D(),this.renderOption.renderType!=="3D"&&(t||this.pendingRender2DResult)&&this.result&&this.rerender2D()}rerender3D(){if(!this.result)throw new Error("3D: No result to render");this.animationGeneration++,this.animationPending=!1,kM(this.renderOption.lineOverCube),zM(this.renderOption.useFacePosition),HM(this.renderOption.cubeSelfTransparency),this.canvas3d=VM(this.result.N,this.result,this.container),jd(this.renderOption.showSuperCubeChanges),Xd(this.renderOption.opacity),Hc(),qd(),this.pendingRender3DResult=!1}rerender2D(){if(!this.result)throw new Error("2D: No result to render");qg(this.canvas2d),u_(this.renderOption.renderType,this.result,this.canvas2d,this.renderOption.showSuperCubeChanges,this.highlightedUnits),this.pendingRender2DResult=!1}getRenderOption(){return this.renderOption}renderNewResult(e,t,n){if(this.animationPending&&this.result&&this.renderOption.renderType==="3D"&&(Ia(),this.rerender3D()),this.result=e,this.syncHighlights(),this.pendingRender3DResult=!0,this.pendingRender2DResult=!0,this.renderOption.renderType==="3D")if(this.canvas2d.style.display="none",t&&this.canvas3d){const r=++this.animationGeneration;return this.animationPending=!0,jM(t,n).then(()=>{r===this.animationGeneration&&(this.animationPending=!1,this.rerender3D())})}else this.rerender3D();else this.canvas2d.style.display="block",this.canvas3d&&(this.canvas3d.style.display="none"),this.rerender2D()}toggleSelection(e){ZM(this.renderOption.selectedUnits,e),this.setHighlightUnit("")}clearSelection(){this.highlightedUnits.size&&(this.renderOption.selectedUnits=[],this.setHighlightUnit(""))}syncHighlights(e){this.highlightedUnits=new Set(this.renderOption.selectedUnits),e&&this.highlightedUnits.add(e),GM(this.highlightedUnits)}setHighlightUnit(e){this.syncHighlights(e),this.result&&this.renderOption.renderType!=="3D"&&this.rerender2D()}downloadImage(){this.renderOption.renderType==="3D"?YM("cube.png",!0):t_(this.canvas2d.getContext("2d"),"cube.png",!0)}onResize(){this.result&&(this.renderOption.renderType==="3D"?WM():this.rerender2D())}}const eE={Aa:[[5],[10]],Ab:[[2,3],[10]],E:[[],[10,16,17]],Ra:[[8,14],[3,12,14,-15]],Rb:[[3],[-6,14]],Ja:[[2,11],[6,11]],Jb:[[],[11,12,13,14]],T:[[],[7,-13]],Ua:[[11],[11]],Ub:[[],[9]],H:[[3,4,5],[]],Z:[[7,8,10],[]],F:[[],[10,-16,17,-18]],Y:[[],[-8,-11,-16,-17]],V:[[8],[6,14,15,16]],V1:[[],[11,12,13]],Na:[[18],[-15,-16,-17,-18,-19]],Nb:[[],[-4,-5,11,13,17]],Ga:[[9],[9]],Gb:[[14],[14]],Gc:[[1],[9]],Gd:[[6],[14]]},tE={R:[1,0],U:[0,1],F:[1,1],D:[-1,1],L:[-1,0],B:[-1,-1],M:[1,0],E:[0,1],S:[1,1]},Yd=["#1464bd","#008276","#bc480b","#7846ad","#aa3265"],_s=["#16A34A","#84B516","#EAB308","#F97316","#DC2626"],mc=_s.length-1;function Gc(i){const e=Math.floor(i);if(e===i)return _s[e];const t=parseInt(_s[e].slice(1),16),n=parseInt(_s[e+1].slice(1),16);return`rgb(${[16,8,0].map(s=>{const o=t>>s&255,a=n>>s&255;return Math.round(o+(a-o)*(i-e))}).join(",")})`}const Sa=180,Ma=7,Kd=["Learn","Recall","Practice"];function nE(i,e="Learn"){const t=i.replace(/\b1-2([RUFDLB])/g,(s,o)=>o.toLowerCase()),n=t.replace(/\s+/g," "),r=Ra().find(s=>s.name.startsWith("PLL.")&&s.algorithm.replace(/[()]/g,"").replace(/\s+/g," ")===n);return dE({name:(r==null?void 0:r.name)??"Mnemonic",algorithm:t},e)}function iE(i,e){const t=/^[xyz]['2]?$/.test(e),n=e.match(/^(\d+(?:-\d+)?)?([RUFDLBMESrufdlbmes])['2]?$/);if(!t&&!n)throw new Error(`${i}: unsupported move ${e}`);const r=(n==null?void 0:n[1])??"",s=(n==null?void 0:n[2].toUpperCase())??e[0],o=r.includes("-")||(n==null?void 0:n[2])===s.toLowerCase(),[a,l]=t?[0,0]:tE[s],c=e.endsWith("'")?-1:1;return{move:e,face:s,layer:r,wide:o,dx:c*a,dy:-c*l,count:e.endsWith("2")?2:1}}function Zd(i,e,t,n){const r=i.points[i.points.length-1],s={x:r.x+n*e.count*e.dx,y:r.y+n*e.count*e.dy},o=new Set(i.crossings),a=s.x-r.x,l=s.y-r.y;for(let c=1;c<i.points.length;c++){const u=i.points[c-1],d=i.points[c],f=d.x-u.x,m=d.y-u.y,_=a*m-l*f;if(!_)continue;const y=((u.x-r.x)*m-(u.y-r.y)*f)/_,p=((u.x-r.x)*l-(u.y-r.y)*a)/_;y>0&&y<1&&p>0&&p<1&&o.add(`${r.x+y*a},${r.y+y*l}`)}return{points:[...i.points,s],reversed:n<0?[...i.reversed,t]:i.reversed,crossings:o}}function rE({points:i,reversed:e,crossings:t}){const n=i.map(y=>y.x),r=i.map(y=>y.y),s=Math.min(...n),o=Math.max(...n),a=Math.min(...r),l=Math.max(...r),c=o-s,u=l-a,d=new Map(i.map(y=>[`${y.x},${y.y}`,y]));for(let y=1;y<i.length;y++){const p=i[y-1],g=i[y];if(Math.max(Math.abs(p.x-g.x),Math.abs(p.y-g.y))!==2)continue;const M={x:(p.x+g.x)/2,y:(p.y+g.y)/2};d.set(`${M.x},${M.y}`,M)}let f=0,m=0;for(const{x:y,y:p}of d.values())d.has(`${s+o-y},${p}`)||f++,d.has(`${y},${a+l-p}`)||m++;const _=i[i.length-1];return[(c+1)*(u+1)+4*t.size,c+u,Math.abs(_.x)+Math.abs(_.y),Math.min(f,m),d.size,e.length]}function Jd(i){return i.map(e=>({route:e,score:rE(e)})).sort((e,t)=>{for(let n=0;n<e.score.length;n++){const r=e.score[n]-t.score[n];if(r)return r}return 0})}function sE(i){if(!i.some(t=>t.count===2&&(t.dx||t.dy)))return[];let e=[{points:[{x:0,y:0}],reversed:[],crossings:new Set}];for(const[t,n]of i.entries())!n.dx&&!n.dy||(e=e.flatMap(r=>{const s=Zd(r,n,t+1,1);return n.count===2?[s,Zd(r,n,t+1,-1)]:[s]}),e.length>64&&(e=Jd(e).slice(0,64).map(r=>r.route)));return Jd(e)[0].route.reversed}function oE({name:i,algorithm:e}){const t=i.startsWith("PLL.")?eE[i.slice(4)]:void 0,n=e.replace(/[()]/g,"").trim().split(/ {2,}/).filter(Boolean),r=n.flatMap((p,g)=>p.split(/\s+/).map(M=>({...iE(i,M),group:g}))),[s,o]=t??[sE(r),[]];if(s.some(p=>{var g;return!((g=r[p-1])!=null&&g.move.endsWith("2"))}))throw new Error(`Invalid half-turn in ${i}`);const a=[],l=new Map,c=n.map(()=>[]),u=new Map,d=new Map,f=r.reduce((p,g)=>p+(g.dx||g.dy?g.count:0),0);let m=0,_=0,y=0;for(const[p,{move:g,face:M,layer:x,wide:E,dx:P,dy:L,count:w,group:F}]of r.entries()){const k=p+1,b=!P&&!L,C=f?y*mc/f:0;b||(y+=w);const G=f?y*mc/f:0,X=c.length>1?Yd[F%Yd.length]:Gc((C+G)/2),N=b?`<tspan font-size="13">${k} </tspan>`:"";if(c[F].push(`<tspan fill="${X}">${N}${g.replace("'","′")}</tspan>`),b){const J=l.get(a.length)??[];J.push({move:g,index:k,color:X}),l.set(a.length,J);continue}const W=s.includes(k)?-1:1,V=W*P*Sa,ne=W*L*Sa;let I=o.includes(k)?1:o.includes(-k)?-1:0;if(!t){const J=V===0?"v":Math.sign(V*ne),de=Array.from({length:w},(ke,Q)=>`${m+(Q+.5)*V},${_+(Q+.5)*ne},${J}`),ae=`${m},${_},${J}`,We=`${m+w*V},${_+w*ne},${J}`,Ue=a.at(-1),Ae=Ue&&(Ue.to.x-Ue.from.x)*ne===(Ue.to.y-Ue.from.y)*V,tt=Math.max(...de.map(ke=>u.get(ke)??0),Ae?0:d.get(ae)??0,d.get(We)??0);for(const ke of de)u.set(ke,tt+1);d.set(ae,Math.max(d.get(ae)??0,tt+1)),d.set(We,tt+1),I=tt%2?(tt+1)/2:-tt/2}const re=I*(V&&ne?Ma/2:Ma),le=ne?re:0,he=V?V*ne<0?re:-re:0,Se={x:m+le,y:_+he};m+=w*V,_+=w*ne;const Ce={x:m+le,y:_+he};a.push({from:Se,to:Ce,move:g,index:k,color:X,face:M,layer:x,wide:E,begin:C,finish:G})}if(!r.length)throw new Error("Enter at least one move.");for(let p=1;p<a.length;p++)aE(a[p-1],a[p]);return{steps:a,groups:c,rotations:l}}function aE(i,e){const t=Math.sign(i.to.x-i.from.x),n=Math.sign(i.to.y-i.from.y),r=Math.sign(e.to.x-e.from.x),s=Math.sign(e.to.y-e.from.y),o=t*s-n*r;if(!o)return;const a=((e.from.x-i.to.x)*s-(e.from.y-i.to.y)*r)/o;Math.abs(a)>Sa/3||Math.hypot(e.from.x-i.to.x,e.from.y-i.to.y)>Sa/3||(i.to=e.from={x:i.to.x+a*t,y:i.to.y+a*n})}function Xi({from:i,to:e},t){return{x:i.x+t*(e.x-i.x),y:i.y+t*(e.y-i.y)}}function lE(i,e){const t=i[e],n=i[e-1],r=i[e+1],{from:s,to:o}=t,a=d=>Math.min(.15,9/Math.hypot(d.to.x-d.from.x,d.to.y-d.from.y)),l=(r==null?void 0:r.from)===o?Xi(t,1-a(t)):o;let c=`M${s.x} ${s.y}`;if((n==null?void 0:n.to)===s){const d=Xi(n,1-a(n)),f=Xi(t,a(t));c=`M${d.x} ${d.y} Q${s.x} ${s.y} ${f.x} ${f.y}`}else if(n){const{x:d,y:f}=n.to,m=s.x-d,_=s.y-f,y=Math.hypot(m,_)/2,p=d-n.from.x,g=f-n.from.y,M=p*(o.x-s.x)+g*(o.y-s.y)<0,x=p*_-g*m>0?1:0,E=M&&y>0&&y<=2*Ma?`A${y} ${y} 0 0 ${x}`:"L";c=`M${d} ${f} ${E} ${s.x} ${s.y}`}const u=(n==null?void 0:n.to)===s?Xi(t,a(t)):s;return{path:`${c} L${l.x} ${l.y}`,start:u,end:l}}function cE({index:i,begin:e,finish:t},n,r){const s=[e];for(let a=Math.floor(e)+1;a<t;a++)s.push(a);s.push(t);const o=s.map(a=>`<stop offset="${(a-e)/(t-e)}" stop-color="${Gc(a)}"/>`);return`<linearGradient id="move-${i}" gradientUnits="userSpaceOnUse" x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}">${o.join("")}</linearGradient>`}function Vc(i,e){return e.some(t=>Math.abs(i.x-t.x)<i.w+t.w&&Math.abs(i.y-t.y)<i.h+t.h)}function mp(i,e){return e.some(({from:t,to:n})=>{const r=n.x-t.x,s=n.y-t.y,o=((i.x-t.x)*r+(i.y-t.y)*s)/(r*r+s*s),a=Math.max(0,Math.min(1,o));return Math.abs(i.x-t.x-a*r)<i.w+4&&Math.abs(i.y-t.y-a*s)<i.h+6})}function Qd(i,e,t,n){const r=Math.sign(i.to.x-i.from.x),s=Math.sign(i.to.y-i.from.y);for(let o=24;;o+=Ma)for(const a of[.5,.4,.6,.3,.7,.2,.8])for(const l of[1,-1]){const c={...Xi(i,a),w:n,h:12};if(c.x+=l*s*(r?o:o+10),c.y-=l*r*o,!(Vc(c,t)||mp(c,e)))return{...c,t:a}}}function uE(i,e,t,n){const r=e*32,s=42;for(let o=16;;o+=32)for(const[a,l]of[[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]]){const c={x:i.x+a*(r+o),y:i.y+l*(s+o),w:r,h:s};if(!Vc(c,n)&&!mp(c,t))return c}}function hE({move:i,index:e,color:t},n,r){const s=i[0],o=s==="x"?8:21,a=s==="y"?8:21,l=`<path d="M${-o} 0 A${o} ${a} 0 0 1 ${o} 0" fill="none" stroke="${t}" stroke-width="3"/>
        <path d="M${o} 5 l-5 -9 h10 Z" fill="${t}"/>`,c=r==="Learn"?`${e} ${i.replace("'","′")}`:e;return`<g transform="translate(${n} ${r==="Practice"?0:-9})">
        <rect x="-29" y="-29" width="58" height="58" rx="12" fill="white" stroke="${t}"/>
        <path d="M-12 -7 L0 -13 12 -7 V7 L0 14 -12 7 Z M-12 -7 L0 0 12 -7 M0 0 V14" fill="#eef3fa" stroke="#52657b" stroke-width="1.6"/>
        <g transform="scale(${i.endsWith("'")?-1:1} 1)">${l}${i.endsWith("2")?`<g transform="rotate(180)">${l}</g>`:""}</g>
        ${r==="Practice"?"":`<text y="46" font-size="15" fill="${t}">${c}</text>`}
    </g>`}function dE(i,e="Learn"){var b,C;const{steps:t,groups:n,rotations:r}=oE(i),s=[],o=t.map((G,X)=>{const{path:N,start:W,end:V}=lE(t,X);return n.length===1&&s.push(cE(G,W,V)),{...G,path:N,from:W,to:V}}),a=(G,X)=>n.length>1?G.color:Gc(G.begin+(G.finish-G.begin)*X),l=[],c=[],u=[],d=((b=t[0])==null?void 0:b.from)??{x:0,y:0},f=((C=t.at(-1))==null?void 0:C.to)??d,m=[d,f].map(G=>({...G,w:12,h:12}));for(const[G,X]of r){const N=G?t[G-1].to:d,W=uE(N,X.length,t,m);m.push(W),l.push(`<path d="M${N.x} ${N.y} L${W.x} ${W.y}" stroke="#8494a7" stroke-width="2"/>`),u.push(`<g transform="translate(${W.x} ${W.y})">`,...X.map((V,ne)=>hE(V,64*ne+32-W.w,e)),"</g>")}for(const G of o){const{from:X,to:N,move:W,index:V,color:ne,face:I,layer:re,wide:le}=G,he=I==="L"||I==="B",Se="MES".includes(I),Ce=he?' stroke-dasharray="12 14"':"",J=le?' style="filter:drop-shadow(0 0 2px rgba(23,43,67,.8))"':"",de=n.length===1?`url(#move-${V})`:ne;l.push(`<g stroke="${de}">`,e==="Learn"?`<title>${V}. ${W}</title>`:"",`<path d="${G.path}" stroke-width="2.5"${Ce}${J}/>`,"</g>");const ae=Math.atan2(N.y-X.y,N.x-X.x)*180/Math.PI;for(const We of W.endsWith("2")?[.32,.82]:[re||Se?.76:.64]){const{x:Ue,y:Ae}=Xi(G,We),tt=a(G,We);m.push({x:Ue,y:Ae,w:11,h:11}),c.push(`<path transform="translate(${Math.round(Ue)} ${Math.round(Ae)}) rotate(${ae})" fill="${he?"white":tt}" stroke="${tt}" stroke-width="1.2" d="M7 0 -6 -4 -3 0 -6 4Z"/>`)}}for(const G of o){const{layer:X,face:N,move:W}=G;if(!X&&!"MES".includes(N))continue;const V=Math.max(13,X.length*5+6),ne=W.endsWith("2")?[.56,.5,.17,.65]:[.36,.5,.22,.43],I=ne.map(he=>({...Xi(G,he),t:he,w:V+2,h:15})).find(he=>!Vc(he,m)),re=I??Qd(G,t,m,V+2),le=a(G,(I==null?void 0:I.t)??ne[0]);if(!I){const he=Xi(G,ne[0]);l.push(`<path d="M${he.x} ${he.y} L${re.x} ${re.y}" stroke="${le}" stroke-width="1.5"/>`)}m.push(re),u.push(`<g transform="translate(${re.x} ${re.y})" stroke="${le}" stroke-width="2.5" fill="white">`,X?`<rect x="${-V}" y="-13" width="${2*V}" height="26" rx="13"/><text y="5" stroke="none" fill="${le}" font-size="15">${X}</text>`:`<path d="M0 -12 L12 0 0 12 -12 0 Z" fill="${le}" stroke="white"/>`,"</g>")}if(e!=="Practice")for(const G of[...o].reverse()){const{move:X,index:N}=G,W=Qd(G,t,m,e==="Learn"?19+X.length*5:12),V=a(G,W.t);m.push(W);const ne=e==="Learn"?`<tspan font-size="13">${N} </tspan>${X.replace("'","′")}`:N;u.push(`<text x="${W.x}" y="${W.y+6}" fill="${V}">${ne}</text>`)}const _=t.flatMap(G=>[G.from,G.to]);_.push(d);const y=_.map(G=>G.x),p=_.map(G=>G.y),g=Math.min(Math.min(...y)-90,...m.map(G=>G.x-G.w-12)),M=Math.max(Math.max(...y)+90,...m.map(G=>G.x+G.w+12)),x=Math.min(Math.min(...p)-60,...m.map(G=>G.y-G.h-12)),E=Math.max(Math.max(...p)+80,...m.map(G=>G.y+G.h+12)),P=Math.max(720,M-g),L=[];if(e==="Learn"){let G="",X=0;for(const N of n)for(const[W,V]of N.entries()){const ne=V.replace(/<[^>]+>/g,"").length+1;G&&X+ne>56&&(L.push(G),G="",X=0),G+=(G?W?" ":"　":"")+V,X+=ne}L.push(G)}const w=L.length?100+(L.length-1)*32:0,F=E-x+w,k=P/2;return[`<svg xmlns="http://www.w3.org/2000/svg" width="${P}" height="${F}" viewBox="0 0 ${P} ${F}">`,`<title>${e==="Learn"?`${i.name} · ${i.algorithm}`:"Mnemonic"}</title>`,s.length?`<defs>${s.join("")}</defs>`:"",'<rect width="100%" height="100%" fill="white"/>','<g font-family="Segoe UI, sans-serif" font-size="18" font-weight="600" text-anchor="middle" fill="#172b43">',e==="Learn"?`<text x="${k}" y="42" font-size="26">${i.name.replace(".","-")}</text>`:"",...L.map((G,X)=>`<text x="${k}" y="${80+X*32}" font-size="21">${G}</text>`),`<g transform="translate(${k-(g+M)/2} ${w-x})">`,'<g fill="none" stroke-linecap="round" stroke-linejoin="round">',...l,"</g>",...c,...u,`<circle cx="${d.x}" cy="${d.y}" r="3" fill="${_s[0]}"/>`,`<circle cx="${f.x}" cy="${f.y}" r="5" fill="none" stroke="${_s[mc]}" stroke-width="1.5"/>`,`</g></g></svg>
`].join(`
`)}function fE(i){const e=uo(i),t=[0,0,0,0,0,0,0,0,0],n=[0,0,0,0,0,0,0,0,0];for(const s of e.permutations)for(const o of s){const[a,l,c]=o.p2;l===2&&(t[a+c*3]=o.nT[0]===0?0:1,n[a+c*3]=o.nT[2]===0?0:1)}return[t[6],t[3],t[0],n[0],n[1],n[2],t[2],t[5],t[8],n[8],n[7],n[6]].join("")}function pE(i){const t=uo(Kl(i)).getAllFacesColors(),n=[1,1,1,1,1,1,1,1,1];for(const _ of t.U)n[_.b*3+_.a]=0;const r=40,s=2,o=20,a=30,l=6,c=3*r+4*s+2*o+2*a;let u=`<svg width="${c}" height="${c}" xmlns="http://www.w3.org/2000/svg">
`;for(let _=0;_<3;_++)for(let y=0;y<3;y++){const p=o+a+y*(r+s),g=o+a+_*(r+s),x=n[_*3+y]===1?"#333333":"#ffffff";u+=`  <rect x="${p}" y="${g}" width="${r}" height="${r}" fill="${x}" stroke="#000000" stroke-width="${s}"/>
`}const d=(_,y,p)=>{const g=o+a+y*(r+s),M=o+a+_*(r+s),x=g+r/2,E=M+r/2;let P,L,w,F;switch(p){case"top":P=x-a/2,L=M-l,w=x+a/2,F=M-l;break;case"right":P=g+r+l,L=E-a/2,w=g+r+l,F=E+a/2;break;case"bottom":P=x-a/2,L=M+r+l,w=x+a/2,F=M+r+l;break;case"left":P=g-l,L=E-a/2,w=g-l,F=E+a/2;break}u+=`  <line x1="${P}" y1="${L}" x2="${w}" y2="${F}" stroke="#000000" stroke-width="${s*1.5}"/>
`},m=fE(Kl(i)).split("").map(_=>_==="1");return m[0]&&d(2,0,"left"),m[1]&&d(1,0,"left"),m[2]&&d(0,0,"left"),m[3]&&d(0,0,"top"),m[4]&&d(0,1,"top"),m[5]&&d(0,2,"top"),m[6]&&d(0,2,"right"),m[7]&&d(1,2,"right"),m[8]&&d(2,2,"right"),m[9]&&d(2,2,"bottom"),m[10]&&d(2,1,"bottom"),m[11]&&d(2,0,"bottom"),u+="</svg>",u}class ef{constructor(e,t,n,r,s){Xe(this,"stops",[]);this.id=e,this.x0=t,this.y0=n,this.x1=r,this.y1=s}addColorStop(e,t){if(e<0||e>1)throw new DOMException("The offset provided is out of range.","IndexSizeError");this.stops.push({offset:e,color:t})}}class mE{constructor(){Xe(this,"fillStyle","#000");Xe(this,"strokeStyle","#000");Xe(this,"lineCap","butt");Xe(this,"lineJoin","miter");Xe(this,"lineWidth",1);Xe(this,"shadowColor","rgba(0, 0, 0, 0)");Xe(this,"shadowBlur",0);Xe(this,"path",[]);Xe(this,"elements",[]);Xe(this,"gradients",[]);Xe(this,"stateStack",[]);Xe(this,"nextGradientId",0)}save(){this.stateStack.push({fillStyle:this.fillStyle,strokeStyle:this.strokeStyle,lineCap:this.lineCap,lineJoin:this.lineJoin,lineWidth:this.lineWidth,shadowColor:this.shadowColor,shadowBlur:this.shadowBlur})}restore(){const e=this.stateStack.pop();e&&Object.assign(this,e)}clearRect(e,t,n,r){this.elements=[],this.gradients=[],this.path=[],this.nextGradientId=0}fillRect(e,t,n,r){const s=this.paintValue(this.fillStyle),o=`M${this.format(e)} ${this.format(t)} H${this.format(e+n)} V${this.format(t+r)} H${this.format(e)} Z`;this.elements.push(`<path d="${o}" fill="${s}" stroke="none"/>`)}beginPath(){this.path=[]}moveTo(e,t){this.path.push(`M${this.format(e)} ${this.format(t)}`)}lineTo(e,t){this.path.push(`L${this.format(e)} ${this.format(t)}`)}closePath(){this.path.push("Z")}fill(){this.addPath(this.paintValue(this.fillStyle),"none")}stroke(){this.addPath("none",this.paintValue(this.strokeStyle))}arc(e,t,n,r,s,o=!1){const a=this.pointOnCircle(e,t,n,r),l=this.pointOnCircle(e,t,n,s);this.path.length===0?this.moveTo(...a):this.lineTo(...a);let c=s-r;o?c>0&&(c-=Math.PI*2):c<0&&(c+=Math.PI*2);const u=Math.abs(c)>Math.PI?1:0,d=o?0:1;this.path.push(`A${this.format(n)} ${this.format(n)} 0 ${u} ${d} ${this.format(l[0])} ${this.format(l[1])}`)}createLinearGradient(e,t,n,r){const s=new ef(`gradient-${this.nextGradientId++}`,e,t,n,r);return this.gradients.push(s),s}toSVG(e,t){const n=this.gradients.map(s=>{const o=s.stops.map(a=>this.serializeStop(a)).join("");return`<linearGradient id="${s.id}" gradientUnits="userSpaceOnUse" x1="${this.format(s.x0)}" y1="${this.format(s.y0)}" x2="${this.format(s.x1)}" y2="${this.format(s.y1)}">${o}</linearGradient>`}).join(""),r=n?`<defs>${n}</defs>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">${r}${this.elements.join("")}</svg>
`}addPath(e,t){this.path.length!==0&&this.elements.push(`<path d="${this.path.join(" ")}" fill="${e}" stroke="${t}" stroke-width="${this.format(this.lineWidth)}" stroke-linecap="${this.lineCap}" stroke-linejoin="${this.lineJoin}"/>`)}paintValue(e){if(typeof e=="string")return e;if(e instanceof ef)return`url(#${e.id})`;throw new TypeError("SVG Canvas does not support CanvasPattern paints")}pointOnCircle(e,t,n,r){return[e+n*Math.cos(r),t+n*Math.sin(r)]}format(e){return Number(e.toFixed(3)).toString()}serializeStop({offset:e,color:t}){const n=t.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);return n?`<stop offset="${e}" stop-color="rgb(${n[1]} ${n[2]} ${n[3]})" stop-opacity="${n[4]}"/>`:`<stop offset="${e}" stop-color="${t}"/>`}}const gE="cube-diagram-v9:";function gp(i){return i.tags.find(e=>e==="OLL"||e==="PLL")}function tf(i){return{...i,preview:gp(i),mnemonic:i.algorithm}}class _E{constructor(e){Xe(this,"memory",new Map);this.storage=e}get(e,t,n=3,r=[],s="Learn"){var _,y;const o=t==="preview"?gp(e):void 0;if(t==="preview"&&!o)return"";o&&(n=3);const a=((_=e.validateParam)==null?void 0:_.call(e,n,r))??{n,param:r},l=Ec(e.algorithm,a.param.map(String),a.n),c=ff(l.resolvedAlgorithm,a.n,t==="mnemonic"),u=gE+JSON.stringify([t,e.name,a.n,c,s]),d=this.memory.get(u)??this.read(u);if(d!==void 0)return this.memory.set(u,d),d;let f;if(t==="mnemonic")f=nE(c,s);else if(o==="OLL")f=pE(c);else{const p=new mE;h_(p,600,600,uo(c,a.n)),f=p.toSVG(600,600)}const m=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(f)}`;this.memory.set(u,m);try{(y=this.storage)==null||y.setItem(u,m)}catch(p){this.disableStorage(p)}return m}read(e){var t;try{return((t=this.storage)==null?void 0:t.getItem(e))??void 0}catch(n){this.disableStorage(n)}}disableStorage(e){console.warn("Diagram storage unavailable; keeping diagrams in memory.",e),this.storage=void 0}}function vE(i,e){const t=`cube-refactor-v${Og}:`+JSON.stringify([e.N,e.regulatedAlg]);function n(){try{const s=i.getItem(t);if(s===null)return;const o=JSON.parse(s);if(typeof(o==null?void 0:o.alg)!="string"||typeof o.complete!="boolean"||!Number.isSafeInteger(o.depth)||o.depth<1||o.depth>hh||!o.complete&&o.depth===hh||![o.score,o.nesting,o.candidates].every(a=>Number.isSafeInteger(a)&&a>=0))throw new TypeError("Invalid refactor progress");return o}catch(s){if(!(s instanceof SyntaxError||s instanceof TypeError||s instanceof DOMException))throw s;console.warn("Cannot load cached refactor result.",s)}}function r(s){try{i.setItem(t,JSON.stringify(s))}catch(o){if(!(o instanceof DOMException))throw o;console.warn("Cannot save refactor progress.",o)}}return{read:n,save:r}}function nf(i){return typeof i=="function"?`[Function ${i.name||"anonymous"}]`:i instanceof Promise?"[Promise]":i instanceof Error?{name:i.name,message:i.message,stack:i.stack}:i}function xE(){const i={schemaVersion:1,createdAt:Date.now(),modules:{},dependencies:{},dom:{},storage:{},diagnostics:{warnings:[],errors:[]},counters:{dom:0},snapshot:()=>({schemaVersion:i.schemaVersion,createdAt:i.createdAt,modules:Object.fromEntries(Object.entries(i.modules).map(([e,t])=>[e,{...t,values:Object.fromEntries(Object.entries(t.values).map(([n,r])=>[n,nf(r)]))}])),dependencies:{...i.dependencies},dom:Object.fromEntries(Object.entries(i.dom).map(([e,t])=>[e,{id:t.id,owner:t.owner,kind:t.kind,selector:t.selector,createdAt:t.createdAt,connected:t.connected,content:t.element instanceof HTMLStyleElement?t.element.textContent:void 0,href:t.element instanceof HTMLLinkElement?t.element.href:void 0}])),storage:Object.fromEntries(Object.entries(i.storage).map(([e,t])=>[e,{key:t.key,owner:t.owner,registeredAt:t.registeredAt,updatedAt:t.updatedAt,reads:t.reads,writes:t.writes,value:t.value}])),diagnostics:{warnings:[...i.diagnostics.warnings],errors:i.diagnostics.errors.map(nf)}})};return i}const rf=xE();function Qi(){if(typeof window>"u")return rf;const i=window;return i.timepp_uu_state||Object.defineProperty(i,"timepp_uu_state",{value:rf,writable:!1,configurable:!0,enumerable:!1}),i.timepp_uu_state}function kn(i,e="ready"){const t=Qi().modules;return t[i]||(t[i]={status:e,initializedAt:Date.now(),values:{}})}function Es(i,e,t){const n=kn(i);Object.defineProperty(n.values,e,{get:t,enumerable:!0,configurable:!0})}function nn(i,e,t){Qi().dependencies[i]={status:e,updatedAt:Date.now(),...t===void 0?{}:{error:t}}}function oi(i,e,t,n,r){const s=Qi(),o=r||`${e}:${t}:${++s.counters.dom}`,a=new WeakRef(i);return s.dom[o]={id:o,owner:e,kind:t,selector:n,createdAt:Date.now(),reference:a,get element(){return a.deref()},get connected(){var l;return((l=a.deref())==null?void 0:l.isConnected)??!1}},o}function Ea(i){delete Qi().dom[i]}function _p(i,e){const t=Qi().storage;if(!t[i]){const n=Date.now();t[i]={key:i,owner:e,registeredAt:n,updatedAt:n,reads:0,writes:0,get value(){return typeof localStorage>"u"?null:localStorage.getItem(i)}}}return t[i]}function vp(i,e){const t=_p(i,e);return t.reads++,t.updatedAt=Date.now(),localStorage.getItem(i)}function xp(i,e,t){const n=_p(i,t);n.writes++,n.updatedAt=Date.now(),localStorage.setItem(i,e)}Qi();kn("uu-runtime-state");function yp(i,e){const t="...",n=" more chars...";let r=i-e+t.length+n.length+1;for(let s=1;s<=10&&(r=i-e+t.length+n.length+s,`${r}`.length!==s);s++);return{foldedLength:r,unfoldedLength:i-r,foldIndicator:`${t}${r}${n}`}}function yE(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function bp(i,e,t,n,r){if(typeof i!="object"||i===null)return t(n,i,"leaf");if(r.includes(i))return t(n,i,"loop");{{const o=t(n,i,"object");if(o===0||o===-1)return o}if(e>=0&&n.length>=e)return;const s=[...r,i];for(const o in i){const a=bp(i[o],e,t,[...n,o],s);if(a===-1)return a}}}function bE(i,e,t){bp(i,e,t,[],[])}function SE(i,e,t=!0){let n=null;return bE(i,-1,(r,s,o)=>{if(o==="leaf"&&s!==null&&s!==void 0){if(typeof s=="number"){if(`${s}`===e)return n=r,-1}else if(t?`${s}`.includes(e):`${s}`.toLowerCase().includes(e.toLowerCase()))return n=r,-1}}),n}function br(i,e,t=!1,n=1/0,r=1/0){if(n===1/0&&r===1/0&&t===!1)try{return JSON.stringify(i,null,e)}catch{}return Sp(i,e,n,r,t).str}function Sp(i,e,t=1/0,n=1/0,r=!0,s){const o=ME();return{str:gc(i,[],[],0,typeof e=="number"?" ".repeat(e):e,r,t,n,o,s),...o}}function ME(){return{circularRefs:0,trimmedStrings:0,trimmedArrays:0}}function gc(i,e,t,n,r,s,o,a,l,c){let u=!1,d="";if(i===null)d="null";else if(typeof i=="number"||typeof i=="boolean")d=String(i);else if(typeof i=="string"){let f=i;if(i.length>o){const m=yp(i.length,o);f=i.slice(0,m.unfoldedLength)+m.foldIndicator,u=!0,l.trimmedStrings++}d=JSON.stringify(f)}else{const f=e.indexOf(i);if(f!==-1)l.circularRefs++,d=`"<<circular ref to ${f===0?"the root object":"parent level "+f}>>"`;else{const m=[...e,i],_=(r??"").repeat(e.length),y=_+(r??"");if(Array.isArray(i)){let p=i;i.length>a&&(u=!0,l.trimmedArrays++,p=i.slice(0,a-1),p.push(`…${i.length-a+1} more items…`));const g=["["];let M=n+1;for(let x=0;x<p.length;x++){g.push(`
`+y),M+=1+y.length;const E=gc(p[x],m,[...t,`${x}`],M,r,s,o,a,l,c);g.push(E),M+=E.length,x<p.length-1&&(g.push(","),M+=1)}p.length>0&&(g.push(`
`+_),M+=1+_.length),g.push("]"),d=g.join("")}else if(typeof i=="object"){const p=["{"];let g=n+1;for(const[M,x]of Object.entries(i)){p.push(`
`+y),g+=1+y.length;const E=JSON.stringify(M);p.push(E+": "),g+=E.length+2;const P=gc(x,m,[...t,M],g,r,s,o,a,l,c);p.push(P),g+=P.length,p.push(","),g+=1}p.length>1&&(p[p.length-1]=`
`+_,g+=_.length),p.push("}"),d=p.join("")}else d=JSON.stringify(`${i}`)}}return c&&c(t,i,n,n+d.length,u),d}function EE(i){let e=0;const t=[];for(;e<i.length;){const n=wE(i.slice(e));if(n)t.push(n.obj),e+=n.endPos;else break}return t}function wE(i){i=i.trim();const e=[];let t=-1,n=!1,r=!1;for(let s=0;s<i.length;s++){const o=i[s];if(t===-1&&(o==="{"||o==="[")){t=s,e.push(o);continue}if(t!==-1){if(n){r?r=!1:o==="\\"?r=!0:o==='"'&&(n=!1);continue}else if(o==='"'){n=!0;continue}if(o==="{"||o==="[")e.push(o);else if((o==="}"||o==="]")&&e.length>0){const a=e[e.length-1];if(o==="}"&&a==="{"||o==="]"&&a==="["){if(e.pop(),e.length===0)try{return{obj:JSON.parse(i.substring(t,s+1)),startPos:t,endPos:s+1}}catch{return null}}else return null}}}return null}function aa(i){if(i===null||typeof i!="object")return!1;const e=Object.getPrototypeOf(i);return e===Object.prototype||e===null}function _c(i,e){const t=e===""||/[.[\]]/.test(e)?`[${JSON.stringify(e)}]`:e;return!i||t.startsWith("[")?i+t:`${i}.${t}`}function wa(i,e=!1){const t=new Set,n=new Set;function r(s,o){if(aa(s)&&Object.keys(s).length>0){if(n.has(s))throw new TypeError(`Cannot flatten circular object at ${o}`);n.add(s);for(const a in s)r(s[a],_c(o,a));n.delete(s)}else t.add(o)}for(const s of i){e&&n.add(s);for(const o in s)e?r(Reflect.get(s,o),_c("",o)):t.add(o);n.delete(s)}return[...t]}function Wc(i,e,t=!1){if(!t)return Reflect.get(i,e);const n=/\["(?:\\.|[^"\\])*"\]|[^.[\]]+/y,r=[];let s=0;for(;s<e.length;){if(s>0&&e[s]!=="["){if(e[s]!==".")throw new TypeError(`Invalid property path: ${e}`);if(s++,e[s]==="[")throw new TypeError(`Invalid property path: ${e}`)}n.lastIndex=s;const a=n.exec(e);if(!a)throw new TypeError(`Invalid property path: ${e}`);r.push(a[0].startsWith("[")?JSON.parse(a[0].slice(1,-1)):a[0]),s=n.lastIndex}if(r.length===0)throw new TypeError(`Invalid property path: ${e}`);let o=i;for(const a of r){if(o==null)return;o=Reflect.get(Object(o),a)}return o}function TE(i,e,t){function n(){if(!i)return;const l=vp(i,"tu.createObservableState");return l?JSON.parse(l):{}}function r(l){i&&xp(i,JSON.stringify(l),"tu.createObservableState")}const s=[t],o={...e,...n()},a=new Proxy(o,{set(l,c,u){return c==="addObserver"?!1:(typeof c=="string"&&c in l?l[c]!==u&&(l[c]=u,s.forEach(d=>d(a))):(l[c]=u,s.forEach(d=>d(a))),r(a),!0)},get(l,c){return c==="addObserver"?u=>{s.push(u),u(a)}:l[c]}});return s.forEach(l=>l(a)),a}function AE(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}}function RE(i,e=!1){const t={};function n(a,l){return a[l]||(a[l]={}),a[l]}function r(a,l){const c=typeof l=="object"?JSON.stringify(l):l;a[c]=(a[c]||0)+1}for(const a of i)for(const l of wa([a],e)){const c=Wc(a,l,e);let u=n(t,l);if(Array.isArray(c)){const d=c;for(const f of d)r(u,f)}else r(u,c)}const s=[];for(const a in t){const l=t[a],c=[];for(const u in l)c.push({value:u,count:l[u]});c.sort((u,d)=>d.count-u.count),s.push({propName:a,uniqueValues:c})}const o=s;return o.sort((a,l)=>a.uniqueValues.length-l.uniqueValues.length),o}function CE(i,e){const t=Object.groupBy(i,e);return Object.entries(t).sort((n,r)=>r[1].length-n[1].length)}function LE(i){const e=Symbol("missing"),t=new Set,n=i.map(({obj:s})=>{const o=new Map,a=new Set;function l(c,u,d=!1){if(aa(c)){if(a.has(c))throw new TypeError(`Cannot compare circular object at ${u}`);const f=Object.entries(c);if(d||f.length>0){a.add(c);for(const[m,_]of f)l(_,_c(u,m));a.delete(c);return}}t.add(u),o.set(u,c)}return l(s,"",!0),o});function r(s,o,a=new Map){if(Object.is(s,o))return!0;if(s===null||o===null||typeof s!="object"||typeof o!="object"||Array.isArray(s)!==Array.isArray(o)||!Array.isArray(s)&&!(aa(s)&&aa(o)))return!1;if(a.has(s))return a.get(s)===o;if(Array.isArray(s)&&Array.isArray(o)&&s.length!==o.length)return!1;const l=Object.entries(s),c=new Map(Object.entries(o));if(l.length!==c.size)return!1;a.set(s,o);const u=l.every(([d,f])=>c.has(d)&&r(f,c.get(d),a));return a.delete(s),u}return[...t].map(s=>{const o=[],a=i.map(({name:l},c)=>{const u=n[c],d=u.has(s)?u.get(s):e;let f=o.findIndex(m=>r(m,d));return f===-1&&(f=o.length,o.push(d)),{name:l,value:d===e?"<missing>":br(d)??String(d),valueIndex:f}});return{prop:s,allSame:o.length===1,values:a}})}const PE="modulepreload",UE=function(i,e){return new URL(i,e).href},sf={},as=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.all(t.map(l=>{if(l=UE(l,n),l in sf)return;sf[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!n)for(let m=s.length-1;m>=0;m--){const _=s[m];if(_.href===l&&(!c||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":PE,c||(f.as="script",f.crossOrigin=""),f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),c)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}return r.then(()=>e()).catch(s=>{const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s})},DE="5.3.8",IE="6.4.0";let gr;function OE(){return gr||(nn("codemirror","loading"),gr=Promise.all([as(()=>import("./index2.js"),__vite__mapDeps([]),import.meta.url),as(()=>import("./index3.js").then(e=>e.i),__vite__mapDeps([0,1]),import.meta.url),as(()=>import("./index4.js").then(e=>e.g),__vite__mapDeps([2,1,0]),import.meta.url),as(()=>import("./index5.js"),__vite__mapDeps([3,2,1,0]),import.meta.url),as(()=>import("./index6.js"),__vite__mapDeps([4,0,1]),import.meta.url)]).then(([e,t,n,r,s])=>({EditorState:e.EditorState,EditorView:t.EditorView,lineNumbers:t.lineNumbers,Decoration:t.Decoration,hoverTooltip:t.hoverTooltip,keymap:t.keymap,syntaxHighlighting:n.syntaxHighlighting,defaultHighlightStyle:n.defaultHighlightStyle,json:r.json,search:s.search,searchKeymap:s.searchKeymap,openSearchPanel:s.openSearchPanel,foldGutter:n.foldGutter,foldKeymap:n.foldKeymap})),gr.then(()=>nn("codemirror","ready"),e=>nn("codemirror","error",e)),gr.catch(()=>{gr=void 0})),gr}let NE,_r;function FE(){return _r||(nn("chart.js","loading"),_r=as(()=>import("./auto.js"),__vite__mapDeps([]),import.meta.url),_r.then(()=>nn("chart.js","ready"),i=>nn("chart.js","error",i)),_r.catch(()=>{_r=void 0})),_r}function BE(i=`https://cdnjs.cloudflare.com/ajax/libs/font-awesome/${IE}/css/all.min.css`){const e=new URL(i,document.baseURI).href,t=[...document.querySelectorAll('link[rel="stylesheet"]')].find(s=>s.href===e);if(t)return t;const n=document.querySelector('link[data-uu-dependency="font-awesome"]');if(n)return n.href=e,n;const r=document.createElement("link");return r.rel="stylesheet",r.href=e,r.dataset.uuDependency="font-awesome",document.head.appendChild(r),r}function kE(i=`https://cdn.jsdelivr.net/npm/bootstrap@${DE}/dist/css/bootstrap.min.css`){const e=new URL(i,document.baseURI).href,t=[...document.querySelectorAll('link[rel="stylesheet"]')].find(s=>s.href===e);if(t)return t;const n=document.querySelector('link[data-uu-dependency="bootstrap"]');if(n)return n.href=e,n;const r=document.createElement("link");return r.rel="stylesheet",r.href=e,r.dataset.uuDependency="bootstrap",document.head.appendChild(r),r}kn("uu-dependencies");Es("uu-dependencies","codeMirrorModulesPromise",()=>gr);Es("uu-dependencies","markdownItModulePromise",()=>NE);Es("uu-dependencies","chartJsModulePromise",()=>_r);nn("codemirror","idle");nn("markdown-it","idle");nn("chart.js","idle");let Mp=!0,vr,of="";function Ep(i){return vr=i,of===i.href?i:(of=i.href,oi(i,"uu-bootstrap","stylesheet",'link[rel="stylesheet"]',"bootstrap-stylesheet"),i.sheet?(nn("bootstrap","ready"),i):(nn("bootstrap","loading"),i.addEventListener("load",()=>nn("bootstrap","ready"),{once:!0}),i.addEventListener("error",()=>nn("bootstrap","error",new Error(`Failed to load Bootstrap stylesheet: ${i.href}`)),{once:!0}),i))}function zE(){return document.querySelector('link[data-uu-dependency="bootstrap"]')||[...document.querySelectorAll('link[rel="stylesheet"]')].find(i=>/(?:^|[/@])bootstrap(?:[.@/-]|$).*\.css(?:$|[?#])/i.test(i.href))}function af(){return typeof getComputedStyle=="function"&&getComputedStyle(document.documentElement).getPropertyValue("--bs-blue").trim()!==""}function HE(i){if(typeof document>"u")throw new Error("Bootstrap can only be enabled in a browser environment");return Mp=!0,Ep(kE(i))}function GE(){if(typeof document>"u"||!Mp)return;if(vr!=null&&vr.isConnected)return vr;if(vr===null&&af())return;const i=zE();if(i)return Ep(i);if(af()){vr=null,nn("bootstrap","ready");return}return HE()}kn("uu-bootstrap");Qi().dependencies.bootstrap||nn("bootstrap","idle");function VE(i){nn("font-awesome","loading");try{const e=BE(i);return oi(e,"uu-fontawesome","stylesheet",'link[data-uu-dependency="font-awesome"]',"font-awesome-stylesheet"),nn("font-awesome","ready"),e}catch(e){throw nn("font-awesome","error",e),e}}function WE(){if(typeof document>"u")return;const i=document.querySelector('link[data-uu-dependency="font-awesome"]')||[...document.querySelectorAll('link[rel="stylesheet"]')].find(e=>/font-?awesome/i.test(e.href));return i?(oi(i,"uu-fontawesome","stylesheet",'link[rel="stylesheet"]',"font-awesome-stylesheet"),nn("font-awesome","ready"),i):VE()}kn("uu-fontawesome");Qi().dependencies["font-awesome"]||nn("font-awesome","idle");function Xn(...i){return WE(),q(null,"i",["uu-icon","fa",...i])}function q(i,e,t=[],n,r={},s={}){GE();const o=document.createElement(e);t.length>0&&o.classList.add(...t.filter(a=>a)),i&&i.appendChild(o),n&&(typeof n=="string"?o.textContent=n:o.appendChild(n));for(const[a,l]of Object.entries(r))l!==void 0&&(o.style[a]=l);for(const[a,l]of Object.entries(s))o[a]=l;return o}function $E(i){return q(null,"div",["uu-header"],"",{width:"100%",minHeight:"6rem",flexShrink:"0",boxSizing:"border-box",padding:"0.75rem",backgroundColor:i})}function wp(i,e=[],t,n=()=>{}){const r=q(i,"button",["uu-btn",...e],t);return r.onclick=n,r}function XE(i,e=100,t=90){return`hsl(${yE(i)%360}, ${e}%, ${t}%)`}function Wl(i,e,t){i.classList.toggle(e,t)}function Ar(i,e){i.style.display=e?"":"none"}function Hi(i,e){e||i.remove()}function jE(i,e,t){const n=q(null,"div",["uu-toggle","btn-group"]),r=[],s=o=>r.forEach((a,l)=>{Wl(a,"btn-primary",l===o),Wl(a,"btn-secondary",l!==o),Wl(a,"uu-is-active",l===o)});for(const o of i){const a=wp(n,["uu-toggle-item","btn"],"",()=>{const l=i.indexOf(o);s(l),t(l)});a.append(typeof o=="string"?q(null,"span",["uu-toggle-label"],o):o),r.push(a)}return s(e),n}function qE(){const i="uu-common-styles",e=document.getElementById(i);if(e){oi(e,"uu-dialog","style",`#${i}`,"dialog-styles");return}const t=q(document.head,"style",[],"",{},{id:i});t.textContent=`
        dialog::backdrop {
            background: rgba(0,0,0,0.25);
            backdrop-filter: blur(8px) brightness(0.9);
            -webkit-backdrop-filter: blur(8px) brightness(0.9);
        }
    `,oi(t,"uu-dialog","style",`#${i}`,"dialog-styles")}function Tn(i,e=void 0,t={},n){var p,g;qE();const r=q(document.body,"dialog",["uu-dialog",...t.classes||[]],"",{padding:"0",display:"flex",flexDirection:"column",resize:"both",...t.style||{}}),s=oi(r,"uu-dialog","dialog"),o=q(r,"div",["uu-dialog-header","d-flex","justify-content-between","align-items-center","p-2","border-bottom","mb-2"]);o.style.backgroundColor="#005cf030",q(o,"h4",["uu-dialog-title","m-0","ms-2"],i);const a=q(o,"button",["uu-btn","uu-dialog-close","btn","btn-close"]);let l;const c=new Promise(M=>l=M),u=M=>{r.close(),r.remove(),Ea(s),l(M)};r.addEventListener("cancel",()=>u()),(t.softDismissable??!0)&&r.addEventListener("mousedown",M=>{if(M.target!==r)return;const x=r.getBoundingClientRect();(M.clientX<x.left||M.clientX>x.right||M.clientY<x.top||M.clientY>x.bottom)&&u()}),a.onclick=()=>u();const d=((p=t.style)==null?void 0:p.height)==="auto"||((g=t.style)==null?void 0:g.height)==="fit-content"?"0 1 auto":"1",f=q(r,"div",["uu-dialog-main"],"",{display:"flex",flexDirection:"column",flex:d,minHeight:"0"}),m=q(f,"div",["uu-dialog-content"],"",{flex:d,minHeight:"0",overflow:"auto",padding:"0 10px",outline:"none"},{tabIndex:-1});typeof e=="string"?m.textContent=e:e&&m.appendChild(e);const _=q(f,"div",["uu-dialog-footer","mt-2","mb-2"]);d==="0 1 auto"&&(o.style.flexShrink=_.style.flexShrink="0");const y={};if(t.actions){q(_,"hr",["uu-dialog-separator"]);const M=q(_,"div",["uu-dialog-actions","d-flex","justify-content-center","gap-2"],"",{flexShrink:"0"});if(Array.isArray(t.actions))for(const x of t.actions){const E=q(M,"button",["uu-btn","uu-dialog-action","btn","btn-outline-secondary"],x);E.onclick=()=>u(x),y[x]=E}else for(const[x,E]of Object.entries(t.actions)){const P=q(M,"button",["uu-btn","uu-dialog-action","btn","btn-outline-secondary"],x);P.onclick=async()=>{await E()&&u(x)},y[x]=P}}n==null||n({dialog:r,header:o,closeButton:a,contentArea:m,footer:_,buttons:y},u),r.showModal();try{m.focus({preventScroll:!0})}catch{m.focus()}return c}kn("uu-dialog");async function $c(i,e="Please wait..."){const t=q(document.body,"dialog",["uu-progress","uu-is-loading"]),n=oi(t,"uu-progress","progress-dialog"),r=q(t,"div",["uu-progress-content"],"",{textAlign:"center"});q(r,"h4",["uu-progress-title","m-2","text-center"],e);const s=q(r,"div",["uu-progress-spinner","spinner-border","text-primary"]);t.showModal();try{const o=await i();return t.close(),t.remove(),Ea(n),o}catch(o){t.classList.remove("uu-is-loading"),t.classList.add("uu-has-error"),s.remove(),q(r,"div",["uu-progress-error","text-danger","mt-2"],"Error occurred:"),q(r,"hr");const a=o instanceof Error?o.stack||o.message:typeof o=="string"?o:JSON.stringify(o,null,2);q(r,"pre",["uu-progress-message","text-start","overflow-auto"],a),q(r,"hr");const l=q(r,"div",["uu-progress-actions","text-center","mt-2"]);throw wp(l,["uu-progress-close","btn","btn-primary"],"Close",()=>{t.close(),t.remove(),Ea(n)}),o}}const YE=$c;kn("uu-progress");kn("uu-edit");function KE(i,e){const t=i instanceof Blob?i:new Blob([typeof i=="string"?i:JSON.stringify(i,null,2)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r)}class Tp{constructor(e,t={}){Xe(this,"cfg");Xe(this,"root");Xe(this,"items");Xe(this,"dragFromIndex");Xe(this,"itemElements");Xe(this,"dropGaps");Xe(this,"activeDropGap");Xe(this,"onDocumentDragOver");Xe(this,"onDocumentDrop");this.cfg=t,this.items=[],this.dragFromIndex=-1,this.itemElements=[],this.dropGaps=[],this.activeDropGap=null,this.onDocumentDragOver=n=>{if(this.dragFromIndex<0)return;const r=this.getInsertIndex(n);if(r===void 0){this.setDropHint(null);return}n.preventDefault(),this.setDropHint(this.dropGaps[r])},this.onDocumentDrop=n=>{if(this.dragFromIndex<0)return;const r=this.getInsertIndex(n);r!==void 0&&(n.preventDefault(),n.stopPropagation(),this.setDropHint(null),this.moveItem(r))},this.root=q(e,"div",["uu-dnd","d-flex"],"",{flex:"1",minWidth:"0",whiteSpace:"nowrap",overflow:"auto",textOverflow:"ellipsis"})}setStrings(e){this.items=[...e],this.render()}getStrings(e=[]){return e.length=0,e.push(...this.items),e}emitChange(){var e,t;(t=(e=this.cfg).onChange)==null||t.call(e,[...this.items])}setDropHint(e){this.activeDropGap&&this.activeDropGap!==e&&(this.activeDropGap.classList.remove("uu-is-drop-target"),this.activeDropGap.style.flexBasis="6px",this.activeDropGap.style.backgroundColor=""),this.activeDropGap=e,e&&(e.classList.add("uu-is-drop-target"),e.style.flexBasis="16px",e.style.backgroundColor="#0d6efd")}getInsertIndex(e){const t=this.itemElements[0],n=this.itemElements[this.itemElements.length-1];if(!t||!n)return;const r=t.getBoundingClientRect(),s=n.getBoundingClientRect();if(e.clientX<r.left)return 0;if(e.clientX>s.right)return this.items.length;for(let o=1;o<this.itemElements.length;o++){const a=this.itemElements[o-1].getBoundingClientRect(),l=this.itemElements[o].getBoundingClientRect(),c=a.left+a.width/2,u=l.left+l.width/2;if(e.clientX>=c&&e.clientX<=u)return o}}moveItem(e){const t=this.dragFromIndex;if(t<0||t>=this.items.length)return;const n=t<e?e-1:e;if(n===t)return;const r=[...this.items],[s]=r.splice(t,1);r.splice(n,0,s),this.items=r,this.render(),this.emitChange()}stopDocumentDragTracking(){document.removeEventListener("dragover",this.onDocumentDragOver,!0),document.removeEventListener("drop",this.onDocumentDrop,!0),this.setDropHint(null)}createDropGap(e){const t=q(this.root,"span",["uu-dnd-gap"],"",{alignSelf:"stretch",flex:"0 0 6px",minHeight:"1.75rem",transition:"flex-basis 0.1s"});this.dropGaps.push(t),(this.cfg.interactive??!0)&&(t.ondragover=n=>{n.preventDefault(),this.setDropHint(t)},t.ondragleave=()=>this.setDropHint(null),t.ondrop=n=>{var o;n.preventDefault(),this.setDropHint(null);const r=(o=n.dataTransfer)==null?void 0:o.getData("text/plain"),s=r?parseInt(r,10):this.dragFromIndex;Number.isNaN(s)||s<0||s>=this.items.length||(this.dragFromIndex=s,this.moveItem(e))})}render(){if(this.root.replaceChildren(),this.itemElements=[],this.dropGaps=[],this.activeDropGap=null,this.items.length===0){q(this.root,"span",["uu-dnd-empty","text-muted"],this.cfg.emptyText||"(none)");return}this.createDropGap(0);for(const[e,t]of this.items.entries()){const n=q(this.root,"span",["uu-dnd-item","px-1","rounded","d-inline-flex","align-items-center"],"",{border:"1px solid #cccccc",backgroundColor:"#f8f9fa",userSelect:"none",flexShrink:"0"});if(this.itemElements.push(n),q(n,"span",["uu-dnd-label","me-1"],this.cfg.showOrder?`${e+1}: ${t}`:t),(this.cfg.interactive??!0)&&(n.draggable=!0,n.style.cursor="pointer",n.title="Drag to reorder",n.ondragstart=r=>{var s;this.dragFromIndex=e,(s=r.dataTransfer)==null||s.setData("text/plain",`${e}`),r.dataTransfer&&(r.dataTransfer.effectAllowed="move"),n.style.opacity="0.6",n.classList.add("uu-is-dragging"),document.addEventListener("dragover",this.onDocumentDragOver,!0),document.addEventListener("drop",this.onDocumentDrop,!0)},n.ondragend=()=>{n.style.opacity="1",n.classList.remove("uu-is-dragging"),this.dragFromIndex=-1,this.stopDocumentDragTracking()}),this.cfg.removable??!0){const r=q(n,"a",["uu-dnd-remove","text-decoration-none"],"✕",{cursor:"pointer"});r.title="Remove",r.draggable=!1,r.onclick=()=>{this.items=this.items.filter((s,o)=>o!==e),this.render(),this.emitChange()}}this.createDropGap(e+1)}}}function lf(i,e){if(i.length<=e)return q(null,"span",["uu-folded-text"],i);const t=yp(i.length,e),n=Math.floor((i.length-t.foldedLength)/2),r=q(null,"div",["uu-folded-text","uu-is-folded"]),s=q(r,"span",["uu-folded-text-toggle","me-1"],">>",{color:"blue",cursor:"pointer"}),o=q(r,"span",["uu-folded-text-short"]);q(o,"span",["uu-folded-text-prefix"],i.slice(0,n));const a=q(o,"span",["uu-folded-text-indicator","text-muted","border"],t.foldIndicator,{cursor:"pointer"});q(o,"span",["uu-folded-text-suffix"],i.slice(i.length-n));const l=q(r,"span",["uu-folded-text-full"],i,{display:"none"});return s.onclick=()=>{s.textContent=s.textContent===">>"?"<<":">>",r.classList.toggle("uu-is-folded",s.textContent===">>"),r.classList.toggle("uu-is-expanded",s.textContent==="<<"),Ar(o,s.textContent===">>"),Ar(l,s.textContent==="<<")},a.onclick=()=>{const c=q(null,"pre",["uu-folded-text-dialog"],i,{maxWidth:"80vw",whiteSpace:"pre-wrap",wordBreak:"break-all"});Tn("Full Content",c,{actions:["Close"]})},r}let ZE=null,Bs=null;kn("uu-json");Es("uu-json","informationExtractor",()=>ZE);Es("uu-json","globalEntityParser",()=>Bs);async function vc(i,e,t){const n=typeof e=="string"?JSON.parse(e):e,r=JSON.stringify(n,null,2),s=t||Bs?(u,d)=>(t==null?void 0:t(u,d))||(Bs==null?void 0:Bs(u,d)):void 0;let o=80;const a=()=>QE(n,{stringFoldThreshold:o,visualizeCallback:s}),l=q(null,"div",["uu-json-result"],"",{display:"flex",flexDirection:"column",flex:"1",minWidth:"0",minHeight:"0",overflow:"hidden"});l.append(await a());const c={"Fold Less":async()=>{o+=80,l.replaceChildren(await a())},"Fold More":async()=>{o=Math.max(80,o-80),l.replaceChildren(await a())},Copy:()=>navigator.clipboard.writeText(r),Download:()=>KE(n,`${i.replace(/\s+/g,"_")}.json`)};c.Close=()=>!0,Tn(i,l,{actions:c,softDismissable:!1,style:{width:"80vw",height:"80vh"}},({contentArea:u})=>{Object.assign(u.style,{display:"flex",minWidth:"0",minHeight:"0",overflow:"hidden"})})}function JE(i,e){const t=q(null,"pre",["uu-json-text"],e,{maxWidth:"80vw",whiteSpace:"pre-wrap",wordBreak:"break-all"});Tn(i,t,{actions:{parseJson:()=>vc("Parsed JSON Objects",EE(e))}})}async function QE(i,e={}){const t=await $c(OE),{EditorState:n,EditorView:r,lineNumbers:s,Decoration:o,hoverTooltip:a,syntaxHighlighting:l,defaultHighlightStyle:c,json:u,search:d,searchKeymap:f,keymap:m,foldGutter:_,foldKeymap:y}=t,p=q(null,"div",["uu-json-viewer"],"",{border:"1px solid #ddd",borderRadius:"4px",display:"flex",flex:"1",minWidth:"0",minHeight:"0",overflow:"hidden"}),g=[],M=Sp(i,2,e.stringFoldThreshold??80,1/0,!1,(w,F,k,b,C)=>{var X;const G=(X=e.visualizeCallback)==null?void 0:X.call(e,w,F);G?g.push({type:"visualizer",start:k,end:b,marker:o.mark({attributes:{style:G.anchorStyle},inclusive:!1}),render:G}):typeof F=="string"&&C&&g.push({type:"fold",start:k,end:b,marker:o.mark({attributes:{style:"text-decoration: underline dotted; cursor: help;"},inclusive:!1}),render:F})}).str,x=o.set(g.map(w=>w.marker.range(w.start,w.end))),E=a((w,F)=>{const k=g.find(b=>b.type==="visualizer"&&F>=b.start&&F<=b.end);return k?{pos:k.start,end:k.end,above:!0,create:()=>{const b=document.createElement("div");b.classList.add("uu-json-tooltip");const C=k.render.render();return C instanceof Promise?C.then(G=>b.appendChild(G)):b.appendChild(C),{dom:b}}}:null}),P=r.domEventHandlers({click:(w,F)=>{const k=F.posAtCoords({x:w.clientX,y:w.clientY}),b=g.find(C=>k!==null&&k>=C.start&&k<=C.end);return b?(typeof b.render=="string"?JE("Full Content",b.render):Promise.resolve(b.render.render()).then(C=>Tn("Details",C)),!0):!1}}),L=n.create({doc:M,extensions:[s(),_(),m.of(y),l(c),u(),n.readOnly.of(!0),r.decorations.of(x),E,P,r.theme({"&":{height:"100%",minWidth:"0",minHeight:"0",maxWidth:"100%",flex:"1"},".cm-scroller":{overflow:"auto",minWidth:"0",minHeight:"0",maxWidth:"100%"},".cm-content":{whiteSpace:"pre-wrap !important",wordBreak:"break-word",overflowWrap:"anywhere",maxWidth:"100%"},".cm-line":{whiteSpace:"pre-wrap !important",wordBreak:"break-word !important",overflowWrap:"anywhere !important",maxWidth:"100%"}}),d({top:!0}),m.of(f)]});return new r({state:L,parent:p}),p}async function ew(i,e,t,n){const r=await $c(FE,"Loading Chart.js..."),s=q(i,"div",["uu-chart"],"",{height:t,width:e,maxWidth:"100%"}),o=q(s,"canvas",["uu-chart-canvas"]),a=new r.default(o.getContext("2d"),n);return{canvas:o,chart:a}}function Ap(i){if(Array.isArray(i)){const n=CE(i.map(Ap),r=>r);return n.length>0&&n[0][1].length/i.length>=.8?n[0][0]:"general"}if(!isNaN(Number(i)))return i.includes(".")?"float":"integer";const e=i.toLowerCase();return e==="true"||e==="false"?"boolean":["red","green","blue","yellow","black","white","gray","grey","orange","purple","pink","brown","cyan","magenta","lime","teal","navy","maroon","olive","silver","gold"].includes(e)?"colorName":isNaN(new Date(i).getTime())?"general":"date"}function tw(i){var t;const e=`${i}`.match(/(?:\.(\d+))?(?:e-(\d+))?$/i);return(((t=e==null?void 0:e[1])==null?void 0:t.length)||0)+Number((e==null?void 0:e[2])||0)}function nw(i,e){if(!Number.isFinite(e)||e<=0)return i.map(s=>({...s,_sortValue:Number(s.value)}));const t=tw(e),n=s=>Math.round((s+Number.EPSILON)*10**t)/10**t,r=new Map;for(const s of i){const o=Number(s.value);if(!Number.isFinite(o))continue;const a=n(Math.floor(o/e)*e);r.set(a,(r.get(a)||0)+s.count)}return[...r].map(([s,o])=>({value:e===1?`${s}`:`${s} ~ ${n(s+e)}`,count:o,_sortValue:s}))}function iw(i,e){const t=new Date(i);return t.setSeconds(0,0),e==="minute"||(t.setMinutes(0),e==="hour")||(t.setHours(0),e==="day")||(t.setDate(1),e==="month")||t.setMonth(0),t}function rw(i,e){const t=new Date(i),n=t.getFullYear(),r=`${t.getMonth()+1}`.padStart(2,"0"),s=`${t.getDate()}`.padStart(2,"0"),o=`${t.getHours()}`.padStart(2,"0"),a=`${t.getMinutes()}`.padStart(2,"0");return e==="year"?`${n}`:e==="month"?`${n}-${r}`:e==="day"?`${n}-${r}-${s}`:e==="hour"?`${n}-${r}-${s} ${o}:00`:`${n}-${r}-${s} ${o}:${a}`}function sw(i,e){if(e==="original")return i.map(n=>({...n,_sortValue:new Date(n.value).getTime()}));const t=new Map;for(const n of i){const r=new Date(n.value).getTime();if(!Number.isFinite(r))continue;const s=iw(new Date(r),e).getTime();t.set(s,(t.get(s)||0)+n.count)}return[...t].map(([n,r])=>({value:rw(n,e),count:r,_sortValue:n}))}async function ow(i,e){const t=q(null,"div",["uu-di"]),n=q(t,"div",["uu-di-controls","d-flex","flex-wrap","gap-2","align-items-end","mb-2"]),r=q(t,"div",["uu-di-chart","border","border-light-subtle","rounded","p-2"]),s=q(r,"div",["uu-di-header","d-flex","justify-content-between","align-items-center","mb-2"]),o=q(s,"h6",["uu-di-title","m-0"],"Data insights"),a=q(s,"small",["uu-di-subtitle","text-muted"]),l=q(r,"div",["uu-di-body"]);if(i.length===0)return q(l,"div",["uu-di-empty","uu-is-empty","text-muted"],"No data insights available."),t;const c=(L,w)=>{const F=q(n,"div",["uu-di-control"]);q(F,"label",["uu-di-label","form-label","mb-1"],L);const k=q(F,"select",["uu-di-input","form-select"]);for(const[b,C]of w)q(k,"option",["uu-di-option"],b,{},{value:C});return k},u=c("Property",i.map(L=>L.propName).sort().map(L=>[L,L])),d=c("Chart type",[["Bar chart","bar"],["Line chart","line"],["Pie chart","pie"],["Doughnut chart","doughnut"],["Polar area chart","polarArea"],["Text Summary","text"]]),f=c("Sort by",[["Count (desc)","count"],["Value (asc)","value"]]),m=q(n,"div",["uu-di-control"]),_=q(m,"label",["uu-di-label","form-label","mb-1"],"Bin size"),y=q(m,"input",["uu-di-input","form-control"],"",{},{type:"number",step:"any",value:0}),p=q(m,"select",["uu-di-input","form-select"],"",{display:"none"});for(const[L,w]of[["Original","original"],["Minute","minute"],["Hour","hour"],["Day","day"],["Month","month"],["Year","year"]])q(p,"option",["uu-di-option"],L,{},{value:w});const g=(L,w)=>{const F=q(n,"div",["uu-di-control"]);q(F,"label",["uu-di-label","form-label","mb-1"],L);const k=q(F,"input",["uu-di-input","form-control"],"",{},{type:"number",min:0,step:1,value:""});return k.placeholder=w,k},M=g("Hide count >","No limit"),x=g("Hide count <","No limit");let E=null;async function P(){var N;const L=i.find(W=>W.propName===u.value)||i[0],w=Ap(L.uniqueValues.map(W=>W.value||"")),F=w==="colorName"?W=>W:W=>XE(W,100,40);_.textContent=w==="date"?"Date bin size":"Bin size",Ar(p,w==="date"),Ar(y,w==="integer"||w==="float");let k=[...L.uniqueValues];w==="date"?k=sw(k,p.value||"day"):(w==="integer"||w==="float")&&(k=nw(k,Number(y.value)));const b=k.length,C=Number(x.value),G=Number(M.value);if(x.value.trim()&&Number.isFinite(C)&&C>=0&&(k=k.filter(W=>W.count>=C)),M.value.trim()&&Number.isFinite(G)&&G>=0&&(k=k.filter(W=>W.count<=G)),f.value==="value"?k.sort(w==="integer"||w==="float"||w==="date"?(W,V)=>(W._sortValue||0)-(V._sortValue||0):(W,V)=>W.value.localeCompare(V.value)):k.sort((W,V)=>V.count-W.count),o.textContent=`Group by "${L.propName}"`,a.textContent=`${k.length} categories${k.length!==b?` (filtered from ${b})`:""}`,l.replaceChildren(),(N=E==null?void 0:E.destroy)==null||N.call(E),E=null,k.length===0){q(l,"div",["uu-di-empty","uu-is-empty","text-muted"],"No values to display with current filters.");return}if(d.value==="text"){const W=q(l,"div",["uu-di-summary","d-flex","flex-wrap","gap-1"]);for(const V of k){const ne=V.value||"(empty)",I=q(W,"span",["uu-di-item","border","rounded","p-1"],"",{cursor:e?"pointer":"default"});q(I,"span",["uu-di-value","fw-bold"],ne,{color:F(ne)}),q(I,"span",["uu-di-count","text-muted"],` (${V.count})`),I.onclick=()=>e==null?void 0:e(L.propName,V.value)}return}const{chart:X}=await ew(l,`${Math.max(500,k.length*55)}px`,"420px",{type:d.value,options:{responsive:!0,maintainAspectRatio:!1,onClick:(W,V)=>{var I;const ne=k[(I=V[0])==null?void 0:I.index];ne&&(e==null||e(L.propName,ne.value))},onHover:(W,V)=>{var I;const ne=(I=W.native)==null?void 0:I.target;ne&&(ne.style.cursor=V.length?"pointer":"default")},plugins:{legend:{display:!1}}},data:{labels:k.map(W=>W.value||"(empty)"),datasets:[{label:L.propName,data:k.map(W=>W.count),backgroundColor:k.map(W=>F(W.value))}]}});E=X}return u.onchange=P,d.onchange=P,f.onchange=P,x.oninput=P,M.oninput=P,y.oninput=P,p.onchange=P,await P(),t}function $l(i,e){const t=i;let n;function r(s){if(n){n();return}const o=t.closest("dialog")||document.body,a=q(o,"div",["uu-dropdown","dropdown-menu","show"],"",{position:"fixed",zIndex:"1050",left:"0",top:"0",maxWidth:"100vw",maxHeight:"100vh",overflowY:"auto",boxSizing:"border-box"}),l=oi(a,"uu-controls","dropdown"),c=typeof e=="function"?e():Array.isArray(e)?e:Object.entries(e).map(([p,g])=>({name:p,action:g}));for(const p of c)if("separator"in p)q(a,"hr",["uu-dropdown-divider","dropdown-divider"]);else{const g=q(a,"a",["uu-dropdown-item","dropdown-item"],p.name,{cursor:"pointer"});g.onclick=p.action}const u=t.getBoundingClientRect();o.appendChild(a);let d=(s==null?void 0:s.x)??u.left,f=(s==null?void 0:s.y)??u.bottom;const m=a.getBoundingClientRect().width||200;a.style.width=`${m}px`;const _=a.getBoundingClientRect().height||100;d+m>window.innerWidth&&(d=s?window.innerWidth-m:u.right-m),f+_>window.innerHeight&&(f=s?window.innerHeight-_:u.top-_),a.style.left=`${Math.max(0,d)}px`,a.style.top=`${Math.max(0,f)}px`,t.dropdown=a;function y(p){p.target instanceof Node&&t.contains(p.target)||n==null||n()}return n=()=>{a.remove(),delete t.dropdown,Ea(l),document.removeEventListener("click",y,!0),n=void 0},document.addEventListener("click",y,!0),a}return t.onclick=()=>r(),r}kn("uu-controls");function Rp(i,e,t={}){return Tn(i,void 0,{classes:[],style:{width:"80vw",...t.dlgStyle},actions:["OK","Cancel"],softDismissable:!0},(n,r)=>{var F;let s=t.initialSelection||[];const o={};let a="";const l=q(n.contentArea,"div",["uu-selection","d-flex","flex-column"]),c=q(l,"div",["uu-selection-toolbar","d-flex","gap-2","mb-2","mt-2"]),u=q(c,"div",["uu-selection-filter-group","input-group","flex-grow-1"],"",{minWidth:"0"}),d=q(u,"input",["uu-selection-filter","form-control"],"",{},{placeholder:"Filter"}),f=t.sortOptions||[],m=f.length?q(c,"div",["uu-selection-sort","input-group","w-auto","flex-shrink-0"]):void 0,_=q(c,"div",["uu-selection-actions","input-group","w-auto","flex-shrink-0"]),y=q(_,"button",["uu-btn","uu-selection-all","btn","btn-outline-secondary"],"Select all"),p=q(_,"button",["uu-btn","uu-selection-none","btn","btn-outline-secondary"],"Select none");for(const k of t.selectionPresets||[]){const b=q(_,"button",["uu-btn","uu-selection-preset","btn","btn-outline-secondary"],k.label);b.onclick=()=>w(s,k.select())}const g=q(l,"div",["uu-selection-items","d-flex","overflow-auto","flex-wrap","gap-2","mb-4"]),M=q(l,"div",["uu-selection-status","form-control","d-flex","align-items-center"],"",{backgroundColor:"lightyellow"}),x=q(M,"span",["uu-selection-status-label","me-2"],"Selected: ",{color:"blue",flexShrink:"0"}),E=new Tp(M,{emptyText:"(none)",showOrder:t.showOrder,interactive:(t.statusInteractive??!0)&&!t.singleSelect,removable:(t.statusInteractive??!0)&&!t.singleSelect,onChange:k=>w(s,k)});E.root.classList.add("uu-selection-selected");const P=q(l,"div",["uu-selection-alert","alert","alert-danger","d-none"]);t.pickAndClose&&(t.singleSelect=!0),c.classList.toggle("d-none",!(t.showToolbar??!0)),M.classList.toggle("d-none",!(t.showStatus??!0)),Ar(_,!t.singleSelect),Ar(n.footer,!t.pickAndClose);function L(){M.firstChild||M.append(x,E.root),E.setStrings(s);for(const[k,b]of Object.entries(o)){const C=s.includes(k);b.classList.toggle("uu-is-selected",C),b.classList.toggle("btn-primary",C),b.classList.toggle("btn-outline-secondary",!C),b.setAttribute("aria-pressed",`${C}`)}P.textContent=a,P.classList.toggle("uu-has-error",a!==""),Ar(P,a!=="")}function w(k,b){var G;const C=(G=t.checker)==null?void 0:G.call(t,k,b);if(typeof C=="string")a=C,s=b;else if(a="",s=C||b,t.pickAndClose&&s.length>0)return r(s);L()}for(const k of e.map(b=>typeof b=="string"?{value:b}:b)){const b=q(g,"button",["uu-btn","uu-selection-item","btn","btn-outline-secondary","d-inline-flex","align-items-center","gap-1"],"",{minWidth:"100px"},{type:"button"});q(b,"span",["uu-selection-value"],k.value),k.comment&&(q(b,"span",["uu-selection-separator"],"",{border:"1px solid #cccccc",margin:"0 5px",width:"1px",height:"80%"}),q(b,"span",["uu-selection-comment"],k.comment)),o[k.value]=b,(F=t.styleModifier)==null||F.call(t,k.value,b),b.onclick=()=>w(s,t.singleSelect?[k.value]:s.includes(k.value)?s.filter(C=>C!==k.value):[...s,k.value])}if(m){const k=f.map(b=>{const C=q(m,"button",["uu-btn","uu-selection-sort-option","btn","btn-outline-secondary"],b.icon?Xn(b.icon):b.label);return C.title=b.label,C.setAttribute("aria-label",b.label),C.onclick=()=>{for(const G of k)G.classList.toggle("active",G===C),G.classList.toggle("uu-is-active",G===C);g.append(...Object.keys(o).sort(b.compare).map(G=>o[G]))},C});k[0].click()}d.oninput=()=>{const k=d.value.toLowerCase();for(const[b,C]of Object.entries(o))C.classList.toggle("d-none",!b.toLowerCase().includes(k))},y.onclick=()=>w(s,Object.keys(o)),p.onclick=()=>w(s,[]),n.buttons.OK.onclick=()=>r(s),n.buttons.Cancel.onclick=()=>r(),L();try{d.focus({preventScroll:!0})}catch{d.focus()}})}let aw=i=>[];async function xc(i,e,t){return Tn(i,void 0,{classes:[],style:{width:"50vw"},actions:["OK","Cancel"],softDismissable:!0},(n,r)=>{n.contentArea.classList.add("uu-prompt"),q(n.contentArea,"div",["uu-prompt-tip","text-muted","mb-1"],e);const s=q(n.contentArea,"input",["uu-prompt-input","form-control"],"",{},{value:t||""}),o=()=>r(s.value);s.addEventListener("keydown",async a=>{const l=a;l.key==="Enter"&&!l.shiftKey&&(l.preventDefault(),o())}),n.buttons.OK.onclick=()=>o(),n.buttons.Cancel.onclick=()=>r()})}kn("uu-input");Es("uu-input","autofillProvider",()=>aw);class lw{constructor(e,t,n){Xe(this,"totalItems");Xe(this,"pageSize");Xe(this,"onPageChange");Xe(this,"toolbar");Xe(this,"privBtn");Xe(this,"nextBtn");Xe(this,"lastBtn");Xe(this,"firstBtn");Xe(this,"pageText");Xe(this,"pageSizeCtrl");Xe(this,"currentPage");this.totalItems=e,this.pageSize=t,this.onPageChange=n,this.currentPage=0,this.toolbar=q(null,"div",["uu-pager","input-group","w-auto","flex-shrink-0"]);const r=["btn","btn-secondary"];this.firstBtn=q(this.toolbar,"button",["uu-btn","uu-pager-first",...r],"<<"),this.privBtn=q(this.toolbar,"button",["uu-btn","uu-pager-prev",...r],"<"),this.pageText=q(this.toolbar,"button",["uu-btn","uu-pager-status","btn","btn-secondary"],"1 / 1"),this.pageSizeCtrl=q(this.toolbar,"span",["uu-pager-size","btn","btn-secondary"],"[20]"),this.nextBtn=q(this.toolbar,"button",["uu-btn","uu-pager-next",...r],">"),this.lastBtn=q(this.toolbar,"button",["uu-btn","uu-pager-last",...r],">>"),this.firstBtn.onclick=()=>this.gotoPage(0),this.privBtn.onclick=()=>this.gotoPage(this.currentPage-1),this.nextBtn.onclick=()=>this.gotoPage(this.currentPage+1),this.lastBtn.onclick=()=>this.gotoPage(1/0),this.pageText.onclick=async()=>{const s=await xc("Go to Page","Enter page number",`${this.currentPage+1}`);s&&this.gotoPage(Number(s)-1)},this.pageSizeCtrl.onclick=async()=>{const s=await xc("Page Size","Enter number of items per page (enter 0 or negative number to disable paging)",`${this.pageSize}`);if(s){const o=parseInt(s);isNaN(o)||(this.setPageSize(o>0?o:1/0),this.gotoPage(0))}},this.updateUI()}setPageSize(e){this.pageSize=e}setTotalItems(e){this.totalItems=e}getPageRange(e){const t=this.pageSize===1/0?0:e*this.pageSize,n=Math.min(t+this.pageSize,this.totalItems);return{startIndex:t,endIndex:n}}updateUI(){const e=Math.max(1,Math.ceil(this.totalItems/this.pageSize));this.pageText.textContent=`${this.currentPage+1} / ${e}`,this.pageSizeCtrl.textContent=`📄 ${this.pageSize===1/0?"":this.pageSize}`,this.privBtn.disabled=this.currentPage<=0,this.firstBtn.disabled=this.currentPage<=0,this.nextBtn.disabled=this.currentPage>=e-1,this.lastBtn.disabled=this.currentPage>=e-1;for(const t of[this.firstBtn,this.privBtn,this.nextBtn,this.lastBtn])t.classList.toggle("uu-is-disabled",t.disabled)}gotoPage(e){const t=Math.max(1,Math.ceil(this.totalItems/this.pageSize));e<0&&(e=0),e>=t&&(e=t-1),this.currentPage=e,this.updateUI(),this.onPageChange(this.currentPage,this.pageSize)}refreshCurrentPage(){this.gotoPage(this.currentPage)}getElement(){return this.toolbar}}function cw(i,e,t={}){var P,L;const n=q(null,"div",["uu-suggestion-edit","position-relative"]),r=t.input||q(null,"input",["form-control"]);(P=t.input)!=null&&P.parentNode&&(t.input.parentNode.insertBefore(n,t.input),n.style.display="contents"),n.appendChild(r);const s=q(n,"div",["uu-suggestion-popup","list-group","position-fixed"],"",{zIndex:"1200",maxHeight:"260px",overflowY:"auto",boxShadow:"0 6px 18px rgba(0, 0, 0, 0.22)"},{id:`uu-suggestions-${crypto.randomUUID()}`,role:"listbox",hidden:!0}),a=["autocomplete","role","aria-autocomplete","aria-expanded","aria-controls","aria-activedescendant"].map(w=>[w,r.getAttribute(w)]);r.autocomplete="off",r.setAttribute("role","combobox"),r.setAttribute("aria-autocomplete","list"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls",s.id);const l=new AbortController,c={signal:l.signal};let u,d=[],f=0,m=!1;const _=t.separator||";",y=()=>{const w=r.selectionStart??r.value.length;if(t.getContext)return t.getContext(r.value,w);const F=w===0?-1:r.value.lastIndexOf(_,w-1),k=F<0?0:F+_.length,b=r.value.indexOf(_,w),C=b<0?r.value.length:b;return{start:k,end:C,text:r.value.slice(k,C).trim()}},p=()=>{s.hidden=!0,r.setAttribute("aria-expanded","false"),r.removeAttribute("aria-activedescendant")},g=(w,F)=>{const k=y();r.value=r.value.slice(0,k.start)+w+r.value.slice(k.end);const b=k.start+w.length;r.setSelectionRange(b,b),r.dispatchEvent(new Event("input",{bubbles:!0})),p(),r.dispatchEvent(new CustomEvent("suggestion-selected",{detail:{trigger:F}}))},M=()=>{if(s.hidden)return;const w=r.getBoundingClientRect(),F=r.ownerDocument.documentElement;s.style.left=`${Math.max(0,Math.min(w.left,F.clientWidth-w.width))}px`,s.style.width=`${Math.min(w.width,F.clientWidth)}px`;const k=Math.max(0,F.clientHeight-w.bottom),b=Math.max(0,w.top),C=Math.min(260,s.scrollHeight),G=k<C&&b>k;s.style.maxHeight=`${Math.min(260,G?b:k)}px`,s.style.top=`${G?w.top-Math.min(C,b):w.bottom}px`},x=()=>{var w;s.replaceChildren(),d.forEach((F,k)=>{const b=["uu-suggestion-option","list-group-item","list-group-item-action","py-1","px-2"];k===f&&b.push("active");const C=t.allowCreate&&!i.includes(F)?`Add "${F}"`:F;q(s,"div",b,C,{cursor:"default"},{id:`${s.id}-${k}`,role:"option",ariaSelected:`${k===f}`}).addEventListener("mousedown",X=>{X.preventDefault(),g(F,"mouse")})}),s.hidden=d.length===0,r.setAttribute("aria-expanded",`${d.length>0}`),s.hidden?r.removeAttribute("aria-activedescendant"):r.setAttribute("aria-activedescendant",`${s.id}-${f}`),M(),(w=s.querySelector(".active"))==null||w.scrollIntoView({block:"nearest"})},E=()=>{if(u!==void 0&&clearTimeout(u),m)return p();const w=y();if(!w.text){d=[],p();return}let F=i;if(t.excludeSelected!==!1){const k=new Set(r.value.split(_).map(b=>b.trim()).filter(Boolean));k.delete(w.text),F=i.filter(b=>!k.has(b))}d=e(w.text,F),t.allowCreate&&!i.includes(w.text)&&d.push(w.text),d=[...new Set(d)],f=0,x()};return r.addEventListener("input",E,c),r.addEventListener("focus",E,c),r.addEventListener("click",E,c),r.addEventListener("blur",()=>{u=setTimeout(p)},c),r.addEventListener("compositionstart",()=>{m=!0,p()},c),r.addEventListener("compositionend",()=>{m=!1,E()},c),r.addEventListener("keyup",w=>{["ArrowLeft","ArrowRight","Home","End"].includes(w.key)&&E()},c),r.addEventListener("keydown",w=>{if(!(m||w.isComposing||w.keyCode===229||s.hidden||d.length===0))if(w.key==="ArrowDown"||w.key==="ArrowUp"){w.preventDefault(),w.stopPropagation();const F=w.key==="ArrowDown"?1:-1;f=(f+F+d.length)%d.length,x()}else w.key==="Tab"||w.key==="Enter"?(w.preventDefault(),w.stopPropagation(),g(d[f],w.key)):w.key==="Escape"&&(w.preventDefault(),w.stopPropagation(),p())},c),r.ownerDocument.addEventListener("scroll",M,{...c,capture:!0}),(L=r.ownerDocument.defaultView)==null||L.addEventListener("resize",M,c),{element:n,input:r,dispose:()=>{l.abort(),u!==void 0&&clearTimeout(u),s.remove();for(const[w,F]of a)F===null?r.removeAttribute(w):r.setAttribute(w,F)}}}kn("uu-suggestion-edit");function uw(i){return i instanceof Array?i:[i]}function hw(i){if(typeof i=="string")return i;if(typeof i=="number"||typeof i=="boolean"||typeof i=="bigint"||typeof i=="symbol")return String(i);if(typeof i=="function")return i.name?`[Function ${i.name}]`:"[Function]";try{return br(i)}catch{return"[Unprintable value]"}}function dw(i){return uw(i).filter(e=>e!=null).map(hw).filter(e=>e!=="")}function cf(i,e){const t={};for(const n of i)for(const r of e.getValues(n))t[r]=(t[r]||0)+1;return t}function fw(i){return Object.keys(i).sort((e,t)=>(i[t]||0)-(i[e]||0)||e.localeCompare(t))}function pw(){const i="uu-pf-styles",e=document.getElementById(i);if(e){oi(e,"uu-propfilter","style",`#${i}`,"property-filter-styles");return}const t=q(document.head,"style",[],"",{},{id:i});t.textContent=`
        .uu-pf {
            margin-top: 5px;
            padding: 5px;
            border: 1px solid #CCCCCC;
        }
        .uu-pf-row {
            gap: 4px;
        }
        .uu-pf-name {
            min-width: 110px;
            font-weight: 600;
            color: #555;
            padding-top: 5px;
            cursor: pointer;
            align-self: stretch;
        }
        .uu-pf-value {
            border: 1px solid #CCCCCC;
            border-top-left-radius: 4px;
            border-bottom-right-radius: 4px;
            padding: 4px 8px;
            cursor: pointer;
            display: inline-block;
            background-color: #fff;
        }
        .uu-pf-value:hover {
            background-color: lightyellow;
        }
        .uu-pf-value.uu-is-selected {
            background-color: #CCFFCC;
        }
        .uu-pf-dialog {
            max-width: 80vw;
            max-height: 65vh;
            overflow: auto;
        }
    `,oi(t,"uu-propfilter","style",`#${i}`,"property-filter-styles")}function mw(i,e=[]){const t={properties:[...e],filters:{}};if(!i)return t;try{const n=vp(i,"uu-propfilter");if(!n)return t;const r=JSON.parse(n),s=r.filters||{};return{properties:r.properties||Object.keys(s).filter(a=>{var l;return((l=s[a])==null?void 0:l.length)>0}),filters:s,valueSorts:r.valueSorts||{}}}catch{return t}}class gw{constructor(e,t,n,r={}){Xe(this,"stateKey");Xe(this,"root");Xe(this,"items");Xe(this,"availablePropertyNames");Xe(this,"state");Xe(this,"maxInlineValues");Xe(this,"onChange");Xe(this,"valueGetters");Xe(this,"flattenNestedObjects");this.stateKey=n,pw(),this.items=t,this.flattenNestedObjects=r.flattenNestedObjects??!1,this.valueGetters=r.valueGetters||{},this.availablePropertyNames=[...new Set([...wa(t,this.flattenNestedObjects),...Object.keys(this.valueGetters).filter(s=>typeof this.valueGetters[s]=="function")])],this.state=mw(n,r.initialProperties),this.maxInlineValues=r.maxInlineValues??20,this.onChange=r.onChange,this.root=q(e,"div",["uu-pf"]),this.cleanupState(),this.render()}reset(){this.state.filters={},this.saveState(),this.render()}setItems(e){this.items=e;const t=wa(e,this.flattenNestedObjects);this.availablePropertyNames=[...new Set([...this.availablePropertyNames,...t])],this.render()}getFilteredItems(e=this.items){return this.applyFiltersExcept(e)}getSummary(){return this.state.properties.map(e=>[e,this.getSelectedValues(e)]).filter(([,e])=>e.length>0).map(([e,t])=>`${e}: ${t.join("+")}`)}getState(){return this.state}normalizeProperty(e){const t=this.valueGetters[e];return{name:e,getValues:n=>dw(t?t(n):Wc(n,e,this.flattenNestedObjects))}}cleanupState(){var t;const e=new Set(this.availablePropertyNames);this.state.properties=this.state.properties.filter(n=>e.has(n));for(const n of Object.keys(this.state.filters))e.has(n)||delete this.state.filters[n];for(const n of Object.keys(this.state.valueSorts||{}))e.has(n)||(t=this.state.valueSorts)==null||delete t[n]}saveState(){this.stateKey&&xp(this.stateKey,JSON.stringify(this.state),"uu-propfilter")}getSelectedValues(e){return this.state.filters[e]||[]}propertyMatches(e,t,n){if(n.length===0)return!0;const r=t.getValues(e);return n.some(s=>r.includes(s))}applyFiltersExcept(e,t){return e.filter(n=>this.state.properties.map(r=>this.normalizeProperty(r)).every(r=>r.name===t?!0:this.propertyMatches(n,r,this.getSelectedValues(r.name))))}allPropertyValues(e){return fw(cf(this.items,e))}sortPropertyValues(e,t,n="count"){return[...e].sort((r,s)=>n==="value-asc"?r.localeCompare(s):n==="value-desc"?s.localeCompare(r):(t[s]||0)-(t[r]||0)||r.localeCompare(s))}async emitChange(){var e;this.saveState(),await((e=this.onChange)==null?void 0:e.call(this,this))}async selectProperties(){const e={},t=this.availablePropertyNames.map(s=>(e[s]=this.allPropertyValues(this.normalizeProperty(s)).length,{value:s,comment:`${e[s]}`})),n=await Rp("Select Filter Properties",t,{initialSelection:this.state.properties,showOrder:!0,sortOptions:[{label:"Sort by Count",icon:"fa-sort-amount-down",compare:(s,o)=>e[o]-e[s]||s.localeCompare(o)},{label:"Sort by Prop Name (Asc)",icon:"fa-sort-alpha-down",compare:(s,o)=>s.localeCompare(o)},{label:"Sort by Prop Name (Desc)",icon:"fa-sort-alpha-up",compare:(s,o)=>o.localeCompare(s)}]});if(n===void 0)return;const r=new Set(n);for(const s of Object.keys(this.state.filters))r.has(s)||delete this.state.filters[s];this.state.properties=n,this.render(),await this.emitChange()}clearProperty(e){this.state.filters[e]=[]}toggleValue(e,t,n){var o;const r=(o=this.state.filters)[e]||(o[e]=[]);if(!n){this.state.filters[e]=r.length===1&&r[0]===t?[]:[t];return}const s=r.indexOf(t);s>=0?r.splice(s,1):r.push(t)}renderValues(e,t,n,r,s=(l=>(l=this.state.valueSorts)==null?void 0:l[t.name])()??"count",o,a=!1){e.replaceChildren();const c=this.getSelectedValues(t.name),u=this.applyFiltersExcept(this.items,t.name),d=cf(u,t),m=this.sortPropertyValues(n,d,s).filter(g=>(d[g]||0)>0||c.includes(g)),_=r?m.slice(0,r):m,y=this.sortPropertyValues([..._,...c.filter(g=>!_.includes(g))],d,s),p=q(e,"span",["uu-pf-value","me-1","mb-1"],`All (${u.length})`);p.classList.toggle("uu-is-selected",c.length===0),p.onclick=async()=>{this.clearProperty(t.name),this.render(),o==null||o(),await this.emitChange()};for(const g of y){const M=q(e,"span",["uu-pf-value","me-1","mb-1"],`${g} (${d[g]||0})`);M.title=a?"Click to add or remove this value":"Click to select one value; Ctrl+click to toggle multiple values",M.classList.toggle("uu-is-selected",c.includes(g)),M.onclick=async x=>{this.toggleValue(t.name,g,a||x.ctrlKey),this.render(),o==null||o(),await this.emitChange()}}if(r!==void 0){const g=q(e,"span",["uu-pf-value","uu-pf-more","me-1","mb-1"],"...");g.onclick=()=>this.showAllValuesDialog(t,n)}}showAllValuesDialog(e,t){const n=q(null,"div",["uu-pf-dialog"]),r=q(n,"div",["uu-pf-toolbar","btn-group","mb-2"]),s=q(n,"div",["uu-pf-dialog-values"]),o=q(r,"button",["uu-btn","uu-pf-sort-count","btn","btn-sm","btn-outline-secondary"],"Sort by Count"),a=q(r,"button",["uu-btn","uu-pf-sort-asc","btn","btn-sm","btn-outline-secondary"],"Sort by Value (Asc)"),l=q(r,"button",["uu-btn","uu-pf-sort-desc","btn","btn-sm","btn-outline-secondary"],"Sort by Value (Desc)"),c=()=>{var f;const d=((f=this.state.valueSorts)==null?void 0:f[e.name])??"count";o.classList.toggle("active",d==="count"),a.classList.toggle("active",d==="value-asc"),l.classList.toggle("active",d==="value-desc"),o.classList.toggle("uu-is-active",d==="count"),a.classList.toggle("uu-is-active",d==="value-asc"),l.classList.toggle("uu-is-active",d==="value-desc"),this.renderValues(s,e,t,void 0,d,c,!0)},u=d=>{var f;(f=this.state).valueSorts||(f.valueSorts={}),this.state.valueSorts[e.name]=d,this.saveState(),this.render(),c()};o.onclick=()=>u("count"),a.onclick=()=>u("value-asc"),l.onclick=()=>u("value-desc"),c(),Tn(`Filter ${e.name}`,n,{actions:["Close"]})}render(){if(this.root.replaceChildren(),this.cleanupState(),this.state.properties.length===0){this.root.classList.add("uu-is-empty");const e=q(this.root,"button",["uu-btn","uu-pf-select","btn","btn-outline-secondary"],"Select Filter Properties");e.onclick=()=>this.selectProperties();return}this.root.classList.remove("uu-is-empty");for(const[e,t]of this.state.properties.entries()){const n=this.normalizeProperty(t),r=q(this.root,"div",["uu-pf-row","d-flex","align-items-start"]);e<this.state.properties.length-1&&r.classList.add("mb-1");const s=q(r,"div",["uu-pf-name","me-2"],n.name);s.title="Select and reorder filter properties",s.onclick=()=>this.selectProperties();const o=q(r,"div",["uu-pf-values","d-flex","flex-wrap"]);this.renderValues(o,n,this.allPropertyValues(n),this.maxInlineValues)}}}kn("uu-propfilter");const js=new WeakMap;let uf=!1;function _w(){if(uf)return;uf=!0;let i;document.addEventListener("mousemove",e=>{i={x:e.clientX,y:e.clientY}}),document.addEventListener("keydown",e=>{var o;if(e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.key.toLowerCase()!=="f"||!i)return;const t=e.target;if(t instanceof HTMLElement&&(t.isContentEditable||t.closest('input, textarea, select, [role="textbox"]')))return;const n=(o=document.elementFromPoint(i.x,i.y))==null?void 0:o.closest(".uu-va-selectable, .uu-va, .uu-dropdown"),r=n&&js.get(n);if(!r)return;e.preventDefault();const s=r(i);s&&js.set(s,r)})}function vw(){const i="uu-va-selection-styles";let e=document.getElementById(i);e||(e=q(document.head,"style",[],`
            .uu-va-selectable { position: relative; }
            .uu-va-tiles > .uu-va-selectable:hover {
                box-shadow: inset 0 0 0 9999px var(--bs-table-hover-bg, rgba(var(--bs-emphasis-color-rgb, 0, 0, 0), 0.075));
            }
            .uu-va-selection-cell { position: relative; padding-left: 3.5rem !important; }
            .uu-va-table .uu-va-selectable.uu-is-selected { outline: none; }
            .uu-va-table .uu-va-selectable.uu-is-selected::after {
                content: '';
                position: absolute;
                inset: 0;
                border: 2px solid var(--bs-primary, #0d6efd);
                box-sizing: border-box;
                pointer-events: none;
                z-index: 2;
            }
            .uu-va-select-checkbox {
                position: absolute;
                top: .5rem;
                left: .4rem;
                width: 1rem;
                height: 1rem;
                margin: 0;
                z-index: 1;
                opacity: 0;
                cursor: pointer;
            }
            .uu-va-item-menu {
                position: absolute;
                top: .25rem;
                left: 1.6rem;
                width: 1.5rem;
                height: 1.5rem;
                padding: 0;
                border: 0;
                border-radius: .2rem;
                background: transparent;
                color: inherit;
                line-height: 1;
                z-index: 1;
                opacity: 0;
                cursor: pointer;
            }
            .uu-va-item-menu:hover,
            .uu-va-item-menu:focus-visible {
                background: var(--bs-primary, #0d6efd);
                color: #fff;
                box-shadow: 0 0 0 2px rgba(var(--bs-primary-rgb, 13, 110, 253), .3);
            }
            .uu-va-selection-cell > .uu-va-select-checkbox,
            .uu-va-selection-cell > .uu-va-item-menu {
                top: 50%;
                transform: translateY(-50%);
            }
            .uu-va-selectable:hover > .uu-va-select-checkbox,
            .uu-va-selectable:hover > .uu-va-selection-cell > .uu-va-select-checkbox,
            .uu-va-selectable:hover > .uu-va-item-menu,
            .uu-va-selectable:hover > .uu-va-selection-cell > .uu-va-item-menu,
            .uu-va-item-menu:focus-visible,
            .uu-va-select-checkbox:checked,
            .uu-va-select-checkbox:focus-visible { opacity: 1; }
        `,{},{id:i})),oi(e,"uu-visualize-array","style",`#${i}`,"array-selection-styles")}function Cp(i,e={}){var H;if(i.length===0)return q(null,"div",["uu-va","uu-va-empty","uu-is-empty","alert","alert-info","mb-0"],"Data is empty.");vw();const t=B=>B==="asc"?"⬆️":"⬇️",n=e.renderStyles||["table","tile","wall"],r=e.rawIndexProp??"#",s=e.actionProp??"(Actions)",o=new Set,a=new Map;let l;function c(B,U){const z=$l(B,U),K=xe=>{l!=null&&l.menu.isConnected&&l.toggle!==z&&l.toggle();const ge=z(xe);return l=ge?{menu:ge,toggle:z}:void 0,ge&&(B.focus({preventScroll:!0}),js.set(ge,K)),ge};return B.onclick=xe=>{xe.stopPropagation(),K()},K}const u=TE(e.stateKey||null,{sortBy:e.sortBy||[],sortHistory:[],randomSort:!1,filter:e.filter||"",pageSize:e.pageSize,currentPage:0,propertyFilterExpanded:(((H=e.initialFilterProps)==null?void 0:H.length)??0)>0,renderStyle:n[0],tableProps:void 0,tileProps:void 0,wallProps:void 0},()=>{});function d(B,U,z){return U===r?z+1:U===s?`action #${z+1}`:Wc(B,U,e.flattenNestedObjects)}function f(){return u.renderStyle==="table"?e.tableRenderOption:u.renderStyle==="tile"?e.tileRenderOption:e.wallRenderOption}function m(B,U){const z=typeof e.itemActions=="function"?e.itemActions(B,U):e.itemActions||{};return{...e.noDefaultActions?{}:{raw:()=>vc(`Raw data (index: ${U})`,B)},...z}}async function _(B,U){try{await U()}catch(z){console.error(`item action "${B}" failed`,z);const K=z instanceof Error?z.message:String(z),xe=q(null,"pre",["text-danger","overflow-auto"],K);Tn(`Error executing action "${B}"`,xe)}}function y(B,U){const z=m(B,U),K=q(null,"div",["uu-va-actions","d-flex","gap-2"]);for(const[xe,ge]of Object.entries(z)){const _e=q(K,"a",["uu-va-action","me-2"],xe);_e.style.cursor="pointer",_e.onclick=async me=>{me.stopPropagation(),await _(xe,()=>ge(B,U))}}return K}const p=(B,U,z)=>{const K=d(B,U,z);return typeof K=="object"&&K!==null?br(K):U===s?y(B,z):`${K}`};function g(B,U,z){var He,mt,Mt,ft,wt,Vt,ln,rn,Xt,cn,un,R,Z;const K=f(),xe=[(mt=(He=K==null?void 0:K.propOptions)==null?void 0:He[U])==null?void 0:mt.formatter,K==null?void 0:K.propFormatter,(wt=(ft=(Mt=e.renderOption)==null?void 0:Mt.propOptions)==null?void 0:ft[U])==null?void 0:wt.formatter,(Vt=e.renderOption)==null?void 0:Vt.propFormatter,p];let ge;for(const ee of xe)if(ee&&(ge=ee(B,U,z),ge!==void 0))break;typeof ge=="string"&&(ge=lf(ge,e.stringFoldThreshold??120));const _e=ge;_e.classList.add("uu-va-value"),u.renderStyle==="table"?_e.classList.add("uu-va-table-value"):u.renderStyle==="tile"?_e.classList.add("uu-va-tile-value"):_e.classList.add("uu-va-wall-value");const me=[()=>{var ee,ie;return(ie=(ee=K==null?void 0:K.propOptions)==null?void 0:ee[U])==null?void 0:ie.style},K==null?void 0:K.propStyle,()=>{var ee,ie,te;return(te=(ie=(ee=e.renderOption)==null?void 0:ee.propOptions)==null?void 0:ie[U])==null?void 0:te.style},(ln=e.renderOption)==null?void 0:ln.propStyle],we={};for(const ee of me){if(!ee)continue;const ie=ee(B,U,z);if(ie!==void 0){Object.assign(we,ie);break}}Object.assign(_e.style,we);const ze=[(Xt=(rn=K==null?void 0:K.propOptions)==null?void 0:rn[U])==null?void 0:Xt.onClick,K==null?void 0:K.onPropClick,(R=(un=(cn=e.renderOption)==null?void 0:cn.propOptions)==null?void 0:un[U])==null?void 0:R.onClick,(Z=e.renderOption)==null?void 0:Z.onPropClick].filter(ee=>!!ee);return ze.length>0&&(_e.onclick=ee=>{var ie;if(ee.stopPropagation(),!((ie=window.getSelection())!=null&&ie.toString()))for(const te of ze){if(!te)continue;if(te(B,U,z)!==!1)break}},_e.style.cursor="pointer"),_e}function M(B){if(i.length<2)return!1;const U=br(d(i[0],B,0));return i.some((z,K)=>br(d(z,B,K))!==U)}function x(){var _e;const B=wa(i,e.flattenNestedObjects),U=((_e=e.renderOption)==null?void 0:_e.props)??[],z=[r,...U,...B.filter(me=>!U.includes(me)),s].filter(me=>!!me);let K=B;(e.hideUniformProps??!0)&&i.length>1&&(K=B.filter(M));const ge=[r,...U,...K.filter(me=>!U.includes(me)),s].filter(me=>!!me);return{allPropsWithRaw:z,meaningfulPropsWithRaw:ge}}let{allPropsWithRaw:E,meaningfulPropsWithRaw:P}=x();function L(){var K;const B=u.renderStyle==="table"?u.tableProps:u.renderStyle==="tile"?u.tileProps:u.wallProps;if(B)return B;const U=f(),z=(U==null?void 0:U.props)||((K=e.renderOption)==null?void 0:K.props)||P;return s&&!z.includes(s)?[...z,s]:z}function w(B,U){var xe;const z=f(),K=[z==null?void 0:z.itemFormatter,(xe=e.renderOption)==null?void 0:xe.itemFormatter].filter(ge=>!!ge);for(const ge of K){const _e=ge(B,U,L());if(_e)return _e}}function F(B,U){var ge;const z=f(),K=[z==null?void 0:z.itemStyle,(ge=e.renderOption)==null?void 0:ge.itemStyle].filter(_e=>!!_e);let xe;for(const _e of K)if(xe=_e(B,U),xe)break;return xe}function k(){return[...o].map(B=>i[B]).filter(B=>B!==void 0)}function b(B,U){const z=o.has(U);B.setAttribute("aria-selected",`${z}`),B.classList.toggle("uu-is-selected",z),B.classList.toggle("table-primary",u.renderStyle==="table"&&z);const K=B.querySelector(".uu-va-select-checkbox");K&&(K.checked=z),u.renderStyle!=="table"&&(z?(B.dataset.uuUnselectedOutline===void 0&&(B.dataset.uuUnselectedOutline=B.style.outline,B.dataset.uuUnselectedOutlineOffset=B.style.outlineOffset),B.style.outline="3px solid var(--bs-primary, #0d6efd)",B.style.outlineOffset="-3px"):B.dataset.uuUnselectedOutline!==void 0&&(B.style.outline=B.dataset.uuUnselectedOutline,B.style.outlineOffset=B.dataset.uuUnselectedOutlineOffset||"",delete B.dataset.uuUnselectedOutline,delete B.dataset.uuUnselectedOutlineOffset))}function C(){for(const[B,U]of a)b(U,B)}function G(B,U,z){var ze;const K=f(),xe=[K==null?void 0:K.onItemClick,(ze=e.renderOption)==null?void 0:ze.onItemClick].filter(He=>!!He);z.classList.add("uu-va-selectable");let ge=z;z instanceof HTMLTableRowElement&&(ge=z.cells[0]||z.insertCell(),ge.classList.add("uu-va-selection-cell"));const _e=q(null,"input",["uu-va-select-checkbox"],"",{},{type:"checkbox"});_e.setAttribute("aria-label",`Select item ${U+1}`),ge.prepend(_e),_e.onclick=He=>He.stopPropagation(),_e.onchange=()=>{_e.checked?o.add(U):o.delete(U),C()};const me=q(null,"button",["uu-va-item-menu"],Xn("fa-ellipsis-v"),{},{type:"button",title:"Item actions"});me.setAttribute("aria-label",`Actions for item ${U+1}`),me.setAttribute("aria-haspopup","menu"),_e.after(me);const we=c(me,()=>(o.has(U)||(o.clear(),o.add(U),C()),ue(!0)));js.set(z,we),a.set(U,z),b(z,U),z.addEventListener("click",async He=>{var Mt,ft;He.stopPropagation();const mt=He.target;if(!(mt instanceof Element&&mt.closest("a, button, input, select, textarea, label"))&&!((ft=(Mt=globalThis.getSelection)==null?void 0:Mt.call(globalThis))!=null&&ft.toString())){if(He.ctrlKey)o.has(U)?o.delete(U):o.add(U);else{const wt=o.size===1&&o.has(U);o.clear(),wt||o.add(U)}C();for(const wt of xe)if(await wt(B,U)!==!1)break}})}function X(){const B=[...o].map(ge=>({item:i[ge],index:ge})).filter(ge=>ge.item!==void 0);if(B.length<2)return Tn("Compare Selected Items","Select at least two items first.",{actions:["Close"]});const U=B.map(({item:ge,index:_e})=>({name:`Item ${_e+1}`,obj:ge})),z=LE(U),K=z.map(ge=>Object.fromEntries([["prop",ge.prop],["allSame",ge.allSame],...ge.values.map(({name:_e,value:me})=>[_e,me])])),xe=q(null,"div",["uu-va-compare"]);return xe.appendChild(Cp(K,{stateKey:"uu-comparison-result-table",initialFilterProps:["allSame"],renderStyles:["table"],rawIndexProp:"",actionProp:"",hideUniformProps:!1,renderOption:{props:["prop","allSame",...U.map(({name:ge})=>ge)]},tableRenderOption:{itemFormatter:(ge,_e,me)=>{const we=q(null,"tr",["uu-va-table-row","uu-va-compare-row"]);for(const ze of me){const He=z[_e].values.find(ft=>ft.name===ze),mt=q(we,"td",["uu-va-table-cell",He?"uu-va-compare-value":ze==="prop"?"uu-va-compare-name":"uu-va-compare-all-same"]);if(He&&!z[_e].allSame){const ft=`hsl(${He.valueIndex*137.508%360}, 70%, 93%)`;mt.style.backgroundColor=ft,mt.style.setProperty("--bs-table-bg",ft)}const Mt=lf(String(ge[ze]),e.stringFoldThreshold??120);Mt.classList.add("uu-va-value","uu-va-table-value"),mt.appendChild(Mt)}return we}}})),Tn("Compare Selected Items",xe,{actions:["Close"],style:{minWidth:"70vw",maxWidth:"90vw",maxHeight:"80vh"}})}function N(B,U){const z=q(null,"table",["uu-va-table","table","table-bordered","table-hover","mb-0"]),K=q(z,"tbody",["uu-va-table-body"]),xe=u.sortBy||[],ge=q(z,"thead",["uu-va-table-head","bg-light"]),_e=q(ge,"tr",["uu-va-table-head-row"]);for(const me of L()){const we=q(_e,"th",["uu-va-table-head-cell"]);q(we,"span",["uu-va-sort-label"],me);const ze=xe.findIndex(He=>He.prop===me);if(ze>=0){const He=xe[ze];q(we,"span",["uu-va-sort-order"],t(He.order)),xe.length>1&&q(we,"span",["uu-va-sort-order"],`${ze+1}`,{verticalAlign:"super",fontSize:"0.8em"})}we.style.cursor="pointer",we.style.userSelect="none",we.onclick=()=>{var mt;const He=(mt=u.sortBy)==null?void 0:mt.find(Mt=>Mt.prop===me);He?He.order==="asc"?u.sortBy=[{prop:me,order:"desc"}]:He.order==="desc"&&(u.sortBy=[]):u.sortBy=[{prop:me,order:"asc"}],Je(),he.gotoPage(0)}}for(let me=B;me<U;me++){let we=w(le[me].item,le[me].index);if(!we){we=q(null,"tr",["uu-va-table-row"],"",F(le[me].item,le[me].index));for(const[ze,He]of L().entries()){const mt=q(we,"td",["uu-va-table-cell"]),Mt=g(le[me].item,He,le[me].index);mt.appendChild(Mt)}we.classList.add("uu-va-table-row")}G(le[me].item,le[me].index,we),K.appendChild(we)}return z}function W(B,U){var K,xe,ge;const z=q(null,"div",["uu-va-tiles"],"",{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fill, minmax(18rem, 1fr))",...(K=e.tileRenderOption)==null?void 0:K.containerStyle});for(let _e=B;_e<U;_e++){const me=le[_e].item,we=le[_e].index;let ze=w(le[_e].item,le[_e].index);if(!ze){ze=q(null,"div",["uu-va-tile","card","p-1"],"");const mt=(xe=e.tileRenderOption)!=null&&xe.header?e.tileRenderOption.header(me):$E("gray");mt&&(mt.classList.add("uu-va-tile-header"),ze.appendChild(mt));for(const[Mt,ft]of L().entries()){if(!d(me,ft,we))continue;const wt=q(ze,"div",["uu-va-tile-row"]);!((ge=e.tileRenderOption)!=null&&ge.hidePropName)&&ft!==s&&q(wt,"span",["uu-va-tile-name"],`${ft}: `,{opacity:"0.35"}),ze.classList.add("uu-va-tile"),q(wt,"span",["uu-va-tile-value"],g(me,ft,we))}}const He=F(me,we);Object.assign(ze.style,He||{}),z.appendChild(ze),G(le[_e].item,le[_e].index,ze)}return z}function V(B,U){const z=e.wallRenderOption,K=(z==null?void 0:z.imageWidth)||"200px",xe=(z==null?void 0:z.rowGap)||"6px",ge=q(null,"div",["uu-va-wall"],"",{columnWidth:K,columnGap:xe});for(let _e=B;_e<U;_e++){const me=le[_e].item,we=le[_e].index,ze=(z==null?void 0:z.imageUrl(me,we))??"",He=q(ge,"div",["uu-va-wall-item"],"",{position:"relative",overflow:"hidden",lineHeight:"0",marginBottom:xe});Object.assign(He.style,F(me,we)||{});const mt=q(He,"img",["uu-va-wall-image"],"",{width:"100%",height:"auto",display:"block"});mt.src=ze,mt.loading="lazy";const Mt=q(He,"div",["uu-va-wall-overlay"],"",{position:"absolute",bottom:"0",left:"0",right:"0",background:"rgba(0,0,0,0.65)",color:"#fff",padding:"4px 6px",fontSize:"0.75em",lineHeight:"1.4",opacity:"0",transition:"opacity 0.2s",overflowY:"auto",maxHeight:"60%"});for(const ft of L()){const wt=d(me,ft,we);if(wt==null)continue;const Vt=q(Mt,"div",["uu-va-wall-row"]);q(Vt,"span",["uu-va-wall-name"],`${ft}: `,{fontWeight:"bold",opacity:"0.75"}),q(Vt,"span",["uu-va-wall-value"],g(me,ft,we))}He.addEventListener("mouseenter",()=>{Mt.style.opacity="1"}),He.addEventListener("mouseleave",()=>{Mt.style.opacity="0"}),G(me,we,He)}return ge}function ne(){return u.renderStyle==="table"?N:u.renderStyle==="tile"?W:V}const I=i.map((B,U)=>({item:B,index:U}));let re=I,le=I;const he=new lw(le.length,u.pageSize&&u.pageSize>0?u.pageSize:1/0,(B,U)=>{u.currentPage=B,u.pageSize=U===1/0?0:U,ce(B)}),Se=he.getElement(),Ce=q(null,"div",["uu-va","border","p-2"]),J=q(Ce,"div",["uu-va-toolbar","d-flex","gap-1","mb-2"]),de=B=>n.indexOf(B),ae=B=>n[B],We=n.map(B=>B==="table"?Xn("fa-table"):B==="tile"?Xn("fa-grip-horizontal"):B==="wall"?Xn("fa-image"):document.createElement("span")),Ue=jE(We,de(u.renderStyle),B=>{const U=ae(B);u.renderStyle!==U&&(u.renderStyle=U,he.refreshCurrentPage())});Ue.classList.add("uu-va-view","flex-shrink-0"),J.appendChild(Ue);const Ae=q(J,"div",["uu-va-props","input-group","w-auto","flex-shrink-0"]),tt=q(Ae,"button",["uu-btn","uu-va-props-btn","btn","btn-outline-secondary"],Xn("fa-eye")),ke=q(J,"div",["uu-va-sort","input-group","w-auto","flex-shrink-0"]),Q=q(ke,"button",["uu-btn","uu-va-sort-btn","btn","btn-outline-secondary"],Xn("fa-list-ol"),{},{title:"Sort settings",ariaLabel:"Sort settings",ariaHasPopup:"dialog"}),At=q(ke,"button",["uu-btn","uu-va-sort-hint","input-group-text"],"",{},{type:"button",title:"Sort history",ariaLabel:"Sort history",ariaHasPopup:"menu"}),Fe=q(J,"div",["uu-va-filter-group","input-group","flex-grow-1"]),Ze=q(Fe,"input",["uu-va-filter","form-control"],""),$e=q(Fe,"span",["uu-va-filter-toggle","input-group-text"],Xn("fa-filter")),dt=q(Fe,"span",["uu-va-count","input-group-text"],"20 / 100"),nt=q(J,"div",["uu-va-pager"]),it=q(J,"button",["uu-btn","uu-va-load-more","btn","btn-outline-secondary"],Xn("fa-plus")),Rt=q(J,"button",["uu-btn","uu-va-options","btn","btn-outline-secondary"],Xn("fa-bars")),D=q(Ce,"div",["uu-va-pf","mb-1"],"",{display:u.propertyFilterExpanded?"":"none"});D.classList.toggle("uu-is-active",u.propertyFilterExpanded);const T=q(Ce,"div",["uu-va-data"]),se=new gw(D,I.map(B=>B.item),e.stateKey?`${e.stateKey}:property-filter`:"",{initialProperties:e.initialFilterProps,flattenNestedObjects:e.flattenNestedObjects,onChange:()=>{Ke(),Je(),he.gotoPage(0)}});J.replaceChild(Se,nt),Se.classList.add("uu-va-pager"),Ze.value=u.filter||"";function ce(B){const{startIndex:U,endIndex:z}=he.getPageRange(B);a.clear(),Ce.classList.toggle("uu-va-view-table",u.renderStyle==="table"),Ce.classList.toggle("uu-va-view-tiles",u.renderStyle==="tile"),Ce.classList.toggle("uu-va-view-wall",u.renderStyle==="wall"),T.replaceChildren(),T.appendChild(ne()(U,z))}function ve(B=0){pe(u.filter||""),Ke(),Je(),he.gotoPage(B)}function pe(B){let U=!1;if(B=B.trim(),B==="")re=I;else if(/[><]|===?|!==?|&&|\|\||\.\w+\(/.test(B)){const K=`with (item) { return (${B}) }`;try{const xe=new Function("item",K);re=I.filter(ge=>{try{return xe(ge.item)}catch{return!1}})}catch(xe){console.error("invalid filter code",xe),U=!0,re=[]}}else{re=I;const K=(xe,ge)=>{const _e=e.itemFilter?e.itemFilter(xe,ge):void 0;return _e!==void 0?_e:SE(xe,ge,!1)!==null};for(const xe of B.split(" "))re=re.filter(ge=>K(ge.item,xe))}se.setItems(re.map(z=>z.item)),Ze.style.backgroundColor=U?"#ffcccc":re.length<i.length?"#ccffcc":"",Ze.classList.toggle("uu-has-error",U),Ce.classList.toggle("uu-has-filter",B!=="")}function Ke(){const B=new Set(se.getFilteredItems(re.map(U=>U.item)));le=re.filter(U=>B.has(U.item)),be(),he.setTotalItems(le.length),$e.classList.toggle("text-success",se.getSummary().length>0)}const je=new Intl.Collator("zh-Hans-CN",{sensitivity:"base"});function be(){dt.replaceChildren(),q(dt,"span",["uu-va-count-value"],`${le.length} / ${i.length}`)}function Ee(B,U,z){var xe;const K=(xe=e.getSortingValue)==null?void 0:xe.call(e,B,U,z);return K===void 0?d(B,U,z):K}function Je(){var U;const B=u.sortBy||[];At.textContent=u.randomSort?"Random":`${B.map(z=>`${z.prop} ${t(z.order)}`).join(", ")}`,At.disabled=(((U=u.sortHistory)==null?void 0:U.length)||0)===0,u.randomSort?AE(le):B.length>0?le.sort((z,K)=>{for(const xe of B){const ge=Ee(z.item,xe.prop,z.index),_e=Ee(K.item,xe.prop,K.index);if(ge===_e)continue;let me=0;if(ge===void 0)me=-1;else if(_e===void 0)me=1;else if(ge===null)me=-1;else if(_e===null)me=1;else if(typeof ge=="number"&&typeof _e=="number")me=ge-_e;else{const we=typeof ge=="object"?br(ge):String(ge),ze=typeof _e=="object"?br(_e):String(_e);me=je.compare(we,ze)}if(me!==0)return me=xe.order==="asc"?me:-me,me}return 0}):le.sort((z,K)=>z.index-K.index)}function ye(){const B=e.showPropSelector??!0,U=e.showSortButton??!0,z=e.showFilter??!0,K=n.length>1;Hi(Ue,K),Hi(Ae,B),Hi(Q,U),Hi(At,U),Hi(Ze,z),Hi($e,z),Hi(dt,z),Hi(nt,!!u.pageSize),J.lastElementChild&&J.lastElementChild.classList.remove("me-2")}async function Nt(){const B=await Rp("visible props for "+u.renderStyle,E,{initialSelection:L(),showOrder:!0,selectionPresets:[{label:"Select differing props",select:()=>E.filter(U=>U===r||U===s||M(U))}],styleModifier:(U,z)=>{U===r&&(z.style.fontWeight="bold",z.style.borderBottom="2px solid blue")}});B!==void 0&&(u.renderStyle==="table"?u.tableProps=B:u.renderStyle==="tile"?u.tileProps=B:u.wallProps=B,ce(he.currentPage))}const ot=B=>`${B.prop} ${t(B.order)}`;function Ge(B){return(u.sortHistory||[]).map(U=>({name:U.map(ot).join(", "),action:()=>B({sortBy:U.map(z=>({...z})),randomSort:!1})}))}function De(){return Tn("Sort By",void 0,{actions:["History","Random","OK","Cancel"],softDismissable:!0,style:{width:"80vw"}},(B,U)=>{let z=(u.sortBy||[]).map(ft=>({...ft})),K=u.randomSort;const xe=q(B.contentArea,"div",["uu-va-sort-dialog","d-flex","flex-column"]),ge=q(xe,"div",["uu-va-sort-status","form-control","d-flex","align-items-center"]);q(ge,"span",["me-2","text-primary"],"Sort:",{flexShrink:"0"});const _e=new Tp(ge,{emptyText:"(none)",showOrder:!0,interactive:!0,removable:!1,onChange:ft=>{const wt=z;z=ft.map(Vt=>wt.find(ln=>ot(ln)===Vt)).filter(Vt=>Vt!==void 0),Mt()}});_e.root.classList.add("uu-va-sort-selected");const me=q(xe,"div",["uu-va-sort-toolbar","input-group","my-2"]),we=q(me,"input",["uu-va-sort-filter","form-control"],"",{},{placeholder:"Filter"}),ze=q(xe,"div",["uu-va-sort-props","d-flex","overflow-auto","flex-wrap","gap-2","p-2"]),He=new Map,mt=B.buttons.History;$l(mt,()=>Ge(U));function Mt(){var wt;_e.setStrings(z.map(ot));for(const[Vt,ln]of He){const rn=z.find(Xt=>Xt.prop===Vt);ln.button.classList.toggle("btn-primary",!!rn),ln.button.classList.toggle("btn-outline-secondary",!rn),ln.order.textContent=rn?t(rn.order):""}const ft=B.buttons.Random;ft.classList.toggle("btn-warning",K),ft.classList.toggle("btn-outline-secondary",!K),ft.replaceChildren(Xn("fa-random"),document.createTextNode(` Random: ${K?"On":"Off"}`)),mt.disabled=(((wt=u.sortHistory)==null?void 0:wt.length)||0)===0,mt.replaceChildren(Xn("fa-history"),document.createTextNode(" History"))}for(const ft of E){const wt=q(ze,"button",["uu-btn","uu-va-sort-prop","btn","btn-outline-secondary","d-inline-flex","align-items-center","gap-1"],"",{minWidth:"100px"});q(wt,"span",["uu-va-sort-prop-name"],ft);const Vt=q(wt,"span",["uu-va-sort-prop-order"],"",{minWidth:"1.5em"});He.set(ft,{button:wt,order:Vt}),wt.onclick=()=>{const ln=z.findIndex(rn=>rn.prop===ft);ln<0?z.push({prop:ft,order:"asc"}):z[ln].order==="asc"?z[ln]={prop:ft,order:"desc"}:z.splice(ln,1),Mt()}}we.oninput=()=>{const ft=we.value.toLowerCase();for(const[wt,Vt]of He)Vt.button.style.display=wt.toLowerCase().includes(ft)?"":"none"},B.buttons.Random.onclick=()=>{K=!K,Mt()},B.buttons.OK.onclick=()=>U({sortBy:z,randomSort:K}),B.buttons.Cancel.onclick=()=>U(),Mt();try{we.focus({preventScroll:!0})}catch{we.focus()}})}function Be(B){for(const U of[u.randomSort?[]:u.sortBy||[],B.randomSort?[]:B.sortBy]){if(U.length===0)continue;const z=JSON.stringify(U);u.sortHistory=[U.map(K=>({...K})),...(u.sortHistory||[]).filter(K=>JSON.stringify(K)!==z)].slice(0,5)}u.sortBy=B.sortBy,u.randomSort=B.randomSort,Je(),he.gotoPage(0)}$l(At,()=>Ge(Be)),Q.onclick=async()=>{const B=await De();B!==void 0&&Be(B)},tt.onclick=()=>Nt(),$e.style.cursor="pointer",$e.title="Show or hide property filters",$e.onclick=()=>{u.propertyFilterExpanded=!u.propertyFilterExpanded,D.style.display=u.propertyFilterExpanded?"":"none",D.classList.toggle("uu-is-active",u.propertyFilterExpanded)},Ze.addEventListener("keydown",B=>{if(B.key==="Enter"&&!B.shiftKey){const U=Ze.value;u.filter=U,ve()}});const O={Charts:async()=>{const B=RE(i,e.flattenNestedObjects),U=await ow(B,e.onPropertyValueClick);Tn("Charts",U)},"Select Props":()=>Nt(),"Change Page Size":async()=>{const B=await xc("Page Size","Enter number of items per page (enter 0 or negative number to disable paging)",`${u.pageSize??20}`);if(B){const U=parseInt(B);isNaN(U)||(he.setPageSize(U>0?U:1/0),he.gotoPage(0))}},"View Original Data":()=>{vc("Original Data",i)}};function ue(B=!1){const U=[{name:"Select All",action:()=>{for(const{index:me}of le)o.add(me);C()}},{name:"Invert Selection",action:()=>{for(const{index:me}of le)o.has(me)?o.delete(me):o.add(me);C()}},{name:"Clear Selection",action:()=>{o.clear(),C()}}],z=[],K=[];if(o.size>0){if(o.size===1){const me=[...o][0],we=i[me];for(const[ze,He]of Object.entries(m(we,me)))z.push({name:ze,action:()=>_(ze,()=>He(we,me))})}for(const[me,we]of Object.entries(e.multiItemActions||{}))K.push({name:me,action:()=>_(me,()=>we(k()))});o.size>=2&&K.push({name:"Compare Selected Items",action:()=>X()})}const xe=Object.entries(O).map(([me,we])=>({name:me,action:we})),ge=B?[z,[...U,...K]]:[xe,U,[...z,...K]],_e=[];for(const me of ge)me.length!==0&&(_e.length>0&&_e.push({separator:!0}),_e.push(...me));return _e}const Ie=c(Rt,ue);return js.set(Ce,Ie),_w(),e.loadMore?it.onclick=async B=>{B.preventDefault(),Ce.classList.add("uu-is-loading");try{const U=await YE(()=>e.loadMore(),"Loading more data...");U&&U.length>0?(i.push(...U),I.length=0,i.forEach((z,K)=>I.push({item:z,index:K})),{allPropsWithRaw:E,meaningfulPropsWithRaw:P}=x(),ve()):it.disabled=!0}catch(U){console.error("Failed to load more data:",U),alert("加载数据失败: "+U)}finally{Ce.classList.remove("uu-is-loading")}}:it.style.display="none",ye(),ve(u.currentPage),Ce}const Xc=[.5,1,2,4];let hf={n:3,alg:"F R U R' U' F'",algParam:"",completionMode:!1,playbackSpeed:1,...pp()},fs=!1;const Ye=Ew();let Qt=Number.POSITIVE_INFINITY,Mr,yc,tn,qs;const An=new QM(Ye.canvasContainer),xt=xw(),Lp=new _E(window.sessionStorage);function xw(){const i=JSON.parse(window.localStorage.getItem("setting")||"{}"),e=new URLSearchParams(window.location.search),t=JSON.parse(e.get("s")||"{}"),n={...hf,...i,...t};return Xc.includes(n.playbackSpeed)||(console.warn("Invalid playback speed:",n.playbackSpeed),n.playbackSpeed=hf.playbackSpeed),n}function Ss(i={}){Object.assign(xt,i),Object.assign(xt,An.getRenderOption()),window.localStorage.setItem("setting",JSON.stringify(xt))}window.onload=function(){document.body.appendChild(Ye.app),Ye.inputAlg.value=xt.alg,An.setRenderOption(xt),Pr(),mo(),Pi()||(Ye.sizePicker.update(xt.n),co())};function mo(){const i=Math.max(0,window.innerHeight-Ye.canvasContainer.getBoundingClientRect().top-20);Ye.canvasContainer.style.height=`${Math.min(i,Ye.canvasContainer.clientWidth)}px`,Ye.analysisPanel.style.maxHeight=`${Math.max(0,window.innerHeight-Ye.analysisPanel.getBoundingClientRect().top-20)}px`}function Er(i,e){e?(i.classList.add("btn-primary"),i.classList.remove("btn-outline-secondary")):(i.classList.remove("btn-primary"),i.classList.add("btn-outline-secondary")),i.setAttribute("aria-pressed",String(e))}window.onresize=function(){mo(),An.onResize()};function go(i){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","18"),e.setAttribute("height","18"),e.setAttribute("aria-hidden","true"),i&&e.append(so(i)),e}function so(i,e="none",t="currentColor",n="1.8"){const r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",i),r.setAttribute("fill",e),r.setAttribute("stroke",t),r.setAttribute("stroke-width",n),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r}function yw(){const i=go();return i.append(so("M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20","white","black"),so("M12 2a10 10 0 0 0 0 20Z","black","none")),i}function Pp(i){const e=go(),t=["#fff","#36c989","#ff654d"];return["matrix(5 2.5 -5 2.5 12 1)","matrix(5 2.5 0 5.5 2 6)","matrix(5 -2.5 0 5.5 12 11)"].forEach((r,s)=>{for(let o=0;o<4;o++){const a=t[i?s:(s+o)%3],l=so(`M${o%2} ${Math.floor(o/2)}h1v1h-1Z`,a,"#212529",".2");l.setAttribute("transform",r),e.append(l)}}),e}function Ai(i,e,t){const n=Et("button","btn btn-outline-secondary d-inline-flex align-items-center");return n.title=i,n.setAttribute("aria-label",i),n.append(typeof e=="string"?go(e):e),t&&(n.onclick=t),n}function bw(){const i=St("dropdown"),e=Ai("Menu","M3 6h18M3 12h18M3 18h18");e.dataset.bsToggle="dropdown",e.setAttribute("aria-expanded","false"),e.classList.add("h-100");const t=St("dropdown-menu dropdown-menu-end rounded-4 shadow border-light p-3","width:min(19rem,95vw);max-height:80vh;overflow-y:auto"),n=Et("h6","text-secondary small text-uppercase mb-2");n.textContent="View";const r=St("d-grid gap-2 mb-2","grid-template-columns:repeat(3,1fr)");for(const d of["1 face","3 faces","5 faces","6 faces","6 faces 2","3D"])r.append(Bn(d,()=>Rw(d),"","btn btn-sm btn-outline-secondary rounded-3"));const s=Et("h6","text-secondary small text-uppercase mt-3 mb-2");s.textContent="Playback";const o=St("d-grid gap-2 mb-2","grid-template-columns:repeat(4,1fr)");o.setAttribute("role","group"),o.setAttribute("aria-label","Playback speed");const a=Xc.map(d=>Bn(`${d}×`,()=>{Ss({playbackSpeed:d}),Pr()},"","btn btn-sm btn-outline-secondary rounded-3"));o.append(...a);const l=Bn("Loop playback",()=>{fs=!fs,Er(l,fs)},"","btn btn-sm btn-outline-secondary rounded-3 w-100");Er(l,fs);const c=St();c.append(n,r,s,o,l),c.onclick=d=>d.stopPropagation(),t.append(c,Et("hr","dropdown-divider my-3"));function u(d,f,m){const _=Bn(d,m,"","dropdown-item d-flex align-items-center gap-3 rounded-3 px-2 py-2");_.prepend(go(f)),t.append(_)}return u("Share link","M9 15l6-6M8 10l-3 3a4 4 0 0 0 6 6l3-3M16 14l3-3a4 4 0 0 0-6-6l-3 3",()=>{const d=new URL(location.href);d.search=new URLSearchParams({s:JSON.stringify(xt)}).toString(),window.open(d,"_blank","noopener")}),u("Play in Twizzle","M6 3l14 9-14 9Z",()=>{const d=qs.N,f=new URLSearchParams({puzzle:`${d}x${d}x${d}`,alg:qs.alg});window.open(`https://alpha.twizzle.net/explore/?${f}`,"_blank","noopener")}),u("GitHub","M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",()=>window.open("https://github.com/timepp/cube","_blank","noopener")),u("Download image","M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",()=>An.downloadImage()),i.append(e,t),{menu:i,renderSwitcher:r,speedButtons:a}}const Ta=["var(--bs-danger)","var(--bs-success)","var(--bs-cyan)","var(--bs-purple)"];function oo(i,e=!1){const t=Et("span","font-monospace"),n=new Map;e&&t.classList.add("opacity-25");for(const{value:r,kind:s}of l_(i)){if(s==="plain"){t.append(r);continue}const o=Et("span");if(s==="reference"&&o.classList.add("bg-info-subtle","rounded-1"),(s==="bold"||s==="variable"&&/[a-z]/.test(r))&&o.classList.add("fw-bold"),!e&&s==="control"&&o.classList.add("text-primary"),!e&&s==="variable"){const a=n.get(r)??Ta[n.size%Ta.length];n.set(r,a),o.style.color=a}o.textContent=r,t.append(o)}return t}function Sw(){const i=St("position-relative flex-grow-1 font-monospace","min-width:0"),e=Et("input","form-control rounded-0","color:transparent;caret-color:var(--bs-body-color)");e.id="alg",e.spellcheck=!1,e.placeholder="Algorithm",e.setAttribute("aria-label","Algorithm");const t=St("form-control position-absolute top-0 pe-none bg-transparent","white-space:pre;overflow:hidden;border-color:transparent");t.setAttribute("aria-hidden","true"),i.append(e,t),cw(Ra().map(s=>s.name),a_,{input:e,getContext:o_,excludeSelected:!1});const n=()=>t.scrollLeft=e.scrollLeft;function r(){t.replaceChildren(oo(e.value)),n()}return e.oninput=()=>{lo(),bc(""),r()},e.onscroll=n,e.onblur=()=>{(e.value!==xt.alg||!Ye.error.hidden)&&Pi()},e.onkeydown=s=>{s.defaultPrevented||s.key!=="Enter"||s.isComposing||s.repeat||(s.preventDefault(),Pi())},{field:i,inputAlg:e,refreshHighlight:r}}function la(i){return`${i}×${i}×${i}`}function Mw(){const i=Et("button","btn btn-outline-secondary dropdown-toggle");i.title="Cube size",i.dataset.bsToggle="dropdown",i.setAttribute("aria-expanded","false");const e=St("dropdown-menu shadow rounded-3","max-height:80vh;overflow-y:auto"),t=Et("h6","dropdown-header");t.textContent="Cube size",e.append(t);const n=[2,3,4,5,6,7,8,9,10,11],r=n.map(a=>Bn(la(a),()=>Pi(a),"","dropdown-item")),s=Bn("Custom…",async()=>{const a=await Dp("Cube size",[{label:"Cube order",value:String(xt.n)}],2);a&&Pi(Number(a[0]))},"","dropdown-item");e.append(...r,Et("hr","dropdown-divider"),s);function o(a){i.textContent=la(a),i.setAttribute("aria-label",`Cube size: ${la(a)}`),r.forEach((l,c)=>l.classList.toggle("active",n[c]===a)),s.classList.toggle("active",!n.includes(a))}return{toggle:i,menu:e,update:o}}function Ew(){const i=Et("div","container-fluid my-2");i.id="app";const e=St("d-flex flex-wrap gap-2 mb-2"),t=St("input-group flex-nowrap me-md-2","flex:1 1 20rem;min-width:0"),{field:n,inputAlg:r,refreshHighlight:s}=Sw(),o=Mw(),a=Bn("",Aw,"Algorithm parameters","btn btn-light border text-nowrap font-monospace overflow-auto");a.style.maxWidth="40%";const l=St("position-fixed bottom-0 start-50 translate-middle-x mb-3 bg-dark text-white px-3 py-2 rounded-3 shadow pe-none");l.setAttribute("role","status"),l.hidden=!0;const c=Ai("Invert algorithm",yw(),()=>{r.value=Kl(r.value),Pi()}),u=Ai("Algorithm library","M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z",Tw);t.append(o.toggle,o.menu,u,n,a,c);const{menu:d,renderSwitcher:f,speedButtons:m}=bw(),_=St("btn-group"),y=Bn("opacity",()=>{const J=Kg([1,.6,.2],xt.opacity);An.setRenderOption({opacity:J}),Ss(),Pr()}),p=St("d-flex flex-column align-self-start gap-2 bg-body-tertiary border rounded-3 p-2","width:7.5rem"),g=Et("span","small fw-semibold text-center text-secondary");g.textContent="3D control",y.classList.add("btn-sm"),p.append(g,y);const x=[["Centers","showSuperCubeChanges"],["Face position","useFacePosition"],["Lines on top","lineOverCube"],["Translucent","cubeSelfTransparency"]].map(([J,de])=>{const ae=Bn(J,()=>{An.setRenderOption({[de]:!xt[de]}),Ss(),Pr()},"","btn btn-sm btn-outline-secondary");return p.append(ae),{key:de,button:ae}}),E=Ai("Solve mode",Pp(!1),()=>{Pi(xt.n,ao(),!xt.completionMode)}),P=Ai("Beginning","M5 4v16M19 5 9 12l10 7Z",()=>ks(0)),L=Ai("Previous move","M20 12H4m7-7-7 7 7 7",()=>ks(Qt-1)),w=Ai("Play",Ip(!1),Np),F=Ai("Next move","M4 12h16m-7-7 7 7-7 7",()=>ks(Qt+1)),k=Ai("End","M19 4v16M5 5l10 7-10 7Z",()=>ks(1/0));_.append(P,L,w,F,k,E);for(const J of _.children)J.classList.add("px-1","px-sm-2");const b=St("d-flex gap-2 ms-auto flex-wrap");b.append(_,d),e.append(t,b);const C=St("row gx-2"),G=St("col-md-8 d-flex gap-2"),X=St("col-md-4 d-flex flex-column gap-2"),N=St("d-flex flex-column gap-2 flex-grow-1","min-width:0;flex-basis:0"),W=St("border rounded-1 bg-body-tertiary p-2 text-center text-break font-monospace"),V=St("border rounded-1 p-1 flex-shrink-0","min-width:0"),ne=St("overflow-auto flex-shrink-0","max-height:45vh"),I=St("border rounded-1 p-2 overflow-auto","max-height:300px"),re=Et("section","border rounded-1 mt-2"),le=Et("h5","small fw-semibold text-secondary bg-body-tertiary border-bottom p-2 mb-0"),he=St("p-2");re.append(le,he),ne.append(I,re);const Se=St("position-relative mt-auto border rounded-1","min-height:0;height:50vh");N.append(W,V),G.append(p,N),X.append(ne,Se),C.append(G,X);const Ce=St("text-danger small mb-2 text-break");return Ce.id="alg-error",Ce.hidden=!0,Ce.setAttribute("role","alert"),r.setAttribute("aria-describedby",Ce.id),i.append(e,Ce,C,l),{sizePicker:o,parameters:a,notice:l,error:Ce,app:i,inputAlg:r,refreshHighlight:s,canvasContainer:V,algorithmBanner:W,renderSwitcher:f,analysisPanel:X,formulas:I,playbackHeading:le,desc:he,mnemonic:Se,playBeginBtn:P,playStepBackBtn:L,playBtn:w,playStepForwardBtn:F,playEndBtn:k,speedButtons:m,opacity:y,controls:x,controls3D:p,completionModeBtn:E}}function Pr(){Ye.speedButtons.forEach((e,t)=>Er(e,Xc[t]===xt.playbackSpeed));for(const{button:e,key:t}of Ye.controls)Er(e,xt[t]);Ye.completionModeBtn.getAttribute("aria-pressed")!==String(xt.completionMode)&&(Er(Ye.completionModeBtn,xt.completionMode),Ye.completionModeBtn.title=xt.completionMode?"End with a solved cube":"Start from a solved cube",Ye.completionModeBtn.replaceChildren(Pp(xt.completionMode))),Ye.opacity.textContent=`Opacity: ${xt.opacity}`,Ye.controls3D.classList.toggle("d-none",xt.renderType!=="3D");for(const e of Ye.renderSwitcher.querySelectorAll("button"))Er(e,e.textContent===xt.renderType);const i=xt.selectedUnits;for(const e of document.querySelectorAll(".perm")){const t=e;i.indexOf(t.id)>=0?t.style.fontWeight="bold":t.style.fontWeight=""}}function ww(i,e,t){Tn(e,void 0,{style:{width:"95vw",height:"95vh"}},({contentArea:n,header:r,closeButton:s},o)=>{n.classList.add("d-flex","align-items-center","justify-content-center");const a=Et("img","w-100 h-100","object-fit:contain");a.alt=e,a.onclick=()=>o();const l=Kd.map(u=>Bn(u,()=>c(u)));function c(u){l.forEach((d,f)=>Er(d,Kd[f]===u));try{a.src=i(u),n.replaceChildren(a)}catch(d){n.textContent=`Cannot draw diagram: ${d instanceof Error?d.message:String(d)}`}}if(t==="mnemonic"){const u=St("btn-group btn-group-sm mx-2");u.append(...l),r.classList.add("flex-wrap"),r.insertBefore(u,s)}c("Learn")})}function Up(i,e,t,n=!1){try{const r=i("Learn");if(!r)return"";const s=Et("button","btn btn-link p-0",n?"position:absolute;inset:0;width:100%;height:100%":"max-width:100%");s.title=`Enlarge ${e}`;const o=Et("img","object-fit-contain",n?"display:block;width:100%;height:100%;object-position:bottom":"width:220px;height:160px;max-width:100%");return o.src=r,o.alt=e,s.append(o),s.onclick=a=>{a.stopPropagation(),ww(i,o.alt,t)},s}catch(r){const s=Et("span","text-danger");return s.textContent=`Cannot draw ${t}: ${r instanceof Error?r.message:String(r)}`,s.onclick=o=>o.stopPropagation(),s}}async function Tw(){var l;const i=Ra().map(tf),e=xt.n,t=ao().map(Number);let n,r;const s=await Tn("Select algorithm",void 0,{style:{width:"95vw",height:"95vh"}},({contentArea:c},u)=>{const d=new WeakMap,f=[],m=()=>{var x;r=void 0;const M=f.shift();M!=null&&M.isConnected&&((x=d.get(M))==null||x()),f.length&&(r=requestAnimationFrame(m))},_=new IntersectionObserver(M=>{for(const x of M)x.isIntersecting&&(_.unobserve(x.target),f.push(x.target));f.length&&r===void 0&&(r=requestAnimationFrame(m))},{root:c});n=_;const y=(M,x)=>{if(x==="preview"&&!tf(M).preview)return"";const E=St("d-inline-flex align-items-center justify-content-center text-secondary small","width:220px;height:160px;max-width:100%");return E.textContent="Loading diagram...",E.setAttribute("aria-busy","true"),d.set(E,()=>{E.replaceChildren(Up(P=>Lp.get(M,x,e,t,P),`${M.name} ${x}`,x)),E.removeAttribute("aria-busy")}),_.observe(E),E},p={name:M=>Bn(M.name,()=>u(M),"Select algorithm","btn btn-link p-0 text-start"),tags:M=>M.tags.join(", "),algorithm:M=>M.algorithm,desc:M=>M.desc||"",preview:M=>y(M,"preview"),mnemonic:M=>y(M,"mnemonic")},g=(M,x)=>Object.hasOwn(p,x)?p[x](M):void 0;c.append(Cp(i,{stateKey:"cube-algorithms",renderStyles:["table","tile"],initialFilterProps:["tags"],rawIndexProp:"",actionProp:"",noDefaultActions:!0,tileRenderOption:{hidePropName:!0,itemFormatter:(M,x,E)=>{if(!M.preview)return;const P=St("uu-va-tile card p-1");if(E.includes("preview")){const L=Et("header","uu-va-tile-header text-center");L.append(p.preview(M)),P.append(L)}for(const L of E){if(L==="preview")continue;const w=g(M,L);if(!w)continue;const F=St("uu-va-tile-row");F.append(w),P.append(F)}return P}},renderOption:{props:Object.keys(p),propFormatter:g,itemStyle:M=>({cursor:"pointer",backgroundColor:Yg(M.tags.join(","),100,95)}),onItemClick:M=>(u(M),!0)}}))}).finally(()=>{n==null||n.disconnect(),r!==void 0&&cancelAnimationFrame(r)});if(!s)return;Ye.inputAlg.value=s.algorithm;const o=xt.n,a=(l=s.validateParam)==null?void 0:l.call(s,o,ao().map(Number));Pi(a==null?void 0:a.n,a==null?void 0:a.param.map(String),s.endWithSolvedCube)&&xt.n>o&&(Ye.notice.textContent=`Cube size adjusted to ${la(xt.n)} for ${s.name}.`,Ye.notice.hidden=!1,window.clearTimeout(df),df=window.setTimeout(()=>Ye.notice.hidden=!0,3500))}let df;function ao(){return xt.algParam.split(/\s+/).filter(Boolean)}async function Aw(){const{paramNames:i,actualParamValues:e}=Ec(xt.alg,ao(),xt.n),t=await Dp("Algorithm parameters",i.map((n,r)=>({label:`Parameter ${n}`,value:e[r]})),1);t&&Pi(xt.n,t)}function Dp(i,e,t){return Tn(i,void 0,{style:{width:"min(24rem, 95vw)",height:"fit-content",maxHeight:"90vh",resize:"none"}},({contentArea:n,footer:r},s)=>{r.hidden=!0;const o=Et("form","d-grid gap-3 p-2"),a=e.map(({label:d,value:f})=>{const m=Et("label","input-group"),_=Et("span","input-group-text","min-width:9rem");_.textContent=d;const y=Et("input","form-control");return y.type="number",y.min=String(t),y.required=!0,y.value=f,m.append(_,y),o.append(m),y}),l=St("d-flex justify-content-end gap-2"),c=Bn("Cancel",()=>s());c.type="button";const u=Et("button","btn btn-primary");u.textContent="Apply",o.onsubmit=d=>{d.preventDefault(),s(a.map(f=>f.value))},l.append(c,u),o.append(l),n.append(o)})}function Rw(i){An.setRenderOption({renderType:i}),Ss(),Pr(),mo(),An.onResize()}function bc(i){!i&&Ye.error.hidden||(Ye.inputAlg.classList.toggle("border-danger",!!i),Ye.inputAlg.setAttribute("aria-invalid",String(!!i)),Ye.error.hidden=!i,Ye.error.textContent=i,Ye.parameters.hidden=!!i||!Ye.parameters.childElementCount,mo(),An.onResize())}function Pi(i=xt.n,e=ao(),t=xt.completionMode){lo(),Ye.refreshHighlight();const n=Ye.inputAlg.value;let r;try{r=Ec(n,e,i);const s=ff(r.resolvedAlgorithm,i);((tn==null?void 0:tn.N)!==i||tn.alg!==s)&&(tn=uo(s,i),ca(),Ye.formulas.replaceChildren("Simplified Alg: ",oo(tn.simplifiedAlg),Cw(tn)))}catch(s){if(!(s instanceof SyntaxError))throw s;return bc(`Invalid algorithm: ${s.message}`),!1}if(bc(""),An.clearSelection(),Ss({n:i,alg:n,algParam:r.actualParamValues.join(" "),completionMode:t}),Pr(),Ye.sizePicker.update(i),Ye.parameters.hidden=r.paramNames.length===0,Ye.parameters.replaceChildren(...r.paramNames.map((s,o)=>{const a=Et("span","fw-bold");return a.style.color=Ta[o%Ta.length],a.textContent=`${s}=${r.actualParamValues[o]}`,o&&a.classList.add("ms-2"),a})),co(),Ye.mnemonic.hidden=!tn.alg,Ye.mnemonic.replaceChildren(),tn.alg){const s={name:"Mnemonic",algorithm:r.resolvedAlgorithm,tags:[]};Ye.mnemonic.append(Up(o=>Lp.get(s,"mnemonic",i,[],o),"Current algorithm mnemonic","mnemonic",!0))}return!0}function Ip(i){const e=go();return e.append(so(i?"M6 4h4v16H6ZM14 4h4v16h-4Z":"M6 3v18l15-9Z","currentColor","none")),e}function Op(i){Mr=i,Ye.playBtn.title=i?"Pause":"Play",Ye.playBtn.setAttribute("aria-label",Ye.playBtn.title),Ye.playBtn.replaceChildren(Ip(!!i))}function lo(){Mr&&Op()}function ks(i){lo(),co(i)}async function Np(){if(Mr)return lo();const i=tn==null?void 0:tn.ops.length;if(!i)return;const e=Symbol();Op(e);try{for(await yc;Mr===e;){const t=xt.playbackSpeed,n=performance.now();if(Qt===i?co(0,!1):co(Qt+1),await yc,Mr!==e||Qt===i&&!fs)break;const r=Math.max(0,600/t-(performance.now()-n));if(await new Promise(s=>window.setTimeout(s,r)),Qt===i&&!fs)break}}finally{Mr===e&&lo()}}document.addEventListener("keydown",i=>{if(i.defaultPrevented||i.isComposing||i.altKey||i.ctrlKey||i.metaKey||i.shiftKey)return;const e=i.target;if(!(e instanceof HTMLElement&&(e.isContentEditable||e.closest("input, textarea, select, dialog, .dropdown-menu"))))if(i.key===" "){if(e instanceof HTMLElement&&e.closest("button")&&e!==Ye.playBtn)return;i.preventDefault(),i.repeat||Np()}else(i.key==="ArrowLeft"||i.key==="ArrowRight")&&(i.preventDefault(),ks(Qt+(i.key==="ArrowLeft"?-1:1)))});function co(i,e=!0){const t=(tn==null?void 0:tn.alg)??"",n=t.split(" ").filter(u=>u!==""),r=n.length;Ye.playBtn.disabled=r===0;const s=Qt;Qt=i===void 0?xt.completionMode?0:r:JM(i,0,r),Ye.playBeginBtn.disabled=Ye.playStepBackBtn.disabled=Qt===0,Ye.playEndBtn.disabled=Ye.playStepForwardBtn.disabled=Qt===r;const o=n.slice(0,Qt).join(" ");let a;if(e&&i!==void 0&&Math.abs(Qt-s)===1){const u=Qt>s,d=tn==null?void 0:tn.ops[Math.min(s,Qt)];d&&(a=u?d:[d[0],-d[1],d[2],d[3]])}const l=xt.completionMode?`( ${t} )'`:"";qs=tn&&!xt.completionMode&&Qt===r?tn:uo(o,xt.n,!1,l),Ye.playbackHeading.textContent=Qt===0?"Initial state":Qt===r?"Final state":`Current state · Move ${Qt} of ${r}`,Lw(qs,xt.n);const c=n.slice(Qt).join(" ");Ye.algorithmBanner.replaceChildren(oo(o)),c&&Ye.algorithmBanner.append(oo(o?` ${c}`:c,!0)),mo(),yc=An.renderNewResult(qs,a,Mr?300/xt.playbackSpeed:void 0),An.onResize()}let ji;function ca(){ji==null||ji.terminate(),ji=void 0}function Cw(i){const e=St();if(!i.ops.length)return e;const t=Et("span","small text-secondary");t.setAttribute("role","status");const n=Et("span"),r=Bn("Pause",c,"","btn btn-sm btn-outline-secondary px-1 py-0 lh-sm align-baseline");e.append("Refactored Alg: ",t," ",n," ",r);const s=vE(window.localStorage,i);let o=s.read();o&&a(o),o!=null&&o.complete||d();function a(f){f.alg!==n.textContent&&n.replaceChildren(oo(f.alg)),t.hidden=r.hidden=f.complete,o=f}function l(){t.textContent=`Refactoring… Level ${((o==null?void 0:o.depth)??0)+1}`}function c(){if(!ji)return d();ca(),t.textContent=`Level ${((o==null?void 0:o.depth)??0)+1}`,r.textContent="Resume"}function u(f){ca(),t.classList.add("text-danger"),t.textContent=`Refactoring failed: ${f}`,r.textContent="Retry"}function d(){let f;try{f=new Worker(new URL(""+new URL("refactor-worker-BAoXs7G5.js",import.meta.url).href,import.meta.url),{type:"module"})}catch(m){if(!(m instanceof DOMException))throw m;u(m.message);return}ji=f,r.textContent="Pause",t.classList.remove("text-danger"),l(),f.onmessage=({data:m})=>{f===ji&&(a(m),s.save(m),m.complete?ca():l())},f.onerror=m=>{f===ji&&u(m.message)},f.postMessage({n:i.N,ops:i.ops,previous:o})}return e}function Lw(i,e){const t=(a,l)=>{const c=document.createElement("span");return c.style.color=l,c.style.fontWeight="800",c.textContent=a,c};if(Ye.desc.replaceChildren("Order: "+i.order),!i.permutations.length)return;const n=St("d-flex flex-wrap align-items-baseline gap-1 border-top mt-2 pt-2 mb-1"),r=Et("h6","mb-0 me-1 fw-semibold");if(r.textContent="Permutations",n.append(r),i.cycles.length<=100||i.rotates.length){const a=Et("small","text-secondary");a.textContent="Hover to highlight. Click to pin or unpin.",n.append(a)}Ye.desc.append(n);const s=St();function o(a,l,c){const u=Et("span","perm","cursor:pointer");u.id=a,u.append(l,c+" "),u.onclick=()=>{An.toggleSelection(a),Ss(),Pr()},u.onmousedown=d=>{d.detail>1&&d.preventDefault()},u.onmouseenter=()=>An.setHighlightUnit(a),u.onmouseleave=()=>An.setHighlightUnit(""),s.append(u)}if(i.cycles.length>100)s.append("cycles are too big to display: "+i.cycles.length);else for(const[a,l]of i.cycles.entries()){const c=l.map(u=>Yl(e,u)[0]||`${u}`).join(" -> ");o(`cycle#${a+1}`,t(`[${l.length}]`,"#0080ff"),c)}i.cycles.length&&i.rotates.length&&s.append(document.createElement("br"));for(const[a,l]of i.rotates.entries()){const c=Yl(e,l.unit.position)[0]||`${l.unit.position}`;o(`rotation#${a+1}`,t(`[${l.degree}°] `,"#FF0080"),c)}Ye.desc.append(s)}
