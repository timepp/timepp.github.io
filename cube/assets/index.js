function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["./index3.js","./index2.js","./index4.js","./index5.js","./index6.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
var Sg=Object.defineProperty;var Mg=(i,e,t)=>e in i?Sg(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Xe=(i,e,t)=>(Mg(i,typeof e!="symbol"?e+"":e,t),t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/*!
  * Bootstrap v5.3.2 (https://getbootstrap.com/)
  * Copyright 2011-2023 The Bootstrap Authors (https://github.com/twbs/bootstrap/graphs/contributors)
  * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
  */(function(i,e){typeof exports=="object"&&typeof module<"u"?module.exports=e():typeof define=="function"&&define.amd?define(e):(i=typeof globalThis<"u"?globalThis:i||self).bootstrap=e()})(void 0,function(){const i=new Map,e={set(S,h,v){i.has(S)||i.set(S,new Map);const R=i.get(S);R.has(h)||R.size===0?R.set(h,v):console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(R.keys())[0]}.`)},get:(S,h)=>i.has(S)&&i.get(S).get(h)||null,remove(S,h){if(!i.has(S))return;const v=i.get(S);v.delete(h),v.size===0&&i.delete(S)}},t="transitionend",n=S=>(S&&window.CSS&&window.CSS.escape&&(S=S.replace(/#([^\s"#']+)/g,(h,v)=>`#${CSS.escape(v)}`)),S),r=S=>{S.dispatchEvent(new Event(t))},s=S=>!(!S||typeof S!="object")&&(S.jquery!==void 0&&(S=S[0]),S.nodeType!==void 0),o=S=>s(S)?S.jquery?S[0]:S:typeof S=="string"&&S.length>0?document.querySelector(n(S)):null,a=S=>{if(!s(S)||S.getClientRects().length===0)return!1;const h=getComputedStyle(S).getPropertyValue("visibility")==="visible",v=S.closest("details:not([open])");if(!v)return h;if(v!==S){const R=S.closest("summary");if(R&&R.parentNode!==v||R===null)return!1}return h},l=S=>!S||S.nodeType!==Node.ELEMENT_NODE||!!S.classList.contains("disabled")||(S.disabled!==void 0?S.disabled:S.hasAttribute("disabled")&&S.getAttribute("disabled")!=="false"),c=S=>{if(!document.documentElement.attachShadow)return null;if(typeof S.getRootNode=="function"){const h=S.getRootNode();return h instanceof ShadowRoot?h:null}return S instanceof ShadowRoot?S:S.parentNode?c(S.parentNode):null},u=()=>{},d=S=>{S.offsetHeight},f=()=>window.jQuery&&!document.body.hasAttribute("data-bs-no-jquery")?window.jQuery:null,m=[],_=()=>document.documentElement.dir==="rtl",x=S=>{var h;h=()=>{const v=f();if(v){const R=S.NAME,X=v.fn[R];v.fn[R]=S.jQueryInterface,v.fn[R].Constructor=S,v.fn[R].noConflict=()=>(v.fn[R]=X,S.jQueryInterface)}},document.readyState==="loading"?(m.length||document.addEventListener("DOMContentLoaded",()=>{for(const v of m)v()}),m.push(h)):h()},p=(S,h=[],v=S)=>typeof S=="function"?S(...h):v,g=(S,h,v=!0)=>{if(!v)return void p(S);const R=(oe=>{if(!oe)return 0;let{transitionDuration:de,transitionDelay:Se}=window.getComputedStyle(oe);const Ie=Number.parseFloat(de),Ne=Number.parseFloat(Se);return Ie||Ne?(de=de.split(",")[0],Se=Se.split(",")[0],1e3*(Number.parseFloat(de)+Number.parseFloat(Se))):0})(h)+5;let X=!1;const q=({target:oe})=>{oe===h&&(X=!0,h.removeEventListener(t,q),p(S))};h.addEventListener(t,q),setTimeout(()=>{X||r(h)},R)},E=(S,h,v,R)=>{const X=S.length;let q=S.indexOf(h);return q===-1?!v&&R?S[X-1]:S[0]:(q+=v?1:-1,R&&(q=(q+X)%X),S[Math.max(0,Math.min(q,X-1))])},b=/[^.]*(?=\..*)\.|.*/,T=/\..*/,U=/::\d+$/,L={};let M=1;const F={mouseenter:"mouseover",mouseleave:"mouseout"},B=new Set(["click","dblclick","mouseup","mousedown","contextmenu","mousewheel","DOMMouseScroll","mouseover","mouseout","mousemove","selectstart","selectend","keydown","keypress","keyup","orientationchange","touchstart","touchmove","touchend","touchcancel","pointerdown","pointermove","pointerup","pointerleave","pointercancel","gesturestart","gesturechange","gestureend","focus","blur","change","reset","select","submit","focusin","focusout","load","unload","beforeunload","resize","move","DOMContentLoaded","readystatechange","error","abort","scroll"]);function y(S,h){return h&&`${h}::${M++}`||S.uidEvent||M++}function A(S){const h=y(S);return S.uidEvent=h,L[h]=L[h]||{},L[h]}function z(S,h,v=null){return Object.values(S).find(R=>R.callable===h&&R.delegationSelector===v)}function J(S,h,v){const R=typeof h=="string",X=R?v:h||v;let q=ie(S);return B.has(q)||(q=S),[R,X,q]}function k(S,h,v,R,X){if(typeof h!="string"||!S)return;let[q,oe,de]=J(h,v,R);h in F&&(oe=(lt=>function(rt){if(!rt.relatedTarget||rt.relatedTarget!==rt.delegateTarget&&!rt.delegateTarget.contains(rt.relatedTarget))return lt.call(this,rt)})(oe));const Se=A(S),Ie=Se[de]||(Se[de]={}),Ne=z(Ie,oe,q?v:null);if(Ne)return void(Ne.oneOff=Ne.oneOff&&X);const Ce=y(oe,h.replace(b,"")),pt=q?function(Je,lt,rt){return function ct(Pt){const Bt=Je.querySelectorAll(lt);for(let{target:yt}=Pt;yt&&yt!==this;yt=yt.parentNode)for(const Et of Bt)if(Et===yt)return re(Pt,{delegateTarget:yt}),ct.oneOff&&I.off(Je,Pt.type,lt,rt),rt.apply(yt,[Pt])}}(S,v,oe):function(Je,lt){return function rt(ct){return re(ct,{delegateTarget:Je}),rt.oneOff&&I.off(Je,ct.type,lt),lt.apply(Je,[ct])}}(S,oe);pt.delegationSelector=q?v:null,pt.callable=oe,pt.oneOff=X,pt.uidEvent=Ce,Ie[Ce]=pt,S.addEventListener(de,pt,q)}function $(S,h,v,R,X){const q=z(h[v],R,X);q&&(S.removeEventListener(v,q,!!X),delete h[v][q.uidEvent])}function W(S,h,v,R){const X=h[v]||{};for(const[q,oe]of Object.entries(X))q.includes(R)&&$(S,h,v,oe.callable,oe.delegationSelector)}function ie(S){return S=S.replace(T,""),F[S]||S}const I={on(S,h,v,R){k(S,h,v,R,!1)},one(S,h,v,R){k(S,h,v,R,!0)},off(S,h,v,R){if(typeof h!="string"||!S)return;const[X,q,oe]=J(h,v,R),de=oe!==h,Se=A(S),Ie=Se[oe]||{},Ne=h.startsWith(".");if(q===void 0){if(Ne)for(const Ce of Object.keys(Se))W(S,Se,Ce,h.slice(1));for(const[Ce,pt]of Object.entries(Ie)){const Je=Ce.replace(U,"");de&&!h.includes(Je)||$(S,Se,oe,pt.callable,pt.delegationSelector)}}else{if(!Object.keys(Ie).length)return;$(S,Se,oe,q,X?v:null)}},trigger(S,h,v){if(typeof h!="string"||!S)return null;const R=f();let X=null,q=!0,oe=!0,de=!1;h!==ie(h)&&R&&(X=R.Event(h,v),R(S).trigger(X),q=!X.isPropagationStopped(),oe=!X.isImmediatePropagationStopped(),de=X.isDefaultPrevented());const Se=re(new Event(h,{bubbles:q,cancelable:!0}),v);return de&&Se.preventDefault(),oe&&S.dispatchEvent(Se),Se.defaultPrevented&&X&&X.preventDefault(),Se}};function re(S,h={}){for(const[v,R]of Object.entries(h))try{S[v]=R}catch{Object.defineProperty(S,v,{configurable:!0,get:()=>R})}return S}function le(S){if(S==="true")return!0;if(S==="false")return!1;if(S===Number(S).toString())return Number(S);if(S===""||S==="null")return null;if(typeof S!="string")return S;try{return JSON.parse(decodeURIComponent(S))}catch{return S}}function he(S){return S.replace(/[A-Z]/g,h=>`-${h.toLowerCase()}`)}const Ee={setDataAttribute(S,h,v){S.setAttribute(`data-bs-${he(h)}`,v)},removeDataAttribute(S,h){S.removeAttribute(`data-bs-${he(h)}`)},getDataAttributes(S){if(!S)return{};const h={},v=Object.keys(S.dataset).filter(R=>R.startsWith("bs")&&!R.startsWith("bsConfig"));for(const R of v){let X=R.replace(/^bs/,"");X=X.charAt(0).toLowerCase()+X.slice(1,X.length),h[X]=le(S.dataset[R])}return h},getDataAttribute:(S,h)=>le(S.getAttribute(`data-bs-${he(h)}`))};class Oe{static get Default(){return{}}static get DefaultType(){return{}}static get NAME(){throw new Error('You have to implement the static method "NAME", for each component!')}_getConfig(h){return h=this._mergeConfigObj(h),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}_configAfterMerge(h){return h}_mergeConfigObj(h,v){const R=s(v)?Ee.getDataAttribute(v,"config"):{};return{...this.constructor.Default,...typeof R=="object"?R:{},...s(v)?Ee.getDataAttributes(v):{},...typeof h=="object"?h:{}}}_typeCheckConfig(h,v=this.constructor.DefaultType){for(const[X,q]of Object.entries(v)){const oe=h[X],de=s(oe)?"element":(R=oe)==null?`${R}`:Object.prototype.toString.call(R).match(/\s([a-z]+)/i)[1].toLowerCase();if(!new RegExp(q).test(de))throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${X}" provided type "${de}" but expected type "${q}".`)}var R}}class Q extends Oe{constructor(h,v){super(),(h=o(h))&&(this._element=h,this._config=this._getConfig(v),e.set(this._element,this.constructor.DATA_KEY,this))}dispose(){e.remove(this._element,this.constructor.DATA_KEY),I.off(this._element,this.constructor.EVENT_KEY);for(const h of Object.getOwnPropertyNames(this))this[h]=null}_queueCallback(h,v,R=!0){g(h,v,R)}_getConfig(h){return h=this._mergeConfigObj(h,this._element),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}static getInstance(h){return e.get(o(h),this.DATA_KEY)}static getOrCreateInstance(h,v={}){return this.getInstance(h)||new this(h,typeof v=="object"?v:null)}static get VERSION(){return"5.3.2"}static get DATA_KEY(){return`bs.${this.NAME}`}static get EVENT_KEY(){return`.${this.DATA_KEY}`}static eventName(h){return`${h}${this.EVENT_KEY}`}}const me=S=>{let h=S.getAttribute("data-bs-target");if(!h||h==="#"){let v=S.getAttribute("href");if(!v||!v.includes("#")&&!v.startsWith("."))return null;v.includes("#")&&!v.startsWith("#")&&(v=`#${v.split("#")[1]}`),h=v&&v!=="#"?n(v.trim()):null}return h},ae={find:(S,h=document.documentElement)=>[].concat(...Element.prototype.querySelectorAll.call(h,S)),findOne:(S,h=document.documentElement)=>Element.prototype.querySelector.call(h,S),children:(S,h)=>[].concat(...S.children).filter(v=>v.matches(h)),parents(S,h){const v=[];let R=S.parentNode.closest(h);for(;R;)v.push(R),R=R.parentNode.closest(h);return v},prev(S,h){let v=S.previousElementSibling;for(;v;){if(v.matches(h))return[v];v=v.previousElementSibling}return[]},next(S,h){let v=S.nextElementSibling;for(;v;){if(v.matches(h))return[v];v=v.nextElementSibling}return[]},focusableChildren(S){const h=["a","button","input","textarea","select","details","[tabindex]",'[contenteditable="true"]'].map(v=>`${v}:not([tabindex^="-"])`).join(",");return this.find(h,S).filter(v=>!l(v)&&a(v))},getSelectorFromElement(S){const h=me(S);return h&&ae.findOne(h)?h:null},getElementFromSelector(S){const h=me(S);return h?ae.findOne(h):null},getMultipleElementsFromSelector(S){const h=me(S);return h?ae.find(h):[]}},We=(S,h="hide")=>{const v=`click.dismiss${S.EVENT_KEY}`,R=S.NAME;I.on(document,v,`[data-bs-dismiss="${R}"]`,function(X){if(["A","AREA"].includes(this.tagName)&&X.preventDefault(),l(this))return;const q=ae.getElementFromSelector(this)||this.closest(`.${R}`);S.getOrCreateInstance(q)[h]()})},Pe=".bs.alert",Ae=`close${Pe}`,et=`closed${Pe}`;class ke extends Q{static get NAME(){return"alert"}close(){if(I.trigger(this._element,Ae).defaultPrevented)return;this._element.classList.remove("show");const h=this._element.classList.contains("fade");this._queueCallback(()=>this._destroyElement(),this._element,h)}_destroyElement(){this._element.remove(),I.trigger(this._element,et),this.dispose()}static jQueryInterface(h){return this.each(function(){const v=ke.getOrCreateInstance(this);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h](this)}})}}We(ke,"close"),x(ke);const K='[data-bs-toggle="button"]';class wt extends Q{static get NAME(){return"button"}toggle(){this._element.setAttribute("aria-pressed",this._element.classList.toggle("active"))}static jQueryInterface(h){return this.each(function(){const v=wt.getOrCreateInstance(this);h==="toggle"&&v[h]()})}}I.on(document,"click.bs.button.data-api",K,S=>{S.preventDefault();const h=S.target.closest(K);wt.getOrCreateInstance(h).toggle()}),x(wt);const Fe=".bs.swipe",Ze=`touchstart${Fe}`,$e=`touchmove${Fe}`,dt=`touchend${Fe}`,tt=`pointerdown${Fe}`,nt=`pointerup${Fe}`,Tt={endCallback:null,leftCallback:null,rightCallback:null},D={endCallback:"(function|null)",leftCallback:"(function|null)",rightCallback:"(function|null)"};class w extends Oe{constructor(h,v){super(),this._element=h,h&&w.isSupported()&&(this._config=this._getConfig(v),this._deltaX=0,this._supportPointerEvents=!!window.PointerEvent,this._initEvents())}static get Default(){return Tt}static get DefaultType(){return D}static get NAME(){return"swipe"}dispose(){I.off(this._element,Fe)}_start(h){this._supportPointerEvents?this._eventIsPointerPenTouch(h)&&(this._deltaX=h.clientX):this._deltaX=h.touches[0].clientX}_end(h){this._eventIsPointerPenTouch(h)&&(this._deltaX=h.clientX-this._deltaX),this._handleSwipe(),p(this._config.endCallback)}_move(h){this._deltaX=h.touches&&h.touches.length>1?0:h.touches[0].clientX-this._deltaX}_handleSwipe(){const h=Math.abs(this._deltaX);if(h<=40)return;const v=h/this._deltaX;this._deltaX=0,v&&p(v>0?this._config.rightCallback:this._config.leftCallback)}_initEvents(){this._supportPointerEvents?(I.on(this._element,tt,h=>this._start(h)),I.on(this._element,nt,h=>this._end(h)),this._element.classList.add("pointer-event")):(I.on(this._element,Ze,h=>this._start(h)),I.on(this._element,$e,h=>this._move(h)),I.on(this._element,dt,h=>this._end(h)))}_eventIsPointerPenTouch(h){return this._supportPointerEvents&&(h.pointerType==="pen"||h.pointerType==="touch")}static isSupported(){return"ontouchstart"in document.documentElement||navigator.maxTouchPoints>0}}const se=".bs.carousel",ce=".data-api",ve="next",fe="prev",Ye="left",je="right",be=`slide${se}`,Me=`slid${se}`,Ke=`keydown${se}`,ye=`mouseenter${se}`,It=`mouseleave${se}`,st=`dragstart${se}`,Ge=`load${se}${ce}`,Ue=`click${se}${ce}`,Be="carousel",O="active",ue=".active",De=".carousel-item",G=ue+De,N={ArrowLeft:je,ArrowRight:Ye},P={interval:5e3,keyboard:!0,pause:"hover",ride:!1,touch:!0,wrap:!0},H={interval:"(number|boolean)",keyboard:"boolean",pause:"(string|boolean)",ride:"(boolean|string)",touch:"boolean",wrap:"boolean"};class Y extends Q{constructor(h,v){super(h,v),this._interval=null,this._activeElement=null,this._isSliding=!1,this.touchTimeout=null,this._swipeHelper=null,this._indicatorsElement=ae.findOne(".carousel-indicators",this._element),this._addEventListeners(),this._config.ride===Be&&this.cycle()}static get Default(){return P}static get DefaultType(){return H}static get NAME(){return"carousel"}next(){this._slide(ve)}nextWhenVisible(){!document.hidden&&a(this._element)&&this.next()}prev(){this._slide(fe)}pause(){this._isSliding&&r(this._element),this._clearInterval()}cycle(){this._clearInterval(),this._updateInterval(),this._interval=setInterval(()=>this.nextWhenVisible(),this._config.interval)}_maybeEnableCycle(){this._config.ride&&(this._isSliding?I.one(this._element,Me,()=>this.cycle()):this.cycle())}to(h){const v=this._getItems();if(h>v.length-1||h<0)return;if(this._isSliding)return void I.one(this._element,Me,()=>this.to(h));const R=this._getItemIndex(this._getActive());if(R===h)return;const X=h>R?ve:fe;this._slide(X,v[h])}dispose(){this._swipeHelper&&this._swipeHelper.dispose(),super.dispose()}_configAfterMerge(h){return h.defaultInterval=h.interval,h}_addEventListeners(){this._config.keyboard&&I.on(this._element,Ke,h=>this._keydown(h)),this._config.pause==="hover"&&(I.on(this._element,ye,()=>this.pause()),I.on(this._element,It,()=>this._maybeEnableCycle())),this._config.touch&&w.isSupported()&&this._addTouchEventListeners()}_addTouchEventListeners(){for(const v of ae.find(".carousel-item img",this._element))I.on(v,st,R=>R.preventDefault());const h={leftCallback:()=>this._slide(this._directionToOrder(Ye)),rightCallback:()=>this._slide(this._directionToOrder(je)),endCallback:()=>{this._config.pause==="hover"&&(this.pause(),this.touchTimeout&&clearTimeout(this.touchTimeout),this.touchTimeout=setTimeout(()=>this._maybeEnableCycle(),500+this._config.interval))}};this._swipeHelper=new w(this._element,h)}_keydown(h){if(/input|textarea/i.test(h.target.tagName))return;const v=N[h.key];v&&(h.preventDefault(),this._slide(this._directionToOrder(v)))}_getItemIndex(h){return this._getItems().indexOf(h)}_setActiveIndicatorElement(h){if(!this._indicatorsElement)return;const v=ae.findOne(ue,this._indicatorsElement);v.classList.remove(O),v.removeAttribute("aria-current");const R=ae.findOne(`[data-bs-slide-to="${h}"]`,this._indicatorsElement);R&&(R.classList.add(O),R.setAttribute("aria-current","true"))}_updateInterval(){const h=this._activeElement||this._getActive();if(!h)return;const v=Number.parseInt(h.getAttribute("data-bs-interval"),10);this._config.interval=v||this._config.defaultInterval}_slide(h,v=null){if(this._isSliding)return;const R=this._getActive(),X=h===ve,q=v||E(this._getItems(),R,X,this._config.wrap);if(q===R)return;const oe=this._getItemIndex(q),de=Ce=>I.trigger(this._element,Ce,{relatedTarget:q,direction:this._orderToDirection(h),from:this._getItemIndex(R),to:oe});if(de(be).defaultPrevented||!R||!q)return;const Se=!!this._interval;this.pause(),this._isSliding=!0,this._setActiveIndicatorElement(oe),this._activeElement=q;const Ie=X?"carousel-item-start":"carousel-item-end",Ne=X?"carousel-item-next":"carousel-item-prev";q.classList.add(Ne),d(q),R.classList.add(Ie),q.classList.add(Ie),this._queueCallback(()=>{q.classList.remove(Ie,Ne),q.classList.add(O),R.classList.remove(O,Ne,Ie),this._isSliding=!1,de(Me)},R,this._isAnimated()),Se&&this.cycle()}_isAnimated(){return this._element.classList.contains("slide")}_getActive(){return ae.findOne(G,this._element)}_getItems(){return ae.find(De,this._element)}_clearInterval(){this._interval&&(clearInterval(this._interval),this._interval=null)}_directionToOrder(h){return _()?h===Ye?fe:ve:h===Ye?ve:fe}_orderToDirection(h){return _()?h===fe?Ye:je:h===fe?je:Ye}static jQueryInterface(h){return this.each(function(){const v=Y.getOrCreateInstance(this,h);if(typeof h!="number"){if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}}else v.to(h)})}}I.on(document,Ue,"[data-bs-slide], [data-bs-slide-to]",function(S){const h=ae.getElementFromSelector(this);if(!h||!h.classList.contains(Be))return;S.preventDefault();const v=Y.getOrCreateInstance(h),R=this.getAttribute("data-bs-slide-to");return R?(v.to(R),void v._maybeEnableCycle()):Ee.getDataAttribute(this,"slide")==="next"?(v.next(),void v._maybeEnableCycle()):(v.prev(),void v._maybeEnableCycle())}),I.on(window,Ge,()=>{const S=ae.find('[data-bs-ride="carousel"]');for(const h of S)Y.getOrCreateInstance(h)}),x(Y);const xe=".bs.collapse",ge=`show${xe}`,_e=`shown${xe}`,pe=`hide${xe}`,we=`hidden${xe}`,ze=`click${xe}.data-api`,He="show",mt="collapse",St="collapsing",ft=`:scope .${mt} .${mt}`,Mt='[data-bs-toggle="collapse"]',Vt={parent:null,toggle:!0},on={parent:"(null|element)",toggle:"boolean"};class tn extends Q{constructor(h,v){super(h,v),this._isTransitioning=!1,this._triggerArray=[];const R=ae.find(Mt);for(const X of R){const q=ae.getSelectorFromElement(X),oe=ae.find(q).filter(de=>de===this._element);q!==null&&oe.length&&this._triggerArray.push(X)}this._initializeChildren(),this._config.parent||this._addAriaAndCollapsedClass(this._triggerArray,this._isShown()),this._config.toggle&&this.toggle()}static get Default(){return Vt}static get DefaultType(){return on}static get NAME(){return"collapse"}toggle(){this._isShown()?this.hide():this.show()}show(){if(this._isTransitioning||this._isShown())return;let h=[];if(this._config.parent&&(h=this._getFirstLevelChildren(".collapse.show, .collapse.collapsing").filter(X=>X!==this._element).map(X=>tn.getOrCreateInstance(X,{toggle:!1}))),h.length&&h[0]._isTransitioning||I.trigger(this._element,ge).defaultPrevented)return;for(const X of h)X.hide();const v=this._getDimension();this._element.classList.remove(mt),this._element.classList.add(St),this._element.style[v]=0,this._addAriaAndCollapsedClass(this._triggerArray,!0),this._isTransitioning=!0;const R=`scroll${v[0].toUpperCase()+v.slice(1)}`;this._queueCallback(()=>{this._isTransitioning=!1,this._element.classList.remove(St),this._element.classList.add(mt,He),this._element.style[v]="",I.trigger(this._element,_e)},this._element,!0),this._element.style[v]=`${this._element[R]}px`}hide(){if(this._isTransitioning||!this._isShown()||I.trigger(this._element,pe).defaultPrevented)return;const h=this._getDimension();this._element.style[h]=`${this._element.getBoundingClientRect()[h]}px`,d(this._element),this._element.classList.add(St),this._element.classList.remove(mt,He);for(const v of this._triggerArray){const R=ae.getElementFromSelector(v);R&&!this._isShown(R)&&this._addAriaAndCollapsedClass([v],!1)}this._isTransitioning=!0,this._element.style[h]="",this._queueCallback(()=>{this._isTransitioning=!1,this._element.classList.remove(St),this._element.classList.add(mt),I.trigger(this._element,we)},this._element,!0)}_isShown(h=this._element){return h.classList.contains(He)}_configAfterMerge(h){return h.toggle=!!h.toggle,h.parent=o(h.parent),h}_getDimension(){return this._element.classList.contains("collapse-horizontal")?"width":"height"}_initializeChildren(){if(!this._config.parent)return;const h=this._getFirstLevelChildren(Mt);for(const v of h){const R=ae.getElementFromSelector(v);R&&this._addAriaAndCollapsedClass([v],this._isShown(R))}}_getFirstLevelChildren(h){const v=ae.find(ft,this._config.parent);return ae.find(h,this._config.parent).filter(R=>!v.includes(R))}_addAriaAndCollapsedClass(h,v){if(h.length)for(const R of h)R.classList.toggle("collapsed",!v),R.setAttribute("aria-expanded",v)}static jQueryInterface(h){const v={};return typeof h=="string"&&/show|hide/.test(h)&&(v.toggle=!1),this.each(function(){const R=tn.getOrCreateInstance(this,v);if(typeof h=="string"){if(R[h]===void 0)throw new TypeError(`No method named "${h}"`);R[h]()}})}}I.on(document,ze,Mt,function(S){(S.target.tagName==="A"||S.delegateTarget&&S.delegateTarget.tagName==="A")&&S.preventDefault();for(const h of ae.getMultipleElementsFromSelector(this))tn.getOrCreateInstance(h,{toggle:!1}).toggle()}),x(tn);var Xt="top",an="bottom",ln="right",C="left",Z="auto",ee=[Xt,an,ln,C],ne="start",te="end",Le="clippingParents",Ve="viewport",qe="popper",Qe="reference",ut=ee.reduce(function(S,h){return S.concat([h+"-"+ne,h+"-"+te])},[]),it=[].concat(ee,[Z]).reduce(function(S,h){return S.concat([h,h+"-"+ne,h+"-"+te])},[]),at="beforeRead",Gt="read",pn="afterRead",Zt="beforeMain",Fn="main",Ft="afterMain",ht="beforeWrite",Ur="write",Ot="afterWrite",ai=[at,Gt,pn,Zt,Fn,Ft,ht,Ur,Ot];function Pn(S){return S?(S.nodeName||"").toLowerCase():null}function nn(S){if(S==null)return window;if(S.toString()!=="[object Window]"){var h=S.ownerDocument;return h&&h.defaultView||window}return S}function Xn(S){return S instanceof nn(S).Element||S instanceof Element}function At(S){return S instanceof nn(S).HTMLElement||S instanceof HTMLElement}function jn(S){return typeof ShadowRoot<"u"&&(S instanceof nn(S).ShadowRoot||S instanceof ShadowRoot)}const er={name:"applyStyles",enabled:!0,phase:"write",fn:function(S){var h=S.state;Object.keys(h.elements).forEach(function(v){var R=h.styles[v]||{},X=h.attributes[v]||{},q=h.elements[v];At(q)&&Pn(q)&&(Object.assign(q.style,R),Object.keys(X).forEach(function(oe){var de=X[oe];de===!1?q.removeAttribute(oe):q.setAttribute(oe,de===!0?"":de)}))})},effect:function(S){var h=S.state,v={popper:{position:h.options.strategy,left:"0",top:"0",margin:"0"},arrow:{position:"absolute"},reference:{}};return Object.assign(h.elements.popper.style,v.popper),h.styles=v,h.elements.arrow&&Object.assign(h.elements.arrow.style,v.arrow),function(){Object.keys(h.elements).forEach(function(R){var X=h.elements[R],q=h.attributes[R]||{},oe=Object.keys(h.styles.hasOwnProperty(R)?h.styles[R]:v[R]).reduce(function(de,Se){return de[Se]="",de},{});At(X)&&Pn(X)&&(Object.assign(X.style,oe),Object.keys(q).forEach(function(de){X.removeAttribute(de)}))})}},requires:["computeStyles"]};function Wt(S){return S.split("-")[0]}var qn=Math.max,Dr=Math.min,gi=Math.round;function Oa(){var S=navigator.userAgentData;return S!=null&&S.brands&&Array.isArray(S.brands)?S.brands.map(function(h){return h.brand+"/"+h.version}).join(" "):navigator.userAgent}function $c(){return!/^((?!chrome|android).)*safari/i.test(Oa())}function Ir(S,h,v){h===void 0&&(h=!1),v===void 0&&(v=!1);var R=S.getBoundingClientRect(),X=1,q=1;h&&At(S)&&(X=S.offsetWidth>0&&gi(R.width)/S.offsetWidth||1,q=S.offsetHeight>0&&gi(R.height)/S.offsetHeight||1);var oe=(Xn(S)?nn(S):window).visualViewport,de=!$c()&&v,Se=(R.left+(de&&oe?oe.offsetLeft:0))/X,Ie=(R.top+(de&&oe?oe.offsetTop:0))/q,Ne=R.width/X,Ce=R.height/q;return{width:Ne,height:Ce,top:Ie,right:Se+Ne,bottom:Ie+Ce,left:Se,x:Se,y:Ie}}function Na(S){var h=Ir(S),v=S.offsetWidth,R=S.offsetHeight;return Math.abs(h.width-v)<=1&&(v=h.width),Math.abs(h.height-R)<=1&&(R=h.height),{x:S.offsetLeft,y:S.offsetTop,width:v,height:R}}function Xc(S,h){var v=h.getRootNode&&h.getRootNode();if(S.contains(h))return!0;if(v&&jn(v)){var R=h;do{if(R&&S.isSameNode(R))return!0;R=R.parentNode||R.host}while(R)}return!1}function _i(S){return nn(S).getComputedStyle(S)}function Op(S){return["table","td","th"].indexOf(Pn(S))>=0}function Pi(S){return((Xn(S)?S.ownerDocument:S.document)||window.document).documentElement}function fo(S){return Pn(S)==="html"?S:S.assignedSlot||S.parentNode||(jn(S)?S.host:null)||Pi(S)}function jc(S){return At(S)&&_i(S).position!=="fixed"?S.offsetParent:null}function Ms(S){for(var h=nn(S),v=jc(S);v&&Op(v)&&_i(v).position==="static";)v=jc(v);return v&&(Pn(v)==="html"||Pn(v)==="body"&&_i(v).position==="static")?h:v||function(R){var X=/firefox/i.test(Oa());if(/Trident/i.test(Oa())&&At(R)&&_i(R).position==="fixed")return null;var q=fo(R);for(jn(q)&&(q=q.host);At(q)&&["html","body"].indexOf(Pn(q))<0;){var oe=_i(q);if(oe.transform!=="none"||oe.perspective!=="none"||oe.contain==="paint"||["transform","perspective"].indexOf(oe.willChange)!==-1||X&&oe.willChange==="filter"||X&&oe.filter&&oe.filter!=="none")return q;q=q.parentNode}return null}(S)||h}function Fa(S){return["top","bottom"].indexOf(S)>=0?"x":"y"}function Es(S,h,v){return qn(S,Dr(h,v))}function qc(S){return Object.assign({},{top:0,right:0,bottom:0,left:0},S)}function Yc(S,h){return h.reduce(function(v,R){return v[R]=S,v},{})}const Zc={name:"arrow",enabled:!0,phase:"main",fn:function(S){var h,v=S.state,R=S.name,X=S.options,q=v.elements.arrow,oe=v.modifiersData.popperOffsets,de=Wt(v.placement),Se=Fa(de),Ie=[C,ln].indexOf(de)>=0?"height":"width";if(q&&oe){var Ne=function(Ut,Ct){return qc(typeof(Ut=typeof Ut=="function"?Ut(Object.assign({},Ct.rects,{placement:Ct.placement})):Ut)!="number"?Ut:Yc(Ut,ee))}(X.padding,v),Ce=Na(q),pt=Se==="y"?Xt:C,Je=Se==="y"?an:ln,lt=v.rects.reference[Ie]+v.rects.reference[Se]-oe[Se]-v.rects.popper[Ie],rt=oe[Se]-v.rects.reference[Se],ct=Ms(q),Pt=ct?Se==="y"?ct.clientHeight||0:ct.clientWidth||0:0,Bt=lt/2-rt/2,yt=Ne[pt],Et=Pt-Ce[Ie]-Ne[Je],gt=Pt/2-Ce[Ie]/2+Bt,bt=Es(yt,gt,Et),Rt=Se;v.modifiersData[R]=((h={})[Rt]=bt,h.centerOffset=bt-gt,h)}},effect:function(S){var h=S.state,v=S.options.element,R=v===void 0?"[data-popper-arrow]":v;R!=null&&(typeof R!="string"||(R=h.elements.popper.querySelector(R)))&&Xc(h.elements.popper,R)&&(h.elements.arrow=R)},requires:["popperOffsets"],requiresIfExists:["preventOverflow"]};function Or(S){return S.split("-")[1]}var Np={top:"auto",right:"auto",bottom:"auto",left:"auto"};function Kc(S){var h,v=S.popper,R=S.popperRect,X=S.placement,q=S.variation,oe=S.offsets,de=S.position,Se=S.gpuAcceleration,Ie=S.adaptive,Ne=S.roundOffsets,Ce=S.isFixed,pt=oe.x,Je=pt===void 0?0:pt,lt=oe.y,rt=lt===void 0?0:lt,ct=typeof Ne=="function"?Ne({x:Je,y:rt}):{x:Je,y:rt};Je=ct.x,rt=ct.y;var Pt=oe.hasOwnProperty("x"),Bt=oe.hasOwnProperty("y"),yt=C,Et=Xt,gt=window;if(Ie){var bt=Ms(v),Rt="clientHeight",Ut="clientWidth";bt===nn(v)&&_i(bt=Pi(v)).position!=="static"&&de==="absolute"&&(Rt="scrollHeight",Ut="scrollWidth"),(X===Xt||(X===C||X===ln)&&q===te)&&(Et=an,rt-=(Ce&&bt===gt&&gt.visualViewport?gt.visualViewport.height:bt[Rt])-R.height,rt*=Se?1:-1),X!==C&&(X!==Xt&&X!==an||q!==te)||(yt=ln,Je-=(Ce&&bt===gt&&gt.visualViewport?gt.visualViewport.width:bt[Ut])-R.width,Je*=Se?1:-1)}var Ct,Kt=Object.assign({position:de},Ie&&Np),Un=Ne===!0?function(Zn,xn){var kn=Zn.x,zn=Zn.y,jt=xn.devicePixelRatio||1;return{x:gi(kn*jt)/jt||0,y:gi(zn*jt)/jt||0}}({x:Je,y:rt},nn(v)):{x:Je,y:rt};return Je=Un.x,rt=Un.y,Se?Object.assign({},Kt,((Ct={})[Et]=Bt?"0":"",Ct[yt]=Pt?"0":"",Ct.transform=(gt.devicePixelRatio||1)<=1?"translate("+Je+"px, "+rt+"px)":"translate3d("+Je+"px, "+rt+"px, 0)",Ct)):Object.assign({},Kt,((h={})[Et]=Bt?rt+"px":"",h[yt]=Pt?Je+"px":"",h.transform="",h))}const Ba={name:"computeStyles",enabled:!0,phase:"beforeWrite",fn:function(S){var h=S.state,v=S.options,R=v.gpuAcceleration,X=R===void 0||R,q=v.adaptive,oe=q===void 0||q,de=v.roundOffsets,Se=de===void 0||de,Ie={placement:Wt(h.placement),variation:Or(h.placement),popper:h.elements.popper,popperRect:h.rects.popper,gpuAcceleration:X,isFixed:h.options.strategy==="fixed"};h.modifiersData.popperOffsets!=null&&(h.styles.popper=Object.assign({},h.styles.popper,Kc(Object.assign({},Ie,{offsets:h.modifiersData.popperOffsets,position:h.options.strategy,adaptive:oe,roundOffsets:Se})))),h.modifiersData.arrow!=null&&(h.styles.arrow=Object.assign({},h.styles.arrow,Kc(Object.assign({},Ie,{offsets:h.modifiersData.arrow,position:"absolute",adaptive:!1,roundOffsets:Se})))),h.attributes.popper=Object.assign({},h.attributes.popper,{"data-popper-placement":h.placement})},data:{}};var po={passive:!0};const ka={name:"eventListeners",enabled:!0,phase:"write",fn:function(){},effect:function(S){var h=S.state,v=S.instance,R=S.options,X=R.scroll,q=X===void 0||X,oe=R.resize,de=oe===void 0||oe,Se=nn(h.elements.popper),Ie=[].concat(h.scrollParents.reference,h.scrollParents.popper);return q&&Ie.forEach(function(Ne){Ne.addEventListener("scroll",v.update,po)}),de&&Se.addEventListener("resize",v.update,po),function(){q&&Ie.forEach(function(Ne){Ne.removeEventListener("scroll",v.update,po)}),de&&Se.removeEventListener("resize",v.update,po)}},data:{}};var Fp={left:"right",right:"left",bottom:"top",top:"bottom"};function mo(S){return S.replace(/left|right|bottom|top/g,function(h){return Fp[h]})}var Bp={start:"end",end:"start"};function Jc(S){return S.replace(/start|end/g,function(h){return Bp[h]})}function za(S){var h=nn(S);return{scrollLeft:h.pageXOffset,scrollTop:h.pageYOffset}}function Ha(S){return Ir(Pi(S)).left+za(S).scrollLeft}function Ga(S){var h=_i(S),v=h.overflow,R=h.overflowX,X=h.overflowY;return/auto|scroll|overlay|hidden/.test(v+X+R)}function Qc(S){return["html","body","#document"].indexOf(Pn(S))>=0?S.ownerDocument.body:At(S)&&Ga(S)?S:Qc(fo(S))}function ws(S,h){var v;h===void 0&&(h=[]);var R=Qc(S),X=R===((v=S.ownerDocument)==null?void 0:v.body),q=nn(R),oe=X?[q].concat(q.visualViewport||[],Ga(R)?R:[]):R,de=h.concat(oe);return X?de:de.concat(ws(fo(oe)))}function Va(S){return Object.assign({},S,{left:S.x,top:S.y,right:S.x+S.width,bottom:S.y+S.height})}function eu(S,h,v){return h===Ve?Va(function(R,X){var q=nn(R),oe=Pi(R),de=q.visualViewport,Se=oe.clientWidth,Ie=oe.clientHeight,Ne=0,Ce=0;if(de){Se=de.width,Ie=de.height;var pt=$c();(pt||!pt&&X==="fixed")&&(Ne=de.offsetLeft,Ce=de.offsetTop)}return{width:Se,height:Ie,x:Ne+Ha(R),y:Ce}}(S,v)):Xn(h)?function(R,X){var q=Ir(R,!1,X==="fixed");return q.top=q.top+R.clientTop,q.left=q.left+R.clientLeft,q.bottom=q.top+R.clientHeight,q.right=q.left+R.clientWidth,q.width=R.clientWidth,q.height=R.clientHeight,q.x=q.left,q.y=q.top,q}(h,v):Va(function(R){var X,q=Pi(R),oe=za(R),de=(X=R.ownerDocument)==null?void 0:X.body,Se=qn(q.scrollWidth,q.clientWidth,de?de.scrollWidth:0,de?de.clientWidth:0),Ie=qn(q.scrollHeight,q.clientHeight,de?de.scrollHeight:0,de?de.clientHeight:0),Ne=-oe.scrollLeft+Ha(R),Ce=-oe.scrollTop;return _i(de||q).direction==="rtl"&&(Ne+=qn(q.clientWidth,de?de.clientWidth:0)-Se),{width:Se,height:Ie,x:Ne,y:Ce}}(Pi(S)))}function tu(S){var h,v=S.reference,R=S.element,X=S.placement,q=X?Wt(X):null,oe=X?Or(X):null,de=v.x+v.width/2-R.width/2,Se=v.y+v.height/2-R.height/2;switch(q){case Xt:h={x:de,y:v.y-R.height};break;case an:h={x:de,y:v.y+v.height};break;case ln:h={x:v.x+v.width,y:Se};break;case C:h={x:v.x-R.width,y:Se};break;default:h={x:v.x,y:v.y}}var Ie=q?Fa(q):null;if(Ie!=null){var Ne=Ie==="y"?"height":"width";switch(oe){case ne:h[Ie]=h[Ie]-(v[Ne]/2-R[Ne]/2);break;case te:h[Ie]=h[Ie]+(v[Ne]/2-R[Ne]/2)}}return h}function Nr(S,h){h===void 0&&(h={});var v=h,R=v.placement,X=R===void 0?S.placement:R,q=v.strategy,oe=q===void 0?S.strategy:q,de=v.boundary,Se=de===void 0?Le:de,Ie=v.rootBoundary,Ne=Ie===void 0?Ve:Ie,Ce=v.elementContext,pt=Ce===void 0?qe:Ce,Je=v.altBoundary,lt=Je!==void 0&&Je,rt=v.padding,ct=rt===void 0?0:rt,Pt=qc(typeof ct!="number"?ct:Yc(ct,ee)),Bt=pt===qe?Qe:qe,yt=S.rects.popper,Et=S.elements[lt?Bt:pt],gt=function(xn,kn,zn,jt){var li=kn==="clippingParents"?function(Nt){var yn=ws(fo(Nt)),Hn=["absolute","fixed"].indexOf(_i(Nt).position)>=0&&At(Nt)?Ms(Nt):Nt;return Xn(Hn)?yn.filter(function(Di){return Xn(Di)&&Xc(Di,Hn)&&Pn(Di)!=="body"}):[]}(xn):[].concat(kn),ci=[].concat(li,[zn]),kr=ci[0],cn=ci.reduce(function(Nt,yn){var Hn=eu(xn,yn,jt);return Nt.top=qn(Hn.top,Nt.top),Nt.right=Dr(Hn.right,Nt.right),Nt.bottom=Dr(Hn.bottom,Nt.bottom),Nt.left=qn(Hn.left,Nt.left),Nt},eu(xn,kr,jt));return cn.width=cn.right-cn.left,cn.height=cn.bottom-cn.top,cn.x=cn.left,cn.y=cn.top,cn}(Xn(Et)?Et:Et.contextElement||Pi(S.elements.popper),Se,Ne,oe),bt=Ir(S.elements.reference),Rt=tu({reference:bt,element:yt,strategy:"absolute",placement:X}),Ut=Va(Object.assign({},yt,Rt)),Ct=pt===qe?Ut:bt,Kt={top:gt.top-Ct.top+Pt.top,bottom:Ct.bottom-gt.bottom+Pt.bottom,left:gt.left-Ct.left+Pt.left,right:Ct.right-gt.right+Pt.right},Un=S.modifiersData.offset;if(pt===qe&&Un){var Zn=Un[X];Object.keys(Kt).forEach(function(xn){var kn=[ln,an].indexOf(xn)>=0?1:-1,zn=[Xt,an].indexOf(xn)>=0?"y":"x";Kt[xn]+=Zn[zn]*kn})}return Kt}function kp(S,h){h===void 0&&(h={});var v=h,R=v.placement,X=v.boundary,q=v.rootBoundary,oe=v.padding,de=v.flipVariations,Se=v.allowedAutoPlacements,Ie=Se===void 0?it:Se,Ne=Or(R),Ce=Ne?de?ut:ut.filter(function(lt){return Or(lt)===Ne}):ee,pt=Ce.filter(function(lt){return Ie.indexOf(lt)>=0});pt.length===0&&(pt=Ce);var Je=pt.reduce(function(lt,rt){return lt[rt]=Nr(S,{placement:rt,boundary:X,rootBoundary:q,padding:oe})[Wt(rt)],lt},{});return Object.keys(Je).sort(function(lt,rt){return Je[lt]-Je[rt]})}const nu={name:"flip",enabled:!0,phase:"main",fn:function(S){var h=S.state,v=S.options,R=S.name;if(!h.modifiersData[R]._skip){for(var X=v.mainAxis,q=X===void 0||X,oe=v.altAxis,de=oe===void 0||oe,Se=v.fallbackPlacements,Ie=v.padding,Ne=v.boundary,Ce=v.rootBoundary,pt=v.altBoundary,Je=v.flipVariations,lt=Je===void 0||Je,rt=v.allowedAutoPlacements,ct=h.options.placement,Pt=Wt(ct),Bt=Se||(Pt!==ct&&lt?function(Nt){if(Wt(Nt)===Z)return[];var yn=mo(Nt);return[Jc(Nt),yn,Jc(yn)]}(ct):[mo(ct)]),yt=[ct].concat(Bt).reduce(function(Nt,yn){return Nt.concat(Wt(yn)===Z?kp(h,{placement:yn,boundary:Ne,rootBoundary:Ce,padding:Ie,flipVariations:lt,allowedAutoPlacements:rt}):yn)},[]),Et=h.rects.reference,gt=h.rects.popper,bt=new Map,Rt=!0,Ut=yt[0],Ct=0;Ct<yt.length;Ct++){var Kt=yt[Ct],Un=Wt(Kt),Zn=Or(Kt)===ne,xn=[Xt,an].indexOf(Un)>=0,kn=xn?"width":"height",zn=Nr(h,{placement:Kt,boundary:Ne,rootBoundary:Ce,altBoundary:pt,padding:Ie}),jt=xn?Zn?ln:C:Zn?an:Xt;Et[kn]>gt[kn]&&(jt=mo(jt));var li=mo(jt),ci=[];if(q&&ci.push(zn[Un]<=0),de&&ci.push(zn[jt]<=0,zn[li]<=0),ci.every(function(Nt){return Nt})){Ut=Kt,Rt=!1;break}bt.set(Kt,ci)}if(Rt)for(var kr=function(Nt){var yn=yt.find(function(Hn){var Di=bt.get(Hn);if(Di)return Di.slice(0,Nt).every(function(Eo){return Eo})});if(yn)return Ut=yn,"break"},cn=lt?3:1;cn>0&&kr(cn)!=="break";cn--);h.placement!==Ut&&(h.modifiersData[R]._skip=!0,h.placement=Ut,h.reset=!0)}},requiresIfExists:["offset"],data:{_skip:!1}};function iu(S,h,v){return v===void 0&&(v={x:0,y:0}),{top:S.top-h.height-v.y,right:S.right-h.width+v.x,bottom:S.bottom-h.height+v.y,left:S.left-h.width-v.x}}function ru(S){return[Xt,ln,an,C].some(function(h){return S[h]>=0})}const su={name:"hide",enabled:!0,phase:"main",requiresIfExists:["preventOverflow"],fn:function(S){var h=S.state,v=S.name,R=h.rects.reference,X=h.rects.popper,q=h.modifiersData.preventOverflow,oe=Nr(h,{elementContext:"reference"}),de=Nr(h,{altBoundary:!0}),Se=iu(oe,R),Ie=iu(de,X,q),Ne=ru(Se),Ce=ru(Ie);h.modifiersData[v]={referenceClippingOffsets:Se,popperEscapeOffsets:Ie,isReferenceHidden:Ne,hasPopperEscaped:Ce},h.attributes.popper=Object.assign({},h.attributes.popper,{"data-popper-reference-hidden":Ne,"data-popper-escaped":Ce})}},ou={name:"offset",enabled:!0,phase:"main",requires:["popperOffsets"],fn:function(S){var h=S.state,v=S.options,R=S.name,X=v.offset,q=X===void 0?[0,0]:X,oe=it.reduce(function(Ne,Ce){return Ne[Ce]=function(pt,Je,lt){var rt=Wt(pt),ct=[C,Xt].indexOf(rt)>=0?-1:1,Pt=typeof lt=="function"?lt(Object.assign({},Je,{placement:pt})):lt,Bt=Pt[0],yt=Pt[1];return Bt=Bt||0,yt=(yt||0)*ct,[C,ln].indexOf(rt)>=0?{x:yt,y:Bt}:{x:Bt,y:yt}}(Ce,h.rects,q),Ne},{}),de=oe[h.placement],Se=de.x,Ie=de.y;h.modifiersData.popperOffsets!=null&&(h.modifiersData.popperOffsets.x+=Se,h.modifiersData.popperOffsets.y+=Ie),h.modifiersData[R]=oe}},Wa={name:"popperOffsets",enabled:!0,phase:"read",fn:function(S){var h=S.state,v=S.name;h.modifiersData[v]=tu({reference:h.rects.reference,element:h.rects.popper,strategy:"absolute",placement:h.placement})},data:{}},au={name:"preventOverflow",enabled:!0,phase:"main",fn:function(S){var h=S.state,v=S.options,R=S.name,X=v.mainAxis,q=X===void 0||X,oe=v.altAxis,de=oe!==void 0&&oe,Se=v.boundary,Ie=v.rootBoundary,Ne=v.altBoundary,Ce=v.padding,pt=v.tether,Je=pt===void 0||pt,lt=v.tetherOffset,rt=lt===void 0?0:lt,ct=Nr(h,{boundary:Se,rootBoundary:Ie,padding:Ce,altBoundary:Ne}),Pt=Wt(h.placement),Bt=Or(h.placement),yt=!Bt,Et=Fa(Pt),gt=Et==="x"?"y":"x",bt=h.modifiersData.popperOffsets,Rt=h.rects.reference,Ut=h.rects.popper,Ct=typeof rt=="function"?rt(Object.assign({},h.rects,{placement:h.placement})):rt,Kt=typeof Ct=="number"?{mainAxis:Ct,altAxis:Ct}:Object.assign({mainAxis:0,altAxis:0},Ct),Un=h.modifiersData.offset?h.modifiersData.offset[h.placement]:null,Zn={x:0,y:0};if(bt){if(q){var xn,kn=Et==="y"?Xt:C,zn=Et==="y"?an:ln,jt=Et==="y"?"height":"width",li=bt[Et],ci=li+ct[kn],kr=li-ct[zn],cn=Je?-Ut[jt]/2:0,Nt=Bt===ne?Rt[jt]:Ut[jt],yn=Bt===ne?-Ut[jt]:-Rt[jt],Hn=h.elements.arrow,Di=Je&&Hn?Na(Hn):{width:0,height:0},Eo=h.modifiersData["arrow#persistent"]?h.modifiersData["arrow#persistent"].padding:{top:0,right:0,bottom:0,left:0},ju=Eo[kn],qu=Eo[zn],wo=Es(0,Rt[jt],Di[jt]),pg=yt?Rt[jt]/2-cn-wo-ju-Kt.mainAxis:Nt-wo-ju-Kt.mainAxis,mg=yt?-Rt[jt]/2+cn+wo+qu+Kt.mainAxis:yn+wo+qu+Kt.mainAxis,il=h.elements.arrow&&Ms(h.elements.arrow),gg=il?Et==="y"?il.clientTop||0:il.clientLeft||0:0,Yu=(xn=Un==null?void 0:Un[Et])!=null?xn:0,_g=li+mg-Yu,Zu=Es(Je?Dr(ci,li+pg-Yu-gg):ci,li,Je?qn(kr,_g):kr);bt[Et]=Zu,Zn[Et]=Zu-li}if(de){var Ku,vg=Et==="x"?Xt:C,xg=Et==="x"?an:ln,lr=bt[gt],To=gt==="y"?"height":"width",Ju=lr+ct[vg],Qu=lr-ct[xg],rl=[Xt,C].indexOf(Pt)!==-1,eh=(Ku=Un==null?void 0:Un[gt])!=null?Ku:0,th=rl?Ju:lr-Rt[To]-Ut[To]-eh+Kt.altAxis,nh=rl?lr+Rt[To]+Ut[To]-eh-Kt.altAxis:Qu,ih=Je&&rl?function(yg,bg,sl){var rh=Es(yg,bg,sl);return rh>sl?sl:rh}(th,lr,nh):Es(Je?th:Ju,lr,Je?nh:Qu);bt[gt]=ih,Zn[gt]=ih-lr}h.modifiersData[R]=Zn}},requiresIfExists:["offset"]};function zp(S,h,v){v===void 0&&(v=!1);var R,X,q=At(h),oe=At(h)&&function(Ce){var pt=Ce.getBoundingClientRect(),Je=gi(pt.width)/Ce.offsetWidth||1,lt=gi(pt.height)/Ce.offsetHeight||1;return Je!==1||lt!==1}(h),de=Pi(h),Se=Ir(S,oe,v),Ie={scrollLeft:0,scrollTop:0},Ne={x:0,y:0};return(q||!q&&!v)&&((Pn(h)!=="body"||Ga(de))&&(Ie=(R=h)!==nn(R)&&At(R)?{scrollLeft:(X=R).scrollLeft,scrollTop:X.scrollTop}:za(R)),At(h)?((Ne=Ir(h,!0)).x+=h.clientLeft,Ne.y+=h.clientTop):de&&(Ne.x=Ha(de))),{x:Se.left+Ie.scrollLeft-Ne.x,y:Se.top+Ie.scrollTop-Ne.y,width:Se.width,height:Se.height}}function Hp(S){var h=new Map,v=new Set,R=[];function X(q){v.add(q.name),[].concat(q.requires||[],q.requiresIfExists||[]).forEach(function(oe){if(!v.has(oe)){var de=h.get(oe);de&&X(de)}}),R.push(q)}return S.forEach(function(q){h.set(q.name,q)}),S.forEach(function(q){v.has(q.name)||X(q)}),R}var lu={placement:"bottom",modifiers:[],strategy:"absolute"};function cu(){for(var S=arguments.length,h=new Array(S),v=0;v<S;v++)h[v]=arguments[v];return!h.some(function(R){return!(R&&typeof R.getBoundingClientRect=="function")})}function go(S){S===void 0&&(S={});var h=S,v=h.defaultModifiers,R=v===void 0?[]:v,X=h.defaultOptions,q=X===void 0?lu:X;return function(oe,de,Se){Se===void 0&&(Se=q);var Ie,Ne,Ce={placement:"bottom",orderedModifiers:[],options:Object.assign({},lu,q),modifiersData:{},elements:{reference:oe,popper:de},attributes:{},styles:{}},pt=[],Je=!1,lt={state:Ce,setOptions:function(ct){var Pt=typeof ct=="function"?ct(Ce.options):ct;rt(),Ce.options=Object.assign({},q,Ce.options,Pt),Ce.scrollParents={reference:Xn(oe)?ws(oe):oe.contextElement?ws(oe.contextElement):[],popper:ws(de)};var Bt,yt,Et=function(gt){var bt=Hp(gt);return ai.reduce(function(Rt,Ut){return Rt.concat(bt.filter(function(Ct){return Ct.phase===Ut}))},[])}((Bt=[].concat(R,Ce.options.modifiers),yt=Bt.reduce(function(gt,bt){var Rt=gt[bt.name];return gt[bt.name]=Rt?Object.assign({},Rt,bt,{options:Object.assign({},Rt.options,bt.options),data:Object.assign({},Rt.data,bt.data)}):bt,gt},{}),Object.keys(yt).map(function(gt){return yt[gt]})));return Ce.orderedModifiers=Et.filter(function(gt){return gt.enabled}),Ce.orderedModifiers.forEach(function(gt){var bt=gt.name,Rt=gt.options,Ut=Rt===void 0?{}:Rt,Ct=gt.effect;if(typeof Ct=="function"){var Kt=Ct({state:Ce,name:bt,instance:lt,options:Ut});pt.push(Kt||function(){})}}),lt.update()},forceUpdate:function(){if(!Je){var ct=Ce.elements,Pt=ct.reference,Bt=ct.popper;if(cu(Pt,Bt)){Ce.rects={reference:zp(Pt,Ms(Bt),Ce.options.strategy==="fixed"),popper:Na(Bt)},Ce.reset=!1,Ce.placement=Ce.options.placement,Ce.orderedModifiers.forEach(function(Ct){return Ce.modifiersData[Ct.name]=Object.assign({},Ct.data)});for(var yt=0;yt<Ce.orderedModifiers.length;yt++)if(Ce.reset!==!0){var Et=Ce.orderedModifiers[yt],gt=Et.fn,bt=Et.options,Rt=bt===void 0?{}:bt,Ut=Et.name;typeof gt=="function"&&(Ce=gt({state:Ce,options:Rt,name:Ut,instance:lt})||Ce)}else Ce.reset=!1,yt=-1}}},update:(Ie=function(){return new Promise(function(ct){lt.forceUpdate(),ct(Ce)})},function(){return Ne||(Ne=new Promise(function(ct){Promise.resolve().then(function(){Ne=void 0,ct(Ie())})})),Ne}),destroy:function(){rt(),Je=!0}};if(!cu(oe,de))return lt;function rt(){pt.forEach(function(ct){return ct()}),pt=[]}return lt.setOptions(Se).then(function(ct){!Je&&Se.onFirstUpdate&&Se.onFirstUpdate(ct)}),lt}}var Gp=go(),Vp=go({defaultModifiers:[ka,Wa,Ba,er]}),$a=go({defaultModifiers:[ka,Wa,Ba,er,ou,nu,au,Zc,su]});const uu=Object.freeze(Object.defineProperty({__proto__:null,afterMain:Ft,afterRead:pn,afterWrite:Ot,applyStyles:er,arrow:Zc,auto:Z,basePlacements:ee,beforeMain:Zt,beforeRead:at,beforeWrite:ht,bottom:an,clippingParents:Le,computeStyles:Ba,createPopper:$a,createPopperBase:Gp,createPopperLite:Vp,detectOverflow:Nr,end:te,eventListeners:ka,flip:nu,hide:su,left:C,main:Fn,modifierPhases:ai,offset:ou,placements:it,popper:qe,popperGenerator:go,popperOffsets:Wa,preventOverflow:au,read:Gt,reference:Qe,right:ln,start:ne,top:Xt,variationPlacements:ut,viewport:Ve,write:Ur},Symbol.toStringTag,{value:"Module"})),hu="dropdown",tr=".bs.dropdown",Xa=".data-api",Wp="ArrowUp",du="ArrowDown",$p=`hide${tr}`,Xp=`hidden${tr}`,jp=`show${tr}`,qp=`shown${tr}`,fu=`click${tr}${Xa}`,pu=`keydown${tr}${Xa}`,Yp=`keyup${tr}${Xa}`,Fr="show",nr='[data-bs-toggle="dropdown"]:not(.disabled):not(:disabled)',Zp=`${nr}.${Fr}`,_o=".dropdown-menu",Kp=_()?"top-end":"top-start",Jp=_()?"top-start":"top-end",Qp=_()?"bottom-end":"bottom-start",em=_()?"bottom-start":"bottom-end",tm=_()?"left-start":"right-start",nm=_()?"right-start":"left-start",im={autoClose:!0,boundary:"clippingParents",display:"dynamic",offset:[0,2],popperConfig:null,reference:"toggle"},rm={autoClose:"(boolean|string)",boundary:"(string|element)",display:"string",offset:"(array|string|function)",popperConfig:"(null|object|function)",reference:"(string|element|object)"};class Yn extends Q{constructor(h,v){super(h,v),this._popper=null,this._parent=this._element.parentNode,this._menu=ae.next(this._element,_o)[0]||ae.prev(this._element,_o)[0]||ae.findOne(_o,this._parent),this._inNavbar=this._detectNavbar()}static get Default(){return im}static get DefaultType(){return rm}static get NAME(){return hu}toggle(){return this._isShown()?this.hide():this.show()}show(){if(l(this._element)||this._isShown())return;const h={relatedTarget:this._element};if(!I.trigger(this._element,jp,h).defaultPrevented){if(this._createPopper(),"ontouchstart"in document.documentElement&&!this._parent.closest(".navbar-nav"))for(const v of[].concat(...document.body.children))I.on(v,"mouseover",u);this._element.focus(),this._element.setAttribute("aria-expanded",!0),this._menu.classList.add(Fr),this._element.classList.add(Fr),I.trigger(this._element,qp,h)}}hide(){if(l(this._element)||!this._isShown())return;const h={relatedTarget:this._element};this._completeHide(h)}dispose(){this._popper&&this._popper.destroy(),super.dispose()}update(){this._inNavbar=this._detectNavbar(),this._popper&&this._popper.update()}_completeHide(h){if(!I.trigger(this._element,$p,h).defaultPrevented){if("ontouchstart"in document.documentElement)for(const v of[].concat(...document.body.children))I.off(v,"mouseover",u);this._popper&&this._popper.destroy(),this._menu.classList.remove(Fr),this._element.classList.remove(Fr),this._element.setAttribute("aria-expanded","false"),Ee.removeDataAttribute(this._menu,"popper"),I.trigger(this._element,Xp,h)}}_getConfig(h){if(typeof(h=super._getConfig(h)).reference=="object"&&!s(h.reference)&&typeof h.reference.getBoundingClientRect!="function")throw new TypeError(`${hu.toUpperCase()}: Option "reference" provided type "object" without a required "getBoundingClientRect" method.`);return h}_createPopper(){if(uu===void 0)throw new TypeError("Bootstrap's dropdowns require Popper (https://popper.js.org)");let h=this._element;this._config.reference==="parent"?h=this._parent:s(this._config.reference)?h=o(this._config.reference):typeof this._config.reference=="object"&&(h=this._config.reference);const v=this._getPopperConfig();this._popper=$a(h,this._menu,v)}_isShown(){return this._menu.classList.contains(Fr)}_getPlacement(){const h=this._parent;if(h.classList.contains("dropend"))return tm;if(h.classList.contains("dropstart"))return nm;if(h.classList.contains("dropup-center"))return"top";if(h.classList.contains("dropdown-center"))return"bottom";const v=getComputedStyle(this._menu).getPropertyValue("--bs-position").trim()==="end";return h.classList.contains("dropup")?v?Jp:Kp:v?em:Qp}_detectNavbar(){return this._element.closest(".navbar")!==null}_getOffset(){const{offset:h}=this._config;return typeof h=="string"?h.split(",").map(v=>Number.parseInt(v,10)):typeof h=="function"?v=>h(v,this._element):h}_getPopperConfig(){const h={placement:this._getPlacement(),modifiers:[{name:"preventOverflow",options:{boundary:this._config.boundary}},{name:"offset",options:{offset:this._getOffset()}}]};return(this._inNavbar||this._config.display==="static")&&(Ee.setDataAttribute(this._menu,"popper","static"),h.modifiers=[{name:"applyStyles",enabled:!1}]),{...h,...p(this._config.popperConfig,[h])}}_selectMenuItem({key:h,target:v}){const R=ae.find(".dropdown-menu .dropdown-item:not(.disabled):not(:disabled)",this._menu).filter(X=>a(X));R.length&&E(R,v,h===du,!R.includes(v)).focus()}static jQueryInterface(h){return this.each(function(){const v=Yn.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}static clearMenus(h){if(h.button===2||h.type==="keyup"&&h.key!=="Tab")return;const v=ae.find(Zp);for(const R of v){const X=Yn.getInstance(R);if(!X||X._config.autoClose===!1)continue;const q=h.composedPath(),oe=q.includes(X._menu);if(q.includes(X._element)||X._config.autoClose==="inside"&&!oe||X._config.autoClose==="outside"&&oe||X._menu.contains(h.target)&&(h.type==="keyup"&&h.key==="Tab"||/input|select|option|textarea|form/i.test(h.target.tagName)))continue;const de={relatedTarget:X._element};h.type==="click"&&(de.clickEvent=h),X._completeHide(de)}}static dataApiKeydownHandler(h){const v=/input|textarea/i.test(h.target.tagName),R=h.key==="Escape",X=[Wp,du].includes(h.key);if(!X&&!R||v&&!R)return;h.preventDefault();const q=this.matches(nr)?this:ae.prev(this,nr)[0]||ae.next(this,nr)[0]||ae.findOne(nr,h.delegateTarget.parentNode),oe=Yn.getOrCreateInstance(q);if(X)return h.stopPropagation(),oe.show(),void oe._selectMenuItem(h);oe._isShown()&&(h.stopPropagation(),oe.hide(),q.focus())}}I.on(document,pu,nr,Yn.dataApiKeydownHandler),I.on(document,pu,_o,Yn.dataApiKeydownHandler),I.on(document,fu,Yn.clearMenus),I.on(document,Yp,Yn.clearMenus),I.on(document,fu,nr,function(S){S.preventDefault(),Yn.getOrCreateInstance(this).toggle()}),x(Yn);const mu="backdrop",gu="show",_u=`mousedown.bs.${mu}`,sm={className:"modal-backdrop",clickCallback:null,isAnimated:!1,isVisible:!0,rootElement:"body"},om={className:"string",clickCallback:"(function|null)",isAnimated:"boolean",isVisible:"boolean",rootElement:"(element|string)"};class vu extends Oe{constructor(h){super(),this._config=this._getConfig(h),this._isAppended=!1,this._element=null}static get Default(){return sm}static get DefaultType(){return om}static get NAME(){return mu}show(h){if(!this._config.isVisible)return void p(h);this._append();const v=this._getElement();this._config.isAnimated&&d(v),v.classList.add(gu),this._emulateAnimation(()=>{p(h)})}hide(h){this._config.isVisible?(this._getElement().classList.remove(gu),this._emulateAnimation(()=>{this.dispose(),p(h)})):p(h)}dispose(){this._isAppended&&(I.off(this._element,_u),this._element.remove(),this._isAppended=!1)}_getElement(){if(!this._element){const h=document.createElement("div");h.className=this._config.className,this._config.isAnimated&&h.classList.add("fade"),this._element=h}return this._element}_configAfterMerge(h){return h.rootElement=o(h.rootElement),h}_append(){if(this._isAppended)return;const h=this._getElement();this._config.rootElement.append(h),I.on(h,_u,()=>{p(this._config.clickCallback)}),this._isAppended=!0}_emulateAnimation(h){g(h,this._getElement(),this._config.isAnimated)}}const vo=".bs.focustrap",am=`focusin${vo}`,lm=`keydown.tab${vo}`,xu="backward",cm={autofocus:!0,trapElement:null},um={autofocus:"boolean",trapElement:"element"};class yu extends Oe{constructor(h){super(),this._config=this._getConfig(h),this._isActive=!1,this._lastTabNavDirection=null}static get Default(){return cm}static get DefaultType(){return um}static get NAME(){return"focustrap"}activate(){this._isActive||(this._config.autofocus&&this._config.trapElement.focus(),I.off(document,vo),I.on(document,am,h=>this._handleFocusin(h)),I.on(document,lm,h=>this._handleKeydown(h)),this._isActive=!0)}deactivate(){this._isActive&&(this._isActive=!1,I.off(document,vo))}_handleFocusin(h){const{trapElement:v}=this._config;if(h.target===document||h.target===v||v.contains(h.target))return;const R=ae.focusableChildren(v);R.length===0?v.focus():this._lastTabNavDirection===xu?R[R.length-1].focus():R[0].focus()}_handleKeydown(h){h.key==="Tab"&&(this._lastTabNavDirection=h.shiftKey?xu:"forward")}}const bu=".fixed-top, .fixed-bottom, .is-fixed, .sticky-top",Su=".sticky-top",xo="padding-right",Mu="margin-right";class ja{constructor(){this._element=document.body}getWidth(){const h=document.documentElement.clientWidth;return Math.abs(window.innerWidth-h)}hide(){const h=this.getWidth();this._disableOverFlow(),this._setElementAttributes(this._element,xo,v=>v+h),this._setElementAttributes(bu,xo,v=>v+h),this._setElementAttributes(Su,Mu,v=>v-h)}reset(){this._resetElementAttributes(this._element,"overflow"),this._resetElementAttributes(this._element,xo),this._resetElementAttributes(bu,xo),this._resetElementAttributes(Su,Mu)}isOverflowing(){return this.getWidth()>0}_disableOverFlow(){this._saveInitialAttribute(this._element,"overflow"),this._element.style.overflow="hidden"}_setElementAttributes(h,v,R){const X=this.getWidth();this._applyManipulationCallback(h,q=>{if(q!==this._element&&window.innerWidth>q.clientWidth+X)return;this._saveInitialAttribute(q,v);const oe=window.getComputedStyle(q).getPropertyValue(v);q.style.setProperty(v,`${R(Number.parseFloat(oe))}px`)})}_saveInitialAttribute(h,v){const R=h.style.getPropertyValue(v);R&&Ee.setDataAttribute(h,v,R)}_resetElementAttributes(h,v){this._applyManipulationCallback(h,R=>{const X=Ee.getDataAttribute(R,v);X!==null?(Ee.removeDataAttribute(R,v),R.style.setProperty(v,X)):R.style.removeProperty(v)})}_applyManipulationCallback(h,v){if(s(h))v(h);else for(const R of ae.find(h,this._element))v(R)}}const Bn=".bs.modal",hm=`hide${Bn}`,dm=`hidePrevented${Bn}`,Eu=`hidden${Bn}`,wu=`show${Bn}`,fm=`shown${Bn}`,pm=`resize${Bn}`,mm=`click.dismiss${Bn}`,gm=`mousedown.dismiss${Bn}`,_m=`keydown.dismiss${Bn}`,vm=`click${Bn}.data-api`,Tu="modal-open",Au="show",qa="modal-static",xm={backdrop:!0,focus:!0,keyboard:!0},ym={backdrop:"(boolean|string)",focus:"boolean",keyboard:"boolean"};class ir extends Q{constructor(h,v){super(h,v),this._dialog=ae.findOne(".modal-dialog",this._element),this._backdrop=this._initializeBackDrop(),this._focustrap=this._initializeFocusTrap(),this._isShown=!1,this._isTransitioning=!1,this._scrollBar=new ja,this._addEventListeners()}static get Default(){return xm}static get DefaultType(){return ym}static get NAME(){return"modal"}toggle(h){return this._isShown?this.hide():this.show(h)}show(h){this._isShown||this._isTransitioning||I.trigger(this._element,wu,{relatedTarget:h}).defaultPrevented||(this._isShown=!0,this._isTransitioning=!0,this._scrollBar.hide(),document.body.classList.add(Tu),this._adjustDialog(),this._backdrop.show(()=>this._showElement(h)))}hide(){this._isShown&&!this._isTransitioning&&(I.trigger(this._element,hm).defaultPrevented||(this._isShown=!1,this._isTransitioning=!0,this._focustrap.deactivate(),this._element.classList.remove(Au),this._queueCallback(()=>this._hideModal(),this._element,this._isAnimated())))}dispose(){I.off(window,Bn),I.off(this._dialog,Bn),this._backdrop.dispose(),this._focustrap.deactivate(),super.dispose()}handleUpdate(){this._adjustDialog()}_initializeBackDrop(){return new vu({isVisible:!!this._config.backdrop,isAnimated:this._isAnimated()})}_initializeFocusTrap(){return new yu({trapElement:this._element})}_showElement(h){document.body.contains(this._element)||document.body.append(this._element),this._element.style.display="block",this._element.removeAttribute("aria-hidden"),this._element.setAttribute("aria-modal",!0),this._element.setAttribute("role","dialog"),this._element.scrollTop=0;const v=ae.findOne(".modal-body",this._dialog);v&&(v.scrollTop=0),d(this._element),this._element.classList.add(Au),this._queueCallback(()=>{this._config.focus&&this._focustrap.activate(),this._isTransitioning=!1,I.trigger(this._element,fm,{relatedTarget:h})},this._dialog,this._isAnimated())}_addEventListeners(){I.on(this._element,_m,h=>{h.key==="Escape"&&(this._config.keyboard?this.hide():this._triggerBackdropTransition())}),I.on(window,pm,()=>{this._isShown&&!this._isTransitioning&&this._adjustDialog()}),I.on(this._element,gm,h=>{I.one(this._element,mm,v=>{this._element===h.target&&this._element===v.target&&(this._config.backdrop!=="static"?this._config.backdrop&&this.hide():this._triggerBackdropTransition())})})}_hideModal(){this._element.style.display="none",this._element.setAttribute("aria-hidden",!0),this._element.removeAttribute("aria-modal"),this._element.removeAttribute("role"),this._isTransitioning=!1,this._backdrop.hide(()=>{document.body.classList.remove(Tu),this._resetAdjustments(),this._scrollBar.reset(),I.trigger(this._element,Eu)})}_isAnimated(){return this._element.classList.contains("fade")}_triggerBackdropTransition(){if(I.trigger(this._element,dm).defaultPrevented)return;const h=this._element.scrollHeight>document.documentElement.clientHeight,v=this._element.style.overflowY;v==="hidden"||this._element.classList.contains(qa)||(h||(this._element.style.overflowY="hidden"),this._element.classList.add(qa),this._queueCallback(()=>{this._element.classList.remove(qa),this._queueCallback(()=>{this._element.style.overflowY=v},this._dialog)},this._dialog),this._element.focus())}_adjustDialog(){const h=this._element.scrollHeight>document.documentElement.clientHeight,v=this._scrollBar.getWidth(),R=v>0;if(R&&!h){const X=_()?"paddingLeft":"paddingRight";this._element.style[X]=`${v}px`}if(!R&&h){const X=_()?"paddingRight":"paddingLeft";this._element.style[X]=`${v}px`}}_resetAdjustments(){this._element.style.paddingLeft="",this._element.style.paddingRight=""}static jQueryInterface(h,v){return this.each(function(){const R=ir.getOrCreateInstance(this,h);if(typeof h=="string"){if(R[h]===void 0)throw new TypeError(`No method named "${h}"`);R[h](v)}})}}I.on(document,vm,'[data-bs-toggle="modal"]',function(S){const h=ae.getElementFromSelector(this);["A","AREA"].includes(this.tagName)&&S.preventDefault(),I.one(h,wu,R=>{R.defaultPrevented||I.one(h,Eu,()=>{a(this)&&this.focus()})});const v=ae.findOne(".modal.show");v&&ir.getInstance(v).hide(),ir.getOrCreateInstance(h).toggle(this)}),We(ir),x(ir);const vi=".bs.offcanvas",Ru=".data-api",bm=`load${vi}${Ru}`,Cu="show",Lu="showing",Pu="hiding",Uu=".offcanvas.show",Sm=`show${vi}`,Mm=`shown${vi}`,Em=`hide${vi}`,Du=`hidePrevented${vi}`,Iu=`hidden${vi}`,wm=`resize${vi}`,Tm=`click${vi}${Ru}`,Am=`keydown.dismiss${vi}`,Rm={backdrop:!0,keyboard:!0,scroll:!1},Cm={backdrop:"(boolean|string)",keyboard:"boolean",scroll:"boolean"};class xi extends Q{constructor(h,v){super(h,v),this._isShown=!1,this._backdrop=this._initializeBackDrop(),this._focustrap=this._initializeFocusTrap(),this._addEventListeners()}static get Default(){return Rm}static get DefaultType(){return Cm}static get NAME(){return"offcanvas"}toggle(h){return this._isShown?this.hide():this.show(h)}show(h){this._isShown||I.trigger(this._element,Sm,{relatedTarget:h}).defaultPrevented||(this._isShown=!0,this._backdrop.show(),this._config.scroll||new ja().hide(),this._element.setAttribute("aria-modal",!0),this._element.setAttribute("role","dialog"),this._element.classList.add(Lu),this._queueCallback(()=>{this._config.scroll&&!this._config.backdrop||this._focustrap.activate(),this._element.classList.add(Cu),this._element.classList.remove(Lu),I.trigger(this._element,Mm,{relatedTarget:h})},this._element,!0))}hide(){this._isShown&&(I.trigger(this._element,Em).defaultPrevented||(this._focustrap.deactivate(),this._element.blur(),this._isShown=!1,this._element.classList.add(Pu),this._backdrop.hide(),this._queueCallback(()=>{this._element.classList.remove(Cu,Pu),this._element.removeAttribute("aria-modal"),this._element.removeAttribute("role"),this._config.scroll||new ja().reset(),I.trigger(this._element,Iu)},this._element,!0)))}dispose(){this._backdrop.dispose(),this._focustrap.deactivate(),super.dispose()}_initializeBackDrop(){const h=!!this._config.backdrop;return new vu({className:"offcanvas-backdrop",isVisible:h,isAnimated:!0,rootElement:this._element.parentNode,clickCallback:h?()=>{this._config.backdrop!=="static"?this.hide():I.trigger(this._element,Du)}:null})}_initializeFocusTrap(){return new yu({trapElement:this._element})}_addEventListeners(){I.on(this._element,Am,h=>{h.key==="Escape"&&(this._config.keyboard?this.hide():I.trigger(this._element,Du))})}static jQueryInterface(h){return this.each(function(){const v=xi.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h](this)}})}}I.on(document,Tm,'[data-bs-toggle="offcanvas"]',function(S){const h=ae.getElementFromSelector(this);if(["A","AREA"].includes(this.tagName)&&S.preventDefault(),l(this))return;I.one(h,Iu,()=>{a(this)&&this.focus()});const v=ae.findOne(Uu);v&&v!==h&&xi.getInstance(v).hide(),xi.getOrCreateInstance(h).toggle(this)}),I.on(window,bm,()=>{for(const S of ae.find(Uu))xi.getOrCreateInstance(S).show()}),I.on(window,wm,()=>{for(const S of ae.find("[aria-modal][class*=show][class*=offcanvas-]"))getComputedStyle(S).position!=="fixed"&&xi.getOrCreateInstance(S).hide()}),We(xi),x(xi);const Ou={"*":["class","dir","id","lang","role",/^aria-[\w-]*$/i],a:["target","href","title","rel"],area:[],b:[],br:[],col:[],code:[],div:[],em:[],hr:[],h1:[],h2:[],h3:[],h4:[],h5:[],h6:[],i:[],img:["src","srcset","alt","title","width","height"],li:[],ol:[],p:[],pre:[],s:[],small:[],span:[],sub:[],sup:[],strong:[],u:[],ul:[]},Lm=new Set(["background","cite","href","itemtype","longdesc","poster","src","xlink:href"]),Pm=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:/?#]*(?:[/?#]|$))/i,Um=(S,h)=>{const v=S.nodeName.toLowerCase();return h.includes(v)?!Lm.has(v)||!!Pm.test(S.nodeValue):h.filter(R=>R instanceof RegExp).some(R=>R.test(v))},Dm={allowList:Ou,content:{},extraClass:"",html:!1,sanitize:!0,sanitizeFn:null,template:"<div></div>"},Im={allowList:"object",content:"object",extraClass:"(string|function)",html:"boolean",sanitize:"boolean",sanitizeFn:"(null|function)",template:"string"},Om={entry:"(string|element|function|null)",selector:"(string|element)"};class Nm extends Oe{constructor(h){super(),this._config=this._getConfig(h)}static get Default(){return Dm}static get DefaultType(){return Im}static get NAME(){return"TemplateFactory"}getContent(){return Object.values(this._config.content).map(h=>this._resolvePossibleFunction(h)).filter(Boolean)}hasContent(){return this.getContent().length>0}changeContent(h){return this._checkContent(h),this._config.content={...this._config.content,...h},this}toHtml(){const h=document.createElement("div");h.innerHTML=this._maybeSanitize(this._config.template);for(const[X,q]of Object.entries(this._config.content))this._setContent(h,q,X);const v=h.children[0],R=this._resolvePossibleFunction(this._config.extraClass);return R&&v.classList.add(...R.split(" ")),v}_typeCheckConfig(h){super._typeCheckConfig(h),this._checkContent(h.content)}_checkContent(h){for(const[v,R]of Object.entries(h))super._typeCheckConfig({selector:v,entry:R},Om)}_setContent(h,v,R){const X=ae.findOne(R,h);X&&((v=this._resolvePossibleFunction(v))?s(v)?this._putElementInTemplate(o(v),X):this._config.html?X.innerHTML=this._maybeSanitize(v):X.textContent=v:X.remove())}_maybeSanitize(h){return this._config.sanitize?function(v,R,X){if(!v.length)return v;if(X&&typeof X=="function")return X(v);const q=new window.DOMParser().parseFromString(v,"text/html"),oe=[].concat(...q.body.querySelectorAll("*"));for(const de of oe){const Se=de.nodeName.toLowerCase();if(!Object.keys(R).includes(Se)){de.remove();continue}const Ie=[].concat(...de.attributes),Ne=[].concat(R["*"]||[],R[Se]||[]);for(const Ce of Ie)Um(Ce,Ne)||de.removeAttribute(Ce.nodeName)}return q.body.innerHTML}(h,this._config.allowList,this._config.sanitizeFn):h}_resolvePossibleFunction(h){return p(h,[this])}_putElementInTemplate(h,v){if(this._config.html)return v.innerHTML="",void v.append(h);v.textContent=h.textContent}}const Fm=new Set(["sanitize","allowList","sanitizeFn"]),Ya="fade",yo="show",Nu=".modal",Fu="hide.bs.modal",Ts="hover",Za="focus",Bm={AUTO:"auto",TOP:"top",RIGHT:_()?"left":"right",BOTTOM:"bottom",LEFT:_()?"right":"left"},km={allowList:Ou,animation:!0,boundary:"clippingParents",container:!1,customClass:"",delay:0,fallbackPlacements:["top","right","bottom","left"],html:!1,offset:[0,6],placement:"top",popperConfig:null,sanitize:!0,sanitizeFn:null,selector:!1,template:'<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',title:"",trigger:"hover focus"},zm={allowList:"object",animation:"boolean",boundary:"(string|element)",container:"(string|element|boolean)",customClass:"(string|function)",delay:"(number|object)",fallbackPlacements:"array",html:"boolean",offset:"(array|string|function)",placement:"(string|function)",popperConfig:"(null|object|function)",sanitize:"boolean",sanitizeFn:"(null|function)",selector:"(string|boolean)",template:"string",title:"(string|element|function)",trigger:"string"};class rr extends Q{constructor(h,v){if(uu===void 0)throw new TypeError("Bootstrap's tooltips require Popper (https://popper.js.org)");super(h,v),this._isEnabled=!0,this._timeout=0,this._isHovered=null,this._activeTrigger={},this._popper=null,this._templateFactory=null,this._newContent=null,this.tip=null,this._setListeners(),this._config.selector||this._fixTitle()}static get Default(){return km}static get DefaultType(){return zm}static get NAME(){return"tooltip"}enable(){this._isEnabled=!0}disable(){this._isEnabled=!1}toggleEnabled(){this._isEnabled=!this._isEnabled}toggle(){this._isEnabled&&(this._activeTrigger.click=!this._activeTrigger.click,this._isShown()?this._leave():this._enter())}dispose(){clearTimeout(this._timeout),I.off(this._element.closest(Nu),Fu,this._hideModalHandler),this._element.getAttribute("data-bs-original-title")&&this._element.setAttribute("title",this._element.getAttribute("data-bs-original-title")),this._disposePopper(),super.dispose()}show(){if(this._element.style.display==="none")throw new Error("Please use show on visible elements");if(!this._isWithContent()||!this._isEnabled)return;const h=I.trigger(this._element,this.constructor.eventName("show")),v=(c(this._element)||this._element.ownerDocument.documentElement).contains(this._element);if(h.defaultPrevented||!v)return;this._disposePopper();const R=this._getTipElement();this._element.setAttribute("aria-describedby",R.getAttribute("id"));const{container:X}=this._config;if(this._element.ownerDocument.documentElement.contains(this.tip)||(X.append(R),I.trigger(this._element,this.constructor.eventName("inserted"))),this._popper=this._createPopper(R),R.classList.add(yo),"ontouchstart"in document.documentElement)for(const q of[].concat(...document.body.children))I.on(q,"mouseover",u);this._queueCallback(()=>{I.trigger(this._element,this.constructor.eventName("shown")),this._isHovered===!1&&this._leave(),this._isHovered=!1},this.tip,this._isAnimated())}hide(){if(this._isShown()&&!I.trigger(this._element,this.constructor.eventName("hide")).defaultPrevented){if(this._getTipElement().classList.remove(yo),"ontouchstart"in document.documentElement)for(const h of[].concat(...document.body.children))I.off(h,"mouseover",u);this._activeTrigger.click=!1,this._activeTrigger[Za]=!1,this._activeTrigger[Ts]=!1,this._isHovered=null,this._queueCallback(()=>{this._isWithActiveTrigger()||(this._isHovered||this._disposePopper(),this._element.removeAttribute("aria-describedby"),I.trigger(this._element,this.constructor.eventName("hidden")))},this.tip,this._isAnimated())}}update(){this._popper&&this._popper.update()}_isWithContent(){return!!this._getTitle()}_getTipElement(){return this.tip||(this.tip=this._createTipElement(this._newContent||this._getContentForTemplate())),this.tip}_createTipElement(h){const v=this._getTemplateFactory(h).toHtml();if(!v)return null;v.classList.remove(Ya,yo),v.classList.add(`bs-${this.constructor.NAME}-auto`);const R=(X=>{do X+=Math.floor(1e6*Math.random());while(document.getElementById(X));return X})(this.constructor.NAME).toString();return v.setAttribute("id",R),this._isAnimated()&&v.classList.add(Ya),v}setContent(h){this._newContent=h,this._isShown()&&(this._disposePopper(),this.show())}_getTemplateFactory(h){return this._templateFactory?this._templateFactory.changeContent(h):this._templateFactory=new Nm({...this._config,content:h,extraClass:this._resolvePossibleFunction(this._config.customClass)}),this._templateFactory}_getContentForTemplate(){return{".tooltip-inner":this._getTitle()}}_getTitle(){return this._resolvePossibleFunction(this._config.title)||this._element.getAttribute("data-bs-original-title")}_initializeOnDelegatedTarget(h){return this.constructor.getOrCreateInstance(h.delegateTarget,this._getDelegateConfig())}_isAnimated(){return this._config.animation||this.tip&&this.tip.classList.contains(Ya)}_isShown(){return this.tip&&this.tip.classList.contains(yo)}_createPopper(h){const v=p(this._config.placement,[this,h,this._element]),R=Bm[v.toUpperCase()];return $a(this._element,h,this._getPopperConfig(R))}_getOffset(){const{offset:h}=this._config;return typeof h=="string"?h.split(",").map(v=>Number.parseInt(v,10)):typeof h=="function"?v=>h(v,this._element):h}_resolvePossibleFunction(h){return p(h,[this._element])}_getPopperConfig(h){const v={placement:h,modifiers:[{name:"flip",options:{fallbackPlacements:this._config.fallbackPlacements}},{name:"offset",options:{offset:this._getOffset()}},{name:"preventOverflow",options:{boundary:this._config.boundary}},{name:"arrow",options:{element:`.${this.constructor.NAME}-arrow`}},{name:"preSetPlacement",enabled:!0,phase:"beforeMain",fn:R=>{this._getTipElement().setAttribute("data-popper-placement",R.state.placement)}}]};return{...v,...p(this._config.popperConfig,[v])}}_setListeners(){const h=this._config.trigger.split(" ");for(const v of h)if(v==="click")I.on(this._element,this.constructor.eventName("click"),this._config.selector,R=>{this._initializeOnDelegatedTarget(R).toggle()});else if(v!=="manual"){const R=v===Ts?this.constructor.eventName("mouseenter"):this.constructor.eventName("focusin"),X=v===Ts?this.constructor.eventName("mouseleave"):this.constructor.eventName("focusout");I.on(this._element,R,this._config.selector,q=>{const oe=this._initializeOnDelegatedTarget(q);oe._activeTrigger[q.type==="focusin"?Za:Ts]=!0,oe._enter()}),I.on(this._element,X,this._config.selector,q=>{const oe=this._initializeOnDelegatedTarget(q);oe._activeTrigger[q.type==="focusout"?Za:Ts]=oe._element.contains(q.relatedTarget),oe._leave()})}this._hideModalHandler=()=>{this._element&&this.hide()},I.on(this._element.closest(Nu),Fu,this._hideModalHandler)}_fixTitle(){const h=this._element.getAttribute("title");h&&(this._element.getAttribute("aria-label")||this._element.textContent.trim()||this._element.setAttribute("aria-label",h),this._element.setAttribute("data-bs-original-title",h),this._element.removeAttribute("title"))}_enter(){this._isShown()||this._isHovered?this._isHovered=!0:(this._isHovered=!0,this._setTimeout(()=>{this._isHovered&&this.show()},this._config.delay.show))}_leave(){this._isWithActiveTrigger()||(this._isHovered=!1,this._setTimeout(()=>{this._isHovered||this.hide()},this._config.delay.hide))}_setTimeout(h,v){clearTimeout(this._timeout),this._timeout=setTimeout(h,v)}_isWithActiveTrigger(){return Object.values(this._activeTrigger).includes(!0)}_getConfig(h){const v=Ee.getDataAttributes(this._element);for(const R of Object.keys(v))Fm.has(R)&&delete v[R];return h={...v,...typeof h=="object"&&h?h:{}},h=this._mergeConfigObj(h),h=this._configAfterMerge(h),this._typeCheckConfig(h),h}_configAfterMerge(h){return h.container=h.container===!1?document.body:o(h.container),typeof h.delay=="number"&&(h.delay={show:h.delay,hide:h.delay}),typeof h.title=="number"&&(h.title=h.title.toString()),typeof h.content=="number"&&(h.content=h.content.toString()),h}_getDelegateConfig(){const h={};for(const[v,R]of Object.entries(this._config))this.constructor.Default[v]!==R&&(h[v]=R);return h.selector=!1,h.trigger="manual",h}_disposePopper(){this._popper&&(this._popper.destroy(),this._popper=null),this.tip&&(this.tip.remove(),this.tip=null)}static jQueryInterface(h){return this.each(function(){const v=rr.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}}x(rr);const Hm={...rr.Default,content:"",offset:[0,8],placement:"right",template:'<div class="popover" role="tooltip"><div class="popover-arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>',trigger:"click"},Gm={...rr.DefaultType,content:"(null|string|element|function)"};class bo extends rr{static get Default(){return Hm}static get DefaultType(){return Gm}static get NAME(){return"popover"}_isWithContent(){return this._getTitle()||this._getContent()}_getContentForTemplate(){return{".popover-header":this._getTitle(),".popover-body":this._getContent()}}_getContent(){return this._resolvePossibleFunction(this._config.content)}static jQueryInterface(h){return this.each(function(){const v=bo.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h]()}})}}x(bo);const Ka=".bs.scrollspy",Vm=`activate${Ka}`,Bu=`click${Ka}`,Wm=`load${Ka}.data-api`,Br="active",Ja="[href]",ku=".nav-link",$m=`${ku}, .nav-item > ${ku}, .list-group-item`,Xm={offset:null,rootMargin:"0px 0px -25%",smoothScroll:!1,target:null,threshold:[.1,.5,1]},jm={offset:"(number|null)",rootMargin:"string",smoothScroll:"boolean",target:"element",threshold:"array"};class As extends Q{constructor(h,v){super(h,v),this._targetLinks=new Map,this._observableSections=new Map,this._rootElement=getComputedStyle(this._element).overflowY==="visible"?null:this._element,this._activeTarget=null,this._observer=null,this._previousScrollData={visibleEntryTop:0,parentScrollTop:0},this.refresh()}static get Default(){return Xm}static get DefaultType(){return jm}static get NAME(){return"scrollspy"}refresh(){this._initializeTargetsAndObservables(),this._maybeEnableSmoothScroll(),this._observer?this._observer.disconnect():this._observer=this._getNewObserver();for(const h of this._observableSections.values())this._observer.observe(h)}dispose(){this._observer.disconnect(),super.dispose()}_configAfterMerge(h){return h.target=o(h.target)||document.body,h.rootMargin=h.offset?`${h.offset}px 0px -30%`:h.rootMargin,typeof h.threshold=="string"&&(h.threshold=h.threshold.split(",").map(v=>Number.parseFloat(v))),h}_maybeEnableSmoothScroll(){this._config.smoothScroll&&(I.off(this._config.target,Bu),I.on(this._config.target,Bu,Ja,h=>{const v=this._observableSections.get(h.target.hash);if(v){h.preventDefault();const R=this._rootElement||window,X=v.offsetTop-this._element.offsetTop;if(R.scrollTo)return void R.scrollTo({top:X,behavior:"smooth"});R.scrollTop=X}}))}_getNewObserver(){const h={root:this._rootElement,threshold:this._config.threshold,rootMargin:this._config.rootMargin};return new IntersectionObserver(v=>this._observerCallback(v),h)}_observerCallback(h){const v=oe=>this._targetLinks.get(`#${oe.target.id}`),R=oe=>{this._previousScrollData.visibleEntryTop=oe.target.offsetTop,this._process(v(oe))},X=(this._rootElement||document.documentElement).scrollTop,q=X>=this._previousScrollData.parentScrollTop;this._previousScrollData.parentScrollTop=X;for(const oe of h){if(!oe.isIntersecting){this._activeTarget=null,this._clearActiveClass(v(oe));continue}const de=oe.target.offsetTop>=this._previousScrollData.visibleEntryTop;if(q&&de){if(R(oe),!X)return}else q||de||R(oe)}}_initializeTargetsAndObservables(){this._targetLinks=new Map,this._observableSections=new Map;const h=ae.find(Ja,this._config.target);for(const v of h){if(!v.hash||l(v))continue;const R=ae.findOne(decodeURI(v.hash),this._element);a(R)&&(this._targetLinks.set(decodeURI(v.hash),v),this._observableSections.set(v.hash,R))}}_process(h){this._activeTarget!==h&&(this._clearActiveClass(this._config.target),this._activeTarget=h,h.classList.add(Br),this._activateParents(h),I.trigger(this._element,Vm,{relatedTarget:h}))}_activateParents(h){if(h.classList.contains("dropdown-item"))ae.findOne(".dropdown-toggle",h.closest(".dropdown")).classList.add(Br);else for(const v of ae.parents(h,".nav, .list-group"))for(const R of ae.prev(v,$m))R.classList.add(Br)}_clearActiveClass(h){h.classList.remove(Br);const v=ae.find(`${Ja}.${Br}`,h);for(const R of v)R.classList.remove(Br)}static jQueryInterface(h){return this.each(function(){const v=As.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}})}}I.on(window,Wm,()=>{for(const S of ae.find('[data-bs-spy="scroll"]'))As.getOrCreateInstance(S)}),x(As);const sr=".bs.tab",qm=`hide${sr}`,Ym=`hidden${sr}`,Zm=`show${sr}`,Km=`shown${sr}`,Jm=`click${sr}`,Qm=`keydown${sr}`,eg=`load${sr}`,tg="ArrowLeft",zu="ArrowRight",ng="ArrowUp",Hu="ArrowDown",Qa="Home",Gu="End",or="active",Vu="fade",el="show",Wu=".dropdown-toggle",tl=`:not(${Wu})`,$u='[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]',nl=`.nav-link${tl}, .list-group-item${tl}, [role="tab"]${tl}, ${$u}`,ig=`.${or}[data-bs-toggle="tab"], .${or}[data-bs-toggle="pill"], .${or}[data-bs-toggle="list"]`;class ar extends Q{constructor(h){super(h),this._parent=this._element.closest('.list-group, .nav, [role="tablist"]'),this._parent&&(this._setInitialAttributes(this._parent,this._getChildren()),I.on(this._element,Qm,v=>this._keydown(v)))}static get NAME(){return"tab"}show(){const h=this._element;if(this._elemIsActive(h))return;const v=this._getActiveElem(),R=v?I.trigger(v,qm,{relatedTarget:h}):null;I.trigger(h,Zm,{relatedTarget:v}).defaultPrevented||R&&R.defaultPrevented||(this._deactivate(v,h),this._activate(h,v))}_activate(h,v){h&&(h.classList.add(or),this._activate(ae.getElementFromSelector(h)),this._queueCallback(()=>{h.getAttribute("role")==="tab"?(h.removeAttribute("tabindex"),h.setAttribute("aria-selected",!0),this._toggleDropDown(h,!0),I.trigger(h,Km,{relatedTarget:v})):h.classList.add(el)},h,h.classList.contains(Vu)))}_deactivate(h,v){h&&(h.classList.remove(or),h.blur(),this._deactivate(ae.getElementFromSelector(h)),this._queueCallback(()=>{h.getAttribute("role")==="tab"?(h.setAttribute("aria-selected",!1),h.setAttribute("tabindex","-1"),this._toggleDropDown(h,!1),I.trigger(h,Ym,{relatedTarget:v})):h.classList.remove(el)},h,h.classList.contains(Vu)))}_keydown(h){if(![tg,zu,ng,Hu,Qa,Gu].includes(h.key))return;h.stopPropagation(),h.preventDefault();const v=this._getChildren().filter(X=>!l(X));let R;if([Qa,Gu].includes(h.key))R=v[h.key===Qa?0:v.length-1];else{const X=[zu,Hu].includes(h.key);R=E(v,h.target,X,!0)}R&&(R.focus({preventScroll:!0}),ar.getOrCreateInstance(R).show())}_getChildren(){return ae.find(nl,this._parent)}_getActiveElem(){return this._getChildren().find(h=>this._elemIsActive(h))||null}_setInitialAttributes(h,v){this._setAttributeIfNotExists(h,"role","tablist");for(const R of v)this._setInitialAttributesOnChild(R)}_setInitialAttributesOnChild(h){h=this._getInnerElement(h);const v=this._elemIsActive(h),R=this._getOuterElement(h);h.setAttribute("aria-selected",v),R!==h&&this._setAttributeIfNotExists(R,"role","presentation"),v||h.setAttribute("tabindex","-1"),this._setAttributeIfNotExists(h,"role","tab"),this._setInitialAttributesOnTargetPanel(h)}_setInitialAttributesOnTargetPanel(h){const v=ae.getElementFromSelector(h);v&&(this._setAttributeIfNotExists(v,"role","tabpanel"),h.id&&this._setAttributeIfNotExists(v,"aria-labelledby",`${h.id}`))}_toggleDropDown(h,v){const R=this._getOuterElement(h);if(!R.classList.contains("dropdown"))return;const X=(q,oe)=>{const de=ae.findOne(q,R);de&&de.classList.toggle(oe,v)};X(Wu,or),X(".dropdown-menu",el),R.setAttribute("aria-expanded",v)}_setAttributeIfNotExists(h,v,R){h.hasAttribute(v)||h.setAttribute(v,R)}_elemIsActive(h){return h.classList.contains(or)}_getInnerElement(h){return h.matches(nl)?h:ae.findOne(nl,h)}_getOuterElement(h){return h.closest(".nav-item, .list-group-item")||h}static jQueryInterface(h){return this.each(function(){const v=ar.getOrCreateInstance(this);if(typeof h=="string"){if(v[h]===void 0||h.startsWith("_")||h==="constructor")throw new TypeError(`No method named "${h}"`);v[h]()}})}}I.on(document,Jm,$u,function(S){["A","AREA"].includes(this.tagName)&&S.preventDefault(),l(this)||ar.getOrCreateInstance(this).show()}),I.on(window,eg,()=>{for(const S of ae.find(ig))ar.getOrCreateInstance(S)}),x(ar);const Ui=".bs.toast",rg=`mouseover${Ui}`,sg=`mouseout${Ui}`,og=`focusin${Ui}`,ag=`focusout${Ui}`,lg=`hide${Ui}`,cg=`hidden${Ui}`,ug=`show${Ui}`,hg=`shown${Ui}`,Xu="hide",So="show",Mo="showing",dg={animation:"boolean",autohide:"boolean",delay:"number"},fg={animation:!0,autohide:!0,delay:5e3};class Rs extends Q{constructor(h,v){super(h,v),this._timeout=null,this._hasMouseInteraction=!1,this._hasKeyboardInteraction=!1,this._setListeners()}static get Default(){return fg}static get DefaultType(){return dg}static get NAME(){return"toast"}show(){I.trigger(this._element,ug).defaultPrevented||(this._clearTimeout(),this._config.animation&&this._element.classList.add("fade"),this._element.classList.remove(Xu),d(this._element),this._element.classList.add(So,Mo),this._queueCallback(()=>{this._element.classList.remove(Mo),I.trigger(this._element,hg),this._maybeScheduleHide()},this._element,this._config.animation))}hide(){this.isShown()&&(I.trigger(this._element,lg).defaultPrevented||(this._element.classList.add(Mo),this._queueCallback(()=>{this._element.classList.add(Xu),this._element.classList.remove(Mo,So),I.trigger(this._element,cg)},this._element,this._config.animation)))}dispose(){this._clearTimeout(),this.isShown()&&this._element.classList.remove(So),super.dispose()}isShown(){return this._element.classList.contains(So)}_maybeScheduleHide(){this._config.autohide&&(this._hasMouseInteraction||this._hasKeyboardInteraction||(this._timeout=setTimeout(()=>{this.hide()},this._config.delay)))}_onInteraction(h,v){switch(h.type){case"mouseover":case"mouseout":this._hasMouseInteraction=v;break;case"focusin":case"focusout":this._hasKeyboardInteraction=v}if(v)return void this._clearTimeout();const R=h.relatedTarget;this._element===R||this._element.contains(R)||this._maybeScheduleHide()}_setListeners(){I.on(this._element,rg,h=>this._onInteraction(h,!0)),I.on(this._element,sg,h=>this._onInteraction(h,!1)),I.on(this._element,og,h=>this._onInteraction(h,!0)),I.on(this._element,ag,h=>this._onInteraction(h,!1))}_clearTimeout(){clearTimeout(this._timeout),this._timeout=null}static jQueryInterface(h){return this.each(function(){const v=Rs.getOrCreateInstance(this,h);if(typeof h=="string"){if(v[h]===void 0)throw new TypeError(`No method named "${h}"`);v[h](this)}})}}return We(Rs),x(Rs),{Alert:ke,Button:wt,Carousel:Y,Collapse:tn,Dropdown:Yn,Modal:ir,Offcanvas:xi,Popover:bo,ScrollSpy:As,Tab:ar,Toast:Rs,Tooltip:rr}});const Zs=[0,1,0],Ks=[0,0,1];function as(i,e){return i[0]===e[0]&&i[1]===e[1]&&i[2]===e[2]}function Eg(i,e,t,n){return i*n*n+e*n+t}function Xl(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Js(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function jl(i){return Math.round(i*1e6)/1e6}function wg(i){return i*Math.PI/180}function Tg(i){return i*180/Math.PI}function ql(i){const e=Math.sqrt(i.reduce((t,n)=>t+n*n,0));return i.map(t=>t/e)}function Ag(i){const[e,t,n,r,s,o,a,l,c]=i,u=(e+s+c-1)/2,[d,f]=function(){const m=jl(u);if(m===0)return[90,1];if(m===1)return[0,0];if(m===-1)return[180,0];const _=Math.acos(m);return[Tg(_),Math.sin(_)]}();if(f!==0){const m=l-o,_=n-a,x=r-t;return[ql([m,_,x]),d]}else{const m=[[e+1,t,n],[t,s+1,o],[n,o,c+1]].find(_=>_.some(x=>x!==0))||[0,0,0];return[ql(m),d]}}function sh(i){const[e,t,n,r]=[...ql(i[0]),i[1]%360],[s,o]=function(){if(r===0)return[1,0];if(r===180)return[-1,0];if(r===90)return[0,1];const l=wg(r);return[Math.cos(l),Math.sin(l)]}(),a=1-s;return[e*e*a+s,e*t*a-n*o,e*n*a+t*o,t*e*a+n*o,t*t*a+s,t*n*a-e*o,n*e*a-t*o,n*t*a+e*o,n*n*a+s]}function oh(i,e,t){let n=Xl(i,e);if(n>0)return[1,0,0,0,1,0,0,0,1];if(n<0){if(Xl(i,t)!==0)throw new Error("ref axis must be orthogonal to v1");return sh([t,180])}return sh([Js(i,e),90])}function Rg(i,e){const[t,n,r,s,o,a,l,c,u]=i,[d,f,m,_,x,p,g,E,b]=e;return[t*d+n*_+r*g,t*f+n*x+r*E,t*m+n*p+r*b,s*d+o*_+a*g,s*f+o*x+a*E,s*m+o*p+a*b,l*d+c*_+u*g,l*f+c*x+u*E,l*m+c*p+u*b]}function Cg(i,e){const[t,n,r,s,o,a,l,c,u]=i,[d,f,m]=e;return[t*d+n*f+r*m,s*d+o*f+a*m,l*d+c*f+u*m]}function Lg(i,e,t,n){const r=oh(i,t,e),s=Cg(r,e),o=oh(s,n,Xl(s,i)===0?i:e),a=Rg(o,r);return Ag(a)}function Pg(i,e,t,n){const r=Lg(Zs,Ks,i,e);r[1]=-r[1];const[s,o,a]=t.map(p=>p===0?-1:p===n-1?1:0),[l,c,u]=r[0],d=[s*l,o*c,a*u];d.filter(p=>p<0).length>d.filter(p=>p>0).length&&(r[0]=r[0].map(p=>p===0?0:-p),r[1]=-r[1]);const[f,m,_]=r[0],x=f!==0?1/Math.abs(f):m!==0?1/Math.abs(m):_!==0?1/Math.abs(_):1;return r[0]=r[0].map(p=>jl(p*x)),r[1]=jl(r[1]),r[1]===-180&&(r[1]=180),r}function ol(i,e,t){const[n,r,s]=i,o=(t%360+360)%360,a=o===90?1:o===270?-1:0,l=o===0?1:o===180?-1:0,u=[[1,0,0,0,l,-a,0,a,l],[l,0,a,0,1,0,-a,0,l],[l,-a,0,a,l,0,0,0,1]][e];return[u[0]*n+u[1]*r+u[2]*s,u[3]*n+u[4]*r+u[5]*s,u[6]*n+u[7]*r+u[8]*s]}function ah(i,e,t){const[n,r,s]=t;if(r===1)return i;if(s===1)return e;if(n===-1)return Js(e,i);if(n===1)return Js(i,e);if(s===-1)return e.map(o=>-o);if(r===-1)return i.map(o=>-o);throw new Error("unreachable")}function Ug(i){const[e,t,n,r]=i;return[e,-t,n,r]}function lh(i,e){const t={R:[0,-90,-1],L:[0,90,1],U:[1,-90,-1],D:[1,90,1],F:[2,-90,-1],B:[2,90,1],M:[0,90,2],E:[1,90,2],S:[2,-90,2],x:[0,-90,0],y:[1,-90,0],z:[2,-90,0]},n=i.match(/^([0-9]+)?(-([0-9]+))?([A-Za-z])(w?)([0-9]+)?(')?$/);if(!n)throw new SyntaxError(`Invalid move "${i}".`);let r=n[4],s=!1;(n[5]==="w"||"rludbfmes".indexOf(r)>=0)&&(r=r.toUpperCase(),s=!0);let o=0,a=1,l=n[1],c=n[3];if(c?(o=parseInt(l||"1")-1,a=parseInt(c)):s?(o=0,a=parseInt(l||"2")):(o=parseInt(l||"1")-1,a=o+1),!t[r])throw new SyntaxError(`Invalid move "${i}".`);const[u,d,f]=t[r],m=n[7]?-1:1,_=n[6]?parseInt(n[6]):1,x=d*m*_;let p=0,g=0;switch(f){case 1:p=o,g=a;break;case-1:g=e-o,p=e-a;break;case 0:p=0,g=e;break;case 2:{const E=s?e-2:1,b=(e-E)%2===1?E+1:E;p=(e-b)/2,g=p+b;break}}return[u,x,p,g]}function oa(i,e,t=!1){try{return aa(i,e,t)}catch(n){if(!(n instanceof SyntaxError))throw n;return i=i.replace(new RegExp("(?<! )([rludfbxyzmes])","ig")," $1"),aa(i,e,t)}}function aa(i,e,t){let n=0,r=0;const s=[],o=a=>a&&Ug(a);for(;;){if(i[r]===" "||r>=i.length){const a=i.slice(n,r).trim();if(a.length>0&&s.push(lh(a,e)),r>=i.length)break;for(t&&i[r+1]===" "&&s.push(null);i[r+1]===" ";)r++;r++,n=r;continue}if(i[r]===","||i[r]===":"){const a=i.slice(n,r).trim();a.length>0&&s.push(lh(a,e));const l=aa(i.slice(r+1),e,t);return i[r]===","?[...s,...l,...s.reverse().map(o),...l.reverse().map(o)]:[...s,...l,...s.reverse().map(o)]}if(i[r]==="["||i[r]==="("){const a=i[r],l=i[r]==="["?"]":")";let c=1,u=r+1;for(;u<i.length&&(i[u]===a&&c++,i[u]===l&&c--,c!==0);)u++;if(c)throw new SyntaxError(`Missing "${l}" after "${a}".`);let d=aa(i.slice(r+1,u),e,t);u++,u<i.length&&i[u]=="'"&&(u++,d=d.reverse().map(o));let f=1;if(u<i.length){let m=u;for(;m<i.length&&i[m]>="0"&&i[m]<="9";)m++;m>u&&(f=parseInt(i.slice(u,m))),u=m}for(let m=0;m<f;m++)s.push(...d);r=u,n=r;continue}r++}return s}function rs(i,e){return e.map(t=>t.opType==="commutator"?`(${rs(i,t.child1)}, ${rs(i,t.child2)})`:t.opType==="conjugate"?`(${rs(i,t.child1)}: ${rs(i,t.child2)})`:t.opType==="repeat"?`(${rs(i,t.child1)})${t.data}`:ff(i,...t.op)).join(" ")}function Qs(i){let e=0;for(const t of i)t.opType!=="simple"?(e+=Qs(t.child1),e+=Qs(t.child2)):e++;return e}function uf(i,e){return i[0]===e[0]&&(i[1]+e[1])%360===0&&i[2]===e[2]&&i[3]===e[3]}function Ao(i,e,t,n,r){for(let s=0;s<r;s++)if(!uf(i[e+s],t[n+r-1-s]))return!1;return!0}function hf(i,e){for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}function df(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(!hf(i[t],e[t]))return!1;return!0}function ch(i){const e=[...i];return i[1]!==180&&(e[1]=-i[1]),e}function Dg(i,e){if(i.length%2===0){if(Ao(i,0,i,i.length/2,e)&&Ao(i,e,i,i.length/2+e,i.length/2-e))return[!0]}else if(i.length>=7){const t=(i.length+1)/2;if(Ao(i,0,i,t-1,e-1)&&Ao(i,e-1,i,t-1+e,t-e))return[!0,i[t-1+e-1]]}return[!1]}function Ig(i,e){if(i.length%e!==0||e===1||e>i.length/2)return!1;const t=i.length/e;for(let n=0;n<e;n++){const r=i[n];for(let s=1;s<t;s++){const o=i[s*e+n];if(!hf(r,o))return!1}}return!0}function Og(i){let e=0;for(;e<(i.length-1)/2&&uf(i[e],i[i.length-1-e]);e++);return e}function Ti(i,e,t){if(e>i.maxDepth&&(i.maxDepth=e),t.length<=3||e>i.depthLimit)return t.map(a=>({opType:"simple",child1:[],child2:[],op:a,data:0}));const n=[];for(let a=2;a<=t.length/2;a++)Ig(t,a)&&n.push([{opType:"repeat",child1:Ti(i,e+1,t.slice(0,a)),child2:[],op:[0,0,0,0],data:t.length/a}]);for(let a=1;a<t.length/2;a++){const[l,c,u]=Dg(t,a);if(l){let d=t;c&&(d=[ch(c),...d]),u&&(d=[...d,ch(u)]);const f=[];c&&f.push({opType:"simple",child1:[],child2:[],op:c,data:0}),f.push({opType:"commutator",child1:Ti(i,e+1,d.slice(0,a)),child2:Ti(i,e+1,d.slice(a,d.length/2)),op:[0,0,0,0],data:0}),u&&f.push({opType:"simple",child1:[],child2:[],op:u,data:0}),n.push(f)}}let r=Og(t);r>1&&e===1&&n.push([{opType:"conjugate",child1:Ti(i,e+1,t.slice(0,r)),child2:Ti(i,e+1,t.slice(r,t.length-r)),op:[0,0,0,0],data:0}]);for(let a=1;a<t.length;a++)n.push([...Ti(i,e+1,t.slice(0,t.length-a)),...Ti(i,e+1,t.slice(t.length-a))]);e===1&&console.log("co-candidates",n);let s=-1,o=[];for(const a of n){const l=[];let c=0,u=0;for(u=0;u<a.length;u++)if(a[u].opType!=="simple"){if(c<u){const f=a.slice(c,u).map(_=>_.op),m=la(i.n,f);l.push(...m.map(_=>({opType:"simple",child1:[],child2:[],op:_,data:0})))}c=u+1,l.push(a[u])}if(c<u){const f=a.slice(c,u).map(m=>m.op);la(i.n,f),l.push(...f.map(m=>({opType:"simple",child1:[],child2:[],op:m,data:0})))}const d=Qs(l);(s===-1||d<s)&&(s=d,o=l)}return o}function Ng(i,e,t){let n={depthLimit:e,maxDepth:0,n:i},r=Ti(n,1,t);const s=la(i,t);if(!df(t,s)){const o=Qs(r),a={depthLimit:e,maxDepth:0,n:i},l=Ti(a,1,s);Qs(l)<o&&(r=l,n=a)}return{alg:rs(i,r),complete:n.maxDepth<=e}}function la(i,e){const t=n=>{const r=[],s=n[0][0];let o=-1,a=0;for(let l=0;l<i;l++){let c=0;for(const u of n){const[d,f,m,_]=u;l>=m&&l<_&&(c+=f)}c!==a&&(o>=0&&a!==0&&r.push([s,a,o,l]),o=l,a=c)}return o>=0&&a!==0&&r.push([s,a,o,i]),r};for(;;){const n=[];for(let r=0;r<e.length;){const s=e[r][0];let o=r+1;for(;o<e.length&&e[o][0]===s;o++);o===r+1?n.push(e[r]):n.push(...t(e.slice(r,o))),r=o}if(df(e,n))return n;e=n}}function ff(i,e,t,n,r){const s=(t/90%4+4)%4-2,o=l=>l===0?"2":l===1?"'":"";if(n===0&&r===i)return"xyz"[e].toLowerCase()+o(-s);const a="MES"[e];if(n*2===i-1&&r===n+1)return a+o(a==="S"?-s:s);if(n===1&&r===i-1)return a.toLowerCase()+o(a==="S"?-s:s);if(n+r>=i){const l="RUF"[e],c=i-r,u=i-n;return(u===1?"":u===c+1?`${c+1}`:`${c+1}-${u}`)+l+o(-s)}else{const l="LDB"[e],c=n,u=r;return(u===1?"":u===c+1?`${c+1}`:`${c+1}-${u}`)+l+o(s)}}function ca(i,e){const t=[];for(const n of e){const[r,s,o,a]=n;s!==0&&t.push(ff(i,r,s,o,a))}return t.join(" ")}function Fg(i,e,t){let{position:n,T:r,F:s}=i;for(const[o,a,l,c]of e)if(n[o]>=l&&n[o]<c){const[u,d,f]=n;s=ol(s,o,a),r=ol(r,o,a);const m=(t-1)/2,[_,x,p]=ol([u-m,d-m,f-m],o,a);n=[_+m,x+m,p+m]}return{position:n,T:r,F:s}}function Yl(i,e){const t=fs(e,i);if(t.length===3){const[n,r,s]=t.map(l=>l.face),o=["U","F","R","L","B","D"],a=(l,c,u)=>l+o.filter(d=>d===c||d===u).join("");return[a(n,r,s),a(r,s,n),a(s,n,r)]}else if(t.length===2){const[n,r]=t,s=(o,a)=>{const l=n.a===0||n.a===i-1?n.b:n.a;return o.face+a.face+(l*2===i-1?"":l+1)};return[s(n,r),s(r,n)]}else{const n=t[0],r=`${n.a+1}`,s=`${n.b+1}`,o=r.length+s.length===2?"":"-";return[n.face+r+o+s]}}function Bg(i){let e=Zs,t=Ks;for(let n=1;;n++){for(const r of i)e=ah(r.nT,r.nF,e),t=ah(r.nT,r.nF,t);if(as(e,Zs)&&as(t,Ks))return n}}function kg(i){const e=(r,s)=>{for(;s;){const o=s;s=r%s,r=o}return r},t=(r,s)=>r*s/e(r,s);let n=1;for(const r of i){const s=Bg(r);n=t(n,s*r.length)}return n}function pf(i,e,t=!1){if(!t||!i.includes("  "))return ca(e,oa(i,e));const n=[[]];for(const r of oa(i.trim(),e,!0))r?n[n.length-1].push(r):n.push([]);return n.map(r=>ca(e,r)).filter(Boolean).join("  ")}function eo(i,e=3,t=!1,n=""){const r=oa(i,e),o=[...oa(n,e),...r],a={},l=[],c=(u,d,f)=>{if(u*e*e+d*e+f in a)return;let _={position:[u,d,f],T:Zs,F:Ks};const x=[];for(;;){let p=Fg(_,o,e);if(a[Eg(...p.position,e)]=!0,!as(p.position,_.position)||!as(p.T,_.T)||!as(p.F,_.F)){const g=Pg(p.T,p.F,_.position,e);x.push({p1:_.position,p2:p.position,nT:p.T,nF:p.F,rotation:g})}if(as(p.position,[u,d,f]))break;_={position:p.position,T:Zs,F:Ks}}x.length>0&&l.push(x)};if(t)for(let u=0;u<e;u++)for(let d=0;d<e;d++)for(let f=0;f<e;f++)c(u,d,f);else{for(let u=0;u<e;u++)for(let d=0;d<e;d++)c(u,d,0),c(u,d,e-1);for(let u=0;u<e;u++)for(let d=1;d<e-1;d++)c(u,0,d),c(u,e-1,d);for(let u=1;u<e-1;u++)for(let d=1;d<e-1;d++)c(0,u,d),c(e-1,u,d)}return{N:e,alg:i,regulatedAlg:ca(e,r),simplifiedAlg:ca(e,la(e,r)),ops:r,cycles:l.map(u=>u.map(d=>d.p1)).filter(u=>u.length>1),rotates:l.filter(u=>u.length===1).map(u=>({unit:{position:u[0].p1,T:u[0].nT,F:u[0].nF},degree:u[0].rotation[1]})),permutations:l,order:kg(l),getAllFacesColors:function(){return Gg(this)}}}function fs(i,e){const[t,n,r]=i,s=[];return n===e-1&&s.push({face:"U",a:t,b:r}),r===e-1&&s.push({face:"F",a:t,b:e-1-n}),t===e-1&&s.push({face:"R",a:e-1-r,b:e-1-n}),t===0&&s.push({face:"L",a:r,b:e-1-n}),n===0&&s.push({face:"D",a:t,b:e-1-r}),r===0&&s.push({face:"B",a:e-1-t,b:e-1-n}),s}function zg(i,e){const{face:t,a:n,b:r}=i;switch(t){case"U":return[n,e-1,r];case"F":return[n,e-1-r,e-1];case"R":return[e-1,e-1-r,e-1-n];case"B":return[e-1-n,e-1-r,0];case"L":return[0,e-1-r,n];case"D":return[n,0,e-1-r]}}function wa(i,e){const t=(a,l,c=["U","F","R","L","B","D"])=>{if(a.length===0)return c;const u={U:0,D:0,F:0,B:0,L:0,R:0};for(const f of a)for(const m of fs(f,l))u[m.face]++;const d=[...c].sort((f,m)=>u[m]-u[f])[0];return[d,...t(a.filter(f=>fs(f,l).every(m=>m.face!==d)),l,c.filter(f=>f!==d))]},n=(a,l)=>{for(const c of l)for(const u of a)if(u.face===c)return u;throw new Error("unreachable")},r=(a,l,c)=>{const u=n(fs(a,l),c),d=Yl(l,a).find(f=>f[0]===u.face);return{point:a,facePoint:u,name:d}},s=t(i.map(a=>a.map(l=>l.p1)).flat(),e),o=[];for(const a of i){const l=t(a.map(c=>c.p1),e,[...s]);o.push(a.map(c=>({...c,p1:r(c.p1,e,l),p2:r(c.p2,e,l)})))}return o}function bc(i){return{U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]}[i]}function Hg(i){const[e,t,n]=i;if(e===-1)return"L";if(e===1)return"R";if(t===-1)return"D";if(t===1)return"U";if(n===-1)return"B";if(n===1)return"F";throw new Error("unreachable")}function Gg(i){const e={U:[],F:[],R:[],L:[],D:[],B:[]},t=(n,r,s)=>{let o=[0,0,0];switch(s){case"U":o=n;break;case"F":o=r;break;case"L":o=Js(r,n);break;case"R":o=Js(n,r);break;case"B":o=r.map(l=>-l);break;case"D":o=n.map(l=>-l);break}return Hg(o)};for(const n of i.permutations)for(const r of n){const s=fs(r.p1,i.N),o=fs(r.p2,i.N);for(const a of s){const l=t(r.nT,r.nF,a.face);if(l!==a.face){const c=o.find(u=>u.face===l);e[c.face].push({a:c.a,b:c.b,color:a.face})}}}return e}function mf(i,e,t,n,r,s,o){const a=i.createLinearGradient(e,t,n,r);a.addColorStop(0,"rgba(255, 255, 255, 0)"),a.addColorStop(.1,s),a.addColorStop(1,s),i.strokeStyle=a;var l=n-e,c=r-t,u=Math.atan2(c,l);i.moveTo(e,t),i.lineTo(n,r),i.lineTo(n-o*Math.cos(u-Math.PI/6),r-o*Math.sin(u-Math.PI/6)),i.moveTo(n,r),i.lineTo(n-o*Math.cos(u+Math.PI/6),r-o*Math.sin(u+Math.PI/6))}function Ro(i,e,t,n,r){i.moveTo(e,t),i.lineTo(e-r*Math.cos(n-Math.PI/6),t-r*Math.sin(n-Math.PI/6)),i.moveTo(e,t),i.lineTo(e-r*Math.cos(n+Math.PI/6),t-r*Math.sin(n+Math.PI/6))}function gf(i,e,t,n,r,s){const o=i.createLinearGradient(e,t-s,e,t+s);o.addColorStop(0,"rgba(255, 255, 255, 0)"),o.addColorStop(.2,r),o.addColorStop(1,r),i.strokeStyle=r;const a=s/2;n===180?(i.beginPath(),i.arc(e,t,s,-Math.PI*.3,Math.PI*.5,!1),Ro(i,e,t+s,-Math.PI*1.1,a),i.stroke(),i.beginPath(),i.arc(e,t,s,Math.PI*.7,Math.PI*1.5,!1),Ro(i,e,t-s,-Math.PI*.1,a),i.stroke()):n>0?(i.arc(e,t,s,-Math.PI/2,Math.PI,!1),Ro(i,e-s,t,-Math.PI*.6,a)):n<0&&(i.arc(e,t,s,-Math.PI/2,0,!0),Ro(i,e+s,t,-Math.PI*.4,a))}class Sc{constructor(){Xe(this,"palette",["rgb(0, 0, 255)","rgb(255, 0, 0)","rgb(0, 128, 0)","rgb(255, 0, 255)","rgb(0, 128, 255)","rgb(255, 128, 0)","rgb(255, 128, 128)","rgb(255, 64, 192)","rgb(128, 128, 192)","rgb(240, 192, 57)","#3f6fbc","#ae7dbe","#d23d9e","#589cd1"]);Xe(this,"index",0)}nextColor(){const e=this.palette[this.index];return this.index=(this.index+1)%this.palette.length,e}}function Vg(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function Wg(i){const e=Math.sqrt(Vg(i,i));return e===0?i:i.map(t=>t/e)}function $g(i,e){return i.map(t=>t*e)}function Xg(i,e){return i.map((t,n)=>t+e[n])}function _f(i,e){return i.map((t,n)=>t-e[n])}function jg(i){const e=~~i.clientWidth,t=~~i.clientHeight,n=2;return i.width!==e*n||i.height!==t*n?(i.width=e*n,i.height=t*n,!0):!1}function qg(i){for(;i.firstChild;)i.removeChild(i.lastChild)}function kt(i,e,t){const n=document.createElement(i);return e&&n.classList.add(...e.split(" ")),t&&(n.style.cssText=t),n}function Ht(i,e){return kt("div",i,e)}function ri(i,e,t="",n="btn btn-outline-secondary"){const r=kt("button",n);return r.textContent=i,t&&(r.title=t),r.onclick=e,r}function Yg(i,e,t){return`hsl(${(r=>{let s=9;for(let o=0;o<r.length;)s=Math.imul(s^r.charCodeAt(o++),387420489);return s^s>>>9})(i)%360}, ${e}%, ${t}%)`}function Zg(i,e){const t=i.indexOf(e);return i[(t+1)%i.length]}function Kg(i,e=0){const t=i.getImageData(0,0,i.canvas.width,i.canvas.height),{width:n,height:r}=i.canvas;let s=r,o=0,a=n,l=0;for(let c=0;c<r;c++){let u=!0;for(let d=0;d<n;d++){const f=(c*n+d)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){s=c;break}}for(let c=r-1;c>=0;c--){let u=!0;for(let d=0;d<n;d++){const f=(c*n+d)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){o=c+1;break}}for(let c=0;c<n;c++){let u=!0;for(let d=0;d<r;d++){const f=(d*n+c)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){a=c;break}}for(let c=n-1;c>=0;c--){let u=!0;for(let d=0;d<r;d++){const f=(d*n+c)*4;if(t.data[f+3]>0){u=!1;break}}if(!u){l=c+1;break}}return s=Math.max(0,s-e),o=Math.min(r,o+e),a=Math.max(0,a-e),l=Math.min(n,l+e),{top:s,bottom:o,left:a,right:l}}function Jg(i,e=0){const t=i.canvas,n=t.width,r=t.height,s=new Uint8Array(n*r*4);i.readPixels(0,0,n,r,i.RGBA,i.UNSIGNED_BYTE,s);let o=r,a=0,l=n,c=0;for(let u=0;u<r;u++){let d=!0;for(let f=0;f<n;f++){const m=(u*n+f)*4;if(s[m+3]>0){d=!1;break}}if(!d){o=u;break}}for(let u=r-1;u>=0;u--){let d=!0;for(let f=0;f<n;f++){const m=(u*n+f)*4;if(s[m+3]>0){d=!1;break}}if(!d){a=u+1;break}}for(let u=0;u<n;u++){let d=!0;for(let f=0;f<r;f++){const m=(f*n+u)*4;if(s[m+3]>0){d=!1;break}}if(!d){l=u;break}}for(let u=n-1;u>=0;u--){let d=!0;for(let f=0;f<r;f++){const m=(f*n+u)*4;if(s[m+3]>0){d=!1;break}}if(!d){c=u+1;break}}return o=Math.max(0,o-e),a=Math.min(r,a+e),l=Math.max(0,l-e),c=Math.min(n,c+e),{top:o,bottom:a,left:l,right:c}}function Qg(i,e,t,n,r){const s=document.createElement("canvas");return s.width=r-n,s.height=t-e,s.getContext("2d").drawImage(i.canvas,n,e,r-n,t-e,0,0,r-n,t-e),s.toDataURL("image/png")}function e_(i,e,t,n,r){const s=r-n,o=t-e,a=new Uint8Array(s*o*4);i.readPixels(n,e,s,o,i.RGBA,i.UNSIGNED_BYTE,a);const l=new Uint8Array(s*o*4);for(let f=0;f<o;f++){const m=f*s*4,_=(o-f-1)*s*4;l.set(a.subarray(m,m+s*4),_)}for(let f=0;f<l.length;f+=4){const m=l[f+3]/255;m>0&&(l[f]=l[f]/m,l[f+1]=l[f+1]/m,l[f+2]=l[f+2]/m)}const c=document.createElement("canvas");c.width=s,c.height=o;const u=c.getContext("2d"),d=new ImageData(new Uint8ClampedArray(l),s,o);return u.putImageData(d,0,0),c.toDataURL("image/png")}function t_(i,e,t=!1){let n="";if(t){const{top:r,bottom:s,left:o,right:a}=Kg(i);n=Qg(i,r,s,o,a)}else n=i.canvas.toDataURL("image/png");vf(n,e)}function n_(i,e,t=!1){let n="";if(t){const{top:r,bottom:s,left:o,right:a}=Jg(i);n=e_(i,r,s,o,a)}else n=i.canvas.toDataURL("image/png");vf(n,e)}function vf(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}const i_=[{name:"c3s",algorithm:"iL iF jD iF' U iF jD' iF' U' iL'",tags:["atom"],desc:"3-cycle on single face centers",validateParam:(i,e)=>{i<4&&(i=4);const t=Co(e[0]||0,2,~~(i/2)),n=Co(e[1]||0,2,~~((i+1)/2));return{n:i,param:[t,n]}}},{name:"SwapEdge",algorithm:"iR2 B2 U2 iL U2 iR' U2 iR U2 F2 iR F2 iL' B2 iR2",tags:["atom"],validateParam:(i,e)=>{i<4&&(i=4);const t=Co(e[0]||0,2,1/0);return{n:i,param:[t]}}},{name:"SwapEdge2",algorithm:"iB2 D' iR' U' iU iR U' iR U iR iU' iR' iU iR U iR U' iR U' iU' iR' U2 D iB2",tags:["atom"],validateParam:(i,e)=>{i<4&&(i=4);const t=Co(e[0]||0,2,1/0);return{n:i,param:[t]}}},{name:"SwapEdge4x4x4",algorithm:"2R' U' 2U 2R U' 2R U 2R 2U' 2R' 2U 2R U 2R U' 2R 1-2U' 2R' U2",tags:["atom"],validateParam:i=>({n:Math.max(4,i),param:[]})}],r_=`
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

`,Cs=[];function Ta(){var e,t;if(Cs.length!==0)return Cs;Cs.push(...i_);let i=[];for(const n of r_.split(/\n/g)){const r=n.match(/^\[(.*)\]$/);if(r){i=r[1].split(",").map(o=>o.trim());continue}const s=n.match(/^(\[([^)]+)\])?\s*([^:]+)\s*:\s*(.*)$/);if(s){const o=((e=s[2])==null?void 0:e.split(",").map(c=>c.trim()))||[],a=s[3],l=s[4].split("//");Cs.push({name:a,algorithm:l[0].trim(),tags:[...i,...o],desc:(t=l[1])==null?void 0:t.trim()})}}return Cs}function s_(i){return Ta().find(e=>e.name.toLowerCase()===i.toLowerCase())}function o_(i,e){const t=i.lastIndexOf("$",e-1),n=t<0?"":i.slice(t,e);if(!/^\$(?:[\w.]*|\{[^}]*)$/.test(n))return{start:e,end:e,text:""};const r=i.slice(e),s=n.startsWith("${")?r.match(/^[^${}]*\}/):r.match(/^[\w.]*/);return{start:t,end:e+((s==null?void 0:s[0].length)??0),text:n}}function a_(i,e){const t=i.replace(/^\$\{?/,"").toLowerCase(),n=[],r=[];for(const s of e){const o=s.toLowerCase(),a=/^[\w.]+$/.test(s)?"$"+s:"${"+s+"}";if(o===t)n.unshift(a);else if(o.startsWith(t))n.push(a);else{let l=0;for(const c of o)c===t[l]&&l++;l===t.length&&r.push(a)}}return n.concat(r)}function Zl(i){return i.match(/^\(.*\)'$/)?i.slice(1,i.length-2):`(${i})'`}function Kl(i){return/[A-Za-z]/.test(i)&&!/[xyzMESmesLRFBUDlrfbudhw]/.test(i)}function xf(i){const e=[];for(const t of i)Kl(t)&&e.indexOf(t)<0&&e.push(t);return e}function*l_(i){const e=/\$(?:\{[^}]*\}?|[\w.]*)|[)\]]'?\d*|(?:(?:\d+|[A-Za-z])?-(?:\d+|[A-Za-z])|\d+)?[LRFBUDMESlrfbudmesxyz]w?\d*'?|\d+|./gs;for(const[t]of i.matchAll(e))if(t.startsWith("$"))yield{value:t,kind:"reference"};else if("()[]".includes(t[0]))yield{value:t,kind:"control"};else if(t.length===1&&Kl(t))yield{value:t,kind:"variable"};else if(/[A-Za-z]-|-[A-Za-z]/.test(t))for(const n of t)yield{value:n,kind:Kl(n)?"variable":"bold"};else yield{value:t,kind:/[a-z-]/.test(t)?"bold":"plain"}}function c_(i,e){const t=xf(i);for(let n=0;n<t.length&&n<e.length;n++)i=i.replaceAll(t[n],e[n]);return i}function uh(i,e,t){if(i.startsWith(e)){const n=i.indexOf(t,e.length);if(n>=0)return i.slice(e.length,n)}}function Mc(i,e,t){for(let s="";s!==i;){s=i;const o=i.indexOf("$");if(o<0)break;let a,l=uh(i.slice(o+1),"{","}");if(l)a=o+1+l.length+2;else{const f=i.slice(o+1).match(/^[A-Za-z0-9_.]+/);f&&(l=f[0],a=o+1+l.length)}if(!l||!a)throw new SyntaxError('Expected an algorithm name after "$", such as $PLL.Jb.');const c=s_(l);if(!c)throw new SyntaxError(`Unknown algorithm "${l}".`);let u=c.algorithm;const d=uh(i.slice(a),"(",")");d&&(a+=d.length+2,u=c_(u,d.split(",").map(f=>f.trim()))),i=i.slice(0,o)+"("+u+")"+i.slice(a)}const n=[...e],r=xf(i);for(let s=n.length;s<r.length;s++)n.push("1");n.length=r.length;for(let s=0;s<r.length;s++)i=i.replaceAll(r[s],n[s]);return i=i.replaceAll("h",`${~~(t/2)}`),{resolvedAlgorithm:i,paramNames:r,actualParamValues:n}}function Co(i,e,t){return i<e&&(i=e),i>t&&(i=t),i}function u_(i,e,t,n=!0){const r=performance.now(),s=t.getContext("2d");s.reset(),s.clearRect(0,0,t.width,t.height);const[o,a]=[10,10];s.translate(o,a),s.lineCap="round",s.lineJoin="round",s.lineWidth=3;const c={"1 face":f_,"3 faces":p_,"5 faces":m_,"6 faces":g_,"6 faces 2":__}[i](t.width-o*2,t.height-a*2,e);v_(e,s,c,n),console.log("r2d render time",performance.now()-r)}function h_(i,e,t,n){const s=Math.min(e,t)-20;if(s<=0)throw new RangeError("drawPLL requires width and height greater than 20");const o=(e-s)/2,a=(t-s)/2;i.save();try{i.clearRect(0,0,e,t),d_(n,i,o,a,s)}finally{i.restore()}}function d_(i,e,t,n,r){const s=i.N,o=r/s,a={U:"hsl(60, 100%, 90%)",F:"hsl(0, 100%, 90%)",R:"hsl(120, 100%, 85%)",B:"hsl(23, 100%, 90%)",L:"hsl(240, 100%, 90%)",D:"hsl(120, 100%, 100%)"},l=i.getAllFacesColors();e.lineCap="round",e.lineJoin="round",e.lineWidth=9/s,e.fillStyle=a.U,e.fillRect(t,n,r,r);for(const{a:d,b:f,color:m}of l.U)e.fillStyle=a[m],e.fillRect(t+d*o,n+f*o,o,o);for(let d=0;d<=s;d++){const f=d*o;e.beginPath(),e.moveTo(t+f,n),e.lineTo(t+f,n+r),e.moveTo(t,n+f),e.lineTo(t+r,n+f),e.stroke()}const c=new Sc;e.shadowColor="rgba(0, 0, 0, .4)",e.shadowBlur=15,e.lineWidth=5;const u=d=>[t+(d.point[0]+.5)*o,n+(d.point[2]+.5)*o];for(const d of wa(i.permutations,s))if(d.every(f=>f.p1.point[1]===s-1&&f.p2.point[1]===s-1))if(d.length>1){const f=d.map(_=>u(_.p1)),m=c.nextColor();for(let _=0;_<f.length;_++){const[x,p]=f[_],[g,E]=f[(_+1)%f.length];e.beginPath(),mf(e,x,p,g,E,m,20),e.stroke()}}else{const f=c.nextColor(),[m,_]=u(d[0].p1);e.beginPath(),gf(e,m,_,d[0].rotation[1],f,20),e.stroke()}}function yf(i){const e=wa(i.permutations,i.N),t={U:0,F:0,R:0,L:0,D:0,B:0};for(const n of e)for(const r of n)t[r.p1.facePoint.face]++;return t}function _n(i,e,t,n=t){return[[i,e],[i+t,e],[i+t,e+n],[i,e+n]]}function f_(i,e,t){const n=Math.floor(Math.min(i/17,e/14)),r=n*14,s=n*2,o=yf(t);return["U","F","R","L","D","B"].sort((l,c)=>o[c]-o[l]).map((l,c)=>({name:l,priority:6-c,shape:c===0?_n(0,0,r):_n(r+n,(c-1)*3*n,s)}))}function p_(i,e,t){const n=Math.floor(Math.min(i/2.25,e/2)),r=n/4,s=(f,m)=>{if(f===0)return[n,n];const _=f%2===m?n*.9:n,x=Math.PI/6+Math.PI/3*(f-1);return[n+_*Math.cos(x),n-_*Math.sin(x)]},o=yf(t),a=(o.U>=o.D?"U":"D")+(o.F>=o.B?"F":"B")+(o.R>=o.L?"R":"L");function l(f){switch(f){case"UFR":return["U",[2,1,0,3],"R",[0,1,6,5],"F",[3,0,5,4],"L","D","B"];case"UFL":return["U",[3,2,1,0],"F",[0,1,6,5],"L",[3,0,5,4],"B","D","R"];case"UBL":return["U",[0,3,2,1],"L",[0,1,6,5],"B",[3,0,5,4],"R","D","F"];case"UBR":return["U",[1,0,3,2],"B",[0,1,6,5],"R",[3,0,5,4],"F","D","L"];case"DFR":return["D",[4,0,6,5],"R",[2,1,6,0],"F",[3,2,0,4],"U","L","B"];case"DFL":return["D",[5,4,0,6],"F",[2,1,6,0],"L",[3,2,0,4],"U","B","R"];case"DBL":return["D",[6,5,4,0],"L",[2,1,6,0],"B",[3,2,0,4],"U","R","F"];case"DBR":return["D",[0,6,5,4],"B",[2,1,6,0],"R",[3,2,0,4],"U","F","L"]}throw new Error("invalid key")}const c=l(a),u=c[0]==="U"?0:1;return[{name:c[0],priority:6,shape:c[1].map(f=>s(f,u))},{name:c[2],priority:5,shape:c[3].map(f=>s(f,u))},{name:c[4],priority:4,shape:c[5].map(f=>s(f,u))},{name:c[6],priority:-1,shape:_n(0,0,r)},{name:c[7],priority:-2,shape:_n(0,2*n-r,r)},{name:c[8],priority:-3,shape:_n(2*n,n-r/2,r)}]}function m_(i,e,t){const[n,r,s,o]=[.5,.5,.5,.5],a=100,l=Math.floor(Math.min((i-a-20)/(1+n+r),e/(1+s+o))),c=[0,0],u=[l*(1+n+r),0],d=[l*(1+n+r),l*(1+s+o)],f=[0,l*(1+s+o)],m=[l*n,l*s],_=[l*(1+n),l*s],x=[l*(1+n),l*(1+s)],p=[l*n,l*(1+s)];return[{name:"U",priority:6,shape:[m,_,x,p]},{name:"F",priority:5,shape:[p,x,d,f]},{name:"R",priority:4,shape:[x,_,u,d]},{name:"L",priority:3,shape:[m,p,f,c]},{name:"B",priority:2,shape:[_,m,c,u]},{name:"D",priority:-1,shape:_n(l*(1+n+r)+20,0,a,a)}]}function g_(i,e,t){const n=Math.floor(Math.min(i/4,e/3));return[{name:"U",priority:6,shape:_n(n,0,n)},{name:"F",priority:5,shape:_n(n,n,n)},{name:"R",priority:4,shape:_n(2*n,n,n)},{name:"L",priority:3,shape:_n(0,n,n)},{name:"D",priority:2,shape:_n(n,2*n,n)},{name:"B",priority:-1,shape:_n(3*n,n,n)}]}function __(i,e,t){const s=Math.floor(Math.min(i/3.5,e/2.5))-2;return[{name:"U",priority:4,shape:[[s+.5*s,0],[2*s+.5*s,0],[2*s,s*.5],[s,s*.5]]},{name:"R",priority:5,shape:[[2*s,s*.5],[2*s+.5*s,0],[2*s+.5*s,s],[2*s,s+s*.5]]},{name:"F",priority:6,shape:_n(s,s*.5,s)},{name:"L",priority:3,shape:_n(0,s*.5,s)},{name:"D",priority:2,shape:_n(s,s+s*.5,s)},{name:"B",priority:-1,shape:_n(2*s+.5*s,0,s)}]}function v_(i,e,t,n=!0){const r=i.N,s=(_,x,p,g)=>{const E={U:"hsl(60, 100%, 90%)",F:"hsl(0, 100%, 90%)",R:"hsl(120, 100%, 85%)",B:"hsl(23, 100%, 90%)",L:"hsl(240, 100%, 90%)",D:"hsl(120, 100%, 100%)"},b=(y,A,z)=>{const J=[y];for(let k=1;k<z;k++)J.push([y[0]+k*(A[0]-y[0])/z,y[1]+k*(A[1]-y[1])/z]);return J.push(A),J},T=y=>y.reduce((z,J,k,$)=>[z[0]+J[0],z[1]+J[1]],[0,0]).map(z=>z/y.length);e.fillStyle=E[_],e.beginPath(),x.forEach((y,A)=>{A===0?e.moveTo(...y):e.lineTo(...y)}),e.closePath(),e.fill();const U=b(x[0],x[3],r),L=b(x[0],x[1],r),M=b(x[1],x[2],r),F=b(x[3],x[2],r);for(let y=0;y<=r;y++)e.beginPath(),e.moveTo(U[y][0],U[y][1]),e.lineTo(M[y][0],M[y][1]),e.moveTo(L[y][0],L[y][1]),e.lineTo(F[y][0],F[y][1]),e.stroke();const B=[];for(let y=0;y<L.length;y++)B.push(b(L[y],F[y],r));for(let y=0;y<r;y++)for(let A=0;A<r;A++){const z=`${_}-${y}-${A}`,J=T([B[y][A],B[y][A+1],B[y+1][A+1],B[y+1][A]]);g[z]=J}for(const{a:y,b:A,color:z}of p){e.fillStyle=E[z];const J=[B[y][A],B[y][A+1],B[y+1][A+1],B[y+1][A]];e.beginPath(),e.moveTo(...J[0]),e.lineTo(...J[1]),e.lineTo(...J[2]),e.lineTo(...J[3]),e.closePath(),e.fill(),e.stroke()}};e.lineCap="round",e.lineJoin="round",e.lineWidth=9/r;const o=i.getAllFacesColors(),a={};for(const _ of t)s(_.name,_.shape,o[_.name],a);const l=new Sc;e.shadowColor="rgba(0, 0, 0, .4)",e.shadowBlur=15,e.lineWidth=5;const c=_=>{const x=l.nextColor();for(let p=0;p<_.length;p++){const g=p===_.length-1?0:p+1,[E,b]=_[p],[T,U]=_[g];e.beginPath(),mf(e,E,b,T,U,x,20),e.stroke()}},u=(_,x)=>{const p=l.nextColor(),[g,E]=_;e.beginPath(),gf(e,g,E,x,p,20),e.stroke()},d=(_,x)=>_.every(p=>p.facePoint.face===_[0].facePoint.face&&p.facePoint.a>0&&p.facePoint.a<x-1&&p.facePoint.b>0&&p.facePoint.b<x-1),f=wa(i.permutations,i.N),m=_=>`${_.face}-${_.a}-${_.b}`;for(const _ of f)if(!(!n&&d(_.map(x=>x.p1),r)))if(_.length>1){const x=_.map(p=>a[m(p.p1.facePoint)]);c(x)}else{const x=_[0],p=a[m(x.p1.facePoint)];u(p,x.rotation[1])}}function Rn(i,e,t){const[n,r,s]=i,o=(t%360+360)%360,a=o===90?1:o===270?-1:0,l=o===0?1:o===180?-1:0,u=[[1,0,0,0,l,-a,0,a,l],[l,0,a,0,1,0,-a,0,l],[l,-a,0,a,l,0,0,0,1]][e];return[u[0]*n+u[1]*r+u[2]*s,u[3]*n+u[4]*r+u[5]*s,u[6]*n+u[7]*r+u[8]*s]}function bf(i,e,t,n){return[i+n-e,e-t+i]}function Sf(i,e,t,n){return[i-n+e,e+t-i]}function ua(i,e,t){return[i[0]+e,i[1]+t]}function On(i,e,t,n){const r=e[1]-i[1],s=i[0]-e[0],o=i[0]*r+i[1]*s,a=n[1]-t[1],l=t[0]-n[0],c=t[0]*a+t[1]*l,u=r*l-s*a;return u==0?i:[(o*l-c*s)/u,(r*c-a*o)/u]}function x_(i,e,t,n){const[r,s,o]=[e[0]- -i/2,e[1]-i/2,e[2]-i/2],[a,l,c]=[e,t,n].map(f=>[f[0]-r,f[1]-s,f[2]-o]),u=y_(i,a,l,c),d=[];for(let f=0;f<u.length;f++){const[m,_,x]=u[f],[p,g,E]=l,[b,T,U]=c;m===p&&_===g&&x===E||m===b&&_===T&&x===U||d.push(u[f])}return d.map(f=>[f[0]+r,f[1]+s,f[2]+o])}function y_(i,e,t,n){const r=i/2;let s=[0,0];if(t[0]===r&&(s=[1,-90]),t[0]===-r&&(s=[1,90]),t[1]===r&&(s=[0,90]),t[1]===-r&&(s=[0,-90]),t[2]===r&&(s=[2,0]),t[2]===-r&&(s=[0,180]),t=Rn(t,s[0],s[1]),n=Rn(n,s[0],s[1]),n[2]===-r)return S_(i,e,t,n).map(c=>Rn(c,s[0],-s[1]));if(n[2]===r)return[];let o=[2,0];return n[0]===r&&(o=[2,90]),n[0]===-r&&(o=[2,-90]),n[1]===-r&&(o=[2,180]),t=Rn(t,o[0],o[1]),n=Rn(n,o[0],o[1]),b_(i,e,t,n).map(l=>Rn(l,o[0],-o[1])).map(l=>Rn(l,s[0],-s[1]))}function b_(i,e,t,n){const[r,s]=[e[0],e[1]],[o,a]=[e[0]+i,e[1]],[l,c]=[t[0],t[1]],[u,d]=[n[0],e[1]+e[2]-n[2]];if(d===c)return[];const f=(r+o)/2,m=s+i/2,_=ua(Sf(f,m,u,d),-i,0),x=ua(bf(f,m,u,d),i,0),p=(U,L,M,F)=>(M-U)*(M-U)+(F-L)*(F-L),g=p(l,c,u,d),E=p(l,c,..._),b=p(l,c,...x),T=Math.min(g,E,b);if(T===g)return[[On([r,s],[o,a],[l,c],[u,d])[0],s,e[2]]];if(T===E){const U=On([r,s],[r,s+1],[l,c],_),L=On([r,s],[o,a],[l,c],_);return[[r,U[1],e[2]],[r,s,e[2]-(r-L[0])]]}else if(T===b){const U=On([o,a],[o,a+1],[l,c],x),L=On([r,s],[o,a],[l,c],x);return[[o,U[1],e[2]],[o,a,e[2]-(L[0]-o)]]}return[]}function Lo(i,e,t,n){const[r,s,o]=e,[a,l,c]=[r+i,s,o],[u,d]=[t[0],t[1]],[f,m]=[n[0],e[1]+i+s-n[1]],_=[u,d],x=[f,m],p=[r,s],g=[a,l],E=(r+a)/2,b=s+i+i/2,T=ua(Sf(E,b,f,m),-i,0),U=ua(bf(E,b,f,m),i,0),L=(M,F,B,y)=>(B-M)*(B-M)+(y-F)*(y-F);return[{distance:L(..._,...T),pathFunc:()=>{const M=On(_,T,p,g),F=On(_,T,p,[r,s+1]),B=On(_,T,[r,s+i],[a,l+i]);return[[M[0],s,o],[r,s,o-(F[1]-s)],[r,s-(r-B[0]),o-i]]}},{distance:L(..._,...x),pathFunc:()=>{const M=On(_,x,p,g),F=On(_,x,[r,s+i],[a,l+i]);return[[M[0],s,o],[F[0],s,o-i]]}},{distance:L(..._,...U),pathFunc:()=>{const M=On(_,U,p,g),F=On(_,U,g,[a,l+1]),B=On(_,U,[r,s+i],[a,l+i]);return[[M[0],l,c],[a,l,c-(F[1]-l)],[a,l-(B[0]-a),c-i]]}}]}function S_(i,e,t,n){const r=[...Lo(i,e,t,n),...Lo(i,e,Rn(t,2,90),Rn(n,2,90)),...Lo(i,e,Rn(t,2,180),Rn(n,2,180)),...Lo(i,e,Rn(t,2,270),Rn(n,2,270))],s=Math.min(...r.map(l=>l.distance)),o=r.findIndex(l=>l.distance===s);return r[o].pathFunc().map(l=>Rn(l,2,-90*~~(o/3)))}/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ec="162",zr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},M_=0,hh=1,E_=2,w_=0,Mf=1,T_=2,wi=3,mi=0,Cn=1,ti=2,ji=0,ps=1,dh=2,fh=3,ph=4,A_=5,xr=100,R_=101,C_=102,mh=103,gh=104,L_=200,P_=201,U_=202,D_=203,Jl=204,Ql=205,I_=206,O_=207,N_=208,F_=209,B_=210,k_=211,z_=212,H_=213,G_=214,V_=0,W_=1,$_=2,ha=3,X_=4,j_=5,q_=6,Y_=7,Ef=0,Z_=1,K_=2,qi=0,J_=1,Q_=2,e0=3,t0=4,n0=5,i0=6,r0=7,wf=300,_s=301,vs=302,ec=303,tc=304,Aa=306,nc=1e3,ni=1001,ic=1002,En=1003,_h=1004,Ls=1005,An=1006,al=1007,Sr=1008,Yi=1009,s0=1010,o0=1011,wc=1012,Tf=1013,Wi=1014,Ai=1015,to=1016,Af=1017,Rf=1018,Mr=1020,a0=1021,ii=1023,l0=1024,c0=1025,Er=1026,xs=1027,u0=1028,Cf=1029,h0=1030,Lf=1031,Pf=1033,ll=33776,cl=33777,ul=33778,hl=33779,vh=35840,xh=35841,yh=35842,bh=35843,Uf=36196,Sh=37492,Mh=37496,Eh=37808,wh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Lh=37814,Ph=37815,Uh=37816,Dh=37817,Ih=37818,Oh=37819,Nh=37820,Fh=37821,dl=36492,Bh=36494,kh=36495,d0=36283,zh=36284,Hh=36285,Gh=36286,f0=3200,p0=3201,m0=0,g0=1,Vi="",ui="srgb",Ji="srgb-linear",Tc="display-p3",Ra="display-p3-linear",da="linear",zt="srgb",fa="rec709",pa="p3",Gr=7680,Vh=519,_0=512,v0=513,x0=514,Df=515,y0=516,b0=517,S0=518,M0=519,Wh=35044,$h="300 es",rc=1035,Ri=2e3,ma=2001;class Lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xh=1234567;const zs=Math.PI/180,no=180/Math.PI;function Pr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function hn(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function E0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function w0(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function T0(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function A0(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function R0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function C0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function L0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function P0(i,e){return i+Math.random()*(e-i)}function U0(i){return i*(.5-Math.random())}function D0(i){i!==void 0&&(Xh=i);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I0(i){return i*zs}function O0(i){return i*no}function sc(i){return(i&i-1)===0&&i!==0}function N0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ga(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F0(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),m=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const If={DEG2RAD:zs,RAD2DEG:no,generateUUID:Pr,clamp:hn,euclideanModulo:Ac,mapLinear:E0,inverseLerp:w0,lerp:Hs,damp:T0,pingpong:A0,smoothstep:R0,smootherstep:C0,randInt:L0,randFloat:P0,randFloatSpread:U0,seededRandom:D0,degToRad:I0,radToDeg:O0,isPowerOfTwo:sc,ceilPowerOfTwo:N0,floorPowerOfTwo:ga,setQuaternionFromProperEuler:F0,normalize:bn,denormalize:ss};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e,t,n,r,s,o,a,l,c){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=r[0],p=r[3],g=r[6],E=r[1],b=r[4],T=r[7],U=r[2],L=r[5],M=r[8];return s[0]=o*x+a*E+l*U,s[3]=o*p+a*b+l*L,s[6]=o*g+a*T+l*M,s[1]=c*x+u*E+d*U,s[4]=c*p+u*b+d*L,s[7]=c*g+u*T+d*M,s[2]=f*x+m*E+_*U,s[5]=f*p+m*b+_*L,s[8]=f*g+m*T+_*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,m=c*s-o*l,_=t*d+n*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fl.makeScale(e,t)),this}rotate(e){return this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fl=new vt;function Of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function B0(){const i=_a("canvas");return i.style.display="block",i}const jh={};function k0(i){i in jh||(jh[i]=!0,console.warn(i))}const qh=new vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yh=new vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[Ji]:{transfer:da,primaries:fa,toReference:i=>i,fromReference:i=>i},[ui]:{transfer:zt,primaries:fa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ra]:{transfer:da,primaries:pa,toReference:i=>i.applyMatrix3(Yh),fromReference:i=>i.applyMatrix3(qh)},[Tc]:{transfer:zt,primaries:pa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Yh),fromReference:i=>i.applyMatrix3(qh).convertLinearToSRGB()}},z0=new Set([Ji,Ra]),Dt={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!z0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Po[e].toReference,r=Po[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Po[i].primaries},getTransfer:function(i){return i===Vi?da:Po[i].transfer}};function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class Nf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vr===void 0&&(Vr=_a("canvas")),Vr.width=e.width,Vr.height=e.height;const n=Vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ms(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H0=0;class Ff{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ml(r[o].image)):s.push(ml(r[o]))}else s=ml(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let G0=0;class Ln extends Lr{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,n=ni,r=ni,s=An,o=Sr,a=ii,l=Yi,c=Ln.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Pr(),this.name="",this.source=new Ff(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=wf;Ln.DEFAULT_ANISOTROPY=1;class dn{constructor(e=0,t=0,n=0,r=1){dn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],_=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,T=(m+1)/2,U=(g+1)/2,L=(u+f)/4,M=(d+x)/4,F=(_+p)/4;return b>T&&b>U?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=L/n,s=M/n):T>U?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=L/r,s=F/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=M/s,r=F/s),this.set(n,r,s,t),this}let E=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(p-_)/E,this.y=(d-x)/E,this.z=(f-u)/E,this.w=Math.acos((c+m+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class V0 extends Lr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const s=new Ln(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ff(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tr extends V0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Bf extends Ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class W0 extends Ln{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3];const f=s[o+0],m=s[o+1],_=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d!==x||l!==f||c!==m||u!==_){let p=1-a;const g=l*f+c*m+u*_+d*x,E=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const U=Math.sqrt(b),L=Math.atan2(U,g*E);p=Math.sin(p*L)/U,a=Math.sin(a*L)/U}const T=a*E;if(l=l*p+f*T,c=c*p+m*T,u=u*p+_*T,d=d*p+x*T,p===1-a){const U=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=U,c*=U,u*=U,d*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+u*d+l*m-c*f,e[t+1]=l*_+u*f+c*d-a*m,e[t+2]=c*_+u*m+a*f-l*d,e[t+3]=u*_-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=l(n/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d+f*m*_;break;case"YZX":this._x=f*u*d+c*m*_,this._y=c*m*d+f*u*_,this._z=c*u*_-f*m*d,this._w=c*u*d-f*m*_;break;case"XZY":this._x=f*u*d-c*m*_,this._y=c*m*d-f*u*_,this._z=c*u*_+f*m*d,this._w=c*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,n=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gl.copy(this).projectOnVector(e),this.sub(gl)}reflect(e){return this.sub(gl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gl=new V,Zh=new Ar;class lo{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Do.subVectors(this.max,Ps),Wr.subVectors(e.a,Ps),$r.subVectors(e.b,Ps),Xr.subVectors(e.c,Ps),Ii.subVectors($r,Wr),Oi.subVectors(Xr,$r),cr.subVectors(Wr,Xr);let t=[0,-Ii.z,Ii.y,0,-Oi.z,Oi.y,0,-cr.z,cr.y,Ii.z,0,-Ii.x,Oi.z,0,-Oi.x,cr.z,0,-cr.x,-Ii.y,Ii.x,0,-Oi.y,Oi.x,0,-cr.y,cr.x,0];return!_l(t,Wr,$r,Xr,Do)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,Wr,$r,Xr,Do))?!1:(Io.crossVectors(Ii,Oi),t=[Io.x,Io.y,Io.z],_l(t,Wr,$r,Xr,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new V,new V,new V,new V,new V,new V,new V,new V],Kn=new V,Uo=new lo,Wr=new V,$r=new V,Xr=new V,Ii=new V,Oi=new V,cr=new V,Ps=new V,Do=new V,Io=new V,ur=new V;function _l(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ur.fromArray(i,s);const a=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),u=n.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const $0=new lo,Us=new V,vl=new V;class Rc{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);const t=Us.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Us,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(vl)),this.expandByPoint(Us.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new V,xl=new V,Oo=new V,Ni=new V,yl=new V,No=new V,bl=new V;class kf{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(xl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Ni.dot(this.direction),l=-Ni.dot(Oo),c=Ni.lengthSq(),u=Math.abs(1-o*o);let d,f,m,_;if(u>0)if(d=o*l-a,f=o*a-l,_=s*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xl).addScaledVector(Oo,f),m}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),r=bi.dot(bi)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,r,s){yl.subVectors(t,e),No.subVectors(n,e),bl.crossVectors(yl,No);let o=this.direction.dot(bl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);const l=a*this.direction.dot(No.crossVectors(Ni,No));if(l<0)return null;const c=a*this.direction.dot(yl.cross(Ni));if(c<0||l+c>o)return null;const u=-a*Ni.dot(bl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(e,t,n,r,s,o,a,l,c,u,d,f,m,_,x,p){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,f,m,_,x,p)}set(e,t,n,r,s,o,a,l,c,u,d,f,m,_,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=m,g[7]=_,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),s=1/jr.setFromMatrixColumn(e,1).length(),o=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*d,_=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+_*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*d,_=c*u,x=c*d;t[0]=f+x*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*d,_=c*u,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*d,_=a*u,x=a*d;t[0]=l*u,t[4]=_*c-m,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=x-f*d,t[8]=_*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*d+_,t[10]=f-x*d}else if(e.order==="XZY"){const f=o*l,m=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=o*u,t[9]=m*d-_,t[2]=_*d-m,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,j0)}lookAt(e,t,n){const r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(n,Dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(n,Dn)),Fi.normalize(),Fo.crossVectors(Dn,Fi),r[0]=Fi.x,r[4]=Fo.x,r[8]=Dn.x,r[1]=Fi.y,r[5]=Fo.y,r[9]=Dn.y,r[2]=Fi.z,r[6]=Fo.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],p=n[10],g=n[14],E=n[3],b=n[7],T=n[11],U=n[15],L=r[0],M=r[4],F=r[8],B=r[12],y=r[1],A=r[5],z=r[9],J=r[13],k=r[2],$=r[6],W=r[10],ie=r[14],I=r[3],re=r[7],le=r[11],he=r[15];return s[0]=o*L+a*y+l*k+c*I,s[4]=o*M+a*A+l*$+c*re,s[8]=o*F+a*z+l*W+c*le,s[12]=o*B+a*J+l*ie+c*he,s[1]=u*L+d*y+f*k+m*I,s[5]=u*M+d*A+f*$+m*re,s[9]=u*F+d*z+f*W+m*le,s[13]=u*B+d*J+f*ie+m*he,s[2]=_*L+x*y+p*k+g*I,s[6]=_*M+x*A+p*$+g*re,s[10]=_*F+x*z+p*W+g*le,s[14]=_*B+x*J+p*ie+g*he,s[3]=E*L+b*y+T*k+U*I,s[7]=E*M+b*A+T*$+U*re,s[11]=E*F+b*z+T*W+U*le,s[15]=E*B+b*J+T*ie+U*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],_=e[3],x=e[7],p=e[11],g=e[15];return _*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*m-n*l*m)+x*(+t*l*m-t*c*f+s*o*f-r*o*m+r*c*u-s*l*u)+p*(+t*c*d-t*a*m-s*o*d+n*o*m+s*a*u-n*c*u)+g*(-r*a*u-t*l*d+t*a*f+r*o*d-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],_=e[12],x=e[13],p=e[14],g=e[15],E=d*p*c-x*f*c+x*l*m-a*p*m-d*l*g+a*f*g,b=_*f*c-u*p*c-_*l*m+o*p*m+u*l*g-o*f*g,T=u*x*c-_*d*c+_*a*m-o*x*m-u*a*g+o*d*g,U=_*d*l-u*x*l-_*a*f+o*x*f+u*a*p-o*d*p,L=t*E+n*b+r*T+s*U;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/L;return e[0]=E*M,e[1]=(x*f*s-d*p*s-x*r*m+n*p*m+d*r*g-n*f*g)*M,e[2]=(a*p*s-x*l*s+x*r*c-n*p*c-a*r*g+n*l*g)*M,e[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*m-n*l*m)*M,e[4]=b*M,e[5]=(u*p*s-_*f*s+_*r*m-t*p*m-u*r*g+t*f*g)*M,e[6]=(_*l*s-o*p*s-_*r*c+t*p*c+o*r*g-t*l*g)*M,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*m+t*l*m)*M,e[8]=T*M,e[9]=(_*d*s-u*x*s-_*n*m+t*x*m+u*n*g-t*d*g)*M,e[10]=(o*x*s-_*a*s+_*n*c-t*x*c-o*n*g+t*a*g)*M,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*m-t*a*m)*M,e[12]=U*M,e[13]=(u*x*r-_*d*r+_*n*f-t*x*f-u*n*p+t*d*p)*M,e[14]=(_*a*r-o*x*r-_*n*l+t*x*l+o*n*p-t*a*p)*M,e[15]=(o*d*r-u*a*r+u*n*l-t*d*l-o*n*f+t*a*f)*M,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,m=s*u,_=s*d,x=o*u,p=o*d,g=a*d,E=l*c,b=l*u,T=l*d,U=n.x,L=n.y,M=n.z;return r[0]=(1-(x+g))*U,r[1]=(m+T)*U,r[2]=(_-b)*U,r[3]=0,r[4]=(m-T)*L,r[5]=(1-(f+g))*L,r[6]=(p+E)*L,r[7]=0,r[8]=(_+b)*M,r[9]=(p-E)*M,r[10]=(1-(f+x))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=jr.set(r[0],r[1],r[2]).length();const o=jr.set(r[4],r[5],r[6]).length(),a=jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const c=1/s,u=1/o,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ri){const l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let m,_;if(a===Ri)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ma)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ri){const l=this.elements,c=1/(t-e),u=1/(n-r),d=1/(o-s),f=(t+e)*c,m=(n+r)*u;let _,x;if(a===Ri)_=(o+s)*d,x=-2*d;else if(a===ma)_=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const jr=new V,Jn=new qt,X0=new V(0,0,0),j0=new V(1,1,1),Fi=new V,Fo=new V,Dn=new V,Kh=new qt,Jh=new Ar;class Ci{constructor(e=0,t=0,n=0,r=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const Qh=new V,qr=new Ar,Si=new qt,Bo=new V,Ds=new V,Y0=new V,Z0=new Ar,ed=new V(1,0,0),td=new V(0,1,0),nd=new V(0,0,1),K0={type:"added"},J0={type:"removed"},Sl={type:"childadded",child:null},Ml={type:"childremoved",child:null};class vn extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new V,t=new Ci,n=new Ar,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qt},normalMatrix:{value:new vt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ds,Bo,this.up):Si.lookAt(Bo,Ds,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(Si),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(K0),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++){const s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}vn.DEFAULT_UP=new V(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new V,Mi=new V,El=new V,Ei=new V,Yr=new V,Zr=new V,id=new V,wl=new V,Tl=new V,Al=new V;class fi{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qn.subVectors(r,t),Mi.subVectors(n,t),El.subVectors(e,t);const o=Qn.dot(Qn),a=Qn.dot(Mi),l=Qn.dot(El),c=Mi.dot(Mi),u=Mi.dot(El),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,m=(c*l-a*u)*f,_=(o*u-a*l)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),Mi.subVectors(e,t),Qn.cross(Mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Yr.subVectors(r,n),Zr.subVectors(s,n),wl.subVectors(e,n);const l=Yr.dot(wl),c=Zr.dot(wl);if(l<=0&&c<=0)return t.copy(n);Tl.subVectors(e,r);const u=Yr.dot(Tl),d=Zr.dot(Tl);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Yr,o);Al.subVectors(e,s);const m=Yr.dot(Al),_=Zr.dot(Al);if(_>=0&&m<=_)return t.copy(s);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Zr,a);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return id.subVectors(s,r),a=(d-u)/(d-u+(m-_)),t.copy(r).addScaledVector(id,a);const g=1/(p+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=Ac(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Rl(o,s,e+1/3),this.g=Rl(o,s,e),this.b=Rl(o,s,e-1/3)}return Dt.toWorkingColorSpace(this,r),this}setStyle(e,t=ui){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){const n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=pl(e.r),this.g=pl(e.g),this.b=pl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return Dt.fromWorkingColorSpace(gn.copy(this),e),Math.round(hn(gn.r*255,0,255))*65536+Math.round(hn(gn.g*255,0,255))*256+Math.round(hn(gn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(gn.copy(this),t);const n=gn.r,r=gn.g,s=gn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=ui){Dt.fromWorkingColorSpace(gn.copy(this),e);const t=gn.r,n=gn.g,r=gn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ko);const n=Hs(Bi.h,ko.h,t),r=Hs(Bi.s,ko.s,t),s=Hs(Bi.l,ko.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Lt;Lt.NAMES=Hf;let Q0=0;class Ca extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=ps,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=Ql,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ql&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class io extends Ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new V,zo=new Re;class pi{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return k0("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wh&&(e.usage=this.usage),e}}class Gf extends pi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vf extends pi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Yt extends pi{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ev=0;const Gn=new qt,Cl=new vn,Kr=new V,In=new lo,Is=new lo,un=new V;class $n extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?Vf:Gf)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const t=[];for(let n=0,r=e.length;n<r;n++){const s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(In.min,Is.min),In.expandByPoint(un),un.addVectors(In.max,Is.max),In.expandByPoint(un)):(In.expandByPoint(Is.min),In.expandByPoint(Is.max))}In.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(un));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(e,c),un.add(Kr)),r=Math.max(r,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new V,l[F]=new V;const c=new V,u=new V,d=new V,f=new Re,m=new Re,_=new Re,x=new V,p=new V;function g(F,B,y){c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,y),f.fromBufferAttribute(s,F),m.fromBufferAttribute(s,B),_.fromBufferAttribute(s,y),u.sub(c),d.sub(c),m.sub(f),_.sub(f);const A=1/(m.x*_.y-_.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(A),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(A),a[F].add(x),a[B].add(x),a[y].add(x),l[F].add(p),l[B].add(p),l[y].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,B=E.length;F<B;++F){const y=E[F],A=y.start,z=y.count;for(let J=A,k=A+z;J<k;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const b=new V,T=new V,U=new V,L=new V;function M(F){U.fromBufferAttribute(r,F),L.copy(U);const B=a[F];b.copy(B),b.sub(U.multiplyScalar(U.dot(B))).normalize(),T.crossVectors(L,B);const A=T.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,A)}for(let F=0,B=E.length;F<B;++F){const y=E[F],A=y.start,z=y.count;for(let J=A,k=A+z;J<k;J+=3)M(e.getX(J+0)),M(e.getX(J+1)),M(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let m=0,_=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let g=0;g<u;g++)f[_++]=c[m++]}return new pi(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $n,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rd=new qt,hr=new kf,Ho=new Rc,sd=new V,Jr=new V,Qr=new V,es=new V,Ll=new V,Go=new V,Vo=new Re,Wo=new Re,$o=new Re,od=new V,ad=new V,ld=new V,Xo=new V,jo=new V;class Qt extends vn{constructor(e=new $n,t=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Go.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(Ll.fromBufferAttribute(d,e),o?Go.addScaledVector(Ll,u):Go.addScaledVector(Ll.sub(t),u))}t.add(Go)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),hr.copy(e.ray).recast(e.near),!(Ho.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Ho,sd)===null||hr.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(rd.copy(s).invert(),hr.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const p=f[_],g=o[p.materialIndex],E=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let T=E,U=b;T<U;T+=3){const L=a.getX(T),M=a.getX(T+1),F=a.getX(T+2);r=qo(this,g,e,n,c,u,d,L,M,F),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=_,g=x;p<g;p+=3){const E=a.getX(p),b=a.getX(p+1),T=a.getX(p+2);r=qo(this,o,e,n,c,u,d,E,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const p=f[_],g=o[p.materialIndex],E=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let T=E,U=b;T<U;T+=3){const L=T,M=T+1,F=T+2;r=qo(this,g,e,n,c,u,d,L,M,F),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=_,g=x;p<g;p+=3){const E=p,b=p+1,T=p+2;r=qo(this,o,e,n,c,u,d,E,b,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function tv(i,e,t,n,r,s,o,a){let l;if(e.side===Cn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===mi,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:i}}function qo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Jr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,es);const u=tv(i,e,t,n,Jr,Qr,es,Xo);if(u){r&&(Vo.fromBufferAttribute(r,a),Wo.fromBufferAttribute(r,l),$o.fromBufferAttribute(r,c),u.uv=fi.getInterpolation(Xo,Jr,Qr,es,Vo,Wo,$o,new Re)),s&&(Vo.fromBufferAttribute(s,a),Wo.fromBufferAttribute(s,l),$o.fromBufferAttribute(s,c),u.uv1=fi.getInterpolation(Xo,Jr,Qr,es,Vo,Wo,$o,new Re)),o&&(od.fromBufferAttribute(o,a),ad.fromBufferAttribute(o,l),ld.fromBufferAttribute(o,c),u.normal=fi.getInterpolation(Xo,Jr,Qr,es,od,ad,ld,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new V,materialIndex:0};fi.getNormal(Jr,Qr,es,d.normal),u.face=d}return u}class co extends $n{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function _(x,p,g,E,b,T,U,L,M,F,B){const y=T/M,A=U/F,z=T/2,J=U/2,k=L/2,$=M+1,W=F+1;let ie=0,I=0;const re=new V;for(let le=0;le<W;le++){const he=le*A-J;for(let Ee=0;Ee<$;Ee++){const Oe=Ee*y-z;re[x]=Oe*E,re[p]=he*b,re[g]=k,c.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[g]=L>0?1:-1,u.push(re.x,re.y,re.z),d.push(Ee/M),d.push(1-le/F),ie+=1}}for(let le=0;le<F;le++)for(let he=0;he<M;he++){const Ee=f+he+$*le,Oe=f+he+$*(le+1),Q=f+(he+1)+$*(le+1),me=f+(he+1)+$*le;l.push(Ee,Oe,me),l.push(Oe,Q,me),I+=6}a.addGroup(m,I,B),m+=I,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ys(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Sn(i){const e={};for(let t=0;t<i.length;t++){const n=ys(i[t]);for(const r in n)e[r]=n[r]}return e}function nv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){return i.getRenderTarget()===null?i.outputColorSpace:Dt.workingColorSpace}const iv={clone:ys,merge:Sn};var rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends Ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $f extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new V,cd=new Re,ud=new Re;class Wn extends $f{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ts=-90,ns=1;class ov extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Wn(ts,ns,e,t);r.layers=this.layers,this.add(r);const s=new Wn(ts,ns,e,t);s.layers=this.layers,this.add(s);const o=new Wn(ts,ns,e,t);o.layers=this.layers,this.add(o);const a=new Wn(ts,ns,e,t);a.layers=this.layers,this.add(a);const l=new Wn(ts,ns,e,t);l.layers=this.layers,this.add(l);const c=new Wn(ts,ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Xf extends Ln{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class av extends Tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xf(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new co(5,5,5),s=new Ki({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:ji});s.uniforms.tEquirect.value=t;const o=new Qt(r,s),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=An),new ov(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Pl=new V,lv=new V,cv=new vt;class Gi{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Pl.subVectors(n,t).cross(lv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Pl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cv.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new Rc,Yo=new V;class Cc{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ri){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],x=r[10],p=r[11],g=r[12],E=r[13],b=r[14],T=r[15];if(n[0].setComponents(l-s,f-c,p-m,T-g).normalize(),n[1].setComponents(l+s,f+c,p+m,T+g).normalize(),n[2].setComponents(l+o,f+u,p+_,T+E).normalize(),n[3].setComponents(l-o,f-u,p-_,T-E).normalize(),n[4].setComponents(l-a,f-d,p-x,T-b).normalize(),t===Ri)n[5].setComponents(l+a,f+d,p+x,T+b).normalize();else if(t===ma)n[5].setComponents(a,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function uv(i,e){const t=e.isWebGL2,n=new WeakMap;function r(c,u){const d=c.array,f=c.usage,m=d.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,d,f),c.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function s(c,u,d){const f=u.array,m=u._updateRange,_=u.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&_.length===0&&i.bufferSubData(d,0,f),_.length!==0){for(let x=0,p=_.length;x<p;x++){const g=_[x];t?i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count):i.bufferSubData(d,g.start*f.BYTES_PER_ELEMENT,f.subarray(g.start,g.start+g.count))}u.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);if(d===void 0)n.set(c,r(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,c,u),d.version=c.version}}return{get:o,remove:a,update:l}}class uo extends $n{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,m=[],_=[],x=[],p=[];for(let g=0;g<u;g++){const E=g*f-o;for(let b=0;b<c;b++){const T=b*d-s;_.push(T,-E,0),x.push(0,0,1),p.push(b/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<a;E++){const b=E+c*g,T=E+c*(g+1),U=E+1+c*(g+1),L=E+1+c*g;m.push(b,T,L),m.push(T,U,L)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uo(e.width,e.height,e.widthSegments,e.heightSegments)}}var hv=`#ifdef USE_ALPHAHASH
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
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kv=`#ifdef USE_FOG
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
#endif`,Zx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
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
}`,_t={alphahash_fragment:hv,alphahash_pars_fragment:dv,alphamap_fragment:fv,alphamap_pars_fragment:pv,alphatest_fragment:mv,alphatest_pars_fragment:gv,aomap_fragment:_v,aomap_pars_fragment:vv,batching_pars_vertex:xv,batching_vertex:yv,begin_vertex:bv,beginnormal_vertex:Sv,bsdfs:Mv,iridescence_fragment:Ev,bumpmap_pars_fragment:wv,clipping_planes_fragment:Tv,clipping_planes_pars_fragment:Av,clipping_planes_pars_vertex:Rv,clipping_planes_vertex:Cv,color_fragment:Lv,color_pars_fragment:Pv,color_pars_vertex:Uv,color_vertex:Dv,common:Iv,cube_uv_reflection_fragment:Ov,defaultnormal_vertex:Nv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Bv,emissivemap_fragment:kv,emissivemap_pars_fragment:zv,colorspace_fragment:Hv,colorspace_pars_fragment:Gv,envmap_fragment:Vv,envmap_common_pars_fragment:Wv,envmap_pars_fragment:$v,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:rx,envmap_vertex:jv,fog_vertex:qv,fog_pars_vertex:Yv,fog_fragment:Zv,fog_pars_fragment:Kv,gradientmap_pars_fragment:Jv,lightmap_fragment:Qv,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:sx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:dx,lights_fragment_end:fx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:_x,map_fragment:vx,map_pars_fragment:xx,map_particle_fragment:yx,map_particle_pars_fragment:bx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Ex,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Lx,normal_pars_fragment:Px,normal_pars_vertex:Ux,normal_vertex:Dx,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Bx,opaque_fragment:kx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Gx,dithering_fragment:Vx,dithering_pars_fragment:Wx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:Kx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:ry,transmission_fragment:sy,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:_y,depth_frag:vy,distanceRGBA_vert:xy,distanceRGBA_frag:yy,equirect_vert:by,equirect_frag:Sy,linedashed_vert:My,linedashed_frag:Ey,meshbasic_vert:wy,meshbasic_frag:Ty,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Ly,meshnormal_vert:Py,meshnormal_frag:Uy,meshphong_vert:Dy,meshphong_frag:Iy,meshphysical_vert:Oy,meshphysical_frag:Ny,meshtoon_vert:Fy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Gy,sprite_vert:Vy,sprite_frag:Wy},Te={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},hi={basic:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Lt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Sn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Sn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Sn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Lt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Sn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Sn([Te.points,Te.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Sn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Sn([Te.common,Te.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Sn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Sn([Te.sprite,Te.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Sn([Te.common,Te.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Sn([Te.lights,Te.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};hi.physical={uniforms:Sn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const Zo={r:0,b:0,g:0},fr=new Ci,$y=new qt;function Xy(i,e,t,n,r,s,o){const a=new Lt(0);let l=s===!0?0:1,c,u,d=null,f=0,m=null;function _(p,g){let E=!1,b=g.isScene===!0?g.background:null;b&&b.isTexture&&(b=(g.backgroundBlurriness>0?t:e).get(b)),b===null?x(a,l):b&&b.isColor&&(x(b,1),E=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),b&&(b.isCubeTexture||b.mapping===Aa)?(u===void 0&&(u=new Qt(new co(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:ys(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),fr.copy(g.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(fr)),u.material.toneMapped=Dt.getTransfer(b.colorSpace)!==zt,(d!==b||f!==b.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,m=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Qt(new uo(2,2),new Ki({name:"BackgroundMaterial",uniforms:ys(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(b.colorSpace)!==zt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,g){p.getRGB(Zo,Wf(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(p,g=1){a.set(p),l=g,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:_}}function jy(i,e,t,n){const r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=p(null);let c=l,u=!1;function d(k,$,W,ie,I){let re=!1;if(o){const le=x(ie,W,$);c!==le&&(c=le,m(c.object)),re=g(k,ie,W,I),re&&E(k,ie,W,I)}else{const le=$.wireframe===!0;(c.geometry!==ie.id||c.program!==W.id||c.wireframe!==le)&&(c.geometry=ie.id,c.program=W.id,c.wireframe=le,re=!0)}I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(re||u)&&(u=!1,F(k,$,W,ie),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function f(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function m(k){return n.isWebGL2?i.bindVertexArray(k):s.bindVertexArrayOES(k)}function _(k){return n.isWebGL2?i.deleteVertexArray(k):s.deleteVertexArrayOES(k)}function x(k,$,W){const ie=W.wireframe===!0;let I=a[k.id];I===void 0&&(I={},a[k.id]=I);let re=I[$.id];re===void 0&&(re={},I[$.id]=re);let le=re[ie];return le===void 0&&(le=p(f()),re[ie]=le),le}function p(k){const $=[],W=[],ie=[];for(let I=0;I<r;I++)$[I]=0,W[I]=0,ie[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:W,attributeDivisors:ie,object:k,attributes:{},index:null}}function g(k,$,W,ie){const I=c.attributes,re=$.attributes;let le=0;const he=W.getAttributes();for(const Ee in he)if(he[Ee].location>=0){const Q=I[Ee];let me=re[Ee];if(me===void 0&&(Ee==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),Ee==="instanceColor"&&k.instanceColor&&(me=k.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;le++}return c.attributesNum!==le||c.index!==ie}function E(k,$,W,ie){const I={},re=$.attributes;let le=0;const he=W.getAttributes();for(const Ee in he)if(he[Ee].location>=0){let Q=re[Ee];Q===void 0&&(Ee==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),Ee==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor));const me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),I[Ee]=me,le++}c.attributes=I,c.attributesNum=le,c.index=ie}function b(){const k=c.newAttributes;for(let $=0,W=k.length;$<W;$++)k[$]=0}function T(k){U(k,0)}function U(k,$){const W=c.newAttributes,ie=c.enabledAttributes,I=c.attributeDivisors;W[k]=1,ie[k]===0&&(i.enableVertexAttribArray(k),ie[k]=1),I[k]!==$&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,$),I[k]=$)}function L(){const k=c.newAttributes,$=c.enabledAttributes;for(let W=0,ie=$.length;W<ie;W++)$[W]!==k[W]&&(i.disableVertexAttribArray(W),$[W]=0)}function M(k,$,W,ie,I,re,le){le===!0?i.vertexAttribIPointer(k,$,W,I,re):i.vertexAttribPointer(k,$,W,ie,I,re)}function F(k,$,W,ie){if(n.isWebGL2===!1&&(k.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;b();const I=ie.attributes,re=W.getAttributes(),le=$.defaultAttributeValues;for(const he in re){const Ee=re[he];if(Ee.location>=0){let Oe=I[he];if(Oe===void 0&&(he==="instanceMatrix"&&k.instanceMatrix&&(Oe=k.instanceMatrix),he==="instanceColor"&&k.instanceColor&&(Oe=k.instanceColor)),Oe!==void 0){const Q=Oe.normalized,me=Oe.itemSize,ae=t.get(Oe);if(ae===void 0)continue;const We=ae.buffer,Pe=ae.type,Ae=ae.bytesPerElement,et=n.isWebGL2===!0&&(Pe===i.INT||Pe===i.UNSIGNED_INT||Oe.gpuType===Tf);if(Oe.isInterleavedBufferAttribute){const ke=Oe.data,K=ke.stride,wt=Oe.offset;if(ke.isInstancedInterleavedBuffer){for(let Fe=0;Fe<Ee.locationSize;Fe++)U(Ee.location+Fe,ke.meshPerAttribute);k.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let Fe=0;Fe<Ee.locationSize;Fe++)T(Ee.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Fe=0;Fe<Ee.locationSize;Fe++)M(Ee.location+Fe,me/Ee.locationSize,Pe,Q,K*Ae,(wt+me/Ee.locationSize*Fe)*Ae,et)}else{if(Oe.isInstancedBufferAttribute){for(let ke=0;ke<Ee.locationSize;ke++)U(Ee.location+ke,Oe.meshPerAttribute);k.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Oe.meshPerAttribute*Oe.count)}else for(let ke=0;ke<Ee.locationSize;ke++)T(Ee.location+ke);i.bindBuffer(i.ARRAY_BUFFER,We);for(let ke=0;ke<Ee.locationSize;ke++)M(Ee.location+ke,me/Ee.locationSize,Pe,Q,me*Ae,me/Ee.locationSize*ke*Ae,et)}}else if(le!==void 0){const Q=le[he];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(Ee.location,Q);break;case 3:i.vertexAttrib3fv(Ee.location,Q);break;case 4:i.vertexAttrib4fv(Ee.location,Q);break;default:i.vertexAttrib1fv(Ee.location,Q)}}}}L()}function B(){z();for(const k in a){const $=a[k];for(const W in $){const ie=$[W];for(const I in ie)_(ie[I].object),delete ie[I];delete $[W]}delete a[k]}}function y(k){if(a[k.id]===void 0)return;const $=a[k.id];for(const W in $){const ie=$[W];for(const I in ie)_(ie[I].object),delete ie[I];delete $[W]}delete a[k.id]}function A(k){for(const $ in a){const W=a[$];if(W[k.id]===void 0)continue;const ie=W[k.id];for(const I in ie)_(ie[I].object),delete ie[I];delete W[k.id]}}function z(){J(),u=!0,c!==l&&(c=l,m(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:z,resetDefaultState:J,dispose:B,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:T,disableUnusedAttributes:L}}function qy(i,e,t,n){const r=n.isWebGL2;let s;function o(u){s=u}function a(u,d){i.drawArrays(s,u,d),t.update(d,s,1)}function l(u,d,f){if(f===0)return;let m,_;if(r)m=i,_="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](s,u,d,f),t.update(d,s,f)}function c(u,d,f){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(u[_],d[_]);else{m.multiDrawArraysWEBGL(s,u,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];t.update(_,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yy(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,T=o||e.has("OES_texture_float"),U=b&&T,L=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:E,vertexTextures:b,floatFragmentTextures:T,floatVertexTextures:U,maxSamples:L}}function Zy(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Gi,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||r;return r=f,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const E=s?0:n,b=E*4;let T=g.clippingState||null;l.value=T,T=u(_,f,b,m);for(let U=0;U!==b;++U)T[U]=t[U];g.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,_){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const g=m+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,T=m;b!==x;++b,T+=4)o.copy(d[b]).applyMatrix4(E,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Ky(i){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=_s:a===tc&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===tc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new av(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class qf extends $f{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ls=4,hd=[.125,.215,.35,.446,.526,.582],yr=20,Ul=new qf,dd=new Lt;let Dl=null,Il=0,Ol=0;const mr=(1+Math.sqrt(5))/2,is=1/mr,fd=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,mr,is),new V(0,mr,-is),new V(is,0,mr),new V(-is,0,mr),new V(mr,is,0),new V(-mr,is,0)];class pd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Il,Ol),e.scissorTest=!1,Ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:to,format:ii,colorSpace:Ji,depthBuffer:!1},r=md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jy(s)),this._blurMaterial=Qy(s,e,t)}return r}_compileMaterial(e){const t=new Qt(this._lodPlanes[0],e);this._renderer.compile(t,Ul)}_sceneToCubeUV(e,t,n,r){const a=new Wn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(dd),u.toneMapping=qi,u.autoClear=!1;const m=new io({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),_=new Qt(new co,m);let x=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(dd),x=!0);for(let g=0;g<6;g++){const E=g%3;E===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):E===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const b=this._cubeSize;Ko(r,E*b,g>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===_s||e.mapping===vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ko(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ul)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fd[(r-1)%fd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Qt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*yr-1),x=s/_,p=isFinite(s)?1+Math.floor(u*x):yr;p>yr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yr}`);const g=[];let E=0;for(let M=0;M<yr;++M){const F=M/x,B=Math.exp(-F*F/2);g.push(B),M===0?E+=B:M<p&&(E+=2*B)}for(let M=0;M<g.length;M++)g[M]=g[M]/E;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-n;const T=this._sizeLods[r],U=3*T*(r>b-ls?r-b+ls:0),L=4*(this._cubeSize-T);Ko(t,U,L,3*T,2*T),l.setRenderTarget(t),l.render(d,Ul)}}function Jy(i){const e=[],t=[],n=[];let r=i;const s=i-ls+1+hd.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ls?l=hd[o-i+ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,x=3,p=2,g=1,E=new Float32Array(x*_*m),b=new Float32Array(p*_*m),T=new Float32Array(g*_*m);for(let L=0;L<m;L++){const M=L%3*2/3-1,F=L>2?0:-1,B=[M,F,0,M+2/3,F,0,M+2/3,F+1,0,M,F,0,M+2/3,F+1,0,M,F+1,0];E.set(B,x*_*L),b.set(f,p*_*L);const y=[L,L,L,L,L,L];T.set(y,g*_*L)}const U=new $n;U.setAttribute("position",new pi(E,x)),U.setAttribute("uv",new pi(b,p)),U.setAttribute("faceIndex",new pi(T,g)),e.push(U),r>ls&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function md(i,e,t){const n=new Tr(i,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Qy(i,e,t){const n=new Float32Array(yr),r=new V(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function gd(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function _d(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function eb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ec||l===tc,u=l===_s||l===vs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new pd(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||u&&d&&r(d)){t===null&&(t=new pd(i));const f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nb(i,e,t,n){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let p=0,g=x.length;p<g;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const _ in m){const x=m[_];for(let p=0,g=x.length;p<g;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,_=d.attributes.position;let x=0;if(m!==null){const E=m.array;x=m.version;for(let b=0,T=E.length;b<T;b+=3){const U=E[b+0],L=E[b+1],M=E[b+2];f.push(U,L,L,M,M,U)}}else if(_!==void 0){const E=_.array;x=_.version;for(let b=0,T=E.length/3-1;b<T;b+=3){const U=b+0,L=b+1,M=b+2;f.push(U,L,L,M,M,U)}}else return;const p=new(Of(f)?Vf:Gf)(f,1);p.version=x;const g=s.get(d);g&&e.remove(g),s.set(d,p)}function u(d){const f=s.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ib(i,e,t,n){const r=n.isWebGL2;let s;function o(m){s=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function u(m,_){i.drawElements(s,_,a,m*l),t.update(_,s,1)}function d(m,_,x){if(x===0)return;let p,g;if(r)p=i,g="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,_,a,m*l,x),t.update(_,s,x)}function f(m,_,x){if(x===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<x;g++)this.render(m[g]/l,_[g]);else{p.multiDrawElementsWEBGL(s,_,0,a,m,0,x);let g=0;for(let E=0;E<x;E++)g+=_[E];t.update(g,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function rb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sb(i,e){return i[0]-e[0]}function ob(i,e){return Math.abs(e[1])-Math.abs(i[1])}function ab(i,e,t){const n={},r=new Float32Array(8),s=new WeakMap,o=new dn,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,d){const f=c.morphTargetInfluences;if(e.isWebGL2===!0){const m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0;let x=s.get(u);if(x===void 0||x.count!==_){let z=function(){y.dispose(),s.delete(u),u.removeEventListener("dispose",z)};x!==void 0&&x.texture.dispose();const p=u.morphAttributes.position!==void 0,g=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],U=u.morphAttributes.color||[];let L=0;p===!0&&(L=1),g===!0&&(L=2),E===!0&&(L=3);let M=u.attributes.position.count*L,F=1;M>e.maxTextureSize&&(F=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const B=new Float32Array(M*F*4*_),y=new Bf(B,M,F,_);y.type=Ai,y.needsUpdate=!0;const A=L*4;for(let J=0;J<_;J++){const k=b[J],$=T[J],W=U[J],ie=M*F*4*J;for(let I=0;I<k.count;I++){const re=I*A;p===!0&&(o.fromBufferAttribute(k,I),B[ie+re+0]=o.x,B[ie+re+1]=o.y,B[ie+re+2]=o.z,B[ie+re+3]=0),g===!0&&(o.fromBufferAttribute($,I),B[ie+re+4]=o.x,B[ie+re+5]=o.y,B[ie+re+6]=o.z,B[ie+re+7]=0),E===!0&&(o.fromBufferAttribute(W,I),B[ie+re+8]=o.x,B[ie+re+9]=o.y,B[ie+re+10]=o.z,B[ie+re+11]=W.itemSize===4?o.w:1)}}x={count:_,texture:y,size:new Re(M,F)},s.set(u,x),u.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let p=0;for(let E=0;E<f.length;E++)p+=f[E];const g=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",g),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{const m=f===void 0?0:f.length;let _=n[u.id];if(_===void 0||_.length!==m){_=[];for(let b=0;b<m;b++)_[b]=[b,0];n[u.id]=_}for(let b=0;b<m;b++){const T=_[b];T[0]=b,T[1]=f[b]}_.sort(ob);for(let b=0;b<8;b++)b<m&&_[b][1]?(a[b][0]=_[b][0],a[b][1]=_[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(sb);const x=u.morphAttributes.position,p=u.morphAttributes.normal;let g=0;for(let b=0;b<8;b++){const T=a[b],U=T[0],L=T[1];U!==Number.MAX_SAFE_INTEGER&&L?(x&&u.getAttribute("morphTarget"+b)!==x[U]&&u.setAttribute("morphTarget"+b,x[U]),p&&u.getAttribute("morphNormal"+b)!==p[U]&&u.setAttribute("morphNormal"+b,p[U]),r[b]=L,g+=L):(x&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),p&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),r[b]=0)}const E=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function lb(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Yf extends Ln{constructor(e,t,n,r,s,o,a,l,c,u){if(u=u!==void 0?u:Er,u!==Er&&u!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Er&&(n=Wi),n===void 0&&u===xs&&(n=Mr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zf=new Ln,Kf=new Yf(1,1);Kf.compareFunction=Df;const Jf=new Bf,Qf=new W0,ep=new Xf,vd=[],xd=[],yd=new Float32Array(16),bd=new Float32Array(9),Sd=new Float32Array(4);function bs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=vd[r];if(s===void 0&&(s=new Float32Array(r),vd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function La(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ub(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function hb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function db(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function fb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;Sd.set(n),i.uniformMatrix2fv(this.addr,!1,Sd),sn(t,n)}}function pb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),sn(t,n)}}function mb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),sn(t,n)}}function gb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _b(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function vb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function xb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function yb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Sb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Mb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Eb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);const s=this.type===i.SAMPLER_2D_SHADOW?Kf:Zf;t.setTexture2D(e||s,r)}function wb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function Tb(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ep,r)}function Ab(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jf,r)}function Rb(i){switch(i){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return vb;case 35669:case 35673:return xb;case 5125:return yb;case 36294:return bb;case 36295:return Sb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Cb(i,e){i.uniform1fv(this.addr,e)}function Lb(i,e){const t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Pb(i,e){const t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ub(i,e){const t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Db(i,e){const t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ib(i,e){const t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ob(i,e){const t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nb(i,e){i.uniform1iv(this.addr,e)}function Fb(i,e){i.uniform2iv(this.addr,e)}function Bb(i,e){i.uniform3iv(this.addr,e)}function kb(i,e){i.uniform4iv(this.addr,e)}function zb(i,e){i.uniform1uiv(this.addr,e)}function Hb(i,e){i.uniform2uiv(this.addr,e)}function Gb(i,e){i.uniform3uiv(this.addr,e)}function Vb(i,e){i.uniform4uiv(this.addr,e)}function Wb(i,e,t){const n=this.cache,r=e.length,s=La(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zf,s[o])}function $b(i,e,t){const n=this.cache,r=e.length,s=La(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qf,s[o])}function Xb(i,e,t){const n=this.cache,r=e.length,s=La(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ep,s[o])}function jb(i,e,t){const n=this.cache,r=e.length,s=La(t,r);rn(n,s)||(i.uniform1iv(this.addr,s),sn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jf,s[o])}function qb(i){switch(i){case 5126:return Cb;case 35664:return Lb;case 35665:return Pb;case 35666:return Ub;case 35674:return Db;case 35675:return Ib;case 35676:return Ob;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return Bb;case 35669:case 35673:return kb;case 5125:return zb;case 36294:return Hb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return jb}}class Yb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}}class Zb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}}class Kb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Nl=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function Jb(i,e,t){const n=i.name,r=n.length;for(Nl.lastIndex=0;;){const s=Nl.exec(n),o=Nl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Md(t,c===void 0?new Yb(a,i,e):new Zb(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Kb(a),Md(t,d)),t=d}}}class na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jb(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Ed(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qb=37297;let eS=0;function tS(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function nS(i){const e=Dt.getPrimaries(Dt.workingColorSpace),t=Dt.getPrimaries(i);let n;switch(e===t?n="":e===pa&&t===fa?n="LinearDisplayP3ToLinearSRGB":e===fa&&t===pa&&(n="LinearSRGBToLinearDisplayP3"),i){case Ji:case Ra:return[n,"LinearTransferOETF"];case ui:case Tc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function wd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+tS(i.getShaderSource(e),o)}else return r}function iS(i,e){const t=nS(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function rS(i,e){let t;switch(e){case J_:t="Linear";break;case Q_:t="Reinhard";break;case e0:t="OptimizedCineon";break;case t0:t="ACESFilmic";break;case i0:t="AgX";break;case r0:t="Neutral";break;case n0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function sS(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cs).join(`
`)}function oS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function aS(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cs(i){return i!==""}function Td(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(cS,hS)}const uS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hS(i,e){let t=_t[e];if(t===void 0){const n=uS.get(e);if(n!==void 0)t=_t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const dS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(dS,fS)}function fS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function pS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===T_?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function mS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _s:case vs:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function _S(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case Z_:e="ENVMAP_BLENDING_MIX";break;case K_:e="ENVMAP_BLENDING_ADD";break}return e}function vS(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function xS(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=pS(t),c=mS(t),u=gS(t),d=_S(t),f=vS(t),m=t.isWebGL2?"":sS(t),_=oS(t),x=aS(s),p=r.createProgram();let g,E,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cs).join(`
`),g.length>0&&(g+=`
`),E=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cs).join(`
`),E.length>0&&(E+=`
`)):(g=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),E=[m,Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?_t.tonemapping_pars_fragment:"",t.toneMapping!==qi?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,iS("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),o=oc(o),o=Td(o,t),o=Ad(o,t),a=oc(a),a=Td(a,t),a=Ad(a,t),o=Rd(o),a=Rd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);const T=b+g+o,U=b+E+a,L=Ed(r,r.VERTEX_SHADER,T),M=Ed(r,r.FRAGMENT_SHADER,U);r.attachShader(p,L),r.attachShader(p,M),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function F(z){if(i.debug.checkShaderErrors){const J=r.getProgramInfoLog(p).trim(),k=r.getShaderInfoLog(L).trim(),$=r.getShaderInfoLog(M).trim();let W=!0,ie=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,p,L,M);else{const I=wd(r,L,"vertex"),re=wd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+J+`
`+I+`
`+re)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(k===""||$==="")&&(ie=!1);ie&&(z.diagnostics={runnable:W,programLog:J,vertexShader:{log:k,prefix:g},fragmentShader:{log:$,prefix:E}})}r.deleteShader(L),r.deleteShader(M),B=new na(r,p),y=lS(r,p)}let B;this.getUniforms=function(){return B===void 0&&F(this),B};let y;this.getAttributes=function(){return y===void 0&&F(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(p,Qb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=M,this}let yS=0;class bS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new SS(e),t.set(e,n)),n}}class SS{constructor(e){this.id=yS++,this.code=e,this.usedTimes=0}}function MS(i,e,t,n,r,s,o){const a=new zf,l=new bS,c=new Set,u=[],d=r.isWebGL2,f=r.logarithmicDepthBuffer,m=r.vertexTextures;let _=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,A,z,J,k){const $=J.fog,W=k.geometry,ie=y.isMeshStandardMaterial?J.environment:null,I=(y.isMeshStandardMaterial?t:e).get(y.envMap||ie),re=I&&I.mapping===Aa?I.image.height:null,le=x[y.type];y.precision!==null&&(_=r.getMaxPrecision(y.precision),_!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",_,"instead."));const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=he!==void 0?he.length:0;let Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let Q,me,ae,We;if(le){const ge=hi[le];Q=ge.vertexShader,me=ge.fragmentShader}else Q=y.vertexShader,me=y.fragmentShader,l.update(y),ae=l.getVertexShaderID(y),We=l.getFragmentShaderID(y);const Pe=i.getRenderTarget(),Ae=k.isInstancedMesh===!0,et=k.isBatchedMesh===!0,ke=!!y.map,K=!!y.matcap,wt=!!I,Fe=!!y.aoMap,Ze=!!y.lightMap,$e=!!y.bumpMap,dt=!!y.normalMap,tt=!!y.displacementMap,nt=!!y.emissiveMap,Tt=!!y.metalnessMap,D=!!y.roughnessMap,w=y.anisotropy>0,se=y.clearcoat>0,ce=y.iridescence>0,ve=y.sheen>0,fe=y.transmission>0,Ye=w&&!!y.anisotropyMap,je=se&&!!y.clearcoatMap,be=se&&!!y.clearcoatNormalMap,Me=se&&!!y.clearcoatRoughnessMap,Ke=ce&&!!y.iridescenceMap,ye=ce&&!!y.iridescenceThicknessMap,It=ve&&!!y.sheenColorMap,st=ve&&!!y.sheenRoughnessMap,Ge=!!y.specularMap,Ue=!!y.specularColorMap,Be=!!y.specularIntensityMap,O=fe&&!!y.transmissionMap,ue=fe&&!!y.thicknessMap,De=!!y.gradientMap,G=!!y.alphaMap,N=y.alphaTest>0,P=!!y.alphaHash,H=!!y.extensions;let Y=qi;y.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Y=i.toneMapping);const xe={isWebGL2:d,shaderID:le,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:me,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:We,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:_,batching:et,instancing:Ae,instancingColor:Ae&&k.instanceColor!==null,instancingMorph:Ae&&k.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ji,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:K,envMap:wt,envMapMode:wt&&I.mapping,envMapCubeUVHeight:re,aoMap:Fe,lightMap:Ze,bumpMap:$e,normalMap:dt,displacementMap:m&&tt,emissiveMap:nt,normalMapObjectSpace:dt&&y.normalMapType===g0,normalMapTangentSpace:dt&&y.normalMapType===m0,metalnessMap:Tt,roughnessMap:D,anisotropy:w,anisotropyMap:Ye,clearcoat:se,clearcoatMap:je,clearcoatNormalMap:be,clearcoatRoughnessMap:Me,iridescence:ce,iridescenceMap:Ke,iridescenceThicknessMap:ye,sheen:ve,sheenColorMap:It,sheenRoughnessMap:st,specularMap:Ge,specularColorMap:Ue,specularIntensityMap:Be,transmission:fe,transmissionMap:O,thicknessMap:ue,gradientMap:De,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:G,alphaTest:N,alphaHash:P,combine:y.combine,mapUv:ke&&p(y.map.channel),aoMapUv:Fe&&p(y.aoMap.channel),lightMapUv:Ze&&p(y.lightMap.channel),bumpMapUv:$e&&p(y.bumpMap.channel),normalMapUv:dt&&p(y.normalMap.channel),displacementMapUv:tt&&p(y.displacementMap.channel),emissiveMapUv:nt&&p(y.emissiveMap.channel),metalnessMapUv:Tt&&p(y.metalnessMap.channel),roughnessMapUv:D&&p(y.roughnessMap.channel),anisotropyMapUv:Ye&&p(y.anisotropyMap.channel),clearcoatMapUv:je&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(y.sheenRoughnessMap.channel),specularMapUv:Ge&&p(y.specularMap.channel),specularColorMapUv:Ue&&p(y.specularColorMap.channel),specularIntensityMapUv:Be&&p(y.specularIntensityMap.channel),transmissionMapUv:O&&p(y.transmissionMap.channel),thicknessMapUv:ue&&p(y.thicknessMap.channel),alphaMapUv:G&&p(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(dt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(ke||G),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Oe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,useLegacyLights:i._useLegacyLights,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&Dt.getTransfer(y.map.colorSpace)===zt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ti,flipSided:y.side===Cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:H&&y.extensions.derivatives===!0,extensionFragDepth:H&&y.extensions.fragDepth===!0,extensionDrawBuffers:H&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:H&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:H&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:H&&y.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function E(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const z in y.defines)A.push(z),A.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(b(A,y),T(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function b(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function T(y,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),y.push(a.mask)}function U(y){const A=x[y.type];let z;if(A){const J=hi[A];z=iv.clone(J.uniforms)}else z=y.uniforms;return z}function L(y,A){let z;for(let J=0,k=u.length;J<k;J++){const $=u[J];if($.cacheKey===A){z=$,++z.usedTimes;break}}return z===void 0&&(z=new xS(i,A,y,s),u.push(z)),z}function M(y){if(--y.usedTimes===0){const A=u.indexOf(y);u[A]=u[u.length-1],u.pop(),y.destroy()}}function F(y){l.remove(y)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:E,getUniforms:U,acquireProgram:L,releaseProgram:M,releaseShaderCache:F,programs:u,dispose:B}}function ES(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function wS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pd(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,m,_,x,p){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:p},i[e]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=m,g.groupOrder=_,g.renderOrder=d.renderOrder,g.z=x,g.group=p),e++,g}function a(d,f,m,_,x,p){const g=o(d,f,m,_,x,p);m.transmission>0?n.push(g):m.transparent===!0?r.push(g):t.push(g)}function l(d,f,m,_,x,p){const g=o(d,f,m,_,x,p);m.transmission>0?n.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(d,f){t.length>1&&t.sort(d||wS),n.length>1&&n.sort(f||Ld),r.length>1&&r.sort(f||Ld)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function TS(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Pd,i.set(n,[o])):r>=s.length?(o=new Pd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Lt};break;case"SpotLight":t={position:new V,direction:new V,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function RS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let CS=0;function LS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PS(i,e){const t=new AS,n=RS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new V);const s=new V,o=new qt,a=new qt;function l(u,d){let f=0,m=0,_=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let x=0,p=0,g=0,E=0,b=0,T=0,U=0,L=0,M=0,F=0,B=0;u.sort(LS);const y=d===!0?Math.PI:1;for(let z=0,J=u.length;z<J;z++){const k=u[z],$=k.color,W=k.intensity,ie=k.distance,I=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=$.r*W*y,m+=$.g*W*y,_+=$.b*W*y;else if(k.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(k.sh.coefficients[re],W);B++}else if(k.isDirectionalLight){const re=t.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity*y),k.castShadow){const le=k.shadow,he=n.get(k);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,r.directionalShadow[x]=he,r.directionalShadowMap[x]=I,r.directionalShadowMatrix[x]=k.shadow.matrix,T++}r.directional[x]=re,x++}else if(k.isSpotLight){const re=t.get(k);re.position.setFromMatrixPosition(k.matrixWorld),re.color.copy($).multiplyScalar(W*y),re.distance=ie,re.coneCos=Math.cos(k.angle),re.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),re.decay=k.decay,r.spot[g]=re;const le=k.shadow;if(k.map&&(r.spotLightMap[M]=k.map,M++,le.updateMatrices(k),k.castShadow&&F++),r.spotLightMatrix[g]=le.matrix,k.castShadow){const he=n.get(k);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,r.spotShadow[g]=he,r.spotShadowMap[g]=I,L++}g++}else if(k.isRectAreaLight){const re=t.get(k);re.color.copy($).multiplyScalar(W),re.halfWidth.set(k.width*.5,0,0),re.halfHeight.set(0,k.height*.5,0),r.rectArea[E]=re,E++}else if(k.isPointLight){const re=t.get(k);if(re.color.copy(k.color).multiplyScalar(k.intensity*y),re.distance=k.distance,re.decay=k.decay,k.castShadow){const le=k.shadow,he=n.get(k);he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,r.pointShadow[p]=he,r.pointShadowMap[p]=I,r.pointShadowMatrix[p]=k.shadow.matrix,U++}r.point[p]=re,p++}else if(k.isHemisphereLight){const re=t.get(k);re.skyColor.copy(k.color).multiplyScalar(W*y),re.groundColor.copy(k.groundColor).multiplyScalar(W*y),r.hemi[b]=re,b++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_FLOAT_1,r.rectAreaLTC2=Te.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Te.LTC_HALF_1,r.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=m,r.ambient[2]=_;const A=r.hash;(A.directionalLength!==x||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==E||A.hemiLength!==b||A.numDirectionalShadows!==T||A.numPointShadows!==U||A.numSpotShadows!==L||A.numSpotMaps!==M||A.numLightProbes!==B)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=E,r.point.length=p,r.hemi.length=b,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=L+M-F,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=B,A.directionalLength=x,A.pointLength=p,A.spotLength=g,A.rectAreaLength=E,A.hemiLength=b,A.numDirectionalShadows=T,A.numPointShadows=U,A.numSpotShadows=L,A.numSpotMaps=M,A.numLightProbes=B,r.version=CS++)}function c(u,d){let f=0,m=0,_=0,x=0,p=0;const g=d.matrixWorldInverse;for(let E=0,b=u.length;E<b;E++){const T=u[E];if(T.isDirectionalLight){const U=r.directional[f];U.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),f++}else if(T.isSpotLight){const U=r.spot[_];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(g),U.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(g),_++}else if(T.isRectAreaLight){const U=r.rectArea[x];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(g),a.identity(),o.copy(T.matrixWorld),o.premultiply(g),a.extractRotation(o),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){const U=r.point[m];U.position.setFromMatrixPosition(T.matrixWorld),U.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){const U=r.hemi[p];U.direction.setFromMatrixPosition(T.matrixWorld),U.direction.transformDirection(g),p++}}}return{setup:l,setupView:c,state:r}}function Ud(i,e){const t=new PS(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function US(i,e){let t=new WeakMap;function n(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Ud(i,e),t.set(s,[l])):o>=a.length?(l=new Ud(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}class DS extends Ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IS extends Ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const OS=`void main() {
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
}`;function FS(i,e,t){let n=new Cc;const r=new Re,s=new Re,o=new dn,a=new DS({depthPacking:p0}),l=new IS,c={},u=t.maxTextureSize,d={[mi]:Cn,[Cn]:mi,[ti]:ti},f=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:OS,fragmentShader:NS}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new $n;_.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Qt(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let g=this.type;this.render=function(L,M,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const B=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ji),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const J=g!==wi&&this.type===wi,k=g===wi&&this.type!==wi;for(let $=0,W=L.length;$<W;$++){const ie=L[$],I=ie.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const re=I.getFrameExtents();if(r.multiply(re),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,I.mapSize.y=s.y)),I.map===null||J===!0||k===!0){const he=this.type!==wi?{minFilter:En,magFilter:En}:{};I.map!==null&&I.map.dispose(),I.map=new Tr(r.x,r.y,he),I.map.texture.name=ie.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const le=I.getViewportCount();for(let he=0;he<le;he++){const Ee=I.getViewport(he);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),z.viewport(o),I.updateMatrices(ie,he),n=I.getFrustum(),T(M,F,I.camera,ie,this.type)}I.isPointLightShadow!==!0&&this.type===wi&&E(I,F),I.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(B,y,A)};function E(L,M){const F=e.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Tr(r.x,r.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(M,null,F,f,x,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(M,null,F,m,x,null)}function b(L,M,F,B){let y=null;const A=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(A!==void 0)y=A;else if(y=F.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const z=y.uuid,J=M.uuid;let k=c[z];k===void 0&&(k={},c[z]=k);let $=k[J];$===void 0&&($=y.clone(),k[J]=$,M.addEventListener("dispose",U)),y=$}if(y.visible=M.visible,y.wireframe=M.wireframe,B===wi?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:d[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=F}return y}function T(L,M,F,B,y){if(L.visible===!1)return;if(L.layers.test(M.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===wi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);const J=e.update(L),k=L.material;if(Array.isArray(k)){const $=J.groups;for(let W=0,ie=$.length;W<ie;W++){const I=$[W],re=k[I.materialIndex];if(re&&re.visible){const le=b(L,re,B,y);L.onBeforeShadow(i,L,M,F,J,le,I),i.renderBufferDirect(F,null,J,le,L,I),L.onAfterShadow(i,L,M,F,J,le,I)}}}else if(k.visible){const $=b(L,k,B,y);L.onBeforeShadow(i,L,M,F,J,$,null),i.renderBufferDirect(F,null,J,$,L,null),L.onAfterShadow(i,L,M,F,J,$,null)}}const z=L.children;for(let J=0,k=z.length;J<k;J++)T(z[J],M,F,B,y)}function U(L){L.target.removeEventListener("dispose",U);for(const F in c){const B=c[F],y=L.target.uuid;y in B&&(B[y].dispose(),delete B[y])}}}function BS(i,e,t){const n=t.isWebGL2;function r(){let G=!1;const N=new dn;let P=null;const H=new dn(0,0,0,0);return{setMask:function(Y){P!==Y&&!G&&(i.colorMask(Y,Y,Y,Y),P=Y)},setLocked:function(Y){G=Y},setClear:function(Y,xe,ge,_e,pe){pe===!0&&(Y*=_e,xe*=_e,ge*=_e),N.set(Y,xe,ge,_e),H.equals(N)===!1&&(i.clearColor(Y,xe,ge,_e),H.copy(N))},reset:function(){G=!1,P=null,H.set(-1,0,0,0)}}}function s(){let G=!1,N=null,P=null,H=null;return{setTest:function(Y){Y?Ae(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Y){N!==Y&&!G&&(i.depthMask(Y),N=Y)},setFunc:function(Y){if(P!==Y){switch(Y){case V_:i.depthFunc(i.NEVER);break;case W_:i.depthFunc(i.ALWAYS);break;case $_:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case X_:i.depthFunc(i.EQUAL);break;case j_:i.depthFunc(i.GEQUAL);break;case q_:i.depthFunc(i.GREATER);break;case Y_:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}P=Y}},setLocked:function(Y){G=Y},setClear:function(Y){H!==Y&&(i.clearDepth(Y),H=Y)},reset:function(){G=!1,N=null,P=null,H=null}}}function o(){let G=!1,N=null,P=null,H=null,Y=null,xe=null,ge=null,_e=null,pe=null;return{setTest:function(we){G||(we?Ae(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(we){N!==we&&!G&&(i.stencilMask(we),N=we)},setFunc:function(we,ze,He){(P!==we||H!==ze||Y!==He)&&(i.stencilFunc(we,ze,He),P=we,H=ze,Y=He)},setOp:function(we,ze,He){(xe!==we||ge!==ze||_e!==He)&&(i.stencilOp(we,ze,He),xe=we,ge=ze,_e=He)},setLocked:function(we){G=we},setClear:function(we){pe!==we&&(i.clearStencil(we),pe=we)},reset:function(){G=!1,N=null,P=null,H=null,Y=null,xe=null,ge=null,_e=null,pe=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,d=new WeakMap;let f={},m={},_=new WeakMap,x=[],p=null,g=!1,E=null,b=null,T=null,U=null,L=null,M=null,F=null,B=new Lt(0,0,0),y=0,A=!1,z=null,J=null,k=null,$=null,W=null;const ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,re=0;const le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(le)[1]),I=re>=1):le.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),I=re>=2);let he=null,Ee={};const Oe=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),me=new dn().fromArray(Oe),ae=new dn().fromArray(Q);function We(G,N,P,H){const Y=new Uint8Array(4),xe=i.createTexture();i.bindTexture(G,xe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<P;ge++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(N,0,i.RGBA,1,1,H,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(N+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return xe}const Pe={};Pe[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ae(i.DEPTH_TEST),l.setFunc(ha),tt(!1),nt(hh),Ae(i.CULL_FACE),$e(ji);function Ae(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function et(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function ke(G,N){return m[G]!==N?(i.bindFramebuffer(G,N),m[G]=N,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=N),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=N)),!0):!1}function K(G,N){let P=x,H=!1;if(G){P=_.get(N),P===void 0&&(P=[],_.set(N,P));const Y=G.textures;if(P.length!==Y.length||P[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ge=Y.length;xe<ge;xe++)P[xe]=i.COLOR_ATTACHMENT0+xe;P.length=Y.length,H=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,H=!0);if(H)if(t.isWebGL2)i.drawBuffers(P);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(P);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function wt(G){return p!==G?(i.useProgram(G),p=G,!0):!1}const Fe={[xr]:i.FUNC_ADD,[R_]:i.FUNC_SUBTRACT,[C_]:i.FUNC_REVERSE_SUBTRACT};if(n)Fe[mh]=i.MIN,Fe[gh]=i.MAX;else{const G=e.get("EXT_blend_minmax");G!==null&&(Fe[mh]=G.MIN_EXT,Fe[gh]=G.MAX_EXT)}const Ze={[L_]:i.ZERO,[P_]:i.ONE,[U_]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[B_]:i.SRC_ALPHA_SATURATE,[N_]:i.DST_COLOR,[I_]:i.DST_ALPHA,[D_]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[F_]:i.ONE_MINUS_DST_COLOR,[O_]:i.ONE_MINUS_DST_ALPHA,[k_]:i.CONSTANT_COLOR,[z_]:i.ONE_MINUS_CONSTANT_COLOR,[H_]:i.CONSTANT_ALPHA,[G_]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(G,N,P,H,Y,xe,ge,_e,pe,we){if(G===ji){g===!0&&(et(i.BLEND),g=!1);return}if(g===!1&&(Ae(i.BLEND),g=!0),G!==A_){if(G!==E||we!==A){if((b!==xr||L!==xr)&&(i.blendEquation(i.FUNC_ADD),b=xr,L=xr),we)switch(G){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,U=null,M=null,F=null,B.set(0,0,0),y=0,E=G,A=we}return}Y=Y||N,xe=xe||P,ge=ge||H,(N!==b||Y!==L)&&(i.blendEquationSeparate(Fe[N],Fe[Y]),b=N,L=Y),(P!==T||H!==U||xe!==M||ge!==F)&&(i.blendFuncSeparate(Ze[P],Ze[H],Ze[xe],Ze[ge]),T=P,U=H,M=xe,F=ge),(_e.equals(B)===!1||pe!==y)&&(i.blendColor(_e.r,_e.g,_e.b,pe),B.copy(_e),y=pe),E=G,A=!1}function dt(G,N){G.side===ti?et(i.CULL_FACE):Ae(i.CULL_FACE);let P=G.side===Cn;N&&(P=!P),tt(P),G.blending===ps&&G.transparent===!1?$e(ji):$e(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);const H=G.stencilWrite;c.setTest(H),H&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),D(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(G){z!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),z=G)}function nt(G){G!==M_?(Ae(i.CULL_FACE),G!==J&&(G===hh?i.cullFace(i.BACK):G===E_?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),J=G}function Tt(G){G!==k&&(I&&i.lineWidth(G),k=G)}function D(G,N,P){G?(Ae(i.POLYGON_OFFSET_FILL),($!==N||W!==P)&&(i.polygonOffset(N,P),$=N,W=P)):et(i.POLYGON_OFFSET_FILL)}function w(G){G?Ae(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function se(G){G===void 0&&(G=i.TEXTURE0+ie-1),he!==G&&(i.activeTexture(G),he=G)}function ce(G,N,P){P===void 0&&(he===null?P=i.TEXTURE0+ie-1:P=he);let H=Ee[P];H===void 0&&(H={type:void 0,texture:void 0},Ee[P]=H),(H.type!==G||H.texture!==N)&&(he!==P&&(i.activeTexture(P),he=P),i.bindTexture(G,N||Pe[G]),H.type=G,H.texture=N)}function ve(){const G=Ee[he];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function fe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(G){me.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),me.copy(G))}function Be(G){ae.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function O(G,N){let P=d.get(N);P===void 0&&(P=new WeakMap,d.set(N,P));let H=P.get(G);H===void 0&&(H=i.getUniformBlockIndex(N,G.name),P.set(G,H))}function ue(G,N){const H=d.get(N).get(G);u.get(N)!==H&&(i.uniformBlockBinding(N,H,G.__bindingPointIndex),u.set(N,H))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},he=null,Ee={},m={},_=new WeakMap,x=[],p=null,g=!1,E=null,b=null,T=null,U=null,L=null,M=null,F=null,B=new Lt(0,0,0),y=0,A=!1,z=null,J=null,k=null,$=null,W=null,me.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ae,disable:et,bindFramebuffer:ke,drawBuffers:K,useProgram:wt,setBlending:$e,setMaterial:dt,setFlipSided:tt,setCullFace:nt,setLineWidth:Tt,setPolygonOffset:D,setScissorTest:w,activeTexture:se,bindTexture:ce,unbindTexture:ve,compressedTexImage2D:fe,compressedTexImage3D:Ye,texImage2D:st,texImage3D:Ge,updateUBOMapping:O,uniformBlockBinding:ue,texStorage2D:ye,texStorage3D:It,texSubImage2D:je,texSubImage3D:be,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ke,scissor:Ue,viewport:Be,reset:De}}function kS(i,e,t,n,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Re,d=new WeakMap;let f;const m=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,w){return _?new OffscreenCanvas(D,w):_a("canvas")}function p(D,w,se,ce){let ve=1;const fe=Tt(D);if((fe.width>ce||fe.height>ce)&&(ve=ce/Math.max(fe.width,fe.height)),ve<1||w===!0)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ye=w?ga:Math.floor,je=Ye(ve*fe.width),be=Ye(ve*fe.height);f===void 0&&(f=x(je,be));const Me=se?x(je,be):f;return Me.width=je,Me.height=be,Me.getContext("2d").drawImage(D,0,0,je,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+je+"x"+be+")."),Me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),D;return D}function g(D){const w=Tt(D);return sc(w.width)&&sc(w.height)}function E(D){return a?!1:D.wrapS!==ni||D.wrapT!==ni||D.minFilter!==En&&D.minFilter!==An}function b(D,w){return D.generateMipmaps&&w&&D.minFilter!==En&&D.minFilter!==An}function T(D){i.generateMipmap(D)}function U(D,w,se,ce,ve=!1){if(a===!1)return w;if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let fe=w;if(w===i.RED&&(se===i.FLOAT&&(fe=i.R32F),se===i.HALF_FLOAT&&(fe=i.R16F),se===i.UNSIGNED_BYTE&&(fe=i.R8)),w===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.R8UI),se===i.UNSIGNED_SHORT&&(fe=i.R16UI),se===i.UNSIGNED_INT&&(fe=i.R32UI),se===i.BYTE&&(fe=i.R8I),se===i.SHORT&&(fe=i.R16I),se===i.INT&&(fe=i.R32I)),w===i.RG&&(se===i.FLOAT&&(fe=i.RG32F),se===i.HALF_FLOAT&&(fe=i.RG16F),se===i.UNSIGNED_BYTE&&(fe=i.RG8)),w===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(fe=i.RG8UI),se===i.UNSIGNED_SHORT&&(fe=i.RG16UI),se===i.UNSIGNED_INT&&(fe=i.RG32UI),se===i.BYTE&&(fe=i.RG8I),se===i.SHORT&&(fe=i.RG16I),se===i.INT&&(fe=i.RG32I)),w===i.RGBA){const Ye=ve?da:Dt.getTransfer(ce);se===i.FLOAT&&(fe=i.RGBA32F),se===i.HALF_FLOAT&&(fe=i.RGBA16F),se===i.UNSIGNED_BYTE&&(fe=Ye===zt?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function L(D,w,se){return b(D,se)===!0||D.isFramebufferTexture&&D.minFilter!==En&&D.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function M(D){return D===En||D===_h||D===Ls?i.NEAREST:i.LINEAR}function F(D){const w=D.target;w.removeEventListener("dispose",F),y(w),w.isVideoTexture&&d.delete(w)}function B(D){const w=D.target;w.removeEventListener("dispose",B),z(w)}function y(D){const w=n.get(D);if(w.__webglInit===void 0)return;const se=D.source,ce=m.get(se);if(ce){const ve=ce[w.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&A(D),Object.keys(ce).length===0&&m.delete(se)}n.remove(D)}function A(D){const w=n.get(D);i.deleteTexture(w.__webglTexture);const se=D.source,ce=m.get(se);delete ce[w.__cacheKey],o.memory.textures--}function z(D){const w=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let ve=0;ve<w.__webglFramebuffer[ce].length;ve++)i.deleteFramebuffer(w.__webglFramebuffer[ce][ve]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=D.textures;for(let ce=0,ve=se.length;ce<ve;ce++){const fe=n.get(se[ce]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),o.memory.textures--),n.remove(se[ce])}n.remove(D)}let J=0;function k(){J=0}function $(){const D=J;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),J+=1,D}function W(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function ie(D,w){const se=n.get(D);if(D.isVideoTexture&&tt(D),D.isRenderTargetTexture===!1&&D.version>0&&se.__version!==D.version){const ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(se,D,w);return}}t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+w)}function I(D,w){const se=n.get(D);if(D.version>0&&se.__version!==D.version){ae(se,D,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+w)}function re(D,w){const se=n.get(D);if(D.version>0&&se.__version!==D.version){ae(se,D,w);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+w)}function le(D,w){const se=n.get(D);if(D.version>0&&se.__version!==D.version){We(se,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+w)}const he={[nc]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},Ee={[En]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},Oe={[_0]:i.NEVER,[M0]:i.ALWAYS,[v0]:i.LESS,[Df]:i.LEQUAL,[x0]:i.EQUAL,[S0]:i.GEQUAL,[y0]:i.GREATER,[b0]:i.NOTEQUAL};function Q(D,w,se){if(w.type===Ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===al||w.magFilter===Ls||w.magFilter===Sr||w.minFilter===An||w.minFilter===al||w.minFilter===Ls||w.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),se?(i.texParameteri(D,i.TEXTURE_WRAP_S,he[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,he[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,he[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ee[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ee[w.minFilter])):(i.texParameteri(D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(w.wrapS!==ni||w.wrapT!==ni)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M(w.magFilter)),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M(w.minFilter)),w.minFilter!==En&&w.minFilter!==An&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En||w.minFilter!==Ls&&w.minFilter!==Sr||w.type===Ai&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===to&&e.has("OES_texture_half_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function me(D,w){let se=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",F));const ce=w.source;let ve=m.get(ce);ve===void 0&&(ve={},m.set(ce,ve));const fe=W(w);if(fe!==D.__cacheKey){ve[fe]===void 0&&(ve[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),ve[fe].usedTimes++;const Ye=ve[D.__cacheKey];Ye!==void 0&&(ve[D.__cacheKey].usedTimes--,Ye.usedTimes===0&&A(w)),D.__cacheKey=fe,D.__webglTexture=ve[fe].texture}return se}function ae(D,w,se){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);const ve=me(D,w),fe=w.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+se);const Ye=n.get(fe);if(fe.version!==Ye.__version||ve===!0){t.activeTexture(i.TEXTURE0+se);const je=Dt.getPrimaries(Dt.workingColorSpace),be=w.colorSpace===Vi?null:Dt.getPrimaries(w.colorSpace),Me=w.colorSpace===Vi||je===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ke=E(w)&&g(w.image)===!1;let ye=p(w.image,Ke,!1,r.maxTextureSize);ye=nt(w,ye);const It=g(ye)||a,st=s.convert(w.format,w.colorSpace);let Ge=s.convert(w.type),Ue=U(w.internalFormat,st,Ge,w.colorSpace,w.isVideoTexture);Q(ce,w,It);let Be;const O=w.mipmaps,ue=a&&w.isVideoTexture!==!0&&Ue!==Uf,De=Ye.__version===void 0||ve===!0,G=fe.dataReady,N=L(w,ye,It);if(w.isDepthTexture)Ue=i.DEPTH_COMPONENT,a?w.type===Ai?Ue=i.DEPTH_COMPONENT32F:w.type===Wi?Ue=i.DEPTH_COMPONENT24:w.type===Mr?Ue=i.DEPTH24_STENCIL8:Ue=i.DEPTH_COMPONENT16:w.type===Ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Er&&Ue===i.DEPTH_COMPONENT&&w.type!==wc&&w.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Wi,Ge=s.convert(w.type)),w.format===xs&&Ue===i.DEPTH_COMPONENT&&(Ue=i.DEPTH_STENCIL,w.type!==Mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Mr,Ge=s.convert(w.type))),De&&(ue?t.texStorage2D(i.TEXTURE_2D,1,Ue,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ye.width,ye.height,0,st,Ge,null));else if(w.isDataTexture)if(O.length>0&&It){ue&&De&&t.texStorage2D(i.TEXTURE_2D,N,Ue,O[0].width,O[0].height);for(let P=0,H=O.length;P<H;P++)Be=O[P],ue?G&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Be.width,Be.height,st,Ge,Be.data):t.texImage2D(i.TEXTURE_2D,P,Ue,Be.width,Be.height,0,st,Ge,Be.data);w.generateMipmaps=!1}else ue?(De&&t.texStorage2D(i.TEXTURE_2D,N,Ue,ye.width,ye.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,st,Ge,ye.data)):t.texImage2D(i.TEXTURE_2D,0,Ue,ye.width,ye.height,0,st,Ge,ye.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,Ue,O[0].width,O[0].height,ye.depth);for(let P=0,H=O.length;P<H;P++)Be=O[P],w.format!==ii?st!==null?ue?G&&t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,Be.width,Be.height,ye.depth,st,Be.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,Ue,Be.width,Be.height,ye.depth,0,Be.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,Be.width,Be.height,ye.depth,st,Ge,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,P,Ue,Be.width,Be.height,ye.depth,0,st,Ge,Be.data)}else{ue&&De&&t.texStorage2D(i.TEXTURE_2D,N,Ue,O[0].width,O[0].height);for(let P=0,H=O.length;P<H;P++)Be=O[P],w.format!==ii?st!==null?ue?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,Be.width,Be.height,st,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,P,Ue,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?G&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Be.width,Be.height,st,Ge,Be.data):t.texImage2D(i.TEXTURE_2D,P,Ue,Be.width,Be.height,0,st,Ge,Be.data)}else if(w.isDataArrayTexture)ue?(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,N,Ue,ye.width,ye.height,ye.depth),G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,st,Ge,ye.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ye.width,ye.height,ye.depth,0,st,Ge,ye.data);else if(w.isData3DTexture)ue?(De&&t.texStorage3D(i.TEXTURE_3D,N,Ue,ye.width,ye.height,ye.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,st,Ge,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ye.width,ye.height,ye.depth,0,st,Ge,ye.data);else if(w.isFramebufferTexture){if(De)if(ue)t.texStorage2D(i.TEXTURE_2D,N,Ue,ye.width,ye.height);else{let P=ye.width,H=ye.height;for(let Y=0;Y<N;Y++)t.texImage2D(i.TEXTURE_2D,Y,Ue,P,H,0,st,Ge,null),P>>=1,H>>=1}}else if(O.length>0&&It){if(ue&&De){const P=Tt(O[0]);t.texStorage2D(i.TEXTURE_2D,N,Ue,P.width,P.height)}for(let P=0,H=O.length;P<H;P++)Be=O[P],ue?G&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,st,Ge,Be):t.texImage2D(i.TEXTURE_2D,P,Ue,st,Ge,Be);w.generateMipmaps=!1}else if(ue){if(De){const P=Tt(ye);t.texStorage2D(i.TEXTURE_2D,N,Ue,P.width,P.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Ge,ye)}else t.texImage2D(i.TEXTURE_2D,0,Ue,st,Ge,ye);b(w,It)&&T(ce),Ye.__version=fe.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function We(D,w,se){if(w.image.length!==6)return;const ce=me(D,w),ve=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+se);const fe=n.get(ve);if(ve.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+se);const Ye=Dt.getPrimaries(Dt.workingColorSpace),je=w.colorSpace===Vi?null:Dt.getPrimaries(w.colorSpace),be=w.colorSpace===Vi||Ye===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Me=w.isCompressedTexture||w.image[0].isCompressedTexture,Ke=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let P=0;P<6;P++)!Me&&!Ke?ye[P]=p(w.image[P],!1,!0,r.maxCubemapSize):ye[P]=Ke?w.image[P].image:w.image[P],ye[P]=nt(w,ye[P]);const It=ye[0],st=g(It)||a,Ge=s.convert(w.format,w.colorSpace),Ue=s.convert(w.type),Be=U(w.internalFormat,Ge,Ue,w.colorSpace),O=a&&w.isVideoTexture!==!0,ue=fe.__version===void 0||ce===!0,De=ve.dataReady;let G=L(w,It,st);Q(i.TEXTURE_CUBE_MAP,w,st);let N;if(Me){O&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,G,Be,It.width,It.height);for(let P=0;P<6;P++){N=ye[P].mipmaps;for(let H=0;H<N.length;H++){const Y=N[H];w.format!==ii?Ge!==null?O?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,0,0,Y.width,Y.height,Ge,Y.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,Be,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,0,0,Y.width,Y.height,Ge,Ue,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H,Be,Y.width,Y.height,0,Ge,Ue,Y.data)}}}else{if(N=w.mipmaps,O&&ue){N.length>0&&G++;const P=Tt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,G,Be,P.width,P.height)}for(let P=0;P<6;P++)if(Ke){O?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,ye[P].width,ye[P].height,Ge,Ue,ye[P].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Be,ye[P].width,ye[P].height,0,Ge,Ue,ye[P].data);for(let H=0;H<N.length;H++){const xe=N[H].image[P].image;O?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,0,0,xe.width,xe.height,Ge,Ue,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,Be,xe.width,xe.height,0,Ge,Ue,xe.data)}}else{O?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,0,0,Ge,Ue,ye[P]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0,Be,Ge,Ue,ye[P]);for(let H=0;H<N.length;H++){const Y=N[H];O?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,0,0,Ge,Ue,Y.image[P]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+P,H+1,Be,Ge,Ue,Y.image[P])}}}b(w,st)&&T(i.TEXTURE_CUBE_MAP),fe.__version=ve.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Pe(D,w,se,ce,ve,fe){const Ye=s.convert(se.format,se.colorSpace),je=s.convert(se.type),be=U(se.internalFormat,Ye,je,se.colorSpace);if(!n.get(w).__hasExternalTextures){const Ke=Math.max(1,w.width>>fe),ye=Math.max(1,w.height>>fe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,fe,be,Ke,ye,w.depth,0,Ye,je,null):t.texImage2D(ve,fe,be,Ke,ye,0,Ye,je,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ve,n.get(se).__webglTexture,0,$e(w)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ve,n.get(se).__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(D,w,se){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer&&!w.stencilBuffer){let ce=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(se||dt(w)){const ve=w.depthTexture;ve&&ve.isDepthTexture&&(ve.type===Ai?ce=i.DEPTH_COMPONENT32F:ve.type===Wi&&(ce=i.DEPTH_COMPONENT24));const fe=$e(w);dt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,ce,w.width,w.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ce,w.width,w.height)}else i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,D)}else if(w.depthBuffer&&w.stencilBuffer){const ce=$e(w);se&&dt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,w.width,w.height):dt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,i.DEPTH24_STENCIL8,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,D)}else{const ce=w.textures;for(let ve=0;ve<ce.length;ve++){const fe=ce[ve],Ye=s.convert(fe.format,fe.colorSpace),je=s.convert(fe.type),be=U(fe.internalFormat,Ye,je,fe.colorSpace),Me=$e(w);se&&dt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,be,w.width,w.height):dt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ie(w.depthTexture,0);const ce=n.get(w.depthTexture).__webglTexture,ve=$e(w);if(w.depthTexture.format===Er)dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===xs)dt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ke(D){const w=n.get(D),se=D.isWebGLCubeRenderTarget===!0;if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");et(w.__webglFramebuffer,D)}else if(se){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]=i.createRenderbuffer(),Ae(w.__webglDepthbuffer[ce],D,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=i.createRenderbuffer(),Ae(w.__webglDepthbuffer,D,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(D,w,se){const ce=n.get(D);w!==void 0&&Pe(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&ke(D)}function wt(D){const w=D.texture,se=n.get(D),ce=n.get(w);D.addEventListener("dispose",B);const ve=D.textures,fe=D.isWebGLCubeRenderTarget===!0,Ye=ve.length>1,je=g(D)||a;if(Ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,o.memory.textures++),fe){se.__webglFramebuffer=[];for(let be=0;be<6;be++)if(a&&w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer[be]=[];for(let Me=0;Me<w.mipmaps.length;Me++)se.__webglFramebuffer[be][Me]=i.createFramebuffer()}else se.__webglFramebuffer[be]=i.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){se.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)se.__webglFramebuffer[be]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ye)if(r.drawBuffers)for(let be=0,Me=ve.length;be<Me;be++){const Ke=n.get(ve[be]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&D.samples>0&&dt(D)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let be=0;be<ve.length;be++){const Me=ve[be];se.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[be]);const Ke=s.convert(Me.format,Me.colorSpace),ye=s.convert(Me.type),It=U(Me.internalFormat,Ke,ye,Me.colorSpace,D.isXRRenderTarget===!0),st=$e(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,It,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,se.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(se.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Q(i.TEXTURE_CUBE_MAP,w,je);for(let be=0;be<6;be++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Pe(se.__webglFramebuffer[be][Me],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Me);else Pe(se.__webglFramebuffer[be],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);b(w,je)&&T(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let be=0,Me=ve.length;be<Me;be++){const Ke=ve[be],ye=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),Q(i.TEXTURE_2D,Ke,je),Pe(se.__webglFramebuffer,D,Ke,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),b(Ke,je)&&T(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(a?be=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(be,ce.__webglTexture),Q(be,w,je),a&&w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Pe(se.__webglFramebuffer[Me],D,w,i.COLOR_ATTACHMENT0,be,Me);else Pe(se.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,be,0);b(w,je)&&T(be),t.unbindTexture()}D.depthBuffer&&ke(D)}function Fe(D){const w=g(D)||a,se=D.textures;for(let ce=0,ve=se.length;ce<ve;ce++){const fe=se[ce];if(b(fe,w)){const Ye=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,je=n.get(fe).__webglTexture;t.bindTexture(Ye,je),T(Ye),t.unbindTexture()}}}function Ze(D){if(a&&D.samples>0&&dt(D)===!1){const w=D.textures,se=D.width,ce=D.height;let ve=i.COLOR_BUFFER_BIT;const fe=[],Ye=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(D),be=w.length>1;if(be)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){fe.push(i.COLOR_ATTACHMENT0+Me),D.depthBuffer&&fe.push(Ye);const Ke=je.__ignoreDepthValues!==void 0?je.__ignoreDepthValues:!1;if(Ke===!1&&(D.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),be&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Me]),Ke===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ye])),be){const ye=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,se,ce,0,0,se,ce,ve,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,je.__webglColorRenderbuffer[Me]);const Ke=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}}function $e(D){return Math.min(r.maxSamples,D.samples)}function dt(D){const w=n.get(D);return a&&D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tt(D){const w=o.render.frame;d.get(D)!==w&&(d.set(D,w),D.update())}function nt(D,w){const se=D.colorSpace,ce=D.format,ve=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||D.format===rc||se!==Ji&&se!==Vi&&(Dt.getTransfer(se)===zt?a===!1?e.has("EXT_sRGB")===!0&&ce===ii?(D.format=rc,D.minFilter=An,D.generateMipmaps=!1):w=Nf.sRGBToLinear(w):(ce!==ii||ve!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),w}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=$,this.resetTextureUnits=k,this.setTexture2D=ie,this.setTexture2DArray=I,this.setTexture3D=re,this.setTextureCube=le,this.rebindTextures=K,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=dt}function zS(i,e,t){const n=t.isWebGL2;function r(s,o=Vi){let a;const l=Dt.getTransfer(o);if(s===Yi)return i.UNSIGNED_BYTE;if(s===Af)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Rf)return i.UNSIGNED_SHORT_5_5_5_1;if(s===s0)return i.BYTE;if(s===o0)return i.SHORT;if(s===wc)return i.UNSIGNED_SHORT;if(s===Tf)return i.INT;if(s===Wi)return i.UNSIGNED_INT;if(s===Ai)return i.FLOAT;if(s===to)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===a0)return i.ALPHA;if(s===ii)return i.RGBA;if(s===l0)return i.LUMINANCE;if(s===c0)return i.LUMINANCE_ALPHA;if(s===Er)return i.DEPTH_COMPONENT;if(s===xs)return i.DEPTH_STENCIL;if(s===rc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===u0)return i.RED;if(s===Cf)return i.RED_INTEGER;if(s===h0)return i.RG;if(s===Lf)return i.RG_INTEGER;if(s===Pf)return i.RGBA_INTEGER;if(s===ll||s===cl||s===ul||s===hl)if(l===zt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===ll)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===ll)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===cl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vh||s===xh||s===yh||s===bh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===vh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===xh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===yh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===bh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Uf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Sh||s===Mh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Sh)return l===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Mh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Eh||s===wh||s===Th||s===Ah||s===Rh||s===Ch||s===Lh||s===Ph||s===Uh||s===Dh||s===Ih||s===Oh||s===Nh||s===Fh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Eh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===wh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Th)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ah)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Rh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ch)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Lh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ph)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Uh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ih)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Oh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Fh)return l===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===dl||s===Bh||s===kh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===dl)return l===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===kh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===d0||s===zh||s===Hh||s===Gh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===zh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Hh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Mr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class HS extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $i extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GS={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(GS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const VS=`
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

}`;class $S{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Ln,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}render(e,t){if(this.texture!==null){if(this.mesh===null){const n=t.cameras[0].viewport,r=new Ki({extensions:{fragDepth:!0},vertexShader:VS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Qt(new uo(20,20),r)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}}class XS extends Lr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,_=null;const x=new $S,p=t.getContextAttributes();let g=null,E=null;const b=[],T=[],U=new Re;let L=null;const M=new Wn;M.layers.enable(1),M.viewport=new dn;const F=new Wn;F.layers.enable(2),F.viewport=new dn;const B=[M,F],y=new HS;y.layers.enable(1),y.layers.enable(2);let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let me=b[Q];return me===void 0&&(me=new Fl,b[Q]=me),me.getTargetRaySpace()},this.getControllerGrip=function(Q){let me=b[Q];return me===void 0&&(me=new Fl,b[Q]=me),me.getGripSpace()},this.getHand=function(Q){let me=b[Q];return me===void 0&&(me=new Fl,b[Q]=me),me.getHandSpace()};function J(Q){const me=T.indexOf(Q.inputSource);if(me===-1)return;const ae=b[me];ae!==void 0&&(ae.update(Q.inputSource,Q.frame,c||o),ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",$);for(let Q=0;Q<b.length;Q++){const me=T[Q];me!==null&&(T[Q]=null,b[Q].disconnect(me))}A=null,z=null,x.reset(),e.setRenderTarget(g),m=null,f=null,d=null,r=null,E=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",k),r.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(U),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const me={antialias:r.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Tr(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let me=null,ae=null,We=null;p.depth&&(We=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=p.stencil?xs:Er,ae=p.stencil?Mr:Wi);const Pe={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Tr(f.textureWidth,f.textureHeight,{format:ii,type:Yi,depthTexture:new Yf(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0});const Ae=e.properties.get(E);Ae.__ignoreDepthValues=f.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Oe.setContext(r),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function $(Q){for(let me=0;me<Q.removed.length;me++){const ae=Q.removed[me],We=T.indexOf(ae);We>=0&&(T[We]=null,b[We].disconnect(ae))}for(let me=0;me<Q.added.length;me++){const ae=Q.added[me];let We=T.indexOf(ae);if(We===-1){for(let Ae=0;Ae<b.length;Ae++)if(Ae>=T.length){T.push(ae),We=Ae;break}else if(T[Ae]===null){T[Ae]=ae,We=Ae;break}if(We===-1)break}const Pe=b[We];Pe&&Pe.connect(ae)}}const W=new V,ie=new V;function I(Q,me,ae){W.setFromMatrixPosition(me.matrixWorld),ie.setFromMatrixPosition(ae.matrixWorld);const We=W.distanceTo(ie),Pe=me.projectionMatrix.elements,Ae=ae.projectionMatrix.elements,et=Pe[14]/(Pe[10]-1),ke=Pe[14]/(Pe[10]+1),K=(Pe[9]+1)/Pe[5],wt=(Pe[9]-1)/Pe[5],Fe=(Pe[8]-1)/Pe[0],Ze=(Ae[8]+1)/Ae[0],$e=et*Fe,dt=et*Ze,tt=We/(-Fe+Ze),nt=tt*-Fe;me.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(nt),Q.translateZ(tt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert();const Tt=et+tt,D=ke+tt,w=$e-nt,se=dt+(We-nt),ce=K*ke/D*Tt,ve=wt*ke/D*Tt;Q.projectionMatrix.makePerspective(w,se,ce,ve,Tt,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}function re(Q,me){me===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(me.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;x.texture!==null&&(Q.near=x.depthNear,Q.far=x.depthFar),y.near=F.near=M.near=Q.near,y.far=F.far=M.far=Q.far,(A!==y.near||z!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,z=y.far,M.near=A,M.far=z,F.near=A,F.far=z,M.updateProjectionMatrix(),F.updateProjectionMatrix(),Q.updateProjectionMatrix());const me=Q.parent,ae=y.cameras;re(y,me);for(let We=0;We<ae.length;We++)re(ae[We],me);ae.length===2?I(y,M,F):y.projectionMatrix.copy(M.projectionMatrix),le(Q,y,me)};function le(Q,me,ae){ae===null?Q.matrix.copy(me.matrixWorld):(Q.matrix.copy(ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(me.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(me.projectionMatrix),Q.projectionMatrixInverse.copy(me.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=no*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null};let he=null;function Ee(Q,me){if(u=me.getViewerPose(c||o),_=me,u!==null){const ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let We=!1;ae.length!==y.cameras.length&&(y.cameras.length=0,We=!0);for(let Ae=0;Ae<ae.length;Ae++){const et=ae[Ae];let ke=null;if(m!==null)ke=m.getViewport(et);else{const wt=d.getViewSubImage(f,et);ke=wt.viewport,Ae===0&&(e.setRenderTargetTextures(E,wt.colorTexture,f.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(E))}let K=B[Ae];K===void 0&&(K=new Wn,K.layers.enable(Ae),K.viewport=new dn,B[Ae]=K),K.matrix.fromArray(et.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(et.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ke.x,ke.y,ke.width,ke.height),Ae===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),We===!0&&y.cameras.push(K)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ae=d.getDepthInformation(ae[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(e,Ae,r.renderState)}}for(let ae=0;ae<b.length;ae++){const We=T[ae],Pe=b[ae];We!==null&&Pe!==void 0&&Pe.update(We,me,c||o)}x.render(e,y),he&&he(Q,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}const Oe=new jf;Oe.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}}const pr=new Ci,jS=new qt;function qS(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Wf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,E,b,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,T)):g.isMeshMatcapMaterial?(s(p,g),_(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,E,b):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const E=e.get(g),b=E.envMap,T=E.envMapRotation;if(b&&(p.envMap.value=b,pr.copy(T),pr.x*=-1,pr.y*=-1,pr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),p.envMapRotation.value.setFromMatrix4(jS.makeRotationFromEuler(pr)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const U=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*U,t(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,E,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*E,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),e.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,E){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const E=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function YS(i,e,t,n){let r={},s={},o=[];const a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,b){const T=b.program;n.uniformBlockBinding(E,T)}function c(E,b){let T=r[E.id];T===void 0&&(_(E),T=u(E),r[E.id]=T,E.addEventListener("dispose",p));const U=b.program;n.updateUBOMapping(E,U);const L=e.render.frame;s[E.id]!==L&&(f(E),s[E.id]=L)}function u(E){const b=d();E.__bindingPointIndex=b;const T=i.createBuffer(),U=E.__size,L=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,U,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,T),T}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const b=r[E.id],T=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,M=T.length;L<M;L++){const F=Array.isArray(T[L])?T[L]:[T[L]];for(let B=0,y=F.length;B<y;B++){const A=F[B];if(m(A,L,B,U)===!0){const z=A.__offset,J=Array.isArray(A.value)?A.value:[A.value];let k=0;for(let $=0;$<J.length;$++){const W=J[$],ie=x(W);typeof W=="number"||typeof W=="boolean"?(A.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+k,A.__data)):W.isMatrix3?(A.__data[0]=W.elements[0],A.__data[1]=W.elements[1],A.__data[2]=W.elements[2],A.__data[3]=0,A.__data[4]=W.elements[3],A.__data[5]=W.elements[4],A.__data[6]=W.elements[5],A.__data[7]=0,A.__data[8]=W.elements[6],A.__data[9]=W.elements[7],A.__data[10]=W.elements[8],A.__data[11]=0):(W.toArray(A.__data,k),k+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,b,T,U){const L=E.value,M=b+"_"+T;if(U[M]===void 0)return typeof L=="number"||typeof L=="boolean"?U[M]=L:U[M]=L.clone(),!0;{const F=U[M];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return U[M]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function _(E){const b=E.uniforms;let T=0;const U=16;for(let M=0,F=b.length;M<F;M++){const B=Array.isArray(b[M])?b[M]:[b[M]];for(let y=0,A=B.length;y<A;y++){const z=B[y],J=Array.isArray(z.value)?z.value:[z.value];for(let k=0,$=J.length;k<$;k++){const W=J[k],ie=x(W),I=T%U;I!==0&&U-I<ie.boundary&&(T+=U-I),z.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=T,T+=ie.storage}}}const L=T%U;return L>0&&(T+=U-L),E.__size=T,E.__cache={},this}function x(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function p(E){const b=E.target;b.removeEventListener("dispose",p);const T=o.indexOf(b.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(const E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}class tp{constructor(e={}){const{canvas:t=B0(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;const m=new Uint32Array(4),_=new Int32Array(4);let x=null,p=null;const g=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this._useLegacyLights=!1,this.toneMapping=qi,this.toneMappingExposure=1;const b=this;let T=!1,U=0,L=0,M=null,F=-1,B=null;const y=new dn,A=new dn;let z=null;const J=new Lt(0);let k=0,$=t.width,W=t.height,ie=1,I=null,re=null;const le=new dn(0,0,$,W),he=new dn(0,0,$,W);let Ee=!1;const Oe=new Cc;let Q=!1,me=!1,ae=null;const We=new qt,Pe=new Re,Ae=new V,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ke(){return M===null?ie:1}let K=n;function wt(C,Z){for(let ee=0;ee<C.length;ee++){const ne=C[ee],te=t.getContext(ne,Z);if(te!==null)return te}return null}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ec}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",G,!1),t.addEventListener("webglcontextcreationerror",N,!1),K===null){const Z=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&Z.shift(),K=wt(Z,C),K===null)throw wt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Fe,Ze,$e,dt,tt,nt,Tt,D,w,se,ce,ve,fe,Ye,je,be,Me,Ke,ye,It,st,Ge,Ue,Be;function O(){Fe=new tb(K),Ze=new Yy(K,Fe,e),Fe.init(Ze),Ge=new zS(K,Fe,Ze),$e=new BS(K,Fe,Ze),dt=new rb(K),tt=new ES,nt=new kS(K,Fe,$e,tt,Ze,Ge,dt),Tt=new Ky(b),D=new eb(b),w=new uv(K,Ze),Ue=new jy(K,Fe,w,Ze),se=new nb(K,w,dt,Ue),ce=new lb(K,se,w,dt),ye=new ab(K,Ze,nt),be=new Zy(tt),ve=new MS(b,Tt,D,Fe,Ze,Ue,be),fe=new qS(b,tt),Ye=new TS,je=new US(Fe,Ze),Ke=new Xy(b,Tt,D,$e,ce,f,l),Me=new FS(b,ce,Ze),Be=new YS(K,dt,Ze,$e),It=new qy(K,Fe,dt,Ze),st=new ib(K,Fe,dt,Ze),dt.programs=ve.programs,b.capabilities=Ze,b.extensions=Fe,b.properties=tt,b.renderLists=Ye,b.shadowMap=Me,b.state=$e,b.info=dt}O();const ue=new XS(b,K);this.xr=ue,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const C=Fe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Fe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize($,W,!1))},this.getSize=function(C){return C.set($,W)},this.setSize=function(C,Z,ee=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=C,W=Z,t.width=Math.floor(C*ie),t.height=Math.floor(Z*ie),ee===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set($*ie,W*ie).floor()},this.setDrawingBufferSize=function(C,Z,ee){$=C,W=Z,ie=ee,t.width=Math.floor(C*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(le)},this.setViewport=function(C,Z,ee,ne){C.isVector4?le.set(C.x,C.y,C.z,C.w):le.set(C,Z,ee,ne),$e.viewport(y.copy(le).multiplyScalar(ie).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,Z,ee,ne){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,Z,ee,ne),$e.scissor(A.copy(he).multiplyScalar(ie).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(C){$e.setScissorTest(Ee=C)},this.setOpaqueSort=function(C){I=C},this.setTransparentSort=function(C){re=C},this.getClearColor=function(C){return C.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(C=!0,Z=!0,ee=!0){let ne=0;if(C){let te=!1;if(M!==null){const Le=M.texture.format;te=Le===Pf||Le===Lf||Le===Cf}if(te){const Le=M.texture.type,Ve=Le===Yi||Le===Wi||Le===wc||Le===Mr||Le===Af||Le===Rf,qe=Ke.getClearColor(),Qe=Ke.getClearAlpha(),ut=qe.r,it=qe.g,at=qe.b;Ve?(m[0]=ut,m[1]=it,m[2]=at,m[3]=Qe,K.clearBufferuiv(K.COLOR,0,m)):(_[0]=ut,_[1]=it,_[2]=at,_[3]=Qe,K.clearBufferiv(K.COLOR,0,_))}else ne|=K.COLOR_BUFFER_BIT}Z&&(ne|=K.DEPTH_BUFFER_BIT),ee&&(ne|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",G,!1),t.removeEventListener("webglcontextcreationerror",N,!1),Ye.dispose(),je.dispose(),tt.dispose(),Tt.dispose(),D.dispose(),ce.dispose(),Ue.dispose(),Be.dispose(),ve.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",pe),ue.removeEventListener("sessionend",we),ae&&(ae.dispose(),ae=null),ze.stop()};function De(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=dt.autoReset,Z=Me.enabled,ee=Me.autoUpdate,ne=Me.needsUpdate,te=Me.type;O(),dt.autoReset=C,Me.enabled=Z,Me.autoUpdate=ee,Me.needsUpdate=ne,Me.type=te}function N(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function P(C){const Z=C.target;Z.removeEventListener("dispose",P),H(Z)}function H(C){Y(C),tt.remove(C)}function Y(C){const Z=tt.get(C).programs;Z!==void 0&&(Z.forEach(function(ee){ve.releaseProgram(ee)}),C.isShaderMaterial&&ve.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ee,ne,te,Le){Z===null&&(Z=et);const Ve=te.isMesh&&te.matrixWorld.determinant()<0,qe=Xt(C,Z,ee,ne,te);$e.setMaterial(ne,Ve);let Qe=ee.index,ut=1;if(ne.wireframe===!0){if(Qe=se.getWireframeAttribute(ee),Qe===void 0)return;ut=2}const it=ee.drawRange,at=ee.attributes.position;let Gt=it.start*ut,pn=(it.start+it.count)*ut;Le!==null&&(Gt=Math.max(Gt,Le.start*ut),pn=Math.min(pn,(Le.start+Le.count)*ut)),Qe!==null?(Gt=Math.max(Gt,0),pn=Math.min(pn,Qe.count)):at!=null&&(Gt=Math.max(Gt,0),pn=Math.min(pn,at.count));const Zt=pn-Gt;if(Zt<0||Zt===1/0)return;Ue.setup(te,ne,qe,ee,Qe);let Fn,Ft=It;if(Qe!==null&&(Fn=w.get(Qe),Ft=st,Ft.setIndex(Fn)),te.isMesh)ne.wireframe===!0?($e.setLineWidth(ne.wireframeLinewidth*ke()),Ft.setMode(K.LINES)):Ft.setMode(K.TRIANGLES);else if(te.isLine){let ht=ne.linewidth;ht===void 0&&(ht=1),$e.setLineWidth(ht*ke()),te.isLineSegments?Ft.setMode(K.LINES):te.isLineLoop?Ft.setMode(K.LINE_LOOP):Ft.setMode(K.LINE_STRIP)}else te.isPoints?Ft.setMode(K.POINTS):te.isSprite&&Ft.setMode(K.TRIANGLES);if(te.isBatchedMesh)Ft.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else if(te.isInstancedMesh)Ft.renderInstances(Gt,Zt,te.count);else if(ee.isInstancedBufferGeometry){const ht=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ur=Math.min(ee.instanceCount,ht);Ft.renderInstances(Gt,Zt,Ur)}else Ft.render(Gt,Zt)};function xe(C,Z,ee){C.transparent===!0&&C.side===ti&&C.forceSinglePass===!1?(C.side=Cn,C.needsUpdate=!0,Vt(C,Z,ee),C.side=mi,C.needsUpdate=!0,Vt(C,Z,ee),C.side=ti):Vt(C,Z,ee)}this.compile=function(C,Z,ee=null){ee===null&&(ee=C),p=je.get(ee),p.init(),E.push(p),ee.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),C!==ee&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(p.pushLight(te),te.castShadow&&p.pushShadow(te))}),p.setupLights(b._useLegacyLights);const ne=new Set;return C.traverse(function(te){const Le=te.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){const qe=Le[Ve];xe(qe,ee,te),ne.add(qe)}else xe(Le,ee,te),ne.add(Le)}),E.pop(),p=null,ne},this.compileAsync=function(C,Z,ee=null){const ne=this.compile(C,Z,ee);return new Promise(te=>{function Le(){if(ne.forEach(function(Ve){tt.get(Ve).currentProgram.isReady()&&ne.delete(Ve)}),ne.size===0){te(C);return}setTimeout(Le,10)}Fe.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ge=null;function _e(C){ge&&ge(C)}function pe(){ze.stop()}function we(){ze.start()}const ze=new jf;ze.setAnimationLoop(_e),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(C){ge=C,ue.setAnimationLoop(C),C===null?ze.stop():ze.start()},ue.addEventListener("sessionstart",pe),ue.addEventListener("sessionend",we),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Z),Z=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,M),p=je.get(C,E.length),p.init(),E.push(p),We.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Oe.setFromProjectionMatrix(We),me=this.localClippingEnabled,Q=be.init(this.clippingPlanes,me),x=Ye.get(C,g.length),x.init(),g.push(x),He(C,Z,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(I,re),this.info.render.frame++,Q===!0&&be.beginShadows();const ee=p.state.shadowsArray;if(Me.render(ee,C,Z),Q===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1)&&Ke.render(x,C),p.setupLights(b._useLegacyLights),Z.isArrayCamera){const ne=Z.cameras;for(let te=0,Le=ne.length;te<Le;te++){const Ve=ne[te];mt(x,C,Ve,Ve.viewport)}}else mt(x,C,Z);M!==null&&(nt.updateMultisampleRenderTarget(M),nt.updateRenderTargetMipmap(M)),C.isScene===!0&&C.onAfterRender(b,C,Z),Ue.resetDefaultState(),F=-1,B=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function He(C,Z,ee,ne){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Oe.intersectsSprite(C)){ne&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(We);const Ve=ce.update(C),qe=C.material;qe.visible&&x.push(C,Ve,qe,ee,Ae.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Oe.intersectsObject(C))){const Ve=ce.update(C),qe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ae.copy(Ve.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(We)),Array.isArray(qe)){const Qe=Ve.groups;for(let ut=0,it=Qe.length;ut<it;ut++){const at=Qe[ut],Gt=qe[at.materialIndex];Gt&&Gt.visible&&x.push(C,Ve,Gt,ee,Ae.z,at)}}else qe.visible&&x.push(C,Ve,qe,ee,Ae.z,null)}}const Le=C.children;for(let Ve=0,qe=Le.length;Ve<qe;Ve++)He(Le[Ve],Z,ee,ne)}function mt(C,Z,ee,ne){const te=C.opaque,Le=C.transmissive,Ve=C.transparent;p.setupLightsView(ee),Q===!0&&be.setGlobalState(b.clippingPlanes,ee),Le.length>0&&St(te,Le,Z,ee),ne&&$e.viewport(y.copy(ne)),te.length>0&&ft(te,Z,ee),Le.length>0&&ft(Le,Z,ee),Ve.length>0&&ft(Ve,Z,ee),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function St(C,Z,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;const Le=Ze.isWebGL2;ae===null&&(ae=new Tr(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")?to:Yi,minFilter:Sr,samples:Le?4:0})),b.getDrawingBufferSize(Pe),Le?ae.setSize(Pe.x,Pe.y):ae.setSize(ga(Pe.x),ga(Pe.y));const Ve=b.getRenderTarget();b.setRenderTarget(ae),b.getClearColor(J),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear();const qe=b.toneMapping;b.toneMapping=qi,ft(C,ee,ne),nt.updateMultisampleRenderTarget(ae),nt.updateRenderTargetMipmap(ae);let Qe=!1;for(let ut=0,it=Z.length;ut<it;ut++){const at=Z[ut],Gt=at.object,pn=at.geometry,Zt=at.material,Fn=at.group;if(Zt.side===ti&&Gt.layers.test(ne.layers)){const Ft=Zt.side;Zt.side=Cn,Zt.needsUpdate=!0,Mt(Gt,ee,ne,pn,Zt,Fn),Zt.side=Ft,Zt.needsUpdate=!0,Qe=!0}}Qe===!0&&(nt.updateMultisampleRenderTarget(ae),nt.updateRenderTargetMipmap(ae)),b.setRenderTarget(Ve),b.setClearColor(J,k),b.toneMapping=qe}function ft(C,Z,ee){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Le=C.length;te<Le;te++){const Ve=C[te],qe=Ve.object,Qe=Ve.geometry,ut=ne===null?Ve.material:ne,it=Ve.group;qe.layers.test(ee.layers)&&Mt(qe,Z,ee,Qe,ut,it)}}function Mt(C,Z,ee,ne,te,Le){C.onBeforeRender(b,Z,ee,ne,te,Le),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(b,Z,ee,ne,C,Le),te.transparent===!0&&te.side===ti&&te.forceSinglePass===!1?(te.side=Cn,te.needsUpdate=!0,b.renderBufferDirect(ee,Z,ne,te,C,Le),te.side=mi,te.needsUpdate=!0,b.renderBufferDirect(ee,Z,ne,te,C,Le),te.side=ti):b.renderBufferDirect(ee,Z,ne,te,C,Le),C.onAfterRender(b,Z,ee,ne,te,Le)}function Vt(C,Z,ee){Z.isScene!==!0&&(Z=et);const ne=tt.get(C),te=p.state.lights,Le=p.state.shadowsArray,Ve=te.state.version,qe=ve.getParameters(C,te.state,Le,Z,ee),Qe=ve.getProgramCacheKey(qe);let ut=ne.programs;ne.environment=C.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(C.isMeshStandardMaterial?D:Tt).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ut===void 0&&(C.addEventListener("dispose",P),ut=new Map,ne.programs=ut);let it=ut.get(Qe);if(it!==void 0){if(ne.currentProgram===it&&ne.lightsStateVersion===Ve)return tn(C,qe),it}else qe.uniforms=ve.getUniforms(C),C.onBuild(ee,qe,b),C.onBeforeCompile(qe,b),it=ve.acquireProgram(qe,Qe),ut.set(Qe,it),ne.uniforms=qe.uniforms;const at=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(at.clippingPlanes=be.uniform),tn(C,qe),ne.needsLights=ln(C),ne.lightsStateVersion=Ve,ne.needsLights&&(at.ambientLightColor.value=te.state.ambient,at.lightProbe.value=te.state.probe,at.directionalLights.value=te.state.directional,at.directionalLightShadows.value=te.state.directionalShadow,at.spotLights.value=te.state.spot,at.spotLightShadows.value=te.state.spotShadow,at.rectAreaLights.value=te.state.rectArea,at.ltc_1.value=te.state.rectAreaLTC1,at.ltc_2.value=te.state.rectAreaLTC2,at.pointLights.value=te.state.point,at.pointLightShadows.value=te.state.pointShadow,at.hemisphereLights.value=te.state.hemi,at.directionalShadowMap.value=te.state.directionalShadowMap,at.directionalShadowMatrix.value=te.state.directionalShadowMatrix,at.spotShadowMap.value=te.state.spotShadowMap,at.spotLightMatrix.value=te.state.spotLightMatrix,at.spotLightMap.value=te.state.spotLightMap,at.pointShadowMap.value=te.state.pointShadowMap,at.pointShadowMatrix.value=te.state.pointShadowMatrix),ne.currentProgram=it,ne.uniformsList=null,it}function on(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function tn(C,Z){const ee=tt.get(C);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function Xt(C,Z,ee,ne,te){Z.isScene!==!0&&(Z=et),nt.resetTextureUnits();const Le=Z.fog,Ve=ne.isMeshStandardMaterial?Z.environment:null,qe=M===null?b.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ji,Qe=(ne.isMeshStandardMaterial?D:Tt).get(ne.envMap||Ve),ut=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,it=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),at=!!ee.morphAttributes.position,Gt=!!ee.morphAttributes.normal,pn=!!ee.morphAttributes.color;let Zt=qi;ne.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Zt=b.toneMapping);const Fn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Ft=Fn!==void 0?Fn.length:0,ht=tt.get(ne),Ur=p.state.lights;if(Q===!0&&(me===!0||C!==B)){const Wt=C===B&&ne.id===F;be.setState(ne,C,Wt)}let Ot=!1;ne.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Ur.state.version||ht.outputColorSpace!==qe||te.isBatchedMesh&&ht.batching===!1||!te.isBatchedMesh&&ht.batching===!0||te.isInstancedMesh&&ht.instancing===!1||!te.isInstancedMesh&&ht.instancing===!0||te.isSkinnedMesh&&ht.skinning===!1||!te.isSkinnedMesh&&ht.skinning===!0||te.isInstancedMesh&&ht.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ht.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ht.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ht.instancingMorph===!1&&te.morphTexture!==null||ht.envMap!==Qe||ne.fog===!0&&ht.fog!==Le||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==be.numPlanes||ht.numIntersection!==be.numIntersection)||ht.vertexAlphas!==ut||ht.vertexTangents!==it||ht.morphTargets!==at||ht.morphNormals!==Gt||ht.morphColors!==pn||ht.toneMapping!==Zt||Ze.isWebGL2===!0&&ht.morphTargetsCount!==Ft)&&(Ot=!0):(Ot=!0,ht.__version=ne.version);let ai=ht.currentProgram;Ot===!0&&(ai=Vt(ne,Z,te));let Pn=!1,nn=!1,Xn=!1;const At=ai.getUniforms(),jn=ht.uniforms;if($e.useProgram(ai.program)&&(Pn=!0,nn=!0,Xn=!0),ne.id!==F&&(F=ne.id,nn=!0),Pn||B!==C){At.setValue(K,"projectionMatrix",C.projectionMatrix),At.setValue(K,"viewMatrix",C.matrixWorldInverse);const Wt=At.map.cameraPosition;Wt!==void 0&&Wt.setValue(K,Ae.setFromMatrixPosition(C.matrixWorld)),Ze.logarithmicDepthBuffer&&At.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&At.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,nn=!0,Xn=!0)}if(te.isSkinnedMesh){At.setOptional(K,te,"bindMatrix"),At.setOptional(K,te,"bindMatrixInverse");const Wt=te.skeleton;Wt&&(Ze.floatVertexTextures?(Wt.boneTexture===null&&Wt.computeBoneTexture(),At.setValue(K,"boneTexture",Wt.boneTexture,nt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}te.isBatchedMesh&&(At.setOptional(K,te,"batchingTexture"),At.setValue(K,"batchingTexture",te._matricesTexture,nt));const er=ee.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0&&Ze.isWebGL2===!0)&&ye.update(te,ee,ai),(nn||ht.receiveShadow!==te.receiveShadow)&&(ht.receiveShadow=te.receiveShadow,At.setValue(K,"receiveShadow",te.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(jn.envMap.value=Qe,jn.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),nn&&(At.setValue(K,"toneMappingExposure",b.toneMappingExposure),ht.needsLights&&an(jn,Xn),Le&&ne.fog===!0&&fe.refreshFogUniforms(jn,Le),fe.refreshMaterialUniforms(jn,ne,ie,W,ae),na.upload(K,on(ht),jn,nt)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(na.upload(K,on(ht),jn,nt),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&At.setValue(K,"center",te.center),At.setValue(K,"modelViewMatrix",te.modelViewMatrix),At.setValue(K,"normalMatrix",te.normalMatrix),At.setValue(K,"modelMatrix",te.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const Wt=ne.uniformsGroups;for(let qn=0,Dr=Wt.length;qn<Dr;qn++)if(Ze.isWebGL2){const gi=Wt[qn];Be.update(gi,ai),Be.bind(gi,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai}function an(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function ln(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(C,Z,ee){tt.get(C.texture).__webglTexture=Z,tt.get(C.depthTexture).__webglTexture=ee;const ne=tt.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=ee===void 0,ne.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){const ee=tt.get(C);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ee=0){M=C,U=Z,L=ee;let ne=!0,te=null,Le=!1,Ve=!1;if(C){const Qe=tt.get(C);Qe.__useDefaultFramebuffer!==void 0?($e.bindFramebuffer(K.FRAMEBUFFER,null),ne=!1):Qe.__webglFramebuffer===void 0?nt.setupRenderTarget(C):Qe.__hasExternalTextures&&nt.rebindTextures(C,tt.get(C.texture).__webglTexture,tt.get(C.depthTexture).__webglTexture);const ut=C.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ve=!0);const it=tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[Z])?te=it[Z][ee]:te=it[Z],Le=!0):Ze.isWebGL2&&C.samples>0&&nt.useMultisampledRTT(C)===!1?te=tt.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?te=it[ee]:te=it,y.copy(C.viewport),A.copy(C.scissor),z=C.scissorTest}else y.copy(le).multiplyScalar(ie).floor(),A.copy(he).multiplyScalar(ie).floor(),z=Ee;if($e.bindFramebuffer(K.FRAMEBUFFER,te)&&Ze.drawBuffers&&ne&&$e.drawBuffers(C,te),$e.viewport(y),$e.scissor(A),$e.setScissorTest(z),Le){const Qe=tt.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Qe.__webglTexture,ee)}else if(Ve){const Qe=tt.get(C.texture),ut=Z||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Qe.__webglTexture,ee||0,ut)}F=-1},this.readRenderTargetPixels=function(C,Z,ee,ne,te,Le,Ve){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){$e.bindFramebuffer(K.FRAMEBUFFER,qe);try{const Qe=C.texture,ut=Qe.format,it=Qe.type;if(ut!==ii&&Ge.convert(ut)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const at=it===to&&(Fe.has("EXT_color_buffer_half_float")||Ze.isWebGL2&&Fe.has("EXT_color_buffer_float"));if(it!==Yi&&Ge.convert(it)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(it===Ai&&(Ze.isWebGL2||Fe.has("OES_texture_float")||Fe.has("WEBGL_color_buffer_float")))&&!at){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ne&&ee>=0&&ee<=C.height-te&&K.readPixels(Z,ee,ne,te,Ge.convert(ut),Ge.convert(it),Le)}finally{const Qe=M!==null?tt.get(M).__webglFramebuffer:null;$e.bindFramebuffer(K.FRAMEBUFFER,Qe)}}},this.copyFramebufferToTexture=function(C,Z,ee=0){const ne=Math.pow(2,-ee),te=Math.floor(Z.image.width*ne),Le=Math.floor(Z.image.height*ne);nt.setTexture2D(Z,0),K.copyTexSubImage2D(K.TEXTURE_2D,ee,0,0,C.x,C.y,te,Le),$e.unbindTexture()},this.copyTextureToTexture=function(C,Z,ee,ne=0){const te=Z.image.width,Le=Z.image.height,Ve=Ge.convert(ee.format),qe=Ge.convert(ee.type);nt.setTexture2D(ee,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ee.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ee.unpackAlignment),Z.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ne,C.x,C.y,te,Le,Ve,qe,Z.image.data):Z.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ne,C.x,C.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ve,Z.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,ne,C.x,C.y,Ve,qe,Z.image),ne===0&&ee.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),$e.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,ee,ne,te=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Le=Math.round(C.max.x-C.min.x),Ve=Math.round(C.max.y-C.min.y),qe=C.max.z-C.min.z+1,Qe=Ge.convert(ne.format),ut=Ge.convert(ne.type);let it;if(ne.isData3DTexture)nt.setTexture3D(ne,0),it=K.TEXTURE_3D;else if(ne.isDataArrayTexture||ne.isCompressedArrayTexture)nt.setTexture2DArray(ne,0),it=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ne.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ne.unpackAlignment);const at=K.getParameter(K.UNPACK_ROW_LENGTH),Gt=K.getParameter(K.UNPACK_IMAGE_HEIGHT),pn=K.getParameter(K.UNPACK_SKIP_PIXELS),Zt=K.getParameter(K.UNPACK_SKIP_ROWS),Fn=K.getParameter(K.UNPACK_SKIP_IMAGES),Ft=ee.isCompressedTexture?ee.mipmaps[te]:ee.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,Ft.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,C.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,C.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,C.min.z),ee.isDataTexture||ee.isData3DTexture?K.texSubImage3D(it,te,Z.x,Z.y,Z.z,Le,Ve,qe,Qe,ut,Ft.data):ne.isCompressedArrayTexture?K.compressedTexSubImage3D(it,te,Z.x,Z.y,Z.z,Le,Ve,qe,Qe,Ft.data):K.texSubImage3D(it,te,Z.x,Z.y,Z.z,Le,Ve,qe,Qe,ut,Ft),K.pixelStorei(K.UNPACK_ROW_LENGTH,at),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Gt),K.pixelStorei(K.UNPACK_SKIP_PIXELS,pn),K.pixelStorei(K.UNPACK_SKIP_ROWS,Zt),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Fn),te===0&&ne.generateMipmaps&&K.generateMipmap(it),$e.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?nt.setTextureCube(C,0):C.isData3DTexture?nt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?nt.setTexture2DArray(C,0):nt.setTexture2D(C,0),$e.unbindTexture()},this.resetState=function(){U=0,L=0,M=null,$e.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Tc?"display-p3":"srgb",t.unpackColorSpace=Dt.workingColorSpace===Ra?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class ZS extends tp{}ZS.prototype.isWebGL1Renderer=!0;class KS extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Re:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new V,r=[],s=[],o=[],a=new V,l=new qt;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(hn(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(hn(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Pc extends oi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class JS extends Pc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Uc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Jo=new V,Bl=new Uc,kl=new Uc,zl=new Uc;class QS extends oi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Jo.subVectors(r[0],r[1]).add(r[0]),c=Jo);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Jo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),Bl.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,_,x,p),kl.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,_,x,p),zl.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,_,x,p)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),kl.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),zl.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Bl.calc(l),kl.calc(l),zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dd(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function eM(i,e){const t=1-i;return t*t*e}function tM(i,e){return 2*(1-i)*i*e}function nM(i,e){return i*i*e}function Gs(i,e,t,n){return eM(i,e)+tM(i,t)+nM(i,n)}function iM(i,e){const t=1-i;return t*t*t*e}function rM(i,e){const t=1-i;return 3*t*t*i*e}function sM(i,e){return 3*(1-i)*i*i*e}function oM(i,e){return i*i*i*e}function Vs(i,e,t,n,r){return iM(i,e)+rM(i,t)+sM(i,n)+oM(i,r)}class np extends oi{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(e,r.x,s.x,o.x,a.x),Vs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class aM extends oi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Vs(e,r.x,s.x,o.x,a.x),Vs(e,r.y,s.y,o.y,a.y),Vs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ip extends oi{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lM extends oi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends oi{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Gs(e,r.x,s.x,o.x),Gs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends oi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Gs(e,r.x,s.x,o.x),Gs(e,r.y,s.y,o.y),Gs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class op extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Dd(a,l.x,c.x,u.x,d.x),Dd(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Re().fromArray(r))}return this}}var ac=Object.freeze({__proto__:null,ArcCurve:JS,CatmullRomCurve3:QS,CubicBezierCurve:np,CubicBezierCurve3:aM,EllipseCurve:Pc,LineCurve:ip,LineCurve3:lM,QuadraticBezierCurve:rp,QuadraticBezierCurve3:sp,SplineCurve:op});class cM extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new ac[r.type]().fromJSON(r))}return this}}class lc extends cM{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ip(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new rp(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new np(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new op(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Pc(e,t,n,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Dc extends $n{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],m=[];let _=0;const x=[],p=n/2;let g=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function E(){const T=new V,U=new V;let L=0;const M=(t-e)/n;for(let F=0;F<=s;F++){const B=[],y=F/s,A=y*(t-e)+e;for(let z=0;z<=r;z++){const J=z/r,k=J*l+a,$=Math.sin(k),W=Math.cos(k);U.x=A*$,U.y=-y*n+p,U.z=A*W,d.push(U.x,U.y,U.z),T.set($,M,W).normalize(),f.push(T.x,T.y,T.z),m.push(J,1-y),B.push(_++)}x.push(B)}for(let F=0;F<r;F++)for(let B=0;B<s;B++){const y=x[B][F],A=x[B+1][F],z=x[B+1][F+1],J=x[B][F+1];u.push(y,A,J),u.push(A,z,J),L+=6}c.addGroup(g,L,0),g+=L}function b(T){const U=_,L=new Re,M=new V;let F=0;const B=T===!0?e:t,y=T===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),_++;const A=_;for(let z=0;z<=r;z++){const k=z/r*l+a,$=Math.cos(k),W=Math.sin(k);M.x=B*W,M.y=p*y,M.z=B*$,d.push(M.x,M.y,M.z),f.push(0,y,0),L.x=$*.5+.5,L.y=W*.5*y+.5,m.push(L.x,L.y),_++}for(let z=0;z<r;z++){const J=U+z,k=A+z;T===!0?u.push(k,k+1,J):u.push(k+1,k,J),F+=3}c.addGroup(g,F,T===!0?1:2),g+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends Dc{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ap extends lc{constructor(e){super(e),this.uuid=Pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new lc().fromJSON(r))}return this}}const uM={triangulate:function(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=lp(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,f,m;if(n&&(s=mM(i,e,s,t)),i.length>80*t){a=c=i[0],l=u=i[1];for(let _=t;_<r;_+=t)d=i[_],f=i[_+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return ro(s,o,t,a,l,m,0),o}};function lp(i,e,t,n,r){let s,o;if(r===TM(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Id(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Id(s,i[s],i[s+1],o);return o&&Pa(o,o.next)&&(oo(o),o=o.next),o}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pa(t,t.next)||$t(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ro(i,e,t,n,r,s,o){if(!i)return;!o&&s&&yM(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?dM(i,n,r,s):hM(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fM(Rr(i),e,t),ro(i,e,t,n,r,s,2)):o===2&&pM(i,e,t,n,r,s):ro(Rr(i),e,t,n,r,s,1);break}}}function hM(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=r<s?r<o?r:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,f=r>s?r>o?r:o:s>o?s:o,m=a>l?a>c?a:c:l>c?l:c;let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=m&&hs(r,a,s,l,o,c,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function dM(i,e,t,n){const r=i.prev,s=i,o=i.next;if($t(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,_=u<d?u<f?u:f:d<f?d:f,x=a>l?a>c?a:c:l>c?l:c,p=u>d?u>f?u:f:d>f?d:f,g=cc(m,_,e,t,n),E=cc(x,p,e,t,n);let b=i.prevZ,T=i.nextZ;for(;b&&b.z>=g&&T&&T.z<=E;){if(b.x>=m&&b.x<=x&&b.y>=_&&b.y<=p&&b!==r&&b!==o&&hs(a,u,l,d,c,f,b.x,b.y)&&$t(b.prev,b,b.next)>=0||(b=b.prevZ,T.x>=m&&T.x<=x&&T.y>=_&&T.y<=p&&T!==r&&T!==o&&hs(a,u,l,d,c,f,T.x,T.y)&&$t(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=x&&b.y>=_&&b.y<=p&&b!==r&&b!==o&&hs(a,u,l,d,c,f,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;T&&T.z<=E;){if(T.x>=m&&T.x<=x&&T.y>=_&&T.y<=p&&T!==r&&T!==o&&hs(a,u,l,d,c,f,T.x,T.y)&&$t(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function fM(i,e,t){let n=i;do{const r=n.prev,s=n.next.next;!Pa(r,s)&&cp(r,n,n.next,s)&&so(r,s)&&so(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),oo(n),oo(n.next),n=i=s),n=n.next}while(n!==i);return Rr(n)}function pM(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&MM(o,a)){let l=up(o,a);o=Rr(o,o.next),l=Rr(l,l.next),ro(o,e,t,n,r,s,0),ro(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mM(i,e,t,n){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=lp(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(SM(c));for(r.sort(gM),s=0;s<r.length;s++)t=_M(r[s],t);return t}function gM(i,e){return i.x-e.x}function _M(i,e){const t=vM(i,e);if(!t)return e;const n=up(t,i);return Rr(n,n.next),Rr(t,t.next)}function vM(i,e){let t=e,n=-1/0,r;const s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,d;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&hs(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(s-t.x),so(t,i)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&xM(r,t)))&&(r=t,u=d)),t=t.next;while(t!==a);return r}function xM(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function yM(i,e,t,n){let r=i;do r.z===0&&(r.z=cc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,bM(r)}function bM(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function cc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function SM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function hs(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function MM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!EM(i,e)&&(so(i,e)&&so(e,i)&&wM(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Pa(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pa(i,e){return i.x===e.x&&i.y===e.y}function cp(i,e,t,n){const r=ea($t(i,e,t)),s=ea($t(i,e,n)),o=ea($t(t,n,i)),a=ea($t(t,n,e));return!!(r!==s&&o!==a||r===0&&Qo(i,t,e)||s===0&&Qo(i,n,e)||o===0&&Qo(t,i,n)||a===0&&Qo(t,e,n))}function Qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ea(i){return i>0?1:i<0?-1:0}function EM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function wM(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function up(i,e){const t=new uc(i.i,i.x,i.y),n=new uc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Id(i,e,t,n){const r=new uc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function TM(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ws{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Ws.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Od(e),Nd(n,e);let o=e.length;t.forEach(Od);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Nd(n,t[l]);const a=uM.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Od(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ic extends $n{constructor(e=new ap([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(s,3)),this.setAttribute("uv",new Yt(o,2));function c(u){const d=r.length/3,f=u.extractPoints(t);let m=f.shape;const _=f.holes;Ws.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,g=_.length;p<g;p++){const E=_[p];Ws.isClockWise(E)===!0&&(_[p]=E.reverse())}const x=Ws.triangulateShape(m,_);for(let p=0,g=_.length;p<g;p++){const E=_[p];m=m.concat(E)}for(let p=0,g=m.length;p<g;p++){const E=m[p];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let p=0,g=x.length;p<g;p++){const E=x[p],b=E[0]+d,T=E[1]+d,U=E[2]+d;n.push(b,T,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return AM(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Ic(n,e.curveSegments)}}function AM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Oc extends $n{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new V,f=new V,m=[],_=[],x=[],p=[];for(let g=0;g<=n;g++){const E=[],b=g/n;let T=0;g===0&&o===0?T=.5/t:g===n&&l===Math.PI&&(T=-.5/t);for(let U=0;U<=t;U++){const L=U/t;d.x=-e*Math.cos(r+L*s)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(r+L*s)*Math.sin(o+b*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(L+T,1-b),E.push(c++)}u.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){const b=u[g][E+1],T=u[g][E],U=u[g+1][E],L=u[g+1][E+1];(g!==0||o>0)&&m.push(b,T,L),(g!==n-1||l<Math.PI)&&m.push(T,U,L)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $s extends $n{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],l=[],c=[],u=new V,d=new V,f=new V;for(let m=0;m<=n;m++)for(let _=0;_<=r;_++){const x=_/r*s,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(_/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=r;_++){const x=(r+1)*m+_-1,p=(r+1)*(m-1)+_-1,g=(r+1)*(m-1)+_,E=(r+1)*m+_;o.push(x,p,E),o.push(p,g,E)}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nc extends $n{constructor(e=new sp(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new V,l=new V,c=new Re;let u=new V;const d=[],f=[],m=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function x(){for(let b=0;b<t;b++)p(b);p(s===!1?t:0),E(),g()}function p(b){u=e.getPointAt(b/t,u);const T=o.normals[b],U=o.binormals[b];for(let L=0;L<=r;L++){const M=L/r*Math.PI*2,F=Math.sin(M),B=-Math.cos(M);l.x=B*T.x+F*U.x,l.y=B*T.y+F*U.y,l.z=B*T.z+F*U.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let b=1;b<=t;b++)for(let T=1;T<=r;T++){const U=(r+1)*(b-1)+(T-1),L=(r+1)*b+(T-1),M=(r+1)*b+T,F=(r+1)*(b-1)+T;_.push(U,L,F),_.push(L,M,F)}}function E(){for(let b=0;b<=t;b++)for(let T=0;T<=r;T++)c.x=b/t,c.y=T/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nc(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class RM extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Hl=new qt,Fd=new V,Bd=new V;class CM{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class LM extends CM{constructor(){super(new qf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class PM extends RM{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new LM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class kd{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(hn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ec}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ec);const zd={type:"change"},Gl={type:"start"},Hd={type:"end"},ta=new kf,Gd=new Gi,UM=Math.cos(70*If.DEG2RAD);class DM extends Lr{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zr.ROTATE,MIDDLE:zr.DOLLY,RIGHT:zr.PAN},this.touches={ONE:Hr.ROTATE,TWO:Hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(O){O.addEventListener("keydown",je),this._domElementKeyEvents=O},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",je),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(zd),n.update(),s=r.NONE},this.update=function(){const O=new V,ue=new Ar().setFromUnitVectors(e.up,new V(0,1,0)),De=ue.clone().invert(),G=new V,N=new Ar,P=new V,H=2*Math.PI;return function(xe=null){const ge=n.object.position;O.copy(ge).sub(n.target),O.applyQuaternion(ue),a.setFromVector3(O),n.autoRotate&&s===r.NONE&&z(y(xe)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let _e=n.minAzimuthAngle,pe=n.maxAzimuthAngle;isFinite(_e)&&isFinite(pe)&&(_e<-Math.PI?_e+=H:_e>Math.PI&&(_e-=H),pe<-Math.PI?pe+=H:pe>Math.PI&&(pe-=H),_e<=pe?a.theta=Math.max(_e,Math.min(pe,a.theta)):a.theta=a.theta>(_e+pe)/2?Math.max(_e,a.theta):Math.min(pe,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let we=!1;if(n.zoomToCursor&&L||n.object.isOrthographicCamera)a.radius=le(a.radius);else{const ze=a.radius;a.radius=le(a.radius*c),we=ze!=a.radius}if(O.setFromSpherical(a),O.applyQuaternion(De),ge.copy(n.target).add(O),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),n.zoomToCursor&&L){let ze=null;if(n.object.isPerspectiveCamera){const He=O.length();ze=le(He*c);const mt=He-ze;n.object.position.addScaledVector(T,mt),n.object.updateMatrixWorld(),we=!!mt}else if(n.object.isOrthographicCamera){const He=new V(U.x,U.y,0);He.unproject(n.object);const mt=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),we=mt!==n.object.zoom;const St=new V(U.x,U.y,0);St.unproject(n.object),n.object.position.sub(St).add(He),n.object.updateMatrixWorld(),ze=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ze!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ze).add(n.object.position):(ta.origin.copy(n.object.position),ta.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ta.direction))<UM?e.lookAt(n.target):(Gd.setFromNormalAndCoplanarPoint(n.object.up,n.target),ta.intersectPlane(Gd,n.target))))}else if(n.object.isOrthographicCamera){const ze=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),ze!==n.object.zoom&&(n.object.updateProjectionMatrix(),we=!0)}return c=1,L=!1,we||G.distanceToSquared(n.object.position)>o||8*(1-N.dot(n.object.quaternion))>o||P.distanceToSquared(n.target)>o?(n.dispatchEvent(zd),G.copy(n.object.position),N.copy(n.object.quaternion),P.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ke),n.domElement.removeEventListener("pointerdown",nt),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("wheel",ce),n.domElement.removeEventListener("pointermove",Tt),n.domElement.removeEventListener("pointerup",D),n.domElement.getRootNode().removeEventListener("keydown",fe,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",je),n._domElementKeyEvents=null)};const n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new kd,l=new kd;let c=1;const u=new V,d=new Re,f=new Re,m=new Re,_=new Re,x=new Re,p=new Re,g=new Re,E=new Re,b=new Re,T=new V,U=new Re;let L=!1;const M=[],F={};let B=!1;function y(O){return O!==null?2*Math.PI/60*n.autoRotateSpeed*O:2*Math.PI/60/60*n.autoRotateSpeed}function A(O){const ue=Math.abs(O*.01);return Math.pow(.95,n.zoomSpeed*ue)}function z(O){l.theta-=O}function J(O){l.phi-=O}const k=function(){const O=new V;return function(De,G){O.setFromMatrixColumn(G,0),O.multiplyScalar(-De),u.add(O)}}(),$=function(){const O=new V;return function(De,G){n.screenSpacePanning===!0?O.setFromMatrixColumn(G,1):(O.setFromMatrixColumn(G,0),O.crossVectors(n.object.up,O)),O.multiplyScalar(De),u.add(O)}}(),W=function(){const O=new V;return function(De,G){const N=n.domElement;if(n.object.isPerspectiveCamera){const P=n.object.position;O.copy(P).sub(n.target);let H=O.length();H*=Math.tan(n.object.fov/2*Math.PI/180),k(2*De*H/N.clientHeight,n.object.matrix),$(2*G*H/N.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(k(De*(n.object.right-n.object.left)/n.object.zoom/N.clientWidth,n.object.matrix),$(G*(n.object.top-n.object.bottom)/n.object.zoom/N.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function ie(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function I(O){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function re(O,ue){if(!n.zoomToCursor)return;L=!0;const De=n.domElement.getBoundingClientRect(),G=O-De.left,N=ue-De.top,P=De.width,H=De.height;U.x=G/P*2-1,U.y=-(N/H)*2+1,T.set(U.x,U.y,1).unproject(n.object).sub(n.object.position).normalize()}function le(O){return Math.max(n.minDistance,Math.min(n.maxDistance,O))}function he(O){d.set(O.clientX,O.clientY)}function Ee(O){re(O.clientX,O.clientX),g.set(O.clientX,O.clientY)}function Oe(O){_.set(O.clientX,O.clientY)}function Q(O){f.set(O.clientX,O.clientY),m.subVectors(f,d).multiplyScalar(n.rotateSpeed);const ue=n.domElement;z(2*Math.PI*m.x/ue.clientHeight),J(2*Math.PI*m.y/ue.clientHeight),d.copy(f),n.update()}function me(O){E.set(O.clientX,O.clientY),b.subVectors(E,g),b.y>0?ie(A(b.y)):b.y<0&&I(A(b.y)),g.copy(E),n.update()}function ae(O){x.set(O.clientX,O.clientY),p.subVectors(x,_).multiplyScalar(n.panSpeed),W(p.x,p.y),_.copy(x),n.update()}function We(O){re(O.clientX,O.clientY),O.deltaY<0?I(A(O.deltaY)):O.deltaY>0&&ie(A(O.deltaY)),n.update()}function Pe(O){let ue=!1;switch(O.code){case n.keys.UP:O.ctrlKey||O.metaKey||O.shiftKey?J(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(0,n.keyPanSpeed),ue=!0;break;case n.keys.BOTTOM:O.ctrlKey||O.metaKey||O.shiftKey?J(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(0,-n.keyPanSpeed),ue=!0;break;case n.keys.LEFT:O.ctrlKey||O.metaKey||O.shiftKey?z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(n.keyPanSpeed,0),ue=!0;break;case n.keys.RIGHT:O.ctrlKey||O.metaKey||O.shiftKey?z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):W(-n.keyPanSpeed,0),ue=!0;break}ue&&(O.preventDefault(),n.update())}function Ae(O){if(M.length===1)d.set(O.pageX,O.pageY);else{const ue=Ue(O),De=.5*(O.pageX+ue.x),G=.5*(O.pageY+ue.y);d.set(De,G)}}function et(O){if(M.length===1)_.set(O.pageX,O.pageY);else{const ue=Ue(O),De=.5*(O.pageX+ue.x),G=.5*(O.pageY+ue.y);_.set(De,G)}}function ke(O){const ue=Ue(O),De=O.pageX-ue.x,G=O.pageY-ue.y,N=Math.sqrt(De*De+G*G);g.set(0,N)}function K(O){n.enableZoom&&ke(O),n.enablePan&&et(O)}function wt(O){n.enableZoom&&ke(O),n.enableRotate&&Ae(O)}function Fe(O){if(M.length==1)f.set(O.pageX,O.pageY);else{const De=Ue(O),G=.5*(O.pageX+De.x),N=.5*(O.pageY+De.y);f.set(G,N)}m.subVectors(f,d).multiplyScalar(n.rotateSpeed);const ue=n.domElement;z(2*Math.PI*m.x/ue.clientHeight),J(2*Math.PI*m.y/ue.clientHeight),d.copy(f)}function Ze(O){if(M.length===1)x.set(O.pageX,O.pageY);else{const ue=Ue(O),De=.5*(O.pageX+ue.x),G=.5*(O.pageY+ue.y);x.set(De,G)}p.subVectors(x,_).multiplyScalar(n.panSpeed),W(p.x,p.y),_.copy(x)}function $e(O){const ue=Ue(O),De=O.pageX-ue.x,G=O.pageY-ue.y,N=Math.sqrt(De*De+G*G);E.set(0,N),b.set(0,Math.pow(E.y/g.y,n.zoomSpeed)),ie(b.y),g.copy(E);const P=(O.pageX+ue.x)*.5,H=(O.pageY+ue.y)*.5;re(P,H)}function dt(O){n.enableZoom&&$e(O),n.enablePan&&Ze(O)}function tt(O){n.enableZoom&&$e(O),n.enableRotate&&Fe(O)}function nt(O){n.enabled!==!1&&(M.length===0&&(n.domElement.setPointerCapture(O.pointerId),n.domElement.addEventListener("pointermove",Tt),n.domElement.addEventListener("pointerup",D)),!st(O)&&(ye(O),O.pointerType==="touch"?be(O):w(O)))}function Tt(O){n.enabled!==!1&&(O.pointerType==="touch"?Me(O):se(O))}function D(O){switch(It(O),M.length){case 0:n.domElement.releasePointerCapture(O.pointerId),n.domElement.removeEventListener("pointermove",Tt),n.domElement.removeEventListener("pointerup",D),n.dispatchEvent(Hd),s=r.NONE;break;case 1:const ue=M[0],De=F[ue];be({pointerId:ue,pageX:De.x,pageY:De.y});break}}function w(O){let ue;switch(O.button){case 0:ue=n.mouseButtons.LEFT;break;case 1:ue=n.mouseButtons.MIDDLE;break;case 2:ue=n.mouseButtons.RIGHT;break;default:ue=-1}switch(ue){case zr.DOLLY:if(n.enableZoom===!1)return;Ee(O),s=r.DOLLY;break;case zr.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enablePan===!1)return;Oe(O),s=r.PAN}else{if(n.enableRotate===!1)return;he(O),s=r.ROTATE}break;case zr.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(n.enableRotate===!1)return;he(O),s=r.ROTATE}else{if(n.enablePan===!1)return;Oe(O),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Gl)}function se(O){switch(s){case r.ROTATE:if(n.enableRotate===!1)return;Q(O);break;case r.DOLLY:if(n.enableZoom===!1)return;me(O);break;case r.PAN:if(n.enablePan===!1)return;ae(O);break}}function ce(O){n.enabled===!1||n.enableZoom===!1||s!==r.NONE||(O.preventDefault(),n.dispatchEvent(Gl),We(ve(O)),n.dispatchEvent(Hd))}function ve(O){const ue=O.deltaMode,De={clientX:O.clientX,clientY:O.clientY,deltaY:O.deltaY};switch(ue){case 1:De.deltaY*=16;break;case 2:De.deltaY*=100;break}return O.ctrlKey&&!B&&(De.deltaY*=10),De}function fe(O){O.key==="Control"&&(B=!0,n.domElement.getRootNode().addEventListener("keyup",Ye,{passive:!0,capture:!0}))}function Ye(O){O.key==="Control"&&(B=!1,n.domElement.getRootNode().removeEventListener("keyup",Ye,{passive:!0,capture:!0}))}function je(O){n.enabled===!1||n.enablePan===!1||Pe(O)}function be(O){switch(Ge(O),M.length){case 1:switch(n.touches.ONE){case Hr.ROTATE:if(n.enableRotate===!1)return;Ae(O),s=r.TOUCH_ROTATE;break;case Hr.PAN:if(n.enablePan===!1)return;et(O),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(n.touches.TWO){case Hr.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;K(O),s=r.TOUCH_DOLLY_PAN;break;case Hr.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;wt(O),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(Gl)}function Me(O){switch(Ge(O),s){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;Fe(O),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;Ze(O),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;dt(O),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;tt(O),n.update();break;default:s=r.NONE}}function Ke(O){n.enabled!==!1&&O.preventDefault()}function ye(O){M.push(O.pointerId)}function It(O){delete F[O.pointerId];for(let ue=0;ue<M.length;ue++)if(M[ue]==O.pointerId){M.splice(ue,1);return}}function st(O){for(let ue=0;ue<M.length;ue++)if(M[ue]==O.pointerId)return!0;return!1}function Ge(O){let ue=F[O.pointerId];ue===void 0&&(ue=new Re,F[O.pointerId]=ue),ue.set(O.pageX,O.pageY)}function Ue(O){const ue=O.pointerId===M[0]?M[1]:M[0];return F[ue]}n.domElement.addEventListener("contextmenu",Ke),n.domElement.addEventListener("pointerdown",nt),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("wheel",ce,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",fe,{passive:!0,capture:!0}),this.update()}}class IM extends oi{constructor(t){super();Xe(this,"points");Xe(this,"values");this.points=t,this.values=this.getValues()}getPoint(t,n=new V){let r=0;for(;r<this.values.length-1;r++)if(this.values[r]<=t&&this.values[r+1]>=t){const[s,o,a]=this.points[r],[l,c,u]=this.points[r+1],d=(t-this.values[r])/(this.values[r+1]-this.values[r]),f=s+d*(l-s),m=o+d*(c-o),_=a+d*(u-a);return n.set(f,m,_)}return n.set(0,0,0)}getValues(){let t=[0],n=0;for(let r=1;r<this.points.length;r++){const s=this.points[r-1],o=this.points[r],a=[0,1,2].map(c=>o[c]-s[c]).map(c=>c*c).reduce((c,u)=>c+u),l=Math.sqrt(a);n+=l,t.push(n)}return t=t.map(r=>r/n),t}}const OM=["R","L","U","D","F","B"],NM={R:"hsl(120, 100%, 60%)",L:"hsl(240, 100%, 60%)",U:"hsl(60, 100%, 60%)",D:"hsl(120, 100%, 100%)",F:"hsl(0, 100%, 60%)",B:"hsl(20, 100%, 60%)"};let Fc=0,va=null,hc=[],dc=new Set,hp=!0,fc=.6,pc=!1,Bc=!0,dp=!1,Mn=null,ao=null,di=null,Ns=null;const Xs=[],kc=[];let Tn=null;function Vl(i,e,t){if(Bc){const n=t,r=bc(e.facePoint.face),s=[...e.point];for(let o=0;o<s.length;o++)r[o]===0?s[o]+=.5:s[o]===0?s[o]=-n:s[o]===i-1?s[o]=s[o]+1+n:s[o]+=1;return s.map(o=>o*2/i-1)}else{const n=t*(i-1)/2;let r=e.point.map(s=>s===0?-n:s===i-1?i+n:s+.5);return r=r.map(s=>s*2/i-1),r}}function Vd(i,e,t){const n=_f(e,i),r=Wg(n);return Xg(i,$g(r,t))}function FM(i,e,t){const n=x_(2,[-1,1,1],i,e);return[i,...n,e]}function BM(){return hc}function Wd(i){fc=i;for(const e of BM())e.opacity=i}function kM(i){dp=i}function zM(i){Bc=i}function HM(i){pc=i}function $d(i){hp=i,zc()}function zc(){Xs.filter(i=>i.type==="cycle"||i.type==="rotation").forEach(i=>{i.obj.visible=hp||!i.inner,dc.size>0&&(i.obj.visible=dc.has(i.name))})}function Os(i){dc=i,zc()}ao=new Wn(30,1,.01,100);ao.position.set(4,4,4);function GM(i,e,t){Ua(),Xs.length=0,kc.length=0;const n=Math.sqrt(3/i);Ns=t,di=new KS,di.background=null,WM(i,e,di);{const a=new Sc;let l=0,c=.05/e.permutations.filter(_=>_.length>1).length;const u=wa(e.permutations,e.N),d=(_,x)=>_.every(p=>p.facePoint.face===_[0].facePoint.face&&p.facePoint.a>0&&p.facePoint.a<x-1&&p.facePoint.b>0&&p.facePoint.b<x-1),f=()=>new io({color:a.nextColor(),transparent:!1});let m=1;for(const _ of u.filter(x=>x.length>1)){l+=c,l=0;const x=f(),p=d(_.map(E=>E.p1),e.N),g=new $i;for(const E of _){const b=Vl(i,E.p1,l),T=Vl(i,E.p2,l);let U=dp?FM(b,T):[b,T];U[0]=Vd(U[0],U[1],.02*n),U[U.length-1]=Vd(U[U.length-1],U[U.length-2],.03*n);const L=[];for(let k=0;k<U.length;k++){if(k>0){const $=U[k],W=U[k-1];L.push([($[0]+W[0])/2,($[1]+W[1])/2,($[2]+W[2])/2])}L.push(U[k])}U=L,U.map(k=>new V(...k));const M=new IM(U),F=new Nc(M,100,.007*n,20),B=new Qt(F,x);B.castShadow=!0,g.add(B);const y=new us(.03*n,.05*n),A=new Qt(y,x),z=new Oc(.007*n),J=new Qt(z,x);A.geometry.rotateX(Math.PI/2),A.lookAt(new V(..._f(U[U.length-1],U[U.length-2]))),A.position.set(...U[U.length-1]),g.add(A),J.position.set(...U[0]),g.add(J)}di.add(g),Xs.push({name:`cycle#${m++}`,obj:g,material:x,inner:p,type:"cycle"})}m=1;for(const _ of u.filter(x=>x.length===1)){const x=f(),p=d(_.map(L=>L.p1),e.N),g=_[0],E=Vl(i,g.p1,.05),b=g.rotation[1],T=new $i;if(b===180){const L=Math.PI*.7;{const M=new $s(.1*n,.01*n,void 0,void 0,L),F=new Qt(M,x);F.geometry.rotateZ(Math.PI/2),T.add(F);const B=new us(.03*n,.05*n),y=new Qt(B,x);y.geometry.rotateZ(-Math.PI/2),y.position.set(.02*n,.1*n,0),T.add(y)}{const M=new $s(.1*n,.01*n,void 0,void 0,L),F=new Qt(M,x);F.geometry.rotateZ(-Math.PI/2),T.add(F);const B=new us(.03*n,.05*n),y=new Qt(B,x);y.geometry.rotateZ(Math.PI/2),y.position.set(-.02*n,-.1*n,0),T.add(y)}}else{const L=Math.PI*3/2,M=new $s(.1*n,.01*n,void 0,void 0,L),F=new Qt(M,x);F.geometry.rotateZ(b<0?Math.PI/2:Math.PI),T.add(F);const B=new us(.03*n,.05*n),y=new Qt(B,x);y.position.set((b<0?.1:-.1)*n,.02*n,0),T.add(y)}const U=Bc?bc(g.p1.facePoint.face):E;T.lookAt(...U),T.position.set(...E),di.add(T),Xs.push({name:`rotation#${m++}`,obj:T,material:x,inner:p,type:"rotation"})}}const r=a=>{const l=new PM("white",3);return l.position.set(...a),l};di.add(r([1,1,1]),r([-1,-1,-1]),r([1,-1,1]),r([-1,1,-1])),Mn||(Mn=new tp({antialias:!0,alpha:!0}),Mn.setClearColor(0,0),Mn.shadowMap.enabled=!0,Mn.shadowMap.type=w_,new DM(ao,Mn.domElement),t.append(Mn.domElement),va=Mn.domElement);const s=getComputedStyle(t),o=Math.min(t.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight),t.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom));return Mn.setSize(o,o),Mn.setPixelRatio(window.devicePixelRatio),va}function VM(){if(Mn&&Ns){const i=getComputedStyle(Ns),e=Math.min(Ns.clientWidth-parseFloat(i.paddingLeft)-parseFloat(i.paddingRight),Ns.clientHeight-parseFloat(i.paddingTop)-parseFloat(i.paddingBottom));Mn.setSize(e,e)}}function Xd(){pp(),Fc=requestAnimationFrame(fp)}let ia=null;function fp(){if(Mn&&di&&ao){if(jM(performance.now()),Mn.render(di,ao),ia){const{filename:i,cropBlankArea:e}=ia;ia=null,n_(va.getContext("webgl2"),i,e)}Fc=requestAnimationFrame(fp)}}function pp(){cancelAnimationFrame(Fc),Ua()}function WM(i,e,t){const n=e.getAllFacesColors(),r=2/i,s=r*.94;hc=[];for(const o of OM){const a=bc(o),l=new V(...a);for(let c=0;c<i;c++)for(let u=0;u<i;u++){const d=n[o].find(T=>T.a===c&&T.b===u),f=(d==null?void 0:d.color)||o,m=zg({face:o,a:c,b:u},i),_=m.map(T=>(T+.5)*2/i-1);for(let T=0;T<3;T++)a[T]!==0&&(_[T]=a[T]);const x=new $i,p=new io({color:"black",opacity:fc,transparent:!0,side:pc?ti:mi}),g=new io({color:NM[f],opacity:fc,transparent:!0,side:pc?ti:mi});hc.push(p,g);const E=new Qt($M(r,s),p),b=new Qt(new uo(s,s),g);x.add(E,b),x.position.set(..._),x.quaternion.setFromUnitVectors(new V(0,0,1),l),t.add(x),kc.push({obj:x,position:m})}}}function $M(i,e){const t=i/2,n=e/2,r=new ap;r.moveTo(-t,-t),r.lineTo(t,-t),r.lineTo(t,t),r.lineTo(-t,t),r.closePath();const s=new lc;return s.moveTo(-n,-n),s.lineTo(-n,n),s.lineTo(n,n),s.lineTo(n,-n),s.closePath(),r.holes.push(s),new Ic(r)}function XM(i,e=300){if(Ua(),!di)return Promise.resolve(!1);const[t,n,r,s]=i,o=kc.filter(c=>{const u=c.position[t];return u>=r&&u<s});if(o.length===0||n===0)return Promise.resolve(!1);const a=new $i;di.add(a);for(const c of o)a.attach(c.obj);for(const c of Xs)c.obj.visible=!1;const l=[0,0,0];return l[t]=1,new Promise(c=>{Tn={group:a,axis:l,degree:n,duration:e,startedAt:null,resolve:c}})}function Ua(){Tn&&(Tn.resolve(!1),Tn=null)}function jM(i){if(!Tn)return;Tn.startedAt===null&&(Tn.startedAt=i);const e=i-Tn.startedAt,t=Math.min(e/Tn.duration,1),n=1-Math.pow(1-t,3);if(Tn.group.setRotationFromAxisAngle(new V(...Tn.axis),If.degToRad(Tn.degree*n)),t===1){const r=Tn.resolve;Tn=null,r(!0)}}function qM(i,e){Mn&&va&&(ia={filename:i,cropBlankArea:e})}function YM(i,e){if(i.length!==e.length)return!1;for(let t=0;t<i.length;t++)if(i[t]!==e[t])return!1;return!0}function ZM(i,e){const t=i.indexOf(e);return t===-1?(i.push(e),!0):(i.splice(t,1),!1)}function KM(i,e,t){return i<e?e:i>t?t:i}function mp(){return{renderType:"3D",showSuperCubeChanges:!0,opacity:.6,lineOverCube:!1,useFacePosition:!0,cubeSelfTransparency:!1,showAlgBanner:!1,selectedUnits:[]}}class JM{constructor(e){Xe(this,"container");Xe(this,"canvas2d");Xe(this,"canvas3d",null);Xe(this,"algBanner");Xe(this,"result",null);Xe(this,"pendingRender3DResult",!1);Xe(this,"pendingRender2DResult",!1);Xe(this,"renderOption",mp());Xe(this,"animationGeneration",0);Xe(this,"animationPending",!1);this.container=e,this.algBanner=document.createElement("div"),this.algBanner.style.textShadow="1px 1px 5px gray",this.algBanner.style.textAlign="center",this.canvas2d=document.createElement("canvas"),this.container.appendChild(this.algBanner),this.container.appendChild(this.canvas2d),this.canvas2d.style.width="100%",this.canvas2d.style.height="100%"}setRenderOption(e){let t=!1,n=!1;e.showAlgBanner!==void 0&&this.renderOption.showAlgBanner!==e.showAlgBanner&&(this.renderOption.showAlgBanner=e.showAlgBanner,this.syncAlgBannerVisibility()),e.opacity!==void 0&&this.renderOption.opacity!==e.opacity&&(this.renderOption.opacity=e.opacity,Wd(this.renderOption.opacity)),e.showSuperCubeChanges!==void 0&&this.renderOption.showSuperCubeChanges!==e.showSuperCubeChanges&&(this.renderOption.showSuperCubeChanges=e.showSuperCubeChanges,this.renderOption.renderType==="3D"?$d(this.renderOption.showSuperCubeChanges):t=!0),e.selectedUnits!==void 0&&!YM(this.renderOption.selectedUnits,e.selectedUnits)&&(this.renderOption.selectedUnits=e.selectedUnits,Os(new Set(this.renderOption.selectedUnits))),e.lineOverCube!==void 0&&this.renderOption.lineOverCube!==e.lineOverCube&&(this.renderOption.lineOverCube=e.lineOverCube,this.renderOption.renderType==="3D"&&(n=!0)),e.cubeSelfTransparency!==void 0&&this.renderOption.cubeSelfTransparency!==e.cubeSelfTransparency&&(this.renderOption.cubeSelfTransparency=e.cubeSelfTransparency,this.renderOption.renderType==="3D"&&(n=!0)),e.useFacePosition!==void 0&&this.renderOption.useFacePosition!==e.useFacePosition&&(this.renderOption.useFacePosition=e.useFacePosition,this.renderOption.renderType==="3D"&&(n=!0)),e.renderType!==void 0&&this.renderOption.renderType!==e.renderType&&(this.renderOption.renderType=e.renderType,e.renderType==="3D"?(this.canvas2d.style.display="none",this.canvas3d&&(this.canvas3d.style.display="block",Xd())):(this.canvas2d.style.display="block",this.canvas3d&&(this.animationGeneration++,this.animationPending=!1,this.canvas3d.style.display="none",pp()),t=!0)),this.renderOption.renderType==="3D"&&(n||this.pendingRender3DResult)&&this.result&&this.rerender3D(),this.renderOption.renderType!=="3D"&&(t||this.pendingRender2DResult)&&this.result&&this.rerender2D()}rerender3D(){if(!this.result)throw new Error("3D: No result to render");this.animationGeneration++,this.animationPending=!1,kM(this.renderOption.lineOverCube),zM(this.renderOption.useFacePosition),HM(this.renderOption.cubeSelfTransparency),this.canvas3d=GM(this.result.N,this.result,this.container),$d(this.renderOption.showSuperCubeChanges),Wd(this.renderOption.opacity),zc(),Xd(),this.pendingRender3DResult=!1}rerender2D(){if(!this.result)throw new Error("2D: No result to render");jg(this.canvas2d),u_(this.renderOption.renderType,this.result,this.canvas2d,this.renderOption.showSuperCubeChanges),this.pendingRender2DResult=!1}syncAlgBannerVisibility(){this.algBanner.style.display=this.renderOption.showAlgBanner?"":"none"}getRenderOption(){return this.renderOption}renderNewResult(e,t){if(this.animationPending&&this.result&&this.renderOption.renderType==="3D"&&(Ua(),this.rerender3D()),this.result=e,this.pendingRender3DResult=!0,this.pendingRender2DResult=!0,this.algBanner.innerText=e.alg,this.syncAlgBannerVisibility(),this.renderOption.renderType==="3D")if(this.canvas2d.style.display="none",t&&this.canvas3d){const n=++this.animationGeneration;this.animationPending=!0,XM(t).then(()=>{n===this.animationGeneration&&(this.animationPending=!1,this.rerender3D())})}else this.rerender3D();else this.canvas2d.style.display="block",this.canvas3d&&(this.canvas3d.style.display="none"),this.rerender2D()}toggleSelection(e){const t=ZM(this.renderOption.selectedUnits,e);return Os(new Set(this.renderOption.selectedUnits)),t}clearSelection(){this.renderOption.selectedUnits=[],Os(new Set(this.renderOption.selectedUnits))}setHighlightUnit(e){e.length===0?Os(new Set(this.renderOption.selectedUnits)):Os(new Set([...this.renderOption.selectedUnits,e]))}downloadImage(){this.renderOption.renderType==="3D"?qM("cube.png",!0):t_(this.canvas2d.getContext("2d"),"cube.png",!0)}onResize(){this.result&&(this.renderOption.renderType==="3D"?VM():this.rerender2D())}}const QM={Aa:[[5],[10]],Ab:[[2,3],[10]],E:[[],[10,16,17]],Ra:[[8,14],[3,12,14,-15]],Rb:[[3],[-6,14]],Ja:[[2,11],[6,11]],Jb:[[],[11,12,13,14]],T:[[],[7,-13]],Ua:[[11],[11]],Ub:[[],[9]],H:[[3,4,5],[]],Z:[[7,8,10],[]],F:[[],[10,-16,17,-18]],Y:[[],[-8,-11,-16,-17]],V:[[8],[6,14,15,16]],V1:[[],[11,12,13]],Na:[[18],[-15,-16,-17,-18,-19]],Nb:[[],[-4,-5,11,13,17]],Ga:[[9],[9]],Gb:[[14],[14]],Gc:[[1],[9]],Gd:[[6],[14]]},eE={R:[1,0],U:[0,1],F:[1,1],D:[-1,1],L:[-1,0],B:[-1,-1],M:[1,0],E:[0,1],S:[1,1]},jd=["#1464bd","#008276","#bc480b","#7846ad","#aa3265"],gs=["#16A34A","#84B516","#EAB308","#F97316","#DC2626"],mc=gs.length-1;function Hc(i){const e=Math.floor(i);if(e===i)return gs[e];const t=parseInt(gs[e].slice(1),16),n=parseInt(gs[e+1].slice(1),16);return`rgb(${[16,8,0].map(s=>{const o=t>>s&255,a=n>>s&255;return Math.round(o+(a-o)*(i-e))}).join(",")})`}const xa=180,ya=7,qd=["Learn","Recall","Practice"];function tE(i,e="Learn"){const t=i.replace(/\b1-2([RUFDLB])/g,(s,o)=>o.toLowerCase()),n=t.replace(/\s+/g," "),r=Ta().find(s=>s.name.startsWith("PLL.")&&s.algorithm.replace(/[()]/g,"").replace(/\s+/g," ")===n);return hE({name:(r==null?void 0:r.name)??"Mnemonic",algorithm:t},e)}function nE(i,e){const t=/^[xyz]['2]?$/.test(e),n=e.match(/^(\d+(?:-\d+)?)?([RUFDLBMESrufdlbmes])['2]?$/);if(!t&&!n)throw new Error(`${i}: unsupported move ${e}`);const r=(n==null?void 0:n[1])??"",s=(n==null?void 0:n[2].toUpperCase())??e[0],o=r.includes("-")||(n==null?void 0:n[2])===s.toLowerCase(),[a,l]=t?[0,0]:eE[s],c=e.endsWith("'")?-1:1;return{move:e,face:s,layer:r,wide:o,dx:c*a,dy:-c*l,count:e.endsWith("2")?2:1}}function Yd(i,e,t,n){const r=i.points[i.points.length-1],s={x:r.x+n*e.count*e.dx,y:r.y+n*e.count*e.dy},o=new Set(i.crossings),a=s.x-r.x,l=s.y-r.y;for(let c=1;c<i.points.length;c++){const u=i.points[c-1],d=i.points[c],f=d.x-u.x,m=d.y-u.y,_=a*m-l*f;if(!_)continue;const x=((u.x-r.x)*m-(u.y-r.y)*f)/_,p=((u.x-r.x)*l-(u.y-r.y)*a)/_;x>0&&x<1&&p>0&&p<1&&o.add(`${r.x+x*a},${r.y+x*l}`)}return{points:[...i.points,s],reversed:n<0?[...i.reversed,t]:i.reversed,crossings:o}}function iE({points:i,reversed:e,crossings:t}){const n=i.map(x=>x.x),r=i.map(x=>x.y),s=Math.min(...n),o=Math.max(...n),a=Math.min(...r),l=Math.max(...r),c=o-s,u=l-a,d=new Map(i.map(x=>[`${x.x},${x.y}`,x]));for(let x=1;x<i.length;x++){const p=i[x-1],g=i[x];if(Math.max(Math.abs(p.x-g.x),Math.abs(p.y-g.y))!==2)continue;const E={x:(p.x+g.x)/2,y:(p.y+g.y)/2};d.set(`${E.x},${E.y}`,E)}let f=0,m=0;for(const{x,y:p}of d.values())d.has(`${s+o-x},${p}`)||f++,d.has(`${x},${a+l-p}`)||m++;const _=i[i.length-1];return[(c+1)*(u+1)+4*t.size,c+u,Math.abs(_.x)+Math.abs(_.y),Math.min(f,m),d.size,e.length]}function Zd(i){return i.map(e=>({route:e,score:iE(e)})).sort((e,t)=>{for(let n=0;n<e.score.length;n++){const r=e.score[n]-t.score[n];if(r)return r}return 0})}function rE(i){if(!i.some(t=>t.count===2&&(t.dx||t.dy)))return[];let e=[{points:[{x:0,y:0}],reversed:[],crossings:new Set}];for(const[t,n]of i.entries())!n.dx&&!n.dy||(e=e.flatMap(r=>{const s=Yd(r,n,t+1,1);return n.count===2?[s,Yd(r,n,t+1,-1)]:[s]}),e.length>64&&(e=Zd(e).slice(0,64).map(r=>r.route)));return Zd(e)[0].route.reversed}function sE({name:i,algorithm:e}){const t=i.startsWith("PLL.")?QM[i.slice(4)]:void 0,n=e.replace(/[()]/g,"").trim().split(/ {2,}/).filter(Boolean),r=n.flatMap((p,g)=>p.split(/\s+/).map(E=>({...nE(i,E),group:g}))),[s,o]=t??[rE(r),[]];if(s.some(p=>{var g;return!((g=r[p-1])!=null&&g.move.endsWith("2"))}))throw new Error(`Invalid half-turn in ${i}`);const a=[],l=new Map,c=n.map(()=>[]),u=new Map,d=new Map,f=r.reduce((p,g)=>p+(g.dx||g.dy?g.count:0),0);let m=0,_=0,x=0;for(const[p,{move:g,face:E,layer:b,wide:T,dx:U,dy:L,count:M,group:F}]of r.entries()){const B=p+1,y=!U&&!L,A=f?x*mc/f:0;y||(x+=M);const z=f?x*mc/f:0,J=c.length>1?jd[F%jd.length]:Hc((A+z)/2),k=y?`<tspan font-size="13">${B} </tspan>`:"";if(c[F].push(`<tspan fill="${J}">${k}${g.replace("'","′")}</tspan>`),y){const Q=l.get(a.length)??[];Q.push({move:g,index:B,color:J}),l.set(a.length,Q);continue}const $=s.includes(B)?-1:1,W=$*U*xa,ie=$*L*xa;let I=o.includes(B)?1:o.includes(-B)?-1:0;if(!t){const Q=W===0?"v":Math.sign(W*ie),me=Array.from({length:M},(ke,K)=>`${m+(K+.5)*W},${_+(K+.5)*ie},${Q}`),ae=`${m},${_},${Q}`,We=`${m+M*W},${_+M*ie},${Q}`,Pe=a.at(-1),Ae=Pe&&(Pe.to.x-Pe.from.x)*ie===(Pe.to.y-Pe.from.y)*W,et=Math.max(...me.map(ke=>u.get(ke)??0),Ae?0:d.get(ae)??0,d.get(We)??0);for(const ke of me)u.set(ke,et+1);d.set(ae,Math.max(d.get(ae)??0,et+1)),d.set(We,et+1),I=et%2?(et+1)/2:-et/2}const re=I*(W&&ie?ya/2:ya),le=ie?re:0,he=W?W*ie<0?re:-re:0,Ee={x:m+le,y:_+he};m+=M*W,_+=M*ie;const Oe={x:m+le,y:_+he};a.push({from:Ee,to:Oe,move:g,index:B,color:J,face:E,layer:b,wide:T,begin:A,finish:z})}if(!r.length)throw new Error("Enter at least one move.");for(let p=1;p<a.length;p++)oE(a[p-1],a[p]);return{steps:a,groups:c,rotations:l}}function oE(i,e){const t=Math.sign(i.to.x-i.from.x),n=Math.sign(i.to.y-i.from.y),r=Math.sign(e.to.x-e.from.x),s=Math.sign(e.to.y-e.from.y),o=t*s-n*r;if(!o)return;const a=((e.from.x-i.to.x)*s-(e.from.y-i.to.y)*r)/o;Math.abs(a)>xa/3||Math.hypot(e.from.x-i.to.x,e.from.y-i.to.y)>xa/3||(i.to=e.from={x:i.to.x+a*t,y:i.to.y+a*n})}function Xi({from:i,to:e},t){return{x:i.x+t*(e.x-i.x),y:i.y+t*(e.y-i.y)}}function aE(i,e){const t=i[e],n=i[e-1],r=i[e+1],{from:s,to:o}=t,a=d=>Math.min(.15,9/Math.hypot(d.to.x-d.from.x,d.to.y-d.from.y)),l=(r==null?void 0:r.from)===o?Xi(t,1-a(t)):o;let c=`M${s.x} ${s.y}`;if((n==null?void 0:n.to)===s){const d=Xi(n,1-a(n)),f=Xi(t,a(t));c=`M${d.x} ${d.y} Q${s.x} ${s.y} ${f.x} ${f.y}`}else if(n){const{x:d,y:f}=n.to,m=s.x-d,_=s.y-f,x=Math.hypot(m,_)/2,p=d-n.from.x,g=f-n.from.y,E=p*(o.x-s.x)+g*(o.y-s.y)<0,b=p*_-g*m>0?1:0,T=E&&x>0&&x<=2*ya?`A${x} ${x} 0 0 ${b}`:"L";c=`M${d} ${f} ${T} ${s.x} ${s.y}`}const u=(n==null?void 0:n.to)===s?Xi(t,a(t)):s;return{path:`${c} L${l.x} ${l.y}`,start:u,end:l}}function lE({index:i,begin:e,finish:t},n,r){const s=[e];for(let a=Math.floor(e)+1;a<t;a++)s.push(a);s.push(t);const o=s.map(a=>`<stop offset="${(a-e)/(t-e)}" stop-color="${Hc(a)}"/>`);return`<linearGradient id="move-${i}" gradientUnits="userSpaceOnUse" x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}">${o.join("")}</linearGradient>`}function Gc(i,e){return e.some(t=>Math.abs(i.x-t.x)<i.w+t.w&&Math.abs(i.y-t.y)<i.h+t.h)}function gp(i,e){return e.some(({from:t,to:n})=>{const r=n.x-t.x,s=n.y-t.y,o=((i.x-t.x)*r+(i.y-t.y)*s)/(r*r+s*s),a=Math.max(0,Math.min(1,o));return Math.abs(i.x-t.x-a*r)<i.w+4&&Math.abs(i.y-t.y-a*s)<i.h+6})}function Kd(i,e,t,n){const r=Math.sign(i.to.x-i.from.x),s=Math.sign(i.to.y-i.from.y);for(let o=24;;o+=ya)for(const a of[.5,.4,.6,.3,.7,.2,.8])for(const l of[1,-1]){const c={...Xi(i,a),w:n,h:12};if(c.x+=l*s*(r?o:o+10),c.y-=l*r*o,!(Gc(c,t)||gp(c,e)))return{...c,t:a}}}function cE(i,e,t,n){const r=e*32,s=42;for(let o=16;;o+=32)for(const[a,l]of[[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]]){const c={x:i.x+a*(r+o),y:i.y+l*(s+o),w:r,h:s};if(!Gc(c,n)&&!gp(c,t))return c}}function uE({move:i,index:e,color:t},n,r){const s=i[0],o=s==="x"?8:21,a=s==="y"?8:21,l=`<path d="M${-o} 0 A${o} ${a} 0 0 1 ${o} 0" fill="none" stroke="${t}" stroke-width="3"/>
        <path d="M${o} 5 l-5 -9 h10 Z" fill="${t}"/>`,c=r==="Learn"?`${e} ${i.replace("'","′")}`:e;return`<g transform="translate(${n} ${r==="Practice"?0:-9})">
        <rect x="-29" y="-29" width="58" height="58" rx="12" fill="white" stroke="${t}"/>
        <path d="M-12 -7 L0 -13 12 -7 V7 L0 14 -12 7 Z M-12 -7 L0 0 12 -7 M0 0 V14" fill="#eef3fa" stroke="#52657b" stroke-width="1.6"/>
        <g transform="scale(${i.endsWith("'")?-1:1} 1)">${l}${i.endsWith("2")?`<g transform="rotate(180)">${l}</g>`:""}</g>
        ${r==="Practice"?"":`<text y="46" font-size="15" fill="${t}">${c}</text>`}
    </g>`}function hE(i,e="Learn"){var y,A;const{steps:t,groups:n,rotations:r}=sE(i),s=[],o=t.map((z,J)=>{const{path:k,start:$,end:W}=aE(t,J);return n.length===1&&s.push(lE(z,$,W)),{...z,path:k,from:$,to:W}}),a=(z,J)=>n.length>1?z.color:Hc(z.begin+(z.finish-z.begin)*J),l=[],c=[],u=[],d=((y=t[0])==null?void 0:y.from)??{x:0,y:0},f=((A=t.at(-1))==null?void 0:A.to)??d,m=[d,f].map(z=>({...z,w:12,h:12}));for(const[z,J]of r){const k=z?t[z-1].to:d,$=cE(k,J.length,t,m);m.push($),l.push(`<path d="M${k.x} ${k.y} L${$.x} ${$.y}" stroke="#8494a7" stroke-width="2"/>`),u.push(`<g transform="translate(${$.x} ${$.y})">`,...J.map((W,ie)=>uE(W,64*ie+32-$.w,e)),"</g>")}for(const z of o){const{from:J,to:k,move:$,index:W,color:ie,face:I,layer:re,wide:le}=z,he=I==="L"||I==="B",Ee="MES".includes(I),Oe=he?' stroke-dasharray="12 14"':"",Q=le?' style="filter:drop-shadow(0 0 2px rgba(23,43,67,.8))"':"",me=n.length===1?`url(#move-${W})`:ie;l.push(`<g stroke="${me}">`,e==="Learn"?`<title>${W}. ${$}</title>`:"",`<path d="${z.path}" stroke-width="2.5"${Oe}${Q}/>`,"</g>");const ae=Math.atan2(k.y-J.y,k.x-J.x)*180/Math.PI;for(const We of $.endsWith("2")?[.32,.82]:[re||Ee?.76:.64]){const{x:Pe,y:Ae}=Xi(z,We),et=a(z,We);m.push({x:Pe,y:Ae,w:11,h:11}),c.push(`<path transform="translate(${Math.round(Pe)} ${Math.round(Ae)}) rotate(${ae})" fill="${he?"white":et}" stroke="${et}" stroke-width="1.2" d="M7 0 -6 -4 -3 0 -6 4Z"/>`)}}for(const z of o){const{layer:J,face:k,move:$}=z;if(!J&&!"MES".includes(k))continue;const W=Math.max(13,J.length*5+6),ie=$.endsWith("2")?[.56,.5,.17,.65]:[.36,.5,.22,.43],I=ie.map(he=>({...Xi(z,he),t:he,w:W+2,h:15})).find(he=>!Gc(he,m)),re=I??Kd(z,t,m,W+2),le=a(z,(I==null?void 0:I.t)??ie[0]);if(!I){const he=Xi(z,ie[0]);l.push(`<path d="M${he.x} ${he.y} L${re.x} ${re.y}" stroke="${le}" stroke-width="1.5"/>`)}m.push(re),u.push(`<g transform="translate(${re.x} ${re.y})" stroke="${le}" stroke-width="2.5" fill="white">`,J?`<rect x="${-W}" y="-13" width="${2*W}" height="26" rx="13"/><text y="5" stroke="none" fill="${le}" font-size="15">${J}</text>`:`<path d="M0 -12 L12 0 0 12 -12 0 Z" fill="${le}" stroke="white"/>`,"</g>")}if(e!=="Practice")for(const z of[...o].reverse()){const{move:J,index:k}=z,$=Kd(z,t,m,e==="Learn"?19+J.length*5:12),W=a(z,$.t);m.push($);const ie=e==="Learn"?`<tspan font-size="13">${k} </tspan>${J.replace("'","′")}`:k;u.push(`<text x="${$.x}" y="${$.y+6}" fill="${W}">${ie}</text>`)}const _=t.flatMap(z=>[z.from,z.to]);_.push(d);const x=_.map(z=>z.x),p=_.map(z=>z.y),g=Math.min(Math.min(...x)-90,...m.map(z=>z.x-z.w-12)),E=Math.max(Math.max(...x)+90,...m.map(z=>z.x+z.w+12)),b=Math.min(Math.min(...p)-60,...m.map(z=>z.y-z.h-12)),T=Math.max(Math.max(...p)+80,...m.map(z=>z.y+z.h+12)),U=Math.max(720,E-g),L=[];if(e==="Learn"){let z="",J=0;for(const k of n)for(const[$,W]of k.entries()){const ie=W.replace(/<[^>]+>/g,"").length+1;z&&J+ie>56&&(L.push(z),z="",J=0),z+=(z?$?" ":"　":"")+W,J+=ie}L.push(z)}const M=L.length?100+(L.length-1)*32:0,F=T-b+M,B=U/2;return[`<svg xmlns="http://www.w3.org/2000/svg" width="${U}" height="${F}" viewBox="0 0 ${U} ${F}">`,`<title>${e==="Learn"?`${i.name} · ${i.algorithm}`:"Mnemonic"}</title>`,s.length?`<defs>${s.join("")}</defs>`:"",'<rect width="100%" height="100%" fill="white"/>','<g font-family="Segoe UI, sans-serif" font-size="18" font-weight="600" text-anchor="middle" fill="#172b43">',e==="Learn"?`<text x="${B}" y="42" font-size="26">${i.name.replace(".","-")}</text>`:"",...L.map((z,J)=>`<text x="${B}" y="${80+J*32}" font-size="21">${z}</text>`),`<g transform="translate(${B-(g+E)/2} ${M-b})">`,'<g fill="none" stroke-linecap="round" stroke-linejoin="round">',...l,"</g>",...c,...u,`<circle cx="${d.x}" cy="${d.y}" r="3" fill="${gs[0]}"/>`,`<circle cx="${f.x}" cy="${f.y}" r="5" fill="none" stroke="${gs[mc]}" stroke-width="1.5"/>`,`</g></g></svg>
`].join(`
`)}function dE(i){const e=eo(i),t=[0,0,0,0,0,0,0,0,0],n=[0,0,0,0,0,0,0,0,0];for(const s of e.permutations)for(const o of s){const[a,l,c]=o.p2;l===2&&(t[a+c*3]=o.nT[0]===0?0:1,n[a+c*3]=o.nT[2]===0?0:1)}return[t[6],t[3],t[0],n[0],n[1],n[2],t[2],t[5],t[8],n[8],n[7],n[6]].join("")}function fE(i){const t=eo(Zl(i)).getAllFacesColors(),n=[1,1,1,1,1,1,1,1,1];for(const _ of t.U)n[_.b*3+_.a]=0;const r=40,s=2,o=20,a=30,l=6,c=3*r+4*s+2*o+2*a;let u=`<svg width="${c}" height="${c}" xmlns="http://www.w3.org/2000/svg">
`;for(let _=0;_<3;_++)for(let x=0;x<3;x++){const p=o+a+x*(r+s),g=o+a+_*(r+s),b=n[_*3+x]===1?"#333333":"#ffffff";u+=`  <rect x="${p}" y="${g}" width="${r}" height="${r}" fill="${b}" stroke="#000000" stroke-width="${s}"/>
`}const d=(_,x,p)=>{const g=o+a+x*(r+s),E=o+a+_*(r+s),b=g+r/2,T=E+r/2;let U,L,M,F;switch(p){case"top":U=b-a/2,L=E-l,M=b+a/2,F=E-l;break;case"right":U=g+r+l,L=T-a/2,M=g+r+l,F=T+a/2;break;case"bottom":U=b-a/2,L=E+r+l,M=b+a/2,F=E+r+l;break;case"left":U=g-l,L=T-a/2,M=g-l,F=T+a/2;break}u+=`  <line x1="${U}" y1="${L}" x2="${M}" y2="${F}" stroke="#000000" stroke-width="${s*1.5}"/>
`},m=dE(Zl(i)).split("").map(_=>_==="1");return m[0]&&d(2,0,"left"),m[1]&&d(1,0,"left"),m[2]&&d(0,0,"left"),m[3]&&d(0,0,"top"),m[4]&&d(0,1,"top"),m[5]&&d(0,2,"top"),m[6]&&d(0,2,"right"),m[7]&&d(1,2,"right"),m[8]&&d(2,2,"right"),m[9]&&d(2,2,"bottom"),m[10]&&d(2,1,"bottom"),m[11]&&d(2,0,"bottom"),u+="</svg>",u}class Jd{constructor(e,t,n,r,s){Xe(this,"stops",[]);this.id=e,this.x0=t,this.y0=n,this.x1=r,this.y1=s}addColorStop(e,t){if(e<0||e>1)throw new DOMException("The offset provided is out of range.","IndexSizeError");this.stops.push({offset:e,color:t})}}class pE{constructor(){Xe(this,"fillStyle","#000");Xe(this,"strokeStyle","#000");Xe(this,"lineCap","butt");Xe(this,"lineJoin","miter");Xe(this,"lineWidth",1);Xe(this,"shadowColor","rgba(0, 0, 0, 0)");Xe(this,"shadowBlur",0);Xe(this,"path",[]);Xe(this,"elements",[]);Xe(this,"gradients",[]);Xe(this,"stateStack",[]);Xe(this,"nextGradientId",0)}save(){this.stateStack.push({fillStyle:this.fillStyle,strokeStyle:this.strokeStyle,lineCap:this.lineCap,lineJoin:this.lineJoin,lineWidth:this.lineWidth,shadowColor:this.shadowColor,shadowBlur:this.shadowBlur})}restore(){const e=this.stateStack.pop();e&&Object.assign(this,e)}clearRect(e,t,n,r){this.elements=[],this.gradients=[],this.path=[],this.nextGradientId=0}fillRect(e,t,n,r){const s=this.paintValue(this.fillStyle),o=`M${this.format(e)} ${this.format(t)} H${this.format(e+n)} V${this.format(t+r)} H${this.format(e)} Z`;this.elements.push(`<path d="${o}" fill="${s}" stroke="none"/>`)}beginPath(){this.path=[]}moveTo(e,t){this.path.push(`M${this.format(e)} ${this.format(t)}`)}lineTo(e,t){this.path.push(`L${this.format(e)} ${this.format(t)}`)}closePath(){this.path.push("Z")}fill(){this.addPath(this.paintValue(this.fillStyle),"none")}stroke(){this.addPath("none",this.paintValue(this.strokeStyle))}arc(e,t,n,r,s,o=!1){const a=this.pointOnCircle(e,t,n,r),l=this.pointOnCircle(e,t,n,s);this.path.length===0?this.moveTo(...a):this.lineTo(...a);let c=s-r;o?c>0&&(c-=Math.PI*2):c<0&&(c+=Math.PI*2);const u=Math.abs(c)>Math.PI?1:0,d=o?0:1;this.path.push(`A${this.format(n)} ${this.format(n)} 0 ${u} ${d} ${this.format(l[0])} ${this.format(l[1])}`)}createLinearGradient(e,t,n,r){const s=new Jd(`gradient-${this.nextGradientId++}`,e,t,n,r);return this.gradients.push(s),s}toSVG(e,t){const n=this.gradients.map(s=>{const o=s.stops.map(a=>this.serializeStop(a)).join("");return`<linearGradient id="${s.id}" gradientUnits="userSpaceOnUse" x1="${this.format(s.x0)}" y1="${this.format(s.y0)}" x2="${this.format(s.x1)}" y2="${this.format(s.y1)}">${o}</linearGradient>`}).join(""),r=n?`<defs>${n}</defs>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">${r}${this.elements.join("")}</svg>
`}addPath(e,t){this.path.length!==0&&this.elements.push(`<path d="${this.path.join(" ")}" fill="${e}" stroke="${t}" stroke-width="${this.format(this.lineWidth)}" stroke-linecap="${this.lineCap}" stroke-linejoin="${this.lineJoin}"/>`)}paintValue(e){if(typeof e=="string")return e;if(e instanceof Jd)return`url(#${e.id})`;throw new TypeError("SVG Canvas does not support CanvasPattern paints")}pointOnCircle(e,t,n,r){return[e+n*Math.cos(r),t+n*Math.sin(r)]}format(e){return Number(e.toFixed(3)).toString()}serializeStop({offset:e,color:t}){const n=t.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);return n?`<stop offset="${e}" stop-color="rgb(${n[1]} ${n[2]} ${n[3]})" stop-opacity="${n[4]}"/>`:`<stop offset="${e}" stop-color="${t}"/>`}}const mE="cube-diagram-v9:";function _p(i){return i.tags.find(e=>e==="OLL"||e==="PLL")}function gE(i){return{...i,preview:_p(i),mnemonic:i.algorithm}}class _E{constructor(e){Xe(this,"memory",new Map);this.storage=e}get(e,t,n=3,r=[],s="Learn"){var _,x;const o=t==="preview"?_p(e):void 0;if(t==="preview"&&!o)return"";o&&(n=3);const a=((_=e.validateParam)==null?void 0:_.call(e,n,r))??{n,param:r},l=Mc(e.algorithm,a.param.map(String),a.n),c=pf(l.resolvedAlgorithm,a.n,t==="mnemonic"),u=mE+JSON.stringify([t,e.name,a.n,c,s]),d=this.memory.get(u)??this.read(u);if(d!==void 0)return this.memory.set(u,d),d;let f;if(t==="mnemonic")f=tE(c,s);else if(o==="OLL")f=fE(c);else{const p=new pE;h_(p,600,600,eo(c,a.n)),f=p.toSVG(600,600)}const m=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(f)}`;this.memory.set(u,m);try{(x=this.storage)==null||x.setItem(u,m)}catch(p){this.disableStorage(p)}return m}read(e){var t;try{return((t=this.storage)==null?void 0:t.getItem(e))??void 0}catch(n){this.disableStorage(n)}}disableStorage(e){console.warn("Diagram storage unavailable; keeping diagrams in memory.",e),this.storage=void 0}}function Qd(i){return typeof i=="function"?`[Function ${i.name||"anonymous"}]`:i instanceof Promise?"[Promise]":i instanceof Error?{name:i.name,message:i.message,stack:i.stack}:i}function vE(){const i={schemaVersion:1,createdAt:Date.now(),modules:{},dependencies:{},dom:{},storage:{},diagnostics:{warnings:[],errors:[]},counters:{dom:0},snapshot:()=>({schemaVersion:i.schemaVersion,createdAt:i.createdAt,modules:Object.fromEntries(Object.entries(i.modules).map(([e,t])=>[e,{...t,values:Object.fromEntries(Object.entries(t.values).map(([n,r])=>[n,Qd(r)]))}])),dependencies:{...i.dependencies},dom:Object.fromEntries(Object.entries(i.dom).map(([e,t])=>[e,{id:t.id,owner:t.owner,kind:t.kind,selector:t.selector,createdAt:t.createdAt,connected:t.connected,content:t.element instanceof HTMLStyleElement?t.element.textContent:void 0,href:t.element instanceof HTMLLinkElement?t.element.href:void 0}])),storage:Object.fromEntries(Object.entries(i.storage).map(([e,t])=>[e,{key:t.key,owner:t.owner,registeredAt:t.registeredAt,updatedAt:t.updatedAt,reads:t.reads,writes:t.writes,value:t.value}])),diagnostics:{warnings:[...i.diagnostics.warnings],errors:i.diagnostics.errors.map(Qd)}})};return i}const ef=vE();function Qi(){if(typeof window>"u")return ef;const i=window;return i.timepp_uu_state||Object.defineProperty(i,"timepp_uu_state",{value:ef,writable:!1,configurable:!0,enumerable:!1}),i.timepp_uu_state}function Nn(i,e="ready"){const t=Qi().modules;return t[i]||(t[i]={status:e,initializedAt:Date.now(),values:{}})}function Ss(i,e,t){const n=Nn(i);Object.defineProperty(n.values,e,{get:t,enumerable:!0,configurable:!0})}function en(i,e,t){Qi().dependencies[i]={status:e,updatedAt:Date.now(),...t===void 0?{}:{error:t}}}function si(i,e,t,n,r){const s=Qi(),o=r||`${e}:${t}:${++s.counters.dom}`,a=new WeakRef(i);return s.dom[o]={id:o,owner:e,kind:t,selector:n,createdAt:Date.now(),reference:a,get element(){return a.deref()},get connected(){var l;return((l=a.deref())==null?void 0:l.isConnected)??!1}},o}function ba(i){delete Qi().dom[i]}function vp(i,e){const t=Qi().storage;if(!t[i]){const n=Date.now();t[i]={key:i,owner:e,registeredAt:n,updatedAt:n,reads:0,writes:0,get value(){return typeof localStorage>"u"?null:localStorage.getItem(i)}}}return t[i]}function xp(i,e){const t=vp(i,e);return t.reads++,t.updatedAt=Date.now(),localStorage.getItem(i)}function yp(i,e,t){const n=vp(i,t);n.writes++,n.updatedAt=Date.now(),localStorage.setItem(i,e)}Qi();Nn("uu-runtime-state");function bp(i,e){const t="...",n=" more chars...";let r=i-e+t.length+n.length+1;for(let s=1;s<=10&&(r=i-e+t.length+n.length+s,`${r}`.length!==s);s++);return{foldedLength:r,unfoldedLength:i-r,foldIndicator:`${t}${r}${n}`}}function xE(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Sp(i,e,t,n,r){if(typeof i!="object"||i===null)return t(n,i,"leaf");if(r.includes(i))return t(n,i,"loop");{{const o=t(n,i,"object");if(o===0||o===-1)return o}if(e>=0&&n.length>=e)return;const s=[...r,i];for(const o in i){const a=Sp(i[o],e,t,[...n,o],s);if(a===-1)return a}}}function yE(i,e,t){Sp(i,e,t,[],[])}function bE(i,e,t=!0){let n=null;return yE(i,-1,(r,s,o)=>{if(o==="leaf"&&s!==null&&s!==void 0){if(typeof s=="number"){if(`${s}`===e)return n=r,-1}else if(t?`${s}`.includes(e):`${s}`.toLowerCase().includes(e.toLowerCase()))return n=r,-1}}),n}function br(i,e,t=!1,n=1/0,r=1/0){if(n===1/0&&r===1/0&&t===!1)try{return JSON.stringify(i,null,e)}catch{}return Mp(i,e,n,r,t).str}function Mp(i,e,t=1/0,n=1/0,r=!0,s){const o=SE();return{str:gc(i,[],[],0,typeof e=="number"?" ".repeat(e):e,r,t,n,o,s),...o}}function SE(){return{circularRefs:0,trimmedStrings:0,trimmedArrays:0}}function gc(i,e,t,n,r,s,o,a,l,c){let u=!1,d="";if(i===null)d="null";else if(typeof i=="number"||typeof i=="boolean")d=String(i);else if(typeof i=="string"){let f=i;if(i.length>o){const m=bp(i.length,o);f=i.slice(0,m.unfoldedLength)+m.foldIndicator,u=!0,l.trimmedStrings++}d=JSON.stringify(f)}else{const f=e.indexOf(i);if(f!==-1)l.circularRefs++,d=`"<<circular ref to ${f===0?"the root object":"parent level "+f}>>"`;else{const m=[...e,i],_=(r??"").repeat(e.length),x=_+(r??"");if(Array.isArray(i)){let p=i;i.length>a&&(u=!0,l.trimmedArrays++,p=i.slice(0,a-1),p.push(`…${i.length-a+1} more items…`));const g=["["];let E=n+1;for(let b=0;b<p.length;b++){g.push(`
`+x),E+=1+x.length;const T=gc(p[b],m,[...t,`${b}`],E,r,s,o,a,l,c);g.push(T),E+=T.length,b<p.length-1&&(g.push(","),E+=1)}p.length>0&&(g.push(`
`+_),E+=1+_.length),g.push("]"),d=g.join("")}else if(typeof i=="object"){const p=["{"];let g=n+1;for(const[E,b]of Object.entries(i)){p.push(`
`+x),g+=1+x.length;const T=JSON.stringify(E);p.push(T+": "),g+=T.length+2;const U=gc(b,m,[...t,E],g,r,s,o,a,l,c);p.push(U),g+=U.length,p.push(","),g+=1}p.length>1&&(p[p.length-1]=`
`+_,g+=_.length),p.push("}"),d=p.join("")}else d=JSON.stringify(`${i}`)}}return c&&c(t,i,n,n+d.length,u),d}function ME(i){let e=0;const t=[];for(;e<i.length;){const n=EE(i.slice(e));if(n)t.push(n.obj),e+=n.endPos;else break}return t}function EE(i){i=i.trim();const e=[];let t=-1,n=!1,r=!1;for(let s=0;s<i.length;s++){const o=i[s];if(t===-1&&(o==="{"||o==="[")){t=s,e.push(o);continue}if(t!==-1){if(n){r?r=!1:o==="\\"?r=!0:o==='"'&&(n=!1);continue}else if(o==='"'){n=!0;continue}if(o==="{"||o==="[")e.push(o);else if((o==="}"||o==="]")&&e.length>0){const a=e[e.length-1];if(o==="}"&&a==="{"||o==="]"&&a==="["){if(e.pop(),e.length===0)try{return{obj:JSON.parse(i.substring(t,s+1)),startPos:t,endPos:s+1}}catch{return null}}else return null}}}return null}function ra(i){if(i===null||typeof i!="object")return!1;const e=Object.getPrototypeOf(i);return e===Object.prototype||e===null}function _c(i,e){const t=e===""||/[.[\]]/.test(e)?`[${JSON.stringify(e)}]`:e;return!i||t.startsWith("[")?i+t:`${i}.${t}`}function Sa(i,e=!1){const t=new Set,n=new Set;function r(s,o){if(ra(s)&&Object.keys(s).length>0){if(n.has(s))throw new TypeError(`Cannot flatten circular object at ${o}`);n.add(s);for(const a in s)r(s[a],_c(o,a));n.delete(s)}else t.add(o)}for(const s of i){e&&n.add(s);for(const o in s)e?r(Reflect.get(s,o),_c("",o)):t.add(o);n.delete(s)}return[...t]}function Vc(i,e,t=!1){if(!t)return Reflect.get(i,e);const n=/\["(?:\\.|[^"\\])*"\]|[^.[\]]+/y,r=[];let s=0;for(;s<e.length;){if(s>0&&e[s]!=="["){if(e[s]!==".")throw new TypeError(`Invalid property path: ${e}`);if(s++,e[s]==="[")throw new TypeError(`Invalid property path: ${e}`)}n.lastIndex=s;const a=n.exec(e);if(!a)throw new TypeError(`Invalid property path: ${e}`);r.push(a[0].startsWith("[")?JSON.parse(a[0].slice(1,-1)):a[0]),s=n.lastIndex}if(r.length===0)throw new TypeError(`Invalid property path: ${e}`);let o=i;for(const a of r){if(o==null)return;o=Reflect.get(Object(o),a)}return o}function wE(i,e,t){function n(){if(!i)return;const l=xp(i,"tu.createObservableState");return l?JSON.parse(l):{}}function r(l){i&&yp(i,JSON.stringify(l),"tu.createObservableState")}const s=[t],o={...e,...n()},a=new Proxy(o,{set(l,c,u){return c==="addObserver"?!1:(typeof c=="string"&&c in l?l[c]!==u&&(l[c]=u,s.forEach(d=>d(a))):(l[c]=u,s.forEach(d=>d(a))),r(a),!0)},get(l,c){return c==="addObserver"?u=>{s.push(u),u(a)}:l[c]}});return s.forEach(l=>l(a)),a}function TE(i){for(let e=i.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}}function AE(i,e=!1){const t={};function n(a,l){return a[l]||(a[l]={}),a[l]}function r(a,l){const c=typeof l=="object"?JSON.stringify(l):l;a[c]=(a[c]||0)+1}for(const a of i)for(const l of Sa([a],e)){const c=Vc(a,l,e);let u=n(t,l);if(Array.isArray(c)){const d=c;for(const f of d)r(u,f)}else r(u,c)}const s=[];for(const a in t){const l=t[a],c=[];for(const u in l)c.push({value:u,count:l[u]});c.sort((u,d)=>d.count-u.count),s.push({propName:a,uniqueValues:c})}const o=s;return o.sort((a,l)=>a.uniqueValues.length-l.uniqueValues.length),o}function RE(i,e){const t=Object.groupBy(i,e);return Object.entries(t).sort((n,r)=>r[1].length-n[1].length)}function CE(i){const e=Symbol("missing"),t=new Set,n=i.map(({obj:s})=>{const o=new Map,a=new Set;function l(c,u,d=!1){if(ra(c)){if(a.has(c))throw new TypeError(`Cannot compare circular object at ${u}`);const f=Object.entries(c);if(d||f.length>0){a.add(c);for(const[m,_]of f)l(_,_c(u,m));a.delete(c);return}}t.add(u),o.set(u,c)}return l(s,"",!0),o});function r(s,o,a=new Map){if(Object.is(s,o))return!0;if(s===null||o===null||typeof s!="object"||typeof o!="object"||Array.isArray(s)!==Array.isArray(o)||!Array.isArray(s)&&!(ra(s)&&ra(o)))return!1;if(a.has(s))return a.get(s)===o;if(Array.isArray(s)&&Array.isArray(o)&&s.length!==o.length)return!1;const l=Object.entries(s),c=new Map(Object.entries(o));if(l.length!==c.size)return!1;a.set(s,o);const u=l.every(([d,f])=>c.has(d)&&r(f,c.get(d),a));return a.delete(s),u}return[...t].map(s=>{const o=[],a=i.map(({name:l},c)=>{const u=n[c],d=u.has(s)?u.get(s):e;let f=o.findIndex(m=>r(m,d));return f===-1&&(f=o.length,o.push(d)),{name:l,value:d===e?"<missing>":br(d)??String(d),valueIndex:f}});return{prop:s,allSame:o.length===1,values:a}})}const LE="modulepreload",PE=function(i,e){return new URL(i,e).href},tf={},os=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.all(t.map(l=>{if(l=PE(l,n),l in tf)return;tf[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!n)for(let m=s.length-1;m>=0;m--){const _=s[m];if(_.href===l&&(!c||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":LE,c||(f.as="script",f.crossOrigin=""),f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),c)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}return r.then(()=>e()).catch(s=>{const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s})},UE="5.3.8",DE="6.4.0";let gr;function IE(){return gr||(en("codemirror","loading"),gr=Promise.all([os(()=>import("./index2.js"),__vite__mapDeps([]),import.meta.url),os(()=>import("./index3.js").then(e=>e.i),__vite__mapDeps([0,1]),import.meta.url),os(()=>import("./index4.js").then(e=>e.g),__vite__mapDeps([2,1,0]),import.meta.url),os(()=>import("./index5.js"),__vite__mapDeps([3,2,1,0]),import.meta.url),os(()=>import("./index6.js"),__vite__mapDeps([4,0,1]),import.meta.url)]).then(([e,t,n,r,s])=>({EditorState:e.EditorState,EditorView:t.EditorView,lineNumbers:t.lineNumbers,Decoration:t.Decoration,hoverTooltip:t.hoverTooltip,keymap:t.keymap,syntaxHighlighting:n.syntaxHighlighting,defaultHighlightStyle:n.defaultHighlightStyle,json:r.json,search:s.search,searchKeymap:s.searchKeymap,openSearchPanel:s.openSearchPanel,foldGutter:n.foldGutter,foldKeymap:n.foldKeymap})),gr.then(()=>en("codemirror","ready"),e=>en("codemirror","error",e)),gr.catch(()=>{gr=void 0})),gr}let OE,_r;function NE(){return _r||(en("chart.js","loading"),_r=os(()=>import("./auto.js"),__vite__mapDeps([]),import.meta.url),_r.then(()=>en("chart.js","ready"),i=>en("chart.js","error",i)),_r.catch(()=>{_r=void 0})),_r}function FE(i=`https://cdnjs.cloudflare.com/ajax/libs/font-awesome/${DE}/css/all.min.css`){const e=new URL(i,document.baseURI).href,t=[...document.querySelectorAll('link[rel="stylesheet"]')].find(s=>s.href===e);if(t)return t;const n=document.querySelector('link[data-uu-dependency="font-awesome"]');if(n)return n.href=e,n;const r=document.createElement("link");return r.rel="stylesheet",r.href=e,r.dataset.uuDependency="font-awesome",document.head.appendChild(r),r}function BE(i=`https://cdn.jsdelivr.net/npm/bootstrap@${UE}/dist/css/bootstrap.min.css`){const e=new URL(i,document.baseURI).href,t=[...document.querySelectorAll('link[rel="stylesheet"]')].find(s=>s.href===e);if(t)return t;const n=document.querySelector('link[data-uu-dependency="bootstrap"]');if(n)return n.href=e,n;const r=document.createElement("link");return r.rel="stylesheet",r.href=e,r.dataset.uuDependency="bootstrap",document.head.appendChild(r),r}Nn("uu-dependencies");Ss("uu-dependencies","codeMirrorModulesPromise",()=>gr);Ss("uu-dependencies","markdownItModulePromise",()=>OE);Ss("uu-dependencies","chartJsModulePromise",()=>_r);en("codemirror","idle");en("markdown-it","idle");en("chart.js","idle");let Ep=!0,vr,nf="";function wp(i){return vr=i,nf===i.href?i:(nf=i.href,si(i,"uu-bootstrap","stylesheet",'link[rel="stylesheet"]',"bootstrap-stylesheet"),i.sheet?(en("bootstrap","ready"),i):(en("bootstrap","loading"),i.addEventListener("load",()=>en("bootstrap","ready"),{once:!0}),i.addEventListener("error",()=>en("bootstrap","error",new Error(`Failed to load Bootstrap stylesheet: ${i.href}`)),{once:!0}),i))}function kE(){return document.querySelector('link[data-uu-dependency="bootstrap"]')||[...document.querySelectorAll('link[rel="stylesheet"]')].find(i=>/(?:^|[/@])bootstrap(?:[.@/-]|$).*\.css(?:$|[?#])/i.test(i.href))}function rf(){return typeof getComputedStyle=="function"&&getComputedStyle(document.documentElement).getPropertyValue("--bs-blue").trim()!==""}function zE(i){if(typeof document>"u")throw new Error("Bootstrap can only be enabled in a browser environment");return Ep=!0,wp(BE(i))}function HE(){if(typeof document>"u"||!Ep)return;if(vr!=null&&vr.isConnected)return vr;if(vr===null&&rf())return;const i=kE();if(i)return wp(i);if(rf()){vr=null,en("bootstrap","ready");return}return zE()}Nn("uu-bootstrap");Qi().dependencies.bootstrap||en("bootstrap","idle");function GE(i){en("font-awesome","loading");try{const e=FE(i);return si(e,"uu-fontawesome","stylesheet",'link[data-uu-dependency="font-awesome"]',"font-awesome-stylesheet"),en("font-awesome","ready"),e}catch(e){throw en("font-awesome","error",e),e}}function VE(){if(typeof document>"u")return;const i=document.querySelector('link[data-uu-dependency="font-awesome"]')||[...document.querySelectorAll('link[rel="stylesheet"]')].find(e=>/font-?awesome/i.test(e.href));return i?(si(i,"uu-fontawesome","stylesheet",'link[rel="stylesheet"]',"font-awesome-stylesheet"),en("font-awesome","ready"),i):GE()}Nn("uu-fontawesome");Qi().dependencies["font-awesome"]||en("font-awesome","idle");function Vn(...i){return VE(),j(null,"i",["uu-icon","fa",...i])}function j(i,e,t=[],n,r={},s={}){HE();const o=document.createElement(e);t.length>0&&o.classList.add(...t.filter(a=>a)),i&&i.appendChild(o),n&&(typeof n=="string"?o.textContent=n:o.appendChild(n));for(const[a,l]of Object.entries(r))l!==void 0&&(o.style[a]=l);for(const[a,l]of Object.entries(s))o[a]=l;return o}function WE(i){return j(null,"div",["uu-header"],"",{width:"100%",minHeight:"6rem",flexShrink:"0",boxSizing:"border-box",padding:"0.75rem",backgroundColor:i})}function Tp(i,e=[],t,n=()=>{}){const r=j(i,"button",["uu-btn",...e],t);return r.onclick=n,r}function $E(i,e=100,t=90){return`hsl(${xE(i)%360}, ${e}%, ${t}%)`}function Wl(i,e,t){i.classList.toggle(e,t)}function wr(i,e){i.style.display=e?"":"none"}function zi(i,e){e||i.remove()}function XE(i,e,t){const n=j(null,"div",["uu-toggle","btn-group"]),r=[],s=o=>r.forEach((a,l)=>{Wl(a,"btn-primary",l===o),Wl(a,"btn-secondary",l!==o),Wl(a,"uu-is-active",l===o)});for(const o of i){const a=Tp(n,["uu-toggle-item","btn"],"",()=>{const l=i.indexOf(o);s(l),t(l)});a.append(typeof o=="string"?j(null,"span",["uu-toggle-label"],o):o),r.push(a)}return s(e),n}function jE(){const i="uu-common-styles",e=document.getElementById(i);if(e){si(e,"uu-dialog","style",`#${i}`,"dialog-styles");return}const t=j(document.head,"style",[],"",{},{id:i});t.textContent=`
        dialog::backdrop {
            background: rgba(0,0,0,0.25);
            backdrop-filter: blur(8px) brightness(0.9);
            -webkit-backdrop-filter: blur(8px) brightness(0.9);
        }
    `,si(t,"uu-dialog","style",`#${i}`,"dialog-styles")}function wn(i,e=void 0,t={},n){var p,g;jE();const r=j(document.body,"dialog",["uu-dialog",...t.classes||[]],"",{padding:"0",display:"flex",flexDirection:"column",resize:"both",...t.style||{}}),s=si(r,"uu-dialog","dialog"),o=j(r,"div",["uu-dialog-header","d-flex","justify-content-between","align-items-center","p-2","border-bottom","mb-2"]);o.style.backgroundColor="#005cf030",j(o,"h4",["uu-dialog-title","m-0","ms-2"],i);const a=j(o,"button",["uu-btn","uu-dialog-close","btn","btn-close"]);let l;const c=new Promise(E=>l=E),u=E=>{r.close(),r.remove(),ba(s),l(E)};r.addEventListener("cancel",()=>u()),(t.softDismissable??!0)&&r.addEventListener("mousedown",E=>{if(E.target!==r)return;const b=r.getBoundingClientRect();(E.clientX<b.left||E.clientX>b.right||E.clientY<b.top||E.clientY>b.bottom)&&u()}),a.onclick=()=>u();const d=((p=t.style)==null?void 0:p.height)==="auto"||((g=t.style)==null?void 0:g.height)==="fit-content"?"0 1 auto":"1",f=j(r,"div",["uu-dialog-main"],"",{display:"flex",flexDirection:"column",flex:d,minHeight:"0"}),m=j(f,"div",["uu-dialog-content"],"",{flex:d,minHeight:"0",overflow:"auto",padding:"0 10px",outline:"none"},{tabIndex:-1});typeof e=="string"?m.textContent=e:e&&m.appendChild(e);const _=j(f,"div",["uu-dialog-footer","mt-2","mb-2"]);d==="0 1 auto"&&(o.style.flexShrink=_.style.flexShrink="0");const x={};if(t.actions){j(_,"hr",["uu-dialog-separator"]);const E=j(_,"div",["uu-dialog-actions","d-flex","justify-content-center","gap-2"],"",{flexShrink:"0"});if(Array.isArray(t.actions))for(const b of t.actions){const T=j(E,"button",["uu-btn","uu-dialog-action","btn","btn-outline-secondary"],b);T.onclick=()=>u(b),x[b]=T}else for(const[b,T]of Object.entries(t.actions)){const U=j(E,"button",["uu-btn","uu-dialog-action","btn","btn-outline-secondary"],b);U.onclick=async()=>{await T()&&u(b)},x[b]=U}}n==null||n({dialog:r,header:o,closeButton:a,contentArea:m,footer:_,buttons:x},u),r.showModal();try{m.focus({preventScroll:!0})}catch{m.focus()}return c}Nn("uu-dialog");async function Wc(i,e="Please wait..."){const t=j(document.body,"dialog",["uu-progress","uu-is-loading"]),n=si(t,"uu-progress","progress-dialog"),r=j(t,"div",["uu-progress-content"],"",{textAlign:"center"});j(r,"h4",["uu-progress-title","m-2","text-center"],e);const s=j(r,"div",["uu-progress-spinner","spinner-border","text-primary"]);t.showModal();try{const o=await i();return t.close(),t.remove(),ba(n),o}catch(o){t.classList.remove("uu-is-loading"),t.classList.add("uu-has-error"),s.remove(),j(r,"div",["uu-progress-error","text-danger","mt-2"],"Error occurred:"),j(r,"hr");const a=o instanceof Error?o.stack||o.message:typeof o=="string"?o:JSON.stringify(o,null,2);j(r,"pre",["uu-progress-message","text-start","overflow-auto"],a),j(r,"hr");const l=j(r,"div",["uu-progress-actions","text-center","mt-2"]);throw Tp(l,["uu-progress-close","btn","btn-primary"],"Close",()=>{t.close(),t.remove(),ba(n)}),o}}const qE=Wc;Nn("uu-progress");Nn("uu-edit");function YE(i,e){const t=i instanceof Blob?i:new Blob([typeof i=="string"?i:JSON.stringify(i,null,2)],{type:"application/json"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r)}class Ap{constructor(e,t={}){Xe(this,"cfg");Xe(this,"root");Xe(this,"items");Xe(this,"dragFromIndex");Xe(this,"itemElements");Xe(this,"dropGaps");Xe(this,"activeDropGap");Xe(this,"onDocumentDragOver");Xe(this,"onDocumentDrop");this.cfg=t,this.items=[],this.dragFromIndex=-1,this.itemElements=[],this.dropGaps=[],this.activeDropGap=null,this.onDocumentDragOver=n=>{if(this.dragFromIndex<0)return;const r=this.getInsertIndex(n);if(r===void 0){this.setDropHint(null);return}n.preventDefault(),this.setDropHint(this.dropGaps[r])},this.onDocumentDrop=n=>{if(this.dragFromIndex<0)return;const r=this.getInsertIndex(n);r!==void 0&&(n.preventDefault(),n.stopPropagation(),this.setDropHint(null),this.moveItem(r))},this.root=j(e,"div",["uu-dnd","d-flex"],"",{flex:"1",minWidth:"0",whiteSpace:"nowrap",overflow:"auto",textOverflow:"ellipsis"})}setStrings(e){this.items=[...e],this.render()}getStrings(e=[]){return e.length=0,e.push(...this.items),e}emitChange(){var e,t;(t=(e=this.cfg).onChange)==null||t.call(e,[...this.items])}setDropHint(e){this.activeDropGap&&this.activeDropGap!==e&&(this.activeDropGap.classList.remove("uu-is-drop-target"),this.activeDropGap.style.flexBasis="6px",this.activeDropGap.style.backgroundColor=""),this.activeDropGap=e,e&&(e.classList.add("uu-is-drop-target"),e.style.flexBasis="16px",e.style.backgroundColor="#0d6efd")}getInsertIndex(e){const t=this.itemElements[0],n=this.itemElements[this.itemElements.length-1];if(!t||!n)return;const r=t.getBoundingClientRect(),s=n.getBoundingClientRect();if(e.clientX<r.left)return 0;if(e.clientX>s.right)return this.items.length;for(let o=1;o<this.itemElements.length;o++){const a=this.itemElements[o-1].getBoundingClientRect(),l=this.itemElements[o].getBoundingClientRect(),c=a.left+a.width/2,u=l.left+l.width/2;if(e.clientX>=c&&e.clientX<=u)return o}}moveItem(e){const t=this.dragFromIndex;if(t<0||t>=this.items.length)return;const n=t<e?e-1:e;if(n===t)return;const r=[...this.items],[s]=r.splice(t,1);r.splice(n,0,s),this.items=r,this.render(),this.emitChange()}stopDocumentDragTracking(){document.removeEventListener("dragover",this.onDocumentDragOver,!0),document.removeEventListener("drop",this.onDocumentDrop,!0),this.setDropHint(null)}createDropGap(e){const t=j(this.root,"span",["uu-dnd-gap"],"",{alignSelf:"stretch",flex:"0 0 6px",minHeight:"1.75rem",transition:"flex-basis 0.1s"});this.dropGaps.push(t),(this.cfg.interactive??!0)&&(t.ondragover=n=>{n.preventDefault(),this.setDropHint(t)},t.ondragleave=()=>this.setDropHint(null),t.ondrop=n=>{var o;n.preventDefault(),this.setDropHint(null);const r=(o=n.dataTransfer)==null?void 0:o.getData("text/plain"),s=r?parseInt(r,10):this.dragFromIndex;Number.isNaN(s)||s<0||s>=this.items.length||(this.dragFromIndex=s,this.moveItem(e))})}render(){if(this.root.replaceChildren(),this.itemElements=[],this.dropGaps=[],this.activeDropGap=null,this.items.length===0){j(this.root,"span",["uu-dnd-empty","text-muted"],this.cfg.emptyText||"(none)");return}this.createDropGap(0);for(const[e,t]of this.items.entries()){const n=j(this.root,"span",["uu-dnd-item","px-1","rounded","d-inline-flex","align-items-center"],"",{border:"1px solid #cccccc",backgroundColor:"#f8f9fa",userSelect:"none",flexShrink:"0"});if(this.itemElements.push(n),j(n,"span",["uu-dnd-label","me-1"],this.cfg.showOrder?`${e+1}: ${t}`:t),(this.cfg.interactive??!0)&&(n.draggable=!0,n.style.cursor="pointer",n.title="Drag to reorder",n.ondragstart=r=>{var s;this.dragFromIndex=e,(s=r.dataTransfer)==null||s.setData("text/plain",`${e}`),r.dataTransfer&&(r.dataTransfer.effectAllowed="move"),n.style.opacity="0.6",n.classList.add("uu-is-dragging"),document.addEventListener("dragover",this.onDocumentDragOver,!0),document.addEventListener("drop",this.onDocumentDrop,!0)},n.ondragend=()=>{n.style.opacity="1",n.classList.remove("uu-is-dragging"),this.dragFromIndex=-1,this.stopDocumentDragTracking()}),this.cfg.removable??!0){const r=j(n,"a",["uu-dnd-remove","text-decoration-none"],"✕",{cursor:"pointer"});r.title="Remove",r.draggable=!1,r.onclick=()=>{this.items=this.items.filter((s,o)=>o!==e),this.render(),this.emitChange()}}this.createDropGap(e+1)}}}function sf(i,e){if(i.length<=e)return j(null,"span",["uu-folded-text"],i);const t=bp(i.length,e),n=Math.floor((i.length-t.foldedLength)/2),r=j(null,"div",["uu-folded-text","uu-is-folded"]),s=j(r,"span",["uu-folded-text-toggle","me-1"],">>",{color:"blue",cursor:"pointer"}),o=j(r,"span",["uu-folded-text-short"]);j(o,"span",["uu-folded-text-prefix"],i.slice(0,n));const a=j(o,"span",["uu-folded-text-indicator","text-muted","border"],t.foldIndicator,{cursor:"pointer"});j(o,"span",["uu-folded-text-suffix"],i.slice(i.length-n));const l=j(r,"span",["uu-folded-text-full"],i,{display:"none"});return s.onclick=()=>{s.textContent=s.textContent===">>"?"<<":">>",r.classList.toggle("uu-is-folded",s.textContent===">>"),r.classList.toggle("uu-is-expanded",s.textContent==="<<"),wr(o,s.textContent===">>"),wr(l,s.textContent==="<<")},a.onclick=()=>{const c=j(null,"pre",["uu-folded-text-dialog"],i,{maxWidth:"80vw",whiteSpace:"pre-wrap",wordBreak:"break-all"});wn("Full Content",c,{actions:["Close"]})},r}let ZE=null,Fs=null;Nn("uu-json");Ss("uu-json","informationExtractor",()=>ZE);Ss("uu-json","globalEntityParser",()=>Fs);async function vc(i,e,t){const n=typeof e=="string"?JSON.parse(e):e,r=JSON.stringify(n,null,2),s=t||Fs?(u,d)=>(t==null?void 0:t(u,d))||(Fs==null?void 0:Fs(u,d)):void 0;let o=80;const a=()=>JE(n,{stringFoldThreshold:o,visualizeCallback:s}),l=j(null,"div",["uu-json-result"],"",{display:"flex",flexDirection:"column",flex:"1",minWidth:"0",minHeight:"0",overflow:"hidden"});l.append(await a());const c={"Fold Less":async()=>{o+=80,l.replaceChildren(await a())},"Fold More":async()=>{o=Math.max(80,o-80),l.replaceChildren(await a())},Copy:()=>navigator.clipboard.writeText(r),Download:()=>YE(n,`${i.replace(/\s+/g,"_")}.json`)};c.Close=()=>!0,wn(i,l,{actions:c,softDismissable:!1,style:{width:"80vw",height:"80vh"}},({contentArea:u})=>{Object.assign(u.style,{display:"flex",minWidth:"0",minHeight:"0",overflow:"hidden"})})}function KE(i,e){const t=j(null,"pre",["uu-json-text"],e,{maxWidth:"80vw",whiteSpace:"pre-wrap",wordBreak:"break-all"});wn(i,t,{actions:{parseJson:()=>vc("Parsed JSON Objects",ME(e))}})}async function JE(i,e={}){const t=await Wc(IE),{EditorState:n,EditorView:r,lineNumbers:s,Decoration:o,hoverTooltip:a,syntaxHighlighting:l,defaultHighlightStyle:c,json:u,search:d,searchKeymap:f,keymap:m,foldGutter:_,foldKeymap:x}=t,p=j(null,"div",["uu-json-viewer"],"",{border:"1px solid #ddd",borderRadius:"4px",display:"flex",flex:"1",minWidth:"0",minHeight:"0",overflow:"hidden"}),g=[],E=Mp(i,2,e.stringFoldThreshold??80,1/0,!1,(M,F,B,y,A)=>{var J;const z=(J=e.visualizeCallback)==null?void 0:J.call(e,M,F);z?g.push({type:"visualizer",start:B,end:y,marker:o.mark({attributes:{style:z.anchorStyle},inclusive:!1}),render:z}):typeof F=="string"&&A&&g.push({type:"fold",start:B,end:y,marker:o.mark({attributes:{style:"text-decoration: underline dotted; cursor: help;"},inclusive:!1}),render:F})}).str,b=o.set(g.map(M=>M.marker.range(M.start,M.end))),T=a((M,F)=>{const B=g.find(y=>y.type==="visualizer"&&F>=y.start&&F<=y.end);return B?{pos:B.start,end:B.end,above:!0,create:()=>{const y=document.createElement("div");y.classList.add("uu-json-tooltip");const A=B.render.render();return A instanceof Promise?A.then(z=>y.appendChild(z)):y.appendChild(A),{dom:y}}}:null}),U=r.domEventHandlers({click:(M,F)=>{const B=F.posAtCoords({x:M.clientX,y:M.clientY}),y=g.find(A=>B!==null&&B>=A.start&&B<=A.end);return y?(typeof y.render=="string"?KE("Full Content",y.render):Promise.resolve(y.render.render()).then(A=>wn("Details",A)),!0):!1}}),L=n.create({doc:E,extensions:[s(),_(),m.of(x),l(c),u(),n.readOnly.of(!0),r.decorations.of(b),T,U,r.theme({"&":{height:"100%",minWidth:"0",minHeight:"0",maxWidth:"100%",flex:"1"},".cm-scroller":{overflow:"auto",minWidth:"0",minHeight:"0",maxWidth:"100%"},".cm-content":{whiteSpace:"pre-wrap !important",wordBreak:"break-word",overflowWrap:"anywhere",maxWidth:"100%"},".cm-line":{whiteSpace:"pre-wrap !important",wordBreak:"break-word !important",overflowWrap:"anywhere !important",maxWidth:"100%"}}),d({top:!0}),m.of(f)]});return new r({state:L,parent:p}),p}async function QE(i,e,t,n){const r=await Wc(NE,"Loading Chart.js..."),s=j(i,"div",["uu-chart"],"",{height:t,width:e,maxWidth:"100%"}),o=j(s,"canvas",["uu-chart-canvas"]),a=new r.default(o.getContext("2d"),n);return{canvas:o,chart:a}}function Rp(i){if(Array.isArray(i)){const n=RE(i.map(Rp),r=>r);return n.length>0&&n[0][1].length/i.length>=.8?n[0][0]:"general"}if(!isNaN(Number(i)))return i.includes(".")?"float":"integer";const e=i.toLowerCase();return e==="true"||e==="false"?"boolean":["red","green","blue","yellow","black","white","gray","grey","orange","purple","pink","brown","cyan","magenta","lime","teal","navy","maroon","olive","silver","gold"].includes(e)?"colorName":isNaN(new Date(i).getTime())?"general":"date"}function ew(i){var t;const e=`${i}`.match(/(?:\.(\d+))?(?:e-(\d+))?$/i);return(((t=e==null?void 0:e[1])==null?void 0:t.length)||0)+Number((e==null?void 0:e[2])||0)}function tw(i,e){if(!Number.isFinite(e)||e<=0)return i.map(s=>({...s,_sortValue:Number(s.value)}));const t=ew(e),n=s=>Math.round((s+Number.EPSILON)*10**t)/10**t,r=new Map;for(const s of i){const o=Number(s.value);if(!Number.isFinite(o))continue;const a=n(Math.floor(o/e)*e);r.set(a,(r.get(a)||0)+s.count)}return[...r].map(([s,o])=>({value:e===1?`${s}`:`${s} ~ ${n(s+e)}`,count:o,_sortValue:s}))}function nw(i,e){const t=new Date(i);return t.setSeconds(0,0),e==="minute"||(t.setMinutes(0),e==="hour")||(t.setHours(0),e==="day")||(t.setDate(1),e==="month")||t.setMonth(0),t}function iw(i,e){const t=new Date(i),n=t.getFullYear(),r=`${t.getMonth()+1}`.padStart(2,"0"),s=`${t.getDate()}`.padStart(2,"0"),o=`${t.getHours()}`.padStart(2,"0"),a=`${t.getMinutes()}`.padStart(2,"0");return e==="year"?`${n}`:e==="month"?`${n}-${r}`:e==="day"?`${n}-${r}-${s}`:e==="hour"?`${n}-${r}-${s} ${o}:00`:`${n}-${r}-${s} ${o}:${a}`}function rw(i,e){if(e==="original")return i.map(n=>({...n,_sortValue:new Date(n.value).getTime()}));const t=new Map;for(const n of i){const r=new Date(n.value).getTime();if(!Number.isFinite(r))continue;const s=nw(new Date(r),e).getTime();t.set(s,(t.get(s)||0)+n.count)}return[...t].map(([n,r])=>({value:iw(n,e),count:r,_sortValue:n}))}async function sw(i,e){const t=j(null,"div",["uu-di"]),n=j(t,"div",["uu-di-controls","d-flex","flex-wrap","gap-2","align-items-end","mb-2"]),r=j(t,"div",["uu-di-chart","border","border-light-subtle","rounded","p-2"]),s=j(r,"div",["uu-di-header","d-flex","justify-content-between","align-items-center","mb-2"]),o=j(s,"h6",["uu-di-title","m-0"],"Data insights"),a=j(s,"small",["uu-di-subtitle","text-muted"]),l=j(r,"div",["uu-di-body"]);if(i.length===0)return j(l,"div",["uu-di-empty","uu-is-empty","text-muted"],"No data insights available."),t;const c=(L,M)=>{const F=j(n,"div",["uu-di-control"]);j(F,"label",["uu-di-label","form-label","mb-1"],L);const B=j(F,"select",["uu-di-input","form-select"]);for(const[y,A]of M)j(B,"option",["uu-di-option"],y,{},{value:A});return B},u=c("Property",i.map(L=>L.propName).sort().map(L=>[L,L])),d=c("Chart type",[["Bar chart","bar"],["Line chart","line"],["Pie chart","pie"],["Doughnut chart","doughnut"],["Polar area chart","polarArea"],["Text Summary","text"]]),f=c("Sort by",[["Count (desc)","count"],["Value (asc)","value"]]),m=j(n,"div",["uu-di-control"]),_=j(m,"label",["uu-di-label","form-label","mb-1"],"Bin size"),x=j(m,"input",["uu-di-input","form-control"],"",{},{type:"number",step:"any",value:0}),p=j(m,"select",["uu-di-input","form-select"],"",{display:"none"});for(const[L,M]of[["Original","original"],["Minute","minute"],["Hour","hour"],["Day","day"],["Month","month"],["Year","year"]])j(p,"option",["uu-di-option"],L,{},{value:M});const g=(L,M)=>{const F=j(n,"div",["uu-di-control"]);j(F,"label",["uu-di-label","form-label","mb-1"],L);const B=j(F,"input",["uu-di-input","form-control"],"",{},{type:"number",min:0,step:1,value:""});return B.placeholder=M,B},E=g("Hide count >","No limit"),b=g("Hide count <","No limit");let T=null;async function U(){var k;const L=i.find($=>$.propName===u.value)||i[0],M=Rp(L.uniqueValues.map($=>$.value||"")),F=M==="colorName"?$=>$:$=>$E($,100,40);_.textContent=M==="date"?"Date bin size":"Bin size",wr(p,M==="date"),wr(x,M==="integer"||M==="float");let B=[...L.uniqueValues];M==="date"?B=rw(B,p.value||"day"):(M==="integer"||M==="float")&&(B=tw(B,Number(x.value)));const y=B.length,A=Number(b.value),z=Number(E.value);if(b.value.trim()&&Number.isFinite(A)&&A>=0&&(B=B.filter($=>$.count>=A)),E.value.trim()&&Number.isFinite(z)&&z>=0&&(B=B.filter($=>$.count<=z)),f.value==="value"?B.sort(M==="integer"||M==="float"||M==="date"?($,W)=>($._sortValue||0)-(W._sortValue||0):($,W)=>$.value.localeCompare(W.value)):B.sort(($,W)=>W.count-$.count),o.textContent=`Group by "${L.propName}"`,a.textContent=`${B.length} categories${B.length!==y?` (filtered from ${y})`:""}`,l.replaceChildren(),(k=T==null?void 0:T.destroy)==null||k.call(T),T=null,B.length===0){j(l,"div",["uu-di-empty","uu-is-empty","text-muted"],"No values to display with current filters.");return}if(d.value==="text"){const $=j(l,"div",["uu-di-summary","d-flex","flex-wrap","gap-1"]);for(const W of B){const ie=W.value||"(empty)",I=j($,"span",["uu-di-item","border","rounded","p-1"],"",{cursor:e?"pointer":"default"});j(I,"span",["uu-di-value","fw-bold"],ie,{color:F(ie)}),j(I,"span",["uu-di-count","text-muted"],` (${W.count})`),I.onclick=()=>e==null?void 0:e(L.propName,W.value)}return}const{chart:J}=await QE(l,`${Math.max(500,B.length*55)}px`,"420px",{type:d.value,options:{responsive:!0,maintainAspectRatio:!1,onClick:($,W)=>{var I;const ie=B[(I=W[0])==null?void 0:I.index];ie&&(e==null||e(L.propName,ie.value))},onHover:($,W)=>{var I;const ie=(I=$.native)==null?void 0:I.target;ie&&(ie.style.cursor=W.length?"pointer":"default")},plugins:{legend:{display:!1}}},data:{labels:B.map($=>$.value||"(empty)"),datasets:[{label:L.propName,data:B.map($=>$.count),backgroundColor:B.map($=>F($.value))}]}});T=J}return u.onchange=U,d.onchange=U,f.onchange=U,b.oninput=U,E.oninput=U,x.oninput=U,p.onchange=U,await U(),t}function $l(i,e){const t=i;let n;function r(s){if(n){n();return}const o=t.closest("dialog")||document.body,a=j(o,"div",["uu-dropdown","dropdown-menu","show"],"",{position:"fixed",zIndex:"1050",left:"0",top:"0",maxWidth:"100vw",maxHeight:"100vh",overflowY:"auto",boxSizing:"border-box"}),l=si(a,"uu-controls","dropdown"),c=typeof e=="function"?e():Array.isArray(e)?e:Object.entries(e).map(([p,g])=>({name:p,action:g}));for(const p of c)if("separator"in p)j(a,"hr",["uu-dropdown-divider","dropdown-divider"]);else{const g=j(a,"a",["uu-dropdown-item","dropdown-item"],p.name,{cursor:"pointer"});g.onclick=p.action}const u=t.getBoundingClientRect();o.appendChild(a);let d=(s==null?void 0:s.x)??u.left,f=(s==null?void 0:s.y)??u.bottom;const m=a.getBoundingClientRect().width||200;a.style.width=`${m}px`;const _=a.getBoundingClientRect().height||100;d+m>window.innerWidth&&(d=s?window.innerWidth-m:u.right-m),f+_>window.innerHeight&&(f=s?window.innerHeight-_:u.top-_),a.style.left=`${Math.max(0,d)}px`,a.style.top=`${Math.max(0,f)}px`,t.dropdown=a;function x(p){p.target instanceof Node&&t.contains(p.target)||n==null||n()}return n=()=>{a.remove(),delete t.dropdown,ba(l),document.removeEventListener("click",x,!0),n=void 0},document.addEventListener("click",x,!0),a}return t.onclick=()=>r(),r}Nn("uu-controls");function Cp(i,e,t={}){return wn(i,void 0,{classes:[],style:{width:"80vw",...t.dlgStyle},actions:["OK","Cancel"],softDismissable:!0},(n,r)=>{var F;let s=t.initialSelection||[];const o={};let a="";const l=j(n.contentArea,"div",["uu-selection","d-flex","flex-column"]),c=j(l,"div",["uu-selection-toolbar","d-flex","gap-2","mb-2","mt-2"]),u=j(c,"div",["uu-selection-filter-group","input-group","flex-grow-1"],"",{minWidth:"0"}),d=j(u,"input",["uu-selection-filter","form-control"],"",{},{placeholder:"Filter"}),f=t.sortOptions||[],m=f.length?j(c,"div",["uu-selection-sort","input-group","w-auto","flex-shrink-0"]):void 0,_=j(c,"div",["uu-selection-actions","input-group","w-auto","flex-shrink-0"]),x=j(_,"button",["uu-btn","uu-selection-all","btn","btn-outline-secondary"],"Select all"),p=j(_,"button",["uu-btn","uu-selection-none","btn","btn-outline-secondary"],"Select none");for(const B of t.selectionPresets||[]){const y=j(_,"button",["uu-btn","uu-selection-preset","btn","btn-outline-secondary"],B.label);y.onclick=()=>M(s,B.select())}const g=j(l,"div",["uu-selection-items","d-flex","overflow-auto","flex-wrap","gap-2","mb-4"]),E=j(l,"div",["uu-selection-status","form-control","d-flex","align-items-center"],"",{backgroundColor:"lightyellow"}),b=j(E,"span",["uu-selection-status-label","me-2"],"Selected: ",{color:"blue",flexShrink:"0"}),T=new Ap(E,{emptyText:"(none)",showOrder:t.showOrder,interactive:(t.statusInteractive??!0)&&!t.singleSelect,removable:(t.statusInteractive??!0)&&!t.singleSelect,onChange:B=>M(s,B)});T.root.classList.add("uu-selection-selected");const U=j(l,"div",["uu-selection-alert","alert","alert-danger","d-none"]);t.pickAndClose&&(t.singleSelect=!0),c.classList.toggle("d-none",!(t.showToolbar??!0)),E.classList.toggle("d-none",!(t.showStatus??!0)),wr(_,!t.singleSelect),wr(n.footer,!t.pickAndClose);function L(){E.firstChild||E.append(b,T.root),T.setStrings(s);for(const[B,y]of Object.entries(o)){const A=s.includes(B);y.classList.toggle("uu-is-selected",A),y.classList.toggle("btn-primary",A),y.classList.toggle("btn-outline-secondary",!A),y.setAttribute("aria-pressed",`${A}`)}U.textContent=a,U.classList.toggle("uu-has-error",a!==""),wr(U,a!=="")}function M(B,y){var z;const A=(z=t.checker)==null?void 0:z.call(t,B,y);if(typeof A=="string")a=A,s=y;else if(a="",s=A||y,t.pickAndClose&&s.length>0)return r(s);L()}for(const B of e.map(y=>typeof y=="string"?{value:y}:y)){const y=j(g,"button",["uu-btn","uu-selection-item","btn","btn-outline-secondary","d-inline-flex","align-items-center","gap-1"],"",{minWidth:"100px"},{type:"button"});j(y,"span",["uu-selection-value"],B.value),B.comment&&(j(y,"span",["uu-selection-separator"],"",{border:"1px solid #cccccc",margin:"0 5px",width:"1px",height:"80%"}),j(y,"span",["uu-selection-comment"],B.comment)),o[B.value]=y,(F=t.styleModifier)==null||F.call(t,B.value,y),y.onclick=()=>M(s,t.singleSelect?[B.value]:s.includes(B.value)?s.filter(A=>A!==B.value):[...s,B.value])}if(m){const B=f.map(y=>{const A=j(m,"button",["uu-btn","uu-selection-sort-option","btn","btn-outline-secondary"],y.icon?Vn(y.icon):y.label);return A.title=y.label,A.setAttribute("aria-label",y.label),A.onclick=()=>{for(const z of B)z.classList.toggle("active",z===A),z.classList.toggle("uu-is-active",z===A);g.append(...Object.keys(o).sort(y.compare).map(z=>o[z]))},A});B[0].click()}d.oninput=()=>{const B=d.value.toLowerCase();for(const[y,A]of Object.entries(o))A.classList.toggle("d-none",!y.toLowerCase().includes(B))},x.onclick=()=>M(s,Object.keys(o)),p.onclick=()=>M(s,[]),n.buttons.OK.onclick=()=>r(s),n.buttons.Cancel.onclick=()=>r(),L();try{d.focus({preventScroll:!0})}catch{d.focus()}})}let ow=i=>[];async function xc(i,e,t){return wn(i,void 0,{classes:[],style:{width:"50vw"},actions:["OK","Cancel"],softDismissable:!0},(n,r)=>{n.contentArea.classList.add("uu-prompt"),j(n.contentArea,"div",["uu-prompt-tip","text-muted","mb-1"],e);const s=j(n.contentArea,"input",["uu-prompt-input","form-control"],"",{},{value:t||""}),o=()=>r(s.value);s.addEventListener("keydown",async a=>{const l=a;l.key==="Enter"&&!l.shiftKey&&(l.preventDefault(),o())}),n.buttons.OK.onclick=()=>o(),n.buttons.Cancel.onclick=()=>r()})}Nn("uu-input");Ss("uu-input","autofillProvider",()=>ow);class aw{constructor(e,t,n){Xe(this,"totalItems");Xe(this,"pageSize");Xe(this,"onPageChange");Xe(this,"toolbar");Xe(this,"privBtn");Xe(this,"nextBtn");Xe(this,"lastBtn");Xe(this,"firstBtn");Xe(this,"pageText");Xe(this,"pageSizeCtrl");Xe(this,"currentPage");this.totalItems=e,this.pageSize=t,this.onPageChange=n,this.currentPage=0,this.toolbar=j(null,"div",["uu-pager","input-group","w-auto","flex-shrink-0"]);const r=["btn","btn-secondary"];this.firstBtn=j(this.toolbar,"button",["uu-btn","uu-pager-first",...r],"<<"),this.privBtn=j(this.toolbar,"button",["uu-btn","uu-pager-prev",...r],"<"),this.pageText=j(this.toolbar,"button",["uu-btn","uu-pager-status","btn","btn-secondary"],"1 / 1"),this.pageSizeCtrl=j(this.toolbar,"span",["uu-pager-size","btn","btn-secondary"],"[20]"),this.nextBtn=j(this.toolbar,"button",["uu-btn","uu-pager-next",...r],">"),this.lastBtn=j(this.toolbar,"button",["uu-btn","uu-pager-last",...r],">>"),this.firstBtn.onclick=()=>this.gotoPage(0),this.privBtn.onclick=()=>this.gotoPage(this.currentPage-1),this.nextBtn.onclick=()=>this.gotoPage(this.currentPage+1),this.lastBtn.onclick=()=>this.gotoPage(1/0),this.pageText.onclick=async()=>{const s=await xc("Go to Page","Enter page number",`${this.currentPage+1}`);s&&this.gotoPage(Number(s)-1)},this.pageSizeCtrl.onclick=async()=>{const s=await xc("Page Size","Enter number of items per page (enter 0 or negative number to disable paging)",`${this.pageSize}`);if(s){const o=parseInt(s);isNaN(o)||(this.setPageSize(o>0?o:1/0),this.gotoPage(0))}},this.updateUI()}setPageSize(e){this.pageSize=e}setTotalItems(e){this.totalItems=e}getPageRange(e){const t=this.pageSize===1/0?0:e*this.pageSize,n=Math.min(t+this.pageSize,this.totalItems);return{startIndex:t,endIndex:n}}updateUI(){const e=Math.max(1,Math.ceil(this.totalItems/this.pageSize));this.pageText.textContent=`${this.currentPage+1} / ${e}`,this.pageSizeCtrl.textContent=`📄 ${this.pageSize===1/0?"":this.pageSize}`,this.privBtn.disabled=this.currentPage<=0,this.firstBtn.disabled=this.currentPage<=0,this.nextBtn.disabled=this.currentPage>=e-1,this.lastBtn.disabled=this.currentPage>=e-1;for(const t of[this.firstBtn,this.privBtn,this.nextBtn,this.lastBtn])t.classList.toggle("uu-is-disabled",t.disabled)}gotoPage(e){const t=Math.max(1,Math.ceil(this.totalItems/this.pageSize));e<0&&(e=0),e>=t&&(e=t-1),this.currentPage=e,this.updateUI(),this.onPageChange(this.currentPage,this.pageSize)}refreshCurrentPage(){this.gotoPage(this.currentPage)}getElement(){return this.toolbar}}function lw(i,e,t={}){var U,L;const n=j(null,"div",["uu-suggestion-edit","position-relative"]),r=t.input||j(null,"input",["form-control"]);(U=t.input)!=null&&U.parentNode&&(t.input.parentNode.insertBefore(n,t.input),n.style.display="contents"),n.appendChild(r);const s=j(n,"div",["uu-suggestion-popup","list-group","position-fixed"],"",{zIndex:"1200",maxHeight:"260px",overflowY:"auto",boxShadow:"0 6px 18px rgba(0, 0, 0, 0.22)"},{id:`uu-suggestions-${crypto.randomUUID()}`,role:"listbox",hidden:!0}),a=["autocomplete","role","aria-autocomplete","aria-expanded","aria-controls","aria-activedescendant"].map(M=>[M,r.getAttribute(M)]);r.autocomplete="off",r.setAttribute("role","combobox"),r.setAttribute("aria-autocomplete","list"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls",s.id);const l=new AbortController,c={signal:l.signal};let u,d=[],f=0,m=!1;const _=t.separator||";",x=()=>{const M=r.selectionStart??r.value.length;if(t.getContext)return t.getContext(r.value,M);const F=M===0?-1:r.value.lastIndexOf(_,M-1),B=F<0?0:F+_.length,y=r.value.indexOf(_,M),A=y<0?r.value.length:y;return{start:B,end:A,text:r.value.slice(B,A).trim()}},p=()=>{s.hidden=!0,r.setAttribute("aria-expanded","false"),r.removeAttribute("aria-activedescendant")},g=(M,F)=>{const B=x();r.value=r.value.slice(0,B.start)+M+r.value.slice(B.end);const y=B.start+M.length;r.setSelectionRange(y,y),r.dispatchEvent(new Event("input",{bubbles:!0})),p(),r.dispatchEvent(new CustomEvent("suggestion-selected",{detail:{trigger:F}}))},E=()=>{if(s.hidden)return;const M=r.getBoundingClientRect(),F=r.ownerDocument.documentElement;s.style.left=`${Math.max(0,Math.min(M.left,F.clientWidth-M.width))}px`,s.style.width=`${Math.min(M.width,F.clientWidth)}px`;const B=Math.max(0,F.clientHeight-M.bottom),y=Math.max(0,M.top),A=Math.min(260,s.scrollHeight),z=B<A&&y>B;s.style.maxHeight=`${Math.min(260,z?y:B)}px`,s.style.top=`${z?M.top-Math.min(A,y):M.bottom}px`},b=()=>{var M;s.replaceChildren(),d.forEach((F,B)=>{const y=["uu-suggestion-option","list-group-item","list-group-item-action","py-1","px-2"];B===f&&y.push("active");const A=t.allowCreate&&!i.includes(F)?`Add "${F}"`:F;j(s,"div",y,A,{cursor:"default"},{id:`${s.id}-${B}`,role:"option",ariaSelected:`${B===f}`}).addEventListener("mousedown",J=>{J.preventDefault(),g(F,"mouse")})}),s.hidden=d.length===0,r.setAttribute("aria-expanded",`${d.length>0}`),s.hidden?r.removeAttribute("aria-activedescendant"):r.setAttribute("aria-activedescendant",`${s.id}-${f}`),E(),(M=s.querySelector(".active"))==null||M.scrollIntoView({block:"nearest"})},T=()=>{if(u!==void 0&&clearTimeout(u),m)return p();const M=x();if(!M.text){d=[],p();return}let F=i;if(t.excludeSelected!==!1){const B=new Set(r.value.split(_).map(y=>y.trim()).filter(Boolean));B.delete(M.text),F=i.filter(y=>!B.has(y))}d=e(M.text,F),t.allowCreate&&!i.includes(M.text)&&d.push(M.text),d=[...new Set(d)],f=0,b()};return r.addEventListener("input",T,c),r.addEventListener("focus",T,c),r.addEventListener("click",T,c),r.addEventListener("blur",()=>{u=setTimeout(p)},c),r.addEventListener("compositionstart",()=>{m=!0,p()},c),r.addEventListener("compositionend",()=>{m=!1,T()},c),r.addEventListener("keyup",M=>{["ArrowLeft","ArrowRight","Home","End"].includes(M.key)&&T()},c),r.addEventListener("keydown",M=>{if(!(m||M.isComposing||M.keyCode===229||s.hidden||d.length===0))if(M.key==="ArrowDown"||M.key==="ArrowUp"){M.preventDefault(),M.stopPropagation();const F=M.key==="ArrowDown"?1:-1;f=(f+F+d.length)%d.length,b()}else M.key==="Tab"||M.key==="Enter"?(M.preventDefault(),M.stopPropagation(),g(d[f],M.key)):M.key==="Escape"&&(M.preventDefault(),M.stopPropagation(),p())},c),r.ownerDocument.addEventListener("scroll",E,{...c,capture:!0}),(L=r.ownerDocument.defaultView)==null||L.addEventListener("resize",E,c),{element:n,input:r,dispose:()=>{l.abort(),u!==void 0&&clearTimeout(u),s.remove();for(const[M,F]of a)F===null?r.removeAttribute(M):r.setAttribute(M,F)}}}Nn("uu-suggestion-edit");function cw(i){return i instanceof Array?i:[i]}function uw(i){if(typeof i=="string")return i;if(typeof i=="number"||typeof i=="boolean"||typeof i=="bigint"||typeof i=="symbol")return String(i);if(typeof i=="function")return i.name?`[Function ${i.name}]`:"[Function]";try{return br(i)}catch{return"[Unprintable value]"}}function hw(i){return cw(i).filter(e=>e!=null).map(uw).filter(e=>e!=="")}function of(i,e){const t={};for(const n of i)for(const r of e.getValues(n))t[r]=(t[r]||0)+1;return t}function dw(i){return Object.keys(i).sort((e,t)=>(i[t]||0)-(i[e]||0)||e.localeCompare(t))}function fw(){const i="uu-pf-styles",e=document.getElementById(i);if(e){si(e,"uu-propfilter","style",`#${i}`,"property-filter-styles");return}const t=j(document.head,"style",[],"",{},{id:i});t.textContent=`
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
    `,si(t,"uu-propfilter","style",`#${i}`,"property-filter-styles")}function pw(i,e=[]){const t={properties:[...e],filters:{}};if(!i)return t;try{const n=xp(i,"uu-propfilter");if(!n)return t;const r=JSON.parse(n),s=r.filters||{};return{properties:r.properties||Object.keys(s).filter(a=>{var l;return((l=s[a])==null?void 0:l.length)>0}),filters:s,valueSorts:r.valueSorts||{}}}catch{return t}}class mw{constructor(e,t,n,r={}){Xe(this,"stateKey");Xe(this,"root");Xe(this,"items");Xe(this,"availablePropertyNames");Xe(this,"state");Xe(this,"maxInlineValues");Xe(this,"onChange");Xe(this,"valueGetters");Xe(this,"flattenNestedObjects");this.stateKey=n,fw(),this.items=t,this.flattenNestedObjects=r.flattenNestedObjects??!1,this.valueGetters=r.valueGetters||{},this.availablePropertyNames=[...new Set([...Sa(t,this.flattenNestedObjects),...Object.keys(this.valueGetters).filter(s=>typeof this.valueGetters[s]=="function")])],this.state=pw(n,r.initialProperties),this.maxInlineValues=r.maxInlineValues??20,this.onChange=r.onChange,this.root=j(e,"div",["uu-pf"]),this.cleanupState(),this.render()}reset(){this.state.filters={},this.saveState(),this.render()}setItems(e){this.items=e;const t=Sa(e,this.flattenNestedObjects);this.availablePropertyNames=[...new Set([...this.availablePropertyNames,...t])],this.render()}getFilteredItems(e=this.items){return this.applyFiltersExcept(e)}getSummary(){return this.state.properties.map(e=>[e,this.getSelectedValues(e)]).filter(([,e])=>e.length>0).map(([e,t])=>`${e}: ${t.join("+")}`)}getState(){return this.state}normalizeProperty(e){const t=this.valueGetters[e];return{name:e,getValues:n=>hw(t?t(n):Vc(n,e,this.flattenNestedObjects))}}cleanupState(){var t;const e=new Set(this.availablePropertyNames);this.state.properties=this.state.properties.filter(n=>e.has(n));for(const n of Object.keys(this.state.filters))e.has(n)||delete this.state.filters[n];for(const n of Object.keys(this.state.valueSorts||{}))e.has(n)||(t=this.state.valueSorts)==null||delete t[n]}saveState(){this.stateKey&&yp(this.stateKey,JSON.stringify(this.state),"uu-propfilter")}getSelectedValues(e){return this.state.filters[e]||[]}propertyMatches(e,t,n){if(n.length===0)return!0;const r=t.getValues(e);return n.some(s=>r.includes(s))}applyFiltersExcept(e,t){return e.filter(n=>this.state.properties.map(r=>this.normalizeProperty(r)).every(r=>r.name===t?!0:this.propertyMatches(n,r,this.getSelectedValues(r.name))))}allPropertyValues(e){return dw(of(this.items,e))}sortPropertyValues(e,t,n="count"){return[...e].sort((r,s)=>n==="value-asc"?r.localeCompare(s):n==="value-desc"?s.localeCompare(r):(t[s]||0)-(t[r]||0)||r.localeCompare(s))}async emitChange(){var e;this.saveState(),await((e=this.onChange)==null?void 0:e.call(this,this))}async selectProperties(){const e={},t=this.availablePropertyNames.map(s=>(e[s]=this.allPropertyValues(this.normalizeProperty(s)).length,{value:s,comment:`${e[s]}`})),n=await Cp("Select Filter Properties",t,{initialSelection:this.state.properties,showOrder:!0,sortOptions:[{label:"Sort by Count",icon:"fa-sort-amount-down",compare:(s,o)=>e[o]-e[s]||s.localeCompare(o)},{label:"Sort by Prop Name (Asc)",icon:"fa-sort-alpha-down",compare:(s,o)=>s.localeCompare(o)},{label:"Sort by Prop Name (Desc)",icon:"fa-sort-alpha-up",compare:(s,o)=>o.localeCompare(s)}]});if(n===void 0)return;const r=new Set(n);for(const s of Object.keys(this.state.filters))r.has(s)||delete this.state.filters[s];this.state.properties=n,this.render(),await this.emitChange()}clearProperty(e){this.state.filters[e]=[]}toggleValue(e,t,n){var o;const r=(o=this.state.filters)[e]||(o[e]=[]);if(!n){this.state.filters[e]=r.length===1&&r[0]===t?[]:[t];return}const s=r.indexOf(t);s>=0?r.splice(s,1):r.push(t)}renderValues(e,t,n,r,s=(l=>(l=this.state.valueSorts)==null?void 0:l[t.name])()??"count",o,a=!1){e.replaceChildren();const c=this.getSelectedValues(t.name),u=this.applyFiltersExcept(this.items,t.name),d=of(u,t),m=this.sortPropertyValues(n,d,s).filter(g=>(d[g]||0)>0||c.includes(g)),_=r?m.slice(0,r):m,x=this.sortPropertyValues([..._,...c.filter(g=>!_.includes(g))],d,s),p=j(e,"span",["uu-pf-value","me-1","mb-1"],`All (${u.length})`);p.classList.toggle("uu-is-selected",c.length===0),p.onclick=async()=>{this.clearProperty(t.name),this.render(),o==null||o(),await this.emitChange()};for(const g of x){const E=j(e,"span",["uu-pf-value","me-1","mb-1"],`${g} (${d[g]||0})`);E.title=a?"Click to add or remove this value":"Click to select one value; Ctrl+click to toggle multiple values",E.classList.toggle("uu-is-selected",c.includes(g)),E.onclick=async b=>{this.toggleValue(t.name,g,a||b.ctrlKey),this.render(),o==null||o(),await this.emitChange()}}if(r!==void 0){const g=j(e,"span",["uu-pf-value","uu-pf-more","me-1","mb-1"],"...");g.onclick=()=>this.showAllValuesDialog(t,n)}}showAllValuesDialog(e,t){const n=j(null,"div",["uu-pf-dialog"]),r=j(n,"div",["uu-pf-toolbar","btn-group","mb-2"]),s=j(n,"div",["uu-pf-dialog-values"]),o=j(r,"button",["uu-btn","uu-pf-sort-count","btn","btn-sm","btn-outline-secondary"],"Sort by Count"),a=j(r,"button",["uu-btn","uu-pf-sort-asc","btn","btn-sm","btn-outline-secondary"],"Sort by Value (Asc)"),l=j(r,"button",["uu-btn","uu-pf-sort-desc","btn","btn-sm","btn-outline-secondary"],"Sort by Value (Desc)"),c=()=>{var f;const d=((f=this.state.valueSorts)==null?void 0:f[e.name])??"count";o.classList.toggle("active",d==="count"),a.classList.toggle("active",d==="value-asc"),l.classList.toggle("active",d==="value-desc"),o.classList.toggle("uu-is-active",d==="count"),a.classList.toggle("uu-is-active",d==="value-asc"),l.classList.toggle("uu-is-active",d==="value-desc"),this.renderValues(s,e,t,void 0,d,c,!0)},u=d=>{var f;(f=this.state).valueSorts||(f.valueSorts={}),this.state.valueSorts[e.name]=d,this.saveState(),this.render(),c()};o.onclick=()=>u("count"),a.onclick=()=>u("value-asc"),l.onclick=()=>u("value-desc"),c(),wn(`Filter ${e.name}`,n,{actions:["Close"]})}render(){if(this.root.replaceChildren(),this.cleanupState(),this.state.properties.length===0){this.root.classList.add("uu-is-empty");const e=j(this.root,"button",["uu-btn","uu-pf-select","btn","btn-outline-secondary"],"Select Filter Properties");e.onclick=()=>this.selectProperties();return}this.root.classList.remove("uu-is-empty");for(const[e,t]of this.state.properties.entries()){const n=this.normalizeProperty(t),r=j(this.root,"div",["uu-pf-row","d-flex","align-items-start"]);e<this.state.properties.length-1&&r.classList.add("mb-1");const s=j(r,"div",["uu-pf-name","me-2"],n.name);s.title="Select and reorder filter properties",s.onclick=()=>this.selectProperties();const o=j(r,"div",["uu-pf-values","d-flex","flex-wrap"]);this.renderValues(o,n,this.allPropertyValues(n),this.maxInlineValues)}}}Nn("uu-propfilter");const js=new WeakMap;let af=!1;function gw(){if(af)return;af=!0;let i;document.addEventListener("mousemove",e=>{i={x:e.clientX,y:e.clientY}}),document.addEventListener("keydown",e=>{var o;if(e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||e.key.toLowerCase()!=="f"||!i)return;const t=e.target;if(t instanceof HTMLElement&&(t.isContentEditable||t.closest('input, textarea, select, [role="textbox"]')))return;const n=(o=document.elementFromPoint(i.x,i.y))==null?void 0:o.closest(".uu-va-selectable, .uu-va, .uu-dropdown"),r=n&&js.get(n);if(!r)return;e.preventDefault();const s=r(i);s&&js.set(s,r)})}function _w(){const i="uu-va-selection-styles";let e=document.getElementById(i);e||(e=j(document.head,"style",[],`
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
        `,{},{id:i})),si(e,"uu-visualize-array","style",`#${i}`,"array-selection-styles")}function Lp(i,e={}){var G;if(i.length===0)return j(null,"div",["uu-va","uu-va-empty","uu-is-empty","alert","alert-info","mb-0"],"Data is empty.");_w();const t=N=>N==="asc"?"⬆️":"⬇️",n=e.renderStyles||["table","tile","wall"],r=e.rawIndexProp??"#",s=e.actionProp??"(Actions)",o=new Set,a=new Map;let l;function c(N,P){const H=$l(N,P),Y=xe=>{l!=null&&l.menu.isConnected&&l.toggle!==H&&l.toggle();const ge=H(xe);return l=ge?{menu:ge,toggle:H}:void 0,ge&&(N.focus({preventScroll:!0}),js.set(ge,Y)),ge};return N.onclick=xe=>{xe.stopPropagation(),Y()},Y}const u=wE(e.stateKey||null,{sortBy:e.sortBy||[],sortHistory:[],randomSort:!1,filter:e.filter||"",pageSize:e.pageSize,currentPage:0,propertyFilterExpanded:(((G=e.initialFilterProps)==null?void 0:G.length)??0)>0,renderStyle:n[0],tableProps:void 0,tileProps:void 0,wallProps:void 0},()=>{});function d(N,P,H){return P===r?H+1:P===s?`action #${H+1}`:Vc(N,P,e.flattenNestedObjects)}function f(){return u.renderStyle==="table"?e.tableRenderOption:u.renderStyle==="tile"?e.tileRenderOption:e.wallRenderOption}function m(N,P){const H=typeof e.itemActions=="function"?e.itemActions(N,P):e.itemActions||{};return{...e.noDefaultActions?{}:{raw:()=>vc(`Raw data (index: ${P})`,N)},...H}}async function _(N,P){try{await P()}catch(H){console.error(`item action "${N}" failed`,H);const Y=H instanceof Error?H.message:String(H),xe=j(null,"pre",["text-danger","overflow-auto"],Y);wn(`Error executing action "${N}"`,xe)}}function x(N,P){const H=m(N,P),Y=j(null,"div",["uu-va-actions","d-flex","gap-2"]);for(const[xe,ge]of Object.entries(H)){const _e=j(Y,"a",["uu-va-action","me-2"],xe);_e.style.cursor="pointer",_e.onclick=async pe=>{pe.stopPropagation(),await _(xe,()=>ge(N,P))}}return Y}const p=(N,P,H)=>{const Y=d(N,P,H);return typeof Y=="object"&&Y!==null?br(Y):P===s?x(N,H):`${Y}`};function g(N,P,H){var He,mt,St,ft,Mt,Vt,on,tn,Xt,an,ln,C,Z;const Y=f(),xe=[(mt=(He=Y==null?void 0:Y.propOptions)==null?void 0:He[P])==null?void 0:mt.formatter,Y==null?void 0:Y.propFormatter,(Mt=(ft=(St=e.renderOption)==null?void 0:St.propOptions)==null?void 0:ft[P])==null?void 0:Mt.formatter,(Vt=e.renderOption)==null?void 0:Vt.propFormatter,p];let ge;for(const ee of xe)if(ee&&(ge=ee(N,P,H),ge!==void 0))break;typeof ge=="string"&&(ge=sf(ge,e.stringFoldThreshold??120));const _e=ge;_e.classList.add("uu-va-value"),u.renderStyle==="table"?_e.classList.add("uu-va-table-value"):u.renderStyle==="tile"?_e.classList.add("uu-va-tile-value"):_e.classList.add("uu-va-wall-value");const pe=[()=>{var ee,ne;return(ne=(ee=Y==null?void 0:Y.propOptions)==null?void 0:ee[P])==null?void 0:ne.style},Y==null?void 0:Y.propStyle,()=>{var ee,ne,te;return(te=(ne=(ee=e.renderOption)==null?void 0:ee.propOptions)==null?void 0:ne[P])==null?void 0:te.style},(on=e.renderOption)==null?void 0:on.propStyle],we={};for(const ee of pe){if(!ee)continue;const ne=ee(N,P,H);if(ne!==void 0){Object.assign(we,ne);break}}Object.assign(_e.style,we);const ze=[(Xt=(tn=Y==null?void 0:Y.propOptions)==null?void 0:tn[P])==null?void 0:Xt.onClick,Y==null?void 0:Y.onPropClick,(C=(ln=(an=e.renderOption)==null?void 0:an.propOptions)==null?void 0:ln[P])==null?void 0:C.onClick,(Z=e.renderOption)==null?void 0:Z.onPropClick].filter(ee=>!!ee);return ze.length>0&&(_e.onclick=ee=>{var ne;if(ee.stopPropagation(),!((ne=window.getSelection())!=null&&ne.toString()))for(const te of ze){if(!te)continue;if(te(N,P,H)!==!1)break}},_e.style.cursor="pointer"),_e}function E(N){if(i.length<2)return!1;const P=br(d(i[0],N,0));return i.some((H,Y)=>br(d(H,N,Y))!==P)}function b(){var _e;const N=Sa(i,e.flattenNestedObjects),P=((_e=e.renderOption)==null?void 0:_e.props)??[],H=[r,...P,...N.filter(pe=>!P.includes(pe)),s].filter(pe=>!!pe);let Y=N;(e.hideUniformProps??!0)&&i.length>1&&(Y=N.filter(E));const ge=[r,...P,...Y.filter(pe=>!P.includes(pe)),s].filter(pe=>!!pe);return{allPropsWithRaw:H,meaningfulPropsWithRaw:ge}}let{allPropsWithRaw:T,meaningfulPropsWithRaw:U}=b();function L(){var Y;const N=u.renderStyle==="table"?u.tableProps:u.renderStyle==="tile"?u.tileProps:u.wallProps;if(N)return N;const P=f(),H=(P==null?void 0:P.props)||((Y=e.renderOption)==null?void 0:Y.props)||U;return s&&!H.includes(s)?[...H,s]:H}function M(N,P){var xe;const H=f(),Y=[H==null?void 0:H.itemFormatter,(xe=e.renderOption)==null?void 0:xe.itemFormatter].filter(ge=>!!ge);for(const ge of Y){const _e=ge(N,P,L());if(_e)return _e}}function F(N,P){var ge;const H=f(),Y=[H==null?void 0:H.itemStyle,(ge=e.renderOption)==null?void 0:ge.itemStyle].filter(_e=>!!_e);let xe;for(const _e of Y)if(xe=_e(N,P),xe)break;return xe}function B(){return[...o].map(N=>i[N]).filter(N=>N!==void 0)}function y(N,P){const H=o.has(P);N.setAttribute("aria-selected",`${H}`),N.classList.toggle("uu-is-selected",H),N.classList.toggle("table-primary",u.renderStyle==="table"&&H);const Y=N.querySelector(".uu-va-select-checkbox");Y&&(Y.checked=H),u.renderStyle!=="table"&&(H?(N.dataset.uuUnselectedOutline===void 0&&(N.dataset.uuUnselectedOutline=N.style.outline,N.dataset.uuUnselectedOutlineOffset=N.style.outlineOffset),N.style.outline="3px solid var(--bs-primary, #0d6efd)",N.style.outlineOffset="-3px"):N.dataset.uuUnselectedOutline!==void 0&&(N.style.outline=N.dataset.uuUnselectedOutline,N.style.outlineOffset=N.dataset.uuUnselectedOutlineOffset||"",delete N.dataset.uuUnselectedOutline,delete N.dataset.uuUnselectedOutlineOffset))}function A(){for(const[N,P]of a)y(P,N)}function z(N,P,H){var ze;const Y=f(),xe=[Y==null?void 0:Y.onItemClick,(ze=e.renderOption)==null?void 0:ze.onItemClick].filter(He=>!!He);H.classList.add("uu-va-selectable");let ge=H;H instanceof HTMLTableRowElement&&(ge=H.cells[0]||H.insertCell(),ge.classList.add("uu-va-selection-cell"));const _e=j(null,"input",["uu-va-select-checkbox"],"",{},{type:"checkbox"});_e.setAttribute("aria-label",`Select item ${P+1}`),ge.prepend(_e),_e.onclick=He=>He.stopPropagation(),_e.onchange=()=>{_e.checked?o.add(P):o.delete(P),A()};const pe=j(null,"button",["uu-va-item-menu"],Vn("fa-ellipsis-v"),{},{type:"button",title:"Item actions"});pe.setAttribute("aria-label",`Actions for item ${P+1}`),pe.setAttribute("aria-haspopup","menu"),_e.after(pe);const we=c(pe,()=>(o.has(P)||(o.clear(),o.add(P),A()),ue(!0)));js.set(H,we),a.set(P,H),y(H,P),H.addEventListener("click",async He=>{var St,ft;He.stopPropagation();const mt=He.target;if(!(mt instanceof Element&&mt.closest("a, button, input, select, textarea, label"))&&!((ft=(St=globalThis.getSelection)==null?void 0:St.call(globalThis))!=null&&ft.toString())){if(He.ctrlKey)o.has(P)?o.delete(P):o.add(P);else{const Mt=o.size===1&&o.has(P);o.clear(),Mt||o.add(P)}A();for(const Mt of xe)if(await Mt(N,P)!==!1)break}})}function J(){const N=[...o].map(ge=>({item:i[ge],index:ge})).filter(ge=>ge.item!==void 0);if(N.length<2)return wn("Compare Selected Items","Select at least two items first.",{actions:["Close"]});const P=N.map(({item:ge,index:_e})=>({name:`Item ${_e+1}`,obj:ge})),H=CE(P),Y=H.map(ge=>Object.fromEntries([["prop",ge.prop],["allSame",ge.allSame],...ge.values.map(({name:_e,value:pe})=>[_e,pe])])),xe=j(null,"div",["uu-va-compare"]);return xe.appendChild(Lp(Y,{stateKey:"uu-comparison-result-table",initialFilterProps:["allSame"],renderStyles:["table"],rawIndexProp:"",actionProp:"",hideUniformProps:!1,renderOption:{props:["prop","allSame",...P.map(({name:ge})=>ge)]},tableRenderOption:{itemFormatter:(ge,_e,pe)=>{const we=j(null,"tr",["uu-va-table-row","uu-va-compare-row"]);for(const ze of pe){const He=H[_e].values.find(ft=>ft.name===ze),mt=j(we,"td",["uu-va-table-cell",He?"uu-va-compare-value":ze==="prop"?"uu-va-compare-name":"uu-va-compare-all-same"]);if(He&&!H[_e].allSame){const ft=`hsl(${He.valueIndex*137.508%360}, 70%, 93%)`;mt.style.backgroundColor=ft,mt.style.setProperty("--bs-table-bg",ft)}const St=sf(String(ge[ze]),e.stringFoldThreshold??120);St.classList.add("uu-va-value","uu-va-table-value"),mt.appendChild(St)}return we}}})),wn("Compare Selected Items",xe,{actions:["Close"],style:{minWidth:"70vw",maxWidth:"90vw",maxHeight:"80vh"}})}function k(N,P){const H=j(null,"table",["uu-va-table","table","table-bordered","table-hover","mb-0"]),Y=j(H,"tbody",["uu-va-table-body"]),xe=u.sortBy||[],ge=j(H,"thead",["uu-va-table-head","bg-light"]),_e=j(ge,"tr",["uu-va-table-head-row"]);for(const pe of L()){const we=j(_e,"th",["uu-va-table-head-cell"]);j(we,"span",["uu-va-sort-label"],pe);const ze=xe.findIndex(He=>He.prop===pe);if(ze>=0){const He=xe[ze];j(we,"span",["uu-va-sort-order"],t(He.order)),xe.length>1&&j(we,"span",["uu-va-sort-order"],`${ze+1}`,{verticalAlign:"super",fontSize:"0.8em"})}we.style.cursor="pointer",we.style.userSelect="none",we.onclick=()=>{var mt;const He=(mt=u.sortBy)==null?void 0:mt.find(St=>St.prop===pe);He?He.order==="asc"?u.sortBy=[{prop:pe,order:"desc"}]:He.order==="desc"&&(u.sortBy=[]):u.sortBy=[{prop:pe,order:"asc"}],Ke(),he.gotoPage(0)}}for(let pe=N;pe<P;pe++){let we=M(le[pe].item,le[pe].index);if(!we){we=j(null,"tr",["uu-va-table-row"],"",F(le[pe].item,le[pe].index));for(const[ze,He]of L().entries()){const mt=j(we,"td",["uu-va-table-cell"]),St=g(le[pe].item,He,le[pe].index);mt.appendChild(St)}we.classList.add("uu-va-table-row")}z(le[pe].item,le[pe].index,we),Y.appendChild(we)}return H}function $(N,P){var Y,xe,ge;const H=j(null,"div",["uu-va-tiles"],"",{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fill, minmax(18rem, 1fr))",...(Y=e.tileRenderOption)==null?void 0:Y.containerStyle});for(let _e=N;_e<P;_e++){const pe=le[_e].item,we=le[_e].index;let ze=M(le[_e].item,le[_e].index);if(!ze){ze=j(null,"div",["uu-va-tile","card","p-1"],"");const mt=(xe=e.tileRenderOption)!=null&&xe.header?e.tileRenderOption.header(pe):WE("gray");mt&&(mt.classList.add("uu-va-tile-header"),ze.appendChild(mt));for(const[St,ft]of L().entries()){if(!d(pe,ft,we))continue;const Mt=j(ze,"div",["uu-va-tile-row"]);!((ge=e.tileRenderOption)!=null&&ge.hidePropName)&&ft!==s&&j(Mt,"span",["uu-va-tile-name"],`${ft}: `,{opacity:"0.35"}),ze.classList.add("uu-va-tile"),j(Mt,"span",["uu-va-tile-value"],g(pe,ft,we))}}const He=F(pe,we);Object.assign(ze.style,He||{}),H.appendChild(ze),z(le[_e].item,le[_e].index,ze)}return H}function W(N,P){const H=e.wallRenderOption,Y=(H==null?void 0:H.imageWidth)||"200px",xe=(H==null?void 0:H.rowGap)||"6px",ge=j(null,"div",["uu-va-wall"],"",{columnWidth:Y,columnGap:xe});for(let _e=N;_e<P;_e++){const pe=le[_e].item,we=le[_e].index,ze=(H==null?void 0:H.imageUrl(pe,we))??"",He=j(ge,"div",["uu-va-wall-item"],"",{position:"relative",overflow:"hidden",lineHeight:"0",marginBottom:xe});Object.assign(He.style,F(pe,we)||{});const mt=j(He,"img",["uu-va-wall-image"],"",{width:"100%",height:"auto",display:"block"});mt.src=ze,mt.loading="lazy";const St=j(He,"div",["uu-va-wall-overlay"],"",{position:"absolute",bottom:"0",left:"0",right:"0",background:"rgba(0,0,0,0.65)",color:"#fff",padding:"4px 6px",fontSize:"0.75em",lineHeight:"1.4",opacity:"0",transition:"opacity 0.2s",overflowY:"auto",maxHeight:"60%"});for(const ft of L()){const Mt=d(pe,ft,we);if(Mt==null)continue;const Vt=j(St,"div",["uu-va-wall-row"]);j(Vt,"span",["uu-va-wall-name"],`${ft}: `,{fontWeight:"bold",opacity:"0.75"}),j(Vt,"span",["uu-va-wall-value"],g(pe,ft,we))}He.addEventListener("mouseenter",()=>{St.style.opacity="1"}),He.addEventListener("mouseleave",()=>{St.style.opacity="0"}),z(pe,we,He)}return ge}function ie(){return u.renderStyle==="table"?k:u.renderStyle==="tile"?$:W}const I=i.map((N,P)=>({item:N,index:P}));let re=I,le=I;const he=new aw(le.length,u.pageSize&&u.pageSize>0?u.pageSize:1/0,(N,P)=>{u.currentPage=N,u.pageSize=P===1/0?0:P,ce(N)}),Ee=he.getElement(),Oe=j(null,"div",["uu-va","border","p-2"]),Q=j(Oe,"div",["uu-va-toolbar","d-flex","gap-1","mb-2"]),me=N=>n.indexOf(N),ae=N=>n[N],We=n.map(N=>N==="table"?Vn("fa-table"):N==="tile"?Vn("fa-grip-horizontal"):N==="wall"?Vn("fa-image"):document.createElement("span")),Pe=XE(We,me(u.renderStyle),N=>{const P=ae(N);u.renderStyle!==P&&(u.renderStyle=P,he.refreshCurrentPage())});Pe.classList.add("uu-va-view","flex-shrink-0"),Q.appendChild(Pe);const Ae=j(Q,"div",["uu-va-props","input-group","w-auto","flex-shrink-0"]),et=j(Ae,"button",["uu-btn","uu-va-props-btn","btn","btn-outline-secondary"],Vn("fa-eye")),ke=j(Q,"div",["uu-va-sort","input-group","w-auto","flex-shrink-0"]),K=j(ke,"button",["uu-btn","uu-va-sort-btn","btn","btn-outline-secondary"],Vn("fa-list-ol"),{},{title:"Sort settings",ariaLabel:"Sort settings",ariaHasPopup:"dialog"}),wt=j(ke,"button",["uu-btn","uu-va-sort-hint","input-group-text"],"",{},{type:"button",title:"Sort history",ariaLabel:"Sort history",ariaHasPopup:"menu"}),Fe=j(Q,"div",["uu-va-filter-group","input-group","flex-grow-1"]),Ze=j(Fe,"input",["uu-va-filter","form-control"],""),$e=j(Fe,"span",["uu-va-filter-toggle","input-group-text"],Vn("fa-filter")),dt=j(Fe,"span",["uu-va-count","input-group-text"],"20 / 100"),tt=j(Q,"div",["uu-va-pager"]),nt=j(Q,"button",["uu-btn","uu-va-load-more","btn","btn-outline-secondary"],Vn("fa-plus")),Tt=j(Q,"button",["uu-btn","uu-va-options","btn","btn-outline-secondary"],Vn("fa-bars")),D=j(Oe,"div",["uu-va-pf","mb-1"],"",{display:u.propertyFilterExpanded?"":"none"});D.classList.toggle("uu-is-active",u.propertyFilterExpanded);const w=j(Oe,"div",["uu-va-data"]),se=new mw(D,I.map(N=>N.item),e.stateKey?`${e.stateKey}:property-filter`:"",{initialProperties:e.initialFilterProps,flattenNestedObjects:e.flattenNestedObjects,onChange:()=>{Ye(),Ke(),he.gotoPage(0)}});Q.replaceChild(Ee,tt),Ee.classList.add("uu-va-pager"),Ze.value=u.filter||"";function ce(N){const{startIndex:P,endIndex:H}=he.getPageRange(N);a.clear(),Oe.classList.toggle("uu-va-view-table",u.renderStyle==="table"),Oe.classList.toggle("uu-va-view-tiles",u.renderStyle==="tile"),Oe.classList.toggle("uu-va-view-wall",u.renderStyle==="wall"),w.replaceChildren(),w.appendChild(ie()(P,H))}function ve(N=0){fe(u.filter||""),Ye(),Ke(),he.gotoPage(N)}function fe(N){let P=!1;if(N=N.trim(),N==="")re=I;else if(/[><]|===?|!==?|&&|\|\||\.\w+\(/.test(N)){const Y=`with (item) { return (${N}) }`;try{const xe=new Function("item",Y);re=I.filter(ge=>{try{return xe(ge.item)}catch{return!1}})}catch(xe){console.error("invalid filter code",xe),P=!0,re=[]}}else{re=I;const Y=(xe,ge)=>{const _e=e.itemFilter?e.itemFilter(xe,ge):void 0;return _e!==void 0?_e:bE(xe,ge,!1)!==null};for(const xe of N.split(" "))re=re.filter(ge=>Y(ge.item,xe))}se.setItems(re.map(H=>H.item)),Ze.style.backgroundColor=P?"#ffcccc":re.length<i.length?"#ccffcc":"",Ze.classList.toggle("uu-has-error",P),Oe.classList.toggle("uu-has-filter",N!=="")}function Ye(){const N=new Set(se.getFilteredItems(re.map(P=>P.item)));le=re.filter(P=>N.has(P.item)),be(),he.setTotalItems(le.length),$e.classList.toggle("text-success",se.getSummary().length>0)}const je=new Intl.Collator("zh-Hans-CN",{sensitivity:"base"});function be(){dt.replaceChildren(),j(dt,"span",["uu-va-count-value"],`${le.length} / ${i.length}`)}function Me(N,P,H){var xe;const Y=(xe=e.getSortingValue)==null?void 0:xe.call(e,N,P,H);return Y===void 0?d(N,P,H):Y}function Ke(){var P;const N=u.sortBy||[];wt.textContent=u.randomSort?"Random":`${N.map(H=>`${H.prop} ${t(H.order)}`).join(", ")}`,wt.disabled=(((P=u.sortHistory)==null?void 0:P.length)||0)===0,u.randomSort?TE(le):N.length>0?le.sort((H,Y)=>{for(const xe of N){const ge=Me(H.item,xe.prop,H.index),_e=Me(Y.item,xe.prop,Y.index);if(ge===_e)continue;let pe=0;if(ge===void 0)pe=-1;else if(_e===void 0)pe=1;else if(ge===null)pe=-1;else if(_e===null)pe=1;else if(typeof ge=="number"&&typeof _e=="number")pe=ge-_e;else{const we=typeof ge=="object"?br(ge):String(ge),ze=typeof _e=="object"?br(_e):String(_e);pe=je.compare(we,ze)}if(pe!==0)return pe=xe.order==="asc"?pe:-pe,pe}return 0}):le.sort((H,Y)=>H.index-Y.index)}function ye(){const N=e.showPropSelector??!0,P=e.showSortButton??!0,H=e.showFilter??!0,Y=n.length>1;zi(Pe,Y),zi(Ae,N),zi(K,P),zi(wt,P),zi(Ze,H),zi($e,H),zi(dt,H),zi(tt,!!u.pageSize),Q.lastElementChild&&Q.lastElementChild.classList.remove("me-2")}async function It(){const N=await Cp("visible props for "+u.renderStyle,T,{initialSelection:L(),showOrder:!0,selectionPresets:[{label:"Select differing props",select:()=>T.filter(P=>P===r||P===s||E(P))}],styleModifier:(P,H)=>{P===r&&(H.style.fontWeight="bold",H.style.borderBottom="2px solid blue")}});N!==void 0&&(u.renderStyle==="table"?u.tableProps=N:u.renderStyle==="tile"?u.tileProps=N:u.wallProps=N,ce(he.currentPage))}const st=N=>`${N.prop} ${t(N.order)}`;function Ge(N){return(u.sortHistory||[]).map(P=>({name:P.map(st).join(", "),action:()=>N({sortBy:P.map(H=>({...H})),randomSort:!1})}))}function Ue(){return wn("Sort By",void 0,{actions:["History","Random","OK","Cancel"],softDismissable:!0,style:{width:"80vw"}},(N,P)=>{let H=(u.sortBy||[]).map(ft=>({...ft})),Y=u.randomSort;const xe=j(N.contentArea,"div",["uu-va-sort-dialog","d-flex","flex-column"]),ge=j(xe,"div",["uu-va-sort-status","form-control","d-flex","align-items-center"]);j(ge,"span",["me-2","text-primary"],"Sort:",{flexShrink:"0"});const _e=new Ap(ge,{emptyText:"(none)",showOrder:!0,interactive:!0,removable:!1,onChange:ft=>{const Mt=H;H=ft.map(Vt=>Mt.find(on=>st(on)===Vt)).filter(Vt=>Vt!==void 0),St()}});_e.root.classList.add("uu-va-sort-selected");const pe=j(xe,"div",["uu-va-sort-toolbar","input-group","my-2"]),we=j(pe,"input",["uu-va-sort-filter","form-control"],"",{},{placeholder:"Filter"}),ze=j(xe,"div",["uu-va-sort-props","d-flex","overflow-auto","flex-wrap","gap-2","p-2"]),He=new Map,mt=N.buttons.History;$l(mt,()=>Ge(P));function St(){var Mt;_e.setStrings(H.map(st));for(const[Vt,on]of He){const tn=H.find(Xt=>Xt.prop===Vt);on.button.classList.toggle("btn-primary",!!tn),on.button.classList.toggle("btn-outline-secondary",!tn),on.order.textContent=tn?t(tn.order):""}const ft=N.buttons.Random;ft.classList.toggle("btn-warning",Y),ft.classList.toggle("btn-outline-secondary",!Y),ft.replaceChildren(Vn("fa-random"),document.createTextNode(` Random: ${Y?"On":"Off"}`)),mt.disabled=(((Mt=u.sortHistory)==null?void 0:Mt.length)||0)===0,mt.replaceChildren(Vn("fa-history"),document.createTextNode(" History"))}for(const ft of T){const Mt=j(ze,"button",["uu-btn","uu-va-sort-prop","btn","btn-outline-secondary","d-inline-flex","align-items-center","gap-1"],"",{minWidth:"100px"});j(Mt,"span",["uu-va-sort-prop-name"],ft);const Vt=j(Mt,"span",["uu-va-sort-prop-order"],"",{minWidth:"1.5em"});He.set(ft,{button:Mt,order:Vt}),Mt.onclick=()=>{const on=H.findIndex(tn=>tn.prop===ft);on<0?H.push({prop:ft,order:"asc"}):H[on].order==="asc"?H[on]={prop:ft,order:"desc"}:H.splice(on,1),St()}}we.oninput=()=>{const ft=we.value.toLowerCase();for(const[Mt,Vt]of He)Vt.button.style.display=Mt.toLowerCase().includes(ft)?"":"none"},N.buttons.Random.onclick=()=>{Y=!Y,St()},N.buttons.OK.onclick=()=>P({sortBy:H,randomSort:Y}),N.buttons.Cancel.onclick=()=>P(),St();try{we.focus({preventScroll:!0})}catch{we.focus()}})}function Be(N){for(const P of[u.randomSort?[]:u.sortBy||[],N.randomSort?[]:N.sortBy]){if(P.length===0)continue;const H=JSON.stringify(P);u.sortHistory=[P.map(Y=>({...Y})),...(u.sortHistory||[]).filter(Y=>JSON.stringify(Y)!==H)].slice(0,5)}u.sortBy=N.sortBy,u.randomSort=N.randomSort,Ke(),he.gotoPage(0)}$l(wt,()=>Ge(Be)),K.onclick=async()=>{const N=await Ue();N!==void 0&&Be(N)},et.onclick=()=>It(),$e.style.cursor="pointer",$e.title="Show or hide property filters",$e.onclick=()=>{u.propertyFilterExpanded=!u.propertyFilterExpanded,D.style.display=u.propertyFilterExpanded?"":"none",D.classList.toggle("uu-is-active",u.propertyFilterExpanded)},Ze.addEventListener("keydown",N=>{if(N.key==="Enter"&&!N.shiftKey){const P=Ze.value;u.filter=P,ve()}});const O={Charts:async()=>{const N=AE(i,e.flattenNestedObjects),P=await sw(N,e.onPropertyValueClick);wn("Charts",P)},"Select Props":()=>It(),"Change Page Size":async()=>{const N=await xc("Page Size","Enter number of items per page (enter 0 or negative number to disable paging)",`${u.pageSize??20}`);if(N){const P=parseInt(N);isNaN(P)||(he.setPageSize(P>0?P:1/0),he.gotoPage(0))}},"View Original Data":()=>{vc("Original Data",i)}};function ue(N=!1){const P=[{name:"Select All",action:()=>{for(const{index:pe}of le)o.add(pe);A()}},{name:"Invert Selection",action:()=>{for(const{index:pe}of le)o.has(pe)?o.delete(pe):o.add(pe);A()}},{name:"Clear Selection",action:()=>{o.clear(),A()}}],H=[],Y=[];if(o.size>0){if(o.size===1){const pe=[...o][0],we=i[pe];for(const[ze,He]of Object.entries(m(we,pe)))H.push({name:ze,action:()=>_(ze,()=>He(we,pe))})}for(const[pe,we]of Object.entries(e.multiItemActions||{}))Y.push({name:pe,action:()=>_(pe,()=>we(B()))});o.size>=2&&Y.push({name:"Compare Selected Items",action:()=>J()})}const xe=Object.entries(O).map(([pe,we])=>({name:pe,action:we})),ge=N?[H,[...P,...Y]]:[xe,P,[...H,...Y]],_e=[];for(const pe of ge)pe.length!==0&&(_e.length>0&&_e.push({separator:!0}),_e.push(...pe));return _e}const De=c(Tt,ue);return js.set(Oe,De),gw(),e.loadMore?nt.onclick=async N=>{N.preventDefault(),Oe.classList.add("uu-is-loading");try{const P=await qE(()=>e.loadMore(),"Loading more data...");P&&P.length>0?(i.push(...P),I.length=0,i.forEach((H,Y)=>I.push({item:H,index:Y})),{allPropsWithRaw:T,meaningfulPropsWithRaw:U}=b(),ve()):nt.disabled=!0}catch(P){console.error("Failed to load more data:",P),alert("加载数据失败: "+P)}finally{Oe.classList.remove("uu-is-loading")}}:nt.style.display="none",ye(),ve(u.currentPage),Oe}let vw={n:3,alg:"F R U R' U' F'",algParam:"",completionMode:!1,...mp()};const ot=Ew();let ei=Number.POSITIVE_INFINITY,qs="",Ys;const fn=new JM(ot.canvasContainer),xt=xw(),Pp=new _E(window.sessionStorage);function xw(){const i=JSON.parse(window.localStorage.getItem("setting")||"{}"),e=new URLSearchParams(window.location.search),t=JSON.parse(e.get("s")||"{}");return{...vw,...i,...t}}function Cr(i={}){Object.assign(xt,i),Object.assign(xt,fn.getRenderOption()),window.localStorage.setItem("setting",JSON.stringify(xt))}window.onload=function(){document.body.appendChild(ot.app),ot.inputAlg.value=xt.alg,fn.setRenderOption(xt),Zi(),Da(),Li()||(ot.sizePicker.update(xt.n),ds())};function Da(){const i=Math.max(0,window.innerHeight-ot.canvasContainer.offsetTop-20);ot.canvasContainer.style.height=`${Math.min(i,ot.canvasContainer.clientWidth)}px`,ot.analysisPanel.style.maxHeight=`${i}px`}function Bs(i,e){e?(i.classList.add("btn-primary"),i.classList.remove("btn-outline-secondary")):(i.classList.remove("btn-primary"),i.classList.add("btn-outline-secondary")),i.setAttribute("aria-pressed",String(e))}window.onresize=function(){Da(),fn.onResize()};function Ia(i){const e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width","18"),e.setAttribute("height","18"),e.setAttribute("aria-hidden","true"),i&&e.append(Ma(i)),e}function Ma(i,e="none",t="currentColor",n="1.8"){const r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",i),r.setAttribute("fill",e),r.setAttribute("stroke",t),r.setAttribute("stroke-width",n),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r}function yw(){const i=Ia();return i.append(Ma("M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20","white","black"),Ma("M12 2a10 10 0 0 0 0 20Z","black","none")),i}function Up(i){const e=Ia(),t=["#fff","#36c989","#ff654d"];return["matrix(5 2.5 -5 2.5 12 1)","matrix(5 2.5 0 5.5 2 6)","matrix(5 -2.5 0 5.5 12 11)"].forEach((r,s)=>{for(let o=0;o<4;o++){const a=t[i?s:(s+o)%3],l=Ma(`M${o%2} ${Math.floor(o/2)}h1v1h-1Z`,a,"#212529",".2");l.setAttribute("transform",r),e.append(l)}}),e}function Hi(i,e,t){const n=kt("button","btn btn-outline-secondary d-inline-flex align-items-center");return n.title=i,n.setAttribute("aria-label",i),n.append(typeof e=="string"?Ia(e):e),t&&(n.onclick=t),n}function bw(){const i=Ht("dropdown"),e=Hi("Menu","M3 6h18M3 12h18M3 18h18");e.dataset.bsToggle="dropdown",e.setAttribute("aria-expanded","false"),e.classList.add("h-100");const t=Ht("dropdown-menu dropdown-menu-end rounded-4 shadow border-light p-3","width:min(19rem,95vw);max-height:80vh;overflow-y:auto"),n=kt("h6","text-secondary small text-uppercase mb-2");n.textContent="View";const r=Ht("d-grid gap-2 mb-2","grid-template-columns:repeat(3,1fr)");for(const l of["1 face","3 faces","5 faces","6 faces","6 faces 2","3D"])r.append(ri(l,()=>Rw(l),"","btn btn-sm btn-outline-secondary rounded-3"));const s=ri("Alg Banner",()=>{fn.setRenderOption({showAlgBanner:!xt.showAlgBanner}),Cr(),Zi()},"","btn btn-sm btn-outline-secondary rounded-3 w-100"),o=Ht();o.append(n,r,s),o.onclick=l=>l.stopPropagation(),t.append(o,kt("hr","dropdown-divider my-3"));function a(l,c,u){const d=ri(l,u,"","dropdown-item d-flex align-items-center gap-3 rounded-3 px-2 py-2");d.prepend(Ia(c)),t.append(d)}return a("Share link","M9 15l6-6M8 10l-3 3a4 4 0 0 0 6 6l3-3M16 14l3-3a4 4 0 0 0-6-6l-3 3",()=>{const l=new URL(location.href);l.search=new URLSearchParams({s:JSON.stringify(xt)}).toString(),window.open(l,"_blank","noopener")}),a("Play in Twizzle","M6 3l14 9-14 9Z",()=>{const l=Ys.N,c=new URLSearchParams({puzzle:`${l}x${l}x${l}`,alg:Ys.alg});window.open(`https://alpha.twizzle.net/explore/?${c}`,"_blank","noopener")}),a("GitHub","M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",()=>window.open("https://github.com/timepp/cube","_blank","noopener")),a("Download image","M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",()=>fn.downloadImage()),i.append(e,t),{menu:i,renderSwitcher:r,algBanner:s}}const Ea=["var(--bs-danger)","var(--bs-success)","var(--bs-cyan)","var(--bs-purple)"];function ks(i,e=!1){const t=kt("span","font-monospace"),n=new Map;e&&t.classList.add("opacity-25");for(const{value:r,kind:s}of l_(i)){if(s==="plain"){t.append(r);continue}const o=kt("span");if(s==="reference"&&o.classList.add("bg-info-subtle","rounded-1"),(s==="bold"||s==="variable"&&/[a-z]/.test(r))&&o.classList.add("fw-bold"),!e&&s==="control"&&o.classList.add("text-primary"),!e&&s==="variable"){const a=n.get(r)??Ea[n.size%Ea.length];n.set(r,a),o.style.color=a}o.textContent=r,t.append(o)}return t}function Sw(){const i=Ht("position-relative flex-grow-1 font-monospace","min-width:0"),e=kt("input","form-control rounded-0","color:transparent;caret-color:var(--bs-body-color)");e.id="alg",e.spellcheck=!1,e.placeholder="Algorithm",e.setAttribute("aria-label","Algorithm");const t=Ht("form-control position-absolute top-0 pe-none bg-transparent","white-space:pre;overflow:hidden;border-color:transparent");t.setAttribute("aria-hidden","true"),i.append(e,t),lw(Ta().map(s=>s.name),a_,{input:e,getContext:o_,excludeSelected:!1});const n=()=>t.scrollLeft=e.scrollLeft;function r(){t.replaceChildren(ks(e.value)),n()}return e.oninput=()=>{yc(""),r()},e.onscroll=n,e.onblur=()=>{(e.value!==xt.alg||!ot.error.hidden)&&Li()},e.onkeydown=s=>{s.defaultPrevented||s.key!=="Enter"||s.isComposing||s.repeat||(s.preventDefault(),Li())},{field:i,inputAlg:e,refreshHighlight:r}}function sa(i){return`${i}×${i}×${i}`}function Mw(){const i=kt("button","btn btn-outline-secondary dropdown-toggle");i.title="Cube size",i.dataset.bsToggle="dropdown",i.setAttribute("aria-expanded","false");const e=Ht("dropdown-menu shadow rounded-3","max-height:80vh;overflow-y:auto"),t=kt("h6","dropdown-header");t.textContent="Cube size",e.append(t);const n=[2,3,4,5,6,7,8,9,10,11],r=n.map(a=>ri(sa(a),()=>Li(a),"","dropdown-item")),s=ri("Custom…",async()=>{const a=await Ip("Cube size",[{label:"Cube order",value:String(xt.n)}],2);a&&Li(Number(a[0]))},"","dropdown-item");e.append(...r,kt("hr","dropdown-divider"),s);function o(a){i.textContent=sa(a),i.setAttribute("aria-label",`Cube size: ${sa(a)}`),r.forEach((l,c)=>l.classList.toggle("active",n[c]===a)),s.classList.toggle("active",!n.includes(a))}return{toggle:i,menu:e,update:o}}function Ew(){const i=kt("div","container-fluid my-2");i.id="app";const e=Ht("d-flex flex-wrap gap-2 mb-2"),t=Ht("input-group flex-nowrap me-md-2","flex:1 1 20rem;min-width:0"),{field:n,inputAlg:r,refreshHighlight:s}=Sw(),o=Mw(),a=ri("",Aw,"Algorithm parameters","btn btn-light border text-nowrap font-monospace overflow-auto");a.style.maxWidth="40%";const l=Ht("position-fixed bottom-0 start-50 translate-middle-x mb-3 bg-dark text-white px-3 py-2 rounded-3 shadow pe-none");l.setAttribute("role","status"),l.hidden=!0;const c=Hi("Invert algorithm",yw(),()=>{r.value=Zl(r.value),Li()}),u=Hi("Algorithm library","M3 4h4v16H3zM10 4h3v16h-3zM16 5l3-1 3 15-3 1z",Tw);t.append(o.toggle,o.menu,n,a,c,u);const{menu:d,renderSwitcher:f,algBanner:m}=bw(),_=Ht("btn-group"),x=ri("opacity",()=>{const ie=Zg([1,.6,.2],xt.opacity);fn.setRenderOption({opacity:ie}),Cr(),Zi()}),p=Ht("d-flex flex-column align-self-start gap-2 bg-body-tertiary border rounded-3 p-2","width:7.5rem"),g=kt("span","small fw-semibold text-center text-secondary");g.textContent="3D control",x.classList.add("btn-sm"),p.append(g,x);const b=[["Centers","showSuperCubeChanges"],["Face position","useFacePosition"],["Lines on top","lineOverCube"],["Translucent","cubeSelfTransparency"]].map(([ie,I])=>{const re=ri(ie,()=>{fn.setRenderOption({[I]:!xt[I]}),Cr(),Zi()},"","btn btn-sm btn-outline-secondary");return p.append(re),{key:I,button:re}}),T=Hi("Solve mode",Up(!1),()=>{Li(xt.n,ho(),!xt.completionMode)&&Zi()}),U=Hi("Beginning","M5 4v16M19 5 9 12l10 7Z",()=>ds(0)),L=Hi("Previous move","M17 5 7 12l10 7Z",()=>ds(ei-1)),M=Hi("Next move","M7 5l10 7-10 7Z",()=>ds(ei+1)),F=Hi("End","M19 4v16M5 5l10 7-10 7Z",()=>ds(1/0));_.append(U,L,M,F,T);const B=Ht("d-flex gap-2 ms-auto");B.append(_,d),e.append(t,B);const y=Ht("row gx-2"),A=Ht("col-md-8 d-flex gap-2"),z=Ht("col-md-4 d-flex flex-column gap-2"),J=Ht("border rounded-1 p-1 flex-grow-1","min-width:0;flex-basis:0"),k=Ht("border rounded-1 p-2 overflow-auto flex-shrink-0","max-height:45vh"),$=Ht("position-relative mt-auto border rounded-1","min-height:0;height:50vh");A.append(p,J),z.append(k,$),y.append(A,z);const W=Ht("text-danger small mb-2 text-break");return W.id="alg-error",W.hidden=!0,W.setAttribute("role","alert"),r.setAttribute("aria-describedby",W.id),i.append(e,W,y,l),{sizePicker:o,parameters:a,notice:l,error:W,app:i,inputAlg:r,refreshHighlight:s,canvasContainer:J,renderSwitcher:f,analysisPanel:z,desc:k,mnemonic:$,playBeginBtn:U,playStepBackBtn:L,playStepForwardBtn:M,playEndBtn:F,opacity:x,controls:b,algBanner:m,controls3D:p,completionModeBtn:T}}function Zi(){for(const{button:e,key:t}of ot.controls)Bs(e,xt[t]);Bs(ot.algBanner,xt.showAlgBanner),ot.completionModeBtn.getAttribute("aria-pressed")!==String(xt.completionMode)&&(Bs(ot.completionModeBtn,xt.completionMode),ot.completionModeBtn.title=xt.completionMode?"End with a solved cube":"Start from a solved cube",ot.completionModeBtn.replaceChildren(Up(xt.completionMode))),ot.opacity.textContent=`Opacity: ${xt.opacity}`,ot.controls3D.classList.toggle("d-none",xt.renderType!=="3D");for(const e of ot.renderSwitcher.querySelectorAll("button"))Bs(e,e.textContent===xt.renderType);const i=xt.selectedUnits;for(const e of document.querySelectorAll(".perm")){const t=e;i.indexOf(t.id)>=0?t.style.fontWeight="bold":t.style.fontWeight=""}}function ww(i,e,t){wn(e,void 0,{style:{width:"95vw",height:"95vh"}},({contentArea:n,header:r,closeButton:s},o)=>{n.classList.add("d-flex","align-items-center","justify-content-center");const a=kt("img","w-100 h-100","object-fit:contain");a.alt=e,a.onclick=()=>o();const l=qd.map(u=>ri(u,()=>c(u)));function c(u){l.forEach((d,f)=>Bs(d,qd[f]===u));try{a.src=i(u),n.replaceChildren(a)}catch(d){n.textContent=`Cannot draw diagram: ${d instanceof Error?d.message:String(d)}`}}if(t==="mnemonic"){const u=Ht("btn-group btn-group-sm mx-2");u.append(...l),r.classList.add("flex-wrap"),r.insertBefore(u,s)}c("Learn")})}function lf(i,e){const t=xt.n,n=ho().map(Number);return Dp(r=>Pp.get(i,e,t,n,r),`${i.name} ${e}`,e)}function Dp(i,e,t,n=!1){try{const r=i("Learn");if(!r)return"";const s=kt("button","btn btn-link p-0",n?"position:absolute;inset:0;width:100%;height:100%":"max-width:100%");s.title=`Enlarge ${e}`;const o=kt("img","object-fit-contain",n?"display:block;width:100%;height:100%;object-position:bottom":"width:220px;height:160px;max-width:100%");return o.src=r,o.alt=e,s.append(o),s.onclick=a=>{a.stopPropagation(),ww(i,o.alt,t)},s}catch(r){const s=kt("span","text-danger");return s.textContent=`Cannot draw ${t}: ${r instanceof Error?r.message:String(r)}`,s.onclick=o=>o.stopPropagation(),s}}async function Tw(){var r;const i=Ta().map(gE),e=await wn("Select algorithm",void 0,{style:{width:"95vw",height:"95vh"}},({contentArea:s},o)=>{const a={name:c=>ri(c.name,()=>o(c),"Select algorithm","btn btn-link p-0 text-start"),tags:c=>c.tags.join(", "),algorithm:c=>c.algorithm,desc:c=>c.desc||"",preview:c=>lf(c,"preview"),mnemonic:c=>lf(c,"mnemonic")},l=(c,u)=>Object.hasOwn(a,u)?a[u](c):void 0;s.append(Lp(i,{stateKey:"cube-algorithms",renderStyles:["table","tile"],initialFilterProps:["tags"],rawIndexProp:"",actionProp:"",noDefaultActions:!0,tileRenderOption:{hidePropName:!0,itemFormatter:(c,u,d)=>{if(!c.preview)return;const f=Ht("uu-va-tile card p-1");if(d.includes("preview")){const m=kt("header","uu-va-tile-header text-center");m.append(a.preview(c)),f.append(m)}for(const m of d){if(m==="preview")continue;const _=l(c,m);if(!_)continue;const x=Ht("uu-va-tile-row");x.append(_),f.append(x)}return f}},renderOption:{props:Object.keys(a),propFormatter:l,itemStyle:c=>({cursor:"pointer",backgroundColor:Yg(c.tags.join(","),100,95)}),onItemClick:c=>(o(c),!0)}}))});if(!e)return;ot.inputAlg.value=e.algorithm;const t=xt.n,n=(r=e.validateParam)==null?void 0:r.call(e,t,ho().map(Number));Li(n==null?void 0:n.n,n==null?void 0:n.param.map(String)),xt.n>t&&(ot.notice.textContent=`Cube size adjusted to ${sa(xt.n)} for ${e.name}.`,ot.notice.hidden=!1,window.clearTimeout(cf),cf=window.setTimeout(()=>ot.notice.hidden=!0,3500))}let cf;function ho(){return xt.algParam.split(/\s+/).filter(Boolean)}async function Aw(){const{paramNames:i,actualParamValues:e}=Mc(xt.alg,ho(),xt.n),t=await Ip("Algorithm parameters",i.map((n,r)=>({label:`Parameter ${n}`,value:e[r]})),1);t&&Li(xt.n,t)}function Ip(i,e,t){return wn(i,void 0,{style:{width:"min(24rem, 95vw)",height:"fit-content",maxHeight:"90vh",resize:"none"}},({contentArea:n,footer:r},s)=>{r.hidden=!0;const o=kt("form","d-grid gap-3 p-2"),a=e.map(({label:d,value:f})=>{const m=kt("label","input-group"),_=kt("span","input-group-text","min-width:9rem");_.textContent=d;const x=kt("input","form-control");return x.type="number",x.min=String(t),x.required=!0,x.value=f,m.append(_,x),o.append(m),x}),l=Ht("d-flex justify-content-end gap-2"),c=ri("Cancel",()=>s());c.type="button";const u=kt("button","btn btn-primary");u.textContent="Apply",o.onsubmit=d=>{d.preventDefault(),s(a.map(f=>f.value))},l.append(c,u),o.append(l),n.append(o)})}function Rw(i){fn.setRenderOption({renderType:i}),Cr(),Zi(),Da(),fn.onResize()}function yc(i){!i&&ot.error.hidden||(ot.inputAlg.classList.toggle("border-danger",!!i),ot.inputAlg.setAttribute("aria-invalid",String(!!i)),ot.error.hidden=!i,ot.error.textContent=i,ot.parameters.hidden=!!i||!ot.parameters.childElementCount,Da(),fn.onResize())}function Li(i=xt.n,e=ho(),t=xt.completionMode){ot.refreshHighlight();const n=ot.inputAlg.value;let r;try{r=Mc(n,e,i),qs=pf(r.resolvedAlgorithm,i)}catch(s){if(!(s instanceof SyntaxError))throw s;return yc(`Invalid algorithm: ${s.message}`),!1}if(yc(""),fn.clearSelection(),Cr({n:i,alg:n,algParam:r.actualParamValues.join(" "),completionMode:t}),ot.sizePicker.update(i),ot.parameters.hidden=r.paramNames.length===0,ot.parameters.replaceChildren(...r.paramNames.map((s,o)=>{const a=kt("span","fw-bold");return a.style.color=Ea[o%Ea.length],a.textContent=`${s}=${r.actualParamValues[o]}`,o&&a.classList.add("ms-2"),a})),ds(),ot.mnemonic.hidden=!qs,ot.mnemonic.replaceChildren(),qs){const s={name:"Mnemonic",algorithm:r.resolvedAlgorithm,tags:[]};ot.mnemonic.append(Dp(o=>Pp.get(s,"mnemonic",i,[],o),"Current algorithm mnemonic","mnemonic",!0))}return!0}function ds(i){const e=qs.split(" ").filter(a=>a!==""),t=e.length,n=ei;ei=i===void 0?xt.completionMode?0:t:KM(i,0,t),ot.playBeginBtn.disabled=ot.playStepBackBtn.disabled=ei===0,ot.playEndBtn.disabled=ot.playStepForwardBtn.disabled=ei===t;const r=e.slice(0,ei).join(" ");let s;if(i!==void 0&&Math.abs(ei-n)===1){const a=ei>n,l=e[Math.min(n,ei)],c=eo(l,xt.n).ops[0];c&&(s=a?c:[c[0],-c[1],c[2],c[3]])}const o=xt.completionMode?`( ${qs} )'`:"";Ys=eo(r,xt.n,!1,o),Cw(Ys,xt.n,e.slice(ei).join(" ")),fn.renderNewResult(Ys,s)}function Cw(i,e,t){const n=(c,u)=>{const d=document.createElement("span");return d.style.color=u,d.style.fontWeight="800",d.textContent=c,d};qg(ot.desc);const r=document.createElement("div");r.style.maxHeight="300px",r.style.overflowY="auto",r.append("Regulated Alg: ",ks(i.regulatedAlg)),t&&r.append(ks(i.regulatedAlg?` ${t}`:t,!0)),r.append(document.createElement("br"),"Simplified Alg: ",ks(i.simplifiedAlg),document.createElement("br"));const s=kt("span","bg-light me-2 pe-2"),o=kt("span");s.style.cursor="pointer",s.textContent="Refactored Alg:",s.onclick=()=>{const c=parseInt(s.getAttribute("depth")||"1"),u=Date.now(),d=Ng(e,c,i.ops),f=Date.now();o.replaceChildren(ks(d.alg)),s.setAttribute("depth",`${c+1}`),s.textContent=`Refactored Alg(depth ${c}):`,f-u>5e3&&(s.classList.add("bg-danger"),s.classList.remove("bg-light")),d.complete&&(s.textContent="Refactored Alg:",s.onclick=()=>{})},r.append(s,o,document.createElement("br")),ot.desc.append(r),ot.desc.append("Order: "+i.order,document.createElement("br"));const a=Ht();let l=0;if(i.cycles.length>100)a.append("cycles are too big to display: "+i.cycles.length);else for(const c of i.cycles){const u=c.map(f=>Yl(e,f)[0]||`${f}`).join(" -> "),d=document.createElement("span");d.classList.add("perm"),d.append(n(`[${c.length}]`,"#0080ff"),document.createTextNode(u+" ")),a.append(d),d.style.cursor="pointer",l++,d.id=`cycle#${l}`,d.onclick=function(f,m){return _=>{fn.toggleSelection(f),Cr(),Zi()}}(`cycle#${l}`),d.onmousedown=f=>{f.detail>1&&f.preventDefault()},d.onmouseenter=function(f,m){return _=>{fn.setHighlightUnit(f)}}(`cycle#${l}`)}a.append(document.createElement("br")),l=0;for(const c of i.rotates){const u=Yl(e,c.unit.position)[0]||`${c.unit.position}`,d=document.createElement("span");d.classList.add("perm"),d.append(n(`[${c.degree}°] `,"#FF0080"),u+" "),a.append(d),d.style.cursor="pointer",l++,d.id=`cycle#${l}`,d.onclick=function(f,m){return _=>{fn.toggleSelection(f),Cr(),Zi()}}(`rotation#${l}`),d.onmouseenter=function(f,m){return _=>{fn.setHighlightUnit(f)}}(`rotation#${l}`)}a.onmouseleave=()=>fn.setHighlightUnit(""),ot.desc.append(a)}
